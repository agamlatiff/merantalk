package auth_test

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"merantalk/backend/config"
	"merantalk/backend/internal/app/auth"
	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/middleware"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func setupAuthTestRouter() (*gin.Engine, *user.MockRepository, *auth.MockSessionRepository) {
	gin.SetMode(gin.TestMode)

	cfg := &config.Config{
		JWT: config.JWTConfig{
			Secret:                  "test-secret-at-least-32-chars-long-key-12345",
			AccessExpirationMinutes: 15,
			RefreshExpirationDays:   30,
		},
	}

	userRepo := user.NewMockRepository()
	sessionRepo := auth.NewMockSessionRepository()
	authUc := auth.NewUsecase(userRepo, sessionRepo, cfg)

	authHandler := auth.NewHandlerWithRateLimiter(authUc, nil) // no rate limiter in tests
	authHandler.SetHelper(auth.NewHelper(cfg.JWT))
	authMiddleware := middleware.AuthMiddleware(cfg.JWT.Secret)
	optionalAuth := middleware.OptionalAuthMiddleware(cfg.JWT.Secret)

	r := gin.New()
	v1 := r.Group("/api/v1")
	authHandler.RegisterRoutes(v1, authMiddleware, optionalAuth)

	return r, userRepo, sessionRepo
}

func TestHTTP_Register_ValidationError(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	body := []byte(`{"name":"Incomplete"}`)
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/register", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")

	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusBadRequest {
		t.Fatalf("expected status 400 Bad Request, got: %d", w.Code)
	}
}

func TestHTTP_Register_Success(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	payload := auth.RegisterRequest{
		Name:     "Budi Pratama",
		Username: "budipratama",
		Email:    "budi@example.com",
		Password: "Password123!",
	}
	body, _ := json.Marshal(payload)
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/register", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")

	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusCreated {
		t.Fatalf("expected status 201 Created, got: %d, body: %s", w.Code, w.Body.String())
	}
}

func TestHTTP_Login_Success(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	regPayload := auth.RegisterRequest{
		Name:     "Budi Pratama",
		Username: "budipratama",
		Email:    "budi@example.com",
		Password: "Password123!",
	}
	regBody, _ := json.Marshal(regPayload)
	regReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/register", bytes.NewBuffer(regBody))
	regReq.Header.Set("Content-Type", "application/json")
	regW := httptest.NewRecorder()
	router.ServeHTTP(regW, regReq)

	loginPayload := auth.LoginRequest{
		Email:    "budi@example.com",
		Password: "Password123!",
	}
	loginBody, _ := json.Marshal(loginPayload)
	loginReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/login", bytes.NewBuffer(loginBody))
	loginReq.Header.Set("Content-Type", "application/json")
	loginW := httptest.NewRecorder()
	router.ServeHTTP(loginW, loginReq)

	if loginW.Code != http.StatusOK {
		t.Fatalf("expected status 200 OK, got: %d, body: %s", loginW.Code, loginW.Body.String())
	}
}

func TestHTTP_Logout_WithoutToken(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", nil)
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusUnauthorized {
		t.Fatalf("expected status 401 Unauthorized, got: %d", w.Code)
	}
}

