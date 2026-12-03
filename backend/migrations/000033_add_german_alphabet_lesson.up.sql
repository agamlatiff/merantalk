-- Migration 000033: Add German (de) A1 Opening Unit 0 & Lesson 0 for Alphabet & Phonics (Ä, Ö, Ü, ß, ei/ie, sch, ch, w/v/z)
-- Totals added: 1 Unit (order_index = 0), 1 Lesson (de-a1-u0-huruf-bunyi), 8 Exercises
BEGIN;

-- 1. UNIT 0 (Opening German Alphabet & Phonics Unit before Unit 1)
INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at")
VALUES (
  'd4000001-0000-4000-8000-000000000000',
  'd3829947-c82f-4cd2-a626-98b61e36d4ff',
  'Pengenalan Huruf Khusus & Bunyi Dasar Jerman (Ä, Ö, Ü, ß)',
  'Langkah pertama dari nol sebelum masuk kosakata: kenali 4 huruf khusus Jerman (Ä, Ö, Ü, ß), huruf A–Z yang bunyinya unik (W, V, J, Z), serta gabungan bunyi ei, ie, eu, sch, dan ch.',
  'curriculum',
  0,
  '2026-12-03T00:00:00+00:00'
)
ON CONFLICT ("id") DO UPDATE SET
  "level_id" = EXCLUDED."level_id",
  "title" = EXCLUDED."title",
  "description" = EXCLUDED."description",
  "unit_type" = EXCLUDED."unit_type",
  "order_index" = EXCLUDED."order_index";

-- 2. LESSON 0 (de-a1-u0-huruf-bunyi)
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title")
VALUES (
  'd4100001-0000-4000-8000-000000000000',
  'd4000001-0000-4000-8000-000000000000',
  'Huruf Khusus & Bunyi Dasar Jerman (Ä, Ö, Ü, ß)',
  15,
  1,
  '2026-12-03T00:00:00+00:00',
  'de-a1-u0-huruf-bunyi',
  'translate',
  'Huruf & Bunyi'
)
ON CONFLICT ("id") DO UPDATE SET
  "unit_id" = EXCLUDED."unit_id",
  "title" = EXCLUDED."title",
  "xp_reward" = EXCLUDED."xp_reward",
  "order_index" = EXCLUDED."order_index",
  "slug" = EXCLUDED."slug",
  "icon_name" = EXCLUDED."icon_name",
  "short_title" = EXCLUDED."short_title";

