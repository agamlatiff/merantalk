package language

import (
	"math"
	"strings"
	"time"

	"merantalk/backend/internal/shared/progression"
)

var validGoalPurposeSet = map[string]bool{
	GoalPurposeCareerAbroad:     true,
	GoalPurposeCertification:    true,
	GoalPurposeStudyScholarship: true,
	GoalPurposeDailyFluency:     true,
}

// Helper encapsulates business logic validations for language tracks and study goals.
type Helper struct{}

// NewHelper creates a new language Helper instance.
func NewHelper() *Helper {
	return &Helper{}
}

// ValidateLanguageActive ensures the requested language track is currently active.
func (h *Helper) ValidateLanguageActive(lang *Language) error {
	if lang == nil {
		return ErrLanguageNotFound
	}
	if !lang.IsActive {
		return ErrLanguageNotActive
	}
	return nil
}

// NormalizeGoalPurpose validates and normalizes an incoming goal purpose against the whitelist.
func (h *Helper) NormalizeGoalPurpose(raw string) (string, error) {
	normalized := strings.ToLower(strings.TrimSpace(raw))
	if !validGoalPurposeSet[normalized] {
		return "", ErrInvalidGoalPurpose
	}
	return normalized, nil
}

// ParseTargetDate validates an optional YYYY-MM-DD date within [today WIB, today + 5 years].
func (h *Helper) ParseTargetDate(raw *string, now time.Time) (*time.Time, error) {
	if raw == nil {
		return nil, nil
	}
	trimmed := strings.TrimSpace(*raw)
	if trimmed == "" {
		return nil, nil
	}

	parsed, err := time.ParseInLocation("2006-01-02", trimmed, progression.WIBLocation)
	if err != nil {
		return nil, ErrInvalidTargetDate
	}

	wibNow := now.In(progression.WIBLocation)
	today := time.Date(wibNow.Year(), wibNow.Month(), wibNow.Day(), 0, 0, 0, 0, progression.WIBLocation)
	maxDate := today.AddDate(5, 0, 0)
	if parsed.Before(today) || parsed.After(maxDate) {
		return nil, ErrInvalidTargetDate
	}

	return &parsed, nil
}

// BuildStudyGoalSummary computes completion progress, readiness ETA, and target pacing from DB stats.
func (h *Helper) BuildStudyGoalSummary(stats *StudyGoalStats, now time.Time) *StudyGoalProgressSummary {
	if stats == nil {
		return nil
	}

	dailyMinutes := stats.DailyGoalMinutes
	if dailyMinutes <= 0 {
		dailyMinutes = 15
	}

	summary := &StudyGoalProgressSummary{
		HasGoal:                stats.HasGoal,
		LanguageID:             stats.LanguageID,
		LanguageCode:           stats.LanguageCode,
		LanguageName:           stats.LanguageName,
		GoalPurpose:            stats.GoalPurpose,
		CurrentLevelCode:       stats.CurrentLevelCode,
		TargetLevelCode:        stats.TargetLevelCode,
		TargetLevelName:        stats.TargetLevelName,
		TargetOfficialExamName: stats.TargetOfficialExamName,
		TargetDate:             stats.TargetDate,
		DailyGoalMinutes:       dailyMinutes,
		TotalLessonsToTarget:   stats.TotalLessons,
		CompletedLessonsToTarget: stats.CompletedLessons,
		LessonsLast14Days:      stats.LessonsLast14Days,
	}

	if !stats.HasGoal {
		return summary
	}

	remaining := stats.TotalLessons - stats.CompletedLessons
	if remaining < 0 {
		remaining = 0
	}
	summary.RemainingLessons = remaining

	if stats.TotalLessons > 0 {
		pct := int(math.Round(float64(stats.CompletedLessons) * 100.0 / float64(stats.TotalLessons)))
		if pct < 0 {
			pct = 0
		} else if pct > 100 {
			pct = 100
		}
		summary.ProgressPercent = pct
	}

	// Estimate readiness using actual 14-day pace when meaningful, otherwise fall back to planned daily_goal_minutes.
	plannedLessonsPerDay := float64(dailyMinutes) / 10.0
	if plannedLessonsPerDay < 0.5 {
		plannedLessonsPerDay = 0.5
	}
	effectivePace := plannedLessonsPerDay
	if stats.LessonsLast14Days >= 3 {
		actualPace := float64(stats.LessonsLast14Days) / 14.0
		if actualPace > 0 {
			effectivePace = actualPace
		}
	}

	var estDays int
	if remaining > 0 {
		estDays = int(math.Ceil(float64(remaining) / effectivePace))
	}
	summary.EstimatedDaysToReady = &estDays

	// Default daily recommendation derived from planned study budget before checking deadline.
	recPerDay := int(math.Ceil(plannedLessonsPerDay))
	if remaining == 0 {
		recPerDay = 0
	}

	if stats.TargetDate != nil && *stats.TargetDate != "" {
		if targetParsed, err := time.ParseInLocation("2006-01-02", *stats.TargetDate, progression.WIBLocation); err == nil {
			wibNow := now.In(progression.WIBLocation)
			today := time.Date(wibNow.Year(), wibNow.Month(), wibNow.Day(), 0, 0, 0, 0, progression.WIBLocation)
			daysLeft := int(targetParsed.Sub(today).Hours() / 24)
			if daysLeft < 0 {
				daysLeft = 0
			}
			summary.DaysUntilTargetDate = &daysLeft

			var onTrack bool
			if remaining == 0 {
				onTrack = true
				recPerDay = 0
			} else if daysLeft == 0 {
				onTrack = false
				recPerDay = remaining
			} else {
				recPerDay = int(math.Ceil(float64(remaining) / float64(daysLeft)))
				onTrack = estDays <= daysLeft
			}
			summary.OnTrack = &onTrack
		}
	}

	summary.RecommendedLessonsPerDay = recPerDay
	return summary
}
