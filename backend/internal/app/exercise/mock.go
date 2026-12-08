package exercise

import (
	"context"
	"fmt"
	"sort"
	"sync"
	"time"

	"merantalk/backend/internal/shared/apperror"
)

func sortExercisesByOrder(res []Exercise) {
	sort.Slice(res, func(i, j int) bool {
		if res[i].OrderIndex != res[j].OrderIndex {
			return res[i].OrderIndex < res[j].OrderIndex
		}
		return res[i].ID < res[j].ID
	})
}

// MockRepository implements Repository and MistakeBankRepository for unit testing
type MockRepository struct {
	mu                       sync.RWMutex
	Exercises                map[string]*Exercise
	ExerciseLangByID         map[string]string
	PlacementExercises       map[string][]Exercise
	ReadinessExamExercises   map[string][]Exercise
	DailyVocabularies        []VocabularyItem
	Attempts                 []UserExerciseAttempt
	Mistakes                 map[string]*MockMistakeRecord // key: userID + ":" + exerciseID
	MistakeDailyQuota        map[string]int                // key: userID + ":" + usageDate
	DefaultLanguageID        string
	GetExercisesByLessonErr  error
	GetExerciseByIDErr       error
	GetPlacementExercisesErr error
	GetReadinessExamErr      error
	GetDailyVocabulariesErr  error
	CreateAttemptErr         error
}

// MockMistakeRecord stores mock mistake tracking state for unit and HTTP tests.
type MockMistakeRecord struct {
	UserID             string
	ExerciseID         string
	MistakeCount       int
	ConsecutiveCorrect int
	LastWrongAnswer    string
	LastFailedAt       time.Time
	ResolvedAt         *time.Time
}

// NewMockRepository creates an in-memory mock exercise Repository
func NewMockRepository() *MockRepository {
	return &MockRepository{
		Exercises:              make(map[string]*Exercise),
		ExerciseLangByID:       make(map[string]string),
		PlacementExercises:     make(map[string][]Exercise),
		ReadinessExamExercises: make(map[string][]Exercise),
		Mistakes:               make(map[string]*MockMistakeRecord),
		MistakeDailyQuota:      make(map[string]int),
		DefaultLanguageID:      "11111111-1111-1111-1111-111111111111",
	}
}

var _ Repository = (*MockRepository)(nil)
var _ MistakeBankRepository = (*MockRepository)(nil)

func (m *MockRepository) GetExercisesByLessonID(ctx context.Context, lessonID string) ([]Exercise, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetExercisesByLessonErr != nil {
		return nil, m.GetExercisesByLessonErr
	}
	var res []Exercise
	for _, ex := range m.Exercises {
		if ex != nil && ex.LessonID != nil && *ex.LessonID == lessonID {
			res = append(res, *ex)
		}
	}
	sortExercisesByOrder(res)
	return res, nil
}

func (m *MockRepository) GetExerciseByID(ctx context.Context, id string) (*Exercise, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetExerciseByIDErr != nil {
		return nil, m.GetExerciseByIDErr
	}
	ex, ok := m.Exercises[id]
	if !ok || ex == nil {
		return nil, ErrExerciseNotFound
	}
	cp := *ex
	return &cp, nil
}

func (m *MockRepository) GetPlacementExercises(ctx context.Context, languageID string, limit int) ([]Exercise, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetPlacementExercisesErr != nil {
		return nil, m.GetPlacementExercisesErr
	}
	if list, ok := m.PlacementExercises[languageID]; ok {
		out := append([]Exercise(nil), list...)
		if limit > 0 && len(out) > limit {
			return out[:limit], nil
		}
		return out, nil
	}
	var res []Exercise
	for _, ex := range m.Exercises {
		if ex != nil {
			res = append(res, *ex)
		}
	}
	sortExercisesByOrder(res)
	if limit > 0 && len(res) > limit {
		res = res[:limit]
	}
	return res, nil
}

func (m *MockRepository) GetReadinessExamExercises(ctx context.Context, levelID string) ([]Exercise, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetReadinessExamErr != nil {
		return nil, m.GetReadinessExamErr
	}
	if list, ok := m.ReadinessExamExercises[levelID]; ok {
		return append([]Exercise(nil), list...), nil
	}
	return nil, nil
}

func (m *MockRepository) CreateAttempt(ctx context.Context, attempt *UserExerciseAttempt) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.CreateAttemptErr != nil {
		return m.CreateAttemptErr
	}
	if attempt.ID == "" {
		attempt.ID = fmt.Sprintf("att_%d", len(m.Attempts)+1)
	}
	if attempt.CreatedAt.IsZero() {
		attempt.CreatedAt = time.Now()
	}
	m.Attempts = append(m.Attempts, *attempt)
	return nil
}

