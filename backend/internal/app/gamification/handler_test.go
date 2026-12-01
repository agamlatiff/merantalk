package gamification_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"merantalk/backend/internal/app/gamification"
	"merantalk/backend/internal/app/user"
	"github.com/gin-gonic/gin"
)

func setupGamificationTestRouter() (*gin.Engine, *gamification.MockRepository) {
	gin.SetMode(gin.TestMode)

	gamificationRepo := gamification.NewMockRepository()
	gamificationRepo.Stats["usr-123"] = &user.UserGamificationStats{
		XP:           100,
		CurrentLevel: 2,
		Streak:       3,
		Gems:         300,
	}
	gamificationRepo.DailyQuestsDone["usr-123"] = 3
	itemID := "streak-freeze"
	gamificationRepo.ShopItems[itemID] = &gamification.ShopItem{
		ID:          itemID,
		Title:       "Streak Freeze (1 Hari)",
		Category:    "protection",
		ItemType:    "consumable",
		SortOrder:   1,
		PriceGems:   20,
		IsActive:    true,
		IsAvailable: true,
	}
	gamificationRepo.ShopItems["frame-sakura"] = &gamification.ShopItem{
		ID:          "frame-sakura",
		Title:       "Bingkai Sakura Emas",
		Category:    "cosmetic",
		ItemType:    "cosmetic",
		SortOrder:   8,
		PriceGems:   80,
		IsActive:    true,
		IsAvailable: true,
	}

	uc := gamification.NewUsecase(gamificationRepo)
	h := gamification.NewHandler(uc)

	mockAuth := func(c *gin.Context) {
		c.Set("userID", "usr-123")
		c.Next()
	}

	r := gin.New()
	v1 := r.Group("/api/v1")
	h.RegisterRoutes(v1, mockAuth)

	return r, gamificationRepo
}

func TestHTTP_GetStatus(t *testing.T) {
	r, _ := setupGamificationTestRouter()

	req, _ := http.NewRequest(http.MethodGet, "/api/v1/gamification/status", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 OK, got: %d, body: %s", w.Code, w.Body.String())
	}
}

