# Cross-Language Curriculum Standards Reference (`skills-curriculum`)

Dokumen referensi ini mencatat patokan **5 Referensi Resmi**, constraint database PostgreSQL, aturan keterbacaan (*Readability Budget*), dan matriks status audit lintas bahasa di Merantalk.

---

## 1. Template Riset "5 Referensi Resmi" per Bahasa

Sebelum memperluas level mana pun, petakan kosakata & tata bahasa wajib dari 5 sumber otoritatif:

| Bahasa | 5 Referensi Kurikulum Standar |
| --- | --- |
| **Jerman (`de` A1–C2)** | 1. *CEFR Companion Volume*, 2. *Goethe-Zertifikat Wortliste / Modellsätze*, 3. *Netzwerk neu (Klett)*, 4. *Menschen (Hueber)*, 5. *DW Nicos Weg & vhs-Lernportal* |
| **Inggris (`en-us` A1–C2)** | 1. *CEFR Core (A1–C2)*, 2. *Oxford 3000 / 5000*, 3. *British Council LearnEnglish*, 4. *English File / Cambridge Empower*, 5. *ETS TOEFL iBT Academic Standards* |
| **Jepang (`ja` N5–N1)** | 1. *JLPT Official Specification*, 2. *JF Standard for Japanese-Language Education*, 3. *Minna no Nihongo*, 4. *Genki*, 5. *Tae Kim / Bunpro Grammar Progression* |

---

## 2. PostgreSQL Schema Constraints (Wajib Dipatuhi di `.up.sql`)

| Tabel & Kolom | Nilai yang Diizinkan / Batas DDL |
| --- | --- |
| `grammar_points.category` & `code`/`title` | `tense`, `conjugation`, `particle`, `honorific`, `sentence_pattern` (`code` ≤ 30 char, `title` ≤ 100 char) |
| `exercises.skill_pillar` & `exercise_type` | Pillar: `reading`, `listening`, `writing`, `speaking`; Type: `sentence_builder`, `fill_blank`, `listening_choice`, `speaking_repeat`, `dialogue_roleplay`, `writing_trace`, `free_typing` |
| `units.unit_type` & `title` | `curriculum`, `diagnostic_exam` (`title` ≤ 100 char; exam akhir di `order_index` tertinggi) |
| `lessons.slug` & `title`/`short_title` | `slug` ≤ 160 char unik kebab-case (`de-a1-u17-kosakata`); **`short_title` ≤ 48 char (`VARCHAR(48)`)** dan identik dengan `title` |
| `flashcard_decks.category` (CEFR `de`/`en`) | `daily`, `work_study`, `phrasal_idioms`, `academic_goethe` (DE) / `academic_toefl` (EN) |
| `flashcard_decks.category` (Jepang `ja`) | Selaraskan ke bucket filter UI (`hiragana`, `katakana`, `kanji`, `vocab`) |

---

## 3. Readability Budget & Kamus Pengganti Jargon (Anti-Kaku)

* **Judul Pelajaran (`title` === `short_title`):** Maksimal **7 kata**, fokus hasil nyata (*goal*), nol awalan daftar isi.
* **Judul Unit (`units.title`):** Hindari menempelkan istilah teknis di belakang titik dua.
* **Deskripsi Unit (`units.description`):** Maksimal **2 kalimat**, jelas untuk pemula nol.

| Istilah Kaku / Jargon (Hindari di Judul) | Pengganti Berbasis *Goals* |
| --- | --- |
| `Kata Kerja sein & haben` | `Memperkenalkan Diri, Asal & Barangmu` |
| `Aturan Posisi Kata Kerja V2` | `Menceritakan Jadwal Aktivitas Harianmu` |
| `Artikel Gender Nominativ: der, die, das` | `Menyebut Benda & Menu dengan Tepat` |
| `Kasus Akkusativ: Objek Langsung (den / einen)` | `Meminta atau Membeli Barang yang Kamu Mau` |
| `Negasi nicht vs. kein` | `Menolak Tawaran & Bilang "Tidak Ada"` |
| `Trennbare Verben` | `Menceritakan Waktu Mulai & Selesai Kegiatan` |

---

## 4. Matriks Status Kepatuhan Lintas Bahasa (Baseline Audit v42)

* **Bahasa Jerman (`de`):**
  * **A1:** Patokan utama (`25` unit materi + `2` exam, Unit 0 `4` pelajaran/`32` soal, `102` pelajaran gaya *goals*, `20` dek/`300` kartu, `0` error SQL). Backlog tersisa: `14` grammar point (`GP-DE-A1-011`..`024`) butuh `quiz` & `breakdowns`, `zeroBeginnerGuide` dipindah ke `de-a1-u0-alfabet-az`, serta merapikan subjudul teknis di header `units.title` Unit 1–16.
  * **A2–C2:** Struktur JSON & SQL bersih (`0` error); backlog utama adalah pembaruan `205` judul A2–C2 ke gaya *goals*, sinkronisasi judul/kosakata Intro Deck (`de-a2-u10-kosakata`, `de-b1-u6-kosakata`, `de-b1-u7-pola-kalimat`), dan duplikasi minor soal latihan.
* **Bahasa Inggris (`en-us`):**
  * **A1–C2:** Struktur JSON & SQL bersih (`0` error); perlu Studio Pelafalan/Phonics + Unit 0, perluasan A1 (`10` → `20+` unit), dan pembaruan `247` judul ke gaya *goals* (`title === short_title`).
* **Bahasa Jepang (`ja`):**
  * **N5–N1:** Struktur JSON & SQL bersih (`0` error); backlog utama adalah penyelarasan `title === short_title` (`496` pelajaran), penyamaan soal simulasi (`8`/`10` → `16`), penambahan `sentence_template` eksplisit pada `21` soal `fill_blank` lama, serta perapian `86` kategori flashcard ke 4 filter UI.
* **UI Komponen Bersama:**
  * Bersihkan hardcode `TOEFL` / `JLPT` / `Hiragana` / `'N5'` / fallback `'ja'` (`16` temuan) pada `TierUpgradeBanner.tsx`, `PricingPage.tsx`, `LandingPricingSection.tsx`, `CurriculumNodeDetailModal.tsx`, dan `useDailyLanguageCard.ts`.
