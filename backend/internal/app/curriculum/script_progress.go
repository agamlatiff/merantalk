package curriculum

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"regexp"
	"sort"
	"strings"
	"time"
	"unicode/utf8"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/response"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5"
)

const (
	maxScriptPracticeBatch = 50
	maxScriptSymbolRunes   = 64
	maxScriptCategoryRunes = 32
)

var validScriptLangCodeRegex = regexp.MustCompile(`^[a-z]{2}(?:-[a-z]{2})?$`)

// ScriptProgressItem represents a learner's persistent mastery state for a script/phonics/Hanzi symbol.
type ScriptProgressItem struct {
	LanguageCode    string     `json:"language_code"`
	Category        string     `json:"category,omitempty"`
	Symbol          string     `json:"symbol"`
	PracticeCount   int        `json:"practice_count"`
	CorrectCount    int        `json:"correct_count"`
	MasteryScore    int        `json:"mastery_score"`
	IsMastered      bool       `json:"is_mastered"`
	LastPracticedAt *time.Time `json:"last_practiced_at,omitempty"`
}

// ScriptProgressResponse wraps tracked script/phonics mastery items for a given language.
type ScriptProgressResponse struct {
	LanguageCode  string               `json:"language_code"`
	TotalMastered int                  `json:"total_mastered"`
	Items         []ScriptProgressItem `json:"items"`
}

// ScriptPracticeResultItem represents a single submitted script/tracing/listening drill outcome.
type ScriptPracticeResultItem struct {
	Symbol    string `json:"symbol" binding:"required,max=128"`
	Category  string `json:"category" binding:"omitempty,max=64"`
	IsCorrect bool   `json:"is_correct"`
}

// ScriptPracticeRequest encapsulates a batch of script/phonics practice attempts for a language.
type ScriptPracticeRequest struct {
	LanguageCode string                     `json:"language_code" binding:"required,max=16"`
	Results      []ScriptPracticeResultItem `json:"results" binding:"required,min=1,dive"`
}

// ScriptPracticeResponse returns the synced mastery state after recording script practice.
type ScriptPracticeResponse struct {
	LanguageCode  string               `json:"language_code"`
	UpdatedCount  int                  `json:"updated_count"`
	MasteredCount int                  `json:"mastered_count"`
	Items         []ScriptProgressItem `json:"items"`
}

type scriptProgressRepository interface {
	ListScriptProgress(ctx context.Context, userID string, languageCode string) ([]ScriptProgressItem, error)
	RecordScriptPractice(ctx context.Context, userID string, languageCode string, results []ScriptPracticeResultItem) (int, []ScriptProgressItem, error)
}

type scriptProgressUsecase interface {
	GetScriptProgress(ctx context.Context, userID string, languageCode string) (*ScriptProgressResponse, error)
	SubmitScriptPractice(ctx context.Context, userID string, req *ScriptPracticeRequest) (*ScriptPracticeResponse, error)
}

func newScriptBadRequest(code string, msg string) error {
	return &apperror.DomainError{
		Type:    apperror.ErrorTypeBadRequest,
		Code:    code,
		Message: msg,
		Err:     apperror.ErrBadRequest,
	}
}

func normalizeScriptLanguageCode(raw string) (string, bool) {
	lang := strings.ToLower(strings.TrimSpace(raw))
	if !validScriptLangCodeRegex.MatchString(lang) {
		return "", false
	}
	return lang, true
}

func normalizeScriptPracticeResults(raw []ScriptPracticeResultItem) ([]ScriptPracticeResultItem, error) {
	if len(raw) == 0 {
		return nil, newScriptBadRequest("EMPTY_SCRIPT_PRACTICE_BATCH", "daftar hasil latihan aksara tidak boleh kosong")
	}
	if len(raw) > maxScriptPracticeBatch {
		return nil, newScriptBadRequest("SCRIPT_PRACTICE_BATCH_TOO_LARGE", "maksimal 50 simbol per pengiriman latihan aksara")
	}

	normalized := make([]ScriptPracticeResultItem, 0, len(raw))
	for _, item := range raw {
		sym := strings.TrimSpace(item.Symbol)
		if sym == "" || !utf8.ValidString(sym) || utf8.RuneCountInString(sym) > maxScriptSymbolRunes {
			return nil, newScriptBadRequest("INVALID_SCRIPT_SYMBOL", "simbol aksara tidak valid")
		}
		cat := strings.TrimSpace(item.Category)
		if !utf8.ValidString(cat) || utf8.RuneCountInString(cat) > maxScriptCategoryRunes {
			return nil, newScriptBadRequest("INVALID_SCRIPT_CATEGORY", "kategori aksara tidak valid")
		}
		normalized = append(normalized, ScriptPracticeResultItem{
			Symbol:    sym,
			Category:  cat,
			IsCorrect: item.IsCorrect,
		})
	}

	// Sort deterministically by symbol so PostgreSQL row locks acquire in uniform order across concurrent batches.
	sort.SliceStable(normalized, func(i, j int) bool {
		return normalized[i].Symbol < normalized[j].Symbol
	})
	return normalized, nil
}

