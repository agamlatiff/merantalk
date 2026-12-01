package gamification

import (
	"context"
	"fmt"
	"strings"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

type usecase struct {
	gamificationRepo Repository
	helper           *Helper
	curriculumCache  CurriculumCacheInvalidator
	leaderboardCache LeaderboardCacheInvalidator
}

// NewUsecase creates a new Gamification Usecase instance
func NewUsecase(gamificationRepo Repository) Usecase {
	return NewUsecaseWithCaches(gamificationRepo, nil, nil)
}

// NewUsecaseWithCaches creates a Gamification Usecase wired with optional curriculum & leaderboard cache invalidators.
func NewUsecaseWithCaches(
	gamificationRepo Repository,
	curriculumCache CurriculumCacheInvalidator,
	leaderboardCache LeaderboardCacheInvalidator,
) Usecase {
	return &usecase{
		gamificationRepo: gamificationRepo,
		helper:           NewHelper(),
		curriculumCache:  curriculumCache,
		leaderboardCache: leaderboardCache,
	}
}

// GetStatus returns the single source of truth gamified state for a user
func (u *usecase) GetStatus(ctx context.Context, userID string) (*GamificationStatus, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	return u.gamificationRepo.GetStatus(ctx, userID)
}

// ListShopItems returns a keyset-paginated slice of active shop items filtered by optional category.
func (u *usecase) ListShopItems(ctx context.Context, filter ShopCatalogFilter) (*ShopCatalogPage, error) {
	category, err := u.helper.ValidateShopCategory(filter.Category)
	if err != nil {
		return nil, err
	}
	afterSortOrder, afterID, hasCursor, err := u.helper.DecodeShopCursor(filter.Cursor)
	if err != nil {
		return nil, err
	}

	limit := filter.Limit
	if limit <= 0 {
		limit = DefaultShopPageLimit
	}
	if limit > MaxShopPageLimit {
		limit = MaxShopPageLimit
	}

	rows, totalCount, err := u.gamificationRepo.GetShopCatalogPage(ctx, category, afterSortOrder, afterID, hasCursor, limit)
	if err != nil {
		return nil, err
	}

	hasMore := len(rows) > limit
	if hasMore {
		rows = rows[:limit]
	}
	if rows == nil {
		rows = []ShopItem{}
	}

	nextCursor := ""
	if hasMore && len(rows) > 0 {
		last := rows[len(rows)-1]
		nextCursor = u.helper.EncodeShopCursor(last.SortOrder, last.ID)
	}

	return &ShopCatalogPage{
		Items:      rows,
		NextCursor: nextCursor,
		HasMore:    hasMore,
		TotalCount: totalCount,
	}, nil
}

// BuyShopItem purchases an automated shop item using earned gems
func (u *usecase) BuyShopItem(ctx context.Context, userID string, itemID string) (*UserInventoryItem, *GamificationStatus, error) {
	if userID == "" {
		return nil, nil, apperror.ErrUnauthorized
	}
	trimmedItemID := strings.TrimSpace(itemID)
	if trimmedItemID == "" {
		return nil, nil, apperror.ErrBadRequest
	}

	item, err := u.gamificationRepo.GetShopItemByID(ctx, trimmedItemID)
	if err != nil {
		return nil, nil, err
	}
	if !item.IsAvailable || item.PriceGems < 0 {
		return nil, nil, ErrItemUnavailable
	}

	inv, _, err := u.gamificationRepo.BuyShopItem(ctx, userID, trimmedItemID, item.PriceGems)
	if err != nil {
		return nil, nil, err
	}

	if trimmedItemID == "pro-trial-pass" && u.curriculumCache != nil {
		_ = u.curriculumCache.InvalidateCurriculum(ctx, userID)
	}

	status, err := u.gamificationRepo.GetStatus(ctx, userID)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to fetch updated status: %w", err)
	}

	return inv, status, nil
}

// ActivateShopItem consumes 1 unit of an activatable booster item (15m / 30m / 60m) and extends the 2x XP window.
func (u *usecase) ActivateShopItem(ctx context.Context, userID string, itemID string) (*GamificationStatus, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	trimmedItemID := strings.TrimSpace(itemID)
	if trimmedItemID == "" {
		return nil, apperror.ErrBadRequest
	}
	if _, ok := ResolveXPBoosterDuration(trimmedItemID); !ok {
		return nil, ErrItemNotActivatable
	}

	if _, err := u.gamificationRepo.ActivateShopItem(ctx, userID, trimmedItemID); err != nil {
		return nil, err
	}

	status, err := u.gamificationRepo.GetStatus(ctx, userID)
	if err != nil {
		return nil, fmt.Errorf("failed to fetch updated status: %w", err)
	}
	return status, nil
}

// EquipCosmetic equips or unequips an owned cosmetic frame or title and invalidates weekly leaderboard caches.
func (u *usecase) EquipCosmetic(ctx context.Context, userID string, req *EquipCosmeticRequest) (*GamificationStatus, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	if req == nil {
		return nil, apperror.ErrBadRequest
	}
	slot, itemID, err := ValidateCosmeticSlot(req.Slot, req.ItemID)
	if err != nil {
		return nil, err
	}

	if err := u.gamificationRepo.EquipCosmetic(ctx, userID, slot, itemID); err != nil {
		return nil, err
	}

	if u.leaderboardCache != nil {
		u.leaderboardCache.InvalidateWeeklyLeaderboard(ctx)
	}

	status, err := u.gamificationRepo.GetStatus(ctx, userID)
	if err != nil {
		return nil, fmt.Errorf("failed to fetch updated status: %w", err)
	}
	return status, nil
}

