package exercise

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

type sqlReplayUnit struct {
	ID      string
	LevelID string
}

type sqlReplayExercise struct {
	ID             string
	LessonID       string
	GrammarPointID *string
	SkillPillar    string
	ExerciseType   string
	Prompt         string
	ContentRaw     string
	CorrectRaw     string
	AcceptableRaw  string
	DiagnosticRaw  string
	Explanation    string
	OrderIndex     int
}

type sqlReplayCorpus struct {
	Languages map[string]string // language_id -> code
	Levels    map[string]string // level_id -> language_id
	Units     map[string]sqlReplayUnit
	Lessons   map[string]string // lesson_id -> unit_id
	Exercises map[string]*sqlReplayExercise
}

var (
	reSQLInsertHeader = regexp.MustCompile(`(?is)^INSERT\s+INTO\s+(?:public\.)?([a-zA-Z0-9_]+)\s*(?:\(([^)]*)\))?\s*VALUES\s*`)
	reSQLUpdateHeader = regexp.MustCompile(`(?is)^UPDATE\s+(?:public\.)?([a-zA-Z0-9_]+)\s+SET\s+`)
	reSQLDeleteHeader = regexp.MustCompile(`(?is)^DELETE\s+FROM\s+(?:public\.)?([a-zA-Z0-9_]+)\s+WHERE\s+(.+)$`)
	reSQLWhereWord    = regexp.MustCompile(`(?i)^WHERE\b`)
	reSQLWhereID      = regexp.MustCompile(`(?i)\bid\s*=\s*'([^']+)'`)
	reSQLWhereFK      = regexp.MustCompile(`(?i)\b(id|lesson_id|unit_id|deck_id)\s*=\s*'([^']+)'`)
	reSQLWhereFKIn    = regexp.MustCompile(`(?is)\b(id|lesson_id|unit_id|deck_id)\s+IN\s*\(([^)]+)\)`)
	reSQLQuotedLit    = regexp.MustCompile(`'((?:''|[^'])*)'`)
	reSQLCastSuffix   = regexp.MustCompile(`(?is)::(?:jsonb|uuid|text|int|smallint|numeric|boolean|timestamptz)$`)
	reSQLJsonbSet     = regexp.MustCompile(`(?is)^jsonb_set\(\s*content\s*,\s*'\{([^}]+)\}'\s*,\s*'((?:''|[^'])*)'::jsonb\s*\)$`)
	reSQLContentWhere = regexp.MustCompile(`(?is)content->>'([^']+)'\s*=\s*'((?:''|[^'])*)'`)
	reSQLWhereLevelID = regexp.MustCompile(`(?i)level_id\s*=\s*'([^']+)'`)
	reZhPromptKeyword = regexp.MustCompile(`kata\s+'([^']+)'`)
)

func unescapeSQLString(raw string) string {
	return strings.ReplaceAll(raw, "''", "'")
}

func stripSQLLiteral(tok string) (string, bool) {
	t := strings.TrimSpace(tok)
	if strings.EqualFold(t, "NULL") {
		return "", false
	}
	t = strings.TrimSpace(reSQLCastSuffix.ReplaceAllString(t, ""))
	if len(t) >= 2 && t[0] == '\'' && t[len(t)-1] == '\'' {
		return unescapeSQLString(t[1 : len(t)-1]), true
	}
	return t, true
}

