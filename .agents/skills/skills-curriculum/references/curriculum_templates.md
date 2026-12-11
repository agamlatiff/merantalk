# Copy-Ready Curriculum & Content Templates (`skills-curriculum`)

Panduan template siap salin (*copy-paste*) untuk menyusun migrasi SQL, Flashcard, Grammar Guide, dan *Intro Deck* TypeScript pada track apa pun (`de A1/A2/B1`, `en-us A1/A2`, bahasa baru) agar otomatis lolos `audit_curriculum.py --strict` dengan **0 error & 0 warning**.

---

## 1. Peta `language_id`, `level_id`, & Konvensi Slug

### Bahasa Jerman (`de`, `language_id`: `f2b394fb-8a3a-46ea-b9a5-a4dfd548210c`)
| Level | `level_id` (`proficiency_levels.id`) | Pola `lessons.slug` | Kategori Flashcard Akademik |
| --- | --- | --- | --- |
| `A1` | `d3829947-c82f-4cd2-a626-98b61e36d4ff` | `de-a1-u<N>-<bagian>` | `academic_goethe` |
| `A2` | `f8410743-c289-4c3c-8216-274c2812f63a` | `de-a2-u<N>-<bagian>` | `academic_goethe` |
| `B1` | `d8f526af-1c4c-4553-8c8e-37e5d39e78b8` | `de-b1-u<N>-<bagian>` | `academic_goethe` |
| `B2` | `336bea77-79f1-463a-95b5-6afba4ed0191` | `de-b2-u<N>-<bagian>` | `academic_goethe` |
| `C1` | `844b428c-2878-47a4-bbfb-2d63ea488fe8` | `de-c1-u<N>-<bagian>` | `academic_goethe` |
| `C2` | `d9000001-0000-4000-8000-000000000006` | `de-c2-u<N>-<bagian>` | `academic_goethe` |

### Bahasa Inggris US (`en-us`, `language_id`: `d0e37fce-33c2-4091-afc7-131867f5d20d`)
| Level | `level_id` (`proficiency_levels.id`) | Pola `lessons.slug` | Kategori Flashcard Akademik |
| --- | --- | --- | --- |
| `A1` | `e1000001-0000-4000-8000-000000000001` | `en-a1-u<N>-<bagian>` | `academic_toefl` |
| `A2` | `e1000001-0000-4000-8000-000000000002` | `en-a2-u<N>-<bagian>` | `academic_toefl` |
| `B1` | `e1000001-0000-4000-8000-000000000003` | `en-b1-u<N>-<bagian>` | `academic_toefl` |
| `B2` | `e1000001-0000-4000-8000-000000000004` | `en-b2-u<N>-<bagian>` | `academic_toefl` |
| `C1` | `e1000001-0000-4000-8000-000000000005` | `en-c1-u<N>-<bagian>` | `academic_toefl` |
| `C2` | `e1000001-0000-4000-8000-000000000006` | `en-c2-u<N>-<bagian>` | `academic_toefl` |

### Bahasa Mandarin (`zh`, `language_id`: `02e1bdbf-300e-4e32-ad34-24d6c445e320`)
| Level | `level_id` (`proficiency_levels.id`) | Pola `lessons.slug` | Kategori Flashcard Akademik |
| --- | --- | --- | --- |
| `HSK1` | `a198e0df-4b39-48dc-84e5-9a99f2fd4cb8` | `zh-hsk1-u<N>-<bagian>` | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |
| `HSK2` | `ba74c69f-02aa-4b97-96ba-b529d95141d5` | `zh-hsk2-u<N>-<bagian>` | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |
| `HSK3` | `6ab46929-480d-4d12-af4a-5dbeededcef7` | `zh-hsk3-u<N>-<bagian>` | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |
| `HSK4` | `519a0338-f5c6-4bab-9cb8-ad11cbd4c178` | `zh-hsk4-u<N>-<bagian>` | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |
| `HSK5` | `78103873-45ab-4c5e-8545-6671ca7f0a57` | `zh-hsk5-u<N>-<bagian>` | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |
| `HSK6` | `40017629-0c51-4d2c-991f-3e305ce13264` | `zh-hsk6-u<N>-<bagian>` | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |

