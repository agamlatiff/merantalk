package language

import (
	"context"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

// Specific Language & Enrollment Domain Errors
var (
	ErrLanguageNotFound         = apperror.NewNotFoundError("LANGUAGE_NOT_FOUND", "language track not found")
	ErrLanguageNotActive        = apperror.NewBadRequestError("LANGUAGE_NOT_ACTIVE", "selected language is coming soon and not yet active", nil)
	ErrProficiencyLevelNotFound = apperror.NewNotFoundError("LEVEL_NOT_FOUND", "proficiency level not found")
	ErrAlreadyEnrolled          = apperror.NewConflictError("ALREADY_ENROLLED", "user is already enrolled in this language track")
	ErrEnrollmentNotFound       = apperror.NewNotFoundError("ENROLLMENT_NOT_FOUND", "active language enrollment not found")
	ErrEnrollmentLevelChanged   = apperror.NewConflictError("LEVEL_ALREADY_CHANGED", "enrollment proficiency level was updated concurrently")
	ErrInvalidGoalPurpose       = apperror.NewBadRequestError("INVALID_GOAL_PURPOSE", "tujuan belajar tidak valid", nil)
	ErrInvalidTargetDate        = apperror.NewBadRequestError("INVALID_TARGET_DATE", "tanggal target harus berada di antara hari ini hingga 5 tahun ke depan", nil)
	ErrTargetLevelMismatch      = apperror.NewBadRequestError("TARGET_LEVEL_MISMATCH", "level target tidak tersedia pada bahasa yang dipilih", nil)
)

const (
	GoalPurposeCareerAbroad     = "career_abroad"
	GoalPurposeCertification    = "certification"
	GoalPurposeStudyScholarship = "study_scholarship"
	GoalPurposeDailyFluency     = "daily_fluency"
)

const (
	DefaultLanguageSwitchLimit   = 30
	DefaultLanguageSwitchMessage = "terlalu banyak permintaan penggantian bahasa, silakan tunggu sebentar"
)

// Language represents a world destination language track (languages table)
type Language struct {
	ID               string    `json:"id"`
	Code             string    `json:"code"`
	Name             string    `json:"name"`
	SupportedScripts []string  `json:"supported_scripts"`
	IsActive         bool      `json:"is_active"`
	CreatedAt        time.Time `json:"created_at"`
}

// ProficiencyLevel represents international standard certification tiers (proficiency_levels table)
type ProficiencyLevel struct {
	ID                  string    `json:"id"`
	LanguageID          string    `json:"language_id"`
	Code                string    `json:"code"`
	Name                string    `json:"name"`
	Tier                string    `json:"tier"` // beginner | intermediate | advanced
	OfficialExamName    string    `json:"official_exam_name"`
	PassingScorePercent int       `json:"passing_score_percent"`
	OrderIndex          int       `json:"order_index"`
	LessonCount         int       `json:"lesson_count"`
	HasContent          bool      `json:"has_content"`
	CreatedAt           time.Time `json:"created_at"`
}

// UserLanguageEnrollment tracks a learner's active destination languages (user_language_enrollments table)
type UserLanguageEnrollment struct {
	ID                    string            `json:"id"`
	UserID                string            `json:"user_id"`
	LanguageID            string            `json:"language_id"`
	CurrentLevelID        *string           `json:"current_level_id"`
	InitialPlacementType  string            `json:"initial_placement_type"` // zero_beginner | placement_test | manual_select
	PlacementScorePercent *int              `json:"placement_score_percent"`
	IsActive              bool              `json:"is_active"`
	EnrolledAt            time.Time         `json:"enrolled_at"`
	GoalPurpose           *string           `json:"goal_purpose,omitempty"`
	TargetLevelID         *string           `json:"target_level_id,omitempty"`
	TargetDate            *string           `json:"target_date,omitempty"`
	Language              *Language         `json:"language,omitempty"`
	CurrentLevel          *ProficiencyLevel `json:"current_level,omitempty"`
	TargetLevel           *ProficiencyLevel `json:"target_level,omitempty"`
}

// UpdateStudyGoalRequest validates goal configuration per enrolled language.
type UpdateStudyGoalRequest struct {
	LanguageID      string  `json:"language_id" binding:"required,uuid"`
	GoalPurpose     string  `json:"goal_purpose" binding:"required,max=40"`
	TargetLevelCode string  `json:"target_level_code" binding:"required,max=30"`
	TargetDate      *string `json:"target_date,omitempty" binding:"omitempty,max=10"`
}

// StudyGoalStats holds aggregated database figures used to compute goal readiness estimates.
type StudyGoalStats struct {
	LanguageID             string
	LanguageCode           string
	LanguageName           string
	GoalPurpose            string
	CurrentLevelCode       string
	HasGoal                bool
	TargetLevelCode        string
	TargetLevelName        string
	TargetOfficialExamName string
	TargetDate             *string
	DailyGoalMinutes       int
	TotalLessons           int
	CompletedLessons       int
	LessonsLast14Days      int
}

// StudyGoalProgressSummary returns the learner's target progress and readiness estimate.
type StudyGoalProgressSummary struct {
	HasGoal                  bool    `json:"has_goal"`
	LanguageID               string  `json:"language_id"`
	LanguageCode             string  `json:"language_code"`
	LanguageName             string  `json:"language_name"`
	GoalPurpose              string  `json:"goal_purpose,omitempty"`
	CurrentLevelCode         string  `json:"current_level_code"`
	TargetLevelCode          string  `json:"target_level_code,omitempty"`
	TargetLevelName          string  `json:"target_level_name,omitempty"`
	TargetOfficialExamName   string  `json:"target_official_exam_name,omitempty"`
	TargetDate               *string `json:"target_date,omitempty"`
	DaysUntilTargetDate      *int    `json:"days_until_target_date,omitempty"`
	DailyGoalMinutes         int     `json:"daily_goal_minutes"`
	TotalLessonsToTarget     int     `json:"total_lessons_to_target"`
	CompletedLessonsToTarget int     `json:"completed_lessons_to_target"`
	RemainingLessons         int     `json:"remaining_lessons"`
	ProgressPercent          int     `json:"progress_percent"`
	LessonsLast14Days        int     `json:"lessons_last_14_days"`
	EstimatedDaysToReady     *int    `json:"estimated_days_to_ready,omitempty"`
	RecommendedLessonsPerDay int     `json:"recommended_lessons_per_day"`
	OnTrack                  *bool   `json:"on_track,omitempty"`
}

// Repository specifies persistence operations for languages and enrollments
type Repository interface {
	GetAllLanguages(ctx context.Context, onlyActive bool) ([]Language, error)
	GetLanguageByID(ctx context.Context, id string) (*Language, error)
	GetLevelsByLanguageID(ctx context.Context, languageID string) ([]ProficiencyLevel, error)
	GetLevelByID(ctx context.Context, id string) (*ProficiencyLevel, error)
	GetEnrollmentsByUserID(ctx context.Context, userID string) ([]UserLanguageEnrollment, error)
	GetActiveEnrollment(ctx context.Context, userID string, languageID string) (*UserLanguageEnrollment, error)
	CreateEnrollment(ctx context.Context, enrollment *UserLanguageEnrollment) error
	UpdateEnrollmentLevel(ctx context.Context, enrollmentID string, levelID string) error
	UpdateEnrollmentLevelIfCurrent(ctx context.Context, enrollmentID string, expectedLevelID string, levelID string) error
	SetActiveLanguage(ctx context.Context, userID string, languageID string) error
	UpdateStudyGoal(ctx context.Context, userID string, languageID string, goalPurpose string, targetLevelCode string, targetDate *time.Time) error
	GetStudyGoalStats(ctx context.Context, userID string, languageID string) (*StudyGoalStats, error)
}

// Usecase specifies business operations for languages and enrollments
type Usecase interface {
	ListLanguages(ctx context.Context) ([]Language, error)
	GetLanguageDetails(ctx context.Context, languageID string) (*Language, []ProficiencyLevel, error)
	GetUserEnrollments(ctx context.Context, userID string) ([]UserLanguageEnrollment, error)
	EnrollLanguage(ctx context.Context, userID string, languageID string) (*UserLanguageEnrollment, error)
	SwitchActiveLanguage(ctx context.Context, userID string, languageID string) (*UserLanguageEnrollment, error)
	UpdateStudyGoal(ctx context.Context, userID string, req *UpdateStudyGoalRequest) (*StudyGoalProgressSummary, error)
	GetStudyGoalSummary(ctx context.Context, userID string, languageID string) (*StudyGoalProgressSummary, error)
}