func (m *MockRepository) GetDailyVocabularies(ctx context.Context, userID string, limit int) ([]VocabularyItem, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetDailyVocabulariesErr != nil {
		return nil, m.GetDailyVocabulariesErr
	}
	if limit > 0 && len(m.DailyVocabularies) > limit {
		return append([]VocabularyItem(nil), m.DailyVocabularies[:limit]...), nil
	}
	return append([]VocabularyItem(nil), m.DailyVocabularies...), nil
}

// MockSRSRepository implements SRSRepository for unit testing
type MockSRSRepository struct {
	mu               sync.RWMutex
	Reviews          map[string]*UserSRSReview
	GetDueReviewsErr error
	GetReviewErr     error
	UpsertReviewErr  error
	GetDueCountErr   error
	CountMasteredErr error
}

// NewMockSRSRepository creates an in-memory mock SRSRepository
func NewMockSRSRepository() *MockSRSRepository {
	return &MockSRSRepository{
		Reviews: make(map[string]*UserSRSReview),
	}
}

var (
	_ SRSRepository               = (*MockSRSRepository)(nil)
	_ SRSMasteryCounter           = (*MockSRSRepository)(nil)
	_ TransactionalSRSReviewer    = (*MockSRSRepository)(nil)
	_ TransactionalDueSRSReviewer = (*MockSRSRepository)(nil)
)

func (m *MockSRSRepository) GetDueReviews(ctx context.Context, userID string, now time.Time, limit int) ([]UserSRSReview, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetDueReviewsErr != nil {
		return nil, m.GetDueReviewsErr
	}
	var res []UserSRSReview
	for _, r := range m.Reviews {
		if r.UserID == userID && !r.NextReviewAt.After(now) {
			res = append(res, *r)
		}
	}
	sort.Slice(res, func(i, j int) bool {
		if !res[i].NextReviewAt.Equal(res[j].NextReviewAt) {
			return res[i].NextReviewAt.Before(res[j].NextReviewAt)
		}
		if res[i].RepetitionCount != res[j].RepetitionCount {
			return res[i].RepetitionCount < res[j].RepetitionCount
		}
		return res[i].ID < res[j].ID
	})
	if limit > 0 && len(res) > limit {
		res = res[:limit]
	}
	return res, nil
}

func (m *MockSRSRepository) GetReview(ctx context.Context, userID string, exerciseID string) (*UserSRSReview, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetReviewErr != nil {
		return nil, m.GetReviewErr
	}
	key := fmt.Sprintf("%s:%s", userID, exerciseID)
	r, ok := m.Reviews[key]
	if !ok {
		return nil, ErrReviewNotFound
	}
	cp := *r
	return &cp, nil
}

func (m *MockSRSRepository) UpsertReview(ctx context.Context, review *UserSRSReview) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.UpsertReviewErr != nil {
		return m.UpsertReviewErr
	}
	if review.ID == "" {
		review.ID = fmt.Sprintf("srs_%d", len(m.Reviews)+1)
	}
	key := fmt.Sprintf("%s:%s", review.UserID, review.ExerciseID)
	cp := *review
	m.Reviews[key] = &cp
	return nil
}

func (m *MockSRSRepository) ApplyReviewTx(ctx context.Context, userID, exerciseID string, compute func(prevReps, prevInterval int, prevEase float64) *UserSRSReview) (*UserSRSReview, error) {
	return m.applyReviewTx(userID, exerciseID, false, time.Time{}, compute)
}

func (m *MockSRSRepository) ApplyDueReviewTx(ctx context.Context, userID, exerciseID string, now time.Time, compute func(prevReps, prevInterval int, prevEase float64) *UserSRSReview) (*UserSRSReview, error) {
	return m.applyReviewTx(userID, exerciseID, true, now, compute)
}