---

## 2. Template SQL `.up.sql` Siap Salin

> **Checklist Cepat:** Bungkus di `BEGIN; ... COMMIT;`, pakai `ON CONFLICT ("id") DO UPDATE`, samakan `title === short_title` (**≤ 7 kata & ≤ 48 karakter** agar muat di `short_title VARCHAR(48)`), deskripsi unit ≤ 2 kalimat, dan isi 4 tipe soal di setiap pelajaran.

### A. `grammar_points` (Lengkap Tanpa Warning)
```sql
INSERT INTO grammar_points (
  "id", "level_id", "code", "category", "title", "formula", "explanation",
  "order_index", "created_at", "examples", "formula_reading", "learning_guide"
) VALUES (
  '<GP_UUID>',
  '<LEVEL_UUID>',
  'GP-DE-A2-001',
  'sentence_pattern', -- tense | conjugation | particle | honorific | sentence_pattern
  'Memberi Alasan Jelas dengan "weil"',
  '[Klausa Utama], weil [Subjek] ... [Kata Kerja di Akhir].',
  'Gunakan kata hubung "weil" untuk menjelaskan alasan dan pindahkan kata kerjanya ke posisi paling akhir.',
  1,
  '2026-12-05T00:00:00+00:00',
  '[{"jp":"Ich bleibe zu Hause, weil ich heute arbeite.","reading":"/ɪç ˈblaɪ̯bə tsuː ˈhaʊ̯zə vaɪ̯l ɪç ˈhɔɪ̯tə ˈaʁbaɪ̯tə/","id":"Saya di rumah karena hari ini saya bekerja."}]'::jsonb,
  '..., weil ich heute arbeite.',
  '{
    "analogy":"Bayangkan \"weil\" seperti magnet yang menarik kata kerja terkonjugasi ke ujung kalimat.",
    "when_to_use":["Menjawab pertanyaan \"Warum?\" secara alami","Menjelaskan alasan izin kerja atau jadwal"],
    "formula_parts":[{"role":"subject","text":"..., weil + [Subjek]","label":"Penghubung"},{"role":"verb","text":"[Verb Terkonjugasi di Akhir]","label":"Aturan Kunci"}],
    "steps":["Mulai klausa alasan dengan koma + weil.","Letakkan subjek tepat setelah weil.","Kirim kata kerja terkonjugasi ke paling ujung."],
    "breakdowns":[{"tokens":[{"jp":"Ich bleibe zu Hause,","reading":"","meaning":"klausa utama","role":"subject"},{"jp":"weil ich arbeite.","reading":"","meaning":"alasan + verb akhir","role":"verb"}],"translation":"Saya di rumah karena saya bekerja."}],
    "forms":[{"label":"Contoh 1","jp":"Ich bleibe zu Hause, weil ich arbeite.","reading":"/vaɪ̯l ɪç ˈaʁbaɪ̯tə/","id":"Saya di rumah karena saya bekerja."}],
    "mistakes":[{"wrong":"...weil ich arbeite heute.","right":"...weil ich heute arbeite.","why":"Setelah \"weil\", kata kerja pindah ke paling belakang."}],
    "quiz":[{"question":"Lengkapi alasan berikut: \"Ich lerne Deutsch, ___ ich in Berlin arbeiten möchte.\"","options":["weil","und","aber","oder"],"answer":0,"why":"\"weil\" menyatakan alasan sebab-akibat dengan kata kerja di akhir."}]
  }'::jsonb
) ON CONFLICT ("id") DO UPDATE SET
  "title" = EXCLUDED."title",
  "formula" = EXCLUDED."formula",
  "explanation" = EXCLUDED."explanation",
  "examples" = EXCLUDED."examples",
  "formula_reading" = EXCLUDED."formula_reading",
  "learning_guide" = EXCLUDED."learning_guide";
```

