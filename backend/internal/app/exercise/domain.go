package exercise

import (
	"context"
	"time"

	"merantalk/backend/internal/app/gamification"
	"merantalk/backend/internal/app/language"
	"merantalk/backend/internal/shared/apperror"
)

// Specific Exercise, SRS & Exam Domain Errors
var (
	ErrExerciseNotFound              = apperror.NewNotFoundError("EXERCISE_NOT_FOUND", "exercise not found")
	ErrExerciseLessonLocked          = apperror.NewForbiddenError("LESSON_LOCKED", "previous lesson nodes must be completed first", nil)
	ErrReviewNotFound                = apperror.NewNotFoundError("SRS_REVIEW_NOT_FOUND", "srs review item not found")
	ErrReviewNotDue                  = apperror.NewConflictError("SRS_REVIEW_NOT_DUE", "srs review item is not due yet")
	ErrExamAlreadyPassed             = apperror.NewConflictError("EXAM_ALREADY_PASSED", "readiness exam already passed for this level")
	ErrExamResultNotFound            = apperror.NewNotFoundError("EXAM_RESULT_NOT_FOUND", "no passed readiness exam result found for this level")
	ErrInvalidQualityRating          = apperror.NewBadRequestError("INVALID_QUALITY_RATING", "quality rating must be between 0 and 5", nil)
	ErrInvalidSkillPillar            = apperror.NewBadRequestError("INVALID_SKILL_PILLAR", "filter pilar keahlian tidak valid", nil)
	ErrMistakeDrillDailyLimitReached = apperror.NewForbiddenError("MISTAKE_DRILL_LIMIT_REACHED", "batas 3 latihan Klinik Kesalahan harian akun Gratis sudah tercapai hari ini", nil)
)

// FreeMistakeDrillDailyLimit caps daily Smart Mistake Bank drills for non-Pro learners.
const FreeMistakeDrillDailyLimit = 3

var strippedContentKeys = map[string]bool{
	"correct_answer":      true,
	"acceptable_answers":  true,
	"expected_transcript": true,
	"diagnostic_rubric":   true,
	"explanation":         true,
}

// SanitizeExercises returns a copy of exercises with answer keys, rubrics, and explanations stripped
// so clients cannot inspect solutions before submitting answers.
func SanitizeExercises(exercises []Exercise) []Exercise {
	sanitized := make([]Exercise, len(exercises))
	for i, ex := range exercises {
		rawCorrect := ex.CorrectAnswer
		ex.CorrectAnswer = ""
		ex.AcceptableAnswers = nil
		ex.DiagnosticRubric = nil
		ex.Explanation = nil
		if ex.Content != nil {
			cloned := make(map[string]any, len(ex.Content))
			for k, v := range ex.Content {
				if !strippedContentKeys[k] {
					cloned[k] = v
				}
			}
			if ex.ExerciseType == ExerciseTypeFillBlank {
				if trans, ok := cloned["translation"].(string); ok && isFillBlankTranslationSpoilerForLanguage(trans, rawCorrect, cloned, ex.LanguageCode) {
					delete(cloned, "translation")
				}
				if tpl, ok := cloned["sentence_template"].(string); ok {
					sanitizedTpl := sanitizeFillBlankSentenceTemplateForLanguage(tpl, rawCorrect, ex.LanguageCode)
					if sanitizedTpl == "" {
						delete(cloned, "sentence_template")
					} else if sanitizedTpl != tpl {
						cloned["sentence_template"] = sanitizedTpl
					}
				}
			}
			if ex.ExerciseType == ExerciseTypeSentenceBuilder {
				// A full-sentence phonetic/romaji rendering gives away token order pre-submit.
				delete(cloned, "romaji")
			}
			ex.Content = cloned
			prepareEnglishQuestion(&ex)
		}
		sanitized[i] = ex
	}
	return sanitized
}

// ExerciseType enumeration constants aligned with database CHECK constraint
const (
	ExerciseTypeSentenceBuilder  = "sentence_builder"
	ExerciseTypeFillBlank        = "fill_blank"
	ExerciseTypeListeningChoice  = "listening_choice"
	ExerciseTypeSpeakingRepeat   = "speaking_repeat"
	ExerciseTypeDialogueRoleplay = "dialogue_roleplay"
	ExerciseTypeWritingTrace     = "writing_trace"
	ExerciseTypeFreeTyping       = "free_typing"
)