func TestHTTP_ListShopItems_PublicWithoutAuthAndPagination(t *testing.T) {
	gin.SetMode(gin.TestMode)
	repo := gamification.NewMockRepository()
	repo.ShopItems["streak-freeze"] = &gamification.ShopItem{
		ID: "streak-freeze", Title: "Streak Freeze", Category: "protection", ItemType: "consumable", SortOrder: 1, PriceGems: 20, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["frame-sakura"] = &gamification.ShopItem{
		ID: "frame-sakura", Title: "Bingkai Sakura", Category: "cosmetic", ItemType: "cosmetic", SortOrder: 8, PriceGems: 80, IsActive: true, IsAvailable: true,
	}

	shopLimiterHit := false
	shopLimiter := func(c *gin.Context) {
		shopLimiterHit = true
		c.Next()
	}
	rejectAuth := func(c *gin.Context) {
		c.AbortWithStatus(http.StatusUnauthorized)
	}

	uc := gamification.NewUsecase(repo)
	h := gamification.NewHandlerWithRateLimiters(uc, nil, shopLimiter)
	r := gin.New()
	h.RegisterRoutes(r.Group("/api/v1"), rejectAuth)

	// Public GET /shop succeeds even when authMiddleware rejects all requests!
	req, _ := http.NewRequest(http.MethodGet, "/api/v1/gamification/shop?limit=1", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for public shop, got: %d, body: %s", w.Code, w.Body.String())
	}
	if !shopLimiterHit {
		t.Fatalf("expected shopRateLimiter to execute on public GET /shop")
	}

	var parsed struct {
		Success bool                         `json:"success"`
		Data    gamification.ShopCatalogPage `json:"data"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &parsed); err != nil {
		t.Fatalf("failed to decode shop page: %v", err)
	}
	if len(parsed.Data.Items) != 1 || !parsed.Data.HasMore || parsed.Data.TotalCount != 2 || parsed.Data.NextCursor == "" {
		t.Fatalf("unexpected shop page payload: %+v", parsed.Data)
	}

	// Malformed cursor -> 400
	badCursorReq, _ := http.NewRequest(http.MethodGet, "/api/v1/gamification/shop?cursor=!!!bad!!!", nil)
	badCursorW := httptest.NewRecorder()
	r.ServeHTTP(badCursorW, badCursorReq)
	if badCursorW.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for malformed cursor, got %d: %s", badCursorW.Code, badCursorW.Body.String())
	}

	// Invalid category -> 400
	badCatReq, _ := http.NewRequest(http.MethodGet, "/api/v1/gamification/shop?category=invalid", nil)
	badCatW := httptest.NewRecorder()
	r.ServeHTTP(badCatW, badCatReq)
	if badCatW.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for invalid category, got %d: %s", badCatW.Code, badCatW.Body.String())
	}

	// Protected mutation still requires auth -> 401
	buyReq, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/shop/buy", bytes.NewBufferString(`{"item_id":"streak-freeze"}`))
	buyReq.Header.Set("Content-Type", "application/json")
	buyW := httptest.NewRecorder()
	r.ServeHTTP(buyW, buyReq)
	if buyW.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401 for unauthenticated POST /shop/buy, got %d", buyW.Code)
	}
}

func TestHTTP_BuyShopItem(t *testing.T) {
	r, _ := setupGamificationTestRouter()

	body, _ := json.Marshal(gamification.ShopBuyRequest{ItemID: "streak-freeze"})
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/shop/buy", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 OK, got: %d, body: %s", w.Code, w.Body.String())
	}
}

func TestHTTP_ClaimDailyChest_ConflictOnDuplicate(t *testing.T) {
	r, _ := setupGamificationTestRouter()

	body, _ := json.Marshal(gamification.ClaimChestRequest{Tier: 1})

	req1, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/chests/claim", bytes.NewBuffer(body))
	req1.Header.Set("Content-Type", "application/json")
	w1 := httptest.NewRecorder()
	r.ServeHTTP(w1, req1)
	if w1.Code != http.StatusOK {
		t.Fatalf("expected 200 OK, got: %d, body: %s", w1.Code, w1.Body.String())
	}

	req2, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/chests/claim", bytes.NewBuffer(body))
	req2.Header.Set("Content-Type", "application/json")
	w2 := httptest.NewRecorder()
	r.ServeHTTP(w2, req2)
	if w2.Code != http.StatusConflict {
		t.Fatalf("expected 409 Conflict on duplicate claim, got: %d, body: %s", w2.Code, w2.Body.String())
	}
}

func TestHTTP_ListBadges_And_EquipCosmetic(t *testing.T) {
	r, repo := setupGamificationTestRouter()

	badgesReq, _ := http.NewRequest(http.MethodGet, "/api/v1/gamification/badges", nil)
	badgesW := httptest.NewRecorder()
	r.ServeHTTP(badgesW, badgesReq)
	if badgesW.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for GET /badges, got %d: %s", badgesW.Code, badgesW.Body.String())
	}

	// Mismatched slot -> 400
	badBody, _ := json.Marshal(map[string]any{"slot": "frame", "item_id": "title-polyglot"})
	badReq, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/cosmetics/equip", bytes.NewBuffer(badBody))
	badReq.Header.Set("Content-Type", "application/json")
	badW := httptest.NewRecorder()
	r.ServeHTTP(badW, badReq)
	if badW.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for mismatched cosmetic slot, got %d: %s", badW.Code, badW.Body.String())
	}

	// Owned frame -> 200
	repo.Inventory["usr-123"] = []gamification.UserInventoryItem{
		{UserID: "usr-123", ItemID: "frame-sakura", Quantity: 1},
	}
	okBody, _ := json.Marshal(map[string]any{"slot": "frame", "item_id": "frame-sakura"})
	okReq, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/cosmetics/equip", bytes.NewBuffer(okBody))
	okReq.Header.Set("Content-Type", "application/json")
	okW := httptest.NewRecorder()
	r.ServeHTTP(okW, okReq)
	if okW.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for equip cosmetic, got %d: %s", okW.Code, okW.Body.String())
	}
}

func TestHTTP_GetAndClaimDailyQuests(t *testing.T) {
	r, repo := setupGamificationTestRouter()
	repo.DailyQuests["usr-123"] = []gamification.DailyQuestItem{
		{
			ID:              "dq-1",
			Code:            "dq_lesson_1",
			SlotCategory:    "curriculum",
			Title:           "Tuntaskan 1 Pelajaran Bahasa",
			ChipLabel:       "PELAJARAN",
			MetricType:      "lessons_completed",
			CurrentValue:    1,
			TargetValue:     1,
			ProgressPercent: 100,
			ProgressText:    "1/1",
			XPReward:        50,
			Route:           "/curriculum",
			IconName:        "book-open",
			IsCompleted:     true,
			IsClaimed:       false,
		},
		{
			ID:              "dq-2",
			Code:            "dq_fc_review_3",
			SlotCategory:    "flashcard",
			Title:           "Ulas 3 Kartu Flashcard",
			ChipLabel:       "KOSAKATA",
			MetricType:      "flashcards_reviewed",
			CurrentValue:    1,
			TargetValue:     3,
			ProgressPercent: 33,
			ProgressText:    "1/3 Kartu",
			XPReward:        30,
			Route:           "/flashcards",
			IconName:        "cards",
			IsCompleted:     false,
			IsClaimed:       false,
		},
	}

	reqList, _ := http.NewRequest(http.MethodGet, "/api/v1/gamification/daily-quests", nil)
	wList := httptest.NewRecorder()
	r.ServeHTTP(wList, reqList)
	if wList.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for GET /daily-quests, got %d: %s", wList.Code, wList.Body.String())
	}

	// Claim incomplete quest -> 400
	reqIncomplete, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/daily-quests/dq-2/claim", nil)
	wIncomplete := httptest.NewRecorder()
	r.ServeHTTP(wIncomplete, reqIncomplete)
	if wIncomplete.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for incomplete daily quest, got %d: %s", wIncomplete.Code, wIncomplete.Body.String())
	}

	// Claim completed quest -> 200
	reqClaim, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/daily-quests/dq-1/claim", nil)
	wClaim := httptest.NewRecorder()
	r.ServeHTTP(wClaim, reqClaim)
	if wClaim.Code != http.StatusOK {
		t.Fatalf("expected 200 for claiming completed daily quest, got %d: %s", wClaim.Code, wClaim.Body.String())
	}

	// Duplicate claim -> 409 Conflict
	reqDup, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/daily-quests/dq-1/claim", nil)
	wDup := httptest.NewRecorder()
	r.ServeHTTP(wDup, reqDup)
	if wDup.Code != http.StatusConflict {
		t.Fatalf("expected 409 Conflict on duplicate daily quest claim, got %d: %s", wDup.Code, wDup.Body.String())
	}
}

func TestHTTP_ActivateShopItemAndClaimMonthlyBadge(t *testing.T) {
	r, repo := setupGamificationTestRouter()
	repo.Inventory["usr-123"] = []gamification.UserInventoryItem{
		{UserID: "usr-123", ItemID: "xp-booster", Quantity: 1},
	}

	actBody, _ := json.Marshal(gamification.ShopActivateRequest{ItemID: "xp-booster"})
	actReq, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/shop/activate", bytes.NewBuffer(actBody))
	actReq.Header.Set("Content-Type", "application/json")
	actW := httptest.NewRecorder()
	r.ServeHTTP(actW, actReq)
	if actW.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for POST /shop/activate, got %d: %s", actW.Code, actW.Body.String())
	}

	// Below 25 monthly completions -> 400
	repo.MonthlyCompleted["usr-123"] = 10
	mbReqFail, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/monthly-badge/claim", nil)
	mbWFail := httptest.NewRecorder()
	r.ServeHTTP(mbWFail, mbReqFail)
	if mbWFail.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 when below 25 monthly completions, got %d: %s", mbWFail.Code, mbWFail.Body.String())
	}

	// Reaches 25 -> 200, then 409 on duplicate
	repo.MonthlyCompleted["usr-123"] = 25
	mbReqOK, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/monthly-badge/claim", nil)
	mbWOK := httptest.NewRecorder()
	r.ServeHTTP(mbWOK, mbReqOK)
	if mbWOK.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for POST /monthly-badge/claim, got %d: %s", mbWOK.Code, mbWOK.Body.String())
	}

	mbReqDup, _ := http.NewRequest(http.MethodPost, "/api/v1/gamification/monthly-badge/claim", nil)
	mbWDup := httptest.NewRecorder()
	r.ServeHTTP(mbWDup, mbReqDup)
	if mbWDup.Code != http.StatusConflict {
		t.Fatalf("expected 409 Conflict on duplicate monthly badge claim, got %d: %s", mbWDup.Code, mbWDup.Body.String())
	}
}
