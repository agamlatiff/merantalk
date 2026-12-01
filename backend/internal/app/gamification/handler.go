package gamification

import (
	"net/http"
	"strconv"
	"strings"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/response"
	"github.com/gin-gonic/gin"
)

// Handler handles HTTP requests for the gamification shop, chests, cosmetics, quests, and badges
type Handler struct {
	gamificationUsecase Usecase
	mutationLimiter     gin.HandlerFunc
	shopRateLimiter     gin.HandlerFunc
}

// NewHandler creates a new Gamification Handler instance
func NewHandler(gamificationUsecase Usecase) *Handler {
	return &Handler{gamificationUsecase: gamificationUsecase}
}

// NewHandlerWithRateLimiter creates a Gamification Handler with rate limiting on mutation endpoints
func NewHandlerWithRateLimiter(gamificationUsecase Usecase, mutationLimiter gin.HandlerFunc) *Handler {
	return &Handler{
		gamificationUsecase: gamificationUsecase,
		mutationLimiter:     mutationLimiter,
	}
}

// NewHandlerWithRateLimiters creates a Gamification Handler with rate limiters for both mutations and public shop reads
func NewHandlerWithRateLimiters(
	gamificationUsecase Usecase,
	mutationLimiter gin.HandlerFunc,
	shopRateLimiter gin.HandlerFunc,
) *Handler {
	return &Handler{
		gamificationUsecase: gamificationUsecase,
		mutationLimiter:     mutationLimiter,
		shopRateLimiter:     shopRateLimiter,
	}
}

// GetStatus handles GET /api/v1/gamification/status
func (h *Handler) GetStatus(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	status, err := h.gamificationUsecase.GetStatus(c.Request.Context(), userID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "gamification status retrieved successfully", status)
}

// ListShopItems handles public GET /api/v1/gamification/shop?category=&limit=&cursor=
func (h *Handler) ListShopItems(c *gin.Context) {
	limit := 0
	if limitRaw := strings.TrimSpace(c.Query("limit")); limitRaw != "" {
		parsed, err := strconv.Atoi(limitRaw)
		if err != nil || parsed < 1 {
			response.Error(c, apperror.NewBadRequestError("INVALID_LIMIT", "parameter limit harus berupa angka positif", nil))
			return
		}
		limit = parsed
	}

	page, err := h.gamificationUsecase.ListShopItems(c.Request.Context(), ShopCatalogFilter{
		Category: c.Query("category"),
		Limit:    limit,
		Cursor:   c.Query("cursor"),
	})
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "shop items retrieved successfully", page)
}

// BuyShopItem handles POST /api/v1/gamification/shop/buy
func (h *Handler) BuyShopItem(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	var req ShopBuyRequest
	if !response.BindJSON(c, &req) {
		return
	}

	inventoryItem, status, err := h.gamificationUsecase.BuyShopItem(c.Request.Context(), userID, req.ItemID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "shop item purchased successfully", gin.H{
		"purchased_item": inventoryItem,
		"status":         status,
	})
}

// ActivateShopItem handles POST /api/v1/gamification/shop/activate
func (h *Handler) ActivateShopItem(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	var req ShopActivateRequest
	if !response.BindJSON(c, &req) {
		return
	}

	status, err := h.gamificationUsecase.ActivateShopItem(c.Request.Context(), userID, req.ItemID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "shop item activated successfully", gin.H{
		"status": status,
	})
}

// ListBadges handles GET /api/v1/gamification/badges
func (h *Handler) ListBadges(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	catalog, userBadges, err := h.gamificationUsecase.ListBadges(c.Request.Context(), userID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "badges retrieved successfully", gin.H{
		"catalog":     catalog,
		"user_badges": userBadges,
	})
}

// ClaimDailyChest handles POST /api/v1/gamification/chests/claim
func (h *Handler) ClaimDailyChest(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	var req ClaimChestRequest
	if !response.BindJSON(c, &req) {
		return
	}

	claim, status, err := h.gamificationUsecase.ClaimDailyChest(c.Request.Context(), userID, req.Tier)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "daily chest claimed successfully", gin.H{
		"claim":  claim,
		"status": status,
	})
}

// GetDailyQuests handles GET /api/v1/gamification/daily-quests
func (h *Handler) GetDailyQuests(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	quests, err := h.gamificationUsecase.GetDailyQuests(c.Request.Context(), userID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "daily quests retrieved successfully", quests)
}

// ClaimDailyQuest handles POST /api/v1/gamification/daily-quests/:id/claim
func (h *Handler) ClaimDailyQuest(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	questID := c.Param("id")
	res, err := h.gamificationUsecase.ClaimDailyQuest(c.Request.Context(), userID, questID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "daily quest claimed successfully", res)
}

// ClaimMonthlyBadge handles POST /api/v1/gamification/monthly-badge/claim
func (h *Handler) ClaimMonthlyBadge(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	claim, status, err := h.gamificationUsecase.ClaimMonthlyBadge(c.Request.Context(), userID)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "monthly badge claimed successfully", gin.H{
		"claim":  claim,
		"status": status,
	})
}

// EquipCosmetic handles POST /api/v1/gamification/cosmetics/equip
func (h *Handler) EquipCosmetic(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	var req EquipCosmeticRequest
	if !response.BindJSON(c, &req) {
		return
	}

	status, err := h.gamificationUsecase.EquipCosmetic(c.Request.Context(), userID, &req)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "cosmetic updated successfully", gin.H{
		"status": status,
	})
}

// RegisterRoutes registers public shop reads and protected gamification endpoints
func (h *Handler) RegisterRoutes(rg *gin.RouterGroup, authMiddleware gin.HandlerFunc) {
	if authMiddleware == nil {
		panic("gamification.Handler.RegisterRoutes requires non-nil authMiddleware")
	}

	publicGroup := rg.Group("/gamification")
	if h.shopRateLimiter != nil {
		publicGroup.GET("/shop", h.shopRateLimiter, h.ListShopItems)
	} else {
		publicGroup.GET("/shop", h.ListShopItems)
	}

	group := rg.Group("/gamification")
	group.Use(authMiddleware)

	group.GET("/status", h.GetStatus)
	group.GET("/badges", h.ListBadges)
	group.GET("/daily-quests", h.GetDailyQuests)

	if h.mutationLimiter != nil {
		group.POST("/shop/buy", h.mutationLimiter, h.BuyShopItem)
		group.POST("/shop/activate", h.mutationLimiter, h.ActivateShopItem)
		group.POST("/cosmetics/equip", h.mutationLimiter, h.EquipCosmetic)
		group.POST("/chests/claim", h.mutationLimiter, h.ClaimDailyChest)
		group.POST("/daily-quests/:id/claim", h.mutationLimiter, h.ClaimDailyQuest)
		group.POST("/monthly-badge/claim", h.mutationLimiter, h.ClaimMonthlyBadge)
	} else {
		group.POST("/shop/buy", h.BuyShopItem)
		group.POST("/shop/activate", h.ActivateShopItem)
		group.POST("/cosmetics/equip", h.EquipCosmetic)
		group.POST("/chests/claim", h.ClaimDailyChest)
		group.POST("/daily-quests/:id/claim", h.ClaimDailyQuest)
		group.POST("/monthly-badge/claim", h.ClaimMonthlyBadge)
	}
}
