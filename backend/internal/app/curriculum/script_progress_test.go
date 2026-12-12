package curriculum_test

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	"merantalk/backend/internal/app/curriculum"
	"merantalk/backend/internal/app/exercise"
	"merantalk/backend/internal/app/language"
	"merantalk/backend/internal/app/user"
	"merantalk/backend/internal/shared/apperror"
	"github.com/gin-gonic/gin"
)

func TestSubmitScriptPractice_ValidationsAndScoring(t *testing.T) {
	cRepo := curriculum.NewMockRepository()
	uc := curriculum.NewUsecase(
		cRepo,
		language.NewMockRepository(),
		exercise.NewMockRepository(),
		user.NewMockRepository(),
		nil,
	)

	scriptUC, ok := uc.(interface {
		GetScriptProgress(context.Context, string, string) (*curriculum.ScriptProgressResponse, error)
		SubmitScriptPractice(context.Context, string, *curriculum.ScriptPracticeRequest) (*curriculum.ScriptPracticeResponse, error)
	})
	if !ok {
		t.Fatal("expected curriculum usecase to implement scriptProgressUsecase")
	}

	ctx := context.Background()

	t.Run("rejects invalid language code", func(t *testing.T) {
		_, err := scriptUC.GetScriptProgress(ctx, "usr-1", "mandarin_invalid!")
		var domainErr *apperror.DomainError
		if !errors.As(err, &domainErr) || domainErr.Code != "INVALID_SCRIPT_LANGUAGE" {
			t.Fatalf("expected INVALID_SCRIPT_LANGUAGE, got %v", err)
		}
	})

	t.Run("rejects batch over 50 items", func(t *testing.T) {
		items := make([]curriculum.ScriptPracticeResultItem, 51)
		for i := range items {
			items[i] = curriculum.ScriptPracticeResultItem{Symbol: "人", Category: "basic", IsCorrect: true}
		}
		_, err := scriptUC.SubmitScriptPractice(ctx, "usr-1", &curriculum.ScriptPracticeRequest{
			LanguageCode: "zh",
			Results:      items,
		})
		var domainErr *apperror.DomainError
		if !errors.As(err, &domainErr) || domainErr.Code != "SCRIPT_PRACTICE_BATCH_TOO_LARGE" {
			t.Fatalf("expected SCRIPT_PRACTICE_BATCH_TOO_LARGE, got %v", err)
		}
	})

	t.Run("rejects blank symbol after trimming", func(t *testing.T) {
		_, err := scriptUC.SubmitScriptPractice(ctx, "usr-1", &curriculum.ScriptPracticeRequest{
			LanguageCode: "zh",
			Results: []curriculum.ScriptPracticeResultItem{
				{Symbol: "   ", Category: "basic", IsCorrect: true},
			},
		})
		var domainErr *apperror.DomainError
		if !errors.As(err, &domainErr) || domainErr.Code != "INVALID_SCRIPT_SYMBOL" {
			t.Fatalf("expected INVALID_SCRIPT_SYMBOL, got %v", err)
		}
	})

	t.Run("tracks wrong-then-correct mastery and language isolation", func(t *testing.T) {
		res1, err := scriptUC.SubmitScriptPractice(ctx, "usr-1", &curriculum.ScriptPracticeRequest{
			LanguageCode: "zh",
			Results: []curriculum.ScriptPracticeResultItem{
				{Symbol: "人", Category: "basic", IsCorrect: false},
			},
		})
		if err != nil {
			t.Fatalf("unexpected error recording wrong attempt: %v", err)
		}
		if res1.MasteredCount != 0 || len(res1.Items) != 1 || res1.Items[0].MasteryScore != 15 || res1.Items[0].IsMastered {
			t.Fatalf("unexpected first wrong attempt result: %+v", res1)
		}

		res2, err := scriptUC.SubmitScriptPractice(ctx, "usr-1", &curriculum.ScriptPracticeRequest{
			LanguageCode: "zh",
			Results: []curriculum.ScriptPracticeResultItem{
				{Symbol: "人", Category: "basic", IsCorrect: true},
			},
		})
		if err != nil {
			t.Fatalf("unexpected error recording correct trace: %v", err)
		}
		if res2.MasteredCount != 1 || res2.Items[0].MasteryScore != 70 || !res2.Items[0].IsMastered || res2.Items[0].PracticeCount != 2 || res2.Items[0].CorrectCount != 1 {
			t.Fatalf("expected mastered=true score=70 practice=2 correct=1, got %+v", res2)
		}

		// Ensure separate languages never collide on shared symbols or across DE/EN studios.
		jaRes, err := scriptUC.GetScriptProgress(ctx, "usr-1", "ja")
		if err != nil {
			t.Fatalf("unexpected error getting ja progress: %v", err)
		}
		if jaRes.TotalMastered != 0 || len(jaRes.Items) != 0 {
			t.Fatalf("expected zero ja items for zh-practiced symbol 人, got %+v", jaRes)
		}

		deRes, err := scriptUC.SubmitScriptPractice(ctx, "usr-1", &curriculum.ScriptPracticeRequest{
			LanguageCode: "de",
			Results:      []curriculum.ScriptPracticeResultItem{{Symbol: "Ü ü", Category: "special", IsCorrect: true}},
		})
		if err != nil || deRes.MasteredCount != 1 {
			t.Fatalf("expected de studio save to succeed with mastered=1, got %+v err=%v", deRes, err)
		}

		enRes, err := scriptUC.SubmitScriptPractice(ctx, "usr-1", &curriculum.ScriptPracticeRequest{
			LanguageCode: "en-us",
			Results:      []curriculum.ScriptPracticeResultItem{{Symbol: "th /θ/", Category: "combinations", IsCorrect: true}},
		})
		if err != nil || enRes.MasteredCount != 1 {
			t.Fatalf("expected en-us studio save to succeed with mastered=1, got %+v err=%v", enRes, err)
		}
	})
}

