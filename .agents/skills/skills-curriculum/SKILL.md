---
name: skills-curriculum
description: >-
  Standards, authoring playbook, and automated audit CLI for Merantalk multi-language
  curricula (Japanese, English, German, and new tracks), flashcard decks, grammar
  guides, intro decks, and cross-track UI consistency. Always pair with
  codeabroad-workflow when planning, auditing, humanizing, or expanding curriculum content.
---

# Merantalk Multi-Language Curriculum Playbook (`skills-curriculum`)

Standar resmi dan skrip audit otomatis untuk merancang, mengaudit, memanusiakan (*humanize*), dan memperluas kurikulum, flashcard, panduan grammar, *Intro Deck*, serta UI lintas bahasa dan lintas level di Merantalk.

## Overview

Skill ini menyatukan seluruh standar yang ditempa dari ekspansi **Bahasa Jerman A1 (`v42`)** agar seluruh track aktif (`ja`, `en-us`, `de`) dan track baru (`fr`, `zh`, `en-gb`) konsisten, aman dimainkan tanpa bug soal, bebas jargon linguistik, bebas kebocoran label lintas bahasa, serta tervalidasi otomatis sebelum migrasi database dijalankan. Untuk langsung menyalin kerangka migrasi SQL & *Intro Deck* level baru, gunakan [curriculum_templates.md](references/curriculum_templates.md).

## Dependencies

Skill ini wajib dipakai bersama skill workspace berikut (tidak menduplikasi aturan teknis repo):
- **`codeabroad-workflow`** (`.agents/skills/codeabroad-workflow/SKILL.md`): Acuan SSOT (`.agents/docs/prd.md`, `.agents/docs/erd.md`, `docs/api/openapi.yaml`), aturan diff minimal, penomoran migrasi `.up.sql`/`.down.sql`, dan gate verifikasi (`go test`, `tsc -b && vite build`).
- **`go-postgres-backend`** (`.agents/skills/go-postgres-backend/SKILL.md`): Dipakai setiap kali perubahan kurikulum atau flashcard menyentuh query PostgreSQL, index, transaksi, atau caching Redis di backend Go.

## References & Scripts
- [references/cross_language_standards.md](references/cross_language_standards.md) — 5 rujukan resmi per bahasa, constraint SQL, readability budget, dan status kepatuhan track.
- [references/curriculum_templates.md](references/curriculum_templates.md) — **Template siap salin** (`grammar_points`, `units`/`lessons`/`exercises`, `flashcard_decks`/`cards`, `.down.sql`, dan `LessonIntroDeck` TS) beserta daftar UUID `level_id` aktif.
- [scripts/audit_curriculum.py](scripts/audit_curriculum.py) & [scripts/test_audit_curriculum.py](scripts/test_audit_curriculum.py) — CLI validator otomatis & suite unit test-nya.

## Quick Start

Jalankan perintah audit memakai `uv run` (atau `python` bila `uv` belum terpasang di PATH):

```bash
# 1. Audit kumulatif 1 atau beberapa file migrasi SQL berurutan (stateful replay)
python .agents/skills/skills-curriculum/scripts/audit_curriculum.py audit-sql \
  --files backend/migrations/000038_expand_german_unit0_alphabet.up.sql \
          backend/migrations/000039_expand_german_a1_units_17_24.up.sql \
          backend/migrations/000042_goal_based_de_a1_titles.up.sql \
  --lang de --output audit_sql_report.json --strict

# 2. Audit Intro Deck TypeScript (+ cross-check judul & micro-batch kosakata vs SQL)
#    Menggunakan lessonIntroCards.ts otomatis memuat seluruh sub-file ./lessonIntro*.ts
python .agents/skills/skills-curriculum/scripts/audit_curriculum.py audit-intros \
  --intro-file frontend/src/features/exercise/constants/lessonIntroDeA1B1.ts \
  --lang de --first-slug de-a1-u0-alfabet-az \
  --sql-files backend/migrations/000029_seed_german_curriculum_a1_b1.up.sql \
              backend/migrations/000039_expand_german_a1_units_17_24.up.sql \
              backend/migrations/000042_goal_based_de_a1_titles.up.sql \
  --output audit_intros_report.json --strict

# 3. Audit kebocoran copy lintas bahasa di frontend UI bersama
python .agents/skills/skills-curriculum/scripts/audit_curriculum.py audit-ui-copy \
  --frontend-dir frontend/src --output audit_ui_report.json

# 4. Audit snapshot JSON database lintas bahasa/level
#    Skema: {"levels": [{"language_code", "level_code", "has_unit0", "curriculum_units", "empty_gp_quiz", "title_short_mismatch"}]}
python .agents/skills/skills-curriculum/scripts/audit_curriculum.py audit-snapshot \
  --snapshot-json db_snapshot.json --output audit_snapshot_report.json --strict
```

---

## Workflow Penyusunan & Ekspansi Kurikulum (5 Tahap Wajib)

