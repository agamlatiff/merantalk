package gamification

import (
	"context"
	"time"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/app/user"
)

// Specific Gamification Domain Errors
var (
	ErrBadgeNotFound              = apperror.NewNotFoundError("BADGE_NOT_FOUND", "badge definition not found")
	ErrShopItemNotFound           = apperror.NewNotFoundError("SHOP_ITEM_NOT_FOUND", "shop item not found")
	ErrInsufficientGems           = apperror.NewBadRequestError("INSUFFICIENT_GEMS", "not enough gems to complete transaction", nil)
	ErrChestAlreadyClaimed        = apperror.NewConflictError("CHEST_ALREADY_CLAIMED", "chest tier already claimed today")
	ErrChestNotUnlocked           = apperror.NewBadRequestError("CHEST_NOT_UNLOCKED", "selesaikan target misi harian terlebih dahulu untuk membuka peti ini", nil)
	ErrItemUnavailable            = apperror.NewBadRequestError("ITEM_UNAVAILABLE", "item is currently not available for purchase", nil)
	ErrDailyQuestNotFound         = apperror.NewNotFoundError("DAILY_QUEST_NOT_FOUND", "misi harian tidak ditemukan")
	ErrDailyQuestNotCompleted     = apperror.NewBadRequestError("DAILY_QUEST_NOT_COMPLETED", "target misi harian belum tercapai", nil)
	ErrDailyQuestAlreadyClaimed   = apperror.NewConflictError("DAILY_QUEST_ALREADY_CLAIMED", "hadiah misi harian ini sudah diklaim hari ini")
	ErrItemNotOwned               = apperror.NewBadRequestError("ITEM_NOT_OWNED", "kamu belum memiliki item ini di tas", nil)
	ErrItemNotActivatable         = apperror.NewBadRequestError("ITEM_NOT_ACTIVATABLE", "item ini tidak dapat diaktifkan secara manual", nil)
	ErrMonthlyBadgeNotUnlocked    = apperror.NewBadRequestError("MONTHLY_BADGE_NOT_UNLOCKED", "selesaikan 25 misi & pelajaran bulan ini untuk membuka lencana bulanan", nil)
	ErrMonthlyBadgeAlreadyClaimed = apperror.NewConflictError("MONTHLY_BADGE_ALREADY_CLAIMED", "lencana bulanan edisi bulan ini sudah diklaim")
	ErrInvalidShopCategory        = apperror.NewBadRequestError("INVALID_SHOP_CATEGORY", "kategori toko tidak valid", nil)
	ErrInvalidCursor              = apperror.NewBadRequestError("INVALID_CURSOR", "cursor paginasi toko tidak valid", nil)
	ErrNoBrokenStreak             = apperror.NewBadRequestError("NO_BROKEN_STREAK", "streak kamu saat ini aman atau sudah melewati batas waktu pemulihan 48 jam", nil)
	ErrAlreadyLifetimePro         = apperror.NewConflictError("ALREADY_LIFETIME_PRO", "akun kamu sudah berstatus Pro Seumur Hidup")
	ErrItemAlreadyOwned           = apperror.NewConflictError("ITEM_ALREADY_OWNED", "item kosmetik ini sudah kamu miliki")
	ErrInvalidCosmeticSlot        = apperror.NewBadRequestError("INVALID_COSMETIC_SLOT", "slot kosmetik tidak cocok dengan item yang dipilih", nil)
)

const (
	DefaultGamificationMutationLimit   = 30
	DefaultGamificationMutationMessage = "terlalu banyak permintaan, silakan tunggu sebentar"
	DefaultShopReadLimit               = 60
	DefaultShopReadMessage             = "terlalu banyak permintaan ke toko, silakan tunggu sebentar"
	DefaultShopPageLimit               = 4
	MaxShopPageLimit                   = 20
	MaxShopCursorLength                = 256
	MonthlyBadgeTargetCount            = 25
	MonthlyBadgeXPReward               = 150
	XPBoosterDuration                  = 15 * time.Minute
)

