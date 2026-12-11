package language

import (
	"context"
	"errors"
	"fmt"
	"time"

	"merantalk/backend/infrastructure/postgres"
	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/progression"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
)

func validateUserUUID(userID string) error {
	return apperror.ValidateUserUUID(userID)
}

func validateEntityUUID(id string) error {
	return apperror.ValidateEntityUUID(id)
}

func scanLanguageRow(scanner interface{ Scan(dest ...any) error }) (Language, error) {
	var l Language
	err := scanner.Scan(&l.ID, &l.Code, &l.Name, &l.SupportedScripts, &l.IsActive, &l.CreatedAt)
	return l, err
}

type nullableLevelScan struct {
	id, langID, code, name, tier, exam *string
	passing, order                     *int
	createdAt                          *time.Time
}

func (n *nullableLevelScan) dests() []any {
	return []any{&n.id, &n.langID, &n.code, &n.name, &n.tier, &n.exam, &n.passing, &n.order, &n.createdAt}
}

func (n *nullableLevelScan) toModel() *ProficiencyLevel {
	if n.id == nil {
		return nil
	}
	pl := ProficiencyLevel{ID: *n.id}
	if n.langID != nil {
		pl.LanguageID = *n.langID
	}
	if n.code != nil {
		pl.Code = *n.code
	}
	if n.name != nil {
		pl.Name = *n.name
	}
	if n.tier != nil {
		pl.Tier = *n.tier
	}
	if n.exam != nil {
		pl.OfficialExamName = *n.exam
	}
	if n.passing != nil {
		pl.PassingScorePercent = *n.passing
	}
	if n.order != nil {
		pl.OrderIndex = *n.order
	}
	if n.createdAt != nil {
		pl.CreatedAt = *n.createdAt
	}
	return &pl
}

const enrollmentBaseSelect = `
	SELECT 
		e.id, e.user_id, e.language_id, e.current_level_id, e.initial_placement_type, 
		e.placement_score_percent, e.is_active, e.enrolled_at,
		e.goal_purpose, e.target_level_id, to_char(e.target_date, 'YYYY-MM-DD'),
		l.id, l.code, l.name, l.supported_scripts, l.is_active, l.created_at,
		pl.id, pl.language_id, pl.code, pl.name, pl.tier, pl.official_exam_name, pl.passing_score_percent, pl.order_index, pl.created_at,
		tpl.id, tpl.language_id, tpl.code, tpl.name, tpl.tier, tpl.official_exam_name, tpl.passing_score_percent, tpl.order_index, tpl.created_at
	FROM user_language_enrollments e
	JOIN languages l ON e.language_id = l.id
	LEFT JOIN proficiency_levels pl ON e.current_level_id = pl.id
	LEFT JOIN proficiency_levels tpl ON e.target_level_id = tpl.id
`

func scanEnrollmentRow(scanner interface{ Scan(dest ...any) error }) (UserLanguageEnrollment, error) {
	var e UserLanguageEnrollment
	var l Language
	var curLvl, tgtLvl nullableLevelScan

	dests := []any{
		&e.ID, &e.UserID, &e.LanguageID, &e.CurrentLevelID, &e.InitialPlacementType,
		&e.PlacementScorePercent, &e.IsActive, &e.EnrolledAt,
		&e.GoalPurpose, &e.TargetLevelID, &e.TargetDate,
		&l.ID, &l.Code, &l.Name, &l.SupportedScripts, &l.IsActive, &l.CreatedAt,
	}
	dests = append(dests, curLvl.dests()...)
	dests = append(dests, tgtLvl.dests()...)

	if err := scanner.Scan(dests...); err != nil {
		return e, err
	}

	e.Language = &l
	e.CurrentLevel = curLvl.toModel()
	e.TargetLevel = tgtLvl.toModel()
	return e, nil
}

// PostgresRepository implements language.Repository using PostgreSQL
type PostgresRepository struct {
	db *postgres.PostgresDB
}

// NewRepository creates a new PostgreSQL language repository instance
func NewRepository(db *postgres.PostgresDB) Repository {
	return &PostgresRepository{db: db}
}

