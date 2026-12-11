package flashcard

import (
	"context"
	"encoding/base64"
	"fmt"
	"math"
	"regexp"
	"strconv"
	"strings"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

var nonSlugCharsRegex = regexp.MustCompile(`[^a-z0-9]+`)

// SlugifyDeckTitle converts a flashcard deck title into a clean lowercase URL slug.
func SlugifyDeckTitle(title string) string {
	normalized := strings.ToLower(strings.TrimSpace(title))
	slug := nonSlugCharsRegex.ReplaceAllString(normalized, "-")
	return strings.Trim(slug, "-")
}

// Domain errors for the flashcard bounded context.
var (
	ErrDeckNotFound         = apperror.NewNotFoundError("FLASHCARD_DECK_NOT_FOUND", "dek flashcard tidak ditemukan")
	ErrCardNotFound         = apperror.NewNotFoundError("FLASHCARD_CARD_NOT_FOUND", "kartu flashcard tidak ditemukan")
	ErrInvalidQualityRating = apperror.NewBadRequestError("INVALID_QUALITY_RATING", "rating ingatan harus antara 0 sampai 5", nil)
	ErrInvalidCursor        = apperror.NewBadRequestError("INVALID_FLASHCARD_CURSOR", "cursor halaman flashcard tidak valid", nil)
)

// SampleCard represents a compact preview card bundled with a flashcard deck for fanned UI previews.
type SampleCard struct {
	ID          string `json:"id"`
	FrontText   string `json:"front_text"`
	Reading     string `json:"reading"`
	BackMeaning string `json:"back_meaning"`
	Status      string `json:"status"`
}

// Deck represents a standalone topic flashcard deck with per-user adaptive review progress counters.
type Deck struct {
	ID             string       `json:"id"`
	Slug           string       `json:"slug"`
	LanguageCode   string       `json:"language_code"`
	Title          string       `json:"title"`
	Description    string       `json:"description"`
	Category       string       `json:"category"`
	IconName       string       `json:"icon_name"`
	AccentColor    string       `json:"accent_color"`
	JLPTLevel      string       `json:"jlpt_level"`
	SortOrder      int          `json:"sort_order"`
	TotalCards     int          `json:"total_cards"`
	NewCards       int          `json:"new_cards"`
	LearnedCards   int          `json:"learned_cards"`
	DueCards       int          `json:"due_cards"`
	ScheduledCards int          `json:"scheduled_cards"`
	SampleCards    []SampleCard `json:"sample_cards"`
	CreatedAt      time.Time    `json:"created_at"`
}

// Card represents a single flashcard item with optional user adaptive review scheduling state.
type Card struct {
	ID             string     `json:"id"`
	DeckID         string     `json:"deck_id"`
	FrontText      string     `json:"front_text"`
	Reading        string     `json:"reading"`
	BackMeaning    string     `json:"back_meaning"`
	PartOfSpeech   string     `json:"part_of_speech"`
	SortOrder      int        `json:"sort_order"`
	EaseFactor     float64    `json:"ease_factor"`
	IntervalDays   int        `json:"interval_days"`
	Repetitions    int        `json:"repetitions"`
	NextReviewAt   *time.Time `json:"next_review_at,omitempty"`
	LastReviewedAt *time.Time `json:"last_reviewed_at,omitempty"`
}

// CardProgress holds the persisted adaptive review scheduling state for a user and card.
type CardProgress struct {
	UserID         string
	CardID         string
	EaseFactor     float64
	IntervalDays   int
	Repetitions    int
	NextReviewAt   time.Time
	LastReviewedAt time.Time
}

// DeckDetailResponse bundles a deck's metadata with all of its ordered cards.
type DeckDetailResponse struct {
	Deck  Deck   `json:"deck"`
	Cards []Card `json:"cards"`
}

// DueQueueResponse bundles the scheduled flashcard review queue and summary stats.
type DueQueueResponse struct {
	TotalDue     int    `json:"total_due"`
	TotalLearned int    `json:"total_learned"`
	Cards        []Card `json:"cards"`
}

// ReviewHistoryLogItem represents a single chronological flashcard review event.
type ReviewHistoryLogItem struct {
	ID           string    `json:"id"`
	CardID       string    `json:"card_id"`
	DeckID       string    `json:"deck_id"`
	DeckTitle    string    `json:"deck_title"`
	JLPTLevel    string    `json:"jlpt_level"`
	FrontText    string    `json:"front_text"`
	Reading      string    `json:"reading,omitempty"`
	BackMeaning  string    `json:"back_meaning"`
	Quality      int       `json:"quality"`
	IntervalDays int       `json:"interval_days"`
	EaseFactor   float64   `json:"ease_factor"`
	NextReviewAt time.Time `json:"next_review_at"`
	ReviewedAt   time.Time `json:"reviewed_at"`
}

// ScheduledCardItem represents a learned card and its upcoming SRS review schedule.
type ScheduledCardItem struct {
	CardID         string     `json:"card_id"`
	DeckID         string     `json:"deck_id"`
	DeckTitle      string     `json:"deck_title"`
	JLPTLevel      string     `json:"jlpt_level"`
	FrontText      string     `json:"front_text"`
	Reading        string     `json:"reading,omitempty"`
	BackMeaning    string     `json:"back_meaning"`
	IntervalDays   int        `json:"interval_days"`
	Repetitions    int        `json:"repetitions"`
	EaseFactor     float64    `json:"ease_factor"`
	IsDue          bool       `json:"is_due"`
	NextReviewAt   time.Time  `json:"next_review_at"`
	LastReviewedAt *time.Time `json:"last_reviewed_at,omitempty"`
}

// TroubleCardItem highlights a card frequently rated "Ulangi" (quality < 3).
type TroubleCardItem struct {
	CardID         string     `json:"card_id"`
	DeckID         string     `json:"deck_id"`
	DeckTitle      string     `json:"deck_title"`
	JLPTLevel      string     `json:"jlpt_level"`
	FrontText      string     `json:"front_text"`
	Reading        string     `json:"reading,omitempty"`
	BackMeaning    string     `json:"back_meaning"`
	LapseCount     int        `json:"lapse_count"`
	TotalReviews   int        `json:"total_reviews"`
	NextReviewAt   *time.Time `json:"next_review_at,omitempty"`
	LastReviewedAt time.Time  `json:"last_reviewed_at"`
}

// ReviewHistorySummary aggregates key SRS retention metrics for a language track.
type ReviewHistorySummary struct {
	ReviewedToday     int `json:"reviewed_today"`
	TotalReviews      int `json:"total_reviews"`
	RememberedReviews int `json:"remembered_reviews"`
	AccuracyPercent   int `json:"accuracy_percent"`
	TotalLearned      int `json:"total_learned"`
	TotalDue          int `json:"total_due"`
}

// ReviewHistoryResponse bundles chronological review logs, upcoming schedule, and trouble cards.
type ReviewHistoryResponse struct {
	Summary       ReviewHistorySummary   `json:"summary"`
	RecentLogs    []ReviewHistoryLogItem `json:"recent_logs"`
	UpcomingCards []ScheduledCardItem    `json:"upcoming_cards"`
	TroubleCards  []TroubleCardItem      `json:"trouble_cards"`
}

// ReviewCardRequest represents the user's self-assessed recall quality (0..5).
type ReviewCardRequest struct {
	Quality *int `json:"quality"`
}

// ReviewCardResponse returns the updated adaptive review schedule and XP earned for a review.
type ReviewCardResponse struct {
	CardID       string    `json:"card_id"`
	EaseFactor   float64   `json:"ease_factor"`
	IntervalDays int       `json:"interval_days"`
	Repetitions  int       `json:"repetitions"`
	NextReviewAt time.Time `json:"next_review_at"`
	XPAwarded    int       `json:"xp_awarded"`
	CurrentXP    int       `json:"current_xp,omitempty"`
	CurrentLevel int       `json:"current_level,omitempty"`
	Streak       int       `json:"streak,omitempty"`
}

// SM2Result holds the computed adaptive review schedule values.
type SM2Result struct {
	EaseFactor   float64
	IntervalDays int
	Repetitions  int
	NextReviewAt time.Time
}

const (
	maxSM2IntervalDays = 3650
	maxSM2EaseFactor   = 3.5
	againXPCooldown    = 60 * time.Second
)

// IsReviewEligibleForXP returns true when a flashcard review should award XP:
// the card is genuinely new (prev == nil), currently due (!prev.NextReviewAt.After(now)),
// or a failed recall (quality < 3) at least 60 seconds after the previous review.
func IsReviewEligibleForXP(prev *CardProgress, quality int, now time.Time) bool {
	if prev == nil {
		return true
	}
	if !prev.NextReviewAt.After(now) {
		return true
	}
	if quality < 3 && !prev.LastReviewedAt.IsZero() && now.Sub(prev.LastReviewedAt) >= againXPCooldown {
		return true
	}
	return false
}

func defaultDeckLevelCounts(languageCode string) map[string]int {
	normalized := strings.ToLower(strings.TrimSpace(languageCode))
	if normalized == "zh" || strings.HasPrefix(normalized, "zh-") || normalized == "cmn" {
		return map[string]int{
			"ALL":  0,
			"HSK1": 0,
			"HSK2": 0,
			"HSK3": 0,
			"HSK4": 0,
			"HSK5": 0,
			"HSK6": 0,
		}
	}
	if normalized == "ko" || strings.HasPrefix(normalized, "ko-") {
		return map[string]int{
			"ALL":    0,
			"TOPIK1": 0,
			"TOPIK2": 0,
			"TOPIK3": 0,
			"TOPIK4": 0,
			"TOPIK5": 0,
			"TOPIK6": 0,
		}
	}
	if strings.HasPrefix(normalized, "en") || normalized == "de" || strings.HasPrefix(normalized, "de-") || normalized == "fr" || strings.HasPrefix(normalized, "fr-") {
		return map[string]int{
			"ALL": 0,
			"A1":  0,
			"A2":  0,
			"B1":  0,
			"B2":  0,
			"C1":  0,
			"C2":  0,
		}
	}
	return map[string]int{
		"ALL": 0,
		"N5":  0,
		"N4":  0,
		"N3":  0,
		"N2":  0,
		"N1":  0,
	}
}

// CalculateSM2 computes the next adaptive review schedule for a flashcard.
func CalculateSM2(quality int, prevReps int, prevInterval int, prevEase float64, now time.Time) SM2Result {
	if prevEase < 1.3 {
		prevEase = 2.5
	} else if prevEase > maxSM2EaseFactor {
		prevEase = maxSM2EaseFactor
	}
	if prevInterval < 0 {
		prevInterval = 0
	} else if prevInterval > maxSM2IntervalDays {
		prevInterval = maxSM2IntervalDays
	}

	var reps int
	var interval int
	var ease = prevEase
	var nextReviewAt time.Time

	switch {
	case quality < 3:
		// Again (Ulangi): reset repetition ladder and keep due inside current learning window.
		reps = 0
		interval = 1
		ease = prevEase - 0.20
		nextReviewAt = now.Add(1 * time.Minute)
	case quality == 3:
		// Hard (Susah): short 10m learning step for new cards; modest 1.2x multiplier for reviewed cards.
		if prevReps == 0 {
			reps = 1
			interval = 1
			nextReviewAt = now.Add(10 * time.Minute)
		} else {
			reps = prevReps
			baseInterval := prevInterval
			if baseInterval < 1 {
				baseInterval = 1
			}
			interval = int(math.Round(float64(baseInterval) * 1.2))
			if interval < 1 {
				interval = 1
			} else if interval > maxSM2IntervalDays {
				interval = maxSM2IntervalDays
			}
			nextReviewAt = now.Add(time.Duration(interval) * 24 * time.Hour)
		}
		ease = prevEase - 0.15
	case quality == 4:
		// Good (Ingat): classic 1d -> 3d -> interval * ease progression.
		reps = prevReps + 1
		switch reps {
		case 1:
			interval = 1
		case 2:
			interval = 3
		default:
			interval = int(math.Round(float64(prevInterval) * prevEase))
			if interval < 4 {
				interval = 4
			} else if interval > maxSM2IntervalDays {
				interval = maxSM2IntervalDays
			}
		}
		nextReviewAt = now.Add(time.Duration(interval) * 24 * time.Hour)
	default:
		// Easy (Mudah): immediate 4d jump for new cards, 1.3x bonus + ease boost for reviewed cards.
		reps = prevReps + 1
		if prevReps == 0 {
			interval = 4
		} else {
			interval = int(math.Round(float64(prevInterval) * prevEase * 1.3))
			if interval < 4 {
				interval = 4
			} else if interval > maxSM2IntervalDays {
				interval = maxSM2IntervalDays
			}
		}
		ease = prevEase + 0.15
		nextReviewAt = now.Add(time.Duration(interval) * 24 * time.Hour)
	}

	if ease < 1.3 {
		ease = 1.3
	} else if ease > maxSM2EaseFactor {
		ease = maxSM2EaseFactor
	}
	ease = math.Round(ease*100) / 100

	return SM2Result{
		EaseFactor:   ease,
		IntervalDays: interval,
		Repetitions:  reps,
		NextReviewAt: nextReviewAt,
	}
}

// DeckListFilter encapsulates server-side filter & cursor pagination parameters for flashcard decks.
type DeckListFilter struct {
	LanguageCode string
	JLPTLevel    string
	Category     string
	Search       string
	Cursor       string
	CursorSort   int
	CursorID     string
	HasCursor    bool
	Limit        int
}

// PaginatedDecksResponse returns a keyset-paginated slice of flashcard decks with level tab counts.
type PaginatedDecksResponse struct {
	Items       []Deck         `json:"items"`
	NextCursor  *string        `json:"next_cursor"`
	HasMore     bool           `json:"has_more"`
	TotalCount  int            `json:"total_count"`
	LevelCounts map[string]int `json:"level_counts"`
}

// EncodeDeckCursor encodes (sort_order, id) into an opaque URL-safe base64 cursor.
func EncodeDeckCursor(sortOrder int, id string) string {
	raw := fmt.Sprintf("%d:%s", sortOrder, strings.TrimSpace(id))
	return base64.RawURLEncoding.EncodeToString([]byte(raw))
}

// DecodeDeckCursor decodes an opaque URL-safe base64 cursor into (sort_order, id).
func DecodeDeckCursor(cursor string) (int, string, error) {
	decoded, err := base64.RawURLEncoding.DecodeString(strings.TrimSpace(cursor))
	if err != nil {
		return 0, "", ErrInvalidCursor
	}
	parts := strings.SplitN(string(decoded), ":", 2)
	if len(parts) != 2 || strings.TrimSpace(parts[1]) == "" {
		return 0, "", ErrInvalidCursor
	}
	sortOrder, err := strconv.Atoi(parts[0])
	if err != nil {
		return 0, "", ErrInvalidCursor
	}
	id := strings.TrimSpace(parts[1])
	if !apperror.IsValidUUID(id) {
		return 0, "", ErrInvalidCursor
	}
	return sortOrder, id, nil
}

// Repository defines persistence operations for flashcard decks, cards, and user progress.
type Repository interface {
	ListDecks(ctx context.Context, userID string, languageCode string, jlptLevel string) ([]Deck, error)
	ListDecksPaginated(ctx context.Context, userID string, filter DeckListFilter) (*PaginatedDecksResponse, error)
	GetDeckWithCards(ctx context.Context, userID string, deckID string) (*DeckDetailResponse, error)
	ListDueCards(ctx context.Context, userID string, languageCode string, limit int) (*DueQueueResponse, error)
	GetReviewHistory(ctx context.Context, userID string, languageCode string, limit int) (*ReviewHistoryResponse, error)
	CardExists(ctx context.Context, cardID string) (bool, error)
	GetCardDeckLevel(ctx context.Context, cardID string) (string, error)
	GetCardProgress(ctx context.Context, userID string, cardID string) (*CardProgress, error)
	UpsertCardProgress(ctx context.Context, progress *CardProgress) error
	CountMasteredCards(ctx context.Context, userID string) (int, error)
}

// Usecase defines business operations for the hybrid flashcard feature.
type Usecase interface {
	ListDecks(ctx context.Context, userID string, languageCode string, jlptLevel string) ([]Deck, error)
	ListDecksPaginated(ctx context.Context, userID string, filter DeckListFilter) (*PaginatedDecksResponse, error)
	GetDeck(ctx context.Context, userID string, deckID string) (*DeckDetailResponse, error)
	GetDueQueue(ctx context.Context, userID string, languageCode string, limit int) (*DueQueueResponse, error)
	GetReviewHistory(ctx context.Context, userID string, languageCode string, limit int) (*ReviewHistoryResponse, error)
	ReviewCard(ctx context.Context, userID string, cardID string, quality int) (*ReviewCardResponse, error)
}