func (m *MockSRSRepository) applyReviewTx(userID, exerciseID string, requireDue bool, now time.Time, compute func(prevReps, prevInterval int, prevEase float64) *UserSRSReview) (*UserSRSReview, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	key := fmt.Sprintf("%s:%s", userID, exerciseID)
	existing, exists := m.Reviews[key]
	if !exists || existing == nil {
		if m.GetReviewErr != nil {
			return nil, m.GetReviewErr
		}
		if requireDue {
			return nil, ErrReviewNotFound
		}
	}
	prevReps, prevInterval, prevEase := 0, 1, 2.5
	if exists && existing != nil {
		if requireDue && !existing.NextReviewAt.IsZero() && existing.NextReviewAt.After(now) {
			return nil, ErrReviewNotDue
		}
		prevReps = existing.RepetitionCount
		prevInterval = existing.IntervalDays
		prevEase = existing.EaseFactor
	}
	if m.UpsertReviewErr != nil {
		return nil, m.UpsertReviewErr
	}
	updated := compute(prevReps, prevInterval, prevEase)
	if updated.ID == "" {
		if exists && existing != nil && existing.ID != "" {
			updated.ID = existing.ID
		} else {
			updated.ID = fmt.Sprintf("srs_%d", len(m.Reviews)+1)
		}
	}
	cp := *updated
	m.Reviews[key] = &cp
	return updated, nil
}

func (m *MockSRSRepository) GetDueCount(ctx context.Context, userID string, now time.Time) (int, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetDueCountErr != nil {
		return 0, m.GetDueCountErr
	}
	count := 0
	for _, r := range m.Reviews {
		if r.UserID == userID && !r.NextReviewAt.After(now) {
			count++
		}
	}
	return count, nil
}

func (m *MockSRSRepository) CountMasteredReviews(ctx context.Context, userID string) (int, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.CountMasteredErr != nil {
		return 0, m.CountMasteredErr
	}
	count := 0
	for _, r := range m.Reviews {
		if r.UserID == userID && r.RepetitionCount >= 3 {
			count++
		}
	}
	return count, nil
}

// MockReadinessExamRepository implements ReadinessExamRepository for unit testing
type MockReadinessExamRepository struct {
	mu                        sync.RWMutex
	Attempts                  []ReadinessExamAttempt
	Sessions                  map[string]*ReadinessExamSession
	CreateExamAttemptErr      error
	GetLatestPassedAttemptErr error
}

// NewMockReadinessExamRepository creates an in-memory mock ReadinessExamRepository
func NewMockReadinessExamRepository() *MockReadinessExamRepository {
	return &MockReadinessExamRepository{
		Sessions: make(map[string]*ReadinessExamSession),
	}
}

var _ ReadinessExamRepository = (*MockReadinessExamRepository)(nil)
var _ TimedExamSessionRepository = (*MockReadinessExamRepository)(nil)

func (m *MockReadinessExamRepository) CreateExamAttempt(ctx context.Context, attempt *ReadinessExamAttempt) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.CreateExamAttemptErr != nil {
		return m.CreateExamAttemptErr
	}
	if attempt.ID == "" {
		attempt.ID = fmt.Sprintf("exam_%d", len(m.Attempts)+1)
	}
	if attempt.AttemptedAt.IsZero() {
		attempt.AttemptedAt = time.Now().UTC()
	}
	m.Attempts = append(m.Attempts, *attempt)
	return nil
}

func (m *MockReadinessExamRepository) GetLatestPassedAttempt(ctx context.Context, userID string, levelID string) (*ReadinessExamAttempt, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.GetLatestPassedAttemptErr != nil {
		return nil, m.GetLatestPassedAttemptErr
	}
	for i := len(m.Attempts) - 1; i >= 0; i-- {
		a := m.Attempts[i]
		if a.UserID == userID && a.LevelID == levelID && a.IsPassed {
			cp := a
			return &cp, nil
		}
	}
	return nil, nil
}

func (m *MockReadinessExamRepository) CreateOrReuseExamSession(
	ctx context.Context,
	userID string,
	levelID string,
	mode string,
	questionIDs []string,
	durationSeconds int,
	now time.Time,
) (*ReadinessExamSession, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.Sessions == nil {
		m.Sessions = make(map[string]*ReadinessExamSession)
	}
	normalizedMode := normalizeExamMode(mode)
	for _, sess := range m.Sessions {
		if sess.UserID == userID && sess.LevelID == levelID && sess.Mode == normalizedMode && sess.Status == ExamSessionStatusActive {
			if !sess.ExpiresAt.After(now) {
				sess.Status = ExamSessionStatusExpired
				continue
			}
			cp := *sess
			cp.QuestionIDs = append([]string(nil), sess.QuestionIDs...)
			return &cp, nil
		}
	}

	newID := fmt.Sprintf("aaaaaaaa-aaaa-aaaa-aaaa-%012d", len(m.Sessions)+1)
	copiedIDs := append([]string(nil), questionIDs...)
	created := &ReadinessExamSession{
		ID:              newID,
		UserID:          userID,
		LevelID:         levelID,
		Mode:            normalizedMode,
		QuestionIDs:     copiedIDs,
		DurationSeconds: durationSeconds,
		StartedAt:       now,
		ExpiresAt:       now.Add(time.Duration(durationSeconds) * time.Second),
		Status:          ExamSessionStatusActive,
	}
	m.Sessions[newID] = created
	cp := *created
	cp.QuestionIDs = append([]string(nil), copiedIDs...)
	return &cp, nil
}

