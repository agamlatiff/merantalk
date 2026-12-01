# Merantalk — Backlog Enhancement Retensi & Kebiasaan Belajar (`todo_enhancement.md`)

> **Aturan Kerja Singkat:**
> - File ini adalah **backlog ide produk (bukan bug)**, diturunkan dari framework 6 langkah video *"How to design an app SO addictive people cant stop using it"* (App Breakdown, 13 Nov 2026): **The Itch → The Lazy Thumb → The Paved Path → The Slot Machine → The Bottomless Pit → The Piggy Bank**.
> - **Prioritas eksekusi:** dikerjakan **setelah** fondasi di [todo_auth.md](file:///c:/Projects/merantalk/todo/todo_auth.md) dan [todo_urgent.md](file:///c:/Projects/merantalk/todo/todo_urgent.md) beres.
> - **Jangan mengubah kode aplikasi** tanpa izin eksplisit dari user.
> - Sebelum mengeksekusi item mana pun, **wajib audit vertical slice 100% file terkait** sesuai [audit-and-verification-discipline.md](file:///c:/Projects/merantalk/.agents/rules/audit-and-verification-discipline.md). Status "Kondisi Saat Ini" di bawah hanya berdasarkan pencarian (grep) & pembacaan parsial, **belum audit penuh**.
> - **Etika produk:** tujuan kita membangun **kebiasaan belajar yang sehat**, bukan *dark pattern*. Hindari notifikasi manipulatif/berlebihan, loot box berbayar, atau rasa bersalah yang memaksa. Semua pengingat wajib bisa dimatikan user.

---

## Ringkasan Kondisi Saat Ini (Hasil Cek Awal)

| # | Langkah | Kondisi Saat Ini di Merantalk | Status |
|---|---|---|---|
| 1 | **The Itch** | Tidak ditemukan Web Push, Service Worker, `Notification.requestPermission`, maupun email provider (grep `frontend/src` & `backend/internal`). | Belum ada |
| 2 | **The Lazy Thumb** | Perlu audit: belum terverifikasi ada tombol sticky "Lanjut Belajar" di area jempol mobile pada `/curriculum`. | Perlu audit |
| 3 | **The Paved Path** | Sebagian direncanakan di Task 1 [todo_urgent.md](file:///c:/Projects/merantalk/todo/todo_urgent.md) (kartu zero-beginner & panduan "Belajar dari 0"). | Sebagian (terencana) |
| 4 | **The Slot Machine** | Tidak ada `math/rand` di paket `gamification` — seluruh hadiah (XP, Gems, Peti 3-tier) bersifat **tetap/deterministik**. | Belum ada |
| 5 | **The Bottomless Pit** | [QuestCompletePage.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/pages/QuestCompletePage.tsx#L92-L112) **sudah** punya tombol utama `LANJUT PELAJARAN BERIKUTNYA`; namun bila tidak ada `unlockedNextLessonId` (akhir unit/level) tombol utama jatuh ke `KEMBALI KE PETA KURIKULUM` (jalan buntu). | Sebagian sudah ada |
| 6 | **The Piggy Bank** | Sudah kuat: Streak + Freeze, XP/Level, Gems, SRS, Leaderboard; kosmetik avatar/gelar direncanakan di Task 2 [todo_urgent.md](file:///c:/Projects/merantalk/todo/todo_urgent.md). | Kuat (diperluas) |

---

## Daftar Enhancement (Terurut Berdasarkan Dampak / Usaha)

### Prioritas Tinggi (Dampak Besar, Usaha Kecil–Sedang)

- `[ ]` **ENH-01 (The Bottomless Pit — Hilangkan Jalan Buntu di Akhir Unit/Level)** — [QuestCompletePage.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/pages/QuestCompletePage.tsx#L92-L112)
  - **Masalah:** Saat pelajaran terakhir sebuah unit/level selesai (`unlockedNextLessonId` kosong), CTA utama hanya `KEMBALI KE PETA KURIKULUM` → memicu otak berpikir *"sudah selesai, tutup saja"*.
  - **Ide:** Ganti CTA utama kontekstual berurutan: (1) **"Mulai Unit Berikutnya →"** bila unit selanjutnya terbuka, (2) **"Ulas Kata yang Tadi Salah (±1 Menit)"** bila ada item SRS jatuh tempo/salah, (3) **"Ikuti Ujian Kesiapan Level"** bila seluruh unit level tuntas, baru (4) peta kurikulum sebagai opsi sekunder.
  - **Catatan audit:** Perlu menelusuri sumber `unlockedNextLessonId` & respons `completeLesson` untuk memastikan data unit berikutnya/SRS tersedia tanpa request tambahan berat.

- `[ ]` **ENH-02 (The Bottomless Pit — Empty State Jadi Aksi, Bukan Tulisan Kosong)** — halaman SRS/ulasan, flashcard, & misi harian (perlu inventaris lengkap saat audit)
  - **Ide:** Setiap empty state (*"Belum ada ulasan jatuh tempo"*, dll.) wajib memuat **1 tombol aksi lanjutan** (mis. *"Latihan Flashcard Cepat"* atau *"Lanjut Pelajaran Berikutnya"*).

- `[ ]` **ENH-03 (The Lazy Thumb — Tombol Sticky "Lanjut Belajar" di Area Jempol Mobile)** — `/curriculum` (perlu audit [CurriculumPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/CurriculumPage.tsx) & komponen peta)
  - **Ide:** Pada layar `< md`, tampilkan 1 tombol besar sticky di bawah (di atas safe-area iOS) yang langsung membuka **pelajaran aktif berikutnya** dalam 1 ketukan, tanpa harus scroll mencari node di peta.

- `[ ]` **ENH-04 (The Paved Path — Auto-Fokus Pelajaran Berikutnya Saat Buka `/curriculum`)**
  - **Ide:** Saat halaman dibuka, otomatis scroll & sorot (pulse/glow) **satu node pelajaran aktif** sebagai satu-satunya CTA utama; node lain tampil lebih redup. Lanjutan alami dari kartu zero-beginner Task 1 [todo_urgent.md](file:///c:/Projects/merantalk/todo/todo_urgent.md).

### Prioritas Menengah (Dampak Besar, Usaha Sedang–Besar)

- `[ ]` **ENH-05 (The Itch — Pengingat Belajar Kontekstual, Opt-In)**
  - **Masalah:** Belum ada *external trigger* sama sekali; user hanya kembali bila ingat sendiri.
  - **Ide (bertahap):**
    1. **Tahap 1 (tanpa infrastruktur baru):** Banner in-app saat user kembali (*"Streak 7 harimu aman — 2 menit cukup untuk 5 kosakata hari ini"*) & pengaturan **"Jam Belajar Favorit"** di `SettingsModal`.
    2. **Tahap 2:** **Web Push** (Service Worker + VAPID) opt-in dengan pesan yang menyentuh perasaan spesifik (takut lupa kosakata, streak hampir putus, persiapan JLPT/TOEFL), dikirim di jam favorit user (zona WIB).
    3. **Tahap 3:** Email pengingat streak hampir putus (bisa berbagi provider dengan `AUTH-13` verifikasi email di [todo_auth.md](file:///c:/Projects/merantalk/todo/todo_auth.md)).
  - **Batasan:** Maks 1 pengingat/hari, wajib tombol matikan, tanpa copy menyalahkan/manipulatif, nol nama merek pihak ketiga di copy user-facing.
  - **Butuh keputusan:** Scheduler di Vercel Serverless (Vercel Cron vs. layanan eksternal), tabel subscription push + migrasi baru (nomor sekuensial setelah migrasi aktif di `todo_urgent.md`).

- `[ ]` **ENH-06 (The Slot Machine — Variable Rewards yang Adil)** — paket `backend/internal/app/gamification/` (perlu audit penuh)
  - **Masalah:** Semua hadiah tetap/tertebak sehingga cepat terasa datar.
  - **Ide:**
    - Peti misi harian memberi Gems dalam **rentang acak terjamin** (mis. tier 1: 5–15, dengan nilai minimum tetap sama seperti sekarang agar tidak merugikan user).
    - **Bonus kejutan sesekali** saat selesai pelajaran (mis. peluang kecil *"Bonus Kombo Sempurna +2x XP"*), dihitung **server-side** dengan `crypto/rand` & tercatat di `user_activity_logs` (anti-manipulasi klien).
  - **Batasan etika:** Tidak boleh dijual dengan uang asli (bukan loot box berbayar), peluang dicantumkan transparan, ekonomi Gems diseimbangkan dengan katalog Toko Task 2.

- `[ ]` **ENH-07 (The Lazy Thumb — Target Harian Minimal yang Ringan)** — `EvaluateDailyStreakWithFreeze` (3 caller: `user/repository.go`, `curriculum/repository.go`, `gamification/repository.go`)
  - **Ide:** Pastikan syarat menjaga Streak cukup **1 aktivitas singkat** (1 pelajaran / 1 sesi ulasan SRS / 1 deck flashcard). Perlu audit apakah aktivitas SRS & flashcard sudah ikut menghitung streak saat ini.

### Prioritas Rendah (Pemanis & Penguat Jangka Panjang)

- `[ ]` **ENH-08 (The Piggy Bank — Halaman "Tabungan Belajarku")**
  - **Ide:** Ringkasan visual nilai yang sudah dikumpulkan: total kosakata dikuasai, jam belajar, streak terpanjang, lencana, level ujian kesiapan lulus — supaya user merasakan "tabungan" yang sayang ditinggalkan.

- `[ ]` **ENH-09 (The Piggy Bank — Rekap Mingguan)**
  - **Ide:** Kartu rekap tiap Senin (in-app, opsional email setelah ENH-05 Tahap 3): XP minggu lalu, kata baru, posisi leaderboard, target minggu ini.

- `[ ]` **ENH-10 (The Itch — Pemicu Saat Streak Terancam di Dalam Aplikasi)**
  - **Ide:** Bila user membuka aplikasi di malam hari (WIB) dan belum belajar hari ini, tampilkan banner lembut *"Streak-mu tinggal beberapa jam lagi"* + tombol 1-ketuk ke pelajaran singkat (tanpa push, murni in-app).

---

## Ide Fitur dari User (Pembelajaran Cepat & Visual)

> **Kondisi saat ini (hasil cek awal, belum audit penuh):**
> - Fitur flashcard sudah ada ([FlashcardPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/flashcard/pages/FlashcardPage.tsx), [FlashcardFlipCard.tsx](file:///c:/Projects/merantalk/frontend/src/features/flashcard/components/FlashcardFlipCard.tsx), [reviewScheduler.ts](file:///c:/Projects/merantalk/frontend/src/features/flashcard/utils/reviewScheduler.ts)) dengan alur `lobby → session → complete` dan kartu bolak-balik.
> - Tabel [flashcard_cards](file:///c:/Projects/merantalk/backend/migrations/000001_schema_ddl.up.sql#L120-L129) hanya punya `front_text`, `reading`, `back_meaning`, `part_of_speech` — **belum ada kolom gambar, audio, atau contoh kalimat**.
> - Pelafalan memakai suara bawaan browser (`speechSynthesis`) di [audioService.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/audioService.ts#L487-L523), bukan file audio rekaman.
> - Library animasi `motion` (`^14.14.0`) sudah terpasang di [package.json](file:///c:/Projects/merantalk/frontend/package.json); maskot **Kodi** sudah punya beberapa ekspresi di [mascotTokens.ts](file:///c:/Projects/merantalk/frontend/src/shared/tokens/mascotTokens.ts).
> - Tidak ditemukan elemen `<video>` atau fitur percakapan/dialog visual di frontend.

### Prioritas Tinggi (Permintaan Langsung User)

- `[ ]` **ENH-11 (Fast Learning — Mode Kartu Kosakata Kilat)** — [FlashcardPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/flashcard/pages/FlashcardPage.tsx), [FlashcardFlipCard.tsx](file:///c:/Projects/merantalk/frontend/src/features/flashcard/components/FlashcardFlipCard.tsx), [audioService.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/audioService.ts)
  - **Tujuan:** Menghafal banyak kosakata dalam waktu singkat (sesi 1–3 menit), cocok untuk sela waktu (*The Lazy Thumb* + *The Slot Machine*).
  - **Ide mekanik (pilih salah satu atau gabungan saat desain):**
    1. **Swipe cepat:** Kartu muncul satu per satu, otomatis dibacakan (TTS). Geser **kanan = "Sudah Hafal"**, **kiri = "Belum"**. Kartu "Belum" diulang lagi di akhir sesi sampai semua hafal.
    2. **Tantangan waktu 60 detik:** Pilih arti yang benar dari 3–4 opsi secepat mungkin; kombo jawaban benar beruntun menambah bonus XP.
    3. **Mode dengar saja (*hands-free*):** Kartu berputar otomatis (kata → jeda → arti → contoh), untuk belajar sambil di jalan.
  - **Integrasi:** Hasil "Belum hafal" masuk ke jadwal ulang SRS yang sudah ada; satu sesi kilat dihitung sebagai aktivitas penjaga Streak (terkait `ENH-07`).
  - **Teknis:** Gestur swipe & animasi kartu memakai `motion` yang sudah terpasang; tombol alternatif wajib ada untuk aksesibilitas (bukan hanya gestur). Perlu audit apakah endpoint review flashcard saat ini cukup atau butuh endpoint/rate limit baru untuk jawaban cepat beruntun.

- `[ ]` **ENH-12 (Visual Conversation — Percakapan Animasi untuk Belajar Visual)** — fitur baru (lintas `curriculum` / `exercise`)
  - **Tujuan:** Belajar percakapan sehari-hari dengan melihat situasi nyata (di konbini, wawancara kerja, di stasiun, perkenalan), bukan hanya teks.
  - **Ide format (dari paling ringan ke paling berat):**
    1. **Dialog animasi berbasis karakter (disarankan untuk tahap awal):** 2 karakter (mis. Kodi + lawan bicara) tampil di latar situasi; gelembung percakapan muncul bergantian dengan animasi `motion`, dibacakan TTS, teks asli + bacaan (furigana/romaji) + terjemahan bisa ditampilkan/disembunyikan. Murah, ringan, mudah diperbanyak, tanpa file video.
    2. **Mode "Ikut Bicara":** User memerankan salah satu karakter — memilih balasan yang tepat atau mengucapkan kalimatnya (terhubung dengan latihan `speaking_repeat` yang sudah ada).
    3. **Video animasi pendek (tahap lanjut):** Klip 30–90 detik per situasi dengan subtitle interaktif (klik kata → muncul arti & tombol simpan ke flashcard). Butuh produksi konten, penyimpanan & CDN video, serta lisensi aset — perlu keputusan biaya.
  - **Integrasi:** Kata baru di percakapan bisa langsung disimpan ke deck flashcard pribadi (*The Piggy Bank*); tiap percakapan bisa diletakkan sebagai pelajaran di akhir unit kurikulum.
  - **Butuh keputusan produk sebelum eksekusi:**
    - Format tahap awal (dialog animasi karakter vs. video).
    - Skema data percakapan baru (tabel dialog, giliran bicara, karakter, latar) + migrasi sekuensial setelah migrasi aktif di [todo_urgent.md](file:///c:/Projects/merantalk/todo/todo_urgent.md).
    - Sumber suara: TTS browser (gratis, kualitas tergantung perangkat) vs. audio rekaman/sintesis berkualitas (perlu kolom `audio_url` & penyimpanan file).
    - Gratis vs. Pro: berapa percakapan yang terbuka untuk Guest/Free.

- `[ ]` **ENH-13 (Pendukung ENH-11 & ENH-12 — Perkaya Data Kartu Kosakata)** — [000001_schema_ddl.up.sql](file:///c:/Projects/merantalk/backend/migrations/000001_schema_ddl.up.sql#L120-L129)
  - **Ide:** Tambah kolom opsional pada `flashcard_cards` lewat migrasi baru: `example_sentence`, `example_translation`, `image_url` (ilustrasi visual), `audio_url` (pelafalan rekaman). Semua opsional agar kartu lama tetap berjalan dengan TTS.
  - **Catatan:** Wajib sinkronkan [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml), [erd.md](file:///c:/Projects/merantalk/.agents/docs/erd.md), tipe [flashcard.ts](file:///c:/Projects/merantalk/frontend/src/features/flashcard/types/flashcard.ts), dan repository Go flashcard.

---

## Metrik Keberhasilan (Ditetapkan Sebelum Eksekusi)
- **D1 / D7 / D30 retention** pengguna baru (perlu instrumentasi analitik terlebih dahulu — saat ini belum diverifikasi ada).
- Rata-rata **pelajaran per sesi** (indikator ENH-01/02/04).
- Persentase user aktif harian yang **mempertahankan streak ≥ 7 hari**.
- **Opt-out rate** pengingat (ENH-05) — bila tinggi, berarti pesan terlalu mengganggu.
- Jumlah **sesi kilat per user per minggu** & rata-rata kata yang ditandai hafal (ENH-11).
- **Tingkat penyelesaian percakapan visual** & jumlah kata yang disimpan dari percakapan ke flashcard (ENH-12).

## Definition of Done (Per Item)
- Audit vertical slice 100% file terkait selesai dan dicatat sebelum coding.
- Tidak ada regresi pada alur Guest (progres Unit 1 tetap aman) maupun user login.
- Backend: `go vet ./...` & `go test -count=1 ./...` lulus; migrasi baru (bila ada) `up → down → up` lulus di Neon PostgreSQL.
- Frontend: `npx eslint .` & `npm run build` lulus; copy Bahasa Indonesia natural tanpa jargon & tanpa nama merek pihak ketiga.
- [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml), [prd.md](file:///c:/Projects/merantalk/.agents/docs/prd.md), dan [erd.md](file:///c:/Projects/merantalk/.agents/docs/erd.md) sinkron bila ada endpoint/tabel baru.