func TestHTTP_Auth_SanitizedBadRequestErrors(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	forbiddenSubstrings := []string{
		"RegisterRequest",
		"LoginRequest",
		"RefreshTokenRequest",
		"Key:",
		"Field validation",
		"Go struct",
		"tag",
	}

	testCases := []struct {
		name string
		path string
		body string
	}{
		{name: "Register_MissingRequiredFields", path: "/api/v1/auth/register", body: `{"name":"Incomplete"}`},
		{name: "Register_InvalidEmailFormat", path: "/api/v1/auth/register", body: `{"name":"Budi","username":"budi123","email":"not-an-email","password":"Password123!"}`},
		{name: "Register_TypeMismatch", path: "/api/v1/auth/register", body: `{"name":123,"username":"budi123","email":"budi@example.com","password":"Password123!"}`},
		{name: "Register_MalformedJSON", path: "/api/v1/auth/register", body: `{"name":`},
		{name: "Login_MissingPassword", path: "/api/v1/auth/login", body: `{"email":"budi@example.com"}`},
		{name: "Login_MalformedJSON", path: "/api/v1/auth/login", body: `{`},
		{name: "Refresh_MissingToken", path: "/api/v1/auth/refresh", body: `{}`},
		{name: "Refresh_EmptyBody", path: "/api/v1/auth/refresh", body: ``},
		{name: "Refresh_TypeMismatch", path: "/api/v1/auth/refresh", body: `{"refresh_token":12345}`},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			req, _ := http.NewRequest(http.MethodPost, tc.path, strings.NewReader(tc.body))
			req.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()
			router.ServeHTTP(w, req)

			if w.Code != http.StatusBadRequest {
				t.Fatalf("expected 400 Bad Request, got: %d, body: %s", w.Code, w.Body.String())
			}

			var errResp struct {
				Success bool   `json:"success"`
				Error   string `json:"error"`
				Code    string `json:"code"`
			}
			if err := json.Unmarshal(w.Body.Bytes(), &errResp); err != nil {
				t.Fatalf("failed to parse error response JSON: %v", err)
			}
			if errResp.Code != "BAD_REQUEST" || errResp.Error == "" {
				t.Fatalf("expected BAD_REQUEST with non-empty sanitized message, got: %+v", errResp)
			}
			for _, forbidden := range forbiddenSubstrings {
				if strings.Contains(errResp.Error, forbidden) {
					t.Fatalf("sanitized error leaked %q in message %q", forbidden, errResp.Error)
				}
			}
		})
	}
}

func TestHTTP_Refresh_EndToEnd_And_RejectsAccessTokenAndReuse(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	regPayload := auth.RegisterRequest{
		Name:     "Budi Pratama",
		Username: "budirefresh",
		Email:    "budirefresh@example.com",
		Password: "Password123!",
	}
	regBody, _ := json.Marshal(regPayload)
	regReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/register", bytes.NewBuffer(regBody))
	regReq.Header.Set("Content-Type", "application/json")
	regW := httptest.NewRecorder()
	router.ServeHTTP(regW, regReq)
	if regW.Code != http.StatusCreated {
		t.Fatalf("register failed: status=%d body=%s", regW.Code, regW.Body.String())
	}

	var regResp struct {
		Data struct {
			AccessToken  string `json:"access_token"`
			RefreshToken string `json:"refresh_token"`
		} `json:"data"`
	}
	if err := json.Unmarshal(regW.Body.Bytes(), &regResp); err != nil {
		t.Fatalf("failed to decode register response: %v", err)
	}

	// 1. Access token passed to /refresh must fail with 401
	badRefreshBody, _ := json.Marshal(auth.RefreshTokenRequest{RefreshToken: regResp.Data.AccessToken})
	badReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/refresh", bytes.NewBuffer(badRefreshBody))
	badReq.Header.Set("Content-Type", "application/json")
	badW := httptest.NewRecorder()
	router.ServeHTTP(badW, badReq)
	if badW.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 when using access token for refresh, got: %d, body: %s", badW.Code, badW.Body.String())
	}

	// 2. Valid refresh token succeeds and rotates
	okRefreshBody, _ := json.Marshal(auth.RefreshTokenRequest{RefreshToken: regResp.Data.RefreshToken})
	okReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/refresh", bytes.NewBuffer(okRefreshBody))
	okReq.Header.Set("Content-Type", "application/json")
	okW := httptest.NewRecorder()
	router.ServeHTTP(okW, okReq)
	if okW.Code != http.StatusOK {
		t.Fatalf("expected 200 OK on refresh, got: %d, body: %s", okW.Code, okW.Body.String())
	}

	var refreshResp struct {
		Data struct {
			RefreshToken string `json:"refresh_token"`
		} `json:"data"`
	}
	if err := json.Unmarshal(okW.Body.Bytes(), &refreshResp); err != nil {
		t.Fatalf("failed to decode refresh response: %v", err)
	}

	// 3. Reusing old refresh token fails with 401 and revokes session
	reuseReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/refresh", bytes.NewBuffer(okRefreshBody))
	reuseReq.Header.Set("Content-Type", "application/json")
	reuseW := httptest.NewRecorder()
	router.ServeHTTP(reuseW, reuseReq)
	if reuseW.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 on refresh token reuse, got: %d", reuseW.Code)
	}

	// 4. Subsequent attempt with rotated token also fails with 401 because session was revoked
	revokedBody, _ := json.Marshal(auth.RefreshTokenRequest{RefreshToken: refreshResp.Data.RefreshToken})
	revokedReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/refresh", bytes.NewBuffer(revokedBody))
	revokedReq.Header.Set("Content-Type", "application/json")
	revokedW := httptest.NewRecorder()
	router.ServeHTTP(revokedW, revokedReq)
	if revokedW.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 after session revocation, got: %d", revokedW.Code)
	}
}

