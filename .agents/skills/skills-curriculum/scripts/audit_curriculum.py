#!/usr/bin/env python3
"""Automated curriculum consistency & quality auditor for Merantalk.

Subcommands:
1. audit-sql      : Stateful replay across multi-line & multi-row .up.sql files,
                    .down.sql pairing, SQL constraints, 4-pillar exercise JSON payloads,
                    duplicate prompt detection, flashcard deck/card checks,
                    unit exam order, metadata leaks, title===short_title, and jargon.
2. audit-intros   : Quoted JSON or unquoted TS LessonIntroDeck files, item fields,
                    zeroBeginnerGuide on Lesson 1, and --sql-files slug/headline sync.
3. audit-ui-copy  : Shared frontend UI files for cross-track label leaks (TOEFL/JLPT/N5).
4. audit-snapshot : Live DB exported JSON snapshot parity across languages & levels.
"""

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

ALLOWED_GP_CATEGORIES = frozenset({
    "tense",
    "conjugation",
    "particle",
    "honorific",
    "sentence_pattern",
})

ALLOWED_SKILL_PILLARS = frozenset({
    "reading",
    "listening",
    "writing",
    "speaking",
})

ALLOWED_EXERCISE_TYPES = frozenset({
    "sentence_builder",
    "fill_blank",
    "listening_choice",
    "speaking_repeat",
    "dialogue_roleplay",
    "writing_trace",
    "free_typing",
})

ALLOWED_UNIT_TYPES = frozenset({
    "curriculum",
    "diagnostic_exam",
})

MAX_SHORT_TITLE_CHARS = 48
MAX_TITLE_CHARS = 100
MAX_GP_CODE_CHARS = 30

CEFR_FLASHCARD_CATEGORIES = frozenset({
    "daily",
    "work_study",
    "phrasal_idioms",
    "academic_goethe",
    "academic_toefl",
    "academic_delf",
})

HSK_FLASHCARD_CATEGORIES = frozenset({
    "daily",
    "work_study",
    "pinyin_radicals",
    "academic_hsk",
})

JA_FLASHCARD_UI_CATEGORIES = frozenset({
    "hiragana",
    "katakana",
    "kanji",
    "vocab",
})

TRADITIONAL_ONLY_HANZI_RE = re.compile(
    r"[學習國體這裡個為發開關問語說讀寫聽見觀買賣車門東張紅藍綠書電氣愛對錯歡麼誰讓給錢點時條塊隻雙兩進還遠邊嗎請謝飛魚鳥貓歲飯館醫機號現話覺會認識]"
)
PINYIN_SLASH_WRAP_RE = re.compile(r"^\s*/[^/]+/\s*$")
PINYIN_TONE_MARK_RE = re.compile(r"[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]")
HANZI_CHAR_RE = re.compile(r"[\u4e00-\u9fff]")

STIFF_TITLE_PREFIX_RE = re.compile(
    r"^(?:Kosakata|Struktur|Menyimak|Pola Kalimat|Latihan|Tes Akhir|Lesson|Unit)\b",
    re.IGNORECASE,
)

GRAMMAR_JARGON_RE = re.compile(
    r"\b(?:Akkusativ|Dativ|Nominativ|Genitiv|Präsens|Präteritum|Perfekt|Plusquamperfekt|"
    r"Konjunktiv|Imperativ|Trennbare Verben|Wechselpräpositionen|Negasi|Konjugasi|"
    r"Verb-Zweit-Stellung|Deklination|Kausal|Konzessiv|sein\s*&\s*haben)\b",
    re.IGNORECASE,
)

MAX_GOAL_TITLE_WORDS = 7

KNOWN_LEVEL_CODE_BY_ID: dict[str, str] = {
    "d3829947-c82f-4cd2-a626-98b61e36d4ff": "A1",
    "f8410743-c289-4c3c-8216-274c2812f63a": "A2",
    "d8f526af-1c4c-4553-8c8e-37e5d39e78b8": "B1",
    "336bea77-79f1-463a-95b5-6afba4ed0191": "B2",
    "844b428c-2878-47a4-bbfb-2d63ea488fe8": "C1",
    "d9000001-0000-4000-8000-000000000006": "C2",
    "e1000001-0000-4000-8000-000000000001": "A1",
    "e1000001-0000-4000-8000-000000000002": "A2",
    "e1000001-0000-4000-8000-000000000003": "B1",
    "e1000001-0000-4000-8000-000000000004": "B2",
    "e1000001-0000-4000-8000-000000000005": "C1",
    "e1000001-0000-4000-8000-000000000006": "C2",
    "a198e0df-4b39-48dc-84e5-9a99f2fd4cb8": "HSK1",
    "ba74c69f-02aa-4b97-96ba-b529d95141d5": "HSK2",
    "6ab46929-480d-4d12-af4a-5dbeededcef7": "HSK3",
    "519a0338-f5c6-4bab-9cb8-ad11cbd4c178": "HSK4",
    "78103873-45ab-4c5e-8545-6671ca7f0a57": "HSK5",
    "40017629-0c51-4d2c-991f-3e305ce13264": "HSK6",
    "05ea0cc2-ebc1-4335-9f4b-3ff2d6c65a81": "A1",
    "2e422340-bdce-40c9-b3fc-df8d40ba192e": "A2",
    "41400785-87a0-40d8-b372-377ef20f15d0": "B1",
    "f5bdc132-2f23-4cc4-ab00-35824aec8e6d": "B2",
    "77735785-c5b9-47e5-90ed-26b52b98a06d": "C1",
    "f9000001-0000-4000-8000-000000000006": "C2",
}

CEFR_ADVANCED_LEVELS = frozenset({"B2", "C1", "C2", "B2–C2"})

EN_ID_META_TPL_RE = re.compile(
    r"\b(yang|adalah|pada|kata|huruf|bunyi|akhiran|dipakai|karena|saat|kalimat|tetapi|"
    r"pilihan|arti|makna|tamu|pengumuman|ketika|bila|jika|sebelum|sesudah|antara|tentang|"
    r"dalam|untuk|dengan|atau|tidak|bukan|berarti|sebaiknya|seharusnya|paling|cocok|tepat|"
    r"benarnya|cenderung|diucapkan|dibaca|disebut|jatuh|menjadi|memakai)\b",
    re.IGNORECASE,
)

ZH_STARTER_RECYCLED_HANZI = frozenset({
    "山", "口", "日", "月", "水", "火", "木", "田", "门", "马",
    "车", "书", "万", "方", "上", "下", "中", "大", "小", "人",
})
ZH_ADVANCED_TRACE_LEVELS = frozenset({"HSK2", "HSK3", "HSK4", "HSK5", "HSK6"})


def write_report(output_path: str, payload: dict) -> None:
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def _parse_sql_string(raw: str) -> str:
    return raw.replace("''", "'")


def _split_sql_statements(text: str) -> list[tuple[int, str]]:
    """Splits full SQL text into (start_line, statement) tuples, handling multi-line SQL,
    line comments (--), block comments (/* */), and single-quoted strings with '' escapes.
    """
    stmts: list[tuple[int, str]] = []
    cur: list[str] = []
    in_sq = False
    in_line_comment = False
    in_block_comment = False
    line_no = 1
    stmt_start_line = 1
    i = 0
    n = len(text)

    while i < n:
        ch = text[i]
        nxt = text[i + 1] if i + 1 < n else ""

        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
                line_no += 1
                if cur:
                    cur.append(" ")
            i += 1
            continue

        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
                continue
            if ch == "\n":
                line_no += 1
            i += 1
            continue

        if in_sq:
            cur.append(ch)
            if ch == "\n":
                line_no += 1
            elif ch == "'":
                if nxt == "'":
                    cur.append("'")
                    i += 1
                else:
                    in_sq = False
            i += 1
            continue

        # Not inside comment or string
        if ch == "-" and nxt == "-":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue

        if not cur or all(c.isspace() for c in cur):
            if not ch.isspace():
                stmt_start_line = line_no

        if ch == "'":
            in_sq = True
            cur.append(ch)
        elif ch == ";":
            stmt = "".join(cur).strip()
            if stmt:
                stmts.append((stmt_start_line, stmt))
            cur = []
        else:
            if ch == "\n":
                line_no += 1
                cur.append(" ")
            else:
                cur.append(ch)
        i += 1

    trailing = "".join(cur).strip()
    if trailing:
        stmts.append((stmt_start_line, trailing))
    return stmts


def _extract_insert_columns_and_rows(stmt: str) -> tuple[str | None, list[str], list[list[str]]]:
    """Parses `INSERT INTO table (c1, c2, ...) VALUES (...), (...) [ON CONFLICT ...]`."""
    header_m = re.match(
        r"INSERT\s+INTO\s+(?:public\.)?([a-zA-Z0-9_]+)\s*(?:\(([^)]*)\))?\s*VALUES\s*",
        stmt,
        re.IGNORECASE,
    )
    if not header_m:
        return None, [], []

    table = header_m.group(1).lower()
    raw_cols = header_m.group(2) or ""
    cols = [c.strip().strip('"').lower() for c in raw_cols.split(",") if c.strip()]

    # Scan tuples starting at header_m.end()
    i = header_m.end()
    n = len(stmt)
    rows: list[list[str]] = []

    while i < n:
        while i < n and stmt[i].isspace():
            i += 1
        if i >= n or stmt[i] != "(":
            break
        i += 1  # consume '('
        args: list[str] = []
        cur: list[str] = []
        in_sq = False
        depth = 0

        while i < n:
            ch = stmt[i]
            if in_sq:
                cur.append(ch)
                if ch == "'":
                    if i + 1 < n and stmt[i + 1] == "'":
                        cur.append("'")
                        i += 1
                    else:
                        in_sq = False
            else:
                if ch == "'":
                    in_sq = True
                    cur.append(ch)
                elif ch in ("(", "{", "["):
                    depth += 1
                    cur.append(ch)
                elif ch in (")", "}", "]"):
                    if depth == 0 and ch == ")":
                        args.append("".join(cur).strip())
                        i += 1
                        break
                    depth = max(0, depth - 1)
                    cur.append(ch)
                elif ch == "," and depth == 0:
                    args.append("".join(cur).strip())
                    cur = []
                else:
                    cur.append(ch)
            i += 1

        if args:
            rows.append(args)

        while i < n and stmt[i].isspace():
            i += 1
        if i < n and stmt[i] == ",":
            i += 1
            continue
        break  # Reached ON CONFLICT or end

    return table, cols, rows


def _strip_sql_literal(tok: str) -> str | None:
    t = tok.strip()
    if t.upper() == "NULL":
        return None
    if t.lower().endswith("::jsonb") or t.lower().endswith("::uuid"):
        t = re.sub(r"::(?:jsonb|uuid|text|int|smallint|numeric)$", "", t, flags=re.IGNORECASE).strip()
    if len(t) >= 2 and t[0] == "'" and t[-1] == "'":
        return _parse_sql_string(t[1:-1])
    return t


def _row_to_dict(cols: list[str], row: list[str], default_cols: list[str]) -> dict[str, str | None]:
    keys = cols if cols and len(cols) == len(row) else default_cols
    result: dict[str, str | None] = {}
    for idx, val in enumerate(row):
        key = keys[idx] if idx < len(keys) else f"col_{idx}"
        result[key] = _strip_sql_literal(val)
    return result


