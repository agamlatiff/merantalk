package gamification

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"strings"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

// Helper encapsulates calculation rules for progression, chests, and arcade shop
type Helper struct{}

// NewHelper creates a new gamification Helper instance
func NewHelper() *Helper {
	return &Helper{}
}

// CalculateLevel computes user level from total XP (100 XP per level, min 1)
func (h *Helper) CalculateLevel(xp int) int {
	if xp < 0 {
		return 1
	}
	return (xp / 100) + 1
}

// CalculateProgression computes new XP and updated Level
func (h *Helper) CalculateProgression(currentXP int, gainedXP int) (newXP int, newLevel int) {
	newXP = currentXP + gainedXP
	if newXP < 0 {
		newXP = 0
	}
	newLevel = h.CalculateLevel(newXP)
	return newXP, newLevel
}

// ResolveChestReward returns the gem and XP payout for daily milestone chests
func (h *Helper) ResolveChestReward(tier int) (gems int, xp int, err error) {
	switch tier {
	case 1:
		return 5, 20, nil
	case 2:
		return 15, 50, nil
	case 3:
		return 30, 100, nil
	default:
		return 0, 0, fmt.Errorf("%w: invalid chest tier %d (must be 1, 2, or 3)", apperror.ErrBadRequest, tier)
	}
}

type shopCursorPayload struct {
	SortOrder int    `json:"s"`
	ID        string `json:"id"`
}

// ValidateShopCategory enforces the strict public shop category whitelist.
func (h *Helper) ValidateShopCategory(raw string) (string, error) {
	cat := strings.TrimSpace(raw)
	switch cat {
	case "", "protection", "booster", "access", "cosmetic":
		return cat, nil
	default:
		return "", ErrInvalidShopCategory
	}
}

// EncodeShopCursor encodes a (sort_order, id) keyset position as base64url JSON.
func (h *Helper) EncodeShopCursor(sortOrder int, id string) string {
	b, err := json.Marshal(shopCursorPayload{SortOrder: sortOrder, ID: id})
	if err != nil {
		return ""
	}
	return base64.RawURLEncoding.EncodeToString(b)
}

// DecodeShopCursor validates and decodes a base64url JSON keyset cursor.
func (h *Helper) DecodeShopCursor(raw string) (sortOrder int, id string, hasCursor bool, err error) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return 0, "", false, nil
	}
	if len(trimmed) > MaxShopCursorLength {
		return 0, "", false, ErrInvalidCursor
	}
	decoded, decErr := base64.RawURLEncoding.DecodeString(strings.TrimRight(trimmed, "="))
	if decErr != nil || len(decoded) == 0 {
		return 0, "", false, ErrInvalidCursor
	}
	dec := json.NewDecoder(bytes.NewReader(decoded))
	dec.DisallowUnknownFields()
	var payload shopCursorPayload
	if err := dec.Decode(&payload); err != nil {
		return 0, "", false, ErrInvalidCursor
	}
	if payload.ID == "" || payload.SortOrder < 0 {
		return 0, "", false, ErrInvalidCursor
	}
	return payload.SortOrder, payload.ID, true, nil
}

// ResolveXPBoosterDuration returns the 2x XP duration for an activatable booster item ID.
func ResolveXPBoosterDuration(itemID string) (time.Duration, bool) {
	d, ok := XPBoosterDurations[itemID]
	return d, ok
}

// ValidateCosmeticSlot enforces the strict cosmetic slot whitelist and item_id prefix match.
func ValidateCosmeticSlot(slot string, itemID *string) (string, *string, error) {
	cleanSlot := strings.TrimSpace(slot)
	if cleanSlot != "frame" && cleanSlot != "title" {
		return "", nil, ErrInvalidCosmeticSlot
	}
	if itemID == nil {
		return cleanSlot, nil, nil
	}
	cleanItem := strings.TrimSpace(*itemID)
	if cleanItem == "" {
		return cleanSlot, nil, nil
	}
	if cleanSlot == "frame" && !strings.HasPrefix(cleanItem, "frame-") {
		return "", nil, ErrInvalidCosmeticSlot
	}
	if cleanSlot == "title" && !strings.HasPrefix(cleanItem, "title-") {
		return "", nil, ErrInvalidCosmeticSlot
	}
	return cleanSlot, &cleanItem, nil
}