-- 3. 8 INTERACTIVE EXERCISES (Ä, Ö, Ü, ß, ei/ie, sch, w/v, z)
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009001',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'reading',
  'fill_blank',
  'Pilih huruf khusus Jerman (Eszett) yang selalu dibaca "s" tajam, bukan "b".',
  '{"options":["ß","ä","ö","ü"],"translation":"Eszett = s tajam (contoh: Straße)","sentence_template":"Pada kata \"Stra[blank]e\" (jalan), huruf khusus Jerman ini selalu dibaca \"s\" tajam."}'::jsonb,
  '{"selected":"ß"}'::jsonb,
  NULL,
  NULL,
  'Huruf ß (Eszett / scharfes S) selalu dibaca "s" tajam setelah vokal panjang atau diftong, tidak pernah dibaca "b".',
  1,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009002',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'listening',
  'listening_choice',
  'Dengarkan audio kata pamitan santai ini. Kata Jerman mana yang memakai huruf Ü (U-Umlaut)?',
  '{"options":[{"id":"opt_1","text":"Tschüss (ü)"},{"id":"opt_2","text":"schön (ö)"},{"id":"opt_3","text":"Mädchen (ä)"},{"id":"opt_4","text":"Straße (ß)"}],"audio_text":"Tschüss"}'::jsonb,
  '{"selected_id":"opt_1"}'::jsonb,
  NULL,
  NULL,
  '"Tschüss" memakai huruf Ü (U-Umlaut): bentuk bibir bulat seperti "u", lalu ucapkan "i".',
  2,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009003',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'reading',
  'fill_blank',
  'Pilih huruf Umlaut untuk kata "indah / bagus" (bibir bulat "o", ucapkan "e").',
  '{"options":["ö","ü","ä","ß"],"translation":"schön = indah / bagus","sentence_template":"Kata \"sch[blank]n\" (indah) memakai huruf O-Umlaut."}'::jsonb,
  '{"selected":"ö"}'::jsonb,
  NULL,
  NULL,
  'Huruf ö (O-Umlaut) pada kata "schön" diucapkan dengan bibir bulat seperti "o" namun lidah mengucapkan "e".',
  3,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009004',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'reading',
  'fill_blank',
  'Ingat aturan diftong Jerman: gabungan huruf mana yang selalu dibaca "ai"?',
  '{"options":["ie","ei","eu","äu"],"translation":"heiße = bernama (dibaca HAI-se)","sentence_template":"Pada kata \"h[blank]ße\" (bernama), pasangan vokal yang dibaca \"ai\" adalah..."}'::jsonb,
  '{"selected":"ei"}'::jsonb,
  NULL,
  NULL,
  'Aturan emas: "ei" selalu dibaca "ai" (heiße = HAI-se, eins = ains), sedangkan "ie" selalu dibaca "i" panjang (wie = vi).',
  4,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009005',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'listening',
  'listening_choice',
  'Dengarkan audio kata "air" dalam bahasa Jerman. Huruf awal mana yang berbunyi "v"?',
  '{"options":[{"id":"opt_1","text":"Vater (V = f)"},{"id":"opt_2","text":"Wasser (W = v)"},{"id":"opt_3","text":"Zeit (Z = ts)"},{"id":"opt_4","text":"Ja (J = y)"}],"audio_text":"Wasser"}'::jsonb,
  '{"selected_id":"opt_2"}'::jsonb,
  NULL,
  NULL,
  'Dalam bahasa Jerman, huruf W selalu dibaca "v" ("Wasser" = VA-ser), sedangkan huruf V umumnya dibaca "f" ("Vater" = FA-ter).',
  5,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009006',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'reading',
  'fill_blank',
  'Pilih trigraf Jerman yang menyatu menjadi bunyi "sy" lembut.',
  '{"options":["sch","ch","st","pf"],"translation":"Schule = sekolah (SYU-le)","sentence_template":"Pada kata \"[blank]ule\" (sekolah), tiga huruf ini dibaca menjadi satu bunyi \"sy\" lembut."}'::jsonb,
  '{"selected":"sch"}'::jsonb,
  NULL,
  NULL,
  'Trigraf "sch" selalu dibaca "sy" lembut seperti pada kata "Schule" (SYU-le) dan "schön" (syoen).',
  6,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009007',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'listening',
  'listening_choice',
  'Dengarkan audio ini. Kata mana yang diawali huruf Z (dibaca "ts" tajam)?',
  '{"options":[{"id":"opt_1","text":"Sonne (S = z lembut)"},{"id":"opt_2","text":"Zeit (Z = ts tajam)"},{"id":"opt_3","text":"Schule (sch = sy)"},{"id":"opt_4","text":"Deutsch (eu = oi)"}],"audio_text":"Zeit"}'::jsonb,
  '{"selected_id":"opt_2"}'::jsonb,
  NULL,
  NULL,
  'Huruf Z dalam bahasa Jerman ("Zeit" = tsait, "Zug" = tsuk) selalu dibaca "ts" tajam.',
  7,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at")
VALUES (
  'd4200001-0000-4000-8000-000000009008',
  'd4100001-0000-4000-8000-000000000000',
  NULL,
  'speaking',
  'speaking_repeat',
  'Ucapkan 3 kata kunci huruf khusus Jerman ini dengan pelan dan jelas.',
  '{"romaji":"SYOEN • CYUES • SYTRA-se","display_text":"schön, Tschüss, Straße","phonetic_breakdown":"schön (ö)  |  Tschüss (ü)  |  Straße (ß)","translation":"Indah, dadah, jalan"}'::jsonb,
  '{"expected_transcript":"schön, Tschüss, Straße"}'::jsonb,
  NULL,
  NULL,
  'Bagus! Kamu baru saja melatih tiga huruf khas Jerman sekaligus: ö (schön), ü (Tschüss), dan ß (Straße).',
  8,
  '2026-12-03T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

COMMIT;