### B. `units` + `lessons` + 4-Pillar `exercises`
```sql
BEGIN;

INSERT INTO units ("id", "level_id", "title", "description", "unit_type", "order_index", "created_at")
VALUES (
  '<UNIT_UUID>',
  '<LEVEL_UUID>',
  'Menyampaikan Alasan & Rencana Kerja', -- bebas jargon mentah
  'Kosakata jadwal kerja, alasan izin, dan janji temu. Fokus menyusun alasan alami dengan kalimat sehari-hari.', -- maks 2 kalimat
  'curriculum',
  1,
  '2026-12-05T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "order_index" = EXCLUDED."order_index";

-- Standar 7 pelajaran per unit (N5-Parity):
--   1: -kosakata       (Kosakata inti & bunyi)
--   2: -pola-kalimat    (Pola kalimat & struktur inti)
--   3: -kontras         (Kontras bunyi / pengecualian / bacaan konteks)
--   4: -kosakata-lanjut (Kosakata konteks & frasa tambahan)
--   5: -menyimak-bicara (Latihan dengar & ucap alami)
--   6: -praktik-4-pilar (Praktik terpadu baca, dengar, susun, ucap)
--   7: -tes-akhir       (Tes evaluasi unit)
INSERT INTO lessons ("id", "unit_id", "title", "xp_reward", "order_index", "created_at", "slug", "icon_name", "short_title")
VALUES (
  '<LESSON_UUID>',
  '<UNIT_UUID>',
  'Menjelaskan Alasan Tidak Hadir Kerja', -- <= 7 kata, goal-based
  20,
  1,
  '2026-12-05T00:00:00+00:00',
  'de-a2-u1-kosakata',
  'cards',
  'Menjelaskan Alasan Tidak Hadir Kerja' -- WAJIB === title
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "short_title" = EXCLUDED."short_title", "slug" = EXCLUDED."slug";

-- 4 Pilar Soal: fill_blank (reading), listening_choice (listening), sentence_builder (writing), speaking_repeat (speaking)
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES
('<EX_UUID_1>', '<LESSON_UUID>', '<GP_UUID>', 'reading', 'fill_blank',
 'Lengkapi bagian [blank] untuk menyatakan izin sakit:',
 '{"sentence_template":"Ich komme heute nicht, [blank] ich Fieber habe.","options":["weil","oder","aber","denn"],"translation":"Saya tidak masuk hari ini karena saya demam."}'::jsonb,
 '{"selected":"weil"}'::jsonb, NULL, NULL, '"weil" meletakkan kata kerja "habe" di akhir kalimat.', 1, '2026-12-05T00:00:00+00:00'),

('<EX_UUID_2>', '<LESSON_UUID>', '<GP_UUID>', 'listening', 'listening_choice',
 'Dengarkan pesan suara berikut, lalu pilih pernyataan yang sesuai.',
 '{"audio_text":"Ich komme später, weil der Zug Verspätung hat.","options":[{"id":"opt_1","text":"Ich komme später, weil der Zug Verspätung hat."},{"id":"opt_2","text":"Ich komme pünktlich mit dem Fahrrad."},{"id":"opt_3","text":"Der Zug fährt heute schon früh ab."},{"id":"opt_4","text":"Ich arbeite heute gar nicht."}]}'::jsonb,
 '{"selected_id":"opt_1"}'::jsonb, NULL, NULL, '"Verspätung haben" berarti mengalami keterlambatan.', 2, '2026-12-05T00:00:00+00:00'),

('<EX_UUID_3>', '<LESSON_UUID>', '<GP_UUID>', 'writing', 'sentence_builder',
 'Susun kalimat: "Saya belajar bahasa Jerman karena saya bekerja di Berlin."',
 '{"romaji":"Hochdeutsch A2","tokens":["arbeite.","ich","weil","Deutsch,","Ich","in","Berlin","lerne"],"target_translation":"Saya belajar bahasa Jerman karena saya bekerja di Berlin."}'::jsonb,
 '["Ich","lerne","Deutsch,","weil","ich","in","Berlin","arbeite."]'::jsonb, NULL, NULL, 'Setelah "weil", kata kerja "arbeite." ditaruh paling belakang.', 3, '2026-12-05T00:00:00+00:00'),

('<EX_UUID_4>', '<LESSON_UUID>', '<GP_UUID>', 'speaking', 'speaking_repeat',
 'Ucapkan kalimat berikut dengan jeda alami sebelum "weil".',
 '{"romaji":"Hochdeutsch A2 — intonasi klausa","display_text":"Ich bleibe zu Hause, weil ich heute arbeite.","phonetic_breakdown":"Ich bleibe zu Hause,  |  weil ich heute arbeite.","translation":"Saya di rumah karena hari ini saya bekerja."}'::jsonb,
 '{"expected_transcript":"Ich bleibe zu Hause, weil ich heute arbeite."}'::jsonb, NULL, NULL, 'Beri jeda singkat pada koma sebelum mengucapkan "weil".', 4, '2026-12-05T00:00:00+00:00')
ON CONFLICT ("id") DO UPDATE SET "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation";

COMMIT;
```

