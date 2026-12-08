package exercise_test

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"merantalk/backend/internal/app/exercise"
	"merantalk/backend/internal/app/language"
	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/apperror"
	"github.com/gin-gonic/gin"
)

func setupTimedExamFixture(tier string) (
	exercise.TimedExamUsecase,
	exercise.ReadinessExamUsecase,
	*exercise.MockRepository,
	*exercise.MockReadinessExamRepository,
	*user.MockRepository,
	*gin.Engine,
) {
	gin.SetMode(gin.TestMode)

	exRepo := exercise.NewMockRepository()
	srsRepo := exercise.NewMockSRSRepository()
	examRepo := exercise.NewMockReadinessExamRepository()
	langRepo := language.NewMockRepository()
	userRepo := user.NewMockRepository()

	langID := "11111111-1111-1111-1111-111111111111"
	lvlID := "22222222-2222-2222-2222-222222222222"
	lesID := "33333333-3333-3333-3333-333333333333"
	ex1 := "44444444-4444-4444-4444-444444444441"
	ex2 := "44444444-4444-4444-4444-444444444442"
	ex3 := "44444444-4444-4444-4444-444444444443"
	userA := "55555555-5555-5555-5555-555555555555"
	userB := "66666666-6666-6666-6666-666666666666"

	_ = userRepo.Create(context.Background(), &user.User{
		UserAccount: user.UserAccount{
			ID:               userA,
			Email:            "a@example.com",
			SubscriptionTier: tier,
		},
		UserProfile: user.UserProfile{Username: "alpha"},
	})
	_ = userRepo.Create(context.Background(), &user.User{
		UserAccount: user.UserAccount{
			ID:               userB,
			Email:            "b@example.com",
			SubscriptionTier: "free",
		},
		UserProfile: user.UserProfile{Username: "beta"},
	})

	lvl := &language.ProficiencyLevel{
		ID:                  lvlID,
		LanguageID:          langID,
		Code:                "N5",
		Name:                "Beginner",
		OfficialExamName:    "JLPT N5",
		PassingScorePercent: 60,
		OrderIndex:          1,
	}
	langRepo.Levels[lvlID] = lvl
	langRepo.Enrollments["enr-a"] = &language.UserLanguageEnrollment{
		ID:             "enr-a",
		UserID:         userA,
		LanguageID:     langID,
		CurrentLevelID: &lvlID,
		IsActive:       true,
		CurrentLevel:   lvl,
	}
	langRepo.Enrollments["enr-b"] = &language.UserLanguageEnrollment{
		ID:             "enr-b",
		UserID:         userB,
		LanguageID:     langID,
		CurrentLevelID: &lvlID,
		IsActive:       true,
		CurrentLevel:   lvl,
	}

	exp1 := "Salam pagi dalam bahasa Jepang"
	exp2 := "Salam siang dalam bahasa Jepang"
	exp3 := "Salam malam dalam bahasa Jepang"
	exRepo.Exercises[ex1] = &exercise.Exercise{
		ID:            ex1,
		LessonID:      &lesID,
		ExerciseType:  exercise.ExerciseTypeFillBlank,
		SkillPillar:   "reading",
		Prompt:        "Pilih ucapan selamat pagi",
		Options:       []string{"Ohayou", "Konbanwa"},
		CorrectAnswer: "Ohayou",
		Explanation:   &exp1,
	}
	exRepo.Exercises[ex2] = &exercise.Exercise{
		ID:            ex2,
		LessonID:      &lesID,
		ExerciseType:  exercise.ExerciseTypeListeningChoice,
		SkillPillar:   "listening",
		Prompt:        "Pilih ucapan selamat siang",
		Options:       []string{"Konnichiwa", "Sayonara"},
		CorrectAnswer: "Konnichiwa",
		Explanation:   &exp2,
	}
	exRepo.Exercises[ex3] = &exercise.Exercise{
		ID:            ex3,
		LessonID:      &lesID,
		ExerciseType:  exercise.ExerciseTypeFillBlank,
		SkillPillar:   "writing",
		Prompt:        "Lengkapi ucapan selamat malam",
		Options:       []string{"Konbanwa", "Oyasumi"},
		CorrectAnswer: "Konbanwa",
		Explanation:   &exp3,
	}
	exRepo.ReadinessExamExercises[lvlID] = []exercise.Exercise{
		*exRepo.Exercises[ex1],
		*exRepo.Exercises[ex2],
		*exRepo.Exercises[ex3],
	}

	uc := exercise.NewUsecaseWithAccessChecker(exRepo, srsRepo, examRepo, langRepo, userRepo, exercise.NewMockLessonAccessChecker(true))
	h := exercise.NewHandler(uc, uc, uc)
	r := gin.New()
	v1 := r.Group("/api/v1")
	h.RegisterRoutes(v1, func(c *gin.Context) {
		uid := c.GetHeader("X-Test-User")
		if uid == "" {
			uid = userA
		}
		c.Set("userID", uid)
		c.Next()
	})

	return uc, uc, exRepo, examRepo, userRepo, r
}

