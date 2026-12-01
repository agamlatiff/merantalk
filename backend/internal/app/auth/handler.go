package auth

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strconv"
	"strings"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/response"
	"github.com/gin-gonic/gin"
)

// Default per-operation rate limits (requests per minute) for auth endpoints.
const (
	DefaultLoginRateLimit     = 10
	DefaultLoginEmailLimit    = 5
	DefaultRegisterRateLimit  = 5
	DefaultGoogleRateLimit    = 15
	DefaultRefreshRateLimit   = 30
	DefaultLogoutRateLimit    = 20
	DefaultLogoutAllRateLimit = 20
)

// AuthRateLimiters holds per-operation rate limiter middlewares for /auth endpoints.
// Any nil limiter is safely skipped (e.g. in unit tests).
type AuthRateLimiters struct {
	Login     gin.HandlerFunc
	Register  gin.HandlerFunc
	Google    gin.HandlerFunc
	Refresh   gin.HandlerFunc
	Logout    gin.HandlerFunc
	LogoutAll gin.HandlerFunc
}

// Handler handles HTTP requests for user authentication and session management
type Handler struct {
	authUsecase  Usecase
	rateLimiters AuthRateLimiters
	helper       *Helper
}

// NewHandler creates a new Auth Handler instance without built-in middleware wiring
func NewHandler(authUsecase Usecase) *Handler {
	return NewHandlerWithRateLimiters(authUsecase, AuthRateLimiters{})
}

// NewHandlerWithRateLimiter creates a new Auth Handler instance applying a single rate limiter to all auth operations.
// Prefer NewHandlerWithRateLimiters to isolate rate-limit buckets per operation.
func NewHandlerWithRateLimiter(authUsecase Usecase, rateLimiter gin.HandlerFunc) *Handler {
	return NewHandlerWithRateLimiters(authUsecase, AuthRateLimiters{
		Login:     rateLimiter,
		Register:  rateLimiter,
		Google:    rateLimiter,
		Refresh:   rateLimiter,
		Logout:    rateLimiter,
		LogoutAll: rateLimiter,
	})
}

// NewHandlerWithRateLimiters creates a new Auth Handler instance with per-operation rate limiters.
func NewHandlerWithRateLimiters(authUsecase Usecase, rateLimiters AuthRateLimiters) *Handler {
	return &Handler{
		authUsecase:  authUsecase,
		rateLimiters: rateLimiters,
	}
}

// SetHelper assigns the auth helper for token parsing in handlers
func (h *Handler) SetHelper(helper *Helper) {
	h.helper = helper
}

func sanitizedBindErrorMessage(err error) string {
	var syntaxErr *json.SyntaxError
	var typeErr *json.UnmarshalTypeError
	if errors.As(err, &syntaxErr) || errors.As(err, &typeErr) || errors.Is(err, io.EOF) || errors.Is(err, io.ErrUnexpectedEOF) {
		return "invalid JSON request body"
	}
	return "invalid request payload: please check required fields and input format"
}

func bindAuthJSON(c *gin.Context, dst any) bool {
	if err := c.ShouldBindJSON(dst); err != nil {
		var maxBytesErr *http.MaxBytesError
		if errors.As(err, &maxBytesErr) {
			c.JSON(http.StatusRequestEntityTooLarge, response.ErrorResponse{
				Success: false,
				Error:   "ukuran payload request melebihi batas maksimal yang diizinkan",
				Code:    "PAYLOAD_TOO_LARGE",
			})
			return false
		}
		response.BadRequest(c, sanitizedBindErrorMessage(err))
		return false
	}
	return true
}

// Register handles POST /api/v1/auth/register
func (h *Handler) Register(c *gin.Context) {
	var req RegisterRequest
	if !bindAuthJSON(c, &req) {
		return
	}

	res, err := h.authUsecase.Register(c.Request.Context(), &req)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusCreated, "user registered successfully", res)
}

// Login handles POST /api/v1/auth/login
func (h *Handler) Login(c *gin.Context) {
	var req LoginRequest
	if !bindAuthJSON(c, &req) {
		return
	}

	res, err := h.authUsecase.Login(c.Request.Context(), &req)
	if err != nil {
		var rateLimitErr *LoginRateLimitError
		if errors.As(err, &rateLimitErr) {
			if rateLimitErr.RetryAfter > 0 {
				c.Header("Retry-After", strconv.Itoa(rateLimitErr.RetryAfter))
			}
			c.JSON(http.StatusTooManyRequests, response.ErrorResponse{
				Success: false,
				Error:   rateLimitErr.Error(),
				Code:    "TOO_MANY_REQUESTS",
			})
			return
		}
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "login successful", res)
}

// GoogleAuth handles POST /api/v1/auth/google
func (h *Handler) GoogleAuth(c *gin.Context) {
	var req GoogleAuthRequest
	if !bindAuthJSON(c, &req) {
		return
	}

	res, err := h.authUsecase.GoogleAuth(c.Request.Context(), &req)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "google authentication successful", res)
}

// RefreshToken handles POST /api/v1/auth/refresh
func (h *Handler) RefreshToken(c *gin.Context) {
	var req RefreshTokenRequest
	if !bindAuthJSON(c, &req) {
		return
	}

	res, err := h.authUsecase.RefreshToken(c.Request.Context(), req.RefreshToken)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "token refreshed successfully", res)
}

type LogoutRequest struct {
	RefreshToken string `json:"refresh_token"`
}

