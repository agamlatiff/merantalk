package exercise

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5"
	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/internal/shared/apperror"
)

func normalizeExamMode(raw string) string {
	if raw == ExamModeMockRetake {
		return ExamModeMockRetake
	}
	return ExamModeCertification
}

func clampSubmittedDuration(now, startedAt time.Time, configuredSeconds int) int {
	elapsed := int(now.Sub(startedAt).Seconds())
	if elapsed < 0 {
		elapsed = 0
	}
	if configuredSeconds > 0 && elapsed > configuredSeconds {
		elapsed = configuredSeconds
	}
	return elapsed
}

// CreateOrReuseExamSession returns an existing unexpired active session or inserts a new timed window.
func (r *PostgresRepository) CreateOrReuseExamSession(
	ctx context.Context,
	userID string,
	levelID string,
	mode string,
	questionIDs []string,
	durationSeconds int,
	now time.Time,
) (*ReadinessExamSession, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	if err := apperror.ValidateEntityUUID(levelID); err != nil {
		return nil, err
	}
	normalizedMode := normalizeExamMode(mode)
	expiresAt := now.Add(time.Duration(durationSeconds) * time.Second)

	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to begin timed exam session tx: %w", err)
	}
	defer func() {
		_ = tx.Rollback(ctx)
	}()

	// Retire stale active windows before reading or inserting against the partial unique active index.
	if _, err := tx.Exec(
		ctx,
		`UPDATE public.readiness_exam_sessions
		 SET status = $4
		 WHERE user_id = $1::uuid AND level_id = $2::uuid AND mode = $3 AND status = $5 AND expires_at <= $6`,
		userID, levelID, normalizedMode, ExamSessionStatusExpired, ExamSessionStatusActive, now,
	); err != nil {
		return nil, fmt.Errorf("failed to retire expired exam sessions: %w", err)
	}

	var existing ReadinessExamSession
	err = tx.QueryRow(
		ctx,
		`SELECT id::text, user_id::text, level_id::text, mode, question_ids::text[], duration_seconds, started_at, expires_at, submitted_at, status
		 FROM public.readiness_exam_sessions
		 WHERE user_id = $1::uuid AND level_id = $2::uuid AND mode = $3 AND status = $4
		 LIMIT 1
		 FOR UPDATE`,
		userID, levelID, normalizedMode, ExamSessionStatusActive,
	).Scan(
		&existing.ID,
		&existing.UserID,
		&existing.LevelID,
		&existing.Mode,
		&existing.QuestionIDs,
		&existing.DurationSeconds,
		&existing.StartedAt,
		&existing.ExpiresAt,
		&existing.SubmittedAt,
		&existing.Status,
	)
	if err == nil {
		if err := tx.Commit(ctx); err != nil {
			return nil, fmt.Errorf("failed to commit reused exam session: %w", err)
		}
		return &existing, nil
	}
	if !errors.Is(err, pgx.ErrNoRows) {
		return nil, fmt.Errorf("failed to query existing exam session: %w", err)
	}

	var created ReadinessExamSession
	if err := tx.QueryRow(
		ctx,
		`INSERT INTO public.readiness_exam_sessions (
			user_id, level_id, mode, question_ids, duration_seconds, started_at, expires_at, status
		) VALUES ($1::uuid, $2::uuid, $3, $4::uuid[], $5, $6, $7, $8)
		RETURNING id::text, user_id::text, level_id::text, mode, question_ids::text[], duration_seconds, started_at, expires_at, submitted_at, status`,
		userID, levelID, normalizedMode, questionIDs, durationSeconds, now, expiresAt, ExamSessionStatusActive,
	).Scan(
		&created.ID,
		&created.UserID,
		&created.LevelID,
		&created.Mode,
		&created.QuestionIDs,
		&created.DurationSeconds,
		&created.StartedAt,
		&created.ExpiresAt,
		&created.SubmittedAt,
		&created.Status,
	); err != nil {
		return nil, fmt.Errorf("failed to insert timed exam session: %w", err)
	}

	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("failed to commit timed exam session creation: %w", err)
	}
	return &created, nil
}