func TestStartTimedExam_CreatesReusesAndSanitizesQuestions(t *testing.T) {
	timedUC, _, _, examRepo, _, _ := setupTimedExamFixture("free")
	ctx := context.Background()
	userA := "55555555-5555-5555-5555-555555555555"
	lvlID := "22222222-2222-2222-2222-222222222222"

	first, err := timedUC.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{
		LevelID: lvlID,
	})
	if err != nil {
		t.Fatalf("unexpected error starting timed exam: %v", err)
	}
	if first.Session.ID == "" || first.Session.Status != exercise.ExamSessionStatusActive {
		t.Fatalf("expected active session, got %+v", first.Session)
	}
	if first.Session.DurationSeconds != exercise.MinExamDurationSeconds {
		t.Fatalf("expected min clamped duration %d, got %d", exercise.MinExamDurationSeconds, first.Session.DurationSeconds)
	}
	for _, q := range first.Questions {
		if q.CorrectAnswer != "" || q.Explanation != nil {
			t.Fatalf("security leak: correct_answer or explanation returned on /exams/start: %+v", q)
		}
	}

	reused, err := timedUC.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{
		LevelID: lvlID,
	})
	if err != nil {
		t.Fatalf("unexpected error resuming timed exam: %v", err)
	}
	if reused.Session.ID != first.Session.ID {
		t.Fatalf("expected reused session %s, got %s", first.Session.ID, reused.Session.ID)
	}

	// Expire active session and confirm a new session replaces it.
	examRepo.Sessions[first.Session.ID].ExpiresAt = time.Now().UTC().Add(-time.Minute)
	fresh, err := timedUC.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{
		LevelID: lvlID,
	})
	if err != nil {
		t.Fatalf("unexpected error starting fresh session after expiry: %v", err)
	}
	if fresh.Session.ID == first.Session.ID {
		t.Fatalf("expected fresh session id after expiry, got reused %s", fresh.Session.ID)
	}
}

func TestStartTimedExam_FreeUserBlockedFromMockRetake(t *testing.T) {
	timedUC, _, _, _, _, r := setupTimedExamFixture("free")
	ctx := context.Background()
	userA := "55555555-5555-5555-5555-555555555555"
	lvlID := "22222222-2222-2222-2222-222222222222"

	_, err := timedUC.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{
		LevelID: lvlID,
		Mode:    exercise.ExamModeMockRetake,
	})
	if !errors.Is(err, exercise.ErrProRequiredForMockRetake) {
		t.Fatalf("expected ErrProRequiredForMockRetake, got %v", err)
	}

	reqBody := `{"level_id":"22222222-2222-2222-2222-222222222222","mode":"mock_retake"}`
	req, _ := http.NewRequest(http.MethodPost, "/api/v1/exams/start", bytes.NewBufferString(reqBody))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if w.Code != http.StatusForbidden {
		t.Fatalf("expected 403 Forbidden for free mock_retake, got %d: %s", w.Code, w.Body.String())
	}
}