// Exercise represents an interactive pedagogical question (exercises table)
type Exercise struct {
	ID                string         `json:"id"`
	LessonID          *string        `json:"lesson_id,omitempty"`
	GrammarPointID    *string        `json:"grammar_point_id,omitempty"`
	LanguageCode      string         `json:"language_code,omitempty"`
	SkillPillar       string         `json:"skill_pillar"`
	ExerciseType      string         `json:"exercise_type"`
	Prompt            string         `json:"prompt"`
	Content           map[string]any `json:"content,omitempty"`
	Options           []string       `json:"options,omitempty"` // Extracted from content.options for frontend
	CorrectAnswer     string         `json:"correct_answer,omitempty"`
	AcceptableAnswers []string       `json:"acceptable_answers,omitempty"`
	DiagnosticRubric  map[string]any `json:"diagnostic_rubric,omitempty"`
	Explanation       *string        `json:"explanation,omitempty"`
	Hint              *string        `json:"hint,omitempty"`
	MediaURL          *string        `json:"media_url,omitempty"`
	XPReward          int            `json:"xp_reward"`
	OrderIndex        int            `json:"order_index"`
	CreatedAt         time.Time      `json:"created_at"`
}

// UserExerciseAttempt logs single-attempt telemetry for learning analytics (user_exercise_attempts table)
type UserExerciseAttempt struct {
	ID               string         `json:"id"`
	UserID           string         `json:"user_id"`
	ExerciseID       string         `json:"exercise_id"`
	IsCorrect        bool           `json:"is_correct"`
	SelectedAnswer   map[string]any `json:"selected_answer,omitempty"`
	TimeSpentSeconds int            `json:"time_spent_seconds"`
	CreatedAt        time.Time      `json:"created_at"`
}

// UserSRSReview represents the adaptive review memory state for an exercise (user_srs_reviews table)
type UserSRSReview struct {
	ID              string     `json:"id"`
	UserID          string     `json:"user_id"`
	ExerciseID      string     `json:"exercise_id"`
	RepetitionCount int        `json:"repetition_count"`
	IntervalDays    int        `json:"interval_days"`
	EaseFactor      float64    `json:"ease_factor"`
	NextReviewAt    time.Time  `json:"next_review_at"`
	LastReviewedAt  *time.Time `json:"last_reviewed_at,omitempty"`
	Exercise        *Exercise  `json:"exercise,omitempty"`
}

// ReadinessExamAttempt records full mock certification exam submissions (readiness_exam_attempts table)
type ReadinessExamAttempt struct {
	ID             string                     `json:"id"`
	UserID         string                     `json:"user_id"`
	LevelID        string                     `json:"level_id"`
	ReadingScore   int                        `json:"reading_score"`
	ListeningScore int                        `json:"listening_score"`
	WritingScore   int                        `json:"writing_score"`
	SpeakingScore  int                        `json:"speaking_score"`
	OverallScore   int                        `json:"overall_score"`
	MaxScore       int                        `json:"max_score,omitempty"`
	ScorePercent   int                        `json:"score_percent"`
	IsPassed        bool                       `json:"is_passed"`
	AssessedPillars []string                   `json:"assessed_pillars,omitempty"`
	AnalysisReport  map[string]any             `json:"analysis_report,omitempty"`
	AttemptedAt     time.Time                  `json:"attempted_at"`
	Mode            string                     `json:"mode,omitempty"`
	DurationSeconds int                        `json:"duration_seconds,omitempty"`
	Level           *language.ProficiencyLevel `json:"level,omitempty"`
}

// SubmitExerciseAnswerRequest defines the payload when answering an in-lesson exercise
type SubmitExerciseAnswerRequest struct {
	ExerciseID       string `json:"exercise_id" binding:"required,uuid"`
	UserAnswer       string `json:"user_answer" binding:"required,max=2000"`
	TimeSpentSeconds int    `json:"time_spent_seconds" binding:"min=0"`
	SkipSRSSchedule  bool   `json:"skip_srs_schedule"`
}