def _parse_update_statement(stmt: str) -> tuple[str | None, dict[str, str | None], dict[str, str], str]:
    """Parses `UPDATE table SET c1 = v1, ... WHERE ...` quote- and paren-safely.

    Returns (table, parsed_literal_assignments, raw_assignments, where_clause).
    """
    m = re.match(r"UPDATE\s+(?:public\.)?([a-zA-Z0-9_]+)\s+SET\s+", stmt, re.IGNORECASE)
    if not m:
        return None, {}, {}, ""

    table = m.group(1).lower()
    i = m.end()
    n = len(stmt)
    in_sq = False
    depth = 0
    where_pos = n

    while i < n:
        ch = stmt[i]
        if in_sq:
            if ch == "'":
                if i + 1 < n and stmt[i + 1] == "'":
                    i += 1
                else:
                    in_sq = False
        else:
            if ch == "'":
                in_sq = True
            elif ch in ("(", "{", "["):
                depth += 1
            elif ch in (")", "}", "]"):
                depth = max(0, depth - 1)
            elif depth == 0 and re.match(r"\bWHERE\b", stmt[i:], re.IGNORECASE):
                where_pos = i
                break
        i += 1

    set_part = stmt[m.end():where_pos].strip()
    where_part = stmt[where_pos + 5:].strip() if where_pos < n else ""

    # Split top-level commas in SET clause
    items: list[str] = []
    cur: list[str] = []
    in_sq = False
    depth = 0
    j = 0
    while j < len(set_part):
        ch = set_part[j]
        if in_sq:
            cur.append(ch)
            if ch == "'":
                if j + 1 < len(set_part) and set_part[j + 1] == "'":
                    cur.append("'")
                    j += 1
                else:
                    in_sq = False
        else:
            if ch == "'":
                in_sq = True
                cur.append(ch)
            elif ch in ("(", "{", "["):
                depth += 1
                cur.append(ch)
            elif ch in (")", "}", "]"):
                depth = max(0, depth - 1)
                cur.append(ch)
            elif ch == "," and depth == 0:
                items.append("".join(cur).strip())
                cur = []
            else:
                cur.append(ch)
        j += 1
    if cur:
        items.append("".join(cur).strip())

    parsed: dict[str, str | None] = {}
    raw: dict[str, str] = {}
    for item in items:
        if "=" not in item:
            continue
        col_raw, val_raw = item.split("=", 1)
        col = col_raw.strip().strip('"').lower()
        val_s = val_raw.strip()
        raw[col] = val_s
        parsed[col] = _strip_sql_literal(val_s)

    return table, parsed, raw, where_part


def _strip_quoted_sql_literal(tok: str) -> str | None:
    t = re.sub(r"::(?:jsonb|uuid|text|int|smallint|numeric)\b", "", tok.strip(), flags=re.IGNORECASE).strip()
    if len(t) >= 2 and t[0] == "'" and t[-1] == "'":
        return _parse_sql_string(t[1:-1])
    return None


def _split_sql_fn_args(inner: str) -> list[str]:
    args: list[str] = []
    cur: list[str] = []
    in_sq = False
    depth = 0
    i = 0
    n = len(inner)
    while i < n:
        ch = inner[i]
        if in_sq:
            cur.append(ch)
            if ch == "'":
                if i + 1 < n and inner[i + 1] == "'":
                    cur.append("'")
                    i += 1
                else:
                    in_sq = False
        else:
            if ch == "'":
                in_sq = True
                cur.append(ch)
            elif ch in ("(", "{", "["):
                depth += 1
                cur.append(ch)
            elif ch in (")", "}", "]"):
                depth = max(0, depth - 1)
                cur.append(ch)
            elif ch == "," and depth == 0:
                args.append("".join(cur).strip())
                cur = []
            else:
                cur.append(ch)
        i += 1
    if cur:
        args.append("".join(cur).strip())
    return args


def _eval_sql_replace_expr(expr: str, col_name: str, current_val: str) -> str | None:
    t = re.sub(r"(?:::(?:jsonb|uuid|text|varchar))+$", "", expr.strip(), flags=re.IGNORECASE).strip()
    if t.lower() == col_name.lower():
        return current_val
    m = re.match(r"replace\s*\((.*)\)$", t, re.IGNORECASE | re.DOTALL)
    if not m:
        return None
    args = _split_sql_fn_args(m.group(1))
    if len(args) != 3:
        return None
    base_val = _eval_sql_replace_expr(args[0], col_name, current_val)
    if base_val is None:
        return None
    old_lit = _strip_quoted_sql_literal(args[1])
    new_lit = _strip_quoted_sql_literal(args[2])
    if old_lit is None or new_lit is None:
        return None
    return base_val.replace(old_lit, new_lit)


def _apply_where_id_update(
    state_dict: dict[str, dict],
    assignments: dict[str, str | None],
    where_clause: str,
    col_map: dict[str, str],
    raw_path: str,
    line_no: int,
    int_fields: frozenset[str] = frozenset({"order_index"}),
    create_if_missing: bool = False,
    raw_assignments: dict[str, str] | None = None,
) -> bool:
    """Applies WHERE id = '...' (or WHERE code = '...') updates cleanly to a state table."""
    id_m = re.search(r"\bid\s*=\s*'([^']+)'", where_clause, re.IGNORECASE)
    if not id_m:
        return False

    key = id_m.group(1)
    if key not in state_dict:
        if not create_if_missing:
            return False
        state_dict[key] = {
            "id": key,
            "unit_id": "",
            "slug": key,
            "title": "",
            "short_title": "",
            "order_index": 0,
            "file": raw_path,
            "line": line_no,
        }

    entry = state_dict[key]
    for sql_col, state_key in col_map.items():
        if sql_col in assignments and assignments[sql_col] is not None:
            raw_expr = (raw_assignments or {}).get(sql_col, "")
            if raw_expr.strip().lower().startswith("replace("):
                replaced = _eval_sql_replace_expr(raw_expr, sql_col, str(entry.get(state_key, "")))
                if replaced is not None:
                    entry[state_key] = replaced
                continue
            val = assignments[sql_col]
            if state_key in int_fields:
                try:
                    entry[state_key] = int(str(val))
                except ValueError:
                    pass
            else:
                entry[state_key] = val
    entry["file"] = raw_path
    entry["line"] = line_no
    return True


def _apply_delete_stmt(stmt: str, table_stores: dict[str, dict[str, dict]]) -> None:
    """Replays `DELETE FROM table WHERE id|lesson_id|unit_id|deck_id = '...'` or `IN (...)`."""
    m = re.match(r"DELETE\s+FROM\s+(?:public\.)?([a-zA-Z0-9_]+)\s+WHERE\s+(.+)$", stmt, re.IGNORECASE)
    if not m:
        return
    table = m.group(1).lower()
    where = m.group(2)
    store = table_stores.get(table)
    if store is None:
        return

    fk_by_table = {
        "exercises": "lesson_id",
        "lessons": "unit_id",
        "flashcard_cards": "deck_id",
    }
    cols_to_check = ["id"] + ([fk_by_table[table]] if table in fk_by_table else [])

    for col in cols_to_check:
        single_m = re.search(rf"\b{col}\s*=\s*'([^']+)'", where, re.IGNORECASE)
        in_m = re.search(rf"\b{col}\s+IN\s*\(([^)]+)\)", where, re.IGNORECASE)
        target_vals: set[str] = set()
        if single_m:
            target_vals.add(single_m.group(1))
        if in_m:
            target_vals.update(re.findall(r"'([^']+)'", in_m.group(1)))
        if not target_vals:
            continue
        if col == "id":
            for item_id in target_vals:
                store.pop(item_id, None)
        else:
            for item_id in [k for k, v in store.items() if v.get(col) in target_vals]:
                store.pop(item_id, None)
        return


def _infer_exercise_level(
    ex: dict,
    lessons_state: dict[str, dict],
    units_state: dict[str, dict],
    levels_state: dict[str, dict],
) -> str:
    """Infers CEFR/JLPT/HSK level code for an exercise from lesson slug, unit level_id, titles, or filename."""
    les = lessons_state.get(ex.get("lesson_id", ""), {})
    slug = str(les.get("slug", "")).lower()
    slug_m = re.search(r"(?:^|-)(a1|a2|b1|b2|c1|c2|n5|n4|n3|n2|n1|hsk[1-6])(?:-|$)", slug)
    if slug_m:
        return slug_m.group(1).upper()

    unit = units_state.get(les.get("unit_id", ""), {})
    lvl_id = str(unit.get("level_id", ""))
    if lvl_id in levels_state:
        code = str(levels_state[lvl_id].get("code", "")).upper()
        if code:
            return code
    if lvl_id in KNOWN_LEVEL_CODE_BY_ID:
        return KNOWN_LEVEL_CODE_BY_ID[lvl_id]

    for title in (str(unit.get("title", "")), str(les.get("title", "")), str(ex.get("prompt", ""))):
        t_m = re.search(r"\b(B2–C2|B2-C2|A1|A2|B1|B2|C1|C2|N5|N4|N3|N2|N1|HSK[1-6])\b", title, re.IGNORECASE)
        if t_m:
            return t_m.group(1).upper().replace("-", "–")

    fname = str(ex.get("file", "")).lower()
    if "b2_c2" in fname or "b2-c2" in fname:
        return "B2–C2"
    f_m = re.search(r"(?:_|-)((?:a1|a2|b1|b2|c1|c2|n5|n4|n3|n2|n1|hsk[1-6]))(?:_|.)", fname)
    if f_m:
        return f_m.group(1).upper()
    return ""


def _infer_exercise_lang(
    ex: dict,
    lessons_state: dict[str, dict],
    units_state: dict[str, dict],
    levels_state: dict[str, dict],
    langs_state: dict[str, str],
    fallback_lang: str,
) -> str:
    """Infers true track language code from unit/level/language foreign keys or slug fallback."""
    les = lessons_state.get(ex.get("lesson_id", ""), {})
    unit = units_state.get(les.get("unit_id", ""), {})
    lvl = levels_state.get(str(unit.get("level_id", "")), {})
    lang_id = str(lvl.get("language_id", ""))
    if lang_id and lang_id in langs_state:
        return langs_state[lang_id].lower()
    lvl_code = str(lvl.get("code", "")).upper() or _infer_exercise_level(ex, lessons_state, units_state, levels_state)
    if lvl_code.startswith("HSK"):
        return "zh"
    if re.match(r"^N[1-5]$", lvl_code):
        return "ja"
    slug = str(les.get("slug", "")).lower()
    if slug.startswith(("zh-", "fr-", "de-", "en-")):
        return "en-us" if slug.startswith("en-") else slug.split("-", 1)[0]
    if re.match(r"^n[1-5]-", slug):
        return "ja"
    return fallback_lang.lower()


