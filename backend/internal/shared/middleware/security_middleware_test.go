package middleware_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"merantalk/backend/internal/shared/middleware"

	"github.com/gin-gonic/gin"
	"github.com/redis/go-redis/v9"
)

func TestCORSMiddleware_RejectsWildcardAndAllowsExplicitOrigin(t *testing.T) {
	gin.SetMode(gin.TestMode)

	r := gin.New()
	r.Use(middleware.CORSMiddleware([]string{"*", "https://merantalk.vercel.app/"}))
	r.GET("/ping", func(c *gin.Context) {
		c.String(http.StatusOK, "pong")
	})

	// Explicit origin should be allowed
	allowedReq := httptest.NewRequest(http.MethodGet, "/ping", nil)
	allowedReq.Header.Set("Origin", "https://merantalk.vercel.app")
	allowedW := httptest.NewRecorder()
	r.ServeHTTP(allowedW, allowedReq)
	if got := allowedW.Header().Get("Access-Control-Allow-Origin"); got != "https://merantalk.vercel.app" {
		t.Fatalf("expected Access-Control-Allow-Origin=https://merantalk.vercel.app, got %q", got)
	}

	// Unlisted origin must not receive wildcard or reflected origin
	disallowedReq := httptest.NewRequest(http.MethodGet, "/ping", nil)
	disallowedReq.Header.Set("Origin", "https://evil.example.com")
	disallowedW := httptest.NewRecorder()
	r.ServeHTTP(disallowedW, disallowedReq)
	if got := disallowedW.Header().Get("Access-Control-Allow-Origin"); got != "" {
		t.Fatalf("expected empty Access-Control-Allow-Origin for disallowed origin, got %q", got)
	}
}

func TestSecurityHeadersMiddleware(t *testing.T) {
	gin.SetMode(gin.TestMode)

	t.Run("development_sets_csp_without_hsts", func(t *testing.T) {
		t.Setenv("ENV", "development")
		r := gin.New()
		r.Use(middleware.SecurityHeadersMiddleware())
		r.GET("/test", func(c *gin.Context) { c.Status(http.StatusOK) })

		w := httptest.NewRecorder()
		r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/test", nil))

		if got := w.Header().Get("X-Content-Type-Options"); got != "nosniff" {
			t.Fatalf("expected X-Content-Type-Options=nosniff, got %q", got)
		}
		if got := w.Header().Get("Referrer-Policy"); got != "strict-origin-when-cross-origin" {
			t.Fatalf("expected Referrer-Policy=strict-origin-when-cross-origin, got %q", got)
		}
		if got := w.Header().Get("Content-Security-Policy"); got != "default-src 'none'; frame-ancestors 'none'" {
			t.Fatalf("unexpected Content-Security-Policy: %q", got)
		}
		if got := w.Header().Get("Strict-Transport-Security"); got != "" {
			t.Fatalf("expected no HSTS in development, got %q", got)
		}
	})

	t.Run("production_sets_hsts", func(t *testing.T) {
		t.Setenv("ENV", "production")
		r := gin.New()
		r.Use(middleware.SecurityHeadersMiddleware())
		r.GET("/test", func(c *gin.Context) { c.Status(http.StatusOK) })

		w := httptest.NewRecorder()
		r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/test", nil))

		if got := w.Header().Get("Strict-Transport-Security"); !strings.Contains(got, "max-age=") {
			t.Fatalf("expected HSTS header in production, got %q", got)
		}
	})
}

func TestBodySizeLimitMiddleware_Returns413PayloadTooLarge(t *testing.T) {
	gin.SetMode(gin.TestMode)

	r := gin.New()
	r.Use(middleware.BodySizeLimitMiddleware(64))
	r.POST("/submit", func(c *gin.Context) {
		c.Status(http.StatusOK)
	})

	oversized := bytes.Repeat([]byte("a"), 128)
	req := httptest.NewRequest(http.MethodPost, "/submit", bytes.NewReader(oversized))
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusRequestEntityTooLarge {
		t.Fatalf("expected 413 Request Entity Too Large, got %d", w.Code)
	}
	var body map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatalf("failed to parse 413 response JSON: %v", err)
	}
	if body["code"] != "PAYLOAD_TOO_LARGE" {
		t.Fatalf("expected code=PAYLOAD_TOO_LARGE, got %v", body["code"])
	}
}

