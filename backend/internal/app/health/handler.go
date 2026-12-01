package health

import (
	"context"
	"crypto/subtle"
	"log"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/infrastructure/redis"

	"github.com/gin-gonic/gin"
	"golang.org/x/sync/singleflight"
)

const (
	// DefaultHealthRateLimit is the recommended per-IP rate limit per minute for /api/v1/health.
	DefaultHealthRateLimit = 30
	// DefaultHealthRateLimitMessage is the user-facing error message when /api/v1/health is rate-limited.
	DefaultHealthRateLimitMessage = "terlalu banyak permintaan health check, silakan coba lagi beberapa saat"
	defaultHealthCacheTTL         = 4 * time.Second
)

type healthSnapshot struct {
	pgStatus    string
	redisStatus string
	isHealthy   bool
	checkedAt   time.Time
}

// Handler manages system health inspection endpoints
type Handler struct {
	pg          *postgres.PostgresDB
	rdb         *redis.RedisClient
	rateLimiter gin.HandlerFunc
	healthToken string
	cacheTTL    time.Duration

	mu      sync.RWMutex
	cached  *healthSnapshot
	sfGroup singleflight.Group
}

// NewHandler creates a new Health Handler instance
func NewHandler(pg *postgres.PostgresDB, rdb *redis.RedisClient) *Handler {
	return NewHandlerWithRateLimiter(pg, rdb, nil)
}

// NewHandlerWithRateLimiter creates a new Health Handler with an optional rate limiter middleware.
func NewHandlerWithRateLimiter(pg *postgres.PostgresDB, rdb *redis.RedisClient, rateLimiter gin.HandlerFunc) *Handler {
	return &Handler{
		pg:          pg,
		rdb:         rdb,
		rateLimiter: rateLimiter,
		healthToken: strings.TrimSpace(os.Getenv("HEALTH_CHECK_TOKEN")),
		cacheTTL:    defaultHealthCacheTTL,
	}
}

// SetRateLimiter attaches or replaces the optional rate limiter middleware used on /health.
func (h *Handler) SetRateLimiter(rateLimiter gin.HandlerFunc) {
	if h == nil {
		return
	}
	h.rateLimiter = rateLimiter
}

func (h *Handler) probe() healthSnapshot {
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	pgStatus := "connected"
	redisStatus := "connected"
	pgOK := true
	redisOK := true

	var wg sync.WaitGroup
	wg.Add(2)

	go func() {
		defer wg.Done()
		if h.pg == nil {
			pgStatus = "disconnected"
			pgOK = false
			return
		}
		if err := h.pg.Ping(ctx); err != nil {
			log.Printf("health: postgres ping failed: %v", err)
			pgStatus = "disconnected"
			pgOK = false
		}
	}()

	go func() {
		defer wg.Done()
		if h.rdb == nil {
			redisStatus = "disconnected"
			redisOK = false
			return
		}
		if err := h.rdb.Ping(ctx); err != nil {
			log.Printf("health: redis ping failed: %v", err)
			redisStatus = "disconnected"
			redisOK = false
		}
	}()

	wg.Wait()
	isHealthy := pgOK && redisOK
	if !isHealthy {
		log.Printf("health: system degraded (postgres=%s, redis=%s)", pgStatus, redisStatus)
	}

	return healthSnapshot{
		pgStatus:    pgStatus,
		redisStatus: redisStatus,
		isHealthy:   isHealthy,
		checkedAt:   time.Now(),
	}
}

func (h *Handler) getSnapshot() healthSnapshot {
	ttl := h.cacheTTL
	if ttl <= 0 {
		ttl = defaultHealthCacheTTL
	}

	h.mu.RLock()
	if h.cached != nil && time.Since(h.cached.checkedAt) < ttl {
		snap := *h.cached
		h.mu.RUnlock()
		return snap
	}
	h.mu.RUnlock()

	val, _, _ := h.sfGroup.Do("health", func() (any, error) {
		h.mu.RLock()
		if h.cached != nil && time.Since(h.cached.checkedAt) < ttl {
			snap := *h.cached
			h.mu.RUnlock()
			return snap, nil
		}
		h.mu.RUnlock()

		snap := h.probe()
		h.mu.Lock()
		h.cached = &snap
		h.mu.Unlock()
		return snap, nil
	})

	if snap, ok := val.(healthSnapshot); ok {
		return snap
	}
	return h.probe()
}

func (h *Handler) isAuthorizedForDetails(c *gin.Context) bool {
	if h.healthToken == "" {
		return false
	}
	provided := strings.TrimSpace(c.GetHeader("X-Health-Token"))
	if provided == "" {
		return false
	}
	return subtle.ConstantTimeCompare([]byte(provided), []byte(h.healthToken)) == 1
}

// CheckHealth performs cached ping checks on Postgres and Redis and returns system readiness status.
// Public callers receive only the top-level status; component details require a matching X-Health-Token header.
func (h *Handler) CheckHealth(c *gin.Context) {
	snap := h.getSnapshot()
	includeDetails := h.isAuthorizedForDetails(c)

	if !snap.isHealthy {
		data := gin.H{
			"status": "degraded",
		}
		if includeDetails {
			data["postgres"] = snap.pgStatus
			data["redis"] = snap.redisStatus
		}
		c.JSON(http.StatusServiceUnavailable, gin.H{
			"success": false,
			"error":   "system components degraded",
			"code":    "SERVICE_UNAVAILABLE",
			"data":    data,
		})
		return
	}

	data := gin.H{
		"status": "healthy",
	}
	if includeDetails {
		data["postgres"] = snap.pgStatus
		data["redis"] = snap.redisStatus
	}
	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    data,
		"message": "system is fully operational",
	})
}

// RegisterRoutes registers health check endpoints to the router group
func (h *Handler) RegisterRoutes(rg *gin.RouterGroup) {
	if h.rateLimiter != nil {
		rg.GET("/health", h.rateLimiter, h.CheckHealth)
		return
	}
	rg.GET("/health", h.CheckHealth)
}

