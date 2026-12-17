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

func TestEnglishStudentContent(t *testing.T) {
	raw := []Exercise{
		{LanguageCode: "en-us", ExerciseType: ExerciseTypeListeningChoice, Content: map[string]any{"audio_text": "America", "options": []any{map[string]any{"id": "opt_1", "text": "America"}, map[string]any{"id": "opt_2", "text": "Berlin"}}}},
		{LanguageCode: "en-us", ExerciseType: ExerciseTypeSentenceBuilder, Content: map[string]any{"romaji": "answer", "tokens": []any{"can", "I", "can"}}},
		{ID: "test", LanguageCode: "en-us", ExerciseType: ExerciseTypeFillBlank, Content: map[string]any{"options": []any{"am", "are", "is", "be"}}},
	}
	got := SanitizeExercises(raw)
	if got[0].MediaURL == nil || got[0].Content["audio_text"] != nil || raw[0].Content["audio_text"] != "America" {
		t.Fatal("listening clip or source lost")
	}
	if len(got[0].Options) != 2 || len(raw[0].Options) != 0 {
		t.Fatal("listening choices missing or modified")
	}
	for _, v := range got[0].Content["options"].([]any) {
		if v != "America" && v != "Berlin" {
			t.Fatal("ordinal ID exposed")
		}
	}
	if got[1].Content["romaji"] != nil || len(got[1].Content["tokens"].([]any)) != 3 {
		t.Fatal("token leak or loss")
	}
	for i, opt := range got[2].Content["options"].([]any) {
		if got[2].Options[i] != opt || SanitizeExercises(got)[2].Options[i] != opt {
			t.Fatal("inconsistent options")
		}
	}
}
