// Command curriculum-audit runs the permanent 2-layer Merantalk curriculum audit
// directly against PostgreSQL using the real exercise grader and sanitizer.
// Usage: go run ./cmd/curriculum-audit --lang=de [--level=A1] [--env=.env.production] [--verbose]
package main

import (
	"bufio"
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"log"
	"net/url"
	"os"
	"regexp"
	"sort"
	"strings"
	"time"
	"unicode"

	"github.com/jackc/pgx/v5"

	"merantalk/backend/internal/app/exercise"
)

type Finding struct {
	Severity string // P0, P1, P2, P3
	Category string
	Level    string
	Slug     string
	ID       string
	Detail   string
}

var (
	reNonWord    = regexp.MustCompile(`[^\p{L}\p{N}]+`)
	reMetaDouble = regexp.MustCompile(`(?i)(huruf pertama|huruf terakhir|saat mengeja kata|huruf kedua|awal kata)`)
	reCrossLang  = map[string]*regexp.Regexp{
		"de":    regexp.MustCompile(`(?i)\b(hiragana|katakana|kanji|romaji|jlpt|toefl|ielts|pinyin|hsk)\b`),
		"en-us": regexp.MustCompile(`(?i)\b(hiragana|katakana|kanji|romaji|jlpt|goethe|pinyin|hsk|delf|dalf)\b`),
		"fr":    regexp.MustCompile(`(?i)\b(hiragana|katakana|kanji|romaji|jlpt|toefl|ielts|goethe|pinyin|hsk)\b`),
		"ja":    regexp.MustCompile(`(?i)\b(toefl|ielts|goethe|pinyin|hsk|delf|dalf)\b`),
		"zh":    regexp.MustCompile(`(?i)\b(hiragana|katakana|romaji|jlpt|toefl|ielts|goethe|delf|dalf)\b`),
	}
)

func loadEnvFile(path string) map[string]string {
	m := map[string]string{}
	f, err := os.Open(path)
	if err != nil {
		return m
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		k, v, ok := strings.Cut(line, "=")
		if !ok {
			continue
		}
		k = strings.TrimSpace(k)
		v = strings.Trim(strings.TrimSpace(v), `"'`)
		m[k] = v
	}
	return m
}

func buildDSN(envPath string) string {
	env := loadEnvFile(envPath)
	get := func(k, def string) string {
		if v := os.Getenv(k); v != "" {
			return v
		}
		if v := env[k]; v != "" {
			return v
		}
		return def
	}
	host := get("DB_HOST", "localhost")
	port := get("DB_PORT", "5432")
	user := get("DB_USER", "postgres")
	pass := get("DB_PASSWORD", "")
	name := get("DB_NAME", "merantalk")
	ssl := get("DB_SSLMODE", "require")
	return fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=%s",
		url.QueryEscape(user), url.QueryEscape(pass), host, port, name, ssl)
}

func normText(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	s = reNonWord.ReplaceAllString(s, " ")
	return strings.TrimSpace(s)
}

