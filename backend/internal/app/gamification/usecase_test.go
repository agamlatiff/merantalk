package gamification_test

import (
	"context"
	"errors"
	"strings"
	"testing"
	"time"

	"merantalk/backend/internal/app/gamification"
	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/apperror"
)

type stubCurriculumCacheInvalidator struct {
	invalidatedUsers []string
}

func (s *stubCurriculumCacheInvalidator) InvalidateCurriculum(_ context.Context, userID string) error {
	s.invalidatedUsers = append(s.invalidatedUsers, userID)
	return nil
}

type stubLeaderboardCacheInvalidator struct {
	calls int
}

func (s *stubLeaderboardCacheInvalidator) InvalidateWeeklyLeaderboard(_ context.Context) {
	s.calls++
}

func setupMockGamificationRepo() *gamification.MockRepository {
	repo := gamification.NewMockRepository()
	repo.Stats["user-1"] = &user.UserGamificationStats{
		XP:           100,
		CurrentLevel: 2,
		Streak:       5,
		Gems:         50,
	}
	repo.DailyQuestsDone["user-1"] = 3
	repo.Inventory["user-1"] = []gamification.UserInventoryItem{
		{ID: "inv-1", UserID: "user-1", ItemID: "streak-freeze", Quantity: 1},
	}
	repo.ShopItems["streak-freeze"] = &gamification.ShopItem{
		ID: "streak-freeze", Title: "Streak Freeze (1 Hari)", Category: "protection", ItemType: "consumable", SortOrder: 1, PriceGems: 20, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["streak-freeze-pack"] = &gamification.ShopItem{
		ID: "streak-freeze-pack", Title: "Paket 3x Streak Freeze", Category: "protection", ItemType: "consumable", SortOrder: 2, PriceGems: 50, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["streak-repair"] = &gamification.ShopItem{
		ID: "streak-repair", Title: "Pulihkan Streak", Category: "protection", ItemType: "instant", SortOrder: 3, PriceGems: 60, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["xp-booster"] = &gamification.ShopItem{
		ID: "xp-booster", Title: "XP Booster 2x (15 Menit)", Category: "booster", ItemType: "consumable", SortOrder: 4, PriceGems: 35, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["xp-booster-30"] = &gamification.ShopItem{
		ID: "xp-booster-30", Title: "XP Booster 2x (30 Menit)", Category: "booster", ItemType: "consumable", SortOrder: 5, PriceGems: 60, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["xp-booster-60"] = &gamification.ShopItem{
		ID: "xp-booster-60", Title: "XP Booster 2x (60 Menit)", Category: "booster", ItemType: "consumable", SortOrder: 6, PriceGems: 100, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["pro-trial-pass"] = &gamification.ShopItem{
		ID: "pro-trial-pass", Title: "Tiket Coba Pro 24 Jam", Category: "access", ItemType: "instant", SortOrder: 7, PriceGems: 120, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["frame-sakura"] = &gamification.ShopItem{
		ID: "frame-sakura", Title: "Bingkai Sakura Emas", Category: "cosmetic", ItemType: "cosmetic", SortOrder: 8, PriceGems: 80, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["frame-global-star"] = &gamification.ShopItem{
		ID: "frame-global-star", Title: "Bingkai Bintang Biru", Category: "cosmetic", ItemType: "cosmetic", SortOrder: 9, PriceGems: 80, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["title-polyglot"] = &gamification.ShopItem{
		ID: "title-polyglot", Title: `Gelar "Penjelajah Bahasa"`, Category: "cosmetic", ItemType: "cosmetic", SortOrder: 10, PriceGems: 120, IsActive: true, IsAvailable: true,
	}
	repo.ShopItems["rare_theme"] = &gamification.ShopItem{
		ID: "rare_theme", Name: "Rare Theme", Category: "cosmetic", ItemType: "cosmetic", SortOrder: 99, PriceGems: 100, IsActive: false, IsAvailable: false,
	}
	return repo
}

func TestBuyShopItem_Success(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	inv, status, err := uc.BuyShopItem(context.Background(), "user-1", "streak-freeze")
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if inv.Quantity != 2 {
		t.Errorf("expected quantity 2, got %d", inv.Quantity)
	}
	if status.Gems != 30 {
		t.Errorf("expected 30 gems remaining, got %d", status.Gems)
	}
}

func TestBuyShopItem_Unavailable(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	_, _, err := uc.BuyShopItem(context.Background(), "user-1", "rare_theme")
	if !errors.Is(err, gamification.ErrItemUnavailable) {
		t.Errorf("expected ErrItemUnavailable, got %v", err)
	}
}

func TestBuyShopItem_InsufficientGems(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	_, _, err := uc.BuyShopItem(context.Background(), "user-1", "pro-trial-pass")
	if !errors.Is(err, gamification.ErrInsufficientGems) {
		t.Errorf("expected ErrInsufficientGems, got %v", err)
	}
}

func TestClaimDailyChest_Tier1AndDuplicateReject(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	claim, status, err := uc.ClaimDailyChest(context.Background(), "user-1", 1)
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if claim.GemsAwarded != 5 {
		t.Errorf("expected 5 gems awarded, got %d", claim.GemsAwarded)
	}
	if status.Gems != 55 {
		t.Errorf("expected 55 gems, got %d", status.Gems)
	}

	_, _, err = uc.ClaimDailyChest(context.Background(), "user-1", 1)
	if !errors.Is(err, gamification.ErrChestAlreadyClaimed) {
		t.Errorf("expected ErrChestAlreadyClaimed on duplicate claim, got %v", err)
	}
}

func TestListShopItems_KeysetPaginationAndValidation(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	// Invalid category -> 400 ErrInvalidShopCategory
	if _, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Category: "career"}); !errors.Is(err, gamification.ErrInvalidShopCategory) {
		t.Fatalf("expected ErrInvalidShopCategory, got %v", err)
	}

	// Malformed cursor -> 400 ErrInvalidCursor
	if _, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Cursor: "not-valid-base64!!!"}); !errors.Is(err, gamification.ErrInvalidCursor) {
		t.Fatalf("expected ErrInvalidCursor for malformed cursor, got %v", err)
	}

	// Oversized cursor -> 400 ErrInvalidCursor
	if _, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Cursor: strings.Repeat("a", gamification.MaxShopCursorLength+1)}); !errors.Is(err, gamification.ErrInvalidCursor) {
		t.Fatalf("expected ErrInvalidCursor for oversized cursor, got %v", err)
	}

	// Paginate all 10 active items with default limit (4 -> 4 -> 2)
	page1, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{})
	if err != nil {
		t.Fatalf("page1 failed: %v", err)
	}
	if page1.TotalCount != 10 || len(page1.Items) != 4 || !page1.HasMore || page1.NextCursor == "" {
		t.Fatalf("unexpected page1: total=%d len=%d hasMore=%v cursor=%q", page1.TotalCount, len(page1.Items), page1.HasMore, page1.NextCursor)
	}
	if page1.Items[0].ID != "streak-freeze" || page1.Items[3].ID != "xp-booster" {
		t.Fatalf("unexpected page1 order: %s..%s", page1.Items[0].ID, page1.Items[3].ID)
	}

	page2, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Cursor: page1.NextCursor})
	if err != nil {
		t.Fatalf("page2 failed: %v", err)
	}
	if len(page2.Items) != 4 || !page2.HasMore || page2.NextCursor == "" {
		t.Fatalf("unexpected page2: len=%d hasMore=%v cursor=%q", len(page2.Items), page2.HasMore, page2.NextCursor)
	}
	if page2.Items[0].ID != "xp-booster-30" || page2.Items[3].ID != "frame-sakura" {
		t.Fatalf("unexpected page2 order: %s..%s", page2.Items[0].ID, page2.Items[3].ID)
	}

	page3, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Cursor: page2.NextCursor})
	if err != nil {
		t.Fatalf("page3 failed: %v", err)
	}
	if len(page3.Items) != 2 || page3.HasMore || page3.NextCursor != "" {
		t.Fatalf("unexpected page3: len=%d hasMore=%v cursor=%q", len(page3.Items), page3.HasMore, page3.NextCursor)
	}

	// Category filter: cosmetic (3 active items, rare_theme excluded)
	cosPage, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Category: "cosmetic", Limit: 20})
	if err != nil {
		t.Fatalf("cosmetic page failed: %v", err)
	}
	if cosPage.TotalCount != 3 || len(cosPage.Items) != 3 || cosPage.HasMore {
		t.Fatalf("expected 3 cosmetic items, got total=%d len=%d hasMore=%v", cosPage.TotalCount, len(cosPage.Items), cosPage.HasMore)
	}
}