### Tahap 1 — Pemetaan "5 Referensi Resmi" Sebelum Menulis Materi
Sebelum mendesain atau memperluas level mana pun, susun matriks topik & tata bahasa berdasarkan **5 rujukan resmi** di [cross_language_standards.md](references/cross_language_standards.md) (mis. Goethe + CEFR + Netzwerk neu/Menschen + DW + vhs untuk Jerman; JLPT + JF Standard + Minna + Genki + Tae Kim untuk Jepang; CEFR + Oxford 3000 + British Council + Cambridge + TOEFL/IELTS untuk Inggris).

### Tahap 2 — Standar 10 Pilar Konten & UX
1. **Judul Berbasis *Learning Goals* (`title === short_title`) & Readability Budget:**
   - Setiap `lessons.title` dan `lessons.short_title` wajib identik, panjang **≤ 7 kata** dan **≤ 48 karakter** (batas keras kolom PostgreSQL `short_title VARCHAR(48)`), fokus *goal* nyata (*"apa yang bisa kulakukan setelah ini?"*), tanpa awalan kaku (`Kosakata:`, `Struktur:`, `Pola Kalimat:`, `Tes Akhir`) dan tanpa jargon grammar mentah (`sein & haben`, `Akkusativ`, `Dativ`, `nicht vs. kein`, `Präsens`, `Perfekt`).
   - Judul *header Unit* (`units.title`) juga wajib ramah pemula (≤ 100 karakter, hindari subjudul gramatika kaku) dengan deskripsi unit maksimal **2 kalimat**.
   - Di peta belajar, `CurriculumPathNode.tsx` menempatkan `Pelajaran X • Aktif` pada badge atas agar panjang bubble aktif dan chip terkunci konsisten.
2. **Unit 0 + Studio Huruf / Bunyi Pembuka untuk Track Pemula:**
   - Setiap bahasa wajib memiliki fondasi membaca & pelafalan sebelum kosakata Unit 1 (`/kana` untuk Jepang, `/alfabet/de` + Unit 0 `7` pelajaran untuk Jerman, target Studio Phonics/IPA + Unit 0 `7` pelajaran untuk Inggris & bahasa baru).
3. **Standar Kepadatan N5-Parity (`A1`/`N5` vs `A2–C2`/`N4–N1`):**
   - **Level Pemula (`A1` / `N5`):** **`30` unit materi** (`Unit 0` + `Unit 1–29`) + `2` exam (`Placement` 15 soal & `Readiness` 16 soal), **`7` pelajaran per unit materi (`212` pelajaran total)**, **`~1.800+` soal** seimbang 4 pilar, dan **`40` dek / `600` kartu flashcard** (`15` kartu/dek, IPA + arti Indonesia + kategori sesuai UI).
   - **Level Lanjutan (`A2–C2` / `N4–N1`):** **`10` unit materi** (+ `1` exam), **`7` pelajaran per unit materi (`71` pelajaran total)**, **`~580` soal**, dan **`20` dek / `300` kartu flashcard**.
4. **Kebersihan Metadata & Struktur Soal 4 Pilar (`exercises`):**
   - Komposisi seimbang `reading`, `listening`, `writing`, `speaking`.
   - **`fill_blank`:** Wajib punya `sentence_template` non-kosong (memakai `[blank]`/`___` atau pertanyaan bertanda `?`), `options` tanpa duplikat, dan `correct_answer.selected` ada di dalam `options`.
   - **`listening_choice`:** Wajib punya `audio_text` non-kosong dan `correct_answer.selected_id` cocok dengan `id` di `options`.
   - **`sentence_builder`:** Seluruh token pada `correct_answer` wajib tersedia di dalam `content.tokens` (dengan kelipatan sama; `content.tokens` boleh menyertakan token pengecoh).
   - **`speaking_repeat`:** Wajib punya `display_text` & `expected_transcript` non-kosong.
   - **`content.romaji` pada non-Jepang:** Dilarang menyisakan label `Hochdeutsch (B2–C2)` di soal A1 atau kata `romaji`/`Hiragana`/`Katakana`.
5. **Kelengkapan Panduan Grammar (`grammar_points.learning_guide`):**
   - `category` wajib salah satu dari `tense`, `conjugation`, `particle`, `honorific`, `sentence_pattern`.
   - `learning_guide` wajib mengisi narasi pembuka (`summary` atau `analogy`), `steps`, `forms`, `mistakes`, `breakdowns` (>0), dan `quiz` (>0).
6. **Keseragaman Ujian Simulasi (`diagnostic_exam`):**
   - Placement (`15` soal) & Readiness Exam (`16` soal seimbang 4 pilar).
   - Unit simulasi akhir wajib memiliki `order_index` paling akhir (selalu geser saat menambah unit materi baru).
7. **Kategori Flashcard Selaras dengan UI Filter & Monogram Dek:**
   - Kategori dek harus cocok persis dengan dropdown filter UI (`daily`, `work_study`, `phrasal_idioms`, `academic_goethe`/`academic_toefl` untuk CEFR; `hiragana`/`katakana`/`kanji`/`vocab` untuk JA).
   - Watermark Kanji di `FlashcardDeckCard.tsx` hanya muncul untuk level JLPT.
