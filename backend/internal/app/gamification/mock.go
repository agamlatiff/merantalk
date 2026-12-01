package gamification

import (
	"context"
	"fmt"
	"sort"
	"strings"
	"sync"
	"time"

	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/progression"
)

// MockRepository implements Repository for unit testing
type MockRepository struct {
	mu                    sync.Mutex
	Stats                 map[string]*user.UserGamificationStats
	ShopItems             map[string]*ShopItem
	Inventory             map[string][]UserInventoryItem
	Badges                map[string]*BadgeDefinition
	UserBadges            map[string][]UserBadge
	ChestClaims           map[string][]DailyChestClaim
	DailyQuests           map[string][]DailyQuestItem
	DailyQuestsDone       map[string]int
	BoosterExpiresAt      map[string]*time.Time
	MonthlyCompleted      map[string]int
	MonthlyClaims         map[string]map[string]MonthlyBadgeClaim
	PreviousStreak        map[string]int
	StreakBrokenAt        map[string]*time.Time
	SubscriptionTier      map[string]string
	SubscriptionExpiresAt map[string]*time.Time
	ActiveFrameID         map[string]*string
	ActiveTitleID         map[string]*string

	GetStatusErr         error
	GetStatsErr          error
	UpdateStatsErr       error
	AddXPAndGemsErr      error
	GetShopItemsErr      error
	GetShopItemByIDErr   error
	GetUserInventoryErr  error
	BuyShopItemErr       error
	ActivateShopItemErr  error
	EquipCosmeticErr     error
	GetBadgesErr         error
	GetUserBadgesErr     error
	AwardBadgeErr        error
	GetChestClaimsErr    error
	ClaimChestErr        error
	GetDailyQuestsErr    error
	ClaimDailyQuestErr   error
	ClaimMonthlyBadgeErr error
}

// NewMockRepository creates an in-memory mock gamification Repository
func NewMockRepository() *MockRepository {
	return &MockRepository{
		Stats:                 make(map[string]*user.UserGamificationStats),
		ShopItems:             make(map[string]*ShopItem),
		Inventory:             make(map[string][]UserInventoryItem),
		Badges:                make(map[string]*BadgeDefinition),
		UserBadges:            make(map[string][]UserBadge),
		ChestClaims:           make(map[string][]DailyChestClaim),
		DailyQuests:           make(map[string][]DailyQuestItem),
		DailyQuestsDone:       make(map[string]int),
		BoosterExpiresAt:      make(map[string]*time.Time),
		MonthlyCompleted:      make(map[string]int),
		MonthlyClaims:         make(map[string]map[string]MonthlyBadgeClaim),
		PreviousStreak:        make(map[string]int),
		StreakBrokenAt:        make(map[string]*time.Time),
		SubscriptionTier:      make(map[string]string),
		SubscriptionExpiresAt: make(map[string]*time.Time),
		ActiveFrameID:         make(map[string]*string),
		ActiveTitleID:         make(map[string]*string),
	}
}

var _ Repository = (*MockRepository)(nil)

func (m *MockRepository) evalStreakRepairLocked(userID string, now time.Time) (canBroken bool, canPending bool) {
	if prev := m.PreviousStreak[userID]; prev > 1 {
		if brokenAt := m.StreakBrokenAt[userID]; brokenAt != nil && !brokenAt.Before(now.Add(-48*time.Hour)) {
			canBroken = true
		}
	}
	if st := m.Stats[userID]; st != nil && st.Streak > 1 && st.LastActiveAt != nil {
		wibNow := now.In(progression.WIBLocation)
		wibLast := st.LastActiveAt.In(progression.WIBLocation)
		todayDate := time.Date(wibNow.Year(), wibNow.Month(), wibNow.Day(), 0, 0, 0, 0, time.UTC)
		lastDate := time.Date(wibLast.Year(), wibLast.Month(), wibLast.Day(), 0, 0, 0, 0, time.UTC)
		daysGap := int(todayDate.Sub(lastDate) / (24 * time.Hour))
		if daysGap >= 2 && !st.LastActiveAt.Before(now.Add(-48*time.Hour)) {
			canPending = true
		}
	}
	return canBroken, canPending
}