func (m *MockReadinessExamRepository) RecordTimedExamSubmissionTx(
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
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.Sessions == nil {
		return nil, false, ErrExamSessionNotFound
	}
	sess, ok := m.Sessions[sessionID]
	if !ok || sess == nil {
		return nil, false, ErrExamSessionNotFound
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
		sess.Status = ExamSessionStatusExpired
		return nil, false, ErrExamSessionExpired
	}
	if sess.Mode == ExamModeCertification {
		for _, prev := range m.Attempts {
			if prev.UserID == userID && prev.LevelID == levelID && prev.IsPassed {
				return nil, false, ErrExamAlreadyPassed
			}
		}
	}

	attempt.Mode = sess.Mode
	attempt.DurationSeconds = clampSubmittedDuration(now, sess.StartedAt, sess.DurationSeconds)
	if attempt.ID == "" {
		attempt.ID = fmt.Sprintf("exam_%d", len(m.Attempts)+1)
	}
	if attempt.AttemptedAt.IsZero() {
		attempt.AttemptedAt = now
	}
	m.Attempts = append(m.Attempts, *attempt)

	submittedAt := now
	sess.Status = ExamSessionStatusSubmitted
	sess.SubmittedAt = &submittedAt

	cp := *sess
	cp.QuestionIDs = append([]string(nil), sess.QuestionIDs...)
	return &cp, false, nil
}

func (m *MockReadinessExamRepository) GetExamAttemptHistory(
	ctx context.Context,
	userID string,
	levelID string,
	limit int,
) ([]ExamHistoryItem, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	limit = normalizeLimit(limit, 25, 50)
	history := make([]ExamHistoryItem, 0)
	for i := len(m.Attempts) - 1; i >= 0; i-- {
		a := m.Attempts[i]
		if a.UserID != userID || a.LevelID != levelID {
			continue
		}
		mode := a.Mode
		if mode == "" {
			mode = ExamModeCertification
		}
		totalScore, _ := extractReportInt(a.AnalysisReport, "total_score")
		maxScore, _ := extractReportInt(a.AnalysisReport, "max_score")
		if maxScore == 0 {
			maxScore = a.MaxScore
		}
		history = append(history, ExamHistoryItem{
			ID:              a.ID,
			LevelID:         a.LevelID,
			Mode:            mode,
			DurationSeconds: a.DurationSeconds,
			ReadingScore:    a.ReadingScore,
			ListeningScore:  a.ListeningScore,
			WritingScore:    a.WritingScore,
			SpeakingScore:   a.SpeakingScore,
			ScorePercent:    a.ScorePercent,
			TotalScore:      totalScore,
			MaxScore:        maxScore,
			IsPassed:        a.IsPassed,
			AttemptedAt:     a.AttemptedAt,
		})
		if len(history) >= limit {
			break
		}
	}
	return history, nil
}

// MockLessonAccessChecker implements LessonAccessChecker for unit and handler tests
type MockLessonAccessChecker struct {
	mu              sync.RWMutex
	DefaultUnlocked bool
	UnlockedLessons map[string]bool
	Err             error
}

// NewMockLessonAccessChecker creates a configurable mock LessonAccessChecker
func NewMockLessonAccessChecker(defaultUnlocked bool) *MockLessonAccessChecker {
	return &MockLessonAccessChecker{
		DefaultUnlocked: defaultUnlocked,
		UnlockedLessons: make(map[string]bool),
	}
}

var _ LessonAccessChecker = (*MockLessonAccessChecker)(nil)

func (m *MockLessonAccessChecker) IsLessonUnlocked(ctx context.Context, userID string, lessonID string) (bool, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.Err != nil {
		return false, m.Err
	}
	if unlocked, ok := m.UnlockedLessons[lessonID]; ok {
		return unlocked, nil
	}
	return m.DefaultUnlocked, nil
}

func (m *MockRepository) RecordMistake(ctx context.Context, userID string, exerciseID string, wrongAnswer string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	key := userID + ":" + exerciseID
	rec, ok := m.Mistakes[key]
	if !ok {
		m.Mistakes[key] = &MockMistakeRecord{
			UserID:          userID,
			ExerciseID:      exerciseID,
			MistakeCount:    1,
			LastWrongAnswer: wrongAnswer,
			LastFailedAt:    time.Now().UTC(),
		}
		return nil
	}
	rec.MistakeCount++
	rec.ConsecutiveCorrect = 0
	rec.LastWrongAnswer = wrongAnswer
	rec.LastFailedAt = time.Now().UTC()
	rec.ResolvedAt = nil
	return nil
}