func TestBuyShopItem_AutomatedEffectsAndCacheInvalidation(t *testing.T) {
	repo := setupMockGamificationRepo()
	repo.Stats["user-1"].Gems = 1000
	currCache := &stubCurriculumCacheInvalidator{}
	lbCache := &stubLeaderboardCacheInvalidator{}
	uc := gamification.NewUsecaseWithCaches(repo, currCache, lbCache)

	// 1. streak-freeze-pack credits +3 directly to streak-freeze
	inv, status, err := uc.BuyShopItem(context.Background(), "user-1", "streak-freeze-pack")
	if err != nil {
		t.Fatalf("streak-freeze-pack failed: %v", err)
	}
	if inv.ItemID != "streak-freeze" || inv.Quantity != 4 || status.Inventory["streak-freeze"] != 4 {
		t.Fatalf("expected streak-freeze qty 4, got inv=%+v map=%+v", inv, status.Inventory)
	}
	if status.Inventory["streak-freeze-pack"] != 0 {
		t.Fatalf("streak-freeze-pack should not be stored as its own inventory key")
	}

	// 2. streak-repair rejected when streak is safe
	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "streak-repair"); !errors.Is(err, gamification.ErrNoBrokenStreak) {
		t.Fatalf("expected ErrNoBrokenStreak for safe streak, got %v", err)
	}

	// 3. streak-repair Case (a): broken within 48h restores previous_streak
	brokenAt := time.Now().UTC().Add(-12 * time.Hour)
	repo.Stats["user-1"].Streak = 1
	repo.PreviousStreak["user-1"] = 9
	repo.StreakBrokenAt["user-1"] = &brokenAt
	_, status, err = uc.BuyShopItem(context.Background(), "user-1", "streak-repair")
	if err != nil {
		t.Fatalf("streak-repair case (a) failed: %v", err)
	}
	if status.Streak != 9 || status.CanRepairStreak {
		t.Fatalf("expected restored streak 9 and can_repair_streak=false, got streak=%d canRepair=%v", status.Streak, status.CanRepairStreak)
	}

	// 4. streak-repair Case (b): missed 1 WIB day within <= 48h without reset
	// Pick a timestamp that is at least 2 WIB calendar days ago AND within 48 hours if possible, or test boundary.
	// Using 36h ago guarantees <=48h; if WIB day gap is 2 (e.g. evening -> 2 days later morning), Case (b) triggers.
	// Test explicitly when broken_at is >48h ago -> rejected
	expiredBrokenAt := time.Now().UTC().Add(-50 * time.Hour)
	repo.Stats["user-1"].Streak = 1
	repo.PreviousStreak["user-1"] = 7
	repo.StreakBrokenAt["user-1"] = &expiredBrokenAt
	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "streak-repair"); !errors.Is(err, gamification.ErrNoBrokenStreak) {
		t.Fatalf("expected ErrNoBrokenStreak when broken >48h ago, got %v", err)
	}

	// 5. pro-trial-pass activates 24h Pro & invalidates curriculum cache
	_, _, err = uc.BuyShopItem(context.Background(), "user-1", "pro-trial-pass")
	if err != nil {
		t.Fatalf("pro-trial-pass failed: %v", err)
	}
	if repo.SubscriptionTier["user-1"] != "pro" || repo.SubscriptionExpiresAt["user-1"] == nil {
		t.Fatalf("expected pro tier with expiry, got tier=%q exp=%v", repo.SubscriptionTier["user-1"], repo.SubscriptionExpiresAt["user-1"])
	}
	if len(currCache.invalidatedUsers) != 1 || currCache.invalidatedUsers[0] != "user-1" {
		t.Fatalf("expected curriculum cache invalidation for user-1, got %v", currCache.invalidatedUsers)
	}

	// 6. Lifetime Pro cannot buy pro-trial-pass (409 ALREADY_LIFETIME_PRO)
	repo.SubscriptionTier["user-1"] = "pro"
	repo.SubscriptionExpiresAt["user-1"] = nil
	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "pro-trial-pass"); !errors.Is(err, gamification.ErrAlreadyLifetimePro) {
		t.Fatalf("expected ErrAlreadyLifetimePro, got %v", err)
	}

	// 7. Cosmetic buy + duplicate buy rejected with 409 ITEM_ALREADY_OWNED
	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "frame-sakura"); err != nil {
		t.Fatalf("first cosmetic buy failed: %v", err)
	}
	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "frame-sakura"); !errors.Is(err, gamification.ErrItemAlreadyOwned) {
		t.Fatalf("expected ErrItemAlreadyOwned on duplicate cosmetic buy, got %v", err)
	}

	// 8. Equip cosmetic: slot mismatch rejected, unowned rejected, valid equip & unequip invalidate leaderboard cache
	wrongItem := "title-polyglot"
	if _, err := uc.EquipCosmetic(context.Background(), "user-1", &gamification.EquipCosmeticRequest{Slot: "frame", ItemID: &wrongItem}); !errors.Is(err, gamification.ErrInvalidCosmeticSlot) {
		t.Fatalf("expected ErrInvalidCosmeticSlot, got %v", err)
	}
	unownedFrame := "frame-global-star"
	if _, err := uc.EquipCosmetic(context.Background(), "user-1", &gamification.EquipCosmeticRequest{Slot: "frame", ItemID: &unownedFrame}); !errors.Is(err, gamification.ErrItemNotOwned) {
		t.Fatalf("expected ErrItemNotOwned, got %v", err)
	}
	ownedFrame := "frame-sakura"
	status, err = uc.EquipCosmetic(context.Background(), "user-1", &gamification.EquipCosmeticRequest{Slot: "frame", ItemID: &ownedFrame})
	if err != nil {
		t.Fatalf("equip frame-sakura failed: %v", err)
	}
	if status.ActiveFrameID == nil || *status.ActiveFrameID != "frame-sakura" {
		t.Fatalf("expected active_frame_id='frame-sakura', got %v", status.ActiveFrameID)
	}
	if lbCache.calls != 1 {
		t.Fatalf("expected 1 leaderboard cache invalidation, got %d", lbCache.calls)
	}

	// Unequip
	status, err = uc.EquipCosmetic(context.Background(), "user-1", &gamification.EquipCosmeticRequest{Slot: "frame", ItemID: nil})
	if err != nil {
		t.Fatalf("unequip frame failed: %v", err)
	}
	if status.ActiveFrameID != nil {
		t.Fatalf("expected active_frame_id nil after unequip, got %v", *status.ActiveFrameID)
	}
	if lbCache.calls != 2 {
		t.Fatalf("expected 2 leaderboard cache invalidations, got %d", lbCache.calls)
	}
}

