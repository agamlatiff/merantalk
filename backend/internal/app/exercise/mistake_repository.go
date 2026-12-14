package exercise

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"

	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/progression"
	"github.com/jackc/pgx/v5"
)

func truncateRunes(s string, maxRunes int) string {
	if maxRunes <= 0 {
		return ""
	}
	runes := []rune(s)
	if len(runes) <= maxRunes {
		return s
	}
	return string(runes[:maxRunes])
}

// RecordMistake records or increments an unresolved failure in user_exercise_mistakes.
func (r *PostgresRepository) RecordMistake(ctx context.Context, userID string, exerciseID string, wrongAnswer string) error {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return err
	}
	if err := apperror.ValidateEntityUUID(exerciseID); err != nil {
		return err
	}
	cleanWrong := truncateRunes(wrongAnswer, 400)
	query := `
		INSERT INTO public.user_exercise_mistakes (
			user_id, exercise_id, mistake_count, consecutive_correct, last_wrong_answer, last_failed_at, resolved_at
		)
		VALUES ($1::uuid, $2::uuid, 1, 0, $3, NOW(), NULL)
		ON CONFLICT (user_id, exercise_id)
		DO UPDATE SET
			mistake_count = user_exercise_mistakes.mistake_count + 1,
			consecutive_correct = 0,
			last_wrong_answer = EXCLUDED.last_wrong_answer,
			last_failed_at = NOW(),
			resolved_at = NULL
	`
	if _, err := r.db.Pool.Exec(ctx, query, userID, exerciseID, cleanWrong); err != nil {
		return fmt.Errorf("failed to record exercise mistake: %w", err)
	}
	return nil
}

// GetActiveMistakeBank fetches unresolved mistakes scoped to a language alongside pillar counts and today's usage.
func (r *PostgresRepository) GetActiveMistakeBank(
	ctx context.Context,
	userID string,
	languageID string,
	pillarFilter string,
	usageDate string,
	limit int,
) (*MistakeBankData, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	var langArg any = nil
	if languageID != "" {
		if err := apperror.ValidateEntityUUID(languageID); err != nil {
			return nil, err
		}
		langArg = languageID
	}
	limit = normalizeLimit(limit, 20, 50)

	metaQuery := `
		SELECT
			COALESCE(
				$2::uuid,
				(SELECT ule.language_id FROM user_language_enrollments ule WHERE ule.user_id = $1::uuid AND ule.is_active = true LIMIT 1),
				(SELECT ule.language_id FROM user_language_enrollments ule WHERE ule.user_id = $1::uuid ORDER BY ule.enrolled_at DESC LIMIT 1)
			)::text,
			COALESCE((SELECT used_count FROM user_mistake_daily_quota WHERE user_id = $1::uuid AND usage_date = $3::date LIMIT 1), 0)
	`
	var resolvedLangID *string
	var usedToday int
	if err := r.db.Pool.QueryRow(ctx, metaQuery, userID, langArg, usageDate).Scan(&resolvedLangID, &usedToday); err != nil {
		return nil, fmt.Errorf("failed to resolve active mistake bank context: %w", err)
	}
	if resolvedLangID == nil || *resolvedLangID == "" {
		return &MistakeBankData{
			PillarBreakdown: []MistakePillarCount{},
			UsedToday:       usedToday,
			Items:           []MistakeBankItem{},
		}, nil
	}

	breakdownQuery := `
		SELECT e.skill_pillar, COUNT(*)::int
		FROM user_exercise_mistakes m
		JOIN exercises e ON e.id = m.exercise_id
		JOIN lessons l ON l.id = e.lesson_id
		JOIN units u ON u.id = l.unit_id
		JOIN proficiency_levels pl ON pl.id = u.level_id
		WHERE m.user_id = $1::uuid
		  AND m.resolved_at IS NULL
		  AND pl.language_id = $2::uuid
		GROUP BY e.skill_pillar
		ORDER BY COUNT(*) DESC, e.skill_pillar ASC
	`
	bRows, err := r.db.Pool.Query(ctx, breakdownQuery, userID, *resolvedLangID)
	if err != nil {
		return nil, fmt.Errorf("failed to query mistake pillar breakdown: %w", err)
	}
	defer bRows.Close()

	breakdown := make([]MistakePillarCount, 0, 4)
	totalActive := 0
	for bRows.Next() {
		var pc MistakePillarCount
		if err := bRows.Scan(&pc.Pillar, &pc.Count); err != nil {
			return nil, fmt.Errorf("failed to scan mistake pillar breakdown: %w", err)
		}
		totalActive += pc.Count
		breakdown = append(breakdown, pc)
	}
	if err := bRows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error in mistake breakdown: %w", err)
	}

	itemsQuery := `
		SELECT
			` + prefixedExerciseSelectColumns + `,
			m.mistake_count,
			m.last_wrong_answer,
			m.last_failed_at,
			l.title AS lesson_title,
			u.title AS unit_title,
			pl.code AS level_code,
			e.skill_pillar
		FROM user_exercise_mistakes m
		JOIN exercises e ON e.id = m.exercise_id
		JOIN lessons l ON l.id = e.lesson_id
		JOIN units u ON u.id = l.unit_id
		JOIN proficiency_levels pl ON pl.id = u.level_id
		LEFT JOIN languages lang ON lang.id = pl.language_id
		WHERE m.user_id = $1::uuid
		  AND m.resolved_at IS NULL
		  AND pl.language_id = $2::uuid
		  AND ($3 = '' OR e.skill_pillar = $3)
		ORDER BY m.mistake_count DESC, m.last_failed_at DESC, e.id ASC
		LIMIT $4
	`
	iRows, err := r.db.Pool.Query(ctx, itemsQuery, userID, *resolvedLangID, pillarFilter, limit)
	if err != nil {
		return nil, fmt.Errorf("failed to query active mistake items: %w", err)
	}
	defer iRows.Close()

	items := make([]MistakeBankItem, 0, limit)
	for iRows.Next() {
		var buf exerciseScanBuf
		var item MistakeBankItem
		dests := append(buf.dests(),
			&item.MistakeCount,
			&item.LastWrongAnswer,
			&item.LastFailedAt,
			&item.LessonTitle,
			&item.UnitTitle,
			&item.LevelCode,
			&item.SkillPillar,
		)
		if err := iRows.Scan(dests...); err != nil {
			return nil, fmt.Errorf("failed to scan mistake bank item: %w", err)
		}
		item.Exercise = *buf.materialize()
		items = append(items, item)
	}
	if err := iRows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error in mistake items: %w", err)
	}

	return &MistakeBankData{
		LanguageID:      *resolvedLangID,
		TotalActive:     totalActive,
		PillarBreakdown: breakdown,
		UsedToday:       usedToday,
		Items:           items,
	}, nil
}