func (m *MockRepository) GetStatus(ctx context.Context, userID string) (*GamificationStatus, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetStatusErr != nil {
		return nil, m.GetStatusErr
	}
	st := m.Stats[userID]
	xp, level, streak, gems := 0, 1, 0, 0
	if st != nil {
		xp = st.XP
		level = st.CurrentLevel
		streak = st.Streak
		gems = st.Gems
	}

	invItems := append([]UserInventoryItem(nil), m.Inventory[userID]...)
	invMap := make(map[string]int)
	for _, it := range invItems {
		invMap[it.ItemID] += it.Quantity
	}

	today := time.Now().In(wibLocation).Format("2006-01-02")
	var claimedChests []int
	for _, c := range m.ChestClaims[userID] {
		if c.ClaimDate == today {
			claimedChests = append(claimedChests, c.Tier)
		}
	}

	nowUTC := time.Now().UTC()
	boosterExp := m.BoosterExpiresAt[userID]
	boosterActive := boosterExp != nil && boosterExp.After(nowUTC)
	monthKey := time.Now().In(wibLocation).Format("2006-01")
	_, monthlyClaimed := m.MonthlyClaims[userID][monthKey]
	canBroken, canPending := m.evalStreakRepairLocked(userID, nowUTC)

	return &GamificationStatus{
		XP:                    xp,
		CurrentLevel:          level,
		Streak:                streak,
		Gems:                  gems,
		XPBoosterExpiresAt:    boosterExp,
		XPBoosterActive:       boosterActive,
		ActiveFrameID:         m.ActiveFrameID[userID],
		ActiveTitleID:         m.ActiveTitleID[userID],
		CanRepairStreak:       canBroken || canPending,
		Inventory:             invMap,
		InventoryItems:        invItems,
		ClaimedChests:         claimedChests,
		Badges:                append([]UserBadge(nil), m.UserBadges[userID]...),
		MonthlyBadgeClaimed:   monthlyClaimed,
		MonthlyBadgeKey:       "monthly_" + strings.ReplaceAll(monthKey, "-", "_"),
		MonthlyCompletedCount: m.MonthlyCompleted[userID],
		MonthlyTargetCount:    MonthlyBadgeTargetCount,
	}, nil
}

func (m *MockRepository) GetGamificationStats(ctx context.Context, userID string) (*user.UserGamificationStats, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetStatsErr != nil {
		return nil, m.GetStatsErr
	}
	st, ok := m.Stats[userID]
	if !ok {
		return &user.UserGamificationStats{
			XP:           0,
			CurrentLevel: 1,
			Streak:       0,
			Gems:         0,
		}, nil
	}
	cp := *st
	return &cp, nil
}

func (m *MockRepository) UpdateStats(ctx context.Context, userID string, xp int, level int, streak int, gems int, lastActiveAt *time.Time) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.UpdateStatsErr != nil {
		return m.UpdateStatsErr
	}
	st, ok := m.Stats[userID]
	if !ok {
		st = &user.UserGamificationStats{}
		m.Stats[userID] = st
	}
	st.XP = xp
	st.CurrentLevel = level
	st.Streak = streak
	st.Gems = gems
	st.LastActiveAt = lastActiveAt
	return nil
}

func (m *MockRepository) AddXPAndGems(ctx context.Context, userID string, xp int, _ int, gems int) (*user.UserGamificationStats, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.AddXPAndGemsErr != nil {
		return nil, m.AddXPAndGemsErr
	}
	st, ok := m.Stats[userID]
	if !ok {
		st = &user.UserGamificationStats{CurrentLevel: 1}
		m.Stats[userID] = st
	}
	st.XP += xp
	if st.XP < 0 {
		st.XP = 0
	}
	st.CurrentLevel = (st.XP / 100) + 1
	st.Gems += gems
	if st.Gems < 0 {
		st.Gems = 0
	}
	now := time.Now()
	st.LastActiveAt = &now
	cp := *st
	return &cp, nil
}