func TestHTTP_Logout_EmptySessionID_Unauthorized(t *testing.T) {
	router, _, sessionRepo := setupAuthTestRouter()
	ctx := context.Background()
	_ = sessionRepo.SetSession(ctx, "usr_http_logout", "sess_active", "some_hash", 24*time.Hour)

	claims := &auth.JWTClaims{
		UserID:    "usr_http_logout",
		SessionID: "",
		Email:     "logout@example.com",
		Username:  "logoutuser",
		TokenType: auth.TokenTypeAccess,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(15 * time.Minute)),
		},
	}
	tokenStr, err := jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte("test-secret-at-least-32-chars-long-key-12345"))
	if err != nil {
		t.Fatalf("failed to sign test JWT: %v", err)
	}

	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", nil)
	req.Header.Set("Authorization", "Bearer "+tokenStr)
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 Unauthorized when session_id claim is empty, got: %d, body: %s", w.Code, w.Body.String())
	}
	if _, err := sessionRepo.GetSession(ctx, "usr_http_logout", "sess_active"); err != nil {
		t.Fatalf("expected existing session to remain active, got: %v", err)
	}
}

func TestHTTP_Logout_ViaRefreshTokenBody_SuccessWithoutAccessToken(t *testing.T) {
	router, _, sessionRepo := setupAuthTestRouter()
	ctx := context.Background()

	jwtCfg := config.JWTConfig{
		Secret:                "test-secret-at-least-32-chars-long-key-12345",
		RefreshExpirationDays: 30,
	}
	helper := auth.NewHelper(jwtCfg)
	u := &user.User{
		UserAccount: user.UserAccount{ID: "usr_rt_logout", Email: "rt_logout@example.com"},
		UserProfile: user.UserProfile{Username: "rt_logout"},
	}
	sessionID := "sess_rt_logout"
	_, refreshTok, err := helper.GenerateTokenPair(u, sessionID, 24*time.Hour, false)
	if err != nil {
		t.Fatalf("GenerateTokenPair failed: %v", err)
	}
	_ = sessionRepo.SetSession(ctx, u.ID, sessionID, helper.HashToken(refreshTok), 24*time.Hour)

	// User client logs out without Bearer token, passing refresh_token in request body
	logoutBody, _ := json.Marshal(auth.LogoutRequest{RefreshToken: refreshTok})
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", bytes.NewBuffer(logoutBody))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for logout with refresh_token, got: %d, body: %s", w.Code, w.Body.String())
	}

	// Verify session was terminated in Redis
	if _, err := sessionRepo.GetSession(ctx, u.ID, sessionID); err != auth.ErrTokenExpired {
		t.Fatalf("expected session to be revoked after logout, got: %v", err)
	}
}

func setupGoogleAuthTestRouter(verifier auth.GoogleOAuthVerifier) *gin.Engine {
	gin.SetMode(gin.TestMode)
	jwtCfg := config.JWTConfig{
		Secret:                  "test-secret-at-least-32-chars-long-key-12345",
		AccessExpirationMinutes: 15,
		RefreshExpirationDays:   30,
	}
	userRepo := user.NewMockRepository()
	sessionRepo := auth.NewMockSessionRepository()
	authUc := auth.NewUsecaseWithGoogle(userRepo, sessionRepo, jwtCfg, verifier)
	authHandler := auth.NewHandlerWithRateLimiter(authUc, nil)
	authHandler.SetHelper(auth.NewHelper(jwtCfg))
	authMiddleware := middleware.AuthMiddleware(jwtCfg.Secret)
	optionalAuth := middleware.OptionalAuthMiddleware(jwtCfg.Secret)

	r := gin.New()
	v1 := r.Group("/api/v1")
	authHandler.RegisterRoutes(v1, authMiddleware, optionalAuth)
	return r
}

