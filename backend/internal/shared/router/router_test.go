package router_test

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"merantalk/backend/internal/app/health"
	"merantalk/backend/internal/shared/router"
	"github.com/gin-gonic/gin"
)

func TestSetupRouter_HealthEndpoint(t *testing.T) {
	gin.SetMode(gin.TestMode)

	r := router.SetupRouter(&router.Config{
		HealthHandler: health.NewHandler(nil, nil),
	})

	req, _ := http.NewRequest(http.MethodGet, "/api/v1/health", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	// Since db/redis are nil, health returns 503 Service Unavailable
	if w.Code != http.StatusServiceUnavailable {
		t.Fatalf("expected 503 from degraded health check, got %d", w.Code)
	}
}

func TestSetupRouter_VercelTrustedPlatform(t *testing.T) {
	gin.SetMode(gin.TestMode)

	t.Run("vercel_enabled_extracts_vercel_header_and_blocks_xff_spoofing", func(t *testing.T) {
		t.Setenv("VERCEL", "1")
		r := router.SetupRouter(&router.Config{})
		r.GET("/ip", func(c *gin.Context) {
			c.String(http.StatusOK, c.ClientIP())
		})

		// Both headers present: must use X-Vercel-Forwarded-For, ignoring spoofed X-Forwarded-For
		req := httptest.NewRequest(http.MethodGet, "/ip", nil)
		req.RemoteAddr = "10.0.0.5:12345"
		req.Header.Set("X-Forwarded-For", "198.51.100.99")
		req.Header.Set("X-Vercel-Forwarded-For", "203.0.113.42")
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		if got := w.Body.String(); got != "203.0.113.42" {
			t.Fatalf("expected ClientIP 203.0.113.42 from X-Vercel-Forwarded-For, got %q", got)
		}

		// Only spoofed X-Forwarded-For present: must fall back to RemoteAddr
		spoofReq := httptest.NewRequest(http.MethodGet, "/ip", nil)
		spoofReq.RemoteAddr = "10.0.0.5:12345"
		spoofReq.Header.Set("X-Forwarded-For", "198.51.100.99")
		spoofW := httptest.NewRecorder()
		r.ServeHTTP(spoofW, spoofReq)
		if got := spoofW.Body.String(); got != "10.0.0.5" {
			t.Fatalf("expected spoofed X-Forwarded-For to be ignored and fall back to 10.0.0.5, got %q", got)
		}
	})

	t.Run("non_vercel_ignores_vercel_header", func(t *testing.T) {
		t.Setenv("VERCEL", "")
		r := router.SetupRouter(&router.Config{})
		r.GET("/ip", func(c *gin.Context) {
			c.String(http.StatusOK, c.ClientIP())
		})

		req := httptest.NewRequest(http.MethodGet, "/ip", nil)
		req.RemoteAddr = "10.0.0.5:12345"
		req.Header.Set("X-Vercel-Forwarded-For", "203.0.113.42")
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		if got := w.Body.String(); got != "10.0.0.5" {
			t.Fatalf("expected X-Vercel-Forwarded-For to be ignored when VERCEL!=1, got %q", got)
		}
	})
}