func TestSubmitTimedExam_RejectsCrossUserSessionIDORAndExpiredWindow(t *testing.T) {
	timedUC, examUC, _, examRepo, _, _ := setupTimedExamFixture("free")
	ctx := context.Background()
	userA := "55555555-5555-5555-5555-555555555555"
	userB := "66666666-6666-6666-6666-666666666666"
	lvlID := "22222222-2222-2222-2222-222222222222"

	started, err := timedUC.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{LevelID: lvlID})
	if err != nil {
		t.Fatalf("unexpected start error: %v", err)
	}

	// Cross-user submission MUST fail with ErrForbidden.
	_, err = examUC.SubmitExam(ctx, userB, &exercise.SubmitReadinessExamRequest{
		LevelID:   lvlID,
		SessionID: started.Session.ID,
		Answers: []exercise.SubmitExerciseAnswerRequest{
			{ExerciseID: "44444444-4444-4444-4444-444444444441", UserAnswer: "Ohayou"},
		},
	})
	if !errors.Is(err, apperror.ErrForbidden) {
		t.Fatalf("expected ErrForbidden on cross-user IDOR submit, got %v", err)
	}

	// Expired session past grace window MUST fail with ErrExamSessionExpired.
	examRepo.Sessions[started.Session.ID].ExpiresAt = time.Now().UTC().Add(-(exercise.ExamSubmitGracePeriod + 10*time.Second))
	_, err = examUC.SubmitExam(ctx, userA, &exercise.SubmitReadinessExamRequest{
		LevelID:   lvlID,
		SessionID: started.Session.ID,
		Answers: []exercise.SubmitExerciseAnswerRequest{
			{ExerciseID: "44444444-4444-4444-4444-444444444441", UserAnswer: "Ohayou"},
		},
	})
	if !errors.Is(err, exercise.ErrExamSessionExpired) {
		t.Fatalf("expected ErrExamSessionExpired, got %v", err)
	}
}