### C. `flashcard_decks` & `flashcard_cards` + `.down.sql`
```sql
-- Pada .up.sql
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug")
VALUES ('<DECK_UUID>', 'de', 'Kerja & Izin Kantor A2', 'Frasa penting komunikasi kantor dan alasan jadwal.', 'work_study', 'briefcase', 'sky', 'A2', 80, '2026-12-05T00:00:00+00:00', 'de-a2-office-communication')
ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "category" = EXCLUDED."category";

INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at")
VALUES ('<CARD_UUID>', '<DECK_UUID>', 'die Verspätung', '/diː fɛɐ̯ˈʃpɛːtʊŋ/', 'Keterlambatan', 'Kata Benda', 1, '2026-12-05T00:00:00+00:00')
ON CONFLICT ("id") DO NOTHING;
```

```sql
-- Pada .down.sql pasangan (Wajib ada statement rollback nyata di dalam BEGIN; ... COMMIT;)
BEGIN;
DELETE FROM flashcard_cards WHERE deck_id = '<DECK_UUID>';
DELETE FROM flashcard_decks WHERE id = '<DECK_UUID>';
DELETE FROM exercises WHERE lesson_id = '<LESSON_UUID>';
DELETE FROM lessons WHERE id = '<LESSON_UUID>';
DELETE FROM units WHERE id = '<UNIT_UUID>';
DELETE FROM grammar_points WHERE id = '<GP_UUID>';
COMMIT;
```

---

## 3. Template TypeScript `LessonIntroDeck` (`frontend/src/features/exercise/constants/`)

```ts
  'de-a2-u1-kosakata': {
    headline: 'Menjelaskan Alasan Tidak Hadir Kerja', // WAJIB === lessons.title di SQL
    subtitle: 'Pahami 4 kata inti jadwal & alasan sebelum mulai berlatih.',
    // Wajib ada pada Lesson 1 setiap level pemula (N5, A1):
    // zeroBeginnerGuide: { title: 'Baru Belajar dari 0?', cards: [...] },
    items: [
      {
        symbol: 'die Verspätung',
        reading: '/diː fɛɐ̯ˈʃpɛːtʊŋ/',
        meaning: 'Keterlambatan (kereta / jadwal)',
        mnemonic: 'Akhiran -ung selalu memakai artikel "die".',
        speakText: 'die Verspätung',
      },
      {
        symbol: 'weil',
        reading: '/vaɪ̯l/',
        meaning: 'Karena (kata kerja pindah ke akhir)',
        mnemonic: 'Setiap melihat "weil", langsung cari kata kerjanya di ujung kalimat.',
        speakText: 'weil',
      },
    ],
  },
```

---

## 4. Checklist 1 Menit Sebelum Eksekusi Migrasi

1. Generate migrasi dengan skrip repo / `audit-sql --strict` → pastikan **0 error** (dan 0 warning baru pada file yang baru dibuat).
2. Tambah entri *Intro Deck* dengan `slug` dan `headline` identik dengan SQL `lessons.title`, pastikan kosakata soal `fill_blank` sudah muncul di `items`, lalu jalankan `audit-intros --sql-files ... --strict`.
3. Jika menyentuh komponen/hook UI bersama, jalankan `audit-ui-copy --strict`.
4. Jalankan `go test ./...` dan `npm run build` (`tsc -b && vite build`) sesuai [codeabroad-workflow](../codeabroad-workflow/SKILL.md).
