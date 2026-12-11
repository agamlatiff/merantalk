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
| **Mandarin (`zh` HSK 1–6)** | 1. *HSK 2.0 & 3.0 Official Standards (Hanban / Chinese Testing International)*, 2. *Integrated Chinese*, 3. *HSK Standard Course (Jiang Liping)*, 4. *Chinese Grammar Wiki (AllSet Learning)*, 5. *PRC National Standard Stroke Order (GB 13000.1 / 通用规范汉字表)* |

---

## 2. PostgreSQL Schema Constraints (Wajib Dipatuhi di `.up.sql`)

| Tabel & Kolom | Nilai yang Diizinkan / Batas DDL |
| --- | --- |
| `grammar_points.category` & `code`/`title` | `tense`, `conjugation`, `particle`, `honorific`, `sentence_pattern` (`code` ≤ 30 char, `title` ≤ 100 char) |
| `exercises.skill_pillar` & `exercise_type` | Pillar: `reading`, `listening`, `writing`, `speaking`; Type: `sentence_builder`, `fill_blank`, `listening_choice`, `speaking_repeat`, `dialogue_roleplay`, `writing_trace`, `free_typing` |
| `units.unit_type` & `title` | `curriculum`, `diagnostic_exam` (`title` ≤ 100 char; exam akhir di `order_index` tertinggi) |
| `lessons.slug` & `title`/`short_title` | `slug` ≤ 160 char unik kebab-case (`de-a1-u17-kosakata`); **`short_title` ≤ 48 char (`VARCHAR(48)`)** dan identik dengan `title` |
| `flashcard_decks.category` (CEFR `de`/`en`) | `daily`, `work_study`, `phrasal_idioms`, `academic_goethe` (DE) / `academic_toefl` (EN) |
| `flashcard_decks.category` (Mandarin `zh`) | `daily`, `work_study`, `pinyin_radicals`, `academic_hsk` |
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

## 4. Matriks Status Kepatuhan & Target Kuota Lintas Bahasa

* **Target Kuota Resmi (N5-Parity Standard):**
  * **Pemula (`A1` / `N5`):** `30` unit materi (+2 exam), `7` pelajaran/unit (`212` pelajaran), `~1.800+` soal, `40` dek flashcard (`600` kartu).
  * **Lanjutan (`A2–C2` / `N4–N1`):** `10` unit materi (+1 exam), `7` pelajaran/unit (`71` pelajaran), `~580` soal, `20` dek flashcard (`300` kartu).
* **Bahasa Jerman (`de`):**
  * **A1:** `000043` bersih (`0` error & `0` warning di SQL, Intro Deck, dan shared UI). Saat ini berada di `25` unit materi / `102` pelajaran / `831` soal / `24` grammar point / `20` dek (`300` kartu) — **target aktif: ekspansi ke `30` unit / `212` pelajaran / `~1.826` soal / `29` GP / `40` dek (`600` kartu)**.
  * **A2–C2:** Struktur JSON & SQL bersih (`0` error); backlog berikutnya adalah humanisasi judul (`title === short_title`), sinkronisasi Intro Deck, serta penyelarasan `7` pelajaran/unit & `20` dek/level.
* **Bahasa Inggris (`en-us`):**
  * **A1:** Baru `10` unit materi / `42` pelajaran / `351` soal / `10` GP / `10` dek (`150` kartu) dan belum memiliki Unit 0 / Studio Pelafalan — **target setelah DE A1: selaraskan penuh ke `30` unit / `212` pelajaran / `40` dek (`600` kartu) + Studio `/alfabet/en`**.
  * **A2–C2:** Struktur JSON & SQL bersih (`0` error); menunggu giliran setelah A1 tuntas.
* **Bahasa Jepang (`ja`):**
  * **N5–N1:** Kuota sudah sesuai (`N5`: `30` unit / `212` pelajaran / `40` dek; `N4–N1`: `10` unit / `71` pelajaran / `20` dek); backlog kualitas tersisa di `title === short_title` (`496`), penyesuaian soal simulasi (`8`/`10` → `16`), `21` `fill_blank` lama, dan `86` kategori flashcard ke 4 filter UI.
* **UI Komponen Bersama:**
  * Bersih pasca `5d20b0b` (`audit-ui-copy` = `0` error & `0` warning across all 12 shared files).