func TestSubmitTimedExam_FreePreviewReviewVsProRetakeAndHistory(t *testing.T) {
	// Free user certification submit: partial mistakes recorded & review capped at preview limit.
	timedFree, examFree, exRepoFree, _, _, _ := setupTimedExamFixture("free")
	ctx := context.Background()
	userA := "55555555-5555-5555-5555-555555555555"
	lvlID := "22222222-2222-2222-2222-222222222222"

	freeStart, err := timedFree.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{LevelID: lvlID})
	if err != nil {
		t.Fatalf("unexpected start error: %v", err)
	}
	freeSubmit, err := examFree.SubmitExam(ctx, userA, &exercise.SubmitReadinessExamRequest{
		LevelID:   lvlID,
		SessionID: freeStart.Session.ID,
		Answers: []exercise.SubmitExerciseAnswerRequest{
			{ExerciseID: "44444444-4444-4444-4444-444444444441", UserAnswer: "Ohayou"},
			{ExerciseID: "44444444-4444-4444-4444-444444444442", UserAnswer: "Sayonara"},
			{ExerciseID: "44444444-4444-4444-4444-444444444443", UserAnswer: "Konbanwa"},
		},
	})
	if err != nil {
		t.Fatalf("unexpected submit error: %v", err)
	}
	if !freeSubmit.Attempt.IsPassed || freeSubmit.Certificate == nil {
		t.Fatalf("expected passed certification attempt, got %+v", freeSubmit)
	}
	if len(freeSubmit.QuestionReviews) != exercise.FreeExamReviewPreviewLimit || freeSubmit.ReviewLockedCount != 1 {
		t.Fatalf("expected free preview limit %d + 1 locked, got %d / %d",
			exercise.FreeExamReviewPreviewLimit, len(freeSubmit.QuestionReviews), freeSubmit.ReviewLockedCount)
	}
	if freeSubmit.QuestionReviews[0].IsCorrect {
		t.Fatalf("expected wrong answer prioritized first in free preview")
	}
	if _, recorded := exRepoFree.Mistakes[userA+":44444444-4444-4444-4444-444444444442"]; !recorded {
		t.Fatalf("expected wrong exam answer recorded in mistake bank")
	}

	// Pro user: passes certification, then runs timed mock_retake getting full reviews, no cert duplication, and history list.
	timedPro, examPro, _, _, _, rPro := setupTimedExamFixture("pro")
	certStart, err := timedPro.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{LevelID: lvlID})
	if err != nil {
		t.Fatalf("unexpected pro start error: %v", err)
	}
	_, err = examPro.SubmitExam(ctx, userA, &exercise.SubmitReadinessExamRequest{
		LevelID:   lvlID,
		SessionID: certStart.Session.ID,
		Answers: []exercise.SubmitExerciseAnswerRequest{
			{ExerciseID: "44444444-4444-4444-4444-444444444441", UserAnswer: "Ohayou"},
			{ExerciseID: "44444444-4444-4444-4444-444444444442", UserAnswer: "Konnichiwa"},
			{ExerciseID: "44444444-4444-4444-4444-444444444443", UserAnswer: "Oyasumi"},
		},
	})
	if err != nil {
		t.Fatalf("unexpected pro cert submit error: %v", err)
	}

	retakeStart, err := timedPro.StartTimedExam(ctx, userA, &exercise.StartTimedExamRequest{
		LevelID: lvlID,
		Mode:    exercise.ExamModeMockRetake,
	})
	if err != nil {
		t.Fatalf("unexpected pro retake start error: %v", err)
	}
	retakeRes, err := examPro.SubmitExam(ctx, userA, &exercise.SubmitReadinessExamRequest{
		LevelID:   lvlID,
		SessionID: retakeStart.Session.ID,
		Answers: []exercise.SubmitExerciseAnswerRequest{
			{ExerciseID: "44444444-4444-4444-4444-444444444441", UserAnswer: "Ohayou"},
			{ExerciseID: "44444444-4444-4444-4444-444444444442", UserAnswer: "Konnichiwa"},
			{ExerciseID: "44444444-4444-4444-4444-444444444443", UserAnswer: "Konbanwa"},
		},
	})
	if err != nil {
		t.Fatalf("unexpected pro retake submit error: %v", err)
	}
	if retakeRes.Attempt.Mode != exercise.ExamModeMockRetake {
		t.Fatalf("expected mode mock_retake, got %s", retakeRes.Attempt.Mode)
	}
	if retakeRes.Certificate != nil || len(retakeRes.AwardedBadges) != 0 {
		t.Fatalf("mock_retake must not issue duplicate certs or badges")
	}
	if len(retakeRes.QuestionReviews) != 3 || retakeRes.ReviewLockedCount != 0 {
		t.Fatalf("expected all 3 question reviews unlocked for Pro, got %d (locked=%d)", len(retakeRes.QuestionReviews), retakeRes.ReviewLockedCount)
	}

	req, _ := http.NewRequest(http.MethodGet, "/api/v1/exams/history/"+lvlID, nil)
	w := httptest.NewRecorder()
	rPro.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200 OK for GET /exams/history, got %d: %s", w.Code, w.Body.String())
	}

	var envelope struct {
		Data exercise.ExamHistoryResponse `json:"data"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &envelope); err != nil {
		t.Fatalf("failed to decode history envelope: %v", err)
	}
	if envelope.Data.TotalAttempts != 2 || envelope.Data.BestScore != 100 || !envelope.Data.HasPassed || !envelope.Data.IsPro {
		t.Fatalf("unexpected exam history summary: %+v", envelope.Data)
	}
	if len(envelope.Data.Attempts) != 2 || envelope.Data.Attempts[0].Mode != exercise.ExamModeMockRetake {
		t.Fatalf("expected latest attempt first (mock_retake), got %+v", envelope.Data.Attempts)
	}
}