func splitSQLStatements(sqlText string) []string {
	var stmts []string
	var cur strings.Builder

	inSingleQuote := false
	inLineComment := false
	inBlockComment := false

	for i := 0; i < len(sqlText); i++ {
		ch := sqlText[i]
		var nxt byte
		if i+1 < len(sqlText) {
			nxt = sqlText[i+1]
		}

		if inLineComment {
			if ch == '\n' {
				inLineComment = false
				if cur.Len() > 0 {
					cur.WriteByte(' ')
				}
			}
			continue
		}
		if inBlockComment {
			if ch == '*' && nxt == '/' {
				inBlockComment = false
				i++
			}
			continue
		}
		if inSingleQuote {
			cur.WriteByte(ch)
			if ch == '\'' {
				if nxt == '\'' {
					cur.WriteByte('\'')
					i++
				} else {
					inSingleQuote = false
				}
			}
			continue
		}

		if ch == '-' && nxt == '-' {
			inLineComment = true
			i++
			continue
		}
		if ch == '/' && nxt == '*' {
			inBlockComment = true
			i++
			continue
		}

		switch ch {
		case '\'':
			inSingleQuote = true
			cur.WriteByte(ch)
		case ';':
			stmt := strings.TrimSpace(cur.String())
			if stmt != "" {
				stmts = append(stmts, stmt)
			}
			cur.Reset()
		case '\r', '\n':
			cur.WriteByte(' ')
		default:
			cur.WriteByte(ch)
		}
	}

	if tail := strings.TrimSpace(cur.String()); tail != "" {
		stmts = append(stmts, tail)
	}
	return stmts
}

func parseSQLInsert(stmt string) (table string, cols []string, rows [][]string, ok bool) {
	loc := reSQLInsertHeader.FindStringSubmatchIndex(stmt)
	if loc == nil {
		return "", nil, nil, false
	}
	table = strings.ToLower(stmt[loc[2]:loc[3]])
	if loc[4] >= 0 && loc[5] >= loc[4] {
		for _, c := range strings.Split(stmt[loc[4]:loc[5]], ",") {
			col := strings.ToLower(strings.Trim(strings.TrimSpace(c), `"`))
			if col != "" {
				cols = append(cols, col)
			}
		}
	}

	i := loc[1]
	n := len(stmt)
	for i < n {
		for i < n && (stmt[i] == ' ' || stmt[i] == '\t') {
			i++
		}
		if i >= n || stmt[i] != '(' {
			break
		}
		i++ // consume '('

		var args []string
		var cur strings.Builder
		inSQ := false
		depth := 0

		for i < n {
			ch := stmt[i]
			if inSQ {
				cur.WriteByte(ch)
				if ch == '\'' {
					if i+1 < n && stmt[i+1] == '\'' {
						cur.WriteByte('\'')
						i += 2
						continue
					}
					inSQ = false
				}
			} else {
				switch ch {
				case '\'':
					inSQ = true
					cur.WriteByte(ch)
				case '(', '{', '[':
					depth++
					cur.WriteByte(ch)
				case ')', '}', ']':
					if depth == 0 && ch == ')' {
						args = append(args, strings.TrimSpace(cur.String()))
						i++
						goto tupleDone
					}
					if depth > 0 {
						depth--
					}
					cur.WriteByte(ch)
				case ',':
					if depth == 0 {
						args = append(args, strings.TrimSpace(cur.String()))
						cur.Reset()
					} else {
						cur.WriteByte(ch)
					}
				default:
					cur.WriteByte(ch)
				}
			}
			i++
		}
	tupleDone:
		rows = append(rows, args)
		for i < n && (stmt[i] == ' ' || stmt[i] == '\t') {
			i++
		}
		if i < n && stmt[i] == ',' {
			i++
			continue
		}
		break
	}
	return table, cols, rows, true
}

func rowToColumnMap(cols, row, defaultCols []string) map[string]*string {
	keys := defaultCols
	if len(cols) == len(row) {
		keys = cols
	}
	out := make(map[string]*string, len(row))
	for idx, rawVal := range row {
		var key string
		if idx < len(keys) {
			key = keys[idx]
		} else {
			key = fmt.Sprintf("col_%d", idx)
		}
		if v, present := stripSQLLiteral(rawVal); present {
			valCopy := v
			out[key] = &valCopy
		} else {
			out[key] = nil
		}
	}
	return out
}