func (m *MockRepository) GetShopItems(ctx context.Context, onlyAvailable bool) ([]ShopItem, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetShopItemsErr != nil {
		return nil, m.GetShopItemsErr
	}
	res := make([]ShopItem, 0)
	for _, it := range m.ShopItems {
		item := *it
		if item.Title == "" {
			item.Title = item.Name
		}
		if item.Name == "" {
			item.Name = item.Title
		}
		if item.Subtitle == "" {
			item.Subtitle = item.Description
		}
		if item.Description == "" {
			item.Description = item.Subtitle
		}
		if item.Badge == "" {
			item.Badge = item.Icon
		}
		if item.Icon == "" {
			item.Icon = item.Badge
		}
		if !onlyAvailable || item.IsAvailable || item.IsActive {
			res = append(res, item)
		}
	}
	return res, nil
}

func (m *MockRepository) GetShopCatalogPage(
	ctx context.Context,
	category string,
	afterSortOrder int,
	afterID string,
	hasCursor bool,
	limit int,
) ([]ShopItem, int, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetShopItemsErr != nil {
		return nil, 0, m.GetShopItemsErr
	}

	all := make([]ShopItem, 0, len(m.ShopItems))
	for _, it := range m.ShopItems {
		item := *it
		if item.Title == "" {
			item.Title = item.Name
		}
		if item.Name == "" {
			item.Name = item.Title
		}
		if item.Subtitle == "" {
			item.Subtitle = item.Description
		}
		if item.Description == "" {
			item.Description = item.Subtitle
		}
		if item.Badge == "" {
			item.Badge = item.Icon
		}
		if item.Icon == "" {
			item.Icon = item.Badge
		}
		if !(item.IsAvailable || item.IsActive) {
			continue
		}
		if category != "" && item.Category != category {
			continue
		}
		all = append(all, item)
	}

	sort.Slice(all, func(i, j int) bool {
		if all[i].SortOrder != all[j].SortOrder {
			return all[i].SortOrder < all[j].SortOrder
		}
		return all[i].ID < all[j].ID
	})

	totalCount := len(all)
	res := make([]ShopItem, 0, limit+1)
	for _, item := range all {
		if hasCursor {
			if item.SortOrder < afterSortOrder || (item.SortOrder == afterSortOrder && item.ID <= afterID) {
				continue
			}
		}
		res = append(res, item)
		if len(res) >= limit+1 {
			break
		}
	}
	return res, totalCount, nil
}

func (m *MockRepository) GetShopItemByID(ctx context.Context, itemID string) (*ShopItem, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetShopItemByIDErr != nil {
		return nil, m.GetShopItemByIDErr
	}
	it, ok := m.ShopItems[itemID]
	if !ok {
		return nil, ErrShopItemNotFound
	}
	item := *it
	if item.Title == "" {
		item.Title = item.Name
	}
	if item.Name == "" {
		item.Name = item.Title
	}
	if item.Subtitle == "" {
		item.Subtitle = item.Description
	}
	if item.Description == "" {
		item.Description = item.Subtitle
	}
	if item.Badge == "" {
		item.Badge = item.Icon
	}
	if item.Icon == "" {
		item.Icon = item.Badge
	}
	return &item, nil
}

func (m *MockRepository) GetUserInventory(ctx context.Context, userID string) ([]UserInventoryItem, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetUserInventoryErr != nil {
		return nil, m.GetUserInventoryErr
	}
	return append([]UserInventoryItem(nil), m.Inventory[userID]...), nil
}

