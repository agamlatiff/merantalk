package language

import (
	"context"
	"fmt"
	"sort"
	"strings"
	"sync"
	"time"
)

// MockRepository implements Repository for unit testing
type MockRepository struct {
	mu                   sync.RWMutex
	Languages            map[string]*Language
	Levels               map[string]*ProficiencyLevel
	Enrollments          map[string]*UserLanguageEnrollment
	GoalLessonCounts     map[string][3]int // key: languageID -> [total, completed, recent14d]
	DailyGoalMinutes     int
	GetAllLanguagesErr   error
	GetLanguageByIDErr   error
	GetLevelsErr         error
	GetLevelByIDErr      error
	GetEnrollmentsErr    error
	GetActiveEnrollErr   error
	CreateEnrollErr      error
	UpdateEnrollLevelErr error
	SetActiveLanguageErr error
	UpdateStudyGoalErr   error
	GetStudyGoalStatsErr error
}

// NewMockRepository creates an in-memory mock language Repository
func NewMockRepository() *MockRepository {
	return &MockRepository{
		Languages:        make(map[string]*Language),
		Levels:           make(map[string]*ProficiencyLevel),
		Enrollments:      make(map[string]*UserLanguageEnrollment),
		GoalLessonCounts: make(map[string][3]int),
		DailyGoalMinutes: 15,
	}
}

var _ Repository = (*MockRepository)(nil)

func (m *MockRepository) GetAllLanguages(ctx context.Context, onlyActive bool) ([]Language, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetAllLanguagesErr != nil {
		return nil, m.GetAllLanguagesErr
	}
	var res []Language
	for _, l := range m.Languages {
		if !onlyActive || l.IsActive {
			res = append(res, *l)
		}
	}
	return res, nil
}

func (m *MockRepository) GetLanguageByID(ctx context.Context, id string) (*Language, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetLanguageByIDErr != nil {
		return nil, m.GetLanguageByIDErr
	}
	l, ok := m.Languages[id]
	if !ok {
		return nil, ErrLanguageNotFound
	}
	cp := *l
	return &cp, nil
}

func (m *MockRepository) GetLevelsByLanguageID(ctx context.Context, languageID string) ([]ProficiencyLevel, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetLevelsErr != nil {
		return nil, m.GetLevelsErr
	}
	var res []ProficiencyLevel
	for _, lvl := range m.Levels {
		if lvl.LanguageID == languageID {
			res = append(res, *lvl)
		}
	}
	sort.Slice(res, func(i, j int) bool {
		return res[i].OrderIndex < res[j].OrderIndex
	})
	return res, nil
}

func (m *MockRepository) GetLevelByID(ctx context.Context, id string) (*ProficiencyLevel, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetLevelByIDErr != nil {
		return nil, m.GetLevelByIDErr
	}
	lvl, ok := m.Levels[id]
	if !ok {
		return nil, ErrProficiencyLevelNotFound
	}
	cp := *lvl
	return &cp, nil
}

func (m *MockRepository) GetEnrollmentsByUserID(ctx context.Context, userID string) ([]UserLanguageEnrollment, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetEnrollmentsErr != nil {
		return nil, m.GetEnrollmentsErr
	}
	var res []UserLanguageEnrollment
	for _, e := range m.Enrollments {
		if e.UserID == userID {
			cp := *e
			if l, ok := m.Languages[e.LanguageID]; ok {
				lcp := *l
				cp.Language = &lcp
			}
			if e.CurrentLevelID != nil {
				if lvl, ok := m.Levels[*e.CurrentLevelID]; ok {
					lvlcp := *lvl
					cp.CurrentLevel = &lvlcp
				}
			}
			res = append(res, cp)
		}
	}
	return res, nil
}

func (m *MockRepository) GetActiveEnrollment(ctx context.Context, userID string, languageID string) (*UserLanguageEnrollment, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetActiveEnrollErr != nil {
		return nil, m.GetActiveEnrollErr
	}
	for _, e := range m.Enrollments {
		if e.UserID == userID && e.IsActive {
			if languageID == "" || e.LanguageID == languageID {
				cp := *e
				if l, ok := m.Languages[e.LanguageID]; ok {
					lcp := *l
					cp.Language = &lcp
				}
				if e.CurrentLevelID != nil {
					if lvl, ok := m.Levels[*e.CurrentLevelID]; ok {
						lvlcp := *lvl
						cp.CurrentLevel = &lvlcp
					}
				}
				return &cp, nil
			}
		}
	}
	return nil, ErrEnrollmentNotFound
}

func (m *MockRepository) CreateEnrollment(ctx context.Context, enrollment *UserLanguageEnrollment) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.CreateEnrollErr != nil {
		return m.CreateEnrollErr
	}
	for _, existing := range m.Enrollments {
		if existing.UserID == enrollment.UserID && existing.LanguageID == enrollment.LanguageID {
			return ErrAlreadyEnrolled
		}
	}
	if enrollment.IsActive {
		for _, existing := range m.Enrollments {
			if existing.UserID == enrollment.UserID {
				existing.IsActive = false
			}
		}
	}
	if enrollment.ID == "" {
		enrollment.ID = fmt.Sprintf("enr_%d", len(m.Enrollments)+1)
	}
	if enrollment.EnrolledAt.IsZero() {
		enrollment.EnrolledAt = time.Now()
	}
	cp := *enrollment
	m.Enrollments[enrollment.ID] = &cp
	return nil
}