// RecordTimedExamSubmissionTx atomically enforces ownership, server expiry, single-submit, and records the attempt.
func (r *PostgresRepository) RecordTimedExamSubmissionTx(
	ctx context.Context,
	sessionID string,
	userID string,
	levelID string,
	gracePeriod time.Duration,
	now time.Time,
	attempt *ReadinessExamAttempt,
	enrollmentID string,
	expectedLevelID string,
	nextLevelID string,
) (*ReadinessExamSession, bool, error) {
	if err := apperror.ValidateEntityUUID(sessionID); err != nil {
		return nil, false, err
	}
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, false, err
	}
	if err := apperror.ValidateEntityUUID(levelID); err != nil {
		return nil, false, err
	}

	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return nil, false, fmt.Errorf("failed to begin timed exam submission tx: %w", err)
	}
	defer func() {
		_ = tx.Rollback(ctx)
	}()

	var sess ReadinessExamSession
	err = tx.QueryRow(
		ctx,
		`SELECT id::text, user_id::text, level_id::text, mode, question_ids::text[], duration_seconds, started_at, expires_at, submitted_at, status
		 FROM public.readiness_exam_sessions
		 WHERE id = $1::uuid
		 FOR UPDATE`,
		sessionID,
	).Scan(
		&sess.ID,
		&sess.UserID,
		&sess.LevelID,
		&sess.Mode,
		&sess.QuestionIDs,
		&sess.DurationSeconds,
		&sess.StartedAt,
		&sess.ExpiresAt,
		&sess.SubmittedAt,
		&sess.Status,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, false, ErrExamSessionNotFound
		}
		return nil, false, fmt.Errorf("failed to load exam session for submit: %w", err)
	}

	if sess.UserID != userID {
		return nil, false, apperror.ErrForbidden
	}
	if sess.LevelID != levelID {
		return nil, false, apperror.ErrBadRequest
	}
	if sess.Status == ExamSessionStatusSubmitted {
		return nil, false, ErrExamSessionAlreadySubmitted
	}
	if sess.Status == ExamSessionStatusExpired || now.After(sess.ExpiresAt.Add(gracePeriod)) {
		if sess.Status != ExamSessionStatusExpired {
			_, _ = tx.Exec(
				ctx,
				`UPDATE public.readiness_exam_sessions SET status = $2 WHERE id = $1::uuid`,
				sess.ID, ExamSessionStatusExpired,
			)
			_ = tx.Commit(ctx)
		}
		return nil, false, ErrExamSessionExpired
	}

	if sess.Mode == ExamModeCertification {
		if _, err := tx.Exec(ctx, "SELECT pg_advisory_xact_lock(hashtextextended($1 || ':' || $2, 0))", userID, levelID); err != nil {
			return nil, false, fmt.Errorf("failed to lock certification exam submit: %w", err)
		}
		var alreadyPassed bool
		if err := tx.QueryRow(
			ctx,
			`SELECT EXISTS(SELECT 1 FROM readiness_exam_attempts WHERE user_id = $1::uuid AND level_id = $2::uuid AND is_passed = true)`,
			userID, levelID,
		).Scan(&alreadyPassed); err != nil {
			return nil, false, fmt.Errorf("failed to verify passed attempt in timed submit: %w", err)
		}
		if alreadyPassed {
			return nil, false, ErrExamAlreadyPassed
		}
	}

	submittedAt := now
	durationSeconds := clampSubmittedDuration(submittedAt, sess.StartedAt, sess.DurationSeconds)
	attempt.Mode = sess.Mode
	attempt.DurationSeconds = durationSeconds
	_, reportJSON, overall := prepareExamAttemptFields(attempt)

	if _, err := tx.Exec(
		ctx,
		`UPDATE public.readiness_exam_sessions
		 SET status = $2, submitted_at = $3
		 WHERE id = $1::uuid`,
		sess.ID, ExamSessionStatusSubmitted, submittedAt,
	); err != nil {
		return nil, false, fmt.Errorf("failed to finalize timed exam session: %w", err)
	}
	sess.Status = ExamSessionStatusSubmitted
	sess.SubmittedAt = &submittedAt

	if err := tx.QueryRow(
		ctx,
		`INSERT INTO public.readiness_exam_attempts (
			user_id, level_id, reading_score, listening_score, writing_score, speaking_score,
			overall_score, is_passed, analysis_report, attempted_at, session_id, mode, duration_seconds
		) VALUES ($1::uuid, $2::uuid, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11::uuid, $12, $13)
		RETURNING id::text`,
		attempt.UserID, attempt.LevelID,
		attempt.ReadingScore, attempt.ListeningScore, attempt.WritingScore, attempt.SpeakingScore,
		overall, attempt.IsPassed, postgres.JSONText(reportJSON), attempt.AttemptedAt,
		sess.ID, attempt.Mode, attempt.DurationSeconds,
	).Scan(&attempt.ID); err != nil {
		return nil, false, fmt.Errorf("failed to insert timed exam attempt: %w", err)
	}

	levelAdvanced := false
	if sess.Mode == ExamModeCertification && attempt.IsPassed && enrollmentID != "" && expectedLevelID != "" && nextLevelID != "" {
		tag, err := tx.Exec(
			ctx,
			`UPDATE user_language_enrollments SET current_level_id = $2 WHERE id = $1 AND current_level_id = $3`,
			enrollmentID, nextLevelID, expectedLevelID,
		)
		if err != nil {
			return nil, false, fmt.Errorf("failed to advance enrollment level: %w", err)
		}
		levelAdvanced = tag.RowsAffected() > 0
	}

	if err := tx.Commit(ctx); err != nil {
		return nil, false, fmt.Errorf("failed to commit timed exam submission: %w", err)
	}
	return &sess, levelAdvanced, nil
}