func TestHTTP_GoogleAuth_ValidationError(t *testing.T) {
	router := setupGoogleAuthTestRouter(&auth.MockGoogleOAuthVerifier{})

	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/google", bytes.NewBufferString(`{}`))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 Bad Request for missing code, got: %d, body: %s", w.Code, w.Body.String())
	}
}

func TestHTTP_GoogleAuth_Success(t *testing.T) {
	router := setupGoogleAuthTestRouter(&auth.MockGoogleOAuthVerifier{
		Identity: &auth.GoogleIdentity{
			Subject:       "http-google-sub-1",
			Email:         "rina@gmail.com",
			EmailVerified: true,
			Name:          "Rina Wijaya",
			Picture:       "https://lh3.googleusercontent.com/a/rina",
		},
	})

	body, _ := json.Marshal(auth.GoogleAuthRequest{
		Code:       "http-code-123",
		RememberMe: true,
	})
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/google", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for valid Google auth, got: %d, body: %s", w.Code, w.Body.String())
	}
	if !strings.Contains(w.Body.String(), `"access_token"`) || !strings.Contains(w.Body.String(), `"rina@gmail.com"`) {
		t.Fatalf("expected response to include access_token and user email, got: %s", w.Body.String())
	}
}

func TestHTTP_Logout_MalformedJSON_BadRequest(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", bytes.NewBufferString(`{"refresh_token":`))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 Bad Request for malformed JSON body on logout, got: %d, body: %s", w.Code, w.Body.String())
	}
}

func TestHTTP_Logout_InvalidRefreshToken_Unauthorized(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", bytes.NewBufferString(`{"refresh_token":"not.a.valid.jwt"}`))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 Unauthorized for invalid refresh_token on logout, got: %d, body: %s", w.Code, w.Body.String())
	}
}

func TestHTTP_Logout_ViaStaleRotatedRefreshToken_Rejected(t *testing.T) {
	router, _, sessionRepo := setupAuthTestRouter()
	ctx := context.Background()

	// 1. Register user to obtain initial refresh token
	regBody, _ := json.Marshal(auth.RegisterRequest{
		Name:     "Stale Logout User",
		Username: "stalelogout",
		Email:    "stalelogout@example.com",
		Password: "Password123!",
	})
	regReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/register", bytes.NewBuffer(regBody))
	regReq.Header.Set("Content-Type", "application/json")
	regW := httptest.NewRecorder()
	router.ServeHTTP(regW, regReq)
	if regW.Code != http.StatusCreated {
		t.Fatalf("register failed: %d %s", regW.Code, regW.Body.String())
	}
	var regResp struct {
		Data struct {
			RefreshToken string `json:"refresh_token"`
			User         struct {
				ID string `json:"id"`
			} `json:"user"`
		} `json:"data"`
	}
	if err := json.Unmarshal(regW.Body.Bytes(), &regResp); err != nil {
		t.Fatalf("decode register resp: %v", err)
	}

	// 2. Rotate refresh token
	refBody, _ := json.Marshal(auth.RefreshTokenRequest{RefreshToken: regResp.Data.RefreshToken})
	refReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/refresh", bytes.NewBuffer(refBody))
	refReq.Header.Set("Content-Type", "application/json")
	refW := httptest.NewRecorder()
	router.ServeHTTP(refW, refReq)
	if refW.Code != http.StatusOK {
		t.Fatalf("refresh failed: %d %s", refW.Code, refW.Body.String())
	}
	var refResp struct {
		Data struct {
			RefreshToken string `json:"refresh_token"`
		} `json:"data"`
	}
	if err := json.Unmarshal(refW.Body.Bytes(), &refResp); err != nil {
		t.Fatalf("decode refresh resp: %v", err)
	}

	// 3. Attempt logout with STALE rotated refresh token -> must return 401 and preserve active session
	staleLogoutBody, _ := json.Marshal(auth.LogoutRequest{RefreshToken: regResp.Data.RefreshToken})
	staleReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", bytes.NewBuffer(staleLogoutBody))
	staleReq.Header.Set("Content-Type", "application/json")
	staleW := httptest.NewRecorder()
	router.ServeHTTP(staleW, staleReq)
	if staleW.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 Unauthorized for stale refresh token logout, got: %d, body: %s", staleW.Code, staleW.Body.String())
	}
	if len(sessionRepo.Sessions) != 1 {
		t.Fatalf("expected active session to remain intact after stale logout attempt, got %d sessions", len(sessionRepo.Sessions))
	}

	// 4. Logout with CURRENT active refresh token -> must succeed and revoke session
	activeLogoutBody, _ := json.Marshal(auth.LogoutRequest{RefreshToken: refResp.Data.RefreshToken})
	activeReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", bytes.NewBuffer(activeLogoutBody))
	activeReq.Header.Set("Content-Type", "application/json")
	activeW := httptest.NewRecorder()
	router.ServeHTTP(activeW, activeReq)
	if activeW.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for active refresh token logout, got: %d, body: %s", activeW.Code, activeW.Body.String())
	}
	if len(sessionRepo.Sessions) != 0 {
		t.Fatalf("expected session to be revoked, remaining: %d", len(sessionRepo.Sessions))
	}
	_ = ctx
}