func main() {
	lang := flag.String("lang", "", "Language code (de, en-us, ja, fr, zh)")
	level := flag.String("level", "", "Optional proficiency level code filter (e.g. A1, N5, HSK1)")
	envPath := flag.String("env", ".env.production", "Path to .env file with DB_* credentials")
	verbose := flag.Bool("verbose", false, "Print individual findings (up to 30 per category)")
	dumpPath := flag.String("dump-json", "", "Optional path to dump raw exercises, flashcards, and grammar rows as JSON")
	flag.Parse()

	if *lang == "" {
		log.Fatal("missing required --lang flag (e.g. --lang=de)")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
	defer cancel()

	conn, err := pgx.Connect(ctx, buildDSN(*envPath))
	if err != nil {
		log.Fatalf("db connect failed: %v", err)
	}
	defer conn.Close(ctx)

	var findings []Finding
	add := func(sev, cat, lvl, slug, id, detail string) {
		findings = append(findings, Finding{sev, cat, lvl, slug, id, detail})
	}

	// 1. Audit units, lessons, diagnostic exams
	stats := map[string]int{}
	auditStructure(ctx, conn, *lang, *level, stats, add)

	// 2. Audit exercises with real grader & sanitizer
	auditExercises(ctx, conn, *lang, *level, stats, add)

	// 3. Audit flashcards (intra-level & cross-level dedup)
	auditFlashcards(ctx, conn, *lang, *level, stats, add)

	// 4. Audit grammar points
	auditGrammar(ctx, conn, *lang, *level, stats, add)

	if *dumpPath != "" {
		dumpLanguageSnapshot(ctx, conn, *lang, *level, *dumpPath)
	}

	// Print summary
	scope := *lang
	if *level != "" {
		scope += " / " + *level
	}
	fmt.Printf("=== MERANTALK CURRICULUM AUDIT (%s) ===\n", scope)
	fmt.Printf("Units: %d | Lessons: %d | Exercises: %d | Flashcards: %d (%d decks) | Grammar: %d\n\n",
		stats["units"], stats["lessons"], stats["exercises"], stats["flashcards"], stats["decks"], stats["grammar"])

	bySev := map[string]int{"P0": 0, "P1": 0, "P2": 0, "P3": 0}
	byCat := map[string][]Finding{}
	for _, f := range findings {
		bySev[f.Severity]++
		key := fmt.Sprintf("[%s] %s", f.Severity, f.Category)
		byCat[key] = append(byCat[key], f)
	}

	fmt.Printf("Totals: P0=%d | P1=%d | P2=%d | P3=%d (All=%d)\n",
		bySev["P0"], bySev["P1"], bySev["P2"], bySev["P3"], len(findings))

	keys := make([]string, 0, len(byCat))
	for k := range byCat {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	for _, k := range keys {
		list := byCat[k]
		fmt.Printf("  %-48s %d\n", k, len(list))
		if *verbose {
			limit := 20
			if len(list) < limit {
				limit = len(list)
			}
			for _, f := range list[:limit] {
				fmt.Printf("    - [%s] %s (%s): %s\n", f.Level, f.Slug, f.ID, f.Detail)
			}
			if len(list) > limit {
				fmt.Printf("    ... +%d more\n", len(list)-limit)
			}
		}
	}
}

func auditStructure(ctx context.Context, conn *pgx.Conn, lang, level string, stats map[string]int, add func(string, string, string, string, string, string)) {
	// Units & diagnostic exam order
	rows, err := conn.Query(ctx, `
		SELECT pl.code, u.id::text, u.title, u.unit_type, u.order_index
		FROM units u
		JOIN proficiency_levels pl ON pl.id = u.level_id
		JOIN languages l ON l.id = pl.language_id
		WHERE l.code = $1 AND ($2 = '' OR UPPER(pl.code) = UPPER($2))
		ORDER BY pl.code, u.order_index
	`, lang, level)
	if err != nil {
		log.Fatalf("query units: %v", err)
	}
	defer rows.Close()

	type uRow struct {
		lvl, id, title, uType string
		ord                   int
	}
	byLvl := map[string][]uRow{}
	for rows.Next() {
		var r uRow
		if err := rows.Scan(&r.lvl, &r.id, &r.title, &r.uType, &r.ord); err != nil {
			log.Fatal(err)
		}
		stats["units"]++
		byLvl[r.lvl] = append(byLvl[r.lvl], r)
	}
	for lvl, list := range byLvl {
		maxOrd := -1
		for _, u := range list {
			if u.ord > maxOrd {
				maxOrd = u.ord
			}
		}
		for _, u := range list {
			if u.uType == "diagnostic_exam" && u.ord >= 0 && u.ord != maxOrd {
				add("P1", "diagnostic_exam_not_last_unit", lvl, u.title, u.id, fmt.Sprintf("order_index=%d max=%d", u.ord, maxOrd))
			}
		}
	}

	// Lessons title/short_title checks
	lRows, err := conn.Query(ctx, `
		SELECT pl.code, lsn.id::text, lsn.slug, lsn.title, COALESCE(lsn.short_title, ''), u.unit_type
		FROM lessons lsn
		JOIN units u ON u.id = lsn.unit_id
		JOIN proficiency_levels pl ON pl.id = u.level_id
		JOIN languages l ON l.id = pl.language_id
		WHERE l.code = $1 AND ($2 = '' OR UPPER(pl.code) = UPPER($2))
		ORDER BY pl.code, u.order_index, lsn.order_index
	`, lang, level)
	if err != nil {
		log.Fatalf("query lessons: %v", err)
	}
	defer lRows.Close()

	for lRows.Next() {
		var lvl, id, slug, title, shortTitle, uType string
		if err := lRows.Scan(&lvl, &id, &slug, &title, &shortTitle, &uType); err != nil {
			log.Fatal(err)
		}
		stats["lessons"]++
		if uType != "diagnostic_exam" {
			if shortTitle != "" && title != shortTitle {
				add("P2", "lesson_title_short_title_mismatch", lvl, slug, id, fmt.Sprintf("title=%q short=%q", title, shortTitle))
			}
			if len([]rune(shortTitle)) > 48 {
				add("P2", "lesson_short_title_too_long", lvl, slug, id, fmt.Sprintf("len=%d (%q)", len([]rune(shortTitle)), shortTitle))
			}
		}
	}
}

func auditExercises(ctx context.Context, conn *pgx.Conn, lang, level string, stats map[string]int, add func(string, string, string, string, string, string)) {
	rows, err := conn.Query(ctx, `
		SELECT
			pl.code, u.unit_type, lsn.slug, e.order_index,
			e.id::text, e.skill_pillar, e.exercise_type, e.prompt,
			e.content, e.correct_answer, e.acceptable_answers, e.diagnostic_rubric, e.explanation
		FROM exercises e
		JOIN lessons lsn ON lsn.id = e.lesson_id
		JOIN units u ON u.id = lsn.unit_id
		JOIN proficiency_levels pl ON pl.id = u.level_id
		JOIN languages l ON l.id = pl.language_id
		WHERE l.code = $1 AND ($2 = '' OR UPPER(pl.code) = UPPER($2))
		ORDER BY pl.code, u.order_index, lsn.order_index, e.order_index
	`, lang, level)
	if err != nil {
		log.Fatalf("query exercises: %v", err)
	}
	defer rows.Close()

	h := exercise.NewHelper()
	crossRe := reCrossLang[lang]

	examPillars := map[string]map[string]int{} // slug -> pillar -> count
	examCounts := map[string]int{}
	lcPosByUnit := map[string]map[int]int{} // level+unitPrefix -> pos -> count
	lcTotalByUnit := map[string]int{}

	for rows.Next() {
		var lvl, uType, slug, id, pillar, exType, prompt string
		var ord int
		var rawContent, rawCorrect, rawAccept, rawRubric []byte
		var expl *string
		if err := rows.Scan(&lvl, &uType, &slug, &ord, &id, &pillar, &exType, &prompt,
			&rawContent, &rawCorrect, &rawAccept, &rawRubric, &expl); err != nil {
			log.Fatal(err)
		}
		stats["exercises"]++

		if uType == "diagnostic_exam" {
			examCounts[lvl+":"+slug]++
			if examPillars[lvl+":"+slug] == nil {
				examPillars[lvl+":"+slug] = map[string]int{}
			}
			examPillars[lvl+":"+slug][pillar]++
		}

		ex := exercise.Exercise{
			ID:           id,
			LanguageCode: lang,
			SkillPillar:  pillar,
			ExerciseType: exType,
			Prompt:       prompt,
			Explanation:  expl,
			OrderIndex:   ord,
		}
		exercise.HydrateExerciseJSONFields(&ex, rawContent, rawCorrect, rawAccept, rawRubric)

		c := ex.Content
		key := ex.CorrectAnswer
		strField := func(k string) string {
			v, _ := c[k].(string)
			return v
		}

		// Sanitizer check (P0)
		pub := exercise.SanitizeExercises([]exercise.Exercise{ex})[0]
		if pub.CorrectAnswer != "" || len(pub.AcceptableAnswers) > 0 || pub.Explanation != nil || len(pub.DiagnosticRubric) > 0 {
			add("P0", "sanitizer_solution_exposed", lvl, slug, id, "solution field leaked pre-submit")
		}

		// Basic solvability (P0)
		if strings.TrimSpace(prompt) == "" {
			add("P0", "missing_prompt", lvl, slug, id, "empty prompt")
		}
		if strings.TrimSpace(key) == "" {
			add("P0", "empty_correct_answer", lvl, slug, id, "empty key")
		} else if !h.EvaluateExerciseAnswer(&ex, key) {
			add("P0", "canonical_answer_rejected", lvl, slug, id, fmt.Sprintf("key=%q rejected by grader", key))
		}
		if h.EvaluateExerciseAnswer(&ex, "zz_impossible_wrong_answer_991") {
			add("P0", "grader_accepts_garbage", lvl, slug, id, "garbage accepted")
		}

		// Cross-language leak check (P2)
		if crossRe != nil {
			joined := prompt + " " + strField("sentence_template") + " " + strField("translation")
			if expl != nil {
				joined += " " + *expl
			}
			if m := crossRe.FindString(joined); m != "" {
				add("P2", "cross_language_term_leak", lvl, slug, id, fmt.Sprintf("found %q", m))
			}
		}

		switch exType {
		case "fill_blank":
			tpl := strField("sentence_template")
			if strings.TrimSpace(tpl) == "" {
				add("P0", "fill_blank_empty_template", lvl, slug, id, "missing sentence_template")
			} else if !strings.Contains(tpl, "[blank]") && !strings.Contains(tpl, "___") && !strings.Contains(tpl, "?") {
				add("P0", "fill_blank_no_blank_marker", lvl, slug, id, fmt.Sprintf("tpl=%q", tpl))
			}
			if reMetaDouble.MatchString(tpl) {
				add("P0", "fill_blank_meta_double_or_leak", lvl, slug, id, fmt.Sprintf("tpl=%q", tpl))
			}
			// Prompt spoiler check: exact answer quoted in prompt (len >= 3)
			if len([]rune(key)) >= 3 && (strings.Contains(prompt, "'"+key+"'") || strings.Contains(prompt, `"`+key+`"`)) {
				add("P0", "fill_blank_prompt_spoiler", lvl, slug, id, fmt.Sprintf("key=%q quoted in prompt=%q", key, prompt))
			}
			// Options check
			opts, _ := c["options"].([]any)
			seen := map[string]bool{}
			foundKey := false
			var optLens []int
			correctLen := 0
			for _, o := range opts {
				s, _ := o.(string)
				ns := strings.TrimSpace(s)
				if ns == "" || seen[strings.ToLower(ns)] {
					add("P0", "fill_blank_duplicate_or_empty_option", lvl, slug, id, fmt.Sprintf("opt=%q", s))
				}
				seen[strings.ToLower(ns)] = true
				if ns == strings.TrimSpace(key) {
					foundKey = true
					correctLen = len([]rune(ns))
				} else {
					optLens = append(optLens, len([]rune(ns)))
				}
			}
			if !foundKey {
				add("P0", "fill_blank_key_not_in_options", lvl, slug, id, fmt.Sprintf("key=%q not in options", key))
			}
			if len(optLens) > 0 && !strings.Contains(slug, "kontras") {
				maxOther := 0
				for _, l := range optLens {
					if l > maxOther {
						maxOther = l
					}
				}
				if maxOther > 0 && correctLen >= maxOther+12 && float64(correctLen) > float64(maxOther)*1.8 {
					add("P3", "fill_blank_option_length_bias", lvl, slug, id, fmt.Sprintf("correct=%d maxDistractor=%d (%q)", correctLen, maxOther, key))
				}
			}

		case "listening_choice":
			if strings.TrimSpace(strField("audio_text")) == "" {
				add("P0", "listening_missing_audio_text", lvl, slug, id, "empty audio_text")
			}
			if pub.MediaURL != nil && pub.Content["audio_text"] != nil {
				add("P0", "sanitizer_listening_audio_text_exposed", lvl, slug, id, "audio_text exposed alongside media_url pre-submit")
			}
			opts, _ := c["options"].([]any)
			rawKey := exercise.ParseCorrectAnswerJSON(rawCorrect)
			seenID := map[string]bool{}
			seenTxt := map[string]bool{}
			correctIdx := -1
			correctLen := 0
			var otherLens []int
			for idx, o := range opts {
				m, ok := o.(map[string]any)
				if !ok {
					add("P0", "listening_malformed_option", lvl, slug, id, "option not object")
					continue
				}
				oid, _ := m["id"].(string)
				otxt, _ := m["text"].(string)
				if oid == "" || otxt == "" || seenID[oid] || seenTxt[strings.ToLower(strings.TrimSpace(otxt))] {
					add("P0", "listening_duplicate_or_empty_option", lvl, slug, id, fmt.Sprintf("id=%q text=%q", oid, otxt))
				}
				seenID[oid] = true
				seenTxt[strings.ToLower(strings.TrimSpace(otxt))] = true
				if oid == rawKey || strings.TrimSpace(otxt) == strings.TrimSpace(key) {
					correctIdx = idx
					correctLen = len([]rune(strings.TrimSpace(otxt)))
				} else {
					otherLens = append(otherLens, len([]rune(strings.TrimSpace(otxt))))
				}
			}
			if correctIdx < 0 {
				add("P0", "listening_key_not_in_options", lvl, slug, id, fmt.Sprintf("rawKey=%q", rawKey))
			} else {
				// Track position bias per level
				if lcPosByUnit[lvl] == nil {
					lcPosByUnit[lvl] = map[int]int{}
				}
				lcPosByUnit[lvl][correctIdx]++
				lcTotalByUnit[lvl]++
			}
			if len(otherLens) > 0 {
				maxOther := 0
				for _, l := range otherLens {
					if l > maxOther {
						maxOther = l
					}
				}
				if maxOther > 0 && correctLen >= maxOther+12 && float64(correctLen) > float64(maxOther)*1.8 {
					add("P3", "listening_option_length_bias", lvl, slug, id, fmt.Sprintf("correct=%d maxDistractor=%d", correctLen, maxOther))
				}
			}

		case "sentence_builder":
			if pub.Content["romaji"] != nil {
				add("P0", "sanitizer_sentence_builder_romaji_exposed", lvl, slug, id, "romaji exposed pre-submit")
			}
			if strings.TrimSpace(strField("target_translation")) == "" {
				add("P1", "sentence_builder_missing_target_translation", lvl, slug, id, "empty target_translation")
			}
			toksRaw, _ := c["tokens"].([]any)
			var ansTokens []string
			var rawAnsObj map[string]any
			if err := json.Unmarshal(rawCorrect, &rawAnsObj); err == nil {
				if arr, ok := rawAnsObj["tokens"].([]any); ok {
					for _, t := range arr {
						if s, ok := t.(string); ok {
							ansTokens = append(ansTokens, s)
						}
					}
				}
			}
			tokCount := map[string]int{}
			for _, t := range toksRaw {
				if s, ok := t.(string); ok {
					tokCount[s]++
				}
			}
			for _, at := range ansTokens {
				tokCount[at]--
				if tokCount[at] < 0 {
					add("P0", "sentence_builder_missing_token", lvl, slug, id, fmt.Sprintf("answer token %q missing from content.tokens", at))
				}
			}
			if len(ansTokens) > 0 && len(toksRaw) <= len(ansTokens) {
				add("P1", "sentence_builder_no_distractor", lvl, slug, id, fmt.Sprintf("tokens=%d answerTokens=%d", len(toksRaw), len(ansTokens)))
			}

		case "speaking_repeat":
			disp := strField("display_text")
			trans := strField("translation")
			if strings.TrimSpace(disp) == "" {
				add("P0", "speaking_missing_display_text", lvl, slug, id, "empty display_text")
			}
			if normText(disp) != normText(key) {
				add("P0", "speaking_display_vs_expected_mismatch", lvl, slug, id, fmt.Sprintf("display=%q expected=%q", disp, key))
			}
			if strings.TrimSpace(trans) == "" {
				add("P1", "speaking_missing_translation", lvl, slug, id, "empty translation")
			}
			if lang != "ja" && lang != "zh" && strings.TrimSpace(strField("romaji")) != "" {
				add("P2", "speaking_stale_romaji_non_cjk", lvl, slug, id, fmt.Sprintf("romaji=%q", strField("romaji")))
			}
			if uType == "diagnostic_exam" && len(ex.AcceptableAnswers) == 0 {
				add("P1", "speaking_exam_missing_acceptable_answers", lvl, slug, id, "no acceptable_answers on exam speaking")
			}

		case "free_typing":
			var rawAnsObj map[string]any
			if err := json.Unmarshal(rawCorrect, &rawAnsObj); err == nil {
				if _, hasTok := rawAnsObj["tokens"]; hasTok {
					add("P0", "free_typing_uses_sentence_builder_tokens", lvl, slug, id, "correct_answer uses tokens array instead of expected_text")
				}
			}
			if c["tokens"] != nil {
				add("P0", "free_typing_leaks_tokens", lvl, slug, id, "content.tokens present on free_typing")
			}
			if lang != "ja" && lang != "zh" && c["romaji"] != nil {
				add("P0", "free_typing_leaks_romaji", lvl, slug, id, "content.romaji present on free_typing")
			}
		}
	}

	// Diagnostic exam 4-pillar coverage check
	for k, total := range examCounts {
		lvl, slug, _ := strings.Cut(k, ":")
		pillars := examPillars[k]
		missing := []string{}
		for _, p := range []string{"reading", "listening", "writing", "speaking"} {
			if pillars[p] == 0 {
				missing = append(missing, p)
			}
		}
		if len(missing) > 0 {
			add("P1", "diagnostic_exam_missing_pillar", lvl, slug, slug, fmt.Sprintf("total=%d missing=%v counts=%v", total, missing, pillars))
		}
	}

	// Listening choice position bias per level
	for lvl, total := range lcTotalByUnit {
		if total >= 10 {
			pos0 := lcPosByUnit[lvl][0]
			pct := float64(pos0) * 100.0 / float64(total)
			if pct >= 45.0 {
				add("P3", "listening_opt1_position_bias", lvl, "level-"+lvl, lvl, fmt.Sprintf("opt_1=%d/%d (%.1f%%) dist=%v", pos0, total, pct, lcPosByUnit[lvl]))
			}
		}
	}
}

func auditFlashcards(ctx context.Context, conn *pgx.Conn, lang, level string, stats map[string]int, add func(string, string, string, string, string, string)) {
	// Always scan entire language for cross-level duplicates, then filter findings if --level is set
	rows, err := conn.Query(ctx, `
		SELECT UPPER(d.jlpt_level), COALESCE(d.slug, d.title), c.id::text, c.front_text, COALESCE(c.reading, ''), COALESCE(c.back_meaning, '')
		FROM flashcard_cards c
		JOIN flashcard_decks d ON d.id = c.deck_id
		WHERE d.language_code = $1
		ORDER BY UPPER(d.jlpt_level), COALESCE(d.slug, d.title), c.sort_order
	`, lang)
	if err != nil {
		log.Fatalf("query flashcards: %v", err)
	}
	defer rows.Close()

	decksSeen := map[string]bool{}
	seenGlobal := map[string]string{} // norm(front) -> first lvl:slug
	seenLevel := map[string]string{}  // lvl|norm(front) -> first slug

	for rows.Next() {
		var lvl, slug, id, front, reading, back string
		if err := rows.Scan(&lvl, &slug, &id, &front, &reading, &back); err != nil {
			log.Fatal(err)
		}
		inScope := level == "" || strings.EqualFold(lvl, level)
		if inScope {
			stats["flashcards"]++
			if !decksSeen[lvl+":"+slug] {
				decksSeen[lvl+":"+slug] = true
				stats["decks"]++
			}
		}
		nf := normText(front)
		if nf == "" {
			if inScope {
				add("P0", "flashcard_empty_front", lvl, slug, id, "empty front_text")
			}
			continue
		}
		if strings.TrimSpace(back) == "" && inScope {
			add("P0", "flashcard_empty_back", lvl, slug, id, fmt.Sprintf("front=%q", front))
		}
		if prev, ok := seenLevel[lvl+"|"+nf]; ok {
			if inScope {
				add("P2", "flashcard_duplicate_intra_level", lvl, slug, id, fmt.Sprintf("front=%q duplicates %s", front, prev))
			}
		} else {
			seenLevel[lvl+"|"+nf] = slug
		}
		if prev, ok := seenGlobal[nf]; ok {
			prevLvl, _, _ := strings.Cut(prev, ":")
			if prevLvl != lvl && (inScope || strings.EqualFold(prevLvl, level)) {
				add("P2", "flashcard_duplicate_cross_level", lvl, slug, id, fmt.Sprintf("front=%q also in %s", front, prev))
			}
		} else {
			seenGlobal[nf] = lvl + ":" + slug
		}
	}
}

func auditGrammar(ctx context.Context, conn *pgx.Conn, lang, level string, stats map[string]int, add func(string, string, string, string, string, string)) {
	rows, err := conn.Query(ctx, `
		SELECT pl.code, gp.id::text, gp.code, gp.title, gp.category, COALESCE(gp.explanation, ''), gp.learning_guide
		FROM grammar_points gp
		JOIN proficiency_levels pl ON pl.id = gp.level_id
		JOIN languages l ON l.id = pl.language_id
		WHERE l.code = $1 AND ($2 = '' OR UPPER(pl.code) = UPPER($2))
		ORDER BY pl.code, gp.order_index
	`, lang, level)
	if err != nil {
		log.Fatalf("query grammar_points: %v", err)
	}
	defer rows.Close()

	crossRe := reCrossLang[lang]
	analogies := map[string]string{}

	for rows.Next() {
		var lvl, id, code, title, cat, expl string
		var rawGuide []byte
		if err := rows.Scan(&lvl, &id, &code, &title, &cat, &expl, &rawGuide); err != nil {
			log.Fatal(err)
		}
		stats["grammar"]++

		var g map[string]any
		if err := json.Unmarshal(rawGuide, &g); err != nil || g == nil {
			add("P1", "grammar_invalid_learning_guide", lvl, code, id, "learning_guide null/invalid JSON")
			continue
		}

		analogy, _ := g["analogy"].(string)
		summary, _ := g["summary"].(string)
		if strings.TrimSpace(analogy) == "" && strings.TrimSpace(summary) == "" {
			add("P2", "grammar_missing_analogy_and_summary", lvl, code, id, title)
		} else if strings.TrimSpace(analogy) != "" {
			na := normText(analogy)
			if prev, ok := analogies[na]; ok {
				add("P2", "grammar_duplicate_analogy", lvl, code, id, fmt.Sprintf("same analogy as %s", prev))
			} else {
				analogies[na] = code
			}
		}

		for _, arrKey := range []string{"steps", "forms", "mistakes", "breakdowns", "quiz"} {
			arr, ok := g[arrKey].([]any)
			if !ok || len(arr) == 0 {
				add("P2", "grammar_empty_"+arrKey, lvl, code, id, title)
			}
		}

		if crossRe != nil {
			if m := crossRe.FindString(title + " " + expl + " " + string(rawGuide)); m != "" {
				add("P2", "grammar_cross_language_leak", lvl, code, id, fmt.Sprintf("found %q", m))
			}
		}
	}
}

// Keep unicode imported cleanly if extended for CJK/script checks.
var _ = unicode.IsLetter

func dumpLanguageSnapshot(ctx context.Context, conn *pgx.Conn, lang, level, outPath string) {
	type exDump struct {
		Level             string          `json:"level"`
		UnitType          string          `json:"unit_type"`
		Slug              string          `json:"slug"`
		OrderIndex        int             `json:"order_index"`
		ID                string          `json:"id"`
		SkillPillar       string          `json:"skill_pillar"`
		ExerciseType      string          `json:"exercise_type"`
		Prompt            string          `json:"prompt"`
		Content           json.RawMessage `json:"content"`
		CorrectAnswer     json.RawMessage `json:"correct_answer"`
		AcceptableAnswers json.RawMessage `json:"acceptable_answers"`
		Explanation       *string         `json:"explanation"`
	}
	type fcDump struct {
		Level        string `json:"level"`
		DeckSlug     string `json:"deck_slug"`
		DeckTitle    string `json:"deck_title"`
		ID           string `json:"id"`
		FrontText    string `json:"front_text"`
		Reading      string `json:"reading"`
		BackMeaning  string `json:"back_meaning"`
		PartOfSpeech string `json:"part_of_speech"`
	}
	type gpDump struct {
		Level         string          `json:"level"`
		ID            string          `json:"id"`
		Code          string          `json:"code"`
		Title         string          `json:"title"`
		Category      string          `json:"category"`
		Explanation   string          `json:"explanation"`
		LearningGuide json.RawMessage `json:"learning_guide"`
	}

	out := struct {
		Exercises  []exDump `json:"exercises"`
		Flashcards []fcDump `json:"flashcards"`
		Grammar    []gpDump `json:"grammar"`
	}{}

	rows, err := conn.Query(ctx, `
		SELECT pl.code, u.unit_type, lsn.slug, e.order_index,
		       e.id::text, e.skill_pillar, e.exercise_type, e.prompt,
		       e.content, e.correct_answer, COALESCE(e.acceptable_answers, '[]'::jsonb), e.explanation
		FROM exercises e
		JOIN lessons lsn ON lsn.id = e.lesson_id
		JOIN units u ON u.id = lsn.unit_id
		JOIN proficiency_levels pl ON pl.id = u.level_id
		JOIN languages l ON l.id = pl.language_id
		WHERE l.code = $1 AND ($2 = '' OR UPPER(pl.code) = UPPER($2))
		ORDER BY pl.code, u.order_index, lsn.order_index, e.order_index
	`, lang, level)
	if err != nil {
		log.Fatalf("dump exercises: %v", err)
	}
	for rows.Next() {
		var r exDump
		if err := rows.Scan(&r.Level, &r.UnitType, &r.Slug, &r.OrderIndex,
			&r.ID, &r.SkillPillar, &r.ExerciseType, &r.Prompt,
			&r.Content, &r.CorrectAnswer, &r.AcceptableAnswers, &r.Explanation); err != nil {
			log.Fatal(err)
		}
		out.Exercises = append(out.Exercises, r)
	}
	rows.Close()

	frows, err := conn.Query(ctx, `
		SELECT UPPER(d.jlpt_level), COALESCE(d.slug, d.title), d.title, c.id::text,
		       c.front_text, COALESCE(c.reading, ''), COALESCE(c.back_meaning, ''),
		       COALESCE(c.part_of_speech, '')
		FROM flashcard_cards c
		JOIN flashcard_decks d ON d.id = c.deck_id
		WHERE d.language_code = $1
		ORDER BY UPPER(d.jlpt_level), COALESCE(d.slug, d.title), c.sort_order
	`, lang)
	if err != nil {
		log.Fatalf("dump flashcards: %v", err)
	}
	for frows.Next() {
		var r fcDump
		if err := frows.Scan(&r.Level, &r.DeckSlug, &r.DeckTitle, &r.ID,
			&r.FrontText, &r.Reading, &r.BackMeaning, &r.PartOfSpeech); err != nil {
			log.Fatal(err)
		}
		out.Flashcards = append(out.Flashcards, r)
	}
	frows.Close()

	grows, err := conn.Query(ctx, `
		SELECT pl.code, gp.id::text, gp.code, gp.title, gp.category, COALESCE(gp.explanation, ''), gp.learning_guide
		FROM grammar_points gp
		JOIN proficiency_levels pl ON pl.id = gp.level_id
		JOIN languages l ON l.id = pl.language_id
		WHERE l.code = $1 AND ($2 = '' OR UPPER(pl.code) = UPPER($2))
		ORDER BY pl.code, gp.order_index
	`, lang, level)
	if err != nil {
		log.Fatalf("dump grammar: %v", err)
	}
	for grows.Next() {
		var r gpDump
		if err := grows.Scan(&r.Level, &r.ID, &r.Code, &r.Title, &r.Category, &r.Explanation, &r.LearningGuide); err != nil {
			log.Fatal(err)
		}
		out.Grammar = append(out.Grammar, r)
	}
	grows.Close()

	b, err := json.Marshal(out)
	if err != nil {
		log.Fatal(err)
	}
	if err := os.WriteFile(outPath, b, 0644); err != nil {
		log.Fatal(err)
	}
	fmt.Printf("Dumped snapshot to %s (%d exercises, %d flashcards, %d grammar)\n",
		outPath, len(out.Exercises), len(out.Flashcards), len(out.Grammar))
}