func (m *MockRepository) UpdateEnrollmentLevel(ctx context.Context, enrollmentID string, levelID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.UpdateEnrollLevelErr != nil {
		return m.UpdateEnrollLevelErr
	}
	e, ok := m.Enrollments[enrollmentID]
	if !ok {
		return ErrEnrollmentNotFound
	}
	lvlID := levelID
	e.CurrentLevelID = &lvlID
	return nil
}

func (m *MockRepository) UpdateEnrollmentLevelIfCurrent(ctx context.Context, enrollmentID string, expectedLevelID string, levelID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.UpdateEnrollLevelErr != nil {
		return m.UpdateEnrollLevelErr
	}
	e, ok := m.Enrollments[enrollmentID]
	if !ok {
		return ErrEnrollmentNotFound
	}
	if e.CurrentLevelID == nil || *e.CurrentLevelID != expectedLevelID {
		return ErrEnrollmentLevelChanged
	}
	lvlID := levelID
	e.CurrentLevelID = &lvlID
	return nil
}

func (m *MockRepository) SetActiveLanguage(ctx context.Context, userID string, languageID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.SetActiveLanguageErr != nil {
		return m.SetActiveLanguageErr
	}
	found := false
	for _, e := range m.Enrollments {
		if e.UserID == userID && e.LanguageID == languageID {
			found = true
			break
		}
	}
	if !found {
		return ErrEnrollmentNotFound
	}
	for _, e := range m.Enrollments {
		if e.UserID == userID {
			e.IsActive = (e.LanguageID == languageID)
		}
	}
	return nil
}

func (m *MockRepository) UpdateStudyGoal(
	ctx context.Context,
	userID string,
	languageID string,
	goalPurpose string,
	targetLevelCode string,
	targetDate *time.Time,
) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.UpdateStudyGoalErr != nil {
		return m.UpdateStudyGoalErr
	}

	var matchedLevel *ProficiencyLevel
	for _, lvl := range m.Levels {
		if lvl.LanguageID == languageID && strings.EqualFold(lvl.Code, targetLevelCode) {
			cp := *lvl
			matchedLevel = &cp
			break
		}
	}
	if matchedLevel == nil {
		return ErrTargetLevelMismatch
	}

	for _, e := range m.Enrollments {
		if e.UserID == userID && e.LanguageID == languageID {
			p := goalPurpose
			id := matchedLevel.ID
			e.GoalPurpose = &p
			e.TargetLevelID = &id
			e.TargetLevel = matchedLevel
			if targetDate != nil {
				d := targetDate.Format("2006-01-02")
				e.TargetDate = &d
			} else {
				e.TargetDate = nil
			}
			return nil
		}
	}
	return ErrEnrollmentNotFound
}

func (m *MockRepository) GetStudyGoalStats(ctx context.Context, userID string, languageID string) (*StudyGoalStats, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetStudyGoalStatsErr != nil {
		return nil, m.GetStudyGoalStatsErr
	}

	var matched *UserLanguageEnrollment
	for _, e := range m.Enrollments {
		if e.UserID != userID {
			continue
		}
		if languageID != "" && e.LanguageID == languageID {
			matched = e
			break
		}
		if languageID == "" && e.IsActive {
			matched = e
			break
		}
	}
	if matched == nil {
		return nil, ErrEnrollmentNotFound
	}

	lang := m.Languages[matched.LanguageID]
	stats := &StudyGoalStats{
		LanguageID:       matched.LanguageID,
		DailyGoalMinutes: m.DailyGoalMinutes,
		TargetDate:       matched.TargetDate,
	}
	if lang != nil {
		stats.LanguageCode = lang.Code
		stats.LanguageName = lang.Name
	}
	if matched.GoalPurpose != nil {
		stats.GoalPurpose = *matched.GoalPurpose
	}
	if matched.CurrentLevelID != nil {
		if cur, ok := m.Levels[*matched.CurrentLevelID]; ok {
			stats.CurrentLevelCode = cur.Code
		}
	}
	if matched.TargetLevelID != nil {
		if tgt, ok := m.Levels[*matched.TargetLevelID]; ok {
			stats.HasGoal = true
			stats.TargetLevelCode = tgt.Code
			stats.TargetLevelName = tgt.Name
			stats.TargetOfficialExamName = tgt.OfficialExamName
		}
	}
	if stats.HasGoal {
		if counts, ok := m.GoalLessonCounts[matched.LanguageID]; ok {
			stats.TotalLessons = counts[0]
			stats.CompletedLessons = counts[1]
			stats.LessonsLast14Days = counts[2]
		}
	}
	return stats, nil
}