func (m *MockRepository) GetActiveMistakeBank(
	ctx context.Context,
	userID string,
	languageID string,
	pillarFilter string,
	usageDate string,
	limit int,
) (*MistakeBankData, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()

	targetLang := languageID
	if targetLang == "" {
		targetLang = m.DefaultLanguageID
	}

	countsByPillar := make(map[string]int)
	var items []MistakeBankItem
	totalActive := 0

	for _, rec := range m.Mistakes {
		if rec.UserID != userID || rec.ResolvedAt != nil {
			continue
		}
		ex := m.Exercises[rec.ExerciseID]
		if ex == nil {
			continue
		}
		exLang := m.ExerciseLangByID[rec.ExerciseID]
		if exLang == "" {
			exLang = m.DefaultLanguageID
		}
		if exLang != targetLang {
			continue
		}
		pillar := ex.SkillPillar
		if pillar == "" {
			pillar = "reading"
		}
		countsByPillar[pillar]++
		totalActive++

		if pillarFilter == "" || pillar == pillarFilter {
			items = append(items, MistakeBankItem{
				Exercise:        *ex,
				MistakeCount:    rec.MistakeCount,
				LastWrongAnswer: rec.LastWrongAnswer,
				LastFailedAt:    rec.LastFailedAt,
				LessonTitle:     "Lesson 1",
				UnitTitle:       "Unit 1",
				LevelCode:       "N5",
				SkillPillar:     pillar,
			})
		}
	}

	sort.Slice(items, func(i, j int) bool {
		if items[i].MistakeCount != items[j].MistakeCount {
			return items[i].MistakeCount > items[j].MistakeCount
		}
		return items[i].Exercise.ID < items[j].Exercise.ID
	})
	if limit > 0 && len(items) > limit {
		items = items[:limit]
	}

	breakdown := make([]MistakePillarCount, 0, len(countsByPillar))
	for p, c := range countsByPillar {
		breakdown = append(breakdown, MistakePillarCount{Pillar: p, Count: c})
	}
	sort.Slice(breakdown, func(i, j int) bool {
		if breakdown[i].Count != breakdown[j].Count {
			return breakdown[i].Count > breakdown[j].Count
		}
		return breakdown[i].Pillar < breakdown[j].Pillar
	})

	usedToday := m.MistakeDailyQuota[userID+":"+usageDate]
	return &MistakeBankData{
		LanguageID:      targetLang,
		TotalActive:     totalActive,
		PillarBreakdown: breakdown,
		UsedToday:       usedToday,
		Items:           items,
	}, nil
}

func (m *MockRepository) SubmitMistakeDrillTx(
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
	m.mu.Lock()
	defer m.mu.Unlock()

	quotaKey := userID + ":" + usageDate
	used := m.MistakeDailyQuota[quotaKey]
	if !isPro && used >= dailyFreeLimit {
		return dailyFreeLimit, false, ErrMistakeDrillDailyLimitReached
	}
	used++
	m.MistakeDailyQuota[quotaKey] = used

	m.Attempts = append(m.Attempts, UserExerciseAttempt{
		ID:               fmt.Sprintf("att_%d", len(m.Attempts)+1),
		UserID:           userID,
		ExerciseID:       exerciseID,
		IsCorrect:        isCorrect,
		SelectedAnswer:   map[string]any{"user_answer": submittedAnswer, "is_mistake_drill": true},
		TimeSpentSeconds: timeSpentSeconds,
		CreatedAt:        time.Now().UTC(),
	})

	recKey := userID + ":" + exerciseID
	rec, ok := m.Mistakes[recKey]
	resolved := false
	if isCorrect {
		if ok {
			rec.ConsecutiveCorrect++
			now := time.Now().UTC()
			rec.ResolvedAt = &now
			resolved = true
		}
	} else {
		if ok {
			rec.MistakeCount++
			rec.ConsecutiveCorrect = 0
			rec.LastWrongAnswer = submittedAnswer
			rec.LastFailedAt = time.Now().UTC()
			rec.ResolvedAt = nil
		} else {
			m.Mistakes[recKey] = &MockMistakeRecord{
				UserID:          userID,
				ExerciseID:      exerciseID,
				MistakeCount:    1,
				LastWrongAnswer: submittedAnswer,
				LastFailedAt:    time.Now().UTC(),
			}
		}
	}
	return used, resolved, nil
}