func TestGetStatus_And_ListCatalogAndBadges(t *testing.T) {
	repo := setupMockGamificationRepo()
	repo.Badges["first_step"] = &gamification.BadgeDefinition{
		ID:       "first_step",
		Title:    "Langkah Pertama",
		XPReward: 50,
	}
	uc := gamification.NewUsecase(repo)

	if _, err := uc.GetStatus(context.Background(), ""); !errors.Is(err, apperror.ErrUnauthorized) {
		t.Errorf("expected ErrUnauthorized for empty userID, got %v", err)
	}
	status, err := uc.GetStatus(context.Background(), "user-1")
	if err != nil {
		t.Fatalf("expected GetStatus to succeed, got %v", err)
	}
	if status.Gems != 50 {
		t.Errorf("expected 50 gems, got %d", status.Gems)
	}

	page, err := uc.ListShopItems(context.Background(), gamification.ShopCatalogFilter{Limit: 20})
	if err != nil {
		t.Fatalf("expected ListShopItems to succeed, got %v", err)
	}
	if len(page.Items) != 10 || page.TotalCount != 10 {
		t.Errorf("expected 10 active shop items (rare_theme excluded), got len=%d total=%d", len(page.Items), page.TotalCount)
	}

	awarded, err := repo.AwardBadge(context.Background(), "user-1", "first_step", 2)
	if err != nil || awarded.Badge == nil {
		t.Fatalf("expected first AwardBadge to return populated Badge, err=%v", err)
	}
	repeatAwarded, err := repo.AwardBadge(context.Background(), "user-1", "first_step", 2)
	if err != nil || repeatAwarded.Badge == nil {
		t.Fatalf("expected idempotent AwardBadge to preserve populated Badge, err=%v", err)
	}

	catalog, userBadges, err := uc.ListBadges(context.Background(), "user-1")
	if err != nil {
		t.Fatalf("expected ListBadges to succeed, got %v", err)
	}
	if len(catalog) != 1 || len(userBadges) != 1 {
		t.Errorf("expected 1 catalog badge and 1 user badge, got catalog=%d user=%d", len(catalog), len(userBadges))
	}
}

