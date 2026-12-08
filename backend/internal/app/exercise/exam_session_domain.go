package exercise

import (
	"context"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

const (
	ExamModeCertification      = "certification"
	ExamModeMockRetake         = "mock_retake"
	ExamSessionStatusActive    = "active"
	ExamSessionStatusSubmitted = "submitted"
	ExamSessionStatusExpired   = "expired"
	ExamSubmitGracePeriod      = 15 * time.Second
	FreeExamReviewPreviewLimit = 2
	MinExamDurationSeconds     = 300
	MaxExamDurationSeconds     = 3600
	SecondsPerExamQuestion     = 60
)

var (
	ErrExamSessionNotFound         = apperror.NewNotFoundError("EXAM_SESSION_NOT_FOUND", "timed exam session was not found")
	ErrExamSessionExpired          = apperror.NewForbiddenError("EXAM_SESSION_EXPIRED", "timed exam session has expired", nil)
	ErrExamSessionAlreadySubmitted = apperror.NewConflictError("EXAM_SESSION_ALREADY_SUBMITTED", "this timed exam session has already been submitted")
	ErrProRequiredForMockRetake    = apperror.NewForbiddenError("PRO_REQUIRED_FOR_MOCK_RETAKE", "upgrade to Merantalk Pro for unlimited timed exam retakes", map[string]any{"required_tier": "pro"})
)

// ReadinessExamSession tracks a server-authoritative timed exam window in readiness_exam_sessions.
type ReadinessExamSession struct {
	ID              string     `json:"id"`
	UserID          string     `json:"user_id"`
	LevelID         string     `json:"level_id"`
	Mode            string     `json:"mode"`
	QuestionIDs     []string   `json:"question_ids"`
	DurationSeconds int        `json:"duration_seconds"`
	StartedAt       time.Time  `json:"started_at"`
	ExpiresAt       time.Time  `json:"expires_at"`
	SubmittedAt     *time.Time `json:"submitted_at,omitempty"`
	Status          string     `json:"status"`
}

// StartTimedExamRequest initiates or resumes a timed readiness exam session.
type StartTimedExamRequest struct {
	LevelID string `json:"level_id" binding:"required,uuid"`
	Mode    string `json:"mode,omitempty" binding:"omitempty,oneof=certification mock_retake"`
}

// StartTimedExamResponse delivers server clock bounds alongside sanitized questions.
type StartTimedExamResponse struct {
	Session   ReadinessExamSession `json:"session"`
	ServerNow time.Time            `json:"server_now"`
	Questions []Exercise           `json:"questions"`
	IsPro     bool                 `json:"is_pro"`
}

// ExamQuestionReview exposes post-submission answer diagnostics per question.
type ExamQuestionReview struct {
	ExerciseID    string `json:"exercise_id"`
	SkillPillar   string `json:"skill_pillar"`
	Prompt        string `json:"prompt"`
	UserAnswer    string `json:"user_answer"`
	CorrectAnswer string `json:"correct_answer"`
	IsCorrect     bool   `json:"is_correct"`
	Explanation   string `json:"explanation,omitempty"`
}

// ExamHistoryItem summarizes a single submitted certification or simulation retake attempt.
type ExamHistoryItem struct {
	ID              string    `json:"id"`
	LevelID         string    `json:"level_id"`
	Mode            string    `json:"mode"`
	DurationSeconds int       `json:"duration_seconds"`
	ReadingScore    int       `json:"reading_score"`
	ListeningScore  int       `json:"listening_score"`
	WritingScore    int       `json:"writing_score"`
	SpeakingScore   int       `json:"speaking_score"`
	ScorePercent    int       `json:"score_percent"`
	TotalScore      int       `json:"total_score,omitempty"`
	MaxScore        int       `json:"max_score,omitempty"`
	IsPassed        bool      `json:"is_passed"`
	AttemptedAt     time.Time `json:"attempted_at"`
}

// ExamHistoryResponse aggregates chronological attempts and Pro retake eligibility for a proficiency level.
type ExamHistoryResponse struct {
	LevelID       string            `json:"level_id"`
	LevelCode     string            `json:"level_code,omitempty"`
	OfficialExam  string            `json:"official_exam_name,omitempty"`
	PassingScore  int               `json:"passing_score_percent"`
	BestScore     int               `json:"best_score_percent"`
	TotalAttempts int               `json:"total_attempts"`
	IsPro         bool              `json:"is_pro"`
	HasPassed     bool              `json:"has_passed"`
	Attempts      []ExamHistoryItem `json:"attempts"`
}

// TimedExamSessionRepository manages timed readiness exam sessions and attempt history queries.
type TimedExamSessionRepository interface {
	CreateOrReuseExamSession(
		ctx context.Context,
		userID string,
		levelID string,
		mode string,
		questionIDs []string,
		durationSeconds int,
		now time.Time,
	) (*ReadinessExamSession, error)
	RecordTimedExamSubmissionTx(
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
	) (*ReadinessExamSession, bool, error)
	GetExamAttemptHistory(ctx context.Context, userID string, levelID string, limit int) ([]ExamHistoryItem, error)
}

// TimedExamUsecase exposes server-timed simulation workflows and attempt score history.
type TimedExamUsecase interface {
	StartTimedExam(ctx context.Context, userID string, req *StartTimedExamRequest) (*StartTimedExamResponse, error)
	GetExamHistory(ctx context.Context, userID string, levelID string) (*ExamHistoryResponse, error)
}