// GetAllLanguages retrieves all language tracks with SARGable queries
func (r *PostgresRepository) GetAllLanguages(ctx context.Context, onlyActive bool) ([]Language, error) {
	var query string
	if onlyActive {
		query = `
			SELECT id, code, name, supported_scripts, is_active, created_at
			FROM languages
			WHERE is_active = true
			ORDER BY name ASC
		`
	} else {
		query = `
			SELECT id, code, name, supported_scripts, is_active, created_at
			FROM languages
			ORDER BY name ASC
		`
	}

	rows, err := r.db.Pool.Query(ctx, query)
	if err != nil {
		return nil, fmt.Errorf("failed to query languages: %w", err)
	}
	defer rows.Close()

	languages := make([]Language, 0)
	for rows.Next() {
		l, err := scanLanguageRow(rows)
		if err != nil {
			return nil, fmt.Errorf("failed to scan language: %w", err)
		}
		languages = append(languages, l)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error in languages: %w", err)
	}
	return languages, nil
}

// GetLanguageByID retrieves a single language track by its UUID
func (r *PostgresRepository) GetLanguageByID(ctx context.Context, id string) (*Language, error) {
	if err := validateEntityUUID(id); err != nil {
		return nil, err
	}
	query := `
		SELECT id, code, name, supported_scripts, is_active, created_at
		FROM languages
		WHERE id = $1
	`
	l, err := scanLanguageRow(r.db.Pool.QueryRow(ctx, query, id))
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrLanguageNotFound
		}
		return nil, fmt.Errorf("failed to query language by id: %w", err)
	}
	return &l, nil
}

// GetLevelsByLanguageID retrieves all proficiency certification tiers ordered by pedagogical progression
func (r *PostgresRepository) GetLevelsByLanguageID(ctx context.Context, languageID string) ([]ProficiencyLevel, error) {
	if err := validateEntityUUID(languageID); err != nil {
		return nil, err
	}
	query := `
		SELECT
			pl.id, pl.language_id, pl.code, pl.name, pl.tier, pl.official_exam_name,
			pl.passing_score_percent, pl.order_index, pl.created_at,
			COALESCE(lc.lesson_count, 0)::int AS lesson_count
		FROM proficiency_levels pl
		LEFT JOIN (
			SELECT u.level_id, COUNT(l.id)::int AS lesson_count
			FROM units u
			JOIN lessons l ON l.unit_id = u.id
			WHERE u.unit_type = 'curriculum'
			GROUP BY u.level_id
		) lc ON lc.level_id = pl.id
		WHERE pl.language_id = $1
		ORDER BY pl.order_index ASC, pl.id ASC
	`
	rows, err := r.db.Pool.Query(ctx, query, languageID)
	if err != nil {
		return nil, fmt.Errorf("failed to query proficiency levels: %w", err)
	}
	defer rows.Close()

	levels := make([]ProficiencyLevel, 0)
	for rows.Next() {
		var pl ProficiencyLevel
		if err := rows.Scan(
			&pl.ID, &pl.LanguageID, &pl.Code, &pl.Name, &pl.Tier,
			&pl.OfficialExamName, &pl.PassingScorePercent, &pl.OrderIndex, &pl.CreatedAt,
			&pl.LessonCount,
		); err != nil {
			return nil, fmt.Errorf("failed to scan proficiency level: %w", err)
		}
		pl.HasContent = pl.LessonCount > 0
		levels = append(levels, pl)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error in proficiency levels: %w", err)
	}
	return levels, nil
}

// GetLevelByID retrieves a single proficiency level by UUID
func (r *PostgresRepository) GetLevelByID(ctx context.Context, id string) (*ProficiencyLevel, error) {
	if err := validateEntityUUID(id); err != nil {
		return nil, err
	}
	query := `
		SELECT
			pl.id, pl.language_id, pl.code, pl.name, pl.tier, pl.official_exam_name,
			pl.passing_score_percent, pl.order_index, pl.created_at,
			COALESCE((
				SELECT COUNT(l.id)::int
				FROM units u
				JOIN lessons l ON l.unit_id = u.id
				WHERE u.level_id = pl.id AND u.unit_type = 'curriculum'
			), 0)::int AS lesson_count
		FROM proficiency_levels pl
		WHERE pl.id = $1
	`
	var pl ProficiencyLevel
	err := r.db.Pool.QueryRow(ctx, query, id).Scan(
		&pl.ID, &pl.LanguageID, &pl.Code, &pl.Name, &pl.Tier,
		&pl.OfficialExamName, &pl.PassingScorePercent, &pl.OrderIndex, &pl.CreatedAt,
		&pl.LessonCount,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrProficiencyLevelNotFound
		}
		return nil, fmt.Errorf("failed to query proficiency level by id: %w", err)
	}
	pl.HasContent = pl.LessonCount > 0
	return &pl, nil
}