func (m *MockRepository) BuyShopItem(ctx context.Context, userID string, itemID string, priceGems int) (*UserInventoryItem, int, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.BuyShopItemErr != nil {
		return nil, 0, m.BuyShopItemErr
	}
	st, ok := m.Stats[userID]
	if !ok || st.Gems < priceGems {
		return nil, 0, ErrInsufficientGems
	}

	nowUTC := time.Now().UTC()
	var itemType string
	if def, exists := m.ShopItems[itemID]; exists && def != nil {
		itemType = def.ItemType
	}

	switch {
	case itemID == "streak-repair":
		canBroken, canPending := m.evalStreakRepairLocked(userID, nowUTC)
		if canBroken {
			st.Streak = m.PreviousStreak[userID]
			m.PreviousStreak[userID] = 0
			m.StreakBrokenAt[userID] = nil
			st.LastActiveAt = &nowUTC
		} else if canPending {
			st.LastActiveAt = &nowUTC
		} else {
			return nil, 0, ErrNoBrokenStreak
		}
		st.Gems -= priceGems
		return &UserInventoryItem{
			UserID:    userID,
			ItemID:    itemID,
			Quantity:  0,
			CreatedAt: nowUTC,
			UpdatedAt: nowUTC,
		}, st.Gems, nil

	case itemID == "pro-trial-pass":
		if m.SubscriptionTier[userID] == "pro" && m.SubscriptionExpiresAt[userID] == nil {
			return nil, 0, ErrAlreadyLifetimePro
		}
		st.Gems -= priceGems
		m.SubscriptionTier[userID] = "pro"
		base := nowUTC
		if prev := m.SubscriptionExpiresAt[userID]; prev != nil && prev.After(base) {
			base = *prev
		}
		exp := base.Add(24 * time.Hour)
		m.SubscriptionExpiresAt[userID] = &exp
		return &UserInventoryItem{
			UserID:    userID,
			ItemID:    itemID,
			Quantity:  0,
			CreatedAt: nowUTC,
			UpdatedAt: nowUTC,
		}, st.Gems, nil

	case itemType == "cosmetic":
		for _, it := range m.Inventory[userID] {
			if it.ItemID == itemID && it.Quantity >= 1 {
				return nil, 0, ErrItemAlreadyOwned
			}
		}
		st.Gems -= priceGems
		newItem := UserInventoryItem{
			ID:        fmt.Sprintf("inv_%d", len(m.Inventory[userID])+1),
			UserID:    userID,
			ItemID:    itemID,
			Quantity:  1,
			CreatedAt: nowUTC,
			UpdatedAt: nowUTC,
		}
		m.Inventory[userID] = append(m.Inventory[userID], newItem)
		return &newItem, st.Gems, nil

	default:
		st.Gems -= priceGems
		targetItemID := itemID
		creditQty := 1
		if itemID == "streak-freeze-pack" {
			targetItemID = "streak-freeze"
			creditQty = 3
		}
		invList := m.Inventory[userID]
		for i, it := range invList {
			if it.ItemID == targetItemID {
				invList[i].Quantity += creditQty
				m.Inventory[userID] = invList
				return &invList[i], st.Gems, nil
			}
		}
		newItem := UserInventoryItem{
			ID:        fmt.Sprintf("inv_%d", len(invList)+1),
			UserID:    userID,
			ItemID:    targetItemID,
			Quantity:  creditQty,
			CreatedAt: nowUTC,
			UpdatedAt: nowUTC,
		}
		m.Inventory[userID] = append(m.Inventory[userID], newItem)
		return &newItem, st.Gems, nil
	}
}

func (m *MockRepository) ActivateShopItem(ctx context.Context, userID string, itemID string) (*time.Time, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.ActivateShopItemErr != nil {
		return nil, m.ActivateShopItemErr
	}
	duration, ok := ResolveXPBoosterDuration(itemID)
	if !ok {
		return nil, ErrItemNotActivatable
	}
	consumed := false
	invList := m.Inventory[userID]
	for i := range invList {
		if invList[i].ItemID == itemID && invList[i].Quantity > 0 {
			invList[i].Quantity--
			consumed = true
			break
		}
	}
	if !consumed {
		return nil, ErrItemNotOwned
	}
	m.Inventory[userID] = invList

	base := time.Now().UTC()
	if prev := m.BoosterExpiresAt[userID]; prev != nil && prev.After(base) {
		base = *prev
	}
	exp := base.Add(duration)
	m.BoosterExpiresAt[userID] = &exp
	cp := exp
	return &cp, nil
}