func TestRateLimitMiddleware_Returns429TooManyRequests(t *testing.T) {
	gin.SetMode(gin.TestMode)

	r := gin.New()
	r.Use(middleware.RateLimitMiddleware(2, time.Minute))
	r.GET("/limited", func(c *gin.Context) {
		c.Status(http.StatusOK)
	})

	for i := 0; i < 2; i++ {
		req := httptest.NewRequest(http.MethodGet, "/limited", nil)
		req.RemoteAddr = "198.51.100.5:4321"
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		if w.Code != http.StatusOK {
			t.Fatalf("request %d: expected 200, got %d", i+1, w.Code)
		}
	}

	req := httptest.NewRequest(http.MethodGet, "/limited", nil)
	req.RemoteAddr = "198.51.100.5:4321"
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusTooManyRequests {
		t.Fatalf("expected 429 Too Many Requests, got %d", w.Code)
	}
	if w.Header().Get("Retry-After") == "" {
		t.Fatal("expected Retry-After header on 429 response")
	}
	var body map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatalf("failed to parse 429 JSON: %v", err)
	}
	if body["code"] != "TOO_MANY_REQUESTS" {
		t.Fatalf("expected code=TOO_MANY_REQUESTS, got %v", body["code"])
	}
}

func TestDistributedRateLimitMiddleware_FallbacksOnNilAndRedisError(t *testing.T) {
	gin.SetMode(gin.TestMode)

	t.Run("nil_redis_falls_back_to_in_memory", func(t *testing.T) {
		r := gin.New()
		r.Use(middleware.DistributedUserOrIPRateLimitMiddleware(nil, "test:nil", 1, time.Minute, "too many"))
		r.GET("/item", func(c *gin.Context) { c.Status(http.StatusOK) })

		req1 := httptest.NewRequest(http.MethodGet, "/item", nil)
		req1.RemoteAddr = "198.51.100.11:1111"
		w1 := httptest.NewRecorder()
		r.ServeHTTP(w1, req1)
		if w1.Code != http.StatusOK {
			t.Fatalf("expected first request 200, got %d", w1.Code)
		}

		req2 := httptest.NewRequest(http.MethodGet, "/item", nil)
		req2.RemoteAddr = "198.51.100.11:1111"
		w2 := httptest.NewRecorder()
		r.ServeHTTP(w2, req2)
		if w2.Code != http.StatusTooManyRequests {
			t.Fatalf("expected second request 429 from fallback, got %d", w2.Code)
		}
	})

	t.Run("unreachable_redis_falls_back_quickly", func(t *testing.T) {
		badClient := redis.NewClient(&redis.Options{
			Addr:        "127.0.0.1:1",
			DialTimeout: 50 * time.Millisecond,
			MaxRetries:  0,
		})
		defer func() { _ = badClient.Close() }()

		r := gin.New()
		r.Use(middleware.DistributedUserOrIPRateLimitMiddleware(badClient, "test:err", 1, time.Minute, "too many"))
		r.GET("/item", func(c *gin.Context) { c.Status(http.StatusOK) })

		req1 := httptest.NewRequest(http.MethodGet, "/item", nil)
		req1.RemoteAddr = "198.51.100.12:2222"
		w1 := httptest.NewRecorder()
		r.ServeHTTP(w1, req1)
		if w1.Code != http.StatusOK {
			t.Fatalf("expected first request 200 via fallback on redis error, got %d", w1.Code)
		}

		req2 := httptest.NewRequest(http.MethodGet, "/item", nil)
		req2.RemoteAddr = "198.51.100.12:2222"
		w2 := httptest.NewRecorder()
		r.ServeHTTP(w2, req2)
		if w2.Code != http.StatusTooManyRequests {
			t.Fatalf("expected second request 429 via fallback on redis error, got %d", w2.Code)
		}
	})
}