def _validate_exercise_json(
    ex_id: str,
    ex_type: str,
    pillar: str,
    prompt: str,
    content: dict,
    answer: object,
    file_ref: str,
    line_no: int,
    errors: list[dict],
    warnings: list[dict],
) -> None:
    if pillar not in ALLOWED_SKILL_PILLARS:
        errors.append({
            "rule": "skill_pillar_check",
            "file": file_ref,
            "line": line_no,
            "id": ex_id,
            "value": pillar,
            "message": f"Invalid skill_pillar '{pillar}'",
        })
    if ex_type not in ALLOWED_EXERCISE_TYPES:
        errors.append({
            "rule": "exercise_type_check",
            "file": file_ref,
            "line": line_no,
            "id": ex_id,
            "value": ex_type,
            "message": f"Invalid exercise_type '{ex_type}'; allowed: {sorted(ALLOWED_EXERCISE_TYPES)}",
        })

    if ex_type == "fill_blank":
        tmpl = str(content.get("sentence_template", "")).strip()
        passage = str(content.get("passage", "")).strip()
        target_word = str(content.get("target_word", "")).strip()
        opts = content.get("options") or []
        sel = answer.get("selected") if isinstance(answer, dict) else None
        if tmpl:
            if ("[blank]" not in tmpl and "___" not in tmpl) and not tmpl.endswith("?"):
                warnings.append({
                    "rule": "fill_blank_no_blank_marker",
                    "file": file_ref,
                    "line": line_no,
                    "id": ex_id,
                    "message": "fill_blank sentence_template has no [blank]/___ marker and does not end with '?'",
                })
        elif not passage and not target_word:
            if not prompt.strip():
                errors.append({
                    "rule": "fill_blank_empty_template",
                    "file": file_ref,
                    "line": line_no,
                    "id": ex_id,
                    "message": "fill_blank requires sentence_template, passage, target_word, or prompt",
                })
            else:
                warnings.append({
                    "rule": "fill_blank_missing_sentence_template",
                    "file": file_ref,
                    "line": line_no,
                    "id": ex_id,
                    "message": "fill_blank relies only on prompt without sentence_template/passage",
                })
        reading_guide = str(content.get("pinyin") or content.get("romaji") or "").strip()
        if tmpl and reading_guide and ("[blank]" in reading_guide or "___" in reading_guide):
            tmpl_blanks = tmpl.count("[blank]") + tmpl.count("___")
            read_blanks = reading_guide.count("[blank]") + reading_guide.count("___")
            if read_blanks != tmpl_blanks:
                errors.append({
                    "rule": "fill_blank_reading_blank_mismatch",
                    "file": file_ref,
                    "line": line_no,
                    "id": ex_id,
                    "message": f"fill_blank reading blank count ({read_blanks}) != sentence_template blank count ({tmpl_blanks}) — leaks answer in multi-blank prompt",
                })
        if not isinstance(opts, list) or len(opts) < 2:
            errors.append({
                "rule": "fill_blank_options",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "message": "fill_blank options must contain at least 2 choices",
            })
        else:
            norm_opts = [
                (o.get("text") if isinstance(o, dict) and "text" in o else json.dumps(o, sort_keys=True) if isinstance(o, dict) else str(o))
                for o in opts
            ]
            if len(set(norm_opts)) != len(norm_opts):
                errors.append({
                    "rule": "fill_blank_duplicate_options",
                    "file": file_ref,
                    "line": line_no,
                    "id": ex_id,
                    "message": f"fill_blank has duplicate options: {opts}",
                })
            opt_ids = {o.get("id") for o in opts if isinstance(o, dict) and "id" in o}
            sel_id = answer.get("selected_id") if isinstance(answer, dict) else None
            if opt_ids and sel_id is not None:
                if sel_id not in opt_ids:
                    errors.append({
                        "rule": "fill_blank_answer_not_in_options",
                        "file": file_ref,
                        "line": line_no,
                        "id": ex_id,
                        "selected_id": sel_id,
                        "message": "fill_blank correct_answer.selected_id is not present in options",
                    })
            elif sel not in opts and not (opt_ids and sel in opt_ids) and sel not in norm_opts:
                errors.append({
                    "rule": "fill_blank_answer_not_in_options",
                    "file": file_ref,
                    "line": line_no,
                    "id": ex_id,
                    "selected": sel,
                    "options": opts,
                    "message": "fill_blank correct_answer.selected is not present in options",
                })

    elif ex_type == "listening_choice":
        audio_text = str(content.get("audio_text", "")).strip()
        opts = content.get("options") or []
        sel_id = answer.get("selected_id") if isinstance(answer, dict) else None
        if not audio_text:
            errors.append({
                "rule": "listening_missing_audio_text",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "message": "listening_choice is missing audio_text",
            })
        opt_ids = {o.get("id") for o in opts if isinstance(o, dict)}
        if sel_id not in opt_ids:
            errors.append({
                "rule": "listening_invalid_selected_id",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "selected_id": sel_id,
                "message": "listening_choice selected_id not found in options",
            })

    elif ex_type == "sentence_builder":
        tokens = content.get("tokens") or []
        if not isinstance(answer, list) or len(answer) == 0 or not (Counter(answer) <= Counter(tokens)):
            errors.append({
                "rule": "sentence_builder_token_mismatch",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "tokens": tokens,
                "correct_answer": answer,
                "message": "sentence_builder correct_answer contains tokens missing from content.tokens",
            })

    elif ex_type == "speaking_repeat":
        disp = str(content.get("display_text", "")).strip()
        exp = answer.get("expected_transcript", "").strip() if isinstance(answer, dict) else ""
        audio_txt = str(content.get("audio_text", "")).strip()
        if not disp or not exp:
            errors.append({
                "rule": "speaking_missing_transcript",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "message": "speaking_repeat requires non-empty display_text and expected_transcript",
            })
        elif not re.search(r"ketika\s+seseorang\s+berkata", prompt, re.IGNORECASE):
            kw_m = re.search(r"kata\s+['\"]([^'\"]{1,30})['\"]", prompt)
            if kw_m:
                kw = kw_m.group(1).strip()
                spoken_blob = " ".join([disp, audio_txt, exp])
                if kw and kw not in spoken_blob:
                    errors.append({
                        "rule": "speaking_repeat_keyword_missing",
                        "file": file_ref,
                        "line": line_no,
                        "id": ex_id,
                        "keyword": kw,
                        "message": f"speaking_repeat prompt asks for target word '{kw}', which does not appear in audio/display/expected transcript",
                    })

    elif ex_type == "writing_trace":
        target_char = (
            str(content.get("target_character", "")).strip()
            or str(content.get("hanzi", "")).strip()
            or str(content.get("kanji", "")).strip()
            or str(content.get("kana", "")).strip()
            or (str(answer.get("character", "")).strip() if isinstance(answer, dict) else "")
        )
        expected_strokes = content.get("expected_strokes")
        if not target_char:
            errors.append({
                "rule": "writing_trace_missing_character",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "message": "writing_trace requires target_character/hanzi/kanji/kana in content",
            })
        if expected_strokes is None:
            warnings.append({
                "rule": "writing_trace_missing_expected_strokes",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "message": "writing_trace omits content.expected_strokes and relies on client fallback stroke lookup",
            })
        elif not isinstance(expected_strokes, int) or expected_strokes < 1:
            errors.append({
                "rule": "writing_trace_invalid_stroke_count",
                "file": file_ref,
                "line": line_no,
                "id": ex_id,
                "expected_strokes": expected_strokes,
                "message": "writing_trace expected_strokes must be a positive integer",
            })