// GetScriptProgress returns per-symbol mastery for non-Kana script studios (e.g. Mandarin Pinyin & Hanzi).
func (u *usecase) GetScriptProgress(ctx context.Context, userID string, languageCode string) (*ScriptProgressResponse, error) {
	lang, ok := normalizeScriptLanguageCode(languageCode)
	if !ok {
		return nil, newScriptBadRequest("INVALID_SCRIPT_LANGUAGE", "kode bahasa aksara tidak valid")
	}

	if strings.TrimSpace(userID) == "" {
		return &ScriptProgressResponse{
			LanguageCode:  lang,
			TotalMastered: 0,
			Items:         []ScriptProgressItem{},
		}, nil
	}

	repo, ok := u.curriculumRepo.(scriptProgressRepository)
	if !ok {
		return nil, apperror.ErrInternal
	}

	items, err := repo.ListScriptProgress(ctx, userID, lang)
	if err != nil {
		return nil, err
	}
	if items == nil {
		items = []ScriptProgressItem{}
	}

	mastered := 0
	for i := range items {
		if items[i].IsMastered {
			mastered++
		}
	}

	return &ScriptProgressResponse{
		LanguageCode:  lang,
		TotalMastered: mastered,
		Items:         items,
	}, nil
}

// SubmitScriptPractice persists a learner's batch of script/phonics/Hanzi drill outcomes.
func (u *usecase) SubmitScriptPractice(ctx context.Context, userID string, req *ScriptPracticeRequest) (*ScriptPracticeResponse, error) {
	if strings.TrimSpace(userID) == "" {
		return nil, apperror.ErrUnauthorized
	}
	if req == nil {
		return nil, apperror.ErrBadRequest
	}

	lang, ok := normalizeScriptLanguageCode(req.LanguageCode)
	if !ok {
		return nil, newScriptBadRequest("INVALID_SCRIPT_LANGUAGE", "kode bahasa aksara tidak valid")
	}

	normalized, err := normalizeScriptPracticeResults(req.Results)
	if err != nil {
		return nil, err
	}

	repo, ok := u.curriculumRepo.(scriptProgressRepository)
	if !ok {
		return nil, apperror.ErrInternal
	}

	masteredCount, items, err := repo.RecordScriptPractice(ctx, userID, lang, normalized)
	if err != nil {
		return nil, err
	}
	if items == nil {
		items = []ScriptProgressItem{}
	}

	return &ScriptPracticeResponse{
		LanguageCode:  lang,
		UpdatedCount:  len(normalized),
		MasteredCount: masteredCount,
		Items:         items,
	}, nil
}

type scriptProgressRowQuerier interface {
	Query(ctx context.Context, sql string, args ...any) (pgx.Rows, error)
}

func queryScriptProgressRows(ctx context.Context, q scriptProgressRowQuerier, userID string, languageCode string) ([]ScriptProgressItem, int, error) {
	const selectSQL = `
		SELECT language_code, category, symbol, practice_count, correct_count,
		       mastery_score, is_mastered, last_practiced_at
		FROM public.user_script_progress
		WHERE user_id = $1::uuid AND language_code = $2
		ORDER BY last_practiced_at DESC, symbol ASC
	`
	rows, err := q.Query(ctx, selectSQL, userID, languageCode)
	if err != nil {
		return nil, 0, fmt.Errorf("failed to query user script progress: %w", err)
	}
	defer rows.Close()

	items := make([]ScriptProgressItem, 0, 32)
	mastered := 0
	for rows.Next() {
		var item ScriptProgressItem
		var lastPracticed time.Time
		if scanErr := rows.Scan(
			&item.LanguageCode,
			&item.Category,
			&item.Symbol,
			&item.PracticeCount,
			&item.CorrectCount,
			&item.MasteryScore,
			&item.IsMastered,
			&lastPracticed,
		); scanErr != nil {
			return nil, 0, fmt.Errorf("failed to scan user script progress: %w", scanErr)
		}
		lp := lastPracticed
		item.LastPracticedAt = &lp
		if item.IsMastered {
			mastered++
		}
		items = append(items, item)
	}
	if err := rows.Err(); err != nil {
		return nil, 0, fmt.Errorf("rows iteration error in user script progress: %w", err)
	}
	return items, mastered, nil
}

// ListScriptProgress fetches all tracked symbols and mastery scores for one user and language.
func (r *PostgresRepository) ListScriptProgress(ctx context.Context, userID string, languageCode string) ([]ScriptProgressItem, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	items, _, err := queryScriptProgressRows(ctx, r.db.Pool, userID, languageCode)
	return items, err
}