func TestBuyShopItem_InvalidInputAndNotFound(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "   "); !errors.Is(err, apperror.ErrBadRequest) {
		t.Errorf("expected ErrBadRequest for whitespace item_id, got %v", err)
	}
	if _, _, err := uc.BuyShopItem(context.Background(), "user-1", "unknown-item"); !errors.Is(err, gamification.ErrShopItemNotFound) {
		t.Errorf("expected ErrShopItemNotFound for unknown item_id, got %v", err)
	}
}

func TestActivateShopItem_XPBoosterMultiDurationLifecycle(t *testing.T) {
	repo := setupMockGamificationRepo()
	uc := gamification.NewUsecase(repo)

	if _, err := uc.ActivateShopItem(context.Background(), "user-1", "streak-freeze"); !errors.Is(err, gamification.ErrItemNotActivatable) {
		t.Fatalf("expected ErrItemNotActivatable for non-booster item, got %v", err)
	}
	if _, err := uc.ActivateShopItem(context.Background(), "user-1", "xp-booster"); !errors.Is(err, gamification.ErrItemNotOwned) {
		t.Fatalf("expected ErrItemNotOwned when inventory is empty, got %v", err)
	}

	repo.Inventory["user-1"] = append(repo.Inventory["user-1"],
		gamification.UserInventoryItem{UserID: "user-1", ItemID: "xp-booster", Quantity: 1},
		gamification.UserInventoryItem{UserID: "user-1", ItemID: "xp-booster-30", Quantity: 1},
		gamification.UserInventoryItem{UserID: "user-1", ItemID: "xp-booster-60", Quantity: 1},
	)

	status, err := uc.ActivateShopItem(context.Background(), "user-1", "xp-booster")
	if err != nil {
		t.Fatalf("expected xp-booster activation to succeed, got %v", err)
	}
	if !status.XPBoosterActive || status.XPBoosterExpiresAt == nil {
		t.Fatalf("expected active xp-booster status, got %+v", status)
	}
	firstExp := *status.XPBoosterExpiresAt

	status, err = uc.ActivateShopItem(context.Background(), "user-1", "xp-booster-30")
	if err != nil {
		t.Fatalf("expected xp-booster-30 activation to succeed, got %v", err)
	}
	if diff := status.XPBoosterExpiresAt.Sub(firstExp); diff < 29*time.Minute || diff > 31*time.Minute {
		t.Fatalf("expected +30m extension, got diff=%v", diff)
	}
	secondExp := *status.XPBoosterExpiresAt

	status, err = uc.ActivateShopItem(context.Background(), "user-1", "xp-booster-60")
	if err != nil {
		t.Fatalf("expected xp-booster-60 activation to succeed, got %v", err)
	}
	if diff := status.XPBoosterExpiresAt.Sub(secondExp); diff < 59*time.Minute || diff > 61*time.Minute {
		t.Fatalf("expected +60m extension, got diff=%v", diff)
	}
	if status.Inventory["xp-booster"] != 0 || status.Inventory["xp-booster-30"] != 0 || status.Inventory["xp-booster-60"] != 0 {
		t.Errorf("expected all boosters consumed to 0, got %+v", status.Inventory)
	}
}