func parseSQLUpdate(stmt string) (table string, parsed map[string]*string, raw map[string]string, where string, ok bool) {
	loc := reSQLUpdateHeader.FindStringSubmatchIndex(stmt)
	if loc == nil {
		return "", nil, nil, "", false
	}
	table = strings.ToLower(stmt[loc[2]:loc[3]])

	i := loc[1]
	n := len(stmt)
	inSQ := false
	depth := 0
	wherePos := n

	for i < n {
		ch := stmt[i]
		if inSQ {
			if ch == '\'' {
				if i+1 < n && stmt[i+1] == '\'' {
					i++
				} else {
					inSQ = false
				}
			}
		} else {
			switch ch {
			case '\'':
				inSQ = true
			case '(', '{', '[':
				depth++
			case ')', '}', ']':
				if depth > 0 {
					depth--
				}
			default:
				if depth == 0 && reSQLWhereWord.MatchString(stmt[i:]) {
					wherePos = i
					goto foundWhere
				}
			}
		}
		i++
	}
foundWhere:
	setPart := strings.TrimSpace(stmt[loc[1]:wherePos])
	if wherePos+5 <= n {
		where = strings.TrimSpace(stmt[wherePos+5:])
	}

	var items []string
	var cur strings.Builder
	inSQ = false
	depth = 0
	for j := 0; j < len(setPart); j++ {
		ch := setPart[j]
		if inSQ {
			cur.WriteByte(ch)
			if ch == '\'' {
				if j+1 < len(setPart) && setPart[j+1] == '\'' {
					cur.WriteByte('\'')
					j++
				} else {
					inSQ = false
				}
			}
		} else {
			switch ch {
			case '\'':
				inSQ = true
				cur.WriteByte(ch)
			case '(', '{', '[':
				depth++
				cur.WriteByte(ch)
			case ')', '}', ']':
				if depth > 0 {
					depth--
				}
				cur.WriteByte(ch)
			case ',':
				if depth == 0 {
					items = append(items, strings.TrimSpace(cur.String()))
					cur.Reset()
				} else {
					cur.WriteByte(ch)
				}
			default:
				cur.WriteByte(ch)
			}
		}
	}
	if rem := strings.TrimSpace(cur.String()); rem != "" {
		items = append(items, rem)
	}

	parsed = make(map[string]*string, len(items))
	raw = make(map[string]string, len(items))
	for _, item := range items {
		colRaw, valRaw, hasEq := strings.Cut(item, "=")
		if !hasEq {
			continue
		}
		col := strings.ToLower(strings.Trim(strings.TrimSpace(colRaw), `"`))
		valStr := strings.TrimSpace(valRaw)
		raw[col] = valStr
		if v, present := stripSQLLiteral(valStr); present {
			valCopy := v
			parsed[col] = &valCopy
		} else {
			parsed[col] = nil
		}
	}
	return table, parsed, raw, where, true
}

func optStr(m map[string]*string, key string) string {
	if v, ok := m[key]; ok && v != nil {
		return *v
	}
	return ""
}

func applySQLReplayDelete(corpus *sqlReplayCorpus, stmt string) {
	m := reSQLDeleteHeader.FindStringSubmatch(stmt)
	if m == nil {
		return
	}
	table := strings.ToLower(m[1])
	where := m[2]

	targetsByCol := make(map[string]map[string]struct{})
	for _, match := range reSQLWhereFK.FindAllStringSubmatch(where, -1) {
		col := strings.ToLower(match[1])
		if targetsByCol[col] == nil {
			targetsByCol[col] = make(map[string]struct{})
		}
		targetsByCol[col][match[2]] = struct{}{}
	}
	for _, match := range reSQLWhereFKIn.FindAllStringSubmatch(where, -1) {
		col := strings.ToLower(match[1])
		if targetsByCol[col] == nil {
			targetsByCol[col] = make(map[string]struct{})
		}
		for _, lit := range reSQLQuotedLit.FindAllStringSubmatch(match[2], -1) {
			targetsByCol[col][unescapeSQLString(lit[1])] = struct{}{}
		}
	}

	switch table {
	case "exercises":
		if ids := targetsByCol["id"]; len(ids) > 0 {
			for id := range ids {
				delete(corpus.Exercises, id)
			}
		}
		if lids := targetsByCol["lesson_id"]; len(lids) > 0 {
			for id, ex := range corpus.Exercises {
				if _, match := lids[ex.LessonID]; match {
					delete(corpus.Exercises, id)
				}
			}
		}
	case "lessons":
		deletedLessons := make(map[string]struct{})
		if ids := targetsByCol["id"]; len(ids) > 0 {
			for id := range ids {
				deletedLessons[id] = struct{}{}
				delete(corpus.Lessons, id)
			}
		}
		if uids := targetsByCol["unit_id"]; len(uids) > 0 {
			for id, unitID := range corpus.Lessons {
				if _, match := uids[unitID]; match {
					deletedLessons[id] = struct{}{}
					delete(corpus.Lessons, id)
				}
			}
		}
		if len(deletedLessons) > 0 {
			for exID, ex := range corpus.Exercises {
				if _, match := deletedLessons[ex.LessonID]; match {
					delete(corpus.Exercises, exID)
				}
			}
		}
	case "units":
		deletedUnits := make(map[string]struct{})
		if ids := targetsByCol["id"]; len(ids) > 0 {
			for id := range ids {
				deletedUnits[id] = struct{}{}
				delete(corpus.Units, id)
			}
		}
		if len(deletedUnits) > 0 {
			deletedLessons := make(map[string]struct{})
			for lID, uID := range corpus.Lessons {
				if _, match := deletedUnits[uID]; match {
					deletedLessons[lID] = struct{}{}
					delete(corpus.Lessons, lID)
				}
			}
			for exID, ex := range corpus.Exercises {
				if _, match := deletedLessons[ex.LessonID]; match {
					delete(corpus.Exercises, exID)
				}
			}
		}
	}
}