// SubmitExerciseAnswerResponse returns validation, correction, and reward feedback
type SubmitExerciseAnswerResponse struct {
	Translation string `json:"translation,omitempty"`
	IsCorrect          bool       `json:"is_correct"`
	CorrectAnswer      string     `json:"correct_answer"`
	Explanation        *string    `json:"explanation,omitempty"`
	DiagnosticFeedback *string    `json:"diagnostic_feedback,omitempty"`
	XPEarned           int        `json:"xp_earned"`
	StreakBonus        int        `json:"streak_bonus"`
	NextReviewDue      *time.Time `json:"next_review_due,omitempty"`
}

// SubmitSRSReviewRequest defines the recall quality grade (0-5) after reviewing a card
type SubmitSRSReviewRequest struct {
	ExerciseID string `json:"exercise_id" binding:"required,uuid"`
	Quality    *int   `json:"quality" binding:"required,min=0,max=5"`
}

// SRSQueueResponse provides the batch of due adaptive reviews
type SRSQueueResponse struct {
	TotalDue int             `json:"total_due"`
	Items    []UserSRSReview `json:"items"`
}

// SubmitReadinessExamRequest encapsulates all answers for a full mock exam
type SubmitReadinessExamRequest struct {
	LevelID   string                        `json:"level_id" binding:"required,uuid"`
	SessionID string                        `json:"session_id,omitempty" binding:"omitempty,uuid"`
	Answers   []SubmitExerciseAnswerRequest `json:"answers" binding:"required,min=1,max=200,dive"`
}

// ExamCertificate provides official certification proof for passed readiness exams
type ExamCertificate struct {
	CertificateID string    `json:"certificate_id"`
	ExamName      string    `json:"exam_name"`
	LevelCode     string    `json:"level_code"`
	CandidateName string    `json:"candidate_name"`
	Score         int       `json:"score"`
	MaxScore      int       `json:"max_score"`
	Percentage    int       `json:"percentage"`
	IssuedAt      time.Time `json:"issued_at"`
}

// ReadinessExamResponse returns test evaluation, certification, and unlocked badges
type ReadinessExamResponse struct {
	Attempt           ReadinessExamAttempt           `json:"attempt"`
	Certificate       *ExamCertificate               `json:"certificate,omitempty"`
	AwardedBadges     []gamification.BadgeDefinition `json:"awarded_badges,omitempty"`
	QuestionReviews   []ExamQuestionReview           `json:"question_reviews,omitempty"`
	ReviewLockedCount int                            `json:"review_locked_count,omitempty"`
	IsPro             bool                           `json:"is_pro,omitempty"`
}

// VocabularyItem represents a daily contextual vocabulary/expression card derived from active curriculum exercises
type VocabularyItem struct {
	ID                 string   `json:"id"`
	DeckID             string   `json:"deck_id,omitempty"`
	DeckTitle          string   `json:"deck_title,omitempty"`
	LanguageCode       string   `json:"language_code,omitempty"`
	Term               string   `json:"term"`
	TargetText         string   `json:"target_text,omitempty"`
	Kana               string   `json:"kana,omitempty"`
	Romaji             string   `json:"romaji,omitempty"`
	Reading            string   `json:"reading"`
	Meaning            string   `json:"meaning"`
	Translation        string   `json:"translation,omitempty"`
	Category           string   `json:"category"`
	QuizChoices        []string `json:"quiz_choices,omitempty"`
	IsReviewedToday    bool     `json:"is_reviewed_today"`
	ExampleJA          string   `json:"example_ja"`
	ExampleTarget      string   `json:"example_target,omitempty"`
	ExampleID          string   `json:"example_id"`
	ExampleTranslation string   `json:"example_translation,omitempty"`
	DifficultyLevel    string   `json:"difficulty_level"`
}

// Repository specifies persistence operations for exercises and telemetry
type Repository interface {
	GetExercisesByLessonID(ctx context.Context, lessonID string) ([]Exercise, error)
	GetExerciseByID(ctx context.Context, id string) (*Exercise, error)
	GetPlacementExercises(ctx context.Context, languageID string, limit int) ([]Exercise, error)
	GetReadinessExamExercises(ctx context.Context, levelID string) ([]Exercise, error)
	GetDailyVocabularies(ctx context.Context, userID string, limit int) ([]VocabularyItem, error)
	CreateAttempt(ctx context.Context, attempt *UserExerciseAttempt) error
}