func (m *MockRepository) EquipCosmetic(ctx context.Context, userID string, slot string, itemID *string) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.EquipCosmeticErr != nil {
		return m.EquipCosmeticErr
	}
	cleanSlot, cleanItemID, err := ValidateCosmeticSlot(slot, itemID)
	if err != nil {
		return err
	}

	if cleanItemID != nil {
		def, exists := m.ShopItems[*cleanItemID]
		if !exists || def == nil {
			return ErrShopItemNotFound
		}
		if def.ItemType != "cosmetic" {
			return ErrInvalidCosmeticSlot
		}
		owned := false
		for _, it := range m.Inventory[userID] {
			if it.ItemID == *cleanItemID && it.Quantity >= 1 {
				owned = true
				break
			}
		}
		if !owned {
			return ErrItemNotOwned
		}
	}

	if cleanSlot == "frame" {
		m.ActiveFrameID[userID] = cleanItemID
	} else {
		m.ActiveTitleID[userID] = cleanItemID
	}
	return nil
}

func (m *MockRepository) GetBadges(ctx context.Context) ([]BadgeDefinition, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetBadgesErr != nil {
		return nil, m.GetBadgesErr
	}
	res := make([]BadgeDefinition, 0)
	for _, b := range m.Badges {
		badge := *b
		if badge.XPReward == 0 && badge.XPBonus > 0 {
			badge.XPReward = badge.XPBonus
		}
		if badge.XPBonus == 0 && badge.XPReward > 0 {
			badge.XPBonus = badge.XPReward
		}
		res = append(res, badge)
	}
	return res, nil
}

func (m *MockRepository) GetUserBadges(ctx context.Context, userID string) ([]UserBadge, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetUserBadgesErr != nil {
		return nil, m.GetUserBadgesErr
	}
	ubList := m.UserBadges[userID]
	res := make([]UserBadge, 0, len(ubList))
	for _, ub := range ubList {
		badgeCopy := ub
		if badgeCopy.Badge != nil {
			bd := *badgeCopy.Badge
			if bd.XPReward == 0 && bd.XPBonus > 0 {
				bd.XPReward = bd.XPBonus
			}
			if bd.XPBonus == 0 && bd.XPReward > 0 {
				bd.XPBonus = bd.XPReward
			}
			badgeCopy.Badge = &bd
		}
		res = append(res, badgeCopy)
	}
	return res, nil
}

func (m *MockRepository) AwardBadge(ctx context.Context, userID string, badgeKey string, _ int) (*UserBadge, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.AwardBadgeErr != nil {
		return nil, m.AwardBadgeErr
	}
	for _, existing := range m.UserBadges[userID] {
		if existing.BadgeKey == badgeKey {
			cp := existing
			if cp.Badge == nil {
				if def, ok := m.Badges[badgeKey]; ok && def != nil {
					bd := *def
					cp.Badge = &bd
				}
			}
			cp.NewlyAwarded = false
			return &cp, nil
		}
	}

	ub := UserBadge{
		ID:           fmt.Sprintf("ub_%d", len(m.UserBadges[userID])+1),
		UserID:       userID,
		BadgeKey:     badgeKey,
		AwardedAt:    time.Now(),
		NewlyAwarded: true,
	}
	if def, ok := m.Badges[badgeKey]; ok && def != nil {
		bd := *def
		if bd.XPReward == 0 && bd.XPBonus > 0 {
			bd.XPReward = bd.XPBonus
		}
		if bd.XPBonus == 0 && bd.XPReward > 0 {
			bd.XPBonus = bd.XPReward
		}
		ub.Badge = &bd
		if st := m.Stats[userID]; st != nil && bd.XPReward > 0 {
			st.XP += bd.XPReward
			st.CurrentLevel = (st.XP / 100) + 1
		}
	}
	m.UserBadges[userID] = append(m.UserBadges[userID], ub)
	return &ub, nil
}

func (m *MockRepository) GetDailyChestClaims(ctx context.Context, userID string, claimDate string) ([]DailyChestClaim, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.GetChestClaimsErr != nil {
		return nil, m.GetChestClaimsErr
	}
	var res []DailyChestClaim
	for _, c := range m.ChestClaims[userID] {
		if c.ClaimDate == claimDate {
			res = append(res, c)
		}
	}
	return res, nil
}