func TestClaimMonthlyBadge_ThresholdAndConflict(t *testing.T) {
	repo := setupMockGamificationRepo()
	repo.MonthlyCompleted["user-1"] = 24
	uc := gamification.NewUsecase(repo)

	if _, _, err := uc.ClaimMonthlyBadge(context.Background(), "user-1"); !errors.Is(err, gamification.ErrMonthlyBadgeNotUnlocked) {
		t.Fatalf("expected ErrMonthlyBadgeNotUnlocked at 24 completions, got %v", err)
	}

	repo.MonthlyCompleted["user-1"] = 25
	claim, status, err := uc.ClaimMonthlyBadge(context.Background(), "user-1")
	if err != nil {
		t.Fatalf("expected monthly badge claim to succeed, got %v", err)
	}
	if claim.XPAwarded != gamification.MonthlyBadgeXPReward || !status.MonthlyBadgeClaimed {
		t.Fatalf("expected 150 XP and claimed=true, got claim=%+v status=%+v", claim, status)
	}
	if status.XP != 250 || status.CurrentLevel != 3 {
		t.Errorf("expected XP 250 level 3, got xp=%d lvl=%d", status.XP, status.CurrentLevel)
	}

	if _, _, err := uc.ClaimMonthlyBadge(context.Background(), "user-1"); !errors.Is(err, gamification.ErrMonthlyBadgeAlreadyClaimed) {
		t.Fatalf("expected ErrMonthlyBadgeAlreadyClaimed on duplicate claim, got %v", err)
	}
}