func TestHTTP_ScriptProgressAndPractice(t *testing.T) {
	r, _, _ := setupCurriculumTestRouter()

	t.Run("GET without lang returns 400", func(t *testing.T) {
		req, _ := http.NewRequest(http.MethodGet, "/api/v1/curriculum/script-progress", nil)
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		if w.Code != http.StatusBadRequest {
			t.Fatalf("expected 400, got %d (%s)", w.Code, w.Body.String())
		}
	})

	t.Run("POST script-practice persists Hanzi trace and GET reflects it", func(t *testing.T) {
		payload := []byte(`{"language_code":"zh","results":[{"symbol":"人","category":"basic","is_correct":true},{"symbol":"妈","category":"tones","is_correct":true}]}`)
		req, _ := http.NewRequest(http.MethodPost, "/api/v1/curriculum/script-practice", bytes.NewBuffer(payload))
		req.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		if w.Code != http.StatusOK {
			t.Fatalf("expected 200 OK, got %d (%s)", w.Code, w.Body.String())
		}

		getReq, _ := http.NewRequest(http.MethodGet, "/api/v1/curriculum/script-progress?lang=zh", nil)
		getW := httptest.NewRecorder()
		r.ServeHTTP(getW, getReq)
		if getW.Code != http.StatusOK {
			t.Fatalf("expected 200 OK, got %d (%s)", getW.Code, getW.Body.String())
		}
		var resp struct {
			Data curriculum.ScriptProgressResponse `json:"data"`
		}
		if err := json.Unmarshal(getW.Body.Bytes(), &resp); err != nil {
			t.Fatalf("failed to decode GET script-progress: %v", err)
		}
		if resp.Data.LanguageCode != "zh" || resp.Data.TotalMastered != 2 || len(resp.Data.Items) != 2 {
			t.Fatalf("expected 2 mastered zh items, got %+v", resp.Data)
		}
	})

	t.Run("Guest preview returns 200 empty and POST returns 401", func(t *testing.T) {
		gin.SetMode(gin.TestMode)
		uc := curriculum.NewUsecase(curriculum.NewMockRepository(), language.NewMockRepository(), exercise.NewMockRepository(), user.NewMockRepository(), nil)
		h := curriculum.NewHandler(uc)
		requireAuth := func(c *gin.Context) {
			if c.GetString("userID") == "" {
				c.AbortWithStatus(http.StatusUnauthorized)
				return
			}
			c.Next()
		}
		optionalAuth := func(c *gin.Context) { c.Next() }

		guestRouter := gin.New()
		h.RegisterRoutes(guestRouter.Group("/api/v1"), requireAuth, optionalAuth)

		req, _ := http.NewRequest(http.MethodGet, "/api/v1/curriculum/script-progress?lang=zh", nil)
		w := httptest.NewRecorder()
		guestRouter.ServeHTTP(w, req)
		if w.Code != http.StatusOK {
			t.Fatalf("expected 200 OK for guest script-progress, got %d (%s)", w.Code, w.Body.String())
		}

		postReq, _ := http.NewRequest(http.MethodPost, "/api/v1/curriculum/script-practice", bytes.NewBufferString(`{"language_code":"zh","results":[{"symbol":"人","is_correct":true}]}`))
		postReq.Header.Set("Content-Type", "application/json")
		postW := httptest.NewRecorder()
		guestRouter.ServeHTTP(postW, postReq)
		if postW.Code != http.StatusUnauthorized {
			t.Fatalf("expected 401 Unauthorized for guest script-practice POST, got %d", postW.Code)
		}
	})
}