func loadSQLMigrationCorpus(t *testing.T) *sqlReplayCorpus {
	t.Helper()

	paths, err := filepath.Glob(filepath.Join("..", "..", "..", "migrations", "*.up.sql"))
	if err != nil {
		t.Fatalf("failed to glob migration files: %v", err)
	}
	sort.Strings(paths)
	if len(paths) == 0 {
		t.Fatal("expected SQL migration files under backend/migrations")
	}

	corpus := &sqlReplayCorpus{
		Languages: make(map[string]string),
		Levels:    make(map[string]string),
		Units:     make(map[string]sqlReplayUnit),
		Lessons:   make(map[string]string),
		Exercises: make(map[string]*sqlReplayExercise, 25000),
	}

	defaultLangCols := []string{"id", "code", "name", "supported_scripts", "is_active", "created_at"}
	defaultLevelCols := []string{"id", "language_id", "code", "name", "tier", "official_exam_name", "passing_score_percent", "order_index", "created_at"}
	defaultUnitCols := []string{"id", "level_id", "title", "description", "unit_type", "order_index", "created_at"}
	defaultLessonCols := []string{"id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title"}
	defaultExCols := []string{
		"id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt",
		"content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation",
		"order_index", "created_at",
	}

	for _, path := range paths {
		rawBytes, err := os.ReadFile(path)
		if err != nil {
			t.Fatalf("failed to read %s: %v", path, err)
		}

		for _, stmt := range splitSQLStatements(string(rawBytes)) {
			upper := strings.ToUpper(stmt)
			switch {
			case strings.HasPrefix(upper, "INSERT INTO"):
				table, cols, rows, ok := parseSQLInsert(stmt)
				if !ok {
					continue
				}
				doNothing := strings.Contains(upper, "ON CONFLICT DO NOTHING")
				switch table {
				case "languages":
					for _, r := range rows {
						d := rowToColumnMap(cols, r, defaultLangCols)
						id := optStr(d, "id")
						if id != "" {
							corpus.Languages[id] = optStr(d, "code")
						}
					}
				case "proficiency_levels":
					for _, r := range rows {
						d := rowToColumnMap(cols, r, defaultLevelCols)
						id := optStr(d, "id")
						if id != "" {
							corpus.Levels[id] = optStr(d, "language_id")
						}
					}
				case "units":
					for _, r := range rows {
						d := rowToColumnMap(cols, r, defaultUnitCols)
						id := optStr(d, "id")
						if id != "" {
							corpus.Units[id] = sqlReplayUnit{ID: id, LevelID: optStr(d, "level_id")}
						}
					}
				case "lessons":
					for _, r := range rows {
						d := rowToColumnMap(cols, r, defaultLessonCols)
						id := optStr(d, "id")
						if id != "" {
							corpus.Lessons[id] = optStr(d, "unit_id")
						}
					}
				case "exercises":
					for _, r := range rows {
						d := rowToColumnMap(cols, r, defaultExCols)
						id := optStr(d, "id")
						if id == "" {
							continue
						}
						if doNothing {
							if _, exists := corpus.Exercises[id]; exists {
								continue
							}
						}
						var gpID *string
						if rawGP := optStr(d, "grammar_point_id"); rawGP != "" {
							gpID = &rawGP
						}
						ord, _ := strconv.Atoi(optStr(d, "order_index"))
						correctRaw := optStr(d, "correct_answer")
						if correctRaw == "" {
							correctRaw = "{}"
						}
						corpus.Exercises[id] = &sqlReplayExercise{
							ID:             id,
							LessonID:       optStr(d, "lesson_id"),
							GrammarPointID: gpID,
							SkillPillar:    optStr(d, "skill_pillar"),
							ExerciseType:   optStr(d, "exercise_type"),
							Prompt:         optStr(d, "prompt"),
							ContentRaw:     optStr(d, "content"),
							CorrectRaw:     correctRaw,
							AcceptableRaw:  optStr(d, "acceptable_answers"),
							DiagnosticRaw:  optStr(d, "diagnostic_rubric"),
							Explanation:    optStr(d, "explanation"),
							OrderIndex:     ord,
						}
					}
				}
			case strings.HasPrefix(upper, "UPDATE "):
				table, parsed, rawAssigns, where, ok := parseSQLUpdate(stmt)
				if !ok {
					continue
				}
				switch table {
				case "units":
					if idm := reSQLWhereID.FindStringSubmatch(where); idm != nil {
						if u, exists := corpus.Units[idm[1]]; exists {
							if v := optStr(parsed, "level_id"); v != "" {
								u.LevelID = v
								corpus.Units[idm[1]] = u
							}
						}
					}
				case "lessons":
					if idm := reSQLWhereID.FindStringSubmatch(where); idm != nil {
						if v := optStr(parsed, "unit_id"); v != "" {
							corpus.Lessons[idm[1]] = v
						} else if _, exists := corpus.Lessons[idm[1]]; !exists {
							corpus.Lessons[idm[1]] = ""
						}
					}
				case "exercises":
					if idm := reSQLWhereID.FindStringSubmatch(where); idm != nil {
						if ex, exists := corpus.Exercises[idm[1]]; exists {
							if v, ok := parsed["skill_pillar"]; ok && v != nil {
								ex.SkillPillar = *v
							}
							if v, ok := parsed["exercise_type"]; ok && v != nil {
								ex.ExerciseType = *v
							}
							if v, ok := parsed["prompt"]; ok && v != nil {
								ex.Prompt = *v
							}
							if v, ok := parsed["content"]; ok && v != nil {
								ex.ContentRaw = *v
							}
							if v, ok := parsed["correct_answer"]; ok && v != nil {
								ex.CorrectRaw = *v
							}
							if v, ok := parsed["acceptable_answers"]; ok && v != nil {
								ex.AcceptableRaw = *v
							}
							if v, ok := parsed["diagnostic_rubric"]; ok && v != nil {
								ex.DiagnosticRaw = *v
							}
							if v, ok := parsed["explanation"]; ok && v != nil {
								ex.Explanation = *v
							}
						}
						continue
					}
					if jset := reSQLJsonbSet.FindStringSubmatch(rawAssigns["content"]); jset != nil {
						jkey := strings.TrimSpace(jset[1])
						var newVal any
						if err := json.Unmarshal([]byte(unescapeSQLString(jset[2])), &newVal); err != nil {
							continue
						}
						var oldVal *string
						if om := reSQLContentWhere.FindStringSubmatch(where); om != nil && strings.TrimSpace(om[1]) == jkey {
							s := unescapeSQLString(om[2])
							oldVal = &s
						}
						var targetLvl string
						if lm := reSQLWhereLevelID.FindStringSubmatch(where); lm != nil {
							targetLvl = lm[1]
						}
						for _, ex := range corpus.Exercises {
							if targetLvl != "" {
								uID := corpus.Lessons[ex.LessonID]
								if corpus.Units[uID].LevelID != targetLvl {
									continue
								}
							}
							var cd map[string]any
							if err := json.Unmarshal([]byte(ex.ContentRaw), &cd); err != nil {
								continue
							}
							if oldVal != nil {
								curStr, isStr := cd[jkey].(string)
								if !isStr || curStr != *oldVal {
									continue
								}
							}
							cd[jkey] = newVal
							if updatedBytes, err := json.Marshal(cd); err == nil {
								ex.ContentRaw = string(updatedBytes)
							}
						}
					}
				}
			case strings.HasPrefix(upper, "DELETE FROM"):
				applySQLReplayDelete(corpus, stmt)
			}
		}
	}

	return corpus
}