func TestHTTP_GoogleAuth_NotConfigured_Returns503(t *testing.T) {
	router := setupGoogleAuthTestRouter(nil)

	body, _ := json.Marshal(auth.GoogleAuthRequest{Code: "some-code"})
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/google", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)

	if w.Code != http.StatusServiceUnavailable {
		t.Fatalf("expected 503 Service Unavailable when Google OAuth is not configured, got: %d, body: %s", w.Code, w.Body.String())
	}
	var errResp struct {
		Code string `json:"code"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &errResp); err != nil {
		t.Fatalf("failed to decode error response: %v", err)
	}
	if errResp.Code != "GOOGLE_OAUTH_NOT_CONFIGURED" {
		t.Fatalf("expected code GOOGLE_OAUTH_NOT_CONFIGURED, got %q", errResp.Code)
	}
}

func TestHTTP_Login_PerEmailRateLimit_Returns429(t *testing.T) {
	router, _, _ := setupAuthTestRouter()

	for i := 0; i < auth.DefaultLoginEmailLimit; i++ {
		body, _ := json.Marshal(auth.LoginRequest{
			Email:    "victim@example.com",
			Password: "WrongPassword123!",
		})
		req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/login", bytes.NewBuffer(body))
		req.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		router.ServeHTTP(w, req)
		if w.Code != http.StatusUnauthorized {
			t.Fatalf("attempt %d: expected 401 Unauthorized, got %d body=%s", i+1, w.Code, w.Body.String())
		}
	}

	// Next attempt for same email (even with different casing/whitespace) must be 429
	body, _ := json.Marshal(auth.LoginRequest{
		Email:    "VICTIM@example.com",
		Password: "WrongPassword123!",
	})
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/login", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)
	if w.Code != http.StatusTooManyRequests {
		t.Fatalf("expected 429 Too Many Requests after %d attempts, got %d body=%s", auth.DefaultLoginEmailLimit, w.Code, w.Body.String())
	}
	if w.Header().Get("Retry-After") == "" {
		t.Fatal("expected Retry-After header on 429 response")
	}

	// Different email is NOT affected by victim's per-email bucket
	otherBody, _ := json.Marshal(auth.LoginRequest{
		Email:    "other@example.com",
		Password: "WrongPassword123!",
	})
	otherReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/login", bytes.NewBuffer(otherBody))
	otherReq.Header.Set("Content-Type", "application/json")
	otherW := httptest.NewRecorder()
	router.ServeHTTP(otherW, otherReq)
	if otherW.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 for unaffected email, got %d body=%s", otherW.Code, otherW.Body.String())
	}
}

func TestHTTP_Auth_SeparateRateLimiters_And_LogoutMiddlewareOrder(t *testing.T) {
	gin.SetMode(gin.TestMode)
	jwtCfg := config.JWTConfig{
		Secret:                  "test-secret-at-least-32-chars-long-key-12345",
		AccessExpirationMinutes: 15,
		RefreshExpirationDays:   30,
	}
	userRepo := user.NewMockRepository()
	sessionRepo := auth.NewMockSessionRepository()
	authUc := auth.NewUsecase(userRepo, sessionRepo, &config.Config{JWT: jwtCfg})

	var logoutLimiterSeenUserID string
	var logoutAllLimiterSeenUserID string
	loginBlocked := false

	limiters := auth.AuthRateLimiters{
		Login: func(c *gin.Context) {
			if loginBlocked {
				c.AbortWithStatusJSON(http.StatusTooManyRequests, gin.H{"code": "TOO_MANY_REQUESTS"})
				return
			}
			c.Next()
		},
		Refresh: func(c *gin.Context) {
			c.Next()
		},
		Logout: func(c *gin.Context) {
			logoutLimiterSeenUserID = c.GetString("userID")
			c.Next()
		},
		LogoutAll: func(c *gin.Context) {
			logoutAllLimiterSeenUserID = c.GetString("userID")
			c.Next()
		},
	}

	h := auth.NewHandlerWithRateLimiters(authUc, limiters)
	authMiddleware := middleware.AuthMiddleware(jwtCfg.Secret)
	optionalAuth := middleware.OptionalAuthMiddleware(jwtCfg.Secret)

	r := gin.New()
	h.RegisterRoutes(r.Group("/api/v1"), authMiddleware, optionalAuth)

	// 1. Register user to obtain valid tokens
	regBody, _ := json.Marshal(auth.RegisterRequest{
		Name:     "Order User",
		Username: "orderuser",
		Email:    "orderuser@example.com",
		Password: "Password123!",
	})
	regReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/register", bytes.NewBuffer(regBody))
	regReq.Header.Set("Content-Type", "application/json")
	regW := httptest.NewRecorder()
	r.ServeHTTP(regW, regReq)
	if regW.Code != http.StatusCreated {
		t.Fatalf("register failed: %d", regW.Code)
	}
	var regResp struct {
		Data struct {
			AccessToken  string `json:"access_token"`
			RefreshToken string `json:"refresh_token"`
			User         struct {
				ID string `json:"id"`
			} `json:"user"`
		} `json:"data"`
	}
	_ = json.Unmarshal(regW.Body.Bytes(), &regResp)

	// 2. Blocking login limiter must NOT block /refresh
	loginBlocked = true
	loginReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/login", bytes.NewBufferString(`{"email":"orderuser@example.com","password":"Password123!"}`))
	loginReq.Header.Set("Content-Type", "application/json")
	loginW := httptest.NewRecorder()
	r.ServeHTTP(loginW, loginReq)
	if loginW.Code != http.StatusTooManyRequests {
		t.Fatalf("expected 429 on blocked login limiter, got %d", loginW.Code)
	}

	refBody, _ := json.Marshal(auth.RefreshTokenRequest{RefreshToken: regResp.Data.RefreshToken})
	refReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/refresh", bytes.NewBuffer(refBody))
	refReq.Header.Set("Content-Type", "application/json")
	refW := httptest.NewRecorder()
	r.ServeHTTP(refW, refReq)
	if refW.Code != http.StatusOK {
		t.Fatalf("expected /refresh to remain unblocked by /login limiter, got %d body=%s", refW.Code, refW.Body.String())
	}

	// 3. Logout limiter must run AFTER optAuth so userID is populated
	logoutReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout", nil)
	logoutReq.Header.Set("Authorization", "Bearer "+regResp.Data.AccessToken)
	logoutW := httptest.NewRecorder()
	r.ServeHTTP(logoutW, logoutReq)
	if logoutW.Code != http.StatusOK {
		t.Fatalf("expected 200 on logout, got %d body=%s", logoutW.Code, logoutW.Body.String())
	}
	if logoutLimiterSeenUserID != regResp.Data.User.ID {
		t.Fatalf("expected Logout rate limiter to see userID=%q from optAuth, got %q", regResp.Data.User.ID, logoutLimiterSeenUserID)
	}

	// 4. LogoutAll limiter must run AFTER authMiddleware so userID is populated
	logoutAllReq, _ := http.NewRequest(http.MethodPost, "/api/v1/auth/logout-all", nil)
	logoutAllReq.Header.Set("Authorization", "Bearer "+regResp.Data.AccessToken)
	logoutAllW := httptest.NewRecorder()
	r.ServeHTTP(logoutAllW, logoutAllReq)
	if logoutAllW.Code != http.StatusOK {
		t.Fatalf("expected 200 on logout-all, got %d body=%s", logoutAllW.Code, logoutAllW.Body.String())
	}
	if logoutAllLimiterSeenUserID != regResp.Data.User.ID {
		t.Fatalf("expected LogoutAll rate limiter to see userID=%q from authMiddleware, got %q", regResp.Data.User.ID, logoutAllLimiterSeenUserID)
	}
}