// SRSRepository specifies persistence operations for adaptive review scheduling
type SRSRepository interface {
	GetDueReviews(ctx context.Context, userID string, now time.Time, limit int) ([]UserSRSReview, error)
	GetReview(ctx context.Context, userID string, exerciseID string) (*UserSRSReview, error)
	UpsertReview(ctx context.Context, review *UserSRSReview) error
	GetDueCount(ctx context.Context, userID string, now time.Time) (int, error)
}

// TransactionalSRSReviewer atomically locks, reads, computes, and persists a scheduled review card update
type TransactionalSRSReviewer interface {
	ApplyReviewTx(ctx context.Context, userID, exerciseID string, compute func(prevReps, prevInterval int, prevEase float64) *UserSRSReview) (*UserSRSReview, error)
}

// TransactionalDueSRSReviewer atomically verifies card existence & due status before applying adaptive review updates.
type TransactionalDueSRSReviewer interface {
	ApplyDueReviewTx(ctx context.Context, userID, exerciseID string, now time.Time, compute func(prevReps, prevInterval int, prevEase float64) *UserSRSReview) (*UserSRSReview, error)
}

// TotalDueSRSReader fetches due SRS reviews alongside total due count in a single query.
type TotalDueSRSReader interface {
	GetDueReviewsWithTotal(ctx context.Context, userID string, now time.Time, limit int) ([]UserSRSReview, int, error)
}

// LevelCompletionChecker verifies whether all curriculum lessons in a proficiency level are completed.
type LevelCompletionChecker interface {
	IsLevelCurriculumCompleted(ctx context.Context, userID string, levelID string) (bool, error)
}

// ReadinessExamRepository specifies persistence operations for diagnostic mock exams
type ReadinessExamRepository interface {
	CreateExamAttempt(ctx context.Context, attempt *ReadinessExamAttempt) error
	GetLatestPassedAttempt(ctx context.Context, userID string, levelID string) (*ReadinessExamAttempt, error)
}

// TransactionalExamRecorder atomically checks duplicate passes, stores an exam attempt, and advances enrollment level
type TransactionalExamRecorder interface {
	RecordExamSubmissionTx(ctx context.Context, attempt *ReadinessExamAttempt, enrollmentID string, expectedLevelID string, nextLevelID string) (bool, error)
}

// LessonAccessChecker verifies whether a learner has unlocked a target curriculum lesson node
type LessonAccessChecker interface {
	IsLessonUnlocked(ctx context.Context, userID string, lessonID string) (bool, error)
}

// CurriculumCacheInvalidator invalidates cached curricula when level progression advances
type CurriculumCacheInvalidator interface {
	InvalidateCurriculum(ctx context.Context, userID string) error
}

// BadgeAwarder grants achievement badges idempotently on readiness exam mastery
type BadgeAwarder interface {
	AwardBadge(ctx context.Context, userID string, badgeKey string, newLevel int) (*gamification.UserBadge, error)
}

// SRSMasteryCounter counts mastered SRS cards (repetition_count >= 3) for badge evaluation
type SRSMasteryCounter interface {
	CountMasteredReviews(ctx context.Context, userID string) (int, error)
}

// Usecase specifies business operations for answering exercises and logging telemetry
type Usecase interface {
	GetExercisesByLesson(ctx context.Context, userID string, lessonID string) ([]Exercise, error)
	SubmitAnswer(ctx context.Context, userID string, req *SubmitExerciseAnswerRequest) (*SubmitExerciseAnswerResponse, error)
	GetDailyVocabularies(ctx context.Context, userID string, limit int) ([]VocabularyItem, error)
}

// SRSUsecase specifies adaptive scheduled review workflows
type SRSUsecase interface {
	GetDueReviews(ctx context.Context, userID string, limit int) (*SRSQueueResponse, error)
	ProcessReview(ctx context.Context, userID string, req *SubmitSRSReviewRequest) (*UserSRSReview, error)
}