func (c *sqlReplayCorpus) languageCodeForExercise(ex *sqlReplayExercise) string {
	unitID := c.Lessons[ex.LessonID]
	levelID := c.Units[unitID].LevelID
	langID := c.Levels[levelID]
	return c.Languages[langID]
}

func materializeSQLReplayExercise(corpus *sqlReplayCorpus, raw *sqlReplayExercise) Exercise {
	lessonID := raw.LessonID
	var explanation *string
	if raw.Explanation != "" {
		expCopy := raw.Explanation
		explanation = &expCopy
	}
	ex := Exercise{
		ID:             raw.ID,
		LessonID:       &lessonID,
		GrammarPointID: raw.GrammarPointID,
		LanguageCode:   corpus.languageCodeForExercise(raw),
		SkillPillar:    raw.SkillPillar,
		ExerciseType:   raw.ExerciseType,
		Prompt:         raw.Prompt,
		Explanation:    explanation,
		OrderIndex:     raw.OrderIndex,
	}
	var accBytes []byte
	if raw.AcceptableRaw != "" {
		accBytes = []byte(raw.AcceptableRaw)
	}
	var diagBytes []byte
	if raw.DiagnosticRaw != "" {
		diagBytes = []byte(raw.DiagnosticRaw)
	}
	HydrateExerciseJSONFields(&ex, []byte(raw.ContentRaw), []byte(raw.CorrectRaw), accBytes, diagBytes)
	return ex
}

