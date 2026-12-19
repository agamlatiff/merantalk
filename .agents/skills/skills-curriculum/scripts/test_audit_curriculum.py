#!/usr/bin/env python3
"""Unit tests for audit_curriculum.py (skills-curriculum)."""

import json
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import audit_curriculum as ac  # noqa: E402


class AuditCurriculumTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        self.tmp_dir = Path(self._tmp.name)

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def _run_sql(self, sql_map: dict[str, str], lang: str = "de", strict: bool = False) -> tuple[int, dict]:
        up_files: list[str] = []
        for fname, content in sql_map.items():
            fpath = self.tmp_dir / fname
            fpath.write_text(content, encoding="utf-8")
            if fname.endswith(".up.sql"):
                up_files.append(str(fpath))
        out = self.tmp_dir / "report.json"
        rc = ac.audit_sql(up_files, lang, strict, str(out))
        return rc, json.loads(out.read_text(encoding="utf-8"))

    def test_template_migration_passes_strict_zero_warnings(self) -> None:
        up_sql = """
BEGIN;
INSERT INTO grammar_points ("id", "level_id", "code", "category", "title", "formula", "explanation", "order_index", "created_at", "examples", "formula_reading", "learning_guide") VALUES (
  'd2000001-0000-4000-8000-000000009999',
  'f8410743-c289-4c3c-8216-274c2812f63a',
  'GP-DE-A2-001',
  'sentence_pattern',
  'Memberi Alasan Jelas dengan "weil"',
  '..., weil [Subjek] ... [Verb]',
  'Kata kerja pindah ke akhir setelah weil.',
  1,
  '2026-12-05T00:00:00+00:00',
  '[{"jp":"Ich bleibe zu Hause, weil ich arbeite.","reading":"/vaɪ̯l/","id":"Saya di rumah."}]'::jsonb,
  '..., weil ich arbeite.',
  '{"analogy":"Magnet kata kerja.","steps":["Langkah 1"],"forms":[{"label":"Contoh","jp":"weil ich arbeite"}],"mistakes":[{"wrong":"weil ich arbeite heute","right":"weil ich heute arbeite","why":"Verb di akhir."}],"breakdowns":[{"tokens":[{"jp":"weil ich arbeite"}]}],"quiz":[{"question":"Q?","options":["weil","und"],"answer":0}]}'::jsonb
);
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at") VALUES (
  'u-a2-1', 'f8410743-c289-4c3c-8216-274c2812f63a', 'Alasan & Rencana Kerja',
  'Kosakata jadwal kerja 0–1.000 hari dan izin. Fokus menyusun alasan alami.', 'curriculum', 1, '2026-12-05T00:00:00+00:00'
);
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES (
  'l-a2-1', 'u-a2-1', 'Menjelaskan Alasan Tidak Hadir', 20, 1, '2026-12-05T00:00:00+00:00', 'de-a2-u1-kosakata', 'cards', 'Menjelaskan Alasan Tidak Hadir'
);
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('e-1', 'l-a2-1', 'd2000001-0000-4000-8000-000000009999', 'reading', 'fill_blank', 'Lengkapi [blank]:', '{"sentence_template":"Ich komme nicht, [blank] ich Fieber habe.","options":["weil","oder","aber","denn"]}'::jsonb, '{"selected":"weil"}'::jsonb, NULL, NULL, 'Ok.', 1, '2026-12-05T00:00:00+00:00'),
  ('e-2', 'l-a2-1', 'd2000001-0000-4000-8000-000000009999', 'listening', 'listening_choice', 'Dengarkan:', '{"audio_text":"weil der Zug Verspätung hat","options":[{"id":"opt_1","text":"A"},{"id":"opt_2","text":"B"}]}'::jsonb, '{"selected_id":"opt_1"}'::jsonb, NULL, NULL, 'Ok.', 2, '2026-12-05T00:00:00+00:00'),
  ('e-3', 'l-a2-1', 'd2000001-0000-4000-8000-000000009999', 'writing', 'sentence_builder', 'Susun:', '{"romaji":"Hochdeutsch A2","tokens":["ich","weil","arbeite."]}'::jsonb, '["weil","ich","arbeite."]'::jsonb, NULL, NULL, 'Ok.', 3, '2026-12-05T00:00:00+00:00'),
  ('e-4', 'l-a2-1', 'd2000001-0000-4000-8000-000000009999', 'speaking', 'speaking_repeat', 'Ucapkan:', '{"romaji":"Hochdeutsch A2","display_text":"weil ich heute arbeite."}'::jsonb, '{"expected_transcript":"weil ich heute arbeite."}'::jsonb, NULL, NULL, 'Ok.', 4, '2026-12-05T00:00:00+00:00');
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'd-1', 'de', 'Kerja A2', 'Kosakata kerja.', 'academic_goethe', 'briefcase', 'sky', 'A2', 1, '2026-12-05T00:00:00+00:00', 'de-a2-work'
);
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c-1', 'd-1', 'die Verspätung', '/diː fɛɐ̯ˈʃpɛːtʊŋ/', 'Keterlambatan', 'Kata Benda', 1, '2026-12-05T00:00:00+00:00'
);
COMMIT;
"""
        down_sql = "BEGIN;\nDELETE FROM units WHERE id = 'u-a2-1';\nCOMMIT;\n"
        rc, rep = self._run_sql({"0001_test.up.sql": up_sql, "0001_test.down.sql": down_sql}, lang="de", strict=True)
        self.assertEqual(rc, 0)
        self.assertEqual(rep["error_count"], 0)
        self.assertEqual(rep["warning_count"], 0)

    def test_cross_track_flashcard_and_fk_delete_and_empty_down(self) -> None:
        up_sql = """
BEGIN;
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES
  ('l-1', 'u-1', 'Judul Sama', 10, 1, '2026-12-05T00:00:00+00:00', 'de-a1-u1-a', 'cards', 'Judul Sama');
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('ex-del', 'l-1', NULL, 'writing', 'sentence_builder', 'Broken', '{"tokens":["a"]}'::jsonb, '["missing"]'::jsonb, NULL, NULL, 'x', 1, '2026-12-05T00:00:00+00:00');
DELETE FROM exercises WHERE lesson_id = 'l-1';
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES
  ('d-bad', 'de', 'Salah Kategori', 'Desc', 'academic_toefl', 'book', 'blue', 'A1', 1, '2026-12-05T00:00:00+00:00', 'de-bad');
COMMIT;
"""
        rc, rep = self._run_sql({"0002_del.up.sql": up_sql, "0002_del.down.sql": "-- empty comment only\n"}, lang="de")
        self.assertEqual(rc, 1)
        err_rules = {e["rule"] for e in rep["errors"]}
        warn_rules = {w["rule"] for w in rep["warnings"]}
        self.assertIn("flashcard_cross_track_category", err_rules)
        self.assertNotIn("sentence_builder_token_mismatch", err_rules)
        self.assertIn("empty_down_migration", warn_rules)

    def test_fill_blank_variants_and_unit_desc_budget(self) -> None:
        up_sql = """
BEGIN;
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at") VALUES
  ('u-long', 'd3829947-c82f-4cd2-a626-98b61e36d4ff', 'Salam Pertama', 'Kalimat satu. Kalimat dua! Kalimat tiga?', 'curriculum', 1, '2026-12-05T00:00:00+00:00'),
  ('u-exam', 'd3829947-c82f-4cd2-a626-98b61e36d4ff', 'Ujian A1', 'Tes simulasi.', 'diagnostic_exam', 2, '2026-12-05T00:00:00+00:00');
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES
  ('l-ja', 'u-long', 'Salam Harian', 10, 1, '2026-12-05T00:00:00+00:00', 'n5-u1-a', 'cards', 'Salam Harian'),
  ('l-ex', 'u-exam', 'Simulasi', 20, 1, '2026-12-05T00:00:00+00:00', 'n5-exam', 'trophy', 'Simulasi');
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('e-dict', 'l-ja', NULL, 'reading', 'fill_blank', 'Pilih:', '{"target_word":"日本人","options":[{"id":"にほんじん","text":"にほんじん (Nihonjin)"},{"id":"a","text":"a"}]}'::jsonb, '{"selected":"にほんじん"}'::jsonb, NULL, NULL, 'ok', 1, '2026-12-05T00:00:00+00:00'),
  ('e-ex1', 'l-ex', NULL, 'reading', 'fill_blank', 'Soal 1:', '{"sentence_template":"A [blank]","options":["1","2"]}'::jsonb, '{"selected":"1"}'::jsonb, NULL, NULL, 'ok', 1, '2026-12-05T00:00:00+00:00');
COMMIT;
"""
        rc, rep = self._run_sql({"0003_ja.up.sql": up_sql, "0003_ja.down.sql": "BEGIN;\nDELETE FROM units;\nCOMMIT;\n"}, lang="ja")
        self.assertEqual(rc, 0)
        warn_rules = {w["rule"] for w in rep["warnings"]}
        self.assertIn("unit_description_exceeds_budget", warn_rules)
        self.assertIn("diagnostic_exam_exercise_count", warn_rules)

    def test_ui_copy_catches_lesson_complete_and_quests_leaks(self) -> None:
        fe = self.tmp_dir / "frontend_src"
        (fe / "features" / "exercise" / "hooks").mkdir(parents=True)
        (fe / "features" / "gamification" / "hooks").mkdir(parents=True)
        (fe / "features" / "exercise" / "hooks" / "useLessonCompletePage.ts").write_text(
            "const targetLevel = levelMatch ? levelMatch[1].toUpperCase() : 'N5'\n", encoding="utf-8"
        )
        (fe / "features" / "gamification" / "hooks" / "useQuests.ts").write_text(
            "const beginnerLevelCode = isEnglishLang ? 'A1' : 'N5'\n", encoding="utf-8"
        )
        out = self.tmp_dir / "ui.json"
        rc = ac.audit_ui_copy(str(fe), True, str(out))
        self.assertEqual(rc, 1)
        rep = json.loads(out.read_text(encoding="utf-8"))
        rules = {e["rule"] for e in rep["errors"]}
        self.assertIn("lesson_complete_n5_hiragana_leak", rules)
        self.assertIn("quests_non_en_cefr_n5_leak", rules)


    def test_ddl_varchar48_and_enum_checks(self) -> None:
        long_title = "Judul Ini Sengaja Sangat Panjang Melebihi Empat Puluh Delapan Karakter"
        up_sql = f"""
BEGIN;
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at") VALUES
  ('u-bad', 'd3829947-c82f-4cd2-a626-98b61e36d4ff', 'Unit Test', 'Deskripsi singkat.', 'invalid_type', 1, '2026-12-05T00:00:00+00:00');
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES
  ('l-bad', 'u-bad', '{long_title}', 10, 1, '2026-12-05T00:00:00+00:00', 'de-a2-u1-bad', 'cards', '{long_title}');
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('e-bad', 'l-bad', NULL, 'reading', 'multiple_choice_legacy', 'Bad type', '{{}}'::jsonb, '{{}}'::jsonb, NULL, NULL, 'x', 1, '2026-12-05T00:00:00+00:00');
COMMIT;
"""
        rc, rep = self._run_sql({"0004_ddl.up.sql": up_sql, "0004_ddl.down.sql": "BEGIN;\nDELETE FROM units WHERE id = 'u-bad';\nCOMMIT;\n"}, lang="de", strict=True)
        self.assertEqual(rc, 1)
        err_rules = {e["rule"] for e in rep["errors"]}
        self.assertIn("unit_type_check", err_rules)
        self.assertIn("lesson_short_title_exceeds_varchar48", err_rules)
        self.assertIn("lesson_title_exceeds_short_title_budget", err_rules)
        self.assertIn("exercise_type_check", err_rules)

    def test_mandarin_hsk1_validators_and_writing_trace(self) -> None:
        up_sql = """
BEGIN;
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at") VALUES
  ('u-zh-0', 'a198e0df-4b39-48dc-84e5-9a99f2fd4cb8', 'Empat Nada Pinyin', 'Kenali empat nada Mandarin dari nol.', 'curriculum', 0, '2026-12-10T00:00:00+00:00');
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES
  ('l-zh-0', 'u-zh-0', 'Mengenal Empat Nada Dasar', 20, 1, '2026-12-10T00:00:00+00:00', 'zh-hsk1-u0-empat-nada', 'cards', 'Mengenal Empat Nada Dasar');
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('e-zh-1', 'l-zh-0', NULL, 'writing', 'writing_trace', 'Tulis Hanzi 人:', '{"hanzi":"人","pinyin":"rén","expected_strokes":2}'::jsonb, '{"character":"人"}'::jsonb, NULL, NULL, 'Ok.', 1, '2026-12-10T00:00:00+00:00'),
  ('e-zh-bad', 'l-zh-0', NULL, 'reading', 'fill_blank', 'Arti 學習:', '{"sentence_template":"我喜欢[blank]。","options":["學習","看书"]}'::jsonb, '{"selected":"學習"}'::jsonb, NULL, NULL, 'Trad.', 2, '2026-12-10T00:00:00+00:00');
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES
  ('d-zh-ok', 'zh', 'Nada & Radikal', 'Radikal dasar.', 'pinyin_radicals', 'book', 'amber', 'HSK1', 1, '2026-12-10T00:00:00+00:00', 'zh-hsk1-radicals'),
  ('d-zh-badcat', 'zh', 'Salah Cat', 'Desc', 'academic_goethe', 'book', 'amber', 'HSK1', 2, '2026-12-10T00:00:00+00:00', 'zh-hsk1-badcat');
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES
  ('c-zh-slash', 'd-zh-ok', '你好', '/nǐ hǎo/', 'Halo', 'Frasa', 1, '2026-12-10T00:00:00+00:00');
COMMIT;
"""
        rc, rep = self._run_sql({"0005_zh.up.sql": up_sql, "0005_zh.down.sql": "BEGIN;\nDELETE FROM units WHERE id = 'u-zh-0';\nCOMMIT;\n"}, lang="zh", strict=True)
        self.assertEqual(rc, 1)
        err_rules = {e["rule"] for e in rep["errors"]}
        self.assertIn("traditional_hanzi_leak", err_rules)
        self.assertIn("flashcard_invalid_hsk_category", err_rules)
        self.assertIn("pinyin_wrapped_in_ipa_slashes", err_rules)
        self.assertNotIn("writing_trace_missing_character", err_rules)

    def test_mandarin_unit0_phonetics_first_gate(self) -> None:
        up_lines = [
            "BEGIN;",
            "INSERT INTO units (\"id\", \"level_id\", \"title\", \"description\", \"unit_type\", \"order_index\", \"created_at\") VALUES ('u-zh-u0', 'a198e0df-4b39-48dc-84e5-9a99f2fd4cb8', 'Fondasi Nada Pinyin', 'Kenali empat nada dan konsonan Pinyin dasar.', 'curriculum', 0, '2026-12-10T00:00:00+00:00');",
        ]
        for idx in range(1, 5):
            up_lines.append(
                f"INSERT INTO lessons (\"id\", \"unit_id\", \"title\", \"xp_reward\", \"order_index\", \"created_at\", \"slug\", \"icon_name\", \"short_title\") VALUES ('l-zh-u0-{idx}', 'u-zh-u0', 'Latih Nada Dasar {idx}', 20, {idx}, '2026-12-10T00:00:00+00:00', 'zh-hsk1-u0-l{idx}', 'cards', 'Latih Nada Dasar {idx}');"
            )
        # Only 1 writing_trace (< 6) + fill_blank with Hanzi missing [blank] pinyin
        up_lines.append(
            "INSERT INTO exercises (\"id\", \"lesson_id\", \"grammar_point_id\", \"skill_pillar\", \"exercise_type\", \"prompt\", \"content\", \"correct_answer\", \"acceptable_answers\", \"diagnostic_rubric\", \"explanation\", \"order_index\", \"created_at\") VALUES "
            "('e-u0-wt1', 'l-zh-u0-1', NULL, 'writing', 'writing_trace', 'Tulis goresan 人:', '{\"hanzi\":\"人\",\"pinyin\":\"rén\",\"expected_strokes\":2}'::jsonb, '{\"character\":\"人\"}'::jsonb, NULL, NULL, 'Ok.', 1, '2026-12-10T00:00:00+00:00'),"
            "('e-u0-fb-no-pinyin', 'l-zh-u0-1', NULL, 'reading', 'fill_blank', 'Lengkapi:', '{\"sentence_template\":\"我爱[blank]。\",\"options\":[\"妈妈\",\"爸爸\"]}'::jsonb, '{\"selected\":\"妈妈\"}'::jsonb, NULL, NULL, 'Ok.', 2, '2026-12-10T00:00:00+00:00');"
        )
        up_lines.append("COMMIT;")
        rc, rep = self._run_sql(
            {
                "0006_u0.up.sql": "\n".join(up_lines) + "\n",
                "0006_u0.down.sql": "BEGIN;\nDELETE FROM units WHERE id = 'u-zh-u0';\nCOMMIT;\n",
            },
            lang="zh",
            strict=True,
        )
        self.assertEqual(rc, 1)
        err_rules = {e["rule"] for e in rep["errors"]}
        self.assertIn("zh_unit0_insufficient_writing_trace", err_rules)
        self.assertIn("zh_unit0_fill_blank_missing_pinyin_guide", err_rules)

    def test_semantic_speaking_keyword_pinyin_leak_and_starter_hanzi(self) -> None:
        up_sql = """
BEGIN;
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('e-zh-sr-miss', 'zh-hsk2-u1-kosakata', NULL, 'speaking', 'speaking_repeat', 'Ucapkan contoh pemakaian kata ''远'' dengan nada Mandarin yang jelas:', '{"display_text":"今天比昨天冷一点儿。","audio_text":"今天比昨天冷一点儿。"}'::jsonb, '{"expected_transcript":"今天比昨天冷一点儿。"}'::jsonb, NULL, NULL, 'Ok.', 1, '2026-12-10T00:00:00+00:00'),
  ('e-zh-fb-leak', 'zh-hsk3-u4-kosakata', NULL, 'reading', 'fill_blank', 'Pilih:', '{"sentence_template":"姐姐喜欢[blank]做饭[blank]听音乐。","pinyin":"Jiějie xǐhuan [blank] zuòfàn yìbiān tīng yīnyuè.","options":["一边","先"]}'::jsonb, '{"selected":"一边"}'::jsonb, NULL, NULL, 'Ok.', 2, '2026-12-10T00:00:00+00:00'),
  ('e-zh-wt-old', 'l-hsk5', NULL, 'writing', 'writing_trace', 'Tulis aksara kunci 山:', '{"target_character":"山","pinyin":"shān","expected_strokes":3}'::jsonb, '{"character":"山"}'::jsonb, NULL, NULL, 'Ok.', 3, '2026-12-10T00:00:00+00:00');
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at") VALUES
  ('u-hsk5', '78103873-45ab-4c5e-8545-6671ca7f0a57', 'Tekad C1', 'Deskripsi singkat.', 'curriculum', 1, '2026-12-10T00:00:00+00:00');
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES
  ('l-hsk5', 'u-hsk5', 'Menulis Aksara C1', 20, 1, '2026-12-10T00:00:00+00:00', 'zh-hsk5-u1-menulis', 'cards', 'Menulis Aksara C1');
COMMIT;
"""
        rc, rep = self._run_sql(
            {
                "0007_sem.up.sql": up_sql,
                "0007_sem.down.sql": "BEGIN;\nDELETE FROM units WHERE id = 'u-hsk5';\nCOMMIT;\n",
            },
            lang="zh",
            strict=True,
        )
        self.assertEqual(rc, 1)
        err_rules = {e["rule"] for e in rep["errors"]}
        self.assertIn("speaking_repeat_keyword_missing", err_rules)
        self.assertIn("fill_blank_reading_blank_mismatch", err_rules)
        self.assertIn("zh_writing_trace_recycled_starter_hanzi", err_rules)
        self.assertNotIn("writing_trace_missing_character", err_rules)

    def test_nested_sql_replace_on_grammar_learning_guide_preserves_json(self) -> None:
        up_sql = """
BEGIN;
INSERT INTO grammar_points ("id", "code", "title", "category", "formula", "explanation", "examples", "learning_guide") VALUES
  ('gp-rep-1', 'GP-JA-N4-REP', 'Memberi & Menerima', 'conjugation', 'AはBに〜てあげる', 'Penjelasan.', '[{"jp":"あげる","reading":"ageru","id":"memberi"}]'::jsonb, '{"analogy":"Membantu Org Lain dan Dibantu Org Lain. Ke org lain.", "when_to_use":["A"], "formula_parts":[{"text":"X"}], "steps":["S1"], "breakdowns":[{"tokens":[{"jp":"X"}]}], "forms":[{"jp":"F1","id":"Arti"}], "mistakes":[{"wrong":"W","right":"R","why":"Y"}], "quiz":[{"question":"Q","options":["A","B"],"answer":0,"why":"Y"}]}'::jsonb);
UPDATE grammar_points SET learning_guide = replace(replace(replace(learning_guide::text, 'Membantu Org Lain', 'Membantu Orang Lain'), 'Dibantu Org Lain', 'Dibantu Orang Lain'), 'Ke org lain', 'Ke orang lain')::jsonb WHERE id = 'gp-rep-1';
COMMIT;
"""
        rc, rep = self._run_sql(
            {
                "0008_gp_replace.up.sql": up_sql,
                "0008_gp_replace.down.sql": "BEGIN;\nDELETE FROM grammar_points WHERE id = 'gp-rep-1';\nCOMMIT;\n",
            },
            lang="ja",
            strict=True,
        )
        self.assertEqual(rc, 0, msg=f"unexpected errors/warnings: {rep}")

    def test_en_us_a1_regression_guards(self) -> None:
        bad_sql = """
BEGIN;
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at") VALUES
  ('u-en1', 'e1000001-0000-4000-8000-000000000001', 'Menyapa Orang', 'Latihan sapaan.', 'curriculum', 1, '2026-12-10T00:00:00+00:00');
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title") VALUES
  ('l-en1', 'u-en1', 'Sapaan Harian', 10, 1, '2026-12-10T00:00:00+00:00', 'en-a1-u1-sapaan', 'cards', 'Sapaan Harian');
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
  ('e-en-sb', 'l-en1', NULL, 'writing', 'sentence_builder', 'Susun:', '{"romaji":"American English A1","tokens":["Hi","there"],"target_translation":"Hai"}'::jsonb, '["Hi","there"]'::jsonb, NULL, NULL, 'ok', 1, '2026-12-10T00:00:00+00:00'),
  ('e-en-sr', 'l-en1', NULL, 'speaking', 'speaking_repeat', 'Ucapkan:', '{"romaji":"American English A1 — intonasi alami","display_text":"Hi there","phonetic_breakdown":"Hai dher"}'::jsonb, '{"expected_transcript":"Hi there"}'::jsonb, NULL, NULL, 'ok', 2, '2026-12-10T00:00:00+00:00'),
  ('e-en-mb', 'l-en1', NULL, 'reading', 'fill_blank', 'Isi:', '{"sentence_template":"Meet [blank] Zoom [blank] Friday.","options":["on / on","at / in"]}'::jsonb, '{"selected":"on / on"}'::jsonb, NULL, NULL, 'ok', 3, '2026-12-10T00:00:00+00:00'),
  ('e-en-sp', 'l-en1', NULL, 'reading', 'fill_blank', 'Isi:', '{"sentence_template":"You want [blank]?","options":["cash back","refund"],"translation":"Mau tarik tunai (cash back)?"}'::jsonb, '{"selected":"cash back"}'::jsonb, NULL, NULL, 'ok', 4, '2026-12-10T00:00:00+00:00'),
  ('e-en-id', 'l-en1', NULL, 'reading', 'fill_blank', 'Isi:', '{"sentence_template":"Huruf H yang tidak dibaca adalah [blank].","options":["bisu","keras"],"translation":"Huruf H di awal honest bisu."}'::jsonb, '{"selected":"bisu"}'::jsonb, NULL, NULL, 'ok', 5, '2026-12-10T00:00:00+00:00');
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES
  ('fc-d1', 'en-us', 'Deck Satu', 'Desc.', 'daily', 'book', '#2563EB', 'A1', 1, '2026-12-10T00:00:00+00:00', 'en-a1-d1');
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES
  ('fc-c1', 'fc-d1', 'Hometown', '/ˈhoʊmtaʊn/', 'kampung halaman', 'Nomina', 1, '2026-12-10T00:00:00+00:00'),
  ('fc-c2', 'fc-d1', 'hometown', '/ˈhoʊmtaʊn/', 'kampung halaman', 'Nomina', 2, '2026-12-10T00:00:00+00:00');
COMMIT;
"""
        rc, rep = self._run_sql(
            {
                "0009_en_a1_bad.up.sql": bad_sql,
                "0009_en_a1_bad.down.sql": "BEGIN;\nDELETE FROM units WHERE id = 'u-en1';\nCOMMIT;\n",
            },
            lang="en-us",
            strict=True,
        )
        self.assertEqual(rc, 1)
        err_rules = {e["rule"] for e in rep["errors"]}
        self.assertIn("en_a1_non_ipa_romaji_leak", err_rules)
        self.assertIn("en_a1_string_phonetic_breakdown", err_rules)
        self.assertIn("en_a1_multi_blank", err_rules)
        self.assertIn("en_a1_fill_blank_translation_spoiler", err_rules)
        self.assertIn("en_a1_indonesian_template_translation", err_rules)
        self.assertIn("en_a1_duplicate_flashcard_front_text", err_rules)


if __name__ == "__main__":
    unittest.main()