func TestListBadges_RetainsEarnedBadgeOutsideDefaultCatalog(t *testing.T) {
	repo := setupMockGamificationRepo()
	repo.Badges["first_step"] = &gamification.BadgeDefinition{
		ID:       "first_step",
		Title:    "Langkah Pertama",
		XPReward: 50,
	}
	// Simulate an already-earned badge whose catalog entry was filtered out of GetBadges()
	repo.UserBadges["user-1"] = []gamification.UserBadge{
		{
			ID:       "ub-legacy",
			UserID:   "user-1",
			BadgeKey: "multilingual_explorer",
			Badge: &gamification.BadgeDefinition{
				ID:       "multilingual_explorer",
				Title:    "Penjelajah Multibahasa",
				XPReward: 50,
			},
		},
	}

	uc := gamification.NewUsecase(repo)
	catalog, userBadges, err := uc.ListBadges(context.Background(), "user-1")
	if err != nil {
		t.Fatalf("expected ListBadges to succeed, got %v", err)
	}
	if len(catalog) != 2 || len(userBadges) != 1 {
		t.Fatalf("expected 2 catalog entries (retained earned badge) and 1 user badge, got catalog=%d user=%d", len(catalog), len(userBadges))
	}
}

func TestClaimDailyQuestAndChest_UnlocksStreakBadges(t *testing.T) {
	repo := setupMockGamificationRepo()
	repo.Stats["user-1"].Streak = 7
	repo.Badges["streak_7"] = &gamification.BadgeDefinition{ID: "streak_7", Title: "Konsisten 7 Hari", XPReward: 50}
	repo.Badges["streak_30"] = &gamification.BadgeDefinition{ID: "streak_30", Title: "Dedikasi 30 Hari", XPReward: 150}
	repo.DailyQuests["user-1"] = []gamification.DailyQuestItem{
		{ID: "q-1", Title: "Tuntaskan 1 Pelajaran", XPReward: 20, IsCompleted: true},
	}

	uc := gamification.NewUsecase(repo)
	res, err := uc.ClaimDailyQuest(context.Background(), "user-1", "q-1")
	if err != nil {
		t.Fatalf("expected ClaimDailyQuest to succeed, got %v", err)
	}
	if res.XPAwarded != 20 {
		t.Fatalf("expected 20 XP from quest, got %d", res.XPAwarded)
	}
	if res.CurrentXP != 170 {
		t.Fatalf("expected CurrentXP=170 (100 base + 20 quest + 50 streak_7 badge), got %d", res.CurrentXP)
	}
	if len(repo.UserBadges["user-1"]) != 1 || repo.UserBadges["user-1"][0].BadgeKey != "streak_7" {
		t.Fatalf("expected streak_7 badge unlocked via ClaimDailyQuest, got %+v", repo.UserBadges["user-1"])
	}

	repo.Stats["user-1"].Streak = 30
	_, status, err := uc.ClaimDailyChest(context.Background(), "user-1", 1)
	if err != nil {
		t.Fatalf("expected ClaimDailyChest to succeed, got %v", err)
	}
	if len(status.Badges) != 2 {
		t.Fatalf("expected 2 badges including streak_30 in refreshed status, got %d (%+v)", len(status.Badges), status.Badges)
	}
}