// ReadinessExamUsecase specifies official diagnostic and readiness certification workflows
type ReadinessExamUsecase interface {
	GetExamQuestions(ctx context.Context, userID string, levelID string) ([]Exercise, error)
	GetExamResult(ctx context.Context, userID string, levelID string) (*ReadinessExamResponse, error)
	SubmitExam(ctx context.Context, userID string, req *SubmitReadinessExamRequest) (*ReadinessExamResponse, error)
}

// MistakePillarCount summarizes unresolved mistake counts per skill pillar.
type MistakePillarCount struct {
	Pillar string `json:"pillar"`
	Count  int    `json:"count"`
}

// MistakeBankItem represents an active unresolved exercise failure in the learner's clinic queue.
type MistakeBankItem struct {
	Exercise        Exercise  `json:"exercise"`
	MistakeCount    int       `json:"mistake_count"`
	LastWrongAnswer string    `json:"last_wrong_answer,omitempty"`
	LastFailedAt    time.Time `json:"last_failed_at"`
	LessonTitle     string    `json:"lesson_title"`
	UnitTitle       string    `json:"unit_title"`
	LevelCode       string    `json:"level_code"`
	SkillPillar     string    `json:"skill_pillar"`
}

// MistakeBankResponse encapsulates language-scoped active mistake analytics, daily Free quota, and drill queue.
type MistakeBankResponse struct {
	LanguageID      string               `json:"language_id"`
	TotalActive     int                  `json:"total_active"`
	PillarBreakdown []MistakePillarCount `json:"pillar_breakdown"`
	IsPro           bool                 `json:"is_pro"`
	DailyLimit      *int                 `json:"daily_limit,omitempty"`
	UsedToday       int                  `json:"used_today"`
	RemainingToday  *int                 `json:"remaining_today,omitempty"`
	Items           []MistakeBankItem    `json:"items"`
}

// SubmitMistakeDrillRequest defines an exercise practice submission inside Smart Mistake Bank.
type SubmitMistakeDrillRequest struct {
	ExerciseID       string `json:"exercise_id" binding:"required,uuid"`
	UserAnswer       string `json:"user_answer" binding:"required,max=2000"`
	TimeSpentSeconds int    `json:"time_spent_seconds" binding:"min=0"`
}

// SubmitMistakeDrillResponse returns evaluation, clinic resolution status, and updated Free quota state.
type SubmitMistakeDrillResponse struct {
	IsCorrect          bool    `json:"is_correct"`
	Resolved           bool    `json:"resolved"`
	CorrectAnswer      string  `json:"correct_answer"`
	Explanation        *string `json:"explanation,omitempty"`
	DiagnosticFeedback *string `json:"diagnostic_feedback,omitempty"`
	IsPro              bool    `json:"is_pro"`
	DailyLimit         *int    `json:"daily_limit,omitempty"`
	UsedToday          int     `json:"used_today"`
	RemainingToday     *int    `json:"remaining_today,omitempty"`
}

// MistakeBankData holds persisted unresolved mistakes alongside pillar summary and today's quota usage.
type MistakeBankData struct {
	LanguageID      string
	TotalActive     int
	PillarBreakdown []MistakePillarCount
	UsedToday       int
	Items           []MistakeBankItem
}

// MistakeBankRepository persists and resolves active curriculum exercise mistakes cleanly.
type MistakeBankRepository interface {
	RecordMistake(ctx context.Context, userID string, exerciseID string, wrongAnswer string) error
	GetActiveMistakeBank(ctx context.Context, userID string, languageID string, pillarFilter string, usageDate string, limit int) (*MistakeBankData, error)
	SubmitMistakeDrillTx(ctx context.Context, userID string, exerciseID string, wrongOrSubmittedAnswer string, timeSpentSeconds int, isCorrect bool, usageDate string, dailyFreeLimit int, isPro bool) (usedToday int, resolved bool, err error)
}

// MistakeBankUsecase orchestrates the Smart Mistake Bank ("Klinik Kesalahan") workflows.
type MistakeBankUsecase interface {
	GetMistakeBank(ctx context.Context, userID string, languageID string, pillarFilter string, limit int) (*MistakeBankResponse, error)
	SubmitMistakeDrill(ctx context.Context, userID string, req *SubmitMistakeDrillRequest) (*SubmitMistakeDrillResponse, error)
}