// Logout handles POST /api/v1/auth/logout (terminates active device session)
func (h *Handler) Logout(c *gin.Context) {
	userID := c.GetString("userID")
	sessionID := c.GetString("sessionID")

	if userID != "" && sessionID != "" {
		if err := h.authUsecase.Logout(c.Request.Context(), userID, sessionID); err != nil {
			response.Error(c, err)
			return
		}
		response.Success(c, http.StatusOK, "user logged out successfully", nil)
		return
	}

	// If missing from Bearer claim (e.g. access token was expired), validate and revoke via refresh_token hash match
	if c.Request != nil && c.Request.Body != nil && c.Request.Body != http.NoBody {
		var req LogoutRequest
		if bindErr := c.ShouldBindJSON(&req); bindErr != nil && !errors.Is(bindErr, io.EOF) {
			var maxBytesErr *http.MaxBytesError
			if errors.As(bindErr, &maxBytesErr) {
				c.JSON(http.StatusRequestEntityTooLarge, response.ErrorResponse{
					Success: false,
					Error:   "ukuran payload request melebihi batas maksimal yang diizinkan",
					Code:    "PAYLOAD_TOO_LARGE",
				})
				return
			}
			response.BadRequest(c, sanitizedBindErrorMessage(bindErr))
			return
		}
		if strings.TrimSpace(req.RefreshToken) != "" {
			if err := h.authUsecase.LogoutWithRefreshToken(c.Request.Context(), req.RefreshToken); err != nil {
				response.Error(c, err)
				return
			}
			response.Success(c, http.StatusOK, "user logged out successfully", nil)
			return
		}
	}

	response.Error(c, apperror.ErrUnauthorized)
}

// LogoutAll handles POST /api/v1/auth/logout-all (terminates all active device sessions for this user)
func (h *Handler) LogoutAll(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	if err := h.authUsecase.LogoutAll(c.Request.Context(), userID); err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "all user device sessions terminated successfully", nil)
}

type accountSecurityUsecase interface {
	ChangePassword(ctx context.Context, userID string, req *ChangePasswordRequest) error
	LinkGoogleAccount(ctx context.Context, userID string, req *LinkGoogleRequest) error
}

// ChangePassword handles POST /api/v1/auth/change-password
func (h *Handler) ChangePassword(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}
	secUC, ok := h.authUsecase.(accountSecurityUsecase)
	if !ok {
		response.Error(c, apperror.ErrInternal)
		return
	}
	var req ChangePasswordRequest
	if !response.BindJSON(c, &req) {
		return
	}
	if err := secUC.ChangePassword(c.Request.Context(), userID, &req); err != nil {
		response.Error(c, err)
		return
	}
	response.Success(c, http.StatusOK, "password updated successfully", nil)
}

// LinkGoogleAccount handles POST /api/v1/auth/link-google
func (h *Handler) LinkGoogleAccount(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}
	secUC, ok := h.authUsecase.(accountSecurityUsecase)
	if !ok {
		response.Error(c, apperror.ErrInternal)
		return
	}
	var req LinkGoogleRequest
	if !response.BindJSON(c, &req) {
		return
	}
	if err := secUC.LinkGoogleAccount(c.Request.Context(), userID, &req); err != nil {
		response.Error(c, err)
		return
	}
	response.Success(c, http.StatusOK, "google account linked successfully", nil)
}

func appendNonNilHandlers(handlers ...gin.HandlerFunc) []gin.HandlerFunc {
	out := make([]gin.HandlerFunc, 0, len(handlers))
	for _, h := range handlers {
		if h != nil {
			out = append(out, h)
		}
	}
	return out
}

// RegisterRoutes registers public and protected /auth routes with isolated per-operation rate limiting
func (h *Handler) RegisterRoutes(rg *gin.RouterGroup, authMiddleware gin.HandlerFunc, optionalAuthMiddleware ...gin.HandlerFunc) {
	if authMiddleware == nil {
		panic("auth handler requires non-nil authMiddleware")
	}

	authPublic := rg.Group("/auth")
	{
		authPublic.POST("/register", appendNonNilHandlers(h.rateLimiters.Register, h.Register)...)
		authPublic.POST("/login", appendNonNilHandlers(h.rateLimiters.Login, h.Login)...)
		authPublic.POST("/google", appendNonNilHandlers(h.rateLimiters.Google, h.GoogleAuth)...)
		authPublic.POST("/refresh", appendNonNilHandlers(h.rateLimiters.Refresh, h.RefreshToken)...)

		// Allow Logout with optional bearer auth so clients with expired access token can logout using refresh_token in body.
		// Mount optAuth BEFORE rateLimiters.Logout so userID is populated in context for user-scoped rate limiting.
		var optAuth gin.HandlerFunc
		if len(optionalAuthMiddleware) > 0 && optionalAuthMiddleware[0] != nil {
			optAuth = optionalAuthMiddleware[0]
		}
		if optAuth != nil {
			authPublic.POST("/logout", appendNonNilHandlers(optAuth, h.rateLimiters.Logout, h.Logout)...)
		}
	}

	authProtected := rg.Group("/auth")
	authProtected.Use(authMiddleware)
	{
		if len(optionalAuthMiddleware) == 0 || optionalAuthMiddleware[0] == nil {
			authProtected.POST("/logout", appendNonNilHandlers(h.rateLimiters.Logout, h.Logout)...)
		}
		authProtected.POST("/logout-all", appendNonNilHandlers(h.rateLimiters.LogoutAll, h.LogoutAll)...)
		authProtected.POST("/change-password", appendNonNilHandlers(h.rateLimiters.Login, h.ChangePassword)...)
		authProtected.POST("/link-google", appendNonNilHandlers(h.rateLimiters.Google, h.LinkGoogleAccount)...)
	}
}