// GetExamAttemptHistory retrieves chronological submitted attempts for a user and proficiency level.
func (r *PostgresRepository) GetExamAttemptHistory(
	ctx context.Context,
	userID string,
	levelID string,
	limit int,
) ([]ExamHistoryItem, error) {
	if err := apperror.ValidateUserUUID(userID); err != nil {
		return nil, err
	}
	if err := apperror.ValidateEntityUUID(levelID); err != nil {
		return nil, err
	}
	limit = normalizeLimit(limit, 25, 50)

	rows, err := r.db.Pool.Query(
		ctx,
		`SELECT id::text, level_id::text, mode, duration_seconds, reading_score, listening_score, writing_score, speaking_score,
		        overall_score, is_passed, analysis_report, attempted_at
		 FROM public.readiness_exam_attempts
		 WHERE user_id = $1::uuid AND level_id = $2::uuid
		 ORDER BY attempted_at DESC, id DESC
		 LIMIT $3`,
		userID, levelID, limit,
	)
	if err != nil {
		return nil, fmt.Errorf("failed to query exam attempt history: %w", err)
	}
	defer rows.Close()

	items := make([]ExamHistoryItem, 0)
	for rows.Next() {
		var item ExamHistoryItem
		var reportRaw []byte
		if err := rows.Scan(
			&item.ID,
			&item.LevelID,
			&item.Mode,
			&item.DurationSeconds,
			&item.ReadingScore,
			&item.ListeningScore,
			&item.WritingScore,
			&item.SpeakingScore,
			&item.ScorePercent,
			&item.IsPassed,
			&reportRaw,
			&item.AttemptedAt,
		); err != nil {
			return nil, fmt.Errorf("failed to scan exam history row: %w", err)
		}
		if len(reportRaw) > 0 {
			var report map[string]any
			if unmarshalErr := json.Unmarshal(reportRaw, &report); unmarshalErr == nil {
				if total, ok := extractReportInt(report, "total_score"); ok {
					item.TotalScore = total
				}
				if maxScore, ok := extractReportInt(report, "max_score"); ok {
					item.MaxScore = maxScore
				}
			}
		}
		items = append(items, item)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("error iterating exam history rows: %w", err)
	}
	return items, nil
}
