package health_test

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"merantalk/backend/internal/app/health"
	"merantalk/backend/internal/shared/middleware"

	"github.com/gin-gonic/gin"
)

func TestHTTP_HealthCheck_DegradedWhenNil_MinimalPublicPayload(t *testing.T) {
	gin.SetMode(gin.TestMode)
	t.Setenv("HEALTH_CHECK_TOKEN", "secret-health-token")

	h := health.NewHandler(nil, nil)
	r := gin.New()
	v1 := r.Group("/api/v1")
	h.RegisterRoutes(v1)

	req, _ := http.NewRequest(http.MethodGet, "/api/v1/health", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusServiceUnavailable {
		t.Fatalf("expected 503 Service Unavailable for uninitialized db/redis, got: %d", w.Code)
	}

	var body struct {
		Success bool           `json:"success"`
		Code    string         `json:"code"`
		Data    map[string]any `json:"data"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatalf("failed to decode JSON response: %v", err)
	}
	if body.Data["status"] != "degraded" {
		t.Fatalf("expected status=degraded, got %v", body.Data["status"])
	}
	if _, hasPG := body.Data["postgres"]; hasPG {
		t.Fatalf("expected public response to omit postgres component details, got %+v", body.Data)
	}
	if _, hasRedis := body.Data["redis"]; hasRedis {
		t.Fatalf("expected public response to omit redis component details, got %+v", body.Data)
	}

	// Wrong token should still omit component details
	wrongReq, _ := http.NewRequest(http.MethodGet, "/api/v1/health", nil)
	wrongReq.Header.Set("X-Health-Token", "wrong-token")
	wrongW := httptest.NewRecorder()
	r.ServeHTTP(wrongW, wrongReq)
	var wrongBody struct {
		Data map[string]any `json:"data"`
	}
	_ = json.Unmarshal(wrongW.Body.Bytes(), &wrongBody)
	if _, hasPG := wrongBody.Data["postgres"]; hasPG {
		t.Fatalf("expected invalid token response to omit postgres details, got %+v", wrongBody.Data)
	}

	// Matching X-Health-Token includes component details
	authReq, _ := http.NewRequest(http.MethodGet, "/api/v1/health", nil)
	authReq.Header.Set("X-Health-Token", "secret-health-token")
	authW := httptest.NewRecorder()
	r.ServeHTTP(authW, authReq)
	if authW.Code != http.StatusServiceUnavailable {
		t.Fatalf("expected 503 with valid token, got %d", authW.Code)
	}
	var authBody struct {
		Data map[string]any `json:"data"`
	}
	if err := json.Unmarshal(authW.Body.Bytes(), &authBody); err != nil {
		t.Fatalf("failed to decode authorized response: %v", err)
	}
	if authBody.Data["postgres"] != "disconnected" || authBody.Data["redis"] != "disconnected" {
		t.Fatalf("expected component details with valid token, got %+v", authBody.Data)
	}
}

func TestHTTP_HealthCheck_RateLimiter(t *testing.T) {
	gin.SetMode(gin.TestMode)

	limiter := middleware.RateLimitMiddleware(2, time.Minute)
	h := health.NewHandlerWithRateLimiter(nil, nil, limiter)
	r := gin.New()
	v1 := r.Group("/api/v1")
	h.RegisterRoutes(v1)

	for i := 0; i < 2; i++ {
		req, _ := http.NewRequest(http.MethodGet, "/api/v1/health", nil)
		req.RemoteAddr = "203.0.113.10:1234"
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		if w.Code != http.StatusServiceUnavailable {
			t.Fatalf("request %d: expected 503, got %d", i+1, w.Code)
		}
	}

	req, _ := http.NewRequest(http.MethodGet, "/api/v1/health", nil)
	req.RemoteAddr = "203.0.113.10:1234"
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if w.Code != http.StatusTooManyRequests {
		t.Fatalf("3rd request: expected 429 Too Many Requests, got %d", w.Code)
	}
}