def replay_sql_files(
    files: list[str],
    errors: list[dict] | None = None,
    warnings: list[dict] | None = None,
) -> dict:
    """Replays ordered .up.sql files into cumulative entity dictionaries."""
    if errors is None:
        errors = []
    if warnings is None:
        warnings = []

    levels_state: dict[str, dict] = {}
    langs_state: dict[str, str] = {}
    units_state: dict[str, dict] = {}
    lessons_state: dict[str, dict] = {}
    exercises_state: dict[str, dict] = {}
    gp_state: dict[str, dict] = {}
    decks_state: dict[str, dict] = {}
    cards_state: dict[str, dict] = {}
    table_stores = {
        "proficiency_levels": levels_state,
        "units": units_state,
        "lessons": lessons_state,
        "exercises": exercises_state,
        "grammar_points": gp_state,
        "flashcard_decks": decks_state,
        "flashcard_cards": cards_state,
    }
    files_scanned = 0
    down_pairs_missing = 0

    for raw_path in files:
        p = Path(raw_path)
        if not p.exists():
            errors.append({"rule": "missing_file", "file": raw_path, "message": "SQL file does not exist"})
            continue

        files_scanned += 1
        if p.name.endswith(".up.sql"):
            down_pair = p.with_name(p.name.replace(".up.sql", ".down.sql"))
            if not down_pair.exists():
                down_pairs_missing += 1
                warnings.append({
                    "rule": "missing_down_migration",
                    "file": raw_path,
                    "message": f"Expected rollback pair '{down_pair.name}' not found",
                })
            else:
                down_stmts = [
                    s for _, s in _split_sql_statements(down_pair.read_text(encoding="utf-8"))
                    if s.strip().upper() not in ("BEGIN", "COMMIT", "START TRANSACTION")
                ]
                if not down_stmts:
                    warnings.append({
                        "rule": "empty_down_migration",
                        "file": str(down_pair),
                        "message": f"Rollback file '{down_pair.name}' contains no executable rollback SQL statements",
                    })

        text = p.read_text(encoding="utf-8")
        if "BEGIN;" not in text.upper() or "COMMIT;" not in text.upper():
            warnings.append({
                "rule": "missing_transaction_wrapper",
                "file": raw_path,
                "message": "Migration should wrap statements inside BEGIN; ... COMMIT;",
            })

        for line_no, stmt in _split_sql_statements(text):
            upper = stmt.upper()
            if upper.startswith("INSERT INTO"):
                table, cols, rows = _extract_insert_columns_and_rows(stmt)
                if table == "languages":
                    default_cols = ["id", "code", "name", "native_name", "flag_emoji", "is_active", "created_at"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        lg_id = d.get("id") or ""
                        lg_code = d.get("code") or ""
                        if lg_id and lg_code:
                            langs_state[lg_id] = lg_code
                elif table == "grammar_points":
                    default_cols = ["id", "level_id", "code", "category", "title", "formula", "explanation", "order_index", "created_at", "examples", "formula_reading", "learning_guide"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        gp_id = d.get("id") or ""
                        gp_state[gp_id] = {
                            "id": gp_id,
                            "code": d.get("code") or gp_id,
                            "title": d.get("title") or "",
                            "category": d.get("category") or "",
                            "examples_raw": d.get("examples") or "[]",
                            "guide_raw": d.get("learning_guide") or "{}",
                            "file": raw_path,
                            "line": line_no,
                        }
                elif table == "units":
                    default_cols = ["id", "level_id", "title", "description", "unit_type", "order_index", "created_at"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        uid = d.get("id") or ""
                        units_state[uid] = {
                            "id": uid,
                            "level_id": d.get("level_id") or "",
                            "title": d.get("title") or "",
                            "desc": d.get("description") or "",
                            "unit_type": d.get("unit_type") or "curriculum",
                            "order_index": int(d.get("order_index") or 0),
                            "file": raw_path,
                            "line": line_no,
                        }
                elif table == "lessons":
                    default_cols = ["id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        lid = d.get("id") or ""
                        lessons_state[lid] = {
                            "id": lid,
                            "unit_id": d.get("unit_id") or "",
                            "slug": d.get("slug") or "",
                            "title": d.get("title") or "",
                            "short_title": d.get("short_title") or "",
                            "order_index": int(d.get("order_index") or 0),
                            "file": raw_path,
                            "line": line_no,
                        }
                elif table == "exercises":
                    default_cols = ["id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        eid = d.get("id") or ""
                        exercises_state[eid] = {
                            "id": eid,
                            "lesson_id": d.get("lesson_id") or "",
                            "pillar": d.get("skill_pillar") or "",
                            "ex_type": d.get("exercise_type") or "",
                            "prompt": d.get("prompt") or "",
                            "content_raw": d.get("content") or "{}",
                            "ans_raw": d.get("correct_answer") or "{}",
                            "acceptable_raw": d.get("acceptable_answers"),
                            "rubric_raw": d.get("diagnostic_rubric"),
                            "file": raw_path,
                            "line": line_no,
                        }
                elif table == "flashcard_decks":
                    default_cols = ["id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        did = d.get("id") or ""
                        decks_state[did] = {
                            "id": did,
                            "language_code": d.get("language_code") or "",
                            "title": d.get("title") or "",
                            "category": d.get("category") or "",
                            "level": d.get("jlpt_level") or "",
                            "file": raw_path,
                            "line": line_no,
                        }
                elif table == "proficiency_levels":
                    default_cols = ["id", "language_id", "code", "name", "tier", "official_exam_name", "passing_score_percent", "order_index"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        lid = d.get("id") or ""
                        levels_state[lid] = {
                            "id": lid,
                            "language_id": d.get("language_id") or "",
                            "code": d.get("code") or "",
                            "tier": d.get("tier") or "",
                        }
                elif table == "flashcard_cards":
                    default_cols = ["id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at"]
                    for row in rows:
                        d = _row_to_dict(cols, row, default_cols)
                        cid = d.get("id") or ""
                        cards_state[cid] = {
                            "id": cid,
                            "deck_id": d.get("deck_id") or "",
                            "front_text": d.get("front_text") or "",
                            "reading": d.get("reading") or "",
                            "back_meaning": d.get("back_meaning") or "",
                            "file": raw_path,
                            "line": line_no,
                        }

            elif upper.startswith("UPDATE "):
                u_table, parsed, raw_assigns, where = _parse_update_statement(stmt)
                if u_table == "units":
                    applied = _apply_where_id_update(
                        units_state,
                        parsed,
                        where,
                        {
                            "title": "title",
                            "description": "desc",
                            "unit_type": "unit_type",
                            "level_id": "level_id",
                            "order_index": "order_index",
                        },
                        raw_path,
                        line_no,
                    )
                    if not applied and "unit_type != 'curriculum'" in stmt.lower():
                        new_ord_raw = parsed.get("order_index")
                        lvl_m = re.search(r"level_id\s*=\s*'([^']+)'", where, re.IGNORECASE)
                        if new_ord_raw is not None:
                            new_ord = int(str(new_ord_raw))
                            target_lvl = lvl_m.group(1) if lvl_m else None
                            for u in units_state.values():
                                if u["unit_type"] != "curriculum" and u["order_index"] >= 11:
                                    if not target_lvl or u["level_id"] == target_lvl:
                                        u["order_index"] = new_ord
                elif u_table == "lessons":
                    _apply_where_id_update(
                        lessons_state,
                        parsed,
                        where,
                        {
                            "unit_id": "unit_id",
                            "slug": "slug",
                            "title": "title",
                            "short_title": "short_title",
                            "order_index": "order_index",
                        },
                        raw_path,
                        line_no,
                        create_if_missing=True,
                    )
                elif u_table == "grammar_points":
                    _apply_where_id_update(
                        gp_state,
                        parsed,
                        where,
                        {
                            "code": "code",
                            "title": "title",
                            "category": "category",
                            "examples": "examples_raw",
                            "learning_guide": "guide_raw",
                        },
                        raw_path,
                        line_no,
                        raw_assignments=raw_assigns,
                    )
                elif u_table == "flashcard_decks":
                    _apply_where_id_update(
                        decks_state,
                        parsed,
                        where,
                        {
                            "language_code": "language_code",
                            "title": "title",
                            "category": "category",
                            "jlpt_level": "level",
                        },
                        raw_path,
                        line_no,
                    )
                elif u_table == "flashcard_cards":
                    _apply_where_id_update(
                        cards_state,
                        parsed,
                        where,
                        {
                            "deck_id": "deck_id",
                            "front_text": "front_text",
                            "reading": "reading",
                            "back_meaning": "back_meaning",
                        },
                        raw_path,
                        line_no,
                    )
                elif u_table == "exercises":
                    applied = _apply_where_id_update(
                        exercises_state,
                        parsed,
                        where,
                        {
                            "skill_pillar": "pillar",
                            "exercise_type": "ex_type",
                            "prompt": "prompt",
                            "content": "content_raw",
                            "correct_answer": "ans_raw",
                            "acceptable_answers": "acceptable_raw",
                            "diagnostic_rubric": "rubric_raw",
                        },
                        raw_path,
                        line_no,
                        raw_assignments=raw_assigns,
                    )
                    if not applied:
                        jset_m = re.match(
                            r"jsonb_set\(\s*content\s*,\s*'\{([^}]+)\}'\s*,\s*'((?:''|[^'])*)'::jsonb\s*\)",
                            raw_assigns.get("content", ""),
                            re.IGNORECASE,
                        )
                        if jset_m:
                            jkey = jset_m.group(1).strip()
                            try:
                                new_jval = json.loads(_parse_sql_string(jset_m.group(2)))
                            except json.JSONDecodeError:
                                new_jval = None
                            old_m = re.search(
                                rf"content->>'{re.escape(jkey)}'\s*=\s*'((?:''|[^'])*)'",
                                where,
                                re.IGNORECASE,
                            )
                            lvl_m = re.search(r"level_id\s*=\s*'([^']+)'", where, re.IGNORECASE)
                            old_val = _parse_sql_string(old_m.group(1)) if old_m else None
                            target_lvl = lvl_m.group(1) if lvl_m else None
                            if new_jval is not None:
                                for ex in exercises_state.values():
                                    if target_lvl:
                                        u_id = lessons_state.get(ex["lesson_id"], {}).get("unit_id", "")
                                        if units_state.get(u_id, {}).get("level_id") != target_lvl:
                                            continue
                                    try:
                                        cd = json.loads(ex["content_raw"])
                                    except json.JSONDecodeError:
                                        continue
                                    if old_val is None or cd.get(jkey) == old_val:
                                        cd[jkey] = new_jval
                                        ex["content_raw"] = json.dumps(cd, ensure_ascii=False)

            elif upper.startswith("DELETE FROM"):
                _apply_delete_stmt(stmt, table_stores)

    return {
        "files_scanned": files_scanned,
        "down_pairs_missing": down_pairs_missing,
        "languages": langs_state,
        "levels": levels_state,
        "units": units_state,
        "lessons": lessons_state,
        "exercises": exercises_state,
        "grammar_points": gp_state,
        "flashcard_decks": decks_state,
        "flashcard_cards": cards_state,
    }


def audit_sql(files: list[str], lang: str, strict: bool, output: str) -> int:
    errors: list[dict] = []
    warnings: list[dict] = []
    state = replay_sql_files(files, errors, warnings)

    langs_state = state.get("languages", {})
    levels_state = state["levels"]
    units_state = state["units"]
    lessons_state = state["lessons"]
    exercises_state = state["exercises"]
    gp_state = state["grammar_points"]
    decks_state = state["flashcard_decks"]
    cards_state = state["flashcard_cards"]

    # 1. Grammar points
    for gp in gp_state.values():
        if len(gp["code"]) > MAX_GP_CODE_CHARS:
            errors.append({
                "rule": "grammar_code_exceeds_varchar30",
                "file": gp["file"],
                "line": gp["line"],
                "gp_code": gp["code"],
                "length": len(gp["code"]),
                "message": f"grammar_points.code exceeds PostgreSQL VARCHAR({MAX_GP_CODE_CHARS})",
            })
        if len(gp.get("title", "")) > MAX_TITLE_CHARS:
            errors.append({
                "rule": "grammar_title_exceeds_varchar100",
                "file": gp["file"],
                "line": gp["line"],
                "gp_code": gp["code"],
                "length": len(gp.get("title", "")),
                "message": f"grammar_points.title exceeds PostgreSQL VARCHAR({MAX_TITLE_CHARS})",
            })
        if gp["category"] not in ALLOWED_GP_CATEGORIES:
            errors.append({
                "rule": "grammar_points_category_check",
                "file": gp["file"],
                "line": gp["line"],
                "gp_code": gp["code"],
                "value": gp["category"],
                "message": f"Invalid category '{gp['category']}'; allowed: {sorted(ALLOWED_GP_CATEGORIES)}",
            })
        try:
            guide = json.loads(gp["guide_raw"])
            missing_guide_parts: list[str] = []
            if not (guide.get("summary") or guide.get("analogy")):
                missing_guide_parts.append("summary/analogy")
            for k in ("steps", "forms", "mistakes", "breakdowns", "quiz"):
                if not guide.get(k):
                    missing_guide_parts.append(k)
            if missing_guide_parts:
                warnings.append({
                    "rule": "grammar_incomplete_guide",
                    "file": gp["file"],
                    "line": gp["line"],
                    "gp_code": gp["code"],
                    "missing_fields": missing_guide_parts,
                    "message": f"learning_guide has empty/missing {', '.join(missing_guide_parts)}",
                })
        except json.JSONDecodeError:
            errors.append({
                "rule": "grammar_invalid_json",
                "file": gp["file"],
                "line": gp["line"],
                "gp_code": gp["code"],
                "message": "Invalid JSON in grammar_points.learning_guide",
            })
        try:
            ex_list = json.loads(gp.get("examples_raw") or "[]")
            if not isinstance(ex_list, list) or not ex_list:
                warnings.append({
                    "rule": "grammar_missing_examples",
                    "file": gp["file"],
                    "line": gp["line"],
                    "gp_code": gp["code"],
                    "message": "grammar_points.examples should be a non-empty JSON array",
                })
        except json.JSONDecodeError:
            errors.append({
                "rule": "grammar_invalid_examples_json",
                "file": gp["file"],
                "line": gp["line"],
                "gp_code": gp["code"],
                "message": "Invalid JSON in grammar_points.examples",
            })

    # 2. Units: check diagnostic_exam position/size per level_id + description budget + jargon in title
    max_curr_by_level: dict[str, int] = {}
    unit_by_lesson: dict[str, str] = {lid: l["unit_id"] for lid, l in lessons_state.items()}
    ex_count_by_unit: dict[str, int] = {}
    for ex in exercises_state.values():
        uid = unit_by_lesson.get(ex["lesson_id"], "")
        if uid:
            ex_count_by_unit[uid] = ex_count_by_unit.get(uid, 0) + 1

    for u in units_state.values():
        if u["unit_type"] == "curriculum":
            lid = u["level_id"]
            max_curr_by_level[lid] = max(max_curr_by_level.get(lid, -1), u["order_index"])

    for uid, u in units_state.items():
        if u["unit_type"] not in ALLOWED_UNIT_TYPES:
            errors.append({
                "rule": "unit_type_check",
                "file": u["file"],
                "line": u["line"],
                "unit_id": uid,
                "value": u["unit_type"],
                "message": f"Invalid unit_type '{u['unit_type']}'; allowed: {sorted(ALLOWED_UNIT_TYPES)}",
            })
        if len(u["title"]) > MAX_TITLE_CHARS:
            errors.append({
                "rule": "unit_title_exceeds_varchar100",
                "file": u["file"],
                "line": u["line"],
                "unit_id": uid,
                "length": len(u["title"]),
                "message": f"units.title exceeds PostgreSQL VARCHAR({MAX_TITLE_CHARS})",
            })
        lid = u["level_id"]
        max_curr = max_curr_by_level.get(lid, -1)
        if u["unit_type"] != "curriculum" and u["order_index"] > 0 and max_curr > u["order_index"]:
            errors.append({
                "rule": "diagnostic_exam_not_last",
                "file": u["file"],
                "line": u["line"],
                "unit_id": uid,
                "exam_order": u["order_index"],
                "max_curriculum_order": max_curr,
                "message": "Final diagnostic_exam unit sits before higher-numbered curriculum units in same level",
            })
        if u["unit_type"] == "diagnostic_exam":
            exam_ex_count = ex_count_by_unit.get(uid, 0)
            if exam_ex_count > 0 and exam_ex_count not in (15, 16):
                warnings.append({
                    "rule": "diagnostic_exam_exercise_count",
                    "file": u["file"],
                    "line": u["line"],
                    "unit_id": uid,
                    "title": u["title"],
                    "exercise_count": exam_ex_count,
                    "message": f"diagnostic_exam has {exam_ex_count} exercises (standard: 15 placement / 16 readiness)",
                })
        desc_text = u["desc"].strip()
        if desc_text:
            sentence_breaks = len(re.findall(r"(?<!\d)[.!?]+(?=\s|$)", desc_text))
            if sentence_breaks > 2:
                warnings.append({
                    "rule": "unit_description_exceeds_budget",
                    "file": u["file"],
                    "line": u["line"],
                    "unit_id": uid,
                    "sentences": sentence_breaks,
                    "message": f"Unit description has {sentence_breaks} sentences (target <= 2 sentences)",
                })
        if GRAMMAR_JARGON_RE.search(u["title"]):
            warnings.append({
                "rule": "grammar_jargon_in_unit_title",
                "file": u["file"],
                "line": u["line"],
                "unit_id": uid,
                "title": u["title"],
                "message": "Unit title exposes raw grammar jargon",
            })

    # 3. Lessons
    bucket = errors if strict else warnings
    for les in lessons_state.values():
        title = les["title"]
        short_title = les["short_title"]
        if len(short_title) > MAX_SHORT_TITLE_CHARS:
            errors.append({
                "rule": "lesson_short_title_exceeds_varchar48",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "length": len(short_title),
                "message": f"lessons.short_title exceeds PostgreSQL VARCHAR({MAX_SHORT_TITLE_CHARS})",
            })
        if len(title) > MAX_TITLE_CHARS:
            errors.append({
                "rule": "lesson_title_exceeds_varchar100",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "length": len(title),
                "message": f"lessons.title exceeds PostgreSQL VARCHAR({MAX_TITLE_CHARS})",
            })
        if strict and len(title) > MAX_SHORT_TITLE_CHARS:
            errors.append({
                "rule": "lesson_title_exceeds_short_title_budget",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "length": len(title),
                "message": f"lessons.title ({len(title)} chars) cannot match short_title VARCHAR({MAX_SHORT_TITLE_CHARS})",
            })
        if title and short_title and title != short_title:
            bucket.append({
                "rule": "title_short_title_mismatch",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "title": title,
                "short_title": short_title,
                "message": "title and short_title must match",
            })
        if title and STIFF_TITLE_PREFIX_RE.search(title):
            bucket.append({
                "rule": "stiff_title_prefix",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "title": title,
                "message": "Lesson title uses stiff textbook prefix",
            })
        if title and GRAMMAR_JARGON_RE.search(title):
            bucket.append({
                "rule": "grammar_jargon_in_title",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "title": title,
                "message": "Lesson title exposes raw grammar jargon",
            })
        if title and len(title.split()) > MAX_GOAL_TITLE_WORDS:
            warnings.append({
                "rule": "title_exceeds_readability_budget",
                "file": les["file"],
                "line": les["line"],
                "lesson": les["slug"] or les["id"],
                "words": len(title.split()),
                "title": title,
                "message": f"Lesson title has {len(title.split())} words (target <= {MAX_GOAL_TITLE_WORDS})",
            })

    # 4. Exercises + duplicate prompt detection per lesson
    seen_prompt_ans: set[tuple[str, str, str]] = set()
    for eid, ex in exercises_state.items():
        try:
            content = json.loads(ex["content_raw"])
            ans = json.loads(ex["ans_raw"])
        except json.JSONDecodeError as exc:
            errors.append({
                "rule": "exercise_invalid_json",
                "file": ex["file"],
                "line": ex["line"],
                "id": eid,
                "message": f"Invalid JSON payload: {exc}",
            })
            continue

        for opt_col, opt_rule in (
            ("acceptable_raw", "exercise_invalid_acceptable_json"),
            ("rubric_raw", "exercise_invalid_rubric_json"),
        ):
            raw_opt = ex.get(opt_col)
            if raw_opt:
                try:
                    json.loads(raw_opt)
                except json.JSONDecodeError as exc:
                    errors.append({
                        "rule": opt_rule,
                        "file": ex["file"],
                        "line": ex["line"],
                        "id": eid,
                        "message": f"Invalid optional JSON column ({opt_col}): {exc}",
                    })

        _validate_exercise_json(
            eid, ex["ex_type"], ex["pillar"], ex["prompt"], content, ans, ex["file"], ex["line"], errors, warnings
        )

        dup_key = (ex["lesson_id"], ex["ex_type"], json.dumps({"p": ex["prompt"], "a": ans}, sort_keys=True))
        if ex["lesson_id"] and dup_key in seen_prompt_ans:
            warnings.append({
                "rule": "duplicate_exercise_in_lesson",
                "file": ex["file"],
                "line": ex["line"],
                "lesson_id": ex["lesson_id"],
                "id": eid,
                "message": "Identical prompt and answer repeated inside the same lesson",
            })
        seen_prompt_ans.add(dup_key)

        ex_lang = _infer_exercise_lang(ex, lessons_state, units_state, levels_state, langs_state, lang)
        ex_level = _infer_exercise_level(ex, lessons_state, units_state, levels_state)
        if lang.lower() != "all" and lang.lower() not in (ex_lang,):
            # When auditing a single language over multi-language file batches, skip foreign rows gracefully
            if ex_lang:
                pass
        if ex_lang != "ja":
            romaji_val = str(content.get("romaji", ""))
            romaji_lower = romaji_val.lower()
            has_ja_term = any(term in romaji_lower for term in ("romaji", "hiragana", "katakana"))
            has_b2_tag = "B2–C2" in romaji_val or "B2-C2" in romaji_val
            if has_ja_term or (has_b2_tag and ex_level not in CEFR_ADVANCED_LEVELS):
                errors.append({
                    "rule": "romaji_metadata_leak",
                    "file": ex["file"],
                    "line": ex["line"],
                    "id": eid,
                    "level": ex_level or "unknown",
                    "romaji": romaji_val,
                    "message": "Stale 'romaji' label ('B2–C2' on non-B2..C2 or Japanese term) in non-Japanese exercise",
                })

        if ex_lang == "en-us" and ex_level == "A1":
            ex_type = ex["ex_type"]
            if ex_type in ("sentence_builder", "speaking_repeat"):
                romaji_val = str(content.get("romaji") or "").strip()
                if romaji_val and not (romaji_val.startswith("/") and romaji_val.endswith("/") and len(romaji_val) > 2):
                    errors.append({
                        "rule": "en_a1_non_ipa_romaji_leak",
                        "file": ex["file"],
                        "line": ex["line"],
                        "id": eid,
                        "romaji": romaji_val,
                        "message": "English A1 exercise content.romaji must be General American /IPA/, not a label",
                    })
                if ex_type == "speaking_repeat" and "phonetic_breakdown" in content:
                    if not isinstance(content.get("phonetic_breakdown"), list):
                        errors.append({
                            "rule": "en_a1_string_phonetic_breakdown",
                            "file": ex["file"],
                            "line": ex["line"],
                            "id": eid,
                            "message": "English A1 speaking_repeat phonetic_breakdown must be a JSON string array, not a raw string",
                        })
            elif ex_type == "fill_blank":
                tmpl = str(content.get("sentence_template") or "")
                blank_count = tmpl.count("[blank]") + len(re.findall(r"_{3,}", tmpl))
                if blank_count > 1:
                    errors.append({
                        "rule": "en_a1_multi_blank",
                        "file": ex["file"],
                        "line": ex["line"],
                        "id": eid,
                        "blank_count": blank_count,
                        "message": f"English A1 fill_blank must contain at most 1 blank slot (found {blank_count})",
                    })
                tr = str(content.get("translation") or "").strip()
                if tr:
                    if EN_ID_META_TPL_RE.search(tmpl):
                        errors.append({
                            "rule": "en_a1_indonesian_template_translation",
                            "file": ex["file"],
                            "line": ex["line"],
                            "id": eid,
                            "message": "English A1 fill_blank with Indonesian sentence_template must not repeat answer in translation",
                        })
                    else:
                        sel = str(ans.get("selected") or "").strip()
                        if sel and len(sel) >= 3 and sel.lower() not in tmpl.lower():
                            word_hit = re.search(
                                rf"(?<![A-Za-z0-9]){re.escape(sel)}(?![A-Za-z0-9])",
                                tr,
                                re.IGNORECASE,
                            )
                            if (
                                word_hit is not None
                                or f"({sel.lower()})" in tr.lower()
                                or f"'{sel.lower()}'" in tr.lower()
                                or f'"{sel.lower()}"' in tr.lower()
                            ):
                                errors.append({
                                    "rule": "en_a1_fill_blank_translation_spoiler",
                                    "file": ex["file"],
                                    "line": ex["line"],
                                    "id": eid,
                                    "selected": sel,
                                    "message": "English A1 fill_blank translation leaks the selected answer",
                                })

        if ex_lang == "zh":
            zh_text_blob = " ".join([
                ex["prompt"],
                json.dumps(content, ensure_ascii=False),
                json.dumps(ans, ensure_ascii=False),
            ])
            trad_match = TRADITIONAL_ONLY_HANZI_RE.search(zh_text_blob)
            if trad_match:
                errors.append({
                    "rule": "traditional_hanzi_leak",
                    "file": ex["file"],
                    "line": ex["line"],
                    "id": eid,
                    "char": trad_match.group(0),
                    "message": f"Mandarin exercise must use Simplified Hanzi only (found Traditional '{trad_match.group(0)}')",
                })
            ex_pinyin = str(content.get("pinyin") or content.get("romaji") or "").strip()
            if ex_pinyin and PINYIN_SLASH_WRAP_RE.match(ex_pinyin):
                errors.append({
                    "rule": "pinyin_wrapped_in_ipa_slashes",
                    "file": ex["file"],
                    "line": ex["line"],
                    "id": eid,
                    "pinyin": ex_pinyin,
                    "message": "Mandarin exercise Pinyin must use tone diacritics without IPA /.../ slashes",
                })
            if ex["ex_type"] == "writing_trace":
                exp_strokes = content.get("expected_strokes")
                traced_ch = (
                    str(content.get("target_character", "")).strip()
                    or str(content.get("hanzi", "")).strip()
                )
                if not ex_pinyin or not isinstance(exp_strokes, int) or exp_strokes < 1:
                    errors.append({
                        "rule": "zh_writing_trace_missing_pinyin_or_strokes",
                        "file": ex["file"],
                        "line": ex["line"],
                        "id": eid,
                        "message": "Mandarin writing_trace requires non-empty Pinyin and positive integer expected_strokes",
                    })
                if ex_level in ZH_ADVANCED_TRACE_LEVELS and traced_ch in ZH_STARTER_RECYCLED_HANZI:
                    errors.append({
                        "rule": "zh_writing_trace_recycled_starter_hanzi",
                        "file": ex["file"],
                        "line": ex["line"],
                        "id": eid,
                        "level": ex_level,
                        "char": traced_ch,
                        "message": f"Mandarin {ex_level} writing_trace must not recycle HSK1 starter character '{traced_ch}'",
                    })

    if lang.lower() in ("zh", "all"):
        zh_u0_unit_ids = {
            uid for uid, u in units_state.items()
            if u.get("order_index") == 0
            and u.get("unit_type") == "curriculum"
            and (
                langs_state.get(str(levels_state.get(str(u.get("level_id", "")), {}).get("language_id", "")), lang.lower()) == "zh"
                or str(levels_state.get(str(u.get("level_id", "")), {}).get("code", "")).upper().startswith("HSK")
                or str(u.get("level_id", "")) == "a198e0df-4b39-48dc-84e5-9a99f2fd4cb8"
            )
        }
        zh_u0_lessons = {
            lid: l for lid, l in lessons_state.items()
            if l.get("unit_id") in zh_u0_unit_ids
        }
        if len(zh_u0_lessons) >= 4:
            u0_exercises = [
                (eid, ex) for eid, ex in exercises_state.items()
                if ex.get("lesson_id") in zh_u0_lessons
            ]
            u0_wt_count = sum(1 for _, ex in u0_exercises if ex["ex_type"] == "writing_trace")
            if u0_wt_count < 6:
                first_l = next(iter(zh_u0_lessons.values()))
                errors.append({
                    "rule": "zh_unit0_insufficient_writing_trace",
                    "file": first_l["file"],
                    "line": first_l["line"],
                    "writing_trace_count": u0_wt_count,
                    "message": f"Mandarin Unit 0 must teach foundational PRC Hanzi strokes first (>= 6 writing_trace exercises, found {u0_wt_count})",
                })
            u0_phonetic_hits = 0
            for eid, ex in u0_exercises:
                try:
                    content = json.loads(ex["content_raw"])
                except (KeyError, TypeError, json.JSONDecodeError):
                    content = {}
                if not isinstance(content, dict):
                    content = {}
                u0_ex_type = ex["ex_type"]
                u0_blob = " ".join([
                    ex["prompt"],
                    json.dumps(content, ensure_ascii=False),
                ])
                if PINYIN_TONE_MARK_RE.search(u0_blob):
                    u0_phonetic_hits += 1
                u0_pinyin = str(content.get("pinyin") or content.get("romaji") or "").strip()
                if u0_ex_type == "fill_blank":
                    tmpl = str(content.get("sentence_template") or "")
                    if HANZI_CHAR_RE.search(tmpl) and "[blank]" not in u0_pinyin and "___" not in u0_pinyin:
                        errors.append({
                            "rule": "zh_unit0_fill_blank_missing_pinyin_guide",
                            "file": ex["file"],
                            "line": ex["line"],
                            "id": eid,
                            "message": "Mandarin Unit 0 fill_blank with Hanzi sentence_template must provide content.pinyin with [blank] guide",
                        })
                elif u0_ex_type == "sentence_builder":
                    tokens = content.get("tokens") or []
                    if any(HANZI_CHAR_RE.search(str(tok)) for tok in tokens) and not u0_pinyin:
                        errors.append({
                            "rule": "zh_unit0_sentence_builder_missing_pinyin",
                            "file": ex["file"],
                            "line": ex["line"],
                            "id": eid,
                            "message": "Mandarin Unit 0 sentence_builder with Hanzi tokens must provide content.pinyin guide",
                        })
            if u0_phonetic_hits < 6:
                first_l = next(iter(zh_u0_lessons.values()))
                errors.append({
                    "rule": "zh_unit0_missing_pinyin_phonetics",
                    "file": first_l["file"],
                    "line": first_l["line"],
                    "phonetic_hits": u0_phonetic_hits,
                    "message": "Mandarin Unit 0 must drill Pinyin tones & consonant/vowel sounds before full sentences",
                })

    # 5. Flashcard decks & cards validation
    for deck in decks_state.values():
        d_lang = deck["language_code"].lower()
        cat = deck["category"]
        if d_lang == "ja":
            if cat not in JA_FLASHCARD_UI_CATEGORIES:
                warnings.append({
                    "rule": "flashcard_category_not_in_ui_filter",
                    "file": deck["file"],
                    "line": deck["line"],
                    "deck_id": deck["id"],
                    "category": cat,
                    "message": f"Japanese deck category '{cat}' is not in UI filter {sorted(JA_FLASHCARD_UI_CATEGORIES)}",
                })
        elif d_lang == "zh":
            if cat not in HSK_FLASHCARD_CATEGORIES:
                errors.append({
                    "rule": "flashcard_invalid_hsk_category",
                    "file": deck["file"],
                    "line": deck["line"],
                    "deck_id": deck["id"],
                    "category": cat,
                    "message": f"Mandarin deck category '{cat}' not in {sorted(HSK_FLASHCARD_CATEGORIES)}",
                })
        elif cat not in CEFR_FLASHCARD_CATEGORIES:
            errors.append({
                "rule": "flashcard_invalid_cefr_category",
                "file": deck["file"],
                "line": deck["line"],
                "deck_id": deck["id"],
                "category": cat,
                "message": f"CEFR deck category '{cat}' not in {sorted(CEFR_FLASHCARD_CATEGORIES)}",
            })
        elif d_lang == "de" and cat in ("academic_toefl", "academic_delf"):
            errors.append({
                "rule": "flashcard_cross_track_category",
                "file": deck["file"],
                "line": deck["line"],
                "deck_id": deck["id"],
                "category": cat,
                "message": "German flashcard deck must use 'academic_goethe', not 'academic_toefl' or 'academic_delf'",
            })
        elif d_lang.startswith("en") and cat in ("academic_goethe", "academic_delf"):
            errors.append({
                "rule": "flashcard_cross_track_category",
                "file": deck["file"],
                "line": deck["line"],
                "deck_id": deck["id"],
                "category": cat,
                "message": "English flashcard deck must use 'academic_toefl', not 'academic_goethe' or 'academic_delf'",
            })
        elif d_lang.startswith("fr") and cat in ("academic_goethe", "academic_toefl"):
            errors.append({
                "rule": "flashcard_cross_track_category",
                "file": deck["file"],
                "line": deck["line"],
                "deck_id": deck["id"],
                "category": cat,
                "message": "French flashcard deck must use 'academic_delf', not 'academic_goethe' or 'academic_toefl'",
            })

    en_a1_seen_fronts: dict[str, str] = {}
    for card in cards_state.values():
        if not card["front_text"].strip() or not card["back_meaning"].strip() or not card["reading"].strip():
            errors.append({
                "rule": "flashcard_incomplete_card",
                "file": card["file"],
                "line": card["line"],
                "card_id": card["id"],
                "message": "Flashcard card must have non-empty front_text, reading, and back_meaning",
            })
            continue
        parent_deck = decks_state.get(card["deck_id"])
        card_lang = (parent_deck["language_code"].lower() if parent_deck else lang.lower())
        card_level = (parent_deck.get("level", "").upper() if parent_deck else "")
        if card_lang == "en-us" and card_level == "A1":
            norm_front = card["front_text"].strip().lower()
            if norm_front in en_a1_seen_fronts:
                errors.append({
                    "rule": "en_a1_duplicate_flashcard_front_text",
                    "file": card["file"],
                    "line": card["line"],
                    "card_id": card["id"],
                    "duplicate_of": en_a1_seen_fronts[norm_front],
                    "front_text": card["front_text"],
                    "message": f"Duplicate English A1 flashcard front_text '{card['front_text']}' (already seen in {en_a1_seen_fronts[norm_front]})",
                })
            else:
                en_a1_seen_fronts[norm_front] = card["id"]
        if card_lang == "zh":
            trad_c = TRADITIONAL_ONLY_HANZI_RE.search(card["front_text"])
            if trad_c:
                errors.append({
                    "rule": "traditional_hanzi_leak",
                    "file": card["file"],
                    "line": card["line"],
                    "card_id": card["id"],
                    "char": trad_c.group(0),
                    "message": f"Mandarin flashcard front_text must use Simplified Hanzi only (found Traditional '{trad_c.group(0)}')",
                })
            reading_str = card["reading"].strip()
            if PINYIN_SLASH_WRAP_RE.match(reading_str):
                errors.append({
                    "rule": "pinyin_wrapped_in_ipa_slashes",
                    "file": card["file"],
                    "line": card["line"],
                    "card_id": card["id"],
                    "reading": reading_str,
                    "message": "Mandarin Pinyin reading must NOT be wrapped in /.../ IPA slashes",
                })
            elif re.search(r"[a-zA-Z]", reading_str) and not PINYIN_TONE_MARK_RE.search(reading_str):
                # Exempt explicitly annotated neutral-tone particles or stroke descriptors
                low_r = reading_str.lower()
                if not any(tag in low_r for tag in ("netral", "nada", "radikal", "goresan")):
                    warnings.append({
                        "rule": "missing_pinyin_tone_marks",
                        "file": card["file"],
                        "line": card["line"],
                        "card_id": card["id"],
                        "reading": reading_str,
                        "message": "Mandarin Pinyin reading has no tone diacritic marks",
                    })

    report = {
        "command": "audit-sql",
        "language": lang,
        "strict": strict,
        "stats": {
            "files_scanned": state["files_scanned"],
            "down_pairs_missing": state["down_pairs_missing"],
            "grammar_points_checked": len(gp_state),
            "units_checked": len(units_state),
            "lessons_final_state": len(lessons_state),
            "exercises_final_state": len(exercises_state),
            "flashcard_decks_checked": len(decks_state),
            "flashcard_cards_checked": len(cards_state),
        },
        "error_count": len(errors),
        "warning_count": len(warnings),
        "errors": errors,
        "warnings": warnings,
    }
    write_report(output, report)
    print(f"audit-sql complete -> {output} (errors={len(errors)}, warnings={len(warnings)})")
    return 1 if errors else 0


def _extract_ts_string_prop(block: str, prop: str) -> str:
    """Extracts a TS/JSON string property value handling single/double quotes and \\ escapes."""
    m = re.search(rf"(?:[\"']?{re.escape(prop)}[\"']?)\s*:\s*", block)
    if not m:
        return ""
    i = m.end()
    n = len(block)
    while i < n and block[i].isspace():
        i += 1
    if i >= n or block[i] not in ("'", '"'):
        return ""
    quote = block[i]
    i += 1
    chars: list[str] = []
    while i < n:
        ch = block[i]
        if ch == "\\" and i + 1 < n:
            nxt = block[i + 1]
            if nxt in ("'", '"', "\\"):
                chars.append(nxt)
            elif nxt == "n":
                chars.append("\n")
            elif nxt == "t":
                chars.append("\t")
            else:
                chars.append(nxt)
            i += 2
            continue
        if ch == quote:
            break
        chars.append(ch)
        i += 1
    return "".join(chars)


def _extract_intro_items(block: str) -> list[dict[str, str]]:
    """Extracts structured `{symbol, reading, meaning, mnemonic, speakText}` items from an Intro Deck block."""
    m = re.search(r"(?:[\"']?items[\"']?)\s*:\s*\[", block)
    if not m:
        return []
    i = m.end()
    n = len(block)
    arr_depth = 1
    in_q: str | None = None
    items: list[dict[str, str]] = []
    obj_start = -1
    obj_depth = 0

    while i < n and arr_depth > 0:
        ch = block[i]
        if in_q:
            if ch == "\\":
                i += 2
                continue
            if ch == in_q:
                in_q = None
        else:
            if ch in ("'", '"', "`"):
                in_q = ch
            elif ch == "[":
                arr_depth += 1
            elif ch == "]":
                arr_depth -= 1
                if arr_depth == 0:
                    break
            elif ch == "{":
                if obj_depth == 0:
                    obj_start = i
                obj_depth += 1
            elif ch == "}":
                obj_depth -= 1
                if obj_depth == 0 and obj_start != -1:
                    obj_txt = block[obj_start:i + 1]
                    items.append({
                        "symbol": _extract_ts_string_prop(obj_txt, "symbol"),
                        "reading": _extract_ts_string_prop(obj_txt, "reading"),
                        "meaning": _extract_ts_string_prop(obj_txt, "meaning"),
                        "mnemonic": _extract_ts_string_prop(obj_txt, "mnemonic"),
                        "speakText": _extract_ts_string_prop(obj_txt, "speakText"),
                    })
                    obj_start = -1
        i += 1
    return items


INTRO_STOPWORDS = frozenset({
    "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer",
    "eines", "kein", "keine", "ich", "du", "er", "sie", "es", "wir", "ihr", "und", "oder",
    "the", "an", "to", "in", "on", "at", "of", "for", "is", "are", "am", "was", "were",
    "le", "la", "les", "un", "une", "des", "du", "au", "aux", "je", "tu", "il", "elle",
    "nous", "vous", "ils", "elles", "et", "ou", "de", "en", "est", "sont",
    "wa", "ga", "wo", "ni", "de", "no", "he", "to",
})


def _extract_vocab_tokens(text: str) -> list[str]:
    clean = re.sub(r"[^\w\u3040-\u30ff\u4e00-\u9fafäöüßÄÖÜàâéèêëîïôöùûüçœæÿ]+", " ", text.lower()).strip()
    tokens: list[str] = []
    for tok in clean.split():
        if tok in INTRO_STOPWORDS or tok.isdigit():
            continue
        if len(tok) >= 3 or re.search(r"[\u3040-\u30ff\u4e00-\u9faf]", tok):
            tokens.append(tok)
    return tokens


CHECKPOINT_SLUG_RE = re.compile(
    r"checkpoint|spiral-test|musim-dan-suasana-kota|simulasi-akhir|tes-akhir|"
    r"readiness-mock-exam|readiness-exam|diagnostic|unit-exam",
    re.IGNORECASE,
)


def _extract_single_intro_file(
    p: Path,
    errors: list[dict],
    stiff_headlines: list[str],
    counters: dict[str, int],
    decks_by_slug: dict[str, dict],
) -> tuple[bool, list[Path]]:
    """Parses one LessonIntroDeck TS file and returns (has_zero_guide, imported_sibling_paths)."""
    text = p.read_text(encoding="utf-8")
    rel_file = str(p)
    sibling_paths: list[Path] = []
    for imp_m in re.finditer(r"import\s+\{[^}]*\}\s+from\s+['\"](\./lessonIntro[^'\"]+)['\"]", text):
        cand = (p.parent / f"{imp_m.group(1)}.ts").resolve()
        if cand.exists():
            sibling_paths.append(cand)

    deck_map_m = re.search(
        r"(?:export\s+)?const\s+\w+\s*:\s*Record<\s*string\s*,\s*LessonIntroDeck\s*>\s*=\s*\{",
        text,
    )
    deck_text = text
    if deck_map_m:
        i = deck_map_m.end() - 1
        n = len(text)
        depth = 0
        in_q: str | None = None
        end_pos = n
        while i < n:
            ch = text[i]
            if in_q:
                if ch == "\\":
                    i += 2
                    continue
                if ch == in_q:
                    in_q = None
            else:
                if ch in ("'", '"', "`"):
                    in_q = ch
                elif ch == "{":
                    depth += 1
                elif ch == "}":
                    depth -= 1
                    if depth == 0:
                        end_pos = i + 1
                        break
            i += 1
        deck_text = text[deck_map_m.start():end_pos]

    slug_re = re.compile(r"^\s{2}[\"']([a-z0-9-]+)[\"']\s*:\s*\{", re.MULTILINE)
    slug_matches = list(slug_re.finditer(deck_text))

    for bad_key in ('"lessonTitle":', "lessonTitle:", '"levelBadge":', "levelBadge:", '"focusLabel":', '"audioLang":'):
        if bad_key in deck_text:
            errors.append({
                "rule": "invalid_intro_deck_schema_keys",
                "file": rel_file,
                "key": bad_key,
                "message": "Found disallowed LessonIntroDeck key (expected 'headline', 'subtitle', 'items')",
            })

    for idx, sm in enumerate(slug_matches):
        slug = sm.group(1)
        start = sm.start()
        end = slug_matches[idx + 1].start() if idx + 1 < len(slug_matches) else len(deck_text)
        block = deck_text[start:end]
        hl = _extract_ts_string_prop(block, "headline")
        parsed_items = _extract_intro_items(block)
        if hl and STIFF_TITLE_PREFIX_RE.search(hl):
            stiff_headlines.append(hl)
        if not parsed_items or any(not it["speakText"] for it in parsed_items):
            counters["missing_speak"] += 1
        if any(not it["symbol"] or not it["reading"] or not it["meaning"] for it in parsed_items):
            counters["incomplete"] += 1
        decks_by_slug[slug] = {
            "headline": hl,
            "has_zero_guide": "zeroBeginnerGuide" in block,
            "items": parsed_items,
        }

    return ("zeroBeginnerGuide" in text), sibling_paths


def audit_intros(
    intro_file: str,
    lang: str,
    strict: bool,
    output: str,
    first_slug: str | None,
    sql_files: list[str] | None = None,
) -> int:
    errors: list[dict] = []
    warnings: list[dict] = []
    p = Path(intro_file)
    if not p.exists():
        errors.append({"rule": "missing_file", "file": intro_file, "message": "Intro TypeScript file not found"})
        write_report(output, {"command": "audit-intros", "error_count": 1, "errors": errors, "warnings": warnings})
        print(f"audit-intros failed -> {output} (missing file)", file=sys.stderr)
        return 1

    decks_by_slug: dict[str, dict] = {}
    stiff_headlines: list[str] = []
    counters = {"missing_speak": 0, "incomplete": 0}

    visited: set[Path] = set()
    queue: list[Path] = [p.resolve()]
    has_zero_guide = False
    while queue:
        cur_p = queue.pop(0)
        if cur_p in visited:
            continue
        visited.add(cur_p)
        cur_zero, siblings = _extract_single_intro_file(cur_p, errors, stiff_headlines, counters, decks_by_slug)
        has_zero_guide = has_zero_guide or cur_zero
        queue.extend(siblings)

    items_missing_speak = counters["missing_speak"]
    items_incomplete = counters["incomplete"]

    if stiff_headlines:
        target = errors if strict else warnings
        target.append({
            "rule": "stiff_intro_headlines",
            "count": len(stiff_headlines),
            "samples": stiff_headlines[:10],
            "message": "Some Intro Deck headlines still use stiff textbook prefixes",
        })
    if items_missing_speak > 0:
        warnings.append({
            "rule": "intro_deck_missing_speak_text",
            "count": items_missing_speak,
            "message": "Some intro deck items lack speakText audio cue",
        })
    if items_incomplete > 0:
        warnings.append({
            "rule": "intro_deck_incomplete_item",
            "count": items_incomplete,
            "message": "Some intro deck items lack symbol, reading, or meaning",
        })

    if not has_zero_guide and ("a1" in intro_file.lower() or "n5" in intro_file.lower() or "hsk1" in intro_file.lower() or "cards" in intro_file.lower()):
        warnings.append({
            "rule": "missing_zero_beginner_guide",
            "file": intro_file,
            "message": "Beginner A1/N5/HSK1 intro deck file has no zeroBeginnerGuide entry",
        })

    if lang.lower() == "zh":
        for slug, deck in decks_by_slug.items():
            for it in deck["items"]:
                blob = " ".join([it["symbol"], it["speakText"]])
                trad_m = TRADITIONAL_ONLY_HANZI_RE.search(blob)
                if trad_m:
                    errors.append({
                        "rule": "traditional_hanzi_leak",
                        "slug": slug,
                        "char": trad_m.group(0),
                        "message": f"Mandarin intro item uses Traditional Hanzi '{trad_m.group(0)}'",
                    })
                if PINYIN_SLASH_WRAP_RE.match(it["reading"].strip()):
                    errors.append({
                        "rule": "pinyin_wrapped_in_ipa_slashes",
                        "slug": slug,
                        "reading": it["reading"],
                        "message": "Mandarin intro reading must NOT be wrapped in /.../ slashes",
                    })

    if first_slug:
        if first_slug not in decks_by_slug:
            errors.append({
                "rule": "missing_first_lesson_intro",
                "slug": first_slug,
                "message": f"Opening lesson slug '{first_slug}' not found in {intro_file}",
            })
        elif not decks_by_slug[first_slug]["has_zero_guide"]:
            warnings.append({
                "rule": "zero_beginner_guide_not_on_lesson_1",
                "slug": first_slug,
                "message": f"zeroBeginnerGuide is missing on Lesson 1 ('{first_slug}')",
            })

    # Optional cross-check: verify SQL teaching lessons exist, headlines match, and micro-batch vocab coverage holds
    cross_checked = 0
    if sql_files:
        sql_state = replay_sql_files(sql_files, errors, warnings)
        units = sql_state["units"]
        ex_by_lesson: dict[str, list[dict]] = {}
        for ex in sql_state["exercises"].values():
            ex_by_lesson.setdefault(ex["lesson_id"], []).append(ex)

        for lid, les in sql_state["lessons"].items():
            slug = les["slug"]
            if not slug or slug == lid or CHECKPOINT_SLUG_RE.search(slug):
                continue
            unit = units.get(les["unit_id"], {})
            if unit.get("unit_type") == "diagnostic_exam":
                continue
            cross_checked += 1
            if slug not in decks_by_slug:
                warnings.append({
                    "rule": "sql_lesson_missing_intro_deck",
                    "slug": slug,
                    "title": les["title"],
                    "message": f"Teaching lesson '{slug}' from SQL has no entry in {intro_file}",
                })
                continue

            deck = decks_by_slug[slug]
            if deck["headline"] and les["title"] and deck["headline"] != les["title"]:
                warnings.append({
                    "rule": "intro_headline_mismatch_sql_title",
                    "slug": slug,
                    "intro_headline": deck["headline"],
                    "sql_title": les["title"],
                    "message": "Intro Deck headline differs from SQL lesson title",
                })

            # Micro-Batch Anti-Skip vocab coverage check on vocabulary & Unit 0 lessons
            if "kosakata" in slug or "-u0-" in slug:
                corpus = " ".join(
                    " ".join([it["symbol"], it["speakText"], it["meaning"], it["mnemonic"], it["reading"]]).lower()
                    for it in deck["items"]
                )
                checked_answers = 0
                matched_answers = 0
                missing_terms: list[str] = []
                for ex in ex_by_lesson.get(lid, []):
                    if ex["ex_type"] != "fill_blank":
                        continue
                    try:
                        ans_obj = json.loads(ex["ans_raw"])
                    except json.JSONDecodeError:
                        continue
                    sel_text = ans_obj.get("selected") if isinstance(ans_obj, dict) else None
                    if not isinstance(sel_text, str):
                        continue
                    toks = _extract_vocab_tokens(sel_text)
                    if not toks:
                        continue
                    checked_answers += 1
                    hit = any(
                        tok in corpus
                        or (len(tok) >= 5 and tok[:4] in corpus)
                        or (
                            HANZI_CHAR_RE.search(tok)
                            and any(ch in corpus for ch in HANZI_CHAR_RE.findall(tok))
                        )
                        for tok in toks
                    )
                    if hit:
                        matched_answers += 1
                    else:
                        missing_terms.append(sel_text)

                if checked_answers >= 3 and (matched_answers / checked_answers) < 0.5:
                    warnings.append({
                        "rule": "intro_vocab_coverage_gap",
                        "slug": slug,
                        "matched": matched_answers,
                        "checked": checked_answers,
                        "missing_samples": missing_terms[:5],
                        "message": f"Fewer than half of tested fill_blank answers ({matched_answers}/{checked_answers}) appear in Intro Deck",
                    })

    report = {
        "command": "audit-intros",
        "language": lang,
        "strict": strict,
        "intro_file": intro_file,
        "deck_count": len(decks_by_slug),
        "sql_lessons_cross_checked": cross_checked,
        "has_zero_beginner_guide": has_zero_guide,
        "error_count": len(errors),
        "warning_count": len(warnings),
        "errors": errors,
        "warnings": warnings,
    }
    write_report(output, report)
    print(f"audit-intros complete -> {output} (errors={len(errors)}, warnings={len(warnings)})")
    return 1 if errors else 0


def audit_ui_copy(frontend_dir: str, strict: bool, output: str) -> int:
    errors: list[dict] = []
    warnings: list[dict] = []
    root = Path(frontend_dir)

    shared_targets = [
        root / "shared" / "components" / "ui" / "TierUpgradeBanner.tsx",
        root / "features" / "pricing" / "pages" / "PricingPage.tsx",
        root / "features" / "landing" / "components" / "LandingPricingSection.tsx",
        root / "features" / "flashcard" / "pages" / "FlashcardPage.tsx",
        root / "features" / "flashcard" / "components" / "FlashcardDeckCard.tsx",
        root / "features" / "curriculum" / "components" / "map-view" / "CurriculumNodeDetailModal.tsx",
        root / "features" / "curriculum" / "hooks" / "useCurriculumPage.ts",
        root / "features" / "curriculum" / "pages" / "CurriculumPage.tsx",
        root / "features" / "exercise" / "hooks" / "useLessonCompletePage.ts",
        root / "features" / "gamification" / "hooks" / "useQuests.ts",
        root / "shared" / "hooks" / "layout" / "left-sidebar" / "useAppLeftSidebar.ts",
        root / "shared" / "hooks" / "layout" / "right-sidebar" / "useDailyLanguageCard.ts",
    ]

    for path in shared_targets:
        if not path.exists():
            warnings.append({"rule": "missing_ui_file", "file": str(path), "message": "Expected UI file not found"})
            continue

        text = path.read_text(encoding="utf-8")
        lines = text.splitlines()
        rel = str(path)
        bucket = errors if strict else warnings

        for idx, line in enumerate(lines, start=1):
            window = "\n".join(lines[max(0, idx - 11):min(len(lines), idx + 3)])
            if path.name == "TierUpgradeBanner.tsx" and "TOEFL" in line and "isGermanTrack" not in window and "Goethe" not in line:
                bucket.append({
                    "rule": "cefr_toefl_hardcode_leak",
                    "file": rel,
                    "line": idx,
                    "snippet": line.strip(),
                    "message": "TierUpgradeBanner uses 'TOEFL' for generic CEFR tracks (affects German track)",
                })
            if path.name == "PricingPage.tsx":
                if "TOEFL" in line and "Goethe" not in window and "Inggris" not in line:
                    bucket.append({
                        "rule": "pricing_toefl_only_cefr_leak",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "PricingPage mentions B2-C2 TOEFL without mentioning Goethe/German CEFR",
                    })
                if "Inggris US" in line and "Jerman" not in window:
                    bucket.append({
                        "rule": "pricing_missing_german_track",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "PricingPage lists Jepang & Inggris US without mentioning German track",
                    })
            if path.name == "LandingPricingSection.tsx":
                if "TOEFL" in line and "Goethe" not in line and "Inggris" not in line:
                    bucket.append({
                        "rule": "landing_toefl_only_cefr_leak",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "LandingPricingSection mentions TOEFL without mentioning Goethe/German CEFR",
                    })
                if "Inggris US" in line and "Jerman" not in line:
                    bucket.append({
                        "rule": "landing_missing_german_track",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "LandingPricingSection lists Jepang & Inggris US without mentioning German track",
                    })
            if path.name == "FlashcardPage.tsx":
                if "TOEFL" in line and "ENGLISH_DECK_CATEGORY_OPTIONS" not in window and "isGermanTrack" not in window and "Goethe" not in line:
                    bucket.append({
                        "rule": "flashcard_ungated_toefl_copy",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "FlashcardPage uses 'TOEFL' copy outside English/Goethe branch guard",
                    })
                if ("?? 'ja'" in line or "|| 'ja'" in line) and "activeLanguageCode" not in line:
                    errors.append({
                        "rule": "flashcard_ja_fallback_leak",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "FlashcardPage hardcodes 'ja' fallback instead of activeLanguageCode",
                    })
            if path.name == "CurriculumNodeDetailModal.tsx" and "inferGrammarLevelFromSlug" in line and "N5" in line:
                bucket.append({
                    "rule": "japanese_fallback_in_shared_modal",
                    "file": rel,
                    "line": idx,
                    "snippet": line.strip(),
                    "message": "inferGrammarLevelFromSlug falls back only to JLPT N5-N1",
                })
            if path.name == "FlashcardDeckCard.tsx" and "getThematicDeckKanji" in line:
                errors.append({
                    "rule": "kanji_watermark_on_non_ja",
                    "file": rel,
                    "line": idx,
                    "snippet": line.strip(),
                    "message": "Unscoped Kanji deck watermark helper found",
                })
            if path.name == "useCurriculumPage.ts" and "rawCurriculumData?.language?.code ?? 'ja'" in line:
                errors.append({
                    "rule": "curriculum_ja_fallback_leak",
                    "file": rel,
                    "line": idx,
                    "snippet": line.strip(),
                    "message": "Curriculum level fallback ignores URL language slug and drops to 'ja'",
                })
            if path.name == "useAppLeftSidebar.ts":
                if any(tok in line for tok in ("JLPT", "Hiragana", "'/kana/")) and "supportsKanaBoard" not in window:
                    bucket.append({
                        "rule": "sidebar_ungated_ja_copy",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "Left sidebar Japanese copy or /kana link lacks supportsKanaBoard guard",
                    })
            if path.name == "useDailyLanguageCard.ts":
                if ("|| 'ja'" in line or "?? 'ja'" in line) and "useActiveLanguageCode" not in text:
                    bucket.append({
                        "rule": "daily_card_fallback_to_ja",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "Daily language card falls back to 'ja' instead of consulting useActiveLanguageCode",
                    })
            if path.name == "CurriculumPage.tsx":
                if "Pelajari huruf Hiragana, Katakana, dan Kanji" in line:
                    bucket.append({
                        "rule": "curriculum_tour_hiragana_hardcode",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "CurriculumPage tour step 'nav-kana' hardcodes Hiragana/Kanji for non-Japanese tracks",
                    })
                if ("?? 'N5'" in line or "'/learn/n5-vokal-utama-hiragana'" in line) and not any(
                    guard in window for guard in ("selectedLanguage", "supportsKanaBoard")
                ):
                    bucket.append({
                        "rule": "curriculum_n5_fallback_leak",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "CurriculumPage falls back to JLPT N5 route/level without track branching",
                    })
            if path.name == "useLessonCompletePage.ts":
                if (
                    "levelMatch ? levelMatch[1].toUpperCase() : 'N5'" in line
                    or ("combined.includes('vokal')" in line and "'hiragana'" in window and "isJaTrack" not in window and "supportsKanaBoard" not in window)
                ):
                    bucket.append({
                        "rule": "lesson_complete_n5_hiragana_leak",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "useLessonCompletePage routes CEFR/'vokal' lessons to Japanese N5/hiragana flashcards",
                    })
            if path.name == "useQuests.ts":
                if "isEnglishLang ? 'A1' : 'N5'" in line:
                    bucket.append({
                        "rule": "quests_non_en_cefr_n5_leak",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "useQuests assumes non-English tracks (e.g. German/Mandarin) start at N5 instead of track beginner level",
                    })
                if "activeLevelCode === 'N5' || activeLevelCode === 'A1'" in line and "HSK1" not in window:
                    bucket.append({
                        "rule": "quests_missing_hsk1_mastery",
                        "file": rel,
                        "line": idx,
                        "snippet": line.strip(),
                        "message": "useQuests milestone check omits HSK1 mastery",
                    })

    report = {
        "command": "audit-ui-copy",
        "frontend_dir": frontend_dir,
        "strict": strict,
        "error_count": len(errors),
        "warning_count": len(warnings),
        "errors": errors,
        "warnings": warnings,
    }
    write_report(output, report)
    print(f"audit-ui-copy complete -> {output} (errors={len(errors)}, warnings={len(warnings)})")
    return 1 if errors else 0


def audit_snapshot(snapshot_json: str, strict: bool, output: str) -> int:
    p = Path(snapshot_json)
    if not p.exists():
        write_report(output, {"command": "audit-snapshot", "error_count": 1, "errors": [{"rule": "missing_snapshot", "file": snapshot_json}]})
        print(f"audit-snapshot failed -> {output} (file not found)", file=sys.stderr)
        return 1

    data = json.loads(p.read_text(encoding="utf-8"))
    errors: list[dict] = []
    warnings: list[dict] = []
    bucket = errors if strict else warnings

    for row in data.get("levels", []):
        lang = row.get("language_code", "")
        lvl = row.get("level_code", "")
        is_beginner = lvl in ("A1", "N5", "HSK1", "TOPIK1")
        if is_beginner and lang != "ja" and not row.get("has_unit0", False):
            warnings.append({
                "rule": "missing_unit0",
                "language": lang,
                "level": lvl,
                "message": f"{lang} {lvl} lacks Unit 0 alphabet/phonics foundation",
            })
        if is_beginner and row.get("curriculum_units", 0) < 30:
            warnings.append({
                "rule": "thin_beginner_coverage",
                "language": lang,
                "level": lvl,
                "units": row.get("curriculum_units", 0),
                "message": f"{lang} {lvl} has fewer than 30 curriculum units",
            })
        if row.get("empty_gp_quiz", 0) > 0:
            bucket.append({
                "rule": "grammar_missing_quiz",
                "language": lang,
                "level": lvl,
                "count": row.get("empty_gp_quiz"),
                "message": "Some grammar points lack interactive quiz items in learning_guide",
            })
        if row.get("title_short_mismatch", 0) > 0:
            bucket.append({
                "rule": "title_short_title_mismatch",
                "language": lang,
                "level": lvl,
                "count": row.get("title_short_mismatch"),
                "message": "Lessons exist where title != short_title",
            })

    report = {
        "command": "audit-snapshot",
        "snapshot_json": snapshot_json,
        "strict": strict,
        "error_count": len(errors),
        "warning_count": len(warnings),
        "errors": errors,
        "warnings": warnings,
    }
    write_report(output, report)
    print(f"audit-snapshot complete -> {output} (errors={len(errors)}, warnings={len(warnings)})")
    return 1 if errors else 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Automated Merantalk curriculum consistency auditor (skills-curriculum)."
    )
    sub = parser.add_subparsers(dest="command", required=True)

    p_sql = sub.add_parser("audit-sql", help="Audit .up.sql curriculum migration files sequentially.")
    p_sql.add_argument("--files", nargs="+", required=True, help="Ordered SQL migration files to replay & audit.")
    p_sql.add_argument("--lang", required=True, help="Language code (e.g., de, en-us, ja).")
    p_sql.add_argument("--output", required=True, help="Path to write JSON audit report.")
    p_sql.add_argument("--strict", action="store_true", help="Treat style/jargon/mismatch checks as errors.")

    p_intro = sub.add_parser("audit-intros", help="Audit frontend lessonIntro*.ts file.")
    p_intro.add_argument("--intro-file", required=True, help="Path to lessonIntro*.ts.")
    p_intro.add_argument("--lang", required=True, help="Language code.")
    p_intro.add_argument("--first-slug", help="Optional Lesson 1 slug expected to contain zeroBeginnerGuide.")
    p_intro.add_argument("--sql-files", nargs="+", help="Optional ordered SQL files to verify slug coverage & headline sync.")
    p_intro.add_argument("--output", required=True, help="Path to write JSON audit report.")
    p_intro.add_argument("--strict", action="store_true", help="Treat stiff headlines as errors.")

    p_ui = sub.add_parser("audit-ui-copy", help="Audit shared frontend components for cross-track copy leaks.")
    p_ui.add_argument("--frontend-dir", required=True, help="Path to frontend/src.")
    p_ui.add_argument("--output", required=True, help="Path to write JSON audit report.")
    p_ui.add_argument("--strict", action="store_true", help="Treat cross-track copy leaks as errors.")

    p_snap = sub.add_parser("audit-snapshot", help="Audit exported live DB curriculum snapshot JSON.")
    p_snap.add_argument("--snapshot-json", required=True, help="Path to snapshot JSON.")
    p_snap.add_argument("--output", required=True, help="Path to write JSON audit report.")
    p_snap.add_argument("--strict", action="store_true", help="Treat grammar/title gaps as errors.")

    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()

    if args.command == "audit-sql":
        return audit_sql(args.files, args.lang, args.strict, args.output)
    if args.command == "audit-intros":
        return audit_intros(args.intro_file, args.lang, args.strict, args.output, args.first_slug, args.sql_files)
    if args.command == "audit-ui-copy":
        return audit_ui_copy(args.frontend_dir, args.strict, args.output)
    if args.command == "audit-snapshot":
        return audit_snapshot(args.snapshot_json, args.strict, args.output)
    return 1


if __name__ == "__main__":
    sys.exit(main())
