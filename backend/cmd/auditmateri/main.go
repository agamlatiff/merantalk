// Command auditmateri checks exported curriculum rows using the actual lesson grader.
// See docs/audit-materi for the read-only SQL export. Never log user data.
package main

import (
	"bufio"
	"encoding/csv"
	"encoding/json"
	"fmt"
	"log"
	"os"
	"strconv"
	"strings"

	"merantalk/backend/internal/app/exercise"
)

func decode(raw json.RawMessage, out any) {
	if err := json.Unmarshal(raw, out); err != nil {
		log.Fatal(err)
	}
}
func main() {
	in := bufio.NewScanner(os.Stdin)
	in.Buffer(nil, 4<<20)
	out := csv.NewWriter(os.Stdout)
	out.Write([]string{"lang", "level", "lesson", "position", "id", "type", "check", "value"})
	h := exercise.NewHelper()
	counts := map[string]int{}
	for in.Scan() {
		var row []json.RawMessage
		decode(in.Bytes(), &row)
		if len(row) != 12 || string(row[0]) != `"exercise"` {
			continue
		}
		var ex exercise.Exercise
		var level, slug string
		decode(row[1], &ex.LanguageCode)
		decode(row[2], &level)
		decode(row[3], &slug)
		decode(row[5], &ex.ID)
		decode(row[6], &ex.ExerciseType)
		decode(row[7], &ex.Prompt)
		row[9] = exercise.HydrateExerciseJSONFields(&ex, row[8], row[9], row[11], nil)
		c := ex.Content
		key := ex.CorrectAnswer
		field := func(k string) string { v, _ := c[k].(string); return v }
		flag := func(kind, value string) {
			counts[kind]++
			out.Write([]string{ex.LanguageCode, level, slug, string(row[4]), ex.ID, ex.ExerciseType, kind, value})
		}
		counts["exercises"]++
		if ex.LanguageCode == "en-us" && (level == "A1" || level == "A2" || level == "B1" || level == "B2" || level == "C1" || level == "C2") {
			public := exercise.SanitizeExercises([]exercise.Exercise{ex})[0]
			if public.CorrectAnswer != "" || len(public.AcceptableAnswers) > 0 || public.Explanation != nil || len(public.DiagnosticRubric) > 0 {
				flag("solution_exposed", "")
			}
			for _, bad := range []string{"", "   ", "zz_nonexistent_answer_981"} {
				if h.EvaluateExerciseAnswer(&ex, bad) {
					flag("invalid_accepted", bad)
				}
			}
			switch ex.ExerciseType {
			case "listening_choice", "fill_blank":
				if ex.ExerciseType == "listening_choice" && (public.MediaURL == nil || public.Content["audio_text"] != nil) {
					flag("listening_exposure", "")
				}
				if ex.ExerciseType == "fill_blank" && public.Content["translation"] != nil {
					flag("translation_before_submit", "")
				}
				valid := 0
				for i, opt := range public.Options {
					if h.EvaluateExerciseAnswer(&ex, opt) {
						valid++
						counts[ex.ExerciseType+"_position_"+strconv.Itoa(i+1)]++
					}
				}
				if valid != 1 {
					flag("public_labels_accepted", strconv.Itoa(valid))
				}
			case "sentence_builder":
				if public.Content["romaji"] != nil {
					flag("phonetic_order_exposed", "")
				}
			}
		}
		if ex.ID == "" {
			flag("empty_lesson", "")
			continue
		}
		if key == "" {
			flag("empty_key", "")
		}
		if !h.EvaluateExerciseAnswer(&ex, key) {
			flag("canonical_rejected", key)
		}
		if strings.TrimSpace(ex.Prompt) == "" {
			flag("missing_prompt", "")
		}
		switch ex.ExerciseType {
		case "fill_blank", "listening_choice":
			opts, _ := c["options"].([]any)
			matches, accepted := 0, 0
			labels := map[string]bool{}
			ids := map[string]bool{}
			rawKey := exercise.ParseCorrectAnswerJSON(row[9])
			for _, o := range opts {
				id, _ := o.(string)
				label := id
				if m, ok := o.(map[string]any); ok {
					id, _ = m["id"].(string)
					label, _ = m["text"].(string)
				}
				if ids[id] || labels[label] || label == "" || id == "" {
					flag("bad_option", label)
				}
				labels[label] = true
				ids[id] = true
				if id == rawKey {
					matches++
				}
				if h.EvaluateExerciseAnswer(&ex, id) {
					accepted++
				}
				counts["options"]++
			}
			if audio := field("audio_text"); audio != "" && labels[audio] && audio != key {
				flag("audio_key_conflict", audio)
			}
			if matches != 1 || len(opts) < 2 {
				flag("bad_key", key)
			}
			if accepted != 1 {
				flag("accepted_options", strconv.Itoa(accepted))
			}
			if strings.Contains(key, "...") && strings.Count(field("sentence_template"), "[blank]") > 1 {
				flag("split_preview", key)
			}
			if ex.ExerciseType == "listening_choice" && field("audio_text") == "" {
				flag("no_audio_text", "")
			}
		case "sentence_builder":
			stock := map[string]int{}
			tokens, _ := c["tokens"].([]any)
			for _, v := range tokens {
				stock[fmt.Sprint(v)]++
			}
			var expected []string
			decode(row[9], &expected)
			if len(expected) == 0 {
				flag("empty_tokens", "")
			}
			for _, v := range expected {
				stock[v]--
				if stock[v] < 0 {
					flag("missing_token", v)
					break
				}
			}
		case "speaking_repeat":
			if !h.EvaluateExerciseAnswer(&ex, field("display_text")) {
				flag("display_rejected", field("display_text"))
			}
			if _, ok := c["phonetic_breakdown"].(string); ok {
				flag("guide_string", field("phonetic_breakdown"))
			}
		case "free_typing":
			if strings.Contains(strings.ToLower(ex.Prompt), strings.ToLower(key)) {
				flag("prompt_contains_key", key)
			}
			if strings.HasPrefix(field("translation"), "Gunakan ") {
				flag("hint_as_target", field("translation"))
			}
			if v := field("romaji"); strings.HasPrefix(v, "/") && h.EvaluateExerciseAnswer(&ex, v) {
				flag("ipa_accepted", v)
				if h.EvaluateExerciseAnswer(&ex, strings.Trim(v, "/")) {
					counts["ipa_without_slashes"]++
				}
			}
		case "writing_trace":
			v := field("target_character")
			if v == "" {
				v = field("hanzi")
			}
			if !h.EvaluateExerciseAnswer(&ex, v) {
				flag("trace_rejected", v)
			}
		default:
			flag("unknown_type", ex.ExerciseType)
		}
	}
	if err := in.Err(); err != nil {
		log.Fatal(err)
	}
	if counts["exercises"] == 0 {
		log.Fatal("empty export")
	}
	out.Flush()
	if err := out.Error(); err != nil {
		log.Fatal(err)
	}
	fmt.Fprintln(os.Stderr, counts)
}
