package exercise_test

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"merantalk/backend/internal/app/exercise"
	"merantalk/backend/internal/app/language"
	"merantalk/backend/internal/app/user"
	"github.com/gin-gonic/gin"
)

func TestMistakeBank_RecordSanitizeQuotaAndResolve(t *testing.T) {
	eRepo := exercise.NewMockRepository()
	sRepo := exercise.NewMockSRSRepository()
	examRepo := exercise.NewMockReadinessExamRepository()
	langRepo := language.NewMockRepository()
	userRepo := user.NewMockRepository()

	_ = userRepo.Create(context.Background(), &user.User{
		UserAccount: user.UserAccount{ID: "free-user", Email: "free@example.com", SubscriptionTier: "free"},
		UserProfile: user.UserProfile{Username: "freeuser"},
	})
	_ = userRepo.Create(context.Background(), &user.User{
		UserAccount: user.UserAccount{ID: "pro-user", Email: "pro@example.com", SubscriptionTier: "pro"},
		UserProfile: user.UserProfile{Username: "prouser"},
	})

	lessonID := "33333333-3333-3333-3333-333333333331"
	ex1 := "44444444-4444-4444-4444-444444444401"
	ex2 := "44444444-4444-4444-4444-444444444402"
	explanation := "Konbanwa dipakai untuk menyapa di malam hari."

	eRepo.Exercises[ex1] = &exercise.Exercise{
		ID:            ex1,
		LessonID:      &lessonID,
		SkillPillar:   "reading",
		ExerciseType:  exercise.ExerciseTypeFillBlank,
		Prompt:        "Sapaan malam dalam bahasa Jepang adalah?",
		Options:       []string{"Konbanwa", "Ohayou"},
		CorrectAnswer: "Konbanwa",
		Explanation:   &explanation,
	}
	eRepo.Exercises[ex2] = &exercise.Exercise{
		ID:            ex2,
		LessonID:      &lessonID,
		SkillPillar:   "listening",
		ExerciseType:  exercise.ExerciseTypeListeningChoice,
		Prompt:        "Pilih arti suara tersebut",
		Options:       []string{"Pagi", "Siang"},
		CorrectAnswer: "Pagi",
	}

	uc := exercise.NewUsecaseWithAccessChecker(eRepo, sRepo, examRepo, langRepo, userRepo, exercise.NewMockLessonAccessChecker(true))

	// Wrong lesson submissions automatically enter Smart Mistake Bank
	if _, err := uc.SubmitAnswer(context.Background(), "free-user", &exercise.SubmitExerciseAnswerRequest{
		ExerciseID: ex1,
		UserAnswer: "Ohayou",
	}); err != nil {
		t.Fatalf("failed SubmitAnswer 1: %v", err)
	}
	if _, err := uc.SubmitAnswer(context.Background(), "free-user", &exercise.SubmitExerciseAnswerRequest{
		ExerciseID: ex2,
		UserAnswer: "Siang",
	}); err != nil {
		t.Fatalf("failed SubmitAnswer 2: %v", err)
	}

	// Fetch mistake bank: must sanitize answer keys/explanations and return pillar breakdown + Free quota (3/3 remaining)
	bank, err := uc.GetMistakeBank(context.Background(), "free-user", "", "", 20)
	if err != nil {
		t.Fatalf("GetMistakeBank failed: %v", err)
	}
	if bank.TotalActive != 2 || len(bank.Items) != 2 {
		t.Fatalf("expected 2 active mistakes, got total=%d items=%d", bank.TotalActive, len(bank.Items))
	}
	if bank.DailyLimit == nil || *bank.DailyLimit != exercise.FreeMistakeDrillDailyLimit || bank.RemainingToday == nil || *bank.RemainingToday != 3 {
		t.Fatalf("expected Free daily quota 3/3 remaining, got limit=%v rem=%v", bank.DailyLimit, bank.RemainingToday)
	}
	if bank.Items[0].Exercise.CorrectAnswer != "" || bank.Items[0].Exercise.Explanation != nil {
		t.Fatalf("expected sanitized exercise without correct_answer or explanation leak, got %+v", bank.Items[0].Exercise)
	}

	// Pillar filter works and rejects arbitrary pillar values
	readingOnly, err := uc.GetMistakeBank(context.Background(), "free-user", "", "reading", 20)
	if err != nil || len(readingOnly.Items) != 1 || readingOnly.Items[0].Exercise.ID != ex1 {
		t.Fatalf("expected reading filter to return ex1, got items=%+v err=%v", readingOnly.Items, err)
	}
	if _, err := uc.GetMistakeBank(context.Background(), "free-user", "", "hacking", 20); err != exercise.ErrInvalidSkillPillar {
		t.Fatalf("expected ErrInvalidSkillPillar, got %v", err)
	}

	// Free user solves ex1 in drill -> resolved and uses 1/3 quota
	drill1, err := uc.SubmitMistakeDrill(context.Background(), "free-user", &exercise.SubmitMistakeDrillRequest{
		ExerciseID: ex1,
		UserAnswer: "Konbanwa",
	})
	if err != nil {
		t.Fatalf("SubmitMistakeDrill 1 failed: %v", err)
	}
	if !drill1.IsCorrect || !drill1.Resolved || drill1.RemainingToday == nil || *drill1.RemainingToday != 2 {
		t.Fatalf("unexpected drill 1 response: %+v", drill1)
	}

	// Free user uses remaining 2 drills, 4th drill must be blocked with ErrMistakeDrillDailyLimitReached
	for i := 0; i < 2; i++ {
		if _, err := uc.SubmitMistakeDrill(context.Background(), "free-user", &exercise.SubmitMistakeDrillRequest{
			ExerciseID: ex2,
			UserAnswer: "Siang",
		}); err != nil {
			t.Fatalf("drill attempt %d failed unexpectedly: %v", i+2, err)
		}
	}
	if _, err := uc.SubmitMistakeDrill(context.Background(), "free-user", &exercise.SubmitMistakeDrillRequest{
		ExerciseID: ex2,
		UserAnswer: "Pagi",
	}); err != exercise.ErrMistakeDrillDailyLimitReached {
		t.Fatalf("expected ErrMistakeDrillDailyLimitReached on 4th Free drill, got %v", err)
	}

	// Pro user has unlimited drills (>3 succeeds seamlessly)
	for i := 0; i < 5; i++ {
		res, err := uc.SubmitMistakeDrill(context.Background(), "pro-user", &exercise.SubmitMistakeDrillRequest{
			ExerciseID: ex1,
			UserAnswer: "Konbanwa",
		})
		if err != nil {
			t.Fatalf("pro drill %d failed: %v", i+1, err)
		}
		if !res.IsPro || res.DailyLimit != nil || res.RemainingToday != nil {
			t.Fatalf("expected unlimited Pro quota envelope, got %+v", res)
		}
	}
}

