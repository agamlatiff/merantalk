package curriculum

import (
	"fmt"
	"time"

	"merantalk/backend/internal/shared/apperror"
	"merantalk/backend/internal/shared/progression"
)

// Helper encapsulates business logic for curriculum unlocks and lesson completion evaluation
type Helper struct{}

// NewHelper creates a new curriculum Helper instance
func NewHelper() *Helper {
	return &Helper{}
}

// CalculateCurriculumUnlocks computes unlock statuses, overall progression metrics, and locates current active lesson.
// For authenticated learners, Lesson 1 of every curriculum unit is always unlocked so users can jump between units,
// while Lesson 2+ within each unit unlock sequentially as prior lessons in that same unit are completed.
func (h *Helper) CalculateCurriculumUnlocks(units []UnitNodeResponse) ([]UnitNodeResponse, int, int, int, *string) {
	totalLessons := 0
	completedLessons := 0
	var currentLessonID *string

	for i := range units {
		if units[i].UnitType != "" && units[i].UnitType != "curriculum" {
			units[i].IsUnlocked = false
			for j := range units[i].Lessons {
				units[i].Lessons[j].IsUnlocked = false
			}
			continue
		}

		units[i].IsUnlocked = true
		unitTotal := len(units[i].Lessons)
		unitCompleted := 0
		unitPrevCompleted := true

		for j := range units[i].Lessons {
			totalLessons++
			lesson := &units[i].Lessons[j]
			isFirstInUnit := j == 0
			lesson.IsUnlocked = isFirstInUnit || unitPrevCompleted

			if lesson.IsCompleted {
				completedLessons++
				unitCompleted++
			} else {
				if lesson.IsUnlocked && currentLessonID == nil {
					id := lesson.ID
					currentLessonID = &id
				}
				unitPrevCompleted = false
			}
		}

		if unitTotal > 0 {
			units[i].TotalLessons = unitTotal
			units[i].CompletedLessons = unitCompleted
		}
	}

	progressPercent := 0
	if totalLessons > 0 {
		progressPercent = (completedLessons * 100) / totalLessons
	}

	return units, totalLessons, completedLessons, progressPercent, currentLessonID
}

// CanAccessLesson verifies whether a lesson node can be accessed by the user
func (h *Helper) CanAccessLesson(isUnitUnlocked bool, prevLessonCompleted bool, isFirstLessonInUnit bool) bool {
	if !isUnitUnlocked {
		return false
	}
	if isFirstLessonInUnit {
		return true
	}
	return prevLessonCompleted
}

// EvaluateDailyStreak calculates the updated daily streak based on the last active timestamp adjusted to application timezone (WIB)
func (h *Helper) EvaluateDailyStreak(currentStreak int, lastActiveAt *time.Time, now time.Time) (newStreak int, changed bool) {
	return progression.EvaluateDailyStreak(lastActiveAt, currentStreak, now)
}

// CalculateLevel computes user level from total XP (100 XP per level, minimum level 1).
func (h *Helper) CalculateLevel(xp int) int {
	return progression.CalculateLevel(xp)
}

// ComputeVerifiedLessonScore validates exercise attempt completeness and calculates server-verified lesson accuracy.
const (
	minLessonPassScore = 60
	replayPracticeXP   = 5
)

// CalculateReplayXP awards practice XP for a completed lesson replay only when accuracy meets minLessonPassScore.
func (h *Helper) CalculateReplayXP(score int) int {
	if score < minLessonPassScore {
		return 0
	}
	return replayPracticeXP
}

// ComputeVerifiedLessonScore derives a lesson's score strictly from verified exercise_attempts rows
func (h *Helper) ComputeVerifiedLessonScore(_ int, summary *LessonAttemptSummary, isReplay bool) (int, error) {
	if summary == nil || summary.TotalExercises <= 0 {
		return 0, apperror.NewBadRequestError(
			"LESSON_EXERCISES_REQUIRED",
			"Lesson must have configured exercises before completion",
			map[string]any{"total_exercises": 0},
		)
	}

	attempted := summary.AttemptedExercises
	correct := summary.CorrectExercises
	if isReplay {
		attempted = summary.FreshAttemptedExercises
		correct = summary.FreshCorrectExercises
	}

	if attempted < summary.TotalExercises {
		return 0, apperror.NewBadRequestError(
			"EXERCISES_NOT_ATTEMPTED",
			fmt.Sprintf("You must attempt all %d exercises before completing this lesson", summary.TotalExercises),
			map[string]any{
				"total_exercises":     summary.TotalExercises,
				"attempted_exercises": attempted,
				"is_replay":           isReplay,
			},
		)
	}

	if correct < 0 {
		correct = 0
	}
	if correct > summary.TotalExercises {
		correct = summary.TotalExercises
	}
	score := (correct * 100) / summary.TotalExercises
	if !isReplay && score < minLessonPassScore {
		return 0, apperror.NewBadRequestError(
			"LESSON_SCORE_TOO_LOW",
			fmt.Sprintf("You need at least %d%% accuracy to complete this lesson", minLessonPassScore),
			map[string]any{
				"score":             score,
				"required_score":    minLessonPassScore,
				"correct_exercises": correct,
				"total_exercises":   summary.TotalExercises,
			},
		)
	}
	return score, nil
}