// GetEnrollmentsByUserID retrieves all language enrollments for a user with joined language & level details
func (r *PostgresRepository) GetEnrollmentsByUserID(ctx context.Context, userID string) ([]UserLanguageEnrollment, error) {
	if err := validateUserUUID(userID); err != nil {
		return nil, err
	}
	query := enrollmentBaseSelect + `
		WHERE e.user_id = $1
		ORDER BY e.is_active DESC, e.enrolled_at DESC, e.id ASC
	`
	rows, err := r.db.Pool.Query(ctx, query, userID)
	if err != nil {
		return nil, fmt.Errorf("failed to query enrollments by user: %w", err)
	}
	defer rows.Close()

	enrollments := make([]UserLanguageEnrollment, 0)
	for rows.Next() {
		e, err := scanEnrollmentRow(rows)
		if err != nil {
			return nil, fmt.Errorf("failed to scan enrollment row: %w", err)
		}
		enrollments = append(enrollments, e)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error in enrollments: %w", err)
	}
	return enrollments, nil
}

// GetActiveEnrollment retrieves the currently active destination language track for a user
func (r *PostgresRepository) GetActiveEnrollment(ctx context.Context, userID string, languageID string) (*UserLanguageEnrollment, error) {
	if err := validateUserUUID(userID); err != nil {
		return nil, err
	}
	if languageID != "" {
		if err := validateEntityUUID(languageID); err != nil {
			return nil, err
		}
	}

	var query string
	var row pgx.Row

	if languageID != "" {
		query = enrollmentBaseSelect + `
			WHERE e.user_id = $1 AND e.language_id = $2::uuid AND e.is_active = true
			LIMIT 1
		`
		row = r.db.Pool.QueryRow(ctx, query, userID, languageID)
	} else {
		query = enrollmentBaseSelect + `
			WHERE e.user_id = $1 AND e.is_active = true
			LIMIT 1
		`
		row = r.db.Pool.QueryRow(ctx, query, userID)
	}

	e, err := scanEnrollmentRow(row)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrEnrollmentNotFound
		}
		return nil, fmt.Errorf("failed to query active enrollment: %w", err)
	}
	return &e, nil
}

