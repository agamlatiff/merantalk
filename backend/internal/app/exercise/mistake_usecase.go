package exercise

import (
	"context"
	"fmt"
	"log"
	"strings"
	"time"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/progression"
)

var validMistakePillars = map[string]bool{
	"":          true,
	"reading":   true,
	"listening": true,
	"writing":   true,
	"speaking":  true,
}

func normalizeSkillPillarFilter(raw string) (string, error) {
	normalized := strings.ToLower(strings.TrimSpace(raw))
	if !validMistakePillars[normalized] {
		return "", ErrInvalidSkillPillar
	}
	return normalized, nil
}

func (u *usecase) resolveUserIsPro(ctx context.Context, userID string) bool {
	if u.userRepo == nil || userID == "" {
		return false
	}
	usr, err := u.userRepo.GetByID(ctx, userID)
	if err != nil || usr == nil {
		return false
	}
	return usr.IsPro()
}

func buildFreeQuotaEnvelope(isPro bool, usedToday int) (dailyLimit *int, remainingToday *int) {
	if isPro {
		return nil, nil
	}
	limitVal := FreeMistakeDrillDailyLimit
	rem := limitVal - usedToday
	if rem < 0 {
		rem = 0
	}
	return &limitVal, &rem
}

func (u *usecase) recordMistakeSafely(ctx context.Context, userID, exerciseID, wrongAnswer string) {
	if userID == "" || u.exerciseRepo == nil {
		return
	}
	mistakeRepo, ok := u.exerciseRepo.(MistakeBankRepository)
	if !ok {
		return
	}
	if err := mistakeRepo.RecordMistake(ctx, userID, exerciseID, wrongAnswer); err != nil {
		log.Printf("exercise: failed to record mistake for user %s exercise %s: %v", userID, exerciseID, err)
	}
}

// GetMistakeBank returns active unresolved mistakes scoped by language, pillar stats, and quota status.
func (u *usecase) GetMistakeBank(
	ctx context.Context,
	userID string,
	languageID string,
	pillarFilter string,
	limit int,
) (*MistakeBankResponse, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	if u.exerciseRepo == nil {
		return nil, fmt.Errorf("exercise repository is not configured: %w", apperror.ErrInternal)
	}
	mistakeRepo, ok := u.exerciseRepo.(MistakeBankRepository)
	if !ok {
		return nil, fmt.Errorf("mistake bank repository is not supported: %w", apperror.ErrInternal)
	}

	pillar, err := normalizeSkillPillarFilter(pillarFilter)
	if err != nil {
		return nil, err
	}

	limit = normalizeLimit(limit, 20, 50)
	usageDate := progression.TodayWIBDateKey(time.Now().UTC())
	isPro := u.resolveUserIsPro(ctx, userID)

	data, err := mistakeRepo.GetActiveMistakeBank(ctx, userID, strings.TrimSpace(languageID), pillar, usageDate, limit)
	if err != nil {
		return nil, err
	}

	for i := range data.Items {
		rawEx := data.Items[i].Exercise
		sanitized := SanitizeExercises([]Exercise{rawEx})
		EnrichExerciseFurigana(rawEx, &sanitized[0])
		data.Items[i].Exercise = sanitized[0]
	}

	dailyLimit, remaining := buildFreeQuotaEnvelope(isPro, data.UsedToday)
	return &MistakeBankResponse{
		LanguageID:      data.LanguageID,
		TotalActive:     data.TotalActive,
		PillarBreakdown: data.PillarBreakdown,
		IsPro:           isPro,
		DailyLimit:      dailyLimit,
		UsedToday:       data.UsedToday,
		RemainingToday:  remaining,
		Items:           data.Items,
	}, nil
}

type mistakeDrillExerciseLoader interface {
	GetMistakeExerciseForDrill(ctx context.Context, userID string, exerciseID string) (*Exercise, string, error)
}

// SubmitMistakeDrill enforces atomic Free daily limits, grades the exercise, and resolves or updates the mistake record.
func (u *usecase) SubmitMistakeDrill(
	ctx context.Context,
	userID string,
	req *SubmitMistakeDrillRequest,
) (*SubmitMistakeDrillResponse, error) {
	if userID == "" {
		return nil, apperror.ErrUnauthorized
	}
	if req == nil {
		return nil, apperror.ErrBadRequest
	}
	if err := validateSubmittedAnswer(req.ExerciseID, req.UserAnswer); err != nil {
		return nil, err
	}
	if u.exerciseRepo == nil {
		return nil, fmt.Errorf("exercise repository is not configured: %w", apperror.ErrInternal)
	}
	mistakeRepo, ok := u.exerciseRepo.(MistakeBankRepository)
	if !ok {
		return nil, fmt.Errorf("mistake bank repository is not supported: %w", apperror.ErrInternal)
	}

	exerciseID := strings.TrimSpace(req.ExerciseID)
	isPro := u.resolveUserIsPro(ctx, userID)

	var (
		ex  *Exercise
		err error
	)
	if loader, hasLoader := u.exerciseRepo.(mistakeDrillExerciseLoader); hasLoader {
		var levelCode string
		ex, levelCode, err = loader.GetMistakeExerciseForDrill(ctx, userID, exerciseID)
		if err != nil {
			return nil, err
		}
		if isProRequiredExamLevel(levelCode) && !isPro {
			normalizedCode := strings.ToUpper(strings.TrimSpace(levelCode))
			return nil, apperror.NewForbiddenError(
				"PRO_REQUIRED_FOR_LEVEL",
				fmt.Sprintf("Upgrade ke Merantalk Pro untuk berlatih soal kesalahan level %s.", normalizedCode),
				map[string]any{"required_tier": "pro", "level_code": normalizedCode},
			)
		}
	} else {
		ex, err = u.loadAuthorizedExercise(ctx, userID, exerciseID)
		if err != nil {
			return nil, err
		}
	}

	isCorrect := u.helper.EvaluateExerciseAnswer(ex, req.UserAnswer)
	var diagnosticFeedback *string
	if !isCorrect {
		diagnosticFeedback = u.helper.ExtractDiagnosticFeedback(ex.DiagnosticRubric, req.UserAnswer)
	}

	usageDate := progression.TodayWIBDateKey(time.Now().UTC())
	timeSpent := clampTimeSpentSeconds(req.TimeSpentSeconds)

	usedToday, resolved, err := mistakeRepo.SubmitMistakeDrillTx(
		ctx,
		userID,
		exerciseID,
		req.UserAnswer,
		timeSpent,
		isCorrect,
		usageDate,
		FreeMistakeDrillDailyLimit,
		isPro,
	)
	if err != nil {
		return nil, err
	}

	u.logActivitySafely(ctx, userID, "mistake_drill_submit", 0, map[string]any{
		"exercise_id": exerciseID,
		"is_correct":  isCorrect,
		"resolved":    resolved,
	})

	dailyLimit, remaining := buildFreeQuotaEnvelope(isPro, usedToday)
	return &SubmitMistakeDrillResponse{
		IsCorrect:          isCorrect,
		Resolved:           resolved,
		CorrectAnswer:      ex.CorrectAnswer,
		Explanation:        ex.Explanation,
		DiagnosticFeedback: diagnosticFeedback,
		IsPro:              isPro,
		DailyLimit:         dailyLimit,
		UsedToday:          usedToday,
		RemainingToday:     remaining,
	}, nil
}