// RecordScriptPractice upserts script/phonics practice results atomically in a single transaction.
func (r *PostgresRepository) RecordScriptPractice(
	ctx context.Context,
	userID string,
	languageCode string,
	results []ScriptPracticeResultItem,
) (int, []ScriptProgressItem, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return 0, nil, err
	}

	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return 0, nil, fmt.Errorf("failed to begin script practice tx: %w", err)
	}
	defer func() { _ = tx.Rollback(ctx) }()

	const upsertSQL = `
		INSERT INTO public.user_script_progress (
			user_id, language_code, category, symbol,
			practice_count, correct_count, mastery_score, is_mastered,
			last_practiced_at, created_at, updated_at
		)
		VALUES (
			$1::uuid, $2, $3, $4,
			1,
			CASE WHEN $5::boolean THEN 1 ELSE 0 END,
			CASE WHEN $5::boolean THEN 70 ELSE 15 END,
			$5::boolean,
			NOW(), NOW(), NOW()
		)
		ON CONFLICT (user_id, language_code, symbol)
		DO UPDATE SET
			category = CASE WHEN EXCLUDED.category <> '' THEN EXCLUDED.category ELSE public.user_script_progress.category END,
			practice_count = public.user_script_progress.practice_count + 1,
			correct_count = public.user_script_progress.correct_count + CASE WHEN $5::boolean THEN 1 ELSE 0 END,
			mastery_score = CASE
				WHEN $5::boolean THEN LEAST(100, GREATEST(70, public.user_script_progress.mastery_score + 15))
				ELSE GREATEST(0, public.user_script_progress.mastery_score - 10)
			END,
			is_mastered = public.user_script_progress.is_mastered OR $5::boolean OR (
				CASE
					WHEN $5::boolean THEN LEAST(100, GREATEST(70, public.user_script_progress.mastery_score + 15))
					ELSE GREATEST(0, public.user_script_progress.mastery_score - 10)
				END >= 70
			),
			last_practiced_at = NOW(),
			updated_at = NOW()
	`

	batch := &pgx.Batch{}
	for _, res := range results {
		batch.Queue(upsertSQL, userID, languageCode, res.Category, res.Symbol, res.IsCorrect)
	}

	br := tx.SendBatch(ctx, batch)
	for range results {
		if _, execErr := br.Exec(); execErr != nil {
			_ = br.Close()
			return 0, nil, fmt.Errorf("failed to upsert script practice item: %w", execErr)
		}
	}
	if closeErr := br.Close(); closeErr != nil {
		return 0, nil, fmt.Errorf("failed to close script practice batch: %w", closeErr)
	}

	items, mastered, err := queryScriptProgressRows(ctx, tx, userID, languageCode)
	if err != nil {
		return 0, nil, err
	}

	if err := tx.Commit(ctx); err != nil {
		return 0, nil, fmt.Errorf("failed to commit script practice tx: %w", err)
	}
	return mastered, items, nil
}

// GetScriptProgress handles GET /api/v1/curriculum/script-progress?lang=zh
func (h *Handler) GetScriptProgress(c *gin.Context) {
	userID := c.GetString("userID")
	lang := strings.TrimSpace(c.Query("lang"))
	if lang == "" {
		response.BadRequest(c, "lang query parameter is required")
		return
	}

	uc, ok := h.curriculumUsecase.(scriptProgressUsecase)
	if !ok {
		response.Error(c, apperror.ErrInternal)
		return
	}

	res, err := uc.GetScriptProgress(c.Request.Context(), userID, lang)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "script progress retrieved successfully", res)
}

// SubmitScriptPractice handles POST /api/v1/curriculum/script-practice
func (h *Handler) SubmitScriptPractice(c *gin.Context) {
	userID := c.GetString("userID")
	if userID == "" {
		response.Error(c, apperror.ErrUnauthorized)
		return
	}

	var req ScriptPracticeRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		var maxBytesErr *http.MaxBytesError
		if errors.As(err, &maxBytesErr) {
			c.JSON(http.StatusRequestEntityTooLarge, response.ErrorResponse{
				Success: false,
				Error:   "ukuran payload request melebihi batas maksimal yang diizinkan",
				Code:    "PAYLOAD_TOO_LARGE",
			})
			return
		}
		var unmarshalErr *json.UnmarshalTypeError
		if errors.As(err, &unmarshalErr) || errors.Is(err, io.EOF) {
			response.BadRequest(c, "format payload latihan aksara tidak valid")
			return
		}
		response.BadRequest(c, "invalid script practice request payload")
		return
	}

	uc, ok := h.curriculumUsecase.(scriptProgressUsecase)
	if !ok {
		response.Error(c, apperror.ErrInternal)
		return
	}

	res, err := uc.SubmitScriptPractice(c.Request.Context(), userID, &req)
	if err != nil {
		response.Error(c, err)
		return
	}

	response.Success(c, http.StatusOK, "script practice recorded successfully", res)
}
