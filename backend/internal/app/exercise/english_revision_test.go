package exercise

import (
	"encoding/json"
	"reflect"
	"strings"
	"testing"
)

func TestEnglishRevisionParity(t *testing.T) {
	grader := NewHelper()
	types := map[string]int{}
	for id, r := range englishRevisions {
		data, err := json.Marshal(r.Original)
		if err != nil {
			t.Fatal(err)
		}
		raw := Exercise{ID: id, Prompt: r.Previous, LanguageCode: "en-us"}
		safe := raw
		HydrateExerciseJSONFields(&raw, data, nil, nil, nil)
		HydrateSanitizedExerciseJSONFields(&safe, data)
		if raw.ExerciseType != r.Kind || safe.ExerciseType != r.Kind || raw.Prompt != r.Prompt || safe.Prompt != r.Prompt || raw.CorrectAnswer == "" || !grader.EvaluateExerciseAnswer(&raw, raw.CorrectAnswer) {
			t.Fatalf("revision not loaded %s", id)
		}
		projected := SanitizeExercises([]Exercise{raw})[0]
		if !reflect.DeepEqual(projected.Content, safe.Content) || safe.CorrectAnswer != "" || safe.Explanation != nil || len(safe.AcceptableAnswers) != 0 {
			t.Fatalf("inconsistent public projection %s", id)
		}
		types[r.Kind]++
		switch r.Kind {
		case ExerciseTypeSpeakingRepeat:
			if raw.Content["display_text"] != raw.CorrectAnswer || len(strings.Fields(raw.CorrectAnswer)) >= 15 || raw.Content["translation"] == nil {
				t.Fatalf("speech mismatch %s", id)
			}
		case ExerciseTypeFreeTyping:
			if len(safe.Content) != 1 || safe.Content["target_translation"] == nil || grader.EvaluateExerciseAnswer(&raw, "I speak English.") {
				t.Fatalf("bad recall task %s", id)
			}
			for _, alt := range raw.AcceptableAnswers {
				if !grader.EvaluateExerciseAnswer(&raw, alt) {
					t.Fatalf("rejected variant %s", id)
				}
			}
		}
		edited := Exercise{ID: id, Prompt: r.Previous, LanguageCode: "en-us"}
		if _, ok := englishRevisionFor(&edited, []byte(`{"new":"editorial update"}`)); ok {
			t.Fatal("newer content overwritten")
		}
	}
	if types["free_typing"] != 14 || types["speaking_repeat"] < 200 {
		t.Fatal(types)
	}
}