// GetMistakeExerciseForDrill loads an active unresolved mistake exercise for drill grading
// across both curriculum and readiness-exam units for any active language the learner is enrolled in.
func (r *PostgresRepository) GetMistakeExerciseForDrill(ctx context.Context, userID string, exerciseID string) (*Exercise, string, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, "", err
	}
	if err := apperror.ValidateEntityUUID(exerciseID); err != nil {
		return nil, "", err
	}
	query := `
		SELECT
			` + prefixedExerciseSelectColumns + `,
			pl.code AS level_code
		FROM user_exercise_mistakes m
		JOIN exercises e ON e.id = m.exercise_id
		JOIN lessons l ON l.id = e.lesson_id
		JOIN units u ON u.id = l.unit_id
		JOIN proficiency_levels pl ON pl.id = u.level_id
		JOIN languages lang ON lang.id = pl.language_id AND lang.is_active = true
		WHERE m.user_id = $1::uuid
		  AND m.exercise_id = $2::uuid
		  AND m.resolved_at IS NULL
		  AND EXISTS (
			SELECT 1
			FROM user_language_enrollments ule
			WHERE ule.user_id = $1::uuid
			  AND ule.language_id = pl.language_id
		  )
		LIMIT 1
	`
	var buf exerciseScanBuf
	var levelCode string
	dests := append(buf.dests(), &levelCode)
	if err := r.db.Pool.QueryRow(ctx, query, userID, exerciseID).Scan(dests...); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, "", ErrExerciseNotFound
		}
		return nil, "", fmt.Errorf("failed to load mistake drill exercise: %w", err)
	}
	return buf.materialize(), levelCode, nil
}