// CreateEnrollment registers a user into a language track and sets it active
func (r *PostgresRepository) CreateEnrollment(ctx context.Context, enrollment *UserLanguageEnrollment) error {
	if err := validateUserUUID(enrollment.UserID); err != nil {
		return err
	}
	if err := validateEntityUUID(enrollment.LanguageID); err != nil {
		return err
	}
	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return fmt.Errorf("failed to begin enrollment tx: %w", err)
	}
	defer progression.RollbackTx(ctx, tx, "language.CreateEnrollment")

	if _, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtextextended('lang_enroll:' || $1, 0))`, enrollment.UserID); err != nil {
		return fmt.Errorf("failed to lock user enrollments: %w", err)
	}

	if enrollment.IsActive {
		deactivateQuery := `UPDATE user_language_enrollments SET is_active = false WHERE user_id = $1::uuid`
		if _, err := tx.Exec(ctx, deactivateQuery, enrollment.UserID); err != nil {
			return fmt.Errorf("failed to deactivate previous enrollments: %w", err)
		}
	}

	insertQuery := `
		INSERT INTO user_language_enrollments (
			user_id, language_id, current_level_id, initial_placement_type, placement_score_percent, is_active, enrolled_at
		) VALUES ($1::uuid, $2::uuid, $3, $4, $5, $6, NOW())
		RETURNING id, enrolled_at
	`
	err = tx.QueryRow(
		ctx, insertQuery,
		enrollment.UserID, enrollment.LanguageID, enrollment.CurrentLevelID,
		enrollment.InitialPlacementType, enrollment.PlacementScorePercent, enrollment.IsActive,
	).Scan(&enrollment.ID, &enrollment.EnrolledAt)
	if err != nil {
		var pgErr *pgconn.PgError
		if errors.As(err, &pgErr) && pgErr.Code == "23505" {
			return ErrAlreadyEnrolled
		}
		return fmt.Errorf("failed to insert language enrollment: %w", err)
	}

	return tx.Commit(ctx)
}

// UpdateEnrollmentLevel updates the learner's current proficiency level in an enrolled track
func (r *PostgresRepository) UpdateEnrollmentLevel(ctx context.Context, enrollmentID string, levelID string) error {
	if err := validateEntityUUID(enrollmentID); err != nil {
		return err
	}
	if err := validateEntityUUID(levelID); err != nil {
		return err
	}
	query := `
		UPDATE user_language_enrollments
		SET current_level_id = $2
		WHERE id = $1
	`
	tag, err := r.db.Pool.Exec(ctx, query, enrollmentID, levelID)
	if err != nil {
		return fmt.Errorf("failed to update enrollment level: %w", err)
	}
	if tag.RowsAffected() == 0 {
		return ErrEnrollmentNotFound
	}
	return nil
}

// UpdateEnrollmentLevelIfCurrent updates the learner's proficiency level only if it still matches expectedLevelID
func (r *PostgresRepository) UpdateEnrollmentLevelIfCurrent(ctx context.Context, enrollmentID string, expectedLevelID string, levelID string) error {
	if err := validateEntityUUID(enrollmentID); err != nil {
		return err
	}
	if err := validateEntityUUID(expectedLevelID); err != nil {
		return err
	}
	if err := validateEntityUUID(levelID); err != nil {
		return err
	}
	query := `
		UPDATE user_language_enrollments
		SET current_level_id = $2
		WHERE id = $1 AND current_level_id = $3
	`
	tag, err := r.db.Pool.Exec(ctx, query, enrollmentID, levelID, expectedLevelID)
	if err != nil {
		return fmt.Errorf("failed to conditionally update enrollment level: %w", err)
	}
	if tag.RowsAffected() == 0 {
		return ErrEnrollmentLevelChanged
	}
	return nil
}

// SetActiveLanguage switches the user's active learning track atomically
func (r *PostgresRepository) SetActiveLanguage(ctx context.Context, userID string, languageID string) error {
	if err := validateUserUUID(userID); err != nil {
		return err
	}
	if err := validateEntityUUID(languageID); err != nil {
		return err
	}
	tx, err := r.db.Pool.Begin(ctx)
	if err != nil {
		return fmt.Errorf("failed to begin switch language tx: %w", err)
	}
	defer progression.RollbackTx(ctx, tx, "language.SetActiveLanguage")

	if _, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtextextended('lang_enroll:' || $1, 0))`, userID); err != nil {
		return fmt.Errorf("failed to lock user enrollments: %w", err)
	}

	if _, err := tx.Exec(ctx, `UPDATE user_language_enrollments SET is_active = false WHERE user_id = $1::uuid`, userID); err != nil {
		return fmt.Errorf("failed to deactivate tracks: %w", err)
	}

	tag, err := tx.Exec(ctx, `
		UPDATE user_language_enrollments 
		SET is_active = true 
		WHERE user_id = $1::uuid AND language_id = $2::uuid
	`, userID, languageID)
	if err != nil {
		return fmt.Errorf("failed to activate target language track: %w", err)
	}
	if tag.RowsAffected() == 0 {
		return ErrEnrollmentNotFound
	}

	return tx.Commit(ctx)
}

// UpdateStudyGoal atomically validates target level membership and updates goal metadata on user_language_enrollments.
func (r *PostgresRepository) UpdateStudyGoal(
	ctx context.Context,
	userID string,
	languageID string,
	goalPurpose string,
	targetLevelCode string,
	targetDate *time.Time,
) error {
	if err := validateUserUUID(userID); err != nil {
		return err
	}
	if err := validateEntityUUID(languageID); err != nil {
		return err
	}

	var targetLevelID string
	levelQuery := `
		SELECT id
		FROM proficiency_levels
		WHERE language_id = $1::uuid AND UPPER(code) = UPPER($2)
		LIMIT 1
	`
	if err := r.db.Pool.QueryRow(ctx, levelQuery, languageID, targetLevelCode).Scan(&targetLevelID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return ErrTargetLevelMismatch
		}
		return fmt.Errorf("failed to resolve target proficiency level: %w", err)
	}

	var targetDateArg any = nil
	if targetDate != nil {
		targetDateArg = targetDate.Format("2006-01-02")
	}

	updateQuery := `
		UPDATE user_language_enrollments
		SET goal_purpose = $3,
		    target_level_id = $4::uuid,
		    target_date = $5::date
		WHERE user_id = $1::uuid AND language_id = $2::uuid
	`
	tag, err := r.db.Pool.Exec(ctx, updateQuery, userID, languageID, goalPurpose, targetLevelID, targetDateArg)
	if err != nil {
		return fmt.Errorf("failed to update enrollment study goal: %w", err)
	}
	if tag.RowsAffected() == 0 {
		return ErrEnrollmentNotFound
	}
	return nil
}