func verifyExerciseCollection(t *testing.T, exercises []Exercise) {
	t.Helper()
	h := NewHelper()

	byLang := make(map[string]int)
	deUmlautChecked := 0
	jaTraceChecked := 0
	zhSpeakChecked := 0

	for i := range exercises {
		ex := &exercises[i]
		if ex.LanguageCode == "" {
			t.Errorf("exercise %s (lesson=%v) has empty LanguageCode", ex.ID, ex.LessonID)
		}
		byLang[ex.LanguageCode]++

		if strings.TrimSpace(ex.CorrectAnswer) == "" {
			t.Errorf("exercise %s (%s/%s) hydrated empty CorrectAnswer", ex.ID, ex.LanguageCode, ex.ExerciseType)
			continue
		}
		if !h.EvaluateExerciseAnswer(ex, ex.CorrectAnswer) {
			t.Errorf("EvaluateExerciseAnswer(%s %s %s) rejected its own CorrectAnswer %q",
				ex.ID, ex.LanguageCode, ex.ExerciseType, ex.CorrectAnswer)
		}
		for _, acc := range ex.AcceptableAnswers {
			if strings.TrimSpace(acc) == "" {
				continue
			}
			if !h.EvaluateExerciseAnswer(ex, acc) {
				t.Errorf("EvaluateExerciseAnswer(%s %s %s) rejected AcceptableAnswer %q",
					ex.ID, ex.LanguageCode, ex.ExerciseType, acc)
			}
		}
		if h.EvaluateExerciseAnswer(ex, "__merantalk_definitely_wrong_answer_xyz__") {
			t.Errorf("EvaluateExerciseAnswer(%s %s %s) accepted garbage wrong answer",
				ex.ID, ex.LanguageCode, ex.ExerciseType)
		}

		// Track-specific P0 integrity guards:
		switch {
		case ex.LanguageCode == "zh" && ex.ExerciseType == ExerciseTypeSpeakingRepeat:
			zhSpeakChecked++
			if kwMatch := reZhPromptKeyword.FindStringSubmatch(ex.Prompt); kwMatch != nil {
				kw := strings.TrimSpace(kwMatch[1])
				disp, _ := ex.Content["display_text"].(string)
				aud, _ := ex.Content["audio_text"].(string)
				if kw != "" && !strings.Contains(disp, kw) && !strings.Contains(aud, kw) && !strings.Contains(ex.CorrectAnswer, kw) {
					t.Errorf("zh speaking_repeat %s asks for keyword %q not found in display_text=%q / correct_answer=%q",
						ex.ID, kw, disp, ex.CorrectAnswer)
				}
			}

		case ex.LanguageCode == "ja" && ex.ExerciseType == ExerciseTypeWritingTrace:
			jaTraceChecked++
			strokes, ok := ex.Content["expected_strokes"].(float64)
			if !ok || strokes <= 0 {
				t.Errorf("ja writing_trace %s (%q) missing positive expected_strokes in content", ex.ID, ex.CorrectAnswer)
			}

		case ex.LanguageCode == "de" && (ex.ExerciseType == ExerciseTypeSpeakingRepeat || ex.ExerciseType == ExerciseTypeFreeTyping):
			if strings.ContainsAny(ex.CorrectAnswer, "äöüÄÖÜß") {
				deUmlautChecked++
				folded := foldGermanOrthography(ex.CorrectAnswer)
				if !h.EvaluateExerciseAnswer(ex, folded) {
					t.Errorf("German orthography fallback failed for %s: %q -> %q", ex.ID, ex.CorrectAnswer, folded)
				}
			}
		}
	}

	for _, expectedLang := range []string{"ja", "zh", "en-us", "de", "fr"} {
		if byLang[expectedLang] == 0 {
			t.Errorf("expected seeded exercises for track %q, got 0", expectedLang)
		}
	}
	t.Logf("Verified %d total exercises across tracks=%v (zh_speaking=%d, ja_writing_trace=%d, de_umlaut_folded=%d)",
		len(exercises), byLang, zhSpeakChecked, jaTraceChecked, deUmlautChecked)
}