func (m *MockRepository) ClaimDailyChest(ctx context.Context, claim *DailyChestClaim, _ int) error {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.ClaimChestErr != nil {
		return m.ClaimChestErr
	}
	if m.DailyQuestsDone[claim.UserID] < claim.Tier {
		return ErrChestNotUnlocked
	}
	for _, existing := range m.ChestClaims[claim.UserID] {
		if existing.ClaimDate == claim.ClaimDate && existing.Tier == claim.Tier {
			return ErrChestAlreadyClaimed
		}
	}
	if claim.ID == "" {
		claim.ID = fmt.Sprintf("ch_%d", len(m.ChestClaims[claim.UserID])+1)
	}
	if claim.CreatedAt.IsZero() {
		claim.CreatedAt = time.Now()
	}
	m.ChestClaims[claim.UserID] = append(m.ChestClaims[claim.UserID], *claim)
	st, ok := m.Stats[claim.UserID]
	if !ok {
		st = &user.UserGamificationStats{CurrentLevel: 1}
		m.Stats[claim.UserID] = st
	}
	st.Gems += claim.GemsAwarded
	st.XP += claim.XPAwarded
	st.CurrentLevel = (st.XP / 100) + 1
	return nil
}

func (m *MockRepository) GetDailyQuests(ctx context.Context, userID string) ([]DailyQuestItem, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.GetDailyQuestsErr != nil {
		return nil, m.GetDailyQuestsErr
	}
	list := m.DailyQuests[userID]
	res := make([]DailyQuestItem, len(list))
	copy(res, list)
	return res, nil
}

func (m *MockRepository) ClaimDailyQuest(ctx context.Context, userID string, questID string) (*ClaimDailyQuestResponse, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.ClaimDailyQuestErr != nil {
		return nil, m.ClaimDailyQuestErr
	}
	list := m.DailyQuests[userID]
	for i := range list {
		if list[i].ID == questID {
			if list[i].IsClaimed {
				return nil, ErrDailyQuestAlreadyClaimed
			}
			if !list[i].IsCompleted {
				return nil, ErrDailyQuestNotCompleted
			}
			list[i].IsClaimed = true
			st, ok := m.Stats[userID]
			if !ok {
				st = &user.UserGamificationStats{CurrentLevel: 1}
				m.Stats[userID] = st
			}
			st.XP += list[i].XPReward
			st.CurrentLevel = (st.XP / 100) + 1
			return &ClaimDailyQuestResponse{
				QuestID:      list[i].ID,
				XPAwarded:    list[i].XPReward,
				CurrentXP:    st.XP,
				CurrentLevel: st.CurrentLevel,
				Streak:       st.Streak,
				ClaimedAt:    time.Now().UTC().Format(time.RFC3339),
			}, nil
		}
	}
	return nil, ErrDailyQuestNotFound
}

func (m *MockRepository) ClaimMonthlyBadge(ctx context.Context, userID string) (*MonthlyBadgeClaim, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	if m.ClaimMonthlyBadgeErr != nil {
		return nil, m.ClaimMonthlyBadgeErr
	}
	completed := m.MonthlyCompleted[userID]
	if completed < MonthlyBadgeTargetCount {
		return nil, ErrMonthlyBadgeNotUnlocked
	}
	monthKey := time.Now().In(wibLocation).Format("2006-01")
	if m.MonthlyClaims[userID] == nil {
		m.MonthlyClaims[userID] = make(map[string]MonthlyBadgeClaim)
	}
	if _, exists := m.MonthlyClaims[userID][monthKey]; exists {
		return nil, ErrMonthlyBadgeAlreadyClaimed
	}
	claim := MonthlyBadgeClaim{
		ID:             fmt.Sprintf("mb_%d", len(m.MonthlyClaims[userID])+1),
		UserID:         userID,
		MonthKey:       monthKey,
		BadgeKey:       "monthly_" + strings.ReplaceAll(monthKey, "-", "_"),
		CompletedCount: completed,
		XPAwarded:      MonthlyBadgeXPReward,
		ClaimedAt:      time.Now().UTC(),
	}
	m.MonthlyClaims[userID][monthKey] = claim

	st, ok := m.Stats[userID]
	if !ok {
		st = &user.UserGamificationStats{CurrentLevel: 1}
		m.Stats[userID] = st
	}
	st.XP += MonthlyBadgeXPReward
	st.CurrentLevel = (st.XP / 100) + 1
	return &claim, nil
}