// GetStudyGoalStats computes target curriculum scope, completed lessons, and recent 14-day pace in one CTE query.
func (r *PostgresRepository) GetStudyGoalStats(ctx context.Context, userID string, languageID string) (*StudyGoalStats, error) {
	if err := validateUserUUID(userID); err != nil {
		return nil, err
	}
	var langArg any = nil
	if languageID != "" {
		if err := validateEntityUUID(languageID); err != nil {
			return nil, err
		}
		langArg = languageID
	}

	query := `
		WITH selected_enrollment AS (
			SELECT
				e.language_id,
				l.code AS language_code,
				l.name AS language_name,
				COALESCE(e.goal_purpose, '') AS goal_purpose,
				to_char(e.target_date, 'YYYY-MM-DD') AS target_date,
				COALESCE(cur_pl.code, '') AS current_level_code,
				tgt_pl.id AS target_level_id,
				COALESCE(tgt_pl.code, '') AS target_level_code,
				COALESCE(tgt_pl.name, '') AS target_level_name,
				COALESCE(tgt_pl.official_exam_name, '') AS target_official_exam_name,
				COALESCE(tgt_pl.order_index, 0) AS target_order_index,
				COALESCE((SELECT daily_goal_minutes FROM user_profiles WHERE user_id = $1::uuid LIMIT 1), 15) AS daily_goal_minutes
			FROM user_language_enrollments e
			JOIN languages l ON l.id = e.language_id
			LEFT JOIN proficiency_levels cur_pl ON cur_pl.id = e.current_level_id
			LEFT JOIN proficiency_levels tgt_pl ON tgt_pl.id = e.target_level_id
			WHERE e.user_id = $1::uuid
			  AND (
			      ($2::uuid IS NOT NULL AND e.language_id = $2::uuid)
			      OR ($2::uuid IS NULL AND e.is_active = true)
			  )
			ORDER BY e.is_active DESC, e.enrolled_at DESC
			LIMIT 1
		),
		lesson_scope AS (
			SELECT
				l.id,
				COALESCE(ulp.is_completed, false) AS is_completed,
				COALESCE(ulp.is_skipped, false) AS is_skipped,
				ulp.completed_at
			FROM selected_enrollment se
			JOIN proficiency_levels pl ON pl.language_id = se.language_id AND pl.order_index <= se.target_order_index
			JOIN units u ON u.level_id = pl.id AND u.unit_type = 'curriculum'
			JOIN lessons l ON l.unit_id = u.id
			LEFT JOIN user_lesson_progress ulp ON ulp.lesson_id = l.id AND ulp.user_id = $1::uuid
			WHERE se.target_level_id IS NOT NULL
		)
		SELECT
			se.language_id,
			se.language_code,
			se.language_name,
			se.goal_purpose,
			se.current_level_code,
			(se.target_level_id IS NOT NULL) AS has_goal,
			se.target_level_code,
			se.target_level_name,
			se.target_official_exam_name,
			se.target_date,
			se.daily_goal_minutes,
			(SELECT COUNT(*)::int FROM lesson_scope) AS total_lessons,
			(SELECT COUNT(*)::int FROM lesson_scope WHERE is_completed = true) AS completed_lessons,
			(SELECT COUNT(*)::int FROM lesson_scope WHERE is_completed = true AND is_skipped = false AND completed_at >= NOW() - INTERVAL '14 days') AS recent_14d
		FROM selected_enrollment se
	`

	var stats StudyGoalStats
	err := r.db.Pool.QueryRow(ctx, query, userID, langArg).Scan(
		&stats.LanguageID,
		&stats.LanguageCode,
		&stats.LanguageName,
		&stats.GoalPurpose,
		&stats.CurrentLevelCode,
		&stats.HasGoal,
		&stats.TargetLevelCode,
		&stats.TargetLevelName,
		&stats.TargetOfficialExamName,
		&stats.TargetDate,
		&stats.DailyGoalMinutes,
		&stats.TotalLessons,
		&stats.CompletedLessons,
		&stats.LessonsLast14Days,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrEnrollmentNotFound
		}
		return nil, fmt.Errorf("failed to query study goal stats: %w", err)
	}
	return &stats, nil
}

