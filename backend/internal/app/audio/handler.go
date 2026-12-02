package audio

import (
	"net/http"
	"time"

	"merantalk/backend/internal/shared/middleware"
	"merantalk/backend/internal/shared/response"

	"github.com/gin-gonic/gin"
)

// Handler exposes HTTP endpoints for Neural TTS pronunciation URL resolution.
type Handler struct {
	audioUsecase     Usecase
	pronounceLimiter gin.HandlerFunc
}

// NewHandler creates an Audio Handler with default in-memory rate limiting.
func NewHandler(audioUsecase Usecase) *Handler {
	return NewHandlerWithRateLimiter(audioUsecase, nil)
}

// NewHandlerWithRateLimiter creates an Audio Handler with a custom rate limiter.
func NewHandlerWithRateLimiter(audioUsecase Usecase, pronounceLimiter gin.HandlerFunc) *Handler {
	if pronounceLimiter == nil {
		pronounceLimiter = middleware.UserOrIPRateLimitMiddleware(DefaultPronounceRateLimit, time.Minute, DefaultPronounceMessage)
	}
	return &Handler{
		audioUsecase:     audioUsecase,
		pronounceLimiter: pronounceLimiter,
	}
}

// Status handles GET /api/v1/audio/status
func (h *Handler) Status(c *gin.Context) {
	c.Header("Cache-Control", "public, max-age=60")
	response.Success(c, http.StatusOK, "audio status retrieved", gin.H{
		"enabled": h.audioUsecase.IsCloudEnabled(),
	})
}

// Pronounce handles GET /api/v1/audio/pronounce?text=...&lang=...
func (h *Handler) Pronounce(c *gin.Context) {
	text := c.Query("text")
	lang := c.DefaultQuery("lang", "ja-JP")

	res, err := h.audioUsecase.Pronounce(c.Request.Context(), text, lang)
	if err != nil {
		response.Error(c, err)
		return
	}
	c.Header("Cache-Control", "public, max-age=86400")
	response.Success(c, http.StatusOK, "audio resolved", res)
}

// RegisterRoutes attaches /audio routes onto /api/v1.
func (h *Handler) RegisterRoutes(rg *gin.RouterGroup, optionalAuthMiddleware gin.HandlerFunc) {
	audioGroup := rg.Group("/audio")
	if optionalAuthMiddleware != nil {
		audioGroup.Use(optionalAuthMiddleware)
	}
	audioGroup.GET("/status", h.Status)
	audioGroup.GET("/pronounce", h.pronounceLimiter, h.Pronounce)
}