// XPBoosterDurations maps activatable booster shop item IDs to their exact 2x XP durations.
var XPBoosterDurations = map[string]time.Duration{
	"xp-booster":    15 * time.Minute,
	"xp-booster-30": 30 * time.Minute,
	"xp-booster-60": 60 * time.Minute,
}

// UserGamification represents high-concurrency game loop progression (user_gamification table)
type UserGamification struct {
	ID           string     `json:"id"`
	UserID       string     `json:"user_id"`
	XP           int        `json:"xp"`
	CurrentLevel int        `json:"current_level"`
	Streak       int        `json:"streak"`
	Gems         int        `json:"gems"`
	LastActiveAt *time.Time `json:"last_active_at"`
	CreatedAt    time.Time  `json:"created_at"`
	UpdatedAt    time.Time  `json:"updated_at"`
}

// BadgeDefinition represents system-wide earnable achievements (badge_definitions table)
type BadgeDefinition struct {
	ID          string    `json:"id"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	Icon        string    `json:"icon"`
	Category    string    `json:"category"` // speed | consistency | mastery | streak | special
	XPReward    int       `json:"xp_reward"`
	XPBonus     int       `json:"xp_bonus,omitempty"` // alias for backwards compatibility
	CreatedAt   time.Time `json:"created_at"`
}

// UserBadge represents an unlocked achievement awarded to a user (user_badges table)
type UserBadge struct {
	ID           string           `json:"id"`
	UserID       string           `json:"user_id"`
	BadgeKey     string           `json:"badge_key"`
	Badge        *BadgeDefinition `json:"badge,omitempty"`
	AwardedAt    time.Time        `json:"awarded_at"`
	NewlyAwarded bool             `json:"newly_awarded,omitempty"`
}

// ShopItem represents a purchasable consumable, instant perk, or cosmetic item (shop_items table)
type ShopItem struct {
	ID          string    `json:"id"`
	Title       string    `json:"title"`
	Name        string    `json:"name,omitempty"` // alias for backwards compatibility
	Subtitle    string    `json:"subtitle"`
	Description string    `json:"description,omitempty"` // alias for backwards compatibility
	Category    string    `json:"category"`              // protection | booster | access | cosmetic
	ItemType    string    `json:"item_type"`             // consumable | instant | cosmetic
	SortOrder   int       `json:"sort_order"`
	PriceGems   int       `json:"price_gems"`
	Badge       string    `json:"badge"`
	Icon        string    `json:"icon,omitempty"` // alias for backwards compatibility
	IsActive    bool      `json:"is_active"`
	IsAvailable bool      `json:"is_available"` // alias for backwards compatibility
	CreatedAt   time.Time `json:"created_at"`
}

// ShopCatalogFilter defines query parameters for keyset-paginated shop catalog reads.
type ShopCatalogFilter struct {
	Category string
	Limit    int
	Cursor   string
}

// ShopCatalogPage represents a keyset-paginated slice of active shop items.
type ShopCatalogPage struct {
	Items      []ShopItem `json:"items"`
	NextCursor string     `json:"next_cursor"`
	HasMore    bool       `json:"has_more"`
	TotalCount int        `json:"total_count"`
}

// UserInventoryItem represents an item owned by a user in the arcade inventory (user_inventories table)
type UserInventoryItem struct {
	ID        string    `json:"id"`
	UserID    string    `json:"user_id"`
	ItemID    string    `json:"item_id"`
	Quantity  int       `json:"quantity"`
	Item      *ShopItem `json:"item,omitempty"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// DailyChestClaim represents a claimed 3-tier milestone chest (daily_chest_claims table)
type DailyChestClaim struct {
	ID          string    `json:"id"`
	UserID      string    `json:"user_id"`
	ClaimDate   string    `json:"claim_date"`
	Tier        int       `json:"tier"`
	GemsAwarded int       `json:"gems_awarded"`
	XPAwarded   int       `json:"xp_awarded"`
	CreatedAt   time.Time `json:"created_at"`
}

// GamificationStatus represents the full single source of truth gamified state
type GamificationStatus struct {
	XP                    int                 `json:"xp"`
	CurrentLevel          int                 `json:"current_level"`
	Streak                int                 `json:"streak"`
	Gems                  int                 `json:"gems"`
	XPBoosterExpiresAt    *time.Time          `json:"xp_booster_expires_at"`
	XPBoosterActive       bool                `json:"xp_booster_active"`
	ActiveFrameID         *string             `json:"active_frame_id"`
	ActiveTitleID         *string             `json:"active_title_id"`
	CanRepairStreak       bool                `json:"can_repair_streak"`
	Inventory             map[string]int      `json:"inventory"`
	InventoryItems        []UserInventoryItem `json:"inventory_items,omitempty"`
	ClaimedChests         []int               `json:"claimed_chests"`
	Badges                []UserBadge         `json:"badges,omitempty"`
	MonthlyBadgeClaimed   bool                `json:"monthly_badge_claimed"`
	MonthlyBadgeKey       string              `json:"monthly_badge_key,omitempty"`
	MonthlyCompletedCount int                 `json:"monthly_completed_count"`
	MonthlyTargetCount    int                 `json:"monthly_target_count"`
}

// MonthlyBadgeClaim represents a claimed monthly challenge honor badge.
type MonthlyBadgeClaim struct {
	ID             string    `json:"id"`
	UserID         string    `json:"user_id"`
	MonthKey       string    `json:"month_key"`
	BadgeKey       string    `json:"badge_key"`
	CompletedCount int       `json:"completed_count"`
	XPAwarded      int       `json:"xp_awarded"`
	ClaimedAt      time.Time `json:"claimed_at"`
}

// ClaimChestRequest defines the payload to claim a milestone chest
type ClaimChestRequest struct {
	Tier int `json:"tier" binding:"required,min=1,max=3"`
}

// ShopBuyRequest defines the payload to purchase an Akihabara arcade item
type ShopBuyRequest struct {
	ItemID string `json:"item_id" binding:"required,max=100"`
}

// ShopActivateRequest defines the payload to activate a consumable item from inventory
type ShopActivateRequest struct {
	ItemID string `json:"item_id" binding:"required,max=100"`
}

// EquipCosmeticRequest defines the payload to equip or unequip a cosmetic frame or title.
type EquipCosmeticRequest struct {
	ItemID *string `json:"item_id"`
	Slot   string  `json:"slot" binding:"required,oneof=frame title"`
}

// CurriculumCacheInvalidator invalidates cached curriculum roadmaps when a user's Pro status changes.
type CurriculumCacheInvalidator interface {
	InvalidateCurriculum(ctx context.Context, userID string) error
}

// LeaderboardCacheInvalidator invalidates weekly leaderboard caches when a user equips/unequips cosmetics.
type LeaderboardCacheInvalidator interface {
	InvalidateWeeklyLeaderboard(ctx context.Context)
}

// DailyQuestItem represents a daily rotated mission resolved from backend PostgreSQL templates and live user progress.
type DailyQuestItem struct {
	ID              string `json:"id"`
	Code            string `json:"code"`
	SlotCategory    string `json:"slot_category"`
	Title           string `json:"title"`
	ChipLabel       string `json:"chip_label"`
	MetricType      string `json:"metric_type"`
	CurrentValue    int    `json:"current_value"`
	TargetValue     int    `json:"target_value"`
	ProgressPercent int    `json:"progress_percent"`
	ProgressText    string `json:"progress_text"`
	XPReward        int    `json:"xp_reward"`
	Route           string `json:"route"`
	IconName        string `json:"icon_name"`
	IsCompleted     bool   `json:"is_completed"`
	IsClaimed       bool   `json:"is_claimed"`
}

// ClaimDailyQuestResponse represents the atomic reward response after claiming a completed daily quest.
type ClaimDailyQuestResponse struct {
	QuestID      string `json:"quest_id"`
	XPAwarded    int    `json:"xp_awarded"`
	CurrentXP    int    `json:"current_xp"`
	CurrentLevel int    `json:"current_level"`
	Streak       int    `json:"streak"`
	ClaimedAt    string `json:"claimed_at"`
}

// Repository specifies persistence operations for gamification elements
type Repository interface {
	GetStatus(ctx context.Context, userID string) (*GamificationStatus, error)
	GetGamificationStats(ctx context.Context, userID string) (*user.UserGamificationStats, error)
	UpdateStats(ctx context.Context, userID string, xp int, level int, streak int, gems int, lastActiveAt *time.Time) error
	AddXPAndGems(ctx context.Context, userID string, xp int, level int, gems int) (*user.UserGamificationStats, error)
	GetShopItems(ctx context.Context, onlyAvailable bool) ([]ShopItem, error)
	GetShopCatalogPage(ctx context.Context, category string, afterSortOrder int, afterID string, hasCursor bool, limit int) ([]ShopItem, int, error)
	GetShopItemByID(ctx context.Context, itemID string) (*ShopItem, error)
	GetUserInventory(ctx context.Context, userID string) ([]UserInventoryItem, error)
	BuyShopItem(ctx context.Context, userID string, itemID string, priceGems int) (*UserInventoryItem, int, error)
	ActivateShopItem(ctx context.Context, userID string, itemID string) (*time.Time, error)
	EquipCosmetic(ctx context.Context, userID string, slot string, itemID *string) error
	GetBadges(ctx context.Context) ([]BadgeDefinition, error)
	GetUserBadges(ctx context.Context, userID string) ([]UserBadge, error)
	AwardBadge(ctx context.Context, userID string, badgeKey string, newLevel int) (*UserBadge, error)
	GetDailyChestClaims(ctx context.Context, userID string, claimDate string) ([]DailyChestClaim, error)
	ClaimDailyChest(ctx context.Context, claim *DailyChestClaim, newLevel int) error
	GetDailyQuests(ctx context.Context, userID string) ([]DailyQuestItem, error)
	ClaimDailyQuest(ctx context.Context, userID string, questID string) (*ClaimDailyQuestResponse, error)
	ClaimMonthlyBadge(ctx context.Context, userID string) (*MonthlyBadgeClaim, error)
}

// Usecase specifies business operations for shop, chests, badges, cosmetics, and daily quests
type Usecase interface {
	GetStatus(ctx context.Context, userID string) (*GamificationStatus, error)
	ListShopItems(ctx context.Context, filter ShopCatalogFilter) (*ShopCatalogPage, error)
	BuyShopItem(ctx context.Context, userID string, itemID string) (*UserInventoryItem, *GamificationStatus, error)
	ActivateShopItem(ctx context.Context, userID string, itemID string) (*GamificationStatus, error)
	EquipCosmetic(ctx context.Context, userID string, req *EquipCosmeticRequest) (*GamificationStatus, error)
	ListBadges(ctx context.Context, userID string) ([]BadgeDefinition, []UserBadge, error)
	ClaimDailyChest(ctx context.Context, userID string, tier int) (*DailyChestClaim, *GamificationStatus, error)
	GetDailyQuests(ctx context.Context, userID string) ([]DailyQuestItem, error)
	ClaimDailyQuest(ctx context.Context, userID string, questID string) (*ClaimDailyQuestResponse, error)
	ClaimMonthlyBadge(ctx context.Context, userID string) (*MonthlyBadgeClaim, *GamificationStatus, error)
}