8. **Zero Cross-Track Copy Leaks di Frontend UI:**
   - Komponen & hook bersama (`TierUpgradeBanner.tsx`, `PricingPage.tsx`, `LandingPricingSection.tsx`, `FlashcardPage.tsx`, `FlashcardDeckCard.tsx`, `CurriculumNodeDetailModal.tsx`, `useCurriculumPage.ts`, `CurriculumPage.tsx`, `useLessonCompletePage.ts`, `useQuests.ts`, `useAppLeftSidebar.ts`, `useDailyLanguageCard.ts`) wajib bebas dari hardcode `TOEFL`, `JLPT`, `Hiragana`, `'N5'`, atau fallback `'ja'` untuk bahasa lain, dan wajib mensanitasi `?level=` lintas track.
9. **Aturan *Micro-Batch Sync* (`study_items` ↔ *Intro Deck*) & `zeroBeginnerGuide`:**
   - Kata/pola yang diuji di soal ke-`k` wajib sudah muncul di kartu pengantar (*Intro Deck*) sebelum atau pada batch ke-`k` (anti-loncat materi).
   - Setiap kartu item di `lessonIntro*.ts` wajib mengisi `symbol`, `reading`, `meaning`, `mnemonic`, dan `speakText`.
   - Pelajaran pertama di setiap level pemula (`N5`, `DE A1`, `EN A1`, dll.) wajib menyertakan `zeroBeginnerGuide` (*"Baru Belajar dari 0?"*).
10. **Kelengkapan Audio & Status CDN (`tts_audio_assets`):**
    - Verifikasi seluruh teks audio valid untuk `de-DE`/`en-US`/`ja-JP`, serta catat status `tts_audio_assets` / `audio_url` jika audio CDN pra-generasi digunakan.

### Tahap 3 — Gate Verifikasi Sebelum Migrasi
Jalankan `audit-sql --strict`, `audit-intros --strict`, dan `audit-ui-copy` sebelum menyentuh database live. Pastikan **0 error**.

### Tahap 4 — Migrasi & Rollback Safety
- Setiap `.up.sql` wajib punya pasangan `.down.sql` yang valid dan transaksi `BEGIN; ... COMMIT;` dengan `ON CONFLICT ... DO UPDATE/NOTHING`.
- Verifikasi versi di `schema_migrations` (`dirty=false`).

### Tahap 5 — Cache Invalidation & Verifikasi Produksi
- Jika migrasi mengubah judul/urutan/soal pada track yang sudah memiliki user login aktif, pastikan Redis curriculum cache (`curriculum:{userID}:*` / versi epoch) ikut di-refresh/invalidate bila diperlukan agar perubahan langsung terlihat tanpa menunggu TTL.
- Jalankan `go test ./...` dan `npm run build` (`tsc -b && vite build`), lalu verifikasi live endpoint.

---

## Common Mistakes

1. **Mengaudit migrasi lama dan baru bersamaan tanpa replay berurutan:** `audit-sql` kini melakukan stateful replay sehingga `UPDATE` di migrasi baru (`000042`) otomatis menimpa baris `INSERT` lama saat `--files` diberikan berurutan.
2. **Menguji soal `fill_blank` / `sentence_builder` tanpa validator JSON:** Bug `[blank]` hilang, kunci `selected` tidak ada di `options`, atau token kurang 1 kata sering lolos kalau hanya mengecek SQL syntax.
3. **Menaruh `zeroBeginnerGuide` di pelajaran lama saat menyisipkan Lesson 1 baru:** Saat Unit 0 diperluas (`000038`), pindahkan `zeroBeginnerGuide` ke slug paling pertama (`de-a1-u0-alfabet-az`).
4. **Menganggap `TierUpgradeBanner` / `PricingPage` hanya untuk Bahasa Inggris:** Setiap track CEFR (`de`, `en-us`) melewati flag `isCefrTrack` — label ujian (`TOEFL` vs `Goethe`) wajib bercabang berdasarkan kode bahasa aktif.
5. **Parser `audit_curriculum.py` untuk `UPDATE` & `sentence_builder`:** Replayer SQL di `audit_curriculum.py` hanya mencocokkan `WHERE id = '...'` tanpa tanda kutip pada nama kolom `id` (jangan tulis `WHERE "id" = '...'`), dan `sentence_builder.correct_answer` harus berupa JSON array polos (`["word1","word2"]`), bukan objek berbungkus `{"tokens": ...}`.
6. **Kebersihan Git dari `.pyc` setelah audit Python:** Menjalankan `audit_curriculum.py` menghasilkan bytecode di `.agents/skills/skills-curriculum/scripts/__pycache__/*.pyc`; pastikan membuang/tidak men-stage file `.pyc` (`git checkout -- ...pyc`) sebelum commit.