func TestHTTP_MistakeBankEndpointsAndQuotaRejection(t *testing.T) {
	gin.SetMode(gin.TestMode)
	r, exerciseRepo, _, _ := setupExerciseTestRouter()
	_ = r

	// Setup custom router with authenticated Free user ("usr-123")
	srsRepo := exercise.NewMockSRSRepository()
	examRepo := exercise.NewMockReadinessExamRepository()
	langRepo := language.NewMockRepository()
	userRepo := user.NewMockRepository()
	_ = userRepo.Create(context.Background(), &user.User{
		UserAccount: user.UserAccount{ID: "usr-123", Email: "u@example.com", SubscriptionTier: "free"},
	})
	exID := "44444444-4444-4444-4444-444444444444"
	lesID := "33333333-3333-3333-3333-333333333333"
	exerciseRepo.Exercises[exID] = &exercise.Exercise{
		ID:            exID,
		LessonID:      &lesID,
		SkillPillar:   "reading",
		ExerciseType:  exercise.ExerciseTypeFillBlank,
		Prompt:        "Greeting?",
		CorrectAnswer: "Konnichiwa",
	}
	_ = exerciseRepo.RecordMistake(context.Background(), "usr-123", exID, "Sayonara")

	uc := exercise.NewUsecaseWithAccessChecker(exerciseRepo, srsRepo, examRepo, langRepo, userRepo, exercise.NewMockLessonAccessChecker(true))
	h := exercise.NewHandler(uc, uc, uc)
	router := gin.New()
	auth := func(c *gin.Context) {
		c.Set("userID", "usr-123")
		c.Next()
	}
	h.RegisterRoutes(router.Group("/api/v1"), auth)

	getReq, _ := http.NewRequest(http.MethodGet, "/api/v1/exercises/mistakes?pillar=reading", nil)
	getW := httptest.NewRecorder()
	router.ServeHTTP(getW, getReq)
	if getW.Code != http.StatusOK {
		t.Fatalf("expected 200 OK on GET /exercises/mistakes, got %d (%s)", getW.Code, getW.Body.String())
	}

	for attempt := 1; attempt <= 4; attempt++ {
		payload, _ := json.Marshal(map[string]any{
			"exercise_id":        exID,
			"user_answer":        "Sayonara",
			"time_spent_seconds": 3,
		})
		postReq, _ := http.NewRequest(http.MethodPost, "/api/v1/exercises/mistakes/submit", bytes.NewBuffer(payload))
		postReq.Header.Set("Content-Type", "application/json")
		postW := httptest.NewRecorder()
		router.ServeHTTP(postW, postReq)

		if attempt <= 3 && postW.Code != http.StatusOK {
			t.Fatalf("attempt %d: expected 200 OK, got %d (%s)", attempt, postW.Code, postW.Body.String())
		}
		if attempt == 4 && postW.Code != http.StatusForbidden {
			t.Fatalf("attempt 4: expected 403 Forbidden quota reached, got %d (%s)", postW.Code, postW.Body.String())
		}
	}
}