// SubmitMistakeDrillTx atomically enforces Free daily drill quota, logs telemetry, and resolves or updates the mistake row.
func (r *PostgresRepository) SubmitMistakeDrillTx(
	ctx context.Context,
	userID string,
	exerciseID string,
	submittedAnswer string,
	timeSpentSeconds int,
	isCorrect bool,
	usageDate string,
	dailyFreeLimit int,
	isPro bool,
) (int, bool, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return 0, false, err
	}
	if err := apperror.ValidateEntityUUID(exerciseID); err != nil {
		return 0, false, err
	}

	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return 0, false, fmt.Errorf("failed to begin mistake drill tx: %w", err)
	}
	defer progression.RollbackTx(ctx, tx, "exercise.SubmitMistakeDrillTx")

	usedToday := 0
	if !isPro {
		quotaQuery := `
			INSERT INTO public.user_mistake_daily_quota (user_id, usage_date, used_count)
			VALUES ($1::uuid, $2::date, 1)
			ON CONFLICT (user_id, usage_date)
			DO UPDATE SET used_count = user_mistake_daily_quota.used_count + 1
			WHERE user_mistake_daily_quota.used_count < $3
			RETURNING used_count
		`
		if err := tx.QueryRow(ctx, quotaQuery, userID, usageDate, dailyFreeLimit).Scan(&usedToday); err != nil {
			if errors.Is(err, pgx.ErrNoRows) {
				return dailyFreeLimit, false, ErrMistakeDrillDailyLimitReached
			}
			return 0, false, fmt.Errorf("failed to enforce mistake daily quota: %w", err)
		}
	} else {
		bumpQuery := `
			INSERT INTO public.user_mistake_daily_quota (user_id, usage_date, used_count)
			VALUES ($1::uuid, $2::date, 1)
			ON CONFLICT (user_id, usage_date)
			DO UPDATE SET used_count = user_mistake_daily_quota.used_count + 1
			RETURNING used_count
		`
		if err := tx.QueryRow(ctx, bumpQuery, userID, usageDate).Scan(&usedToday); err != nil {
			return 0, false, fmt.Errorf("failed to record pro mistake drill usage: %w", err)
		}
	}

	attemptPayload, _ := json.Marshal(map[string]any{
		"user_answer":      submittedAnswer,
		"is_mistake_drill": true,
	})
	attemptQuery := `
		INSERT INTO public.user_exercise_attempts (
			id, user_id, exercise_id, is_correct, selected_answer, time_spent_seconds, created_at
		) VALUES (gen_random_uuid(), $1::uuid, $2::uuid, $3, $4::jsonb, $5, NOW())
	`
	if _, err := tx.Exec(ctx, attemptQuery, userID, exerciseID, isCorrect, postgres.JSONText(attemptPayload), timeSpentSeconds); err != nil {
		return 0, false, fmt.Errorf("failed to insert mistake drill attempt: %w", err)
	}

	resolved := false
	if isCorrect {
		resolveQuery := `
			UPDATE public.user_exercise_mistakes
			SET consecutive_correct = consecutive_correct + 1,
			    resolved_at = NOW()
			WHERE user_id = $1::uuid AND exercise_id = $2::uuid
		`
		tag, err := tx.Exec(ctx, resolveQuery, userID, exerciseID)
		if err != nil {
			return 0, false, fmt.Errorf("failed to resolve exercise mistake: %w", err)
		}
		resolved = tag.RowsAffected() > 0
	} else {
		cleanWrong := truncateRunes(submittedAnswer, 400)
		failQuery := `
			INSERT INTO public.user_exercise_mistakes (
				user_id, exercise_id, mistake_count, consecutive_correct, last_wrong_answer, last_failed_at, resolved_at
			)
			VALUES ($1::uuid, $2::uuid, 1, 0, $3, NOW(), NULL)
			ON CONFLICT (user_id, exercise_id)
			DO UPDATE SET
				mistake_count = user_exercise_mistakes.mistake_count + 1,
				consecutive_correct = 0,
				last_wrong_answer = EXCLUDED.last_wrong_answer,
				last_failed_at = NOW(),
				resolved_at = NULL
		`
		if _, err := tx.Exec(ctx, failQuery, userID, exerciseID, cleanWrong); err != nil {
			return 0, false, fmt.Errorf("failed to update repeated exercise mistake: %w", err)
		}
	}

	if err := tx.Commit(ctx); err != nil {
		return 0, false, fmt.Errorf("failed to commit mistake drill tx: %w", err)
	}
	return usedToday, resolved, nil
}