// ListBadges returns all achievements in the system and marks which ones the user has unlocked
func (u *usecase) ListBadges(ctx context.Context, userID string) ([]BadgeDefinition, []UserBadge, error) {
	if userID == "" {
		return nil, nil, apperror.ErrUnauthorized
	}

	allBadges, err := u.gamificationRepo.GetBadges(ctx)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to query all badges: %w", err)
	}

	userBadges, err := u.gamificationRepo.GetUserBadges(ctx, userID)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to query user badges: %w", err)
	}

	seen := make(map[string]bool, len(allBadges))
	for _, b := range allBadges {
		seen[b.ID] = true
	}
	for _, ub := range userBadges {
		if ub.Badge != nil && !seen[ub.Badge.ID] {
			allBadges = append(allBadges, *ub.Badge)
			seen[ub.Badge.ID] = true
		}
	}

	return allBadges, userBadges, nil
}

var wibLocation = time.FixedZone("WIB", 7*60*60)

func (u *usecase) evaluateStreakBadges(ctx context.Context, userID string, streak int, level int) bool {
	newlyAwarded := false
	if streak >= 7 {
		if ub, err := u.gamificationRepo.AwardBadge(ctx, userID, "streak_7", level); err == nil && ub != nil && ub.NewlyAwarded {
			newlyAwarded = true
		}
	}
	if streak >= 30 {
		if ub, err := u.gamificationRepo.AwardBadge(ctx, userID, "streak_30", level); err == nil && ub != nil && ub.NewlyAwarded {
			newlyAwarded = true
		}
	}
	return newlyAwarded
}

// ClaimDailyChest awards gems and XP for unlocking a milestone chest
func (u *usecase) ClaimDailyChest(ctx context.Context, userID string, tier int) (*DailyChestClaim, *GamificationStatus, error) {
	if userID == "" {
		return nil, nil, apperror.ErrUnauthorized
	}

	gems, xp, err := u.helper.ResolveChestReward(tier)
	if err != nil {
		return nil, nil, err
	}

	claim := &DailyChestClaim{
		UserID:      userID,
		ClaimDate:   time.Now().In(wibLocation).Format("2006-01-02"),
		Tier:        tier,
		GemsAwarded: gems,
		XPAwarded:   xp,
	}

	if err := u.gamificationRepo.ClaimDailyChest(ctx, claim, 0); err != nil {
		return nil, nil, err
	}

	status, err := u.gamificationRepo.GetStatus(ctx, userID)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to fetch updated status: %w", err)
	}

	if u.evaluateStreakBadges(ctx, userID, status.Streak, status.CurrentLevel) {
		if refreshed, refErr := u.gamificationRepo.GetStatus(ctx, userID); refErr == nil {
			status = refreshed
		}
	}

	if u.leaderboardCache != nil {
		u.leaderboardCache.InvalidateWeeklyLeaderboard(ctx)
	}

	return claim, status, nil
}

// GetDailyQuests retrieves today's rotating daily quests and progress for the authenticated user
func (u *usecase) GetDailyQuests(ctx context.Context, userID string) ([]DailyQuestItem, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	quests, err := u.gamificationRepo.GetDailyQuests(ctx, userID)
	if err != nil {
		return nil, err
	}
	if quests == nil {
		quests = []DailyQuestItem{}
	}
	return quests, nil
}

// ClaimDailyQuest validates completion of a rotated daily quest and awards its XP atomically
func (u *usecase) ClaimDailyQuest(ctx context.Context, userID string, questID string) (*ClaimDailyQuestResponse, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	trimmedID := strings.TrimSpace(questID)
	if trimmedID == "" {
		return nil, apperror.ErrBadRequest
	}
	res, err := u.gamificationRepo.ClaimDailyQuest(ctx, userID, trimmedID)
	if err != nil {
		return nil, err
	}
	if res != nil && u.evaluateStreakBadges(ctx, userID, res.Streak, res.CurrentLevel) {
		if stats, statErr := u.gamificationRepo.GetGamificationStats(ctx, userID); statErr == nil && stats != nil {
			res.CurrentXP = stats.XP
			res.CurrentLevel = stats.CurrentLevel
		}
	}
	if u.leaderboardCache != nil {
		u.leaderboardCache.InvalidateWeeklyLeaderboard(ctx)
	}
	return res, nil
}

// ClaimMonthlyBadge verifies the monthly goal threshold and awards the monthly challenge honor badge & +150 XP.
func (u *usecase) ClaimMonthlyBadge(ctx context.Context, userID string) (*MonthlyBadgeClaim, *GamificationStatus, error) {
	if userID == "" {
		return nil, nil, apperror.ErrUnauthorized
	}

	claim, err := u.gamificationRepo.ClaimMonthlyBadge(ctx, userID)
	if err != nil {
		return nil, nil, err
	}

	status, err := u.gamificationRepo.GetStatus(ctx, userID)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to fetch updated status: %w", err)
	}
	if u.leaderboardCache != nil {
		u.leaderboardCache.InvalidateWeeklyLeaderboard(ctx)
	}
	return claim, status, nil
}