func TestSQLCorpusEvaluationAndIntegrity(t *testing.T) {
	corpus := loadSQLMigrationCorpus(t)
	if len(corpus.Exercises) < 21000 {
		t.Fatalf("expected >= 21000 exercises in replayed SQL corpus, got %d", len(corpus.Exercises))
	}

	exercises := make([]Exercise, 0, len(corpus.Exercises))
	for _, raw := range corpus.Exercises {
		exercises = append(exercises, materializeSQLReplayExercise(corpus, raw))
	}
	sort.Slice(exercises, func(i, j int) bool { return exercises[i].ID < exercises[j].ID })

	verifyExerciseCollection(t, exercises)
	verifyEnUSA1CorpusIntegrity(t, corpus, exercises)
}

func verifyEnUSA1CorpusIntegrity(t *testing.T, corpus *sqlReplayCorpus, exercises []Exercise) {
	t.Helper()
	const enUSA1LevelID = "e1000001-0000-4000-8000-000000000001"

	var a1Raw []Exercise
	for _, ex := range exercises {
		if ex.LanguageCode != "en-us" || ex.LessonID == nil {
			continue
		}
		unitID := corpus.Lessons[*ex.LessonID]
		if corpus.Units[unitID].LevelID != enUSA1LevelID {
			continue
		}
		a1Raw = append(a1Raw, ex)

		switch ex.ExerciseType {
		case ExerciseTypeFillBlank:
			tmpl, _ := ex.Content["sentence_template"].(string)
			blanks := strings.Count(tmpl, "[blank]") + strings.Count(tmpl, "___")
			if blanks > 1 {
				t.Errorf("en-us A1 fill_blank %s has %d blank slots in template %q", ex.ID, blanks, tmpl)
			}
			tr, _ := ex.Content["translation"].(string)
			if tr != "" && isFillBlankTranslationSpoilerForLanguage(tr, ex.CorrectAnswer, ex.Content, "en-us") {
				t.Errorf("en-us A1 fill_blank %s still leaks answer %q in SQL translation %q", ex.ID, ex.CorrectAnswer, tr)
			}
		case ExerciseTypeSentenceBuilder, ExerciseTypeSpeakingRepeat:
			romaji, _ := ex.Content["romaji"].(string)
			romaji = strings.TrimSpace(romaji)
			if romaji != "" && (!strings.HasPrefix(romaji, "/") || !strings.HasSuffix(romaji, "/") || len(romaji) <= 2) {
				t.Errorf("en-us A1 %s %s has non-IPA romaji %q", ex.ExerciseType, ex.ID, romaji)
			}
			if ex.ExerciseType == ExerciseTypeSpeakingRepeat {
				if pb, exists := ex.Content["phonetic_breakdown"]; exists {
					if _, isList := pb.([]any); !isList {
						t.Errorf("en-us A1 speaking_repeat %s phonetic_breakdown is %T, want []any", ex.ID, pb)
					}
				}
			}
		}
	}

	if len(a1Raw) < 1900 {
		t.Fatalf("expected >= 1900 en-us A1 exercises, got %d", len(a1Raw))
	}

	// Ensure runtime SanitizeExercises keeps clean A1 fill_blank translations intact while stripping zero false positives.
	sanitized := SanitizeExercises(a1Raw)
	for i := range a1Raw {
		if a1Raw[i].ExerciseType != ExerciseTypeFillBlank {
			continue
		}
		beforeTr, _ := a1Raw[i].Content["translation"].(string)
		afterTr, _ := sanitized[i].Content["translation"].(string)
		if beforeTr != "" && afterTr == "" {
			t.Errorf("en-us A1 fill_blank %s translation was stripped at runtime (sel=%q, tr=%q)",
				a1Raw[i].ID, a1Raw[i].CorrectAnswer, beforeTr)
		}
	}
	t.Logf("Verified en-us A1 integrity across %d exercises (0 multi-blanks, 0 non-IPA romaji leaks, 0 SQL spoiler leaks)", len(a1Raw))
}

