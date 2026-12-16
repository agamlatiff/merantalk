package exercise

import "testing"

func TestCurriculumGrading(t *testing.T) {
	h := NewHelper()
	for _, tc := range []struct {
		lang, key, hint, field string
		accept                 bool
	}{
		{"fr", "bonjour", "/bɔ̃ʒuʁ/", "romaji", false},
		{"fr", "où", "ou", "romaji", false},
		{"ja", "猫", "neko", "romaji", true},
		{"zh", "你好", "ni hao", "pinyin", true},
	} {
		ex := Exercise{LanguageCode: tc.lang, ExerciseType: ExerciseTypeFreeTyping, CorrectAnswer: tc.key, Content: map[string]any{tc.field: tc.hint}}
		if !h.EvaluateExerciseAnswer(&ex, tc.key) || h.EvaluateExerciseAnswer(&ex, tc.hint) != tc.accept {
			t.Errorf("unexpected grading for %s / %s", tc.key, tc.hint)
		}
	}
	ex := Exercise{LanguageCode: "de", ExerciseType: ExerciseTypeFillBlank, CorrectAnswer: "Ich", Options: []string{"Ich", "ich"}}
	if h.EvaluateExerciseAnswer(&ex, "ich") || !h.EvaluateExerciseAnswer(&ex, "Ich") {
		t.Error("capitalization contrast lost")
	}
}

func TestLegacyPronunciationGuide(t *testing.T) {
	for _, raw := range []string{`{"phonetic_breakdown":"ha-lo"}`, `{"phonetic_breakdown":["ha-lo"]}`} {
		ex := Exercise{ExerciseType: ExerciseTypeSpeakingRepeat}
		HydrateSanitizedExerciseJSONFields(&ex, []byte(raw))
		got, ok := ex.Content["phonetic_breakdown"].([]any)
		if !ok || len(got) != 1 || got[0] != "ha-lo" {
			t.Errorf("unexpected guide %v", ex.Content)
		}
	}
}