func TestLivePostgresMigrationsAndCorpusEval(t *testing.T) {
	dbURL := strings.TrimSpace(os.Getenv("MERANTALK_TEST_DB_URL"))
	if dbURL == "" {
		t.Skip("MERANTALK_TEST_DB_URL not set; skipping live PostgreSQL corpus verification")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
	defer cancel()

	pool, err := pgxpool.New(ctx, dbURL)
	if err != nil {
		t.Fatalf("failed to connect to MERANTALK_TEST_DB_URL: %v", err)
	}
	defer pool.Close()

	query := "SELECT " + prefixedExerciseSelectColumns + " FROM exercises e " + exerciseLanguageJoinSQL + " ORDER BY e.id"
	rows, err := pool.Query(ctx, query)
	if err != nil {
		t.Fatalf("failed to query live Postgres exercises: %v", err)
	}
	defer rows.Close()

	dbExercises, err := scanExerciseRows(rows, 22000, "live_postgres_corpus_eval")
	if err != nil {
		t.Fatalf("failed to scan live Postgres exercises: %v", err)
	}

	sqlCorpus := loadSQLMigrationCorpus(t)
	if len(dbExercises) != len(sqlCorpus.Exercises) {
		t.Fatalf("drift between live Postgres exercises (%d) and pure-Go SQL corpus (%d)",
			len(dbExercises), len(sqlCorpus.Exercises))
	}

	var dbUnits, dbLessons int
	if err := pool.QueryRow(ctx, "SELECT COUNT(*) FROM units").Scan(&dbUnits); err != nil {
		t.Fatalf("failed to count units in live Postgres: %v", err)
	}
	if err := pool.QueryRow(ctx, "SELECT COUNT(*) FROM lessons").Scan(&dbLessons); err != nil {
		t.Fatalf("failed to count lessons in live Postgres: %v", err)
	}
	if dbUnits != len(sqlCorpus.Units) || dbLessons != len(sqlCorpus.Lessons) {
		t.Fatalf("unit/lesson count drift between Postgres (units=%d, lessons=%d) and SQL corpus (units=%d, lessons=%d)",
			dbUnits, dbLessons, len(sqlCorpus.Units), len(sqlCorpus.Lessons))
	}

	verifyExerciseCollection(t, dbExercises)
}
