# Merantalk — Daftar TODO Mendesak & Pelacakan Eksekusi (`todo_urgent.md`)

> **Aturan Kerja Singkat (Single Source of Truth):**
> - File ini dipakai untuk melacak progress task prioritas agar agen tidak perlu mengulang perencanaan atau re-scan codebase.
> - **Jangan mengubah kode aplikasi** tanpa izin eksplisit dari user.
> - Segera perbarui status `[ ]` menjadi `[x]` setelah setiap langkah selesai diverifikasi.
> - Lihat juga audit per service lainnya di folder `todo/` (seperti [todo_auth.md](file:///c:/Projects/merantalk/todo/todo_auth.md)).

---

## Task Aktif

> **Prinsip Eksekusi & Verifikasi Jujur (Sesuai [audit-and-verification-discipline.md](file:///c:/Projects/merantalk/.agents/rules/audit-and-verification-discipline.md)):**
> Setiap task di bawah memuat spesifikasi eksak hasil penelusuran kode aktual, DB DDL, dan live API (skema DB, nomor migrasi berurutan tanpa celah, kontrak API, aturan keamanan, edge-case, daftar file target, hingga *Definition of Done*). Verifikasi akhir tetap dikunci melalui compiler (`go vet`/`tsc`/`eslint`), unit test, round-trip migrasi, dan uji runtime.

---

### Task 1 — Sinkronisasi Micro-Batch Materi ↔ Soal, Perapian Urutan & `writing_trace`, serta Pengantar "Belajar dari 0" (`000021`)
> **Status:** **LIVE & VERIFIED (`000021` ter-migrate di Neon DB & cache Redis ter-invalidasi; `GET /curriculum/lessons/n5-vokal-utama-hiragana` lulus 13 soal)** | **Migrasi:** `000021_align_lesson_exercise_order_and_zero_beginner.{up,down}.sql`

#### 1A. Aturan Pedagogis & Algoritma Sinkronisasi (Frontend — [lessonIntroCards.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/constants/lessonIntroCards.ts))
- `[x]` **1.1 Sinkronisasi `buildDynamicLessonIntroDeck(lesson)` dengan `lesson.study_items`:**
  - Ketika slug cocok dengan static deck di `LESSON_INTRO_DECKS`, JANGAN pakai urutan array statis mentah-mentah jika tidak sesuai urutan soal DB.
  - Petakan setiap item pada `deck.items` terhadap `lesson.study_items` (pakai normalisasi `normalizeStudySymbolKey(item.symbol)`) untuk menempelkan `firstExerciseIndex` aktual dari backend.
  - Urutkan `deck.items` secara stabil berdasarkan `firstExerciseIndex ASC` (item tanpa match tetap di akhir).
  - Bersihkan 2 sisa jargon di fallback [lessonIntroCards.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/constants/lessonIntroCards.ts#L578-L591) (`"kolokasi preposisi"` → `"pasangan kata yang lazim"`, `"pelafalan IPA Amerika"` → `"pengucapan alami Amerika"`).
- `[x]` **1.2 Kunci Invariant Anti-Loncat pada `buildInterleavedStudyBatches(deck, totalExercises)`:**
  - **Invariant Wajib:** Untuk setiap item `it` yang memiliki `firstExerciseIndex = k`, batch yang memuat `it` **WAJIB** memiliki `triggerExerciseIndex <= k`.
  - Jika sebuah chunk (`STUDY_BATCH_SIZE = 2` atau `3`) punya `earliestExplicit < prevTrigger + 1`, gabungkan item yang `firstExerciseIndex <= prevTrigger` ke batch sebelumnya (tidak boleh ditunda ke batch sesudah soalnya muncul!).
  - **Edge Case:** Jika suatu lesson punya soal pertama (`idx=0`) yang menguji materi gabungan (`あいうえお`), seluruh kartu penyusunnya harus sudah muncul di Batch 1 (`triggerExerciseIndex = 0`).
- `[x]` **1.3 Unit Test / Audit Skrip Sinkronisasi:**
  - Buat skrip/test verifikasi bahwa untuk seluruh lesson yang punya intro deck (`ja` & `en-us`), **0 soal** muncul sebelum kartu materinya ditampilkan di batch.

#### 1B. Perapian `order_index` Soal Kana N5 & Relokasi 2 `writing_trace` Nyasar (Database — `000021`)
- `[x]` **1.4 Runtutkan `n5-vokal-utama-hiragana` (`b0000002-0000-0000-0000-000000000002`) secara Pedagogis:**
  - Ubah judul lesson dari `"Mengenal 5 Vokal (A-I-U-E-O) & Huruf Baris K"` menjadi fokus murni 5 vokal: `"Mengenal & Menulis 5 Vokal Hiragana (A-I-U-E-O)"`.
  - Susun ulang `order_index` ke-13 soal vokal murni (UUID eksak terverifikasi dari live DB) agar 100% runtut Micro-Batch:
    - **Batch 1 (`あ, い`):**
      1. `ord=1` — `d2000001-0000-4000-8000-000000000001` (`writing_trace` `あ`)
      2. `ord=2` — `391f7a5b-309f-45fd-9fed-ee7d488f0b6b` (`listening_choice` `い`)
      3. `ord=3` — `d2000001-0000-4000-8000-000000000002` (`writing_trace` `い`)
      4. `ord=4` — `c0000027-0000-0000-0000-010001000007` (`sentence_builder` kata `あい`)
    - **Batch 2 (`う, え, お`):**
      5. `ord=5` — `c0000018-0000-0000-0000-000000000001` (`fill_blank` `う`)
      6. `ord=6` — `d2000001-0000-4000-8000-000000000003` (`writing_trace` `う`)
      7. `ord=7` — `69d24ca1-43fc-487a-ae4f-7f72e4aee15b` (`fill_blank` `え`)
      8. `ord=8` — `d2000001-0000-4000-8000-000000000004` (`writing_trace` `え`)
      9. `ord=9` — `d2000001-0000-4000-8000-000000000005` (`writing_trace` `お`)
      10. `ord=10` — `c0000018-0000-0000-0000-000000000002` (`listening_choice` kata `いえ`)
    - **Review Utuh 5 Vokal:**
      11. `ord=11` — `c0000027-0000-0000-0000-010001000006` (`listening_choice` `あいうえお`)
      12. `ord=12` — `c0000015-0000-0000-0000-000000000001` (`speaking_repeat` `"a, i, u, e, o"`)
      13. `ord=13` — `c0000027-0000-0000-0000-010001000008` (`speaking_repeat` `あいうえお`)
- `[x]` **1.5 Relokasi `か` & `き` ke Lesson Baris K (54/56 `writing_trace` N5–N4 lainnya sudah terverifikasi 100% cocok):**
  - Pindahkan **`か` (`d2000001-0000-4000-8000-000000000006`)** dan **`き` (`d2000001-0000-4000-8000-000000000007`)** keluar dari `n5-vokal-utama-hiragana` ke **`n5-konsonan-dasar-hiragana` (`b0000001-0000-0000-0000-000000000008`)** dan sisipkan `order_index`-nya secara runtut (`ord=2` tepat setelah soal `か` dan `ord=7` setelah `く`, menggeser sisanya ke `3..10`) — intro deck-nya sudah mengajarkan `か, く, あかい, きく` sehingga 100% sinkron.
  - **Atomisitas & Integritas Migrasi:** Bungkus seluruh pergeseran `order_index` (`3..10`) dan relokasi `か`/`き` di dalam transaksi SQL eksplisit (`BEGIN; ... COMMIT;`) disertai verifikasi jumlah baris (*row-count verification*) agar tidak mungkin terjadi *partial update*.
  - Buat `.down.sql` yang mengembalikan `order_index`, `lesson_id`, dan `lessons.title` ke kondisi semula secara lossless.

#### 1C. Materi Pengantar "Belajar dari 0 Banget" (Frontend)
- `[x]` **1.6 Kartu Pembuka "Mulai dari 0" di Lesson 1 Jepang & Inggris AS ([lessonIntroCards.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/constants/lessonIntroCards.ts), [lessonIntroEnA1B1.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/constants/lessonIntroEnA1B1.ts), & [LessonIntroView.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/components/LessonIntroView.tsx)):**
  - Tambahkan properti opsional `zeroBeginnerGuide?: { title: string; cards: Array<{ badge: string; heading: string; description: string; example: string }> }` pada `LessonIntroDeck` (langsung dibaca dari `deck.zeroBeginnerGuide` di `LessonIntroView.tsx` hanya saat `batchNumber === 1`, tanpa perlu ubah `StudyBatchSegment`).
  - **Keamanan Render (Anti-XSS):** Pastikan seluruh kartu `zeroBeginnerGuide` dirender murni sebagai plain React text — **jangan pernah** menggunakan `dangerouslySetInnerHTML`.
  - Isi **`'n5-vokal-utama-hiragana'`** dengan **3 kartu mini pengantar nol**:
    1. **3 Tulisan Jepang:** *Hiragana* (kata asli & tata bahasa, mis. `ありがとう`), *Katakana* (kata serapan asing, mis. `コーヒー`), *Kanji* (makna inti, mis. `日本`).
    2. **3 Aturan Menulis Goresan:** Selalu mulai dari **atas ke bawah**, **kiri ke kanan**, dan **garis mendatar dulu baru tegak**.
    3. **5 Bunyi Vokal Tetap:** `a, i, u, e, o` selalu dibaca persis seperti bahasa Indonesia (tidak berubah-ubah).
  - Isi **`'en-a1-u1-kosakata'`** *(slug asli Lesson 1 Inggris AS di `lessonIntroEnA1B1.ts`)* dengan **3 kartu mini pengantar nol**:
    1. **Bunyi & Kontraksi Alami:** `I am` → `I'm`, `You are` → `You're` dipakai sehari-hari di AS.
    2. **Pola Kalimat Dasar:** Selalu **`Subjek + Kata Kerja`** (`I work`, `She lives`), jangan lupa `am/is/are` untuk kata sifat/profesi (`I am a student`).
    3. **Fokus Dengar & Tiru:** Klik tombol audio `0.6x Pelan` kapan saja jika penutur terdengar cepat.
- `[x]` **1.7 Kartu "Baru Mulai dari 0?" di `/curriculum` ([CurriculumPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/CurriculumPage.tsx)):**
  - Tampilkan hanya saat `curriculum.selectedLevelCode` adalah `'N5'` atau `'A1'` dan **`curriculum.metrics.completedLessonsCount === 0`** (bisa ditutup/dismissed agar tidak mengganggu user yang sudah jalan).
  - Untuk `ja` (`N5`): 1 kalimat ramah + tombol pintas **"Buka Papan Huruf & Latihan Menulis (`/kana`)"**.
  - Untuk `en-us` (`A1`): 1 kalimat ramah + tombol pintas **"Mulai Pelajaran Pertama"** & **"Lihat Panduan Dasar (`/grammar`)"**.

#### Definition of Done (Task 1)
- `000021` `up` → `down` → `up` lulus di Neon PostgreSQL (`dirty=false`) + Redis `curriculum:*` diinvalidasi.
- Live API `/api/v1/curriculum/lessons/n5-vokal-utama-hiragana`: total 13 soal, soal pertama `writing_trace` `あ` (BUKAN `え`), 0 karakter Baris K (`か`/`き`) di lesson Vokal, 56/56 `writing_trace` 100% cocok topik lesson.
- `npx eslint .`, `npm run build`, `npm audit --omit=dev`, `go vet ./...`, `go test -race -count=1 ./...`, dan `govulncheck ./...` semua lulus 0 error/kerentanan.

---

### Task 2 — Pembaruan Toko Hadiah Gems (Hapus Total Coaching + 10 Item Otomatis + Infinite Scrolling) (`000022`)
> **Status:** **LIVE & VERIFIED (`000022` ter-migrate di Neon DB; `GET /gamification/shop?limit=4` lulus 10 item publik + cursor)** | **Migrasi:** `000022_revamp_gamification_shop_10_items.{up,down}.sql`

#### 2A. Penghapusan Permanen 2 Item & Alur Coaching Lama (Zero Dead Code)
- `[x]` **2.1 Database (`000022`):**
  - `DELETE FROM user_inventories WHERE item_id IN ('cv-review', 'mock-interview');`
  - `DELETE FROM shop_items WHERE id IN ('cv-review', 'mock-interview');`
  - `DROP TABLE IF EXISTS public.coaching_submissions;`
- `[x]` **2.2 Backend (`backend/internal/app/gamification/`):**
  - Hapus total di `domain.go`, `repository.go`, `usecase.go`, `handler.go`, `usecase_test.go`, `handler_test.go`: route `POST /gamification/coaching`, handler `SubmitCoaching`, usecase `SubmitCoaching`, repository `CreateCoachingSubmission`, mock `CreateCoachingSubmission`, struct `CoachingSubmission` & `CoachingSubmissionRequest`, error `ErrInvalidCoachingPayload` & `ErrInsufficientCoupons`, serta seluruh unit test coaching.
- `[x]` **2.3 Frontend:**
  - **Hapus file permanen:** `CVReviewSubmissionModal.tsx`, `MockInterviewScheduleModal.tsx`.
  - Bersihkan seluruh sisa coaching di:
    - [gamificationService.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/services/gamificationService.ts) (hapus `submitCoaching`),
    - [gamification.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/types/gamification.ts) (hapus `CoachingSubmissionRequest`, `CoachingSubmissionResponse`),
    - [gamificationCatalog.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/constants/gamificationCatalog.ts) (hapus `cv-review`/`mock-interview`, ganti `ShopCategoryFilter` `'career'` → `'access' | 'cosmetic'`),
    - [useQuests.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/hooks/useQuests.ts) (hapus `isCVModalOpen`, `isMockModalOpen`, `handleCVSubmitted`, `handleMockScheduled`, & ganti copy `"Review CV"` pada `KODI_QUEST_TIPS` baris 81!),
    - [AkihabaraShopSection.tsx](file:///c:/Projects/merantalk/frontend/src/features/gamification/components/AkihabaraShopSection.tsx) (ganti subtitle `"kupon bimbingan karier global"` di baris 110 & hapus tombol `cv-review`/`mock-interview`),
    - [QuestLogPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/gamification/pages/QuestLogPage.tsx) (hapus render kedua modal & props-nya).
  - Audit grep pada `backend/internal/`, `frontend/src/`, `docs/api/openapi.yaml`, `.agents/docs/` memastikan **0 sisa** `cv-review`, `mock-interview`, `coaching_submissions`, `/gamification/coaching`, `Review CV`, `Mock Interview`, `CVReviewSubmissionModal`, `MockInterviewScheduleModal`. *(Jangan ubah file migrasi historis `000001`–`000009`; kata `Rirekisho` di `000007`/`000009` adalah materi kosakata bahasa Jepang).*

#### 2B. Skema Baru & Katalog 10 Item Belajar Bahasa 100% Otomatis (`000022`)
- `[x]` **2.4 Tambahan Kolom & Perluasan Constraint Pendukung Efek Nyata (Zero Fake Items!):**
  - `shop_items`: tambah `sort_order integer NOT NULL DEFAULT 0`, `item_type varchar(24) NOT NULL DEFAULT 'consumable' CHECK (item_type IN ('consumable', 'instant', 'cosmetic'))`, dan index `idx_shop_items_cursor ON shop_items (is_active, category, sort_order ASC, id ASC)`.
  - **`user_activity_logs` (WAJIB!):** perluas constraint `user_activity_logs_activity_type_check` dengan menambahkan `'streak_repaired'` dan `'pro_trial_activated'` agar audit log item baru tidak memicu error PostgreSQL `23514`.
  - `user_gamification`: tambah `previous_streak integer NOT NULL DEFAULT 0 CHECK (previous_streak >= 0)` dan `streak_broken_at timestamptz`.
    - Perbarui helper bersama [progression/helpers.go](file:///c:/Projects/merantalk/backend/internal/shared/progression/helpers.go) (`EvaluateDailyStreakDetailed` / return `streakBroken bool`) lalu perbarui **tepat 3 caller** di backend yang memanggil `EvaluateDailyStreakWithFreeze`: [user/repository.go](file:///c:/Projects/merantalk/backend/internal/app/user/repository.go#L488), [curriculum/repository.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/repository.go#L826), dan [gamification/repository.go](file:///c:/Projects/merantalk/backend/internal/app/gamification/repository.go#L762) untuk menyimpan `previous_streak = currentStreak, streak_broken_at = NOW()` saat streak > 1 benar-benar putus ke 1.
  - `user_profiles`: tambah `active_frame_id varchar(50) REFERENCES public.shop_items(id) ON DELETE SET NULL` dan `active_title_id varchar(50) REFERENCES public.shop_items(id) ON DELETE SET NULL` (integritas referensial DB + equip/unequip kosmetik yang muncul di Top Bar, Profil, & Leaderboard).
- `[x]` **2.5 Daftar Eksak 10 Item Toko Hadiah (`shop_items`):**

  | `sort_order` | `id` | Judul | Harga | `category` | `item_type` | Efek Nyata 100% Otomatis |
  |---:|---|---|---:|---|---|---|
  | 1 | `streak-freeze` | **Streak Freeze (1 Hari)** | 20 | `protection` | `consumable` | `+1` stok `streak-freeze` di `user_inventories` (otomatis cegah streak putus). |
  | 2 | `streak-freeze-pack` | **Paket 3x Streak Freeze** | 50 | `protection` | `consumable` | **Kreditkan `+3` langsung ke `item_id = 'streak-freeze'`** (bukan simpan row `streak-freeze-pack`) agar otomatis terbaca oleh `consumeStreakFreezeAndComputeTx` (hemat 10 Gems). |
  | 3 | `streak-repair` | **Pulihkan Streak** | 60 | `protection` | `instant` | Tangani **2 kondisi** (batas 48 jam): (a) jika sudah sempat reset ke 1 (`previous_streak > 1 && streak_broken_at >= NOW() - 48h`) → pulihkan `streak = previous_streak`, reset `previous_streak = 0, streak_broken_at = NULL`; (b) jika belum sempat reset tapi `streak > 1` dan `last_active_at` sudah terlewat 1 hari WIB dalam ≤ 48 jam → perbarui `last_active_at = NOW()` agar streak tetap utuh. Jika streak aman/di luar 48 jam → tolak dengan `400 NO_BROKEN_STREAK`. |
  | 4 | `xp-booster` | **XP Booster 2x (15 Menit)** | 35 | `booster` | `consumable` | `+1` stok; saat diaktifkan perpanjang `xp_booster_expires_at` `+15 minutes`. |
  | 5 | `xp-booster-30` | **XP Booster 2x (30 Menit)** | 60 | `booster` | `consumable` | `+1` stok; saat diaktifkan perpanjang `xp_booster_expires_at` `+30 minutes`. |
  | 6 | `xp-booster-60` | **XP Booster 2x (60 Menit)** | 100 | `booster` | `consumable` | `+1` stok; saat diaktifkan perpanjang `xp_booster_expires_at` `+60 minutes`. |
  | 7 | `pro-trial-pass` | **Tiket Coba Pro 24 Jam** | 120 | `access` | `instant` | Tolak `409 ALREADY_LIFETIME_PRO` bila user sudah Pro Seumur Hidup (`subscription_tier = 'pro' AND subscription_expires_at IS NULL`) agar tidak menimpa `NULL`; selain itu set `users.subscription_tier = 'pro'` & perpanjang `subscription_expires_at = GREATEST(COALESCE(subscription_expires_at, NOW()), NOW()) + INTERVAL '24 hours'` + **invalidasi cache Redis `curriculum:{userID}:*`** (inject `curriculumCache` ke `gamification.Usecase` di `main.go`). |
  | 8 | `frame-sakura` | **Bingkai Sakura Emas** | 80 | `cosmetic` | `cosmetic` | Kepemilikan permanen (tolak beli dobel `409 ITEM_ALREADY_OWNED`), equip ke `user_profiles.active_frame_id` → tampil di `UserAvatar` & Leaderboard. |
  | 9 | `frame-global-star` | **Bingkai Bintang Biru** | 80 | `cosmetic` | `cosmetic` | Kepemilikan permanen + equip ke `user_profiles.active_frame_id` → tampil di `UserAvatar` & Leaderboard. |
  | 10 | `title-polyglot` | **Gelar "Penjelajah Bahasa"** | 120 | `cosmetic` | `cosmetic` | Kepemilikan permanen + equip ke `user_profiles.active_title_id` → tampil di profil & Leaderboard. |

#### 2C. Backend Keyset Infinite Scroll, Multi-Duration Booster & Equip Endpoint (`backend/internal/app/gamification/`)
- `[x]` **2.6 `GET /api/v1/gamification/shop?category=&limit=&cursor=` *(Route PUBLIK, di luar `authMiddleware`)*:**
  - **Pindahkan `GET /gamification/shop` ke luar `authMiddleware`** di [gamification/handler.go](file:///c:/Projects/merantalk/backend/internal/app/gamification/handler.go#L237-L244) agar Guest maupun User Login bisa menikmati 10 item live + infinite scroll tanpa error `401` (endpoint mutasi tetap wajib `authMiddleware`!).
  - **Hardening Route Publik:** Wajib pasang IP rate limiting (`DistributedUserOrIPRateLimitMiddleware`), validasi whitelist `category` secara ketat (`'' | 'protection' | 'booster' | 'access' | 'cosmetic'`, selain itu tolak `400`), dan batasi panjang string mentah `cursor` sebelum decode `base64url` untuk mencegah payload DoS.
  - `limit`: default `4`, min `1`, max `20`.
  - `cursor`: base64url JSON `{"s": sort_order, "id": id}` (**jika rusak/tidak valid wajib balas `400 INVALID_CURSOR`, bukan `500`**) dengan query keyset `WHERE is_active = true AND ($1 = '' OR category = $1) AND (sort_order > $2 OR (sort_order = $2 AND id > $3)) ORDER BY sort_order ASC, id ASC LIMIT $4 + 1` (0 `OFFSET`!).
  - Response: `{ items: ShopItem[], next_cursor: string, has_more: boolean, total_count: number }`. **Catatan penting:** karena sebelumnya mengembalikan array `ShopItem[]` langsung, perbarui seluruh handler/usecase test, `gamificationService.ts`, dan `openapi.yaml` secara atomik bersamaan!
- `[x]` **2.7 `POST /api/v1/gamification/shop/buy`, `/shop/activate`, & `/cosmetics/equip`:**
  - Semua pembelian & aktivasi atomik dalam transaksi SQL (`SELECT ... FOR UPDATE` pada `user_gamification`), dengan guard pengurangan saldo eksplisit `WHERE user_id = $1 AND gems >= $2` + pastikan constraint DB `CHECK (gems >= 0)` pada `user_gamification` (anti saldo negatif / *race condition*).
  - Untuk `streak-repair`, evaluasi jendela 48 jam **wajib menggunakan `NOW()` PostgreSQL** (jangan pernah memakai jam client).
  - Generalisasi `ActivateShopItem` dari hardcode `xp-booster` (15m) ke peta durasi eksak: `xp-booster` (`15m`), `xp-booster-30` (`30m`), `xp-booster-60` (`60m`).
  - Item `cosmetic`: jika sudah dimiliki (`quantity >= 1`), tolak dengan `409 ITEM_ALREADY_OWNED`; endpoint `POST /api/v1/gamification/cosmetics/equip` (`{ "item_id": "frame-sakura" | null, "slot": "frame" | "title" }`) **wajib memvalidasi whitelist slot** (`slot == "frame"` hanya terima `null` atau kosmetik `frame-*`; `slot == "title"` hanya terima `null` atau kosmetik `title-*`; selain itu tolak `400 INVALID_COSMETIC_SLOT`) dan **dalam satu transaksi SQL yang sama** memverifikasi bahwa `item_id` ada di `shop_items` (`item_type = 'cosmetic'`), cocok dengan `slot`, serta dimiliki di `user_inventories` (`quantity >= 1`) sebelum update `user_profiles.active_frame_id` / `active_title_id`, lalu **invalidasi 4 key Redis leaderboard minggu berjalan (`leaderboard:weekly:v1:{bronze|silver|gold|diamond}:{week}`)** agar bingkai/gelar langsung terlihat tanpa tunggu TTL 30 detik!
  - Sertakan `active_frame_id` & `active_title_id` pada:
    - `user.UserProfile` ([user/domain.go](file:///c:/Projects/merantalk/backend/internal/app/user/domain.go), `userSelectColumns` + `scanUser` + **perbaiki sekalian bug mismatch kolom CTE `UpdateProfile`** di [user/repository.go](file:///c:/Projects/merantalk/backend/internal/app/user/repository.go#L339-L378) yang saat ini kurang `subscription_tier` & `subscription_expires_at` agar 100% sinkron dengan `scanUser`),
    - `leaderboard.LeaderboardEntry` ([leaderboard/domain.go](file:///c:/Projects/merantalk/backend/internal/app/leaderboard/domain.go), **KEDUA query** `GetDivisionStandingsWithTotal` & `GetUserStanding` di [leaderboard/repository.go](file:///c:/Projects/merantalk/backend/internal/app/leaderboard/repository.go#L41-L100), `GET /leaderboard/weekly`),
    - `GamificationStatus` (`active_frame_id`, `active_title_id`, `can_repair_streak` agar UI Toko langsung tahu apakah tombol Pulihkan Streak relevan).

#### 2D. Frontend Infinite Scrolling, Error Mapper & Cosmetic Rendering
- `[x]` **2.8 Infinite Scroll di [AkihabaraShopSection.tsx](file:///c:/Projects/merantalk/frontend/src/features/gamification/components/AkihabaraShopSection.tsx) & [useQuests.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/hooks/useQuests.ts):**
  - Gunakan `useInfiniteQuery` dengan **query key per kategori `[...GAMIFICATION_SHOP_QUERY_KEY, shopCategory]`** (`initialPageParam: ''`, `limit: 4`) + `IntersectionObserver` sentinel di bawah daftar item (`rootMargin: '160px'`) untuk memuat batch berikutnya otomatis + tombol fallback *"Muat Item Lainnya"* & skeleton card halus.
  - Filter kategori: `Semua`, `Proteksi`, `Booster`, `Akses`, `Kosmetik` (mengganti `Karier`).
  - Generalisasi tombol aktivasi booster dari hardcode `item.id === 'xp-booster'` agar mendukung `xp-booster`, `xp-booster-30`, dan `xp-booster-60` dengan label `+15m` / `+30m` / `+60m`.
  - Setelah beli `pro-trial-pass`, wajib invalidasi `getProfileQueryKey`, `CURRICULUM_QUERY_KEY`, `GRAMMAR_POINTS_QUERY_KEY`, `FLASHCARD_DECKS_QUERY_KEY` + refresh `authStore` agar status Pro 24 jam langsung aktif di seluruh halaman tanpa relogin!
  - Setelah equip/unequip kosmetik, wajib invalidasi `getProfileQueryKey` & `LEADERBOARD_QUERY_KEY` + update `authStore` agar bingkai/gelar langsung terlihat di Top Bar, Profil, dan Leaderboard.
  - **Perbarui 2 konsumen sekunder di [QuestLogPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/gamification/pages/QuestLogPage.tsx#L185):**
    - Badge angka tab Toko (`baris 185`): gunakan `total_count` dari API (`"10"`), BUKAN `shopItems.length` (yang baru ter-fetch 4 item pada halaman pertama infinite scroll).
    - Panel sidebar kanan **"Tas Perlengkapan"** (`baris 461–505`): ganti loop `shopItems` & hardcode `cv-review`/`mock-interview`/`xp-booster` agar merender item yang benar-benar dimiliki dari `gamificationStatus.inventory_items` (aksi cepat aktifkan booster 15/30/60m & pakai/lepas kosmetik) + fallback tombol ke Toko Hadiah bila tas masih kosong.
  - Tambah mapping ramah `NO_BROKEN_STREAK`, `ITEM_ALREADY_OWNED`, dan `ALREADY_LIFETIME_PRO` pada `FRIENDLY_API_ERROR_BY_CODE` di [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts#L38-L68).
  - Tampilan status/stok kontekstual per jenis item (cegah label *"Belum Ada"* yang membingungkan):
    - `streak-freeze-pack` → tampilkan stok aktual `inventory['streak-freeze']` (*"Stok Freeze: Nx"*).
    - `consumable` lainnya → tampilkan stok tas + tombol **"Beli"** & **"Aktifkan"** (jika punya stok booster).
    - `instant` (`streak-repair`, `pro-trial-pass`) → ganti kolom *"Stok Tas"* dengan status kontekstual (*"Langsung Aktif"* / *"Streak Aman"* / *"Pro Aktif"*) + tombol **"Gunakan Sekarang"**.
    - `cosmetic` → tampilkan status *"Dimiliki"* / *"Sedang Dipakai"* + tombol **"Beli"** → jika sudah dimiliki berubah jadi **"Pakai"** / **"Sedang Dipakai (Lepas)"**!
- `[x]` **2.9 Render Kosmetik Nyata di [avatar.ts](file:///c:/Projects/merantalk/frontend/src/shared/utils/avatar.ts), [user.ts](file:///c:/Projects/merantalk/frontend/src/shared/types/user.ts), [authStore.ts](file:///c:/Projects/merantalk/frontend/src/features/auth/store/authStore.ts#L14-L34) *(sinkron dengan `AUTH-06`)*, [leaderboard.ts](file:///c:/Projects/merantalk/frontend/src/features/leaderboard/types/leaderboard.ts), [UserAvatar.tsx](file:///c:/Projects/merantalk/frontend/src/shared/components/layout/left-sidebar/UserAvatar.tsx), [LeaderboardEntryRow.tsx](file:///c:/Projects/merantalk/frontend/src/features/leaderboard/components/LeaderboardEntryRow.tsx), & [LeaderboardTopPodium.tsx](file:///c:/Projects/merantalk/frontend/src/features/leaderboard/components/LeaderboardTopPodium.tsx):**
  - Tambah `active_frame_id?: string | null` & `active_title_id?: string | null` pada `AvatarUser`, `UserProfile`, `persistedUserSchema` (`authStore.ts`), & `LeaderboardEntry`.
  - **Wajib teruskan `active_frame_id: entry.active_frame_id`** pada objek inline `<UserAvatar user={{ ... }} />` di [LeaderboardEntryRow.tsx](file:///c:/Projects/merantalk/frontend/src/features/leaderboard/components/LeaderboardEntryRow.tsx#L60-L67) dan [LeaderboardTopPodium.tsx](file:///c:/Projects/merantalk/frontend/src/features/leaderboard/components/LeaderboardTopPodium.tsx#L120-L126)!
  - `frame-sakura` → ring gradien emas-pink sakura elegan pada avatar.
  - `frame-global-star` → ring gradien biru royal-cyan berbintang pada avatar.
  - `title-polyglot` → pill badge kecil *"Penjelajah Bahasa"* di bawah nama user pada `LeaderboardEntryRow`, `LeaderboardTopPodium`, & menu akun.

#### Definition of Done (Task 2)
- **0 sisa** kode/file/copy `cv-review`, `mock-interview`, `coaching_submissions`, `CVReviewSubmissionModal`, `MockInterviewScheduleModal` di `backend/internal/`, `frontend/src/`, `docs/api/openapi.yaml`, & `.agents/docs/`.
- `000022` `up` → `down` → `up` lulus di Neon PostgreSQL (`dirty=false`).
- Seluruh 10 item muncul bertahap via cursor infinite scrolling (baik untuk Guest maupun User Login tanpa 401), seluruh efek (beli, paket 3x → `+3 streak-freeze`, repair 2 kondisi + tolak `NO_BROKEN_STREAK`, booster 15/30/60m, pro trial 24h + cache invalidation, equip/unequip kosmetik + leaderboard cache invalidation, `PATCH /users/me` lulus) teruji lewat unit test Go & terverifikasi di build frontend.
- [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml), [erd.md](file:///c:/Projects/merantalk/.agents/docs/erd.md), [prd.md](file:///c:/Projects/merantalk/.agents/docs/prd.md) sinkron 1-to-1; `go vet ./...`, `go test -race -count=1 ./...`, `govulncheck ./...`, `npx eslint .`, `npm run build`, dan `npm audit --omit=dev` semua lulus 0 error/kerentanan.

---

### Task 3 — Integrasi Pembayaran Midtrans (Merantalk Pro Subscription) (`000024`)
> **Status:** **CODE & UNIT TESTS SELESAI** *(Menunggu eksekusi `migrate up` di Neon DB & uji E2E live dengan kredensial Midtrans Sandbox `MIDTRANS_SERVER_KEY` / `MIDTRANS_CLIENT_KEY`)* | **Migrasi:** `000024_add_payment_transactions_and_cleanup_indexes.{up,down}.sql`
> **Prerequisite:** `AUTH-09` (`resolveSafeRedirectPath` anti-Open Redirect) dan `AUTH-12` (`503 ServiceUnavailable`) di [todo_auth.md](file:///c:/Projects/merantalk/todo/todo_auth.md) telah selesai & terverifikasi.

#### 3A. Katalog Paket Server-Side SSOT (Identik 1:1 dengan [PricingPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/pricing/pages/PricingPage.tsx#L33-L64))
| `plan_code` | Harga IDR (Server-Side) | Durasi Aktivasi Pro | Label Item Midtrans (≤ 50 karakter) |
|---|---:|---:|---|
| `monthly` | `49000` | `30 hari` | `Merantalk Pro — Bulanan (30 Hari)` |
| `semiannual` | `239000` | `180 hari` | `Merantalk Pro — 6 Bulan (180 Hari)` |
| `annual` | `399000` | `365 hari` | `Merantalk Pro — Tahunan (365 Hari)` |

#### 3B. Konfigurasi & Environment
- `[x]` **3.1 Sub-Struct `MidtransConfig` di [config.go](file:///c:/Projects/merantalk/backend/config/config.go) & Dukungan HTTP `503` di [errors.go](file:///c:/Projects/merantalk/backend/internal/shared/apperror/errors.go):**
  - Tambah `Midtrans MidtransConfig` (`ServerKey string`, `ClientKey string`, `IsProduction bool`, `SnapBaseURL() string`: Sandbox `https://app.sandbox.midtrans.com/snap/v1/transactions` vs Production `https://app.midtrans.com/snap/v1/transactions`).
  - Env vars: `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, `MIDTRANS_IS_PRODUCTION` (`true`/`false`), plus frontend `VITE_MIDTRANS_CLIENT_KEY`, `VITE_MIDTRANS_IS_PRODUCTION`.
  - **Tambahkan `ErrorTypeServiceUnavailable` + `NewServiceUnavailableError` di [errors.go](file:///c:/Projects/merantalk/backend/internal/shared/apperror/errors.go) & mapping `http.StatusServiceUnavailable` di [response.go](file:///c:/Projects/merantalk/backend/internal/shared/response/response.go)** *(juga dipakai oleh `AUTH-12` di [todo_auth.md](file:///c:/Projects/merantalk/todo/todo_auth.md))* agar saat `MIDTRANS_SERVER_KEY` kosong, endpoint checkout mengembalikan `503 PAYMENT_UNAVAILABLE` (bukan `500`) dan server tetap boot normal untuk dev/test.

#### 3C. Skema Database (`000024_add_payment_transactions_and_cleanup_indexes.{up,down}.sql`)
- `[x]` **3.2 Tabel `payment_transactions`:**
  ```sql
  CREATE TABLE public.payment_transactions (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id varchar(64) NOT NULL UNIQUE,
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    plan_code varchar(24) NOT NULL CHECK (plan_code IN ('monthly', 'semiannual', 'annual')),
    amount_idr integer NOT NULL CHECK (amount_idr > 0),
    duration_days integer NOT NULL CHECK (duration_days > 0),
    status varchar(24) NOT NULL DEFAULT 'pending'
      CHECK (status IN ('pending', 'paid', 'failed', 'expired', 'cancelled', 'refunded')),
    snap_token text,
    redirect_url text,
    payment_type varchar(50),
    midtrans_transaction_id varchar(100),
    midtrans_transaction_status varchar(50),
    raw_webhook_payload jsonb,
    paid_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX idx_payment_transactions_user_created ON public.payment_transactions (user_id, created_at DESC);
  ```
  - `.down.sql`: `DROP TABLE IF EXISTS public.payment_transactions;` (bersih & reversibel).

#### 3D. Backend Clean Architecture (`backend/internal/app/payment/`)
- `[x]` **3.3 File Structure & Wiring:** `domain.go`, `client.go` (HTTP client ke Midtrans Snap API dengan `context.WithTimeout` 15s + Basic Auth `base64(ServerKey + ":")`), `repository.go`, `usecase.go`, `handler.go`, `usecase_test.go`.
  - Wire di [main.go](file:///c:/Projects/merantalk/backend/cmd/api/main.go) (entry Vercel Go `framework: "go"`) & [router.go](file:///c:/Projects/merantalk/backend/internal/shared/router/router.go).
  - **Wajib inject `userRepo` & `curriculumCache` (`InvalidateUser`)** ke `payment.Usecase` agar checkout bisa mengisi `customer_details` (`name`, `email`) dan setelah webhook melunasi Pro, cache Redis `curriculum:{userID}:*` langsung diinvalidasi (catatan: `UserAccount.IsPro()` & SQL `curriculum/repository.go:483` sudah otomatis memvalidasi `subscription_expires_at > NOW()`).
- `[x]` **3.4 Kontrak 4 Endpoint API:**
  1. `POST /api/v1/payments/checkout` *(Auth + Rate Limit `5 req/menit/user`)*:
     - Request: `{ "plan_code": "monthly" | "semiannual" | "annual" }` (**JANGAN pernah terima `amount` dari client!**).
     - Idempotensi & anti double-click race: gunakan `pg_advisory_xact_lock` per `user_id` saat mengecek transaksi `pending` < 15 menit untuk `plan_code` yang sama & punya `snap_token`; jika ada kembalikan `snap_token` yang sama dari DB tanpa memanggil Midtrans ulang; selain itu buat order baru `MRT-<unix>-<8hex>`.
     - **Batas Order `pending` Aktif:** Batasi order `pending` aktif per user (mis. maksimal 3 order `pending` dalam 15 menit lintas paket, atau batalkan/supersede order `pending` lama) untuk mencegah spam kuota API Midtrans dengan mengganti-ganti `monthly`/`semiannual`/`annual`.
     - Response `201`: `{ order_id, plan_code, amount_idr, snap_token, redirect_url, client_key, is_production }`.
  2. `POST /api/v1/payments/midtrans/webhook` *(Public, NO JWT — dilindungi SHA-512 Signature)*:
     - **Keamanan Wajib (Format Midtrans `gross_amount`):** Midtrans mengirim `gross_amount` sebagai string desimal seperti `"49000.00"`. Hitung `expected = hex(sha512(req.OrderID + req.StatusCode + req.GrossAmount + cfg.ServerKey))` **menggunakan string mentah `req.GrossAmount` persis dari webhook**, lalu bandingkan dengan `hmac.Equal([]byte(expected), []byte(strings.ToLower(req.SignatureKey)))`. Jika tidak cocok → kembalikan `401 INVALID_WEBHOOK_SIGNATURE`.
     - **Hardening Validasi & Logging Webhook:** Validasi `currency == "IDR"` (saat field hadir), terapkan whitelist ketat untuk `status_code` + `fraud_status`, **jangan pernah** mengekspos `MIDTRANS_SERVER_KEY` di response maupun log, dan minimalkan/redaksi PII sebelum logging (**jangan pernah** dump seluruh `raw_webhook_payload` ke stdout).
     - **Midtrans Dashboard "Test Notification":** Setelah signature SHA-512 terverifikasi valid, jika `strings.HasPrefix(req.OrderID, "payment_notif_test_")` dan tidak ada di DB → langsung kembalikan `200 OK` agar uji koneksi webhook di dashboard Midtrans lolos.
     - **Validasi Nominal:** Setelah signature lulus, parse `req.GrossAmount` (mis. `"49000.00"` → `49000`) dan verifikasi `int(parsed) == tx.AmountIDR` di DB (tolak jika berbeda!).
     - **Transaksi Atomik (`SELECT ... FOR UPDATE`) & Guard Out-of-Order:**
       - Jika di DB sudah `status = 'paid'`:
         - Webhook `settlement`/`capture` (retry), atau webhook telat `pending`/`expire`/`cancel`/`deny`/`failure` → **no-op idempoten, kembalikan `200 OK`** (JANGAN pernah menurunkan status `paid` balik ke `pending`/`expired` dan JANGAN perpanjang `subscription_expires_at` dua kali!).
         - Hanya `refund` / `partial_refund` / `chargeback` yang boleh mengubah `paid` → `refunded`.
       - Mapping status Midtrans dari non-`paid`:
         - `settlement` atau (`capture` & `fraud_status == 'accept'`) → `status = 'paid'`, `paid_at = NOW()`, lalu (dengan proteksi akun Lifetime Pro `subscription_expires_at IS NULL`):
           `UPDATE users SET subscription_tier = 'pro', subscription_expires_at = CASE WHEN subscription_tier = 'pro' AND subscription_expires_at IS NULL THEN NULL ELSE GREATEST(COALESCE(subscription_expires_at, NOW()), NOW()) + ($2::int * INTERVAL '1 day') END, updated_at = NOW() WHERE id = $1`
           + invalidasi cache Redis `curriculum:{userID}:*`!
         - `pending` → tetap `pending` (simpan `payment_type`, `midtrans_transaction_id`).
         - `expire` → `expired`; `cancel` → `cancelled`; `deny` / `failure` → `failed`; `refund` / `partial_refund` / `chargeback` → `refunded`.
  3. `GET /api/v1/payments/transactions` *(Auth)*: Daftar 20 transaksi terakhir milik `user_id` (tanpa mengekspos `raw_webhook_payload`).
  4. `GET /api/v1/payments/transactions/:order_id` *(Auth, wajib cek `tx.UserID == userID` → `404` jika milik orang lain!)*: Status terkini + info `subscription_tier` & `subscription_expires_at` terbaru untuk polling pasca-popup Snap. Wajib sertakan unit test cross-user IDOR eksplisit (User B meminta `order_id` milik User A harus mengembalikan `404`, bukan `403`).

#### 3E. Frontend Checkout & Status Pro
- `[x]` **3.5 Service & Snap Loader (`frontend/src/features/pricing/services/paymentService.ts`):**
  - Dynamic lazy-loader untuk `snap.js` yang memilih **konstanta URL hardcoded** secara ketat berdasarkan boolean `is_production` (`https://app.sandbox.midtrans.com/snap/snap.js` vs `https://app.midtrans.com/snap/snap.js`) — **jangan pernah** menyuntikkan URL mentah dari response API/query params ke `<script src>` — dengan atribut `data-client-key` dari response checkout / env (hanya dimuat saat user klik beli; **jika gagal muat karena jaringan/adblocker, wajib hapus `<script>` gagal & reset singleton promise agar tombol retry bisa memuat ulang**; `frontend/vercel.json` sudah memiliki `Cross-Origin-Opener-Policy: same-origin-allow-popups`).
- `[x]` **3.6 Integrasi UI [PricingPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/pricing/pages/PricingPage.tsx):**
  - **Hapus modal lama *"Segera Hadir"* (`isReserveModalOpen`)** dan perbarui copy FAQ ke-3 (line 126–128) bahwa pembayaran via QRIS, Virtual Account, & e-wallet sudah aktif langsung melalui Midtrans.
  - Guest klik tombol upgrade → arahkan ke `/login?redirect=/pricing` *(mekanisme pembacaan & penerusan `?redirect=` antar Login ↔ Register ↔ Google OAuth ↔ Onboarding dimiliki oleh **`AUTH-09`** di [todo_auth.md](file:///c:/Projects/merantalk/todo/todo_auth.md) agar tidak dikerjakan dobel)*.
  - **Tetap tampilkan tombol checkout saat `isPro === true`:** Bagi user yang sedang Pro (termasuk yang baru mengaktifkan **Tiket Coba Pro 24 Jam** dari Toko Gems!), tampilkan tombol **"Perpanjang / Langganan Pro ({activePlan.label})"** berdampingan dengan shortcut *"Buka Materi Pro"* sehingga mereka langsung bisa menambah durasi tanpa menunggu masa aktif habis!
  - User login klik **"Upgrade ke Pro"** / **"Perpanjang Pro"** → panggil `POST /payments/checkout` → buka `window.snap.pay(snap_token, { onSuccess, onPending, onError, onClose })`.
  - Saat `onSuccess`: tampilkan banner/modal status *"Memverifikasi pembayaran..."*, poll `GET /payments/transactions/:order_id` (maks 8x tiap 2 detik) sampai `status === 'paid'`, lalu invalidasi `getProfileQueryKey`, `CURRICULUM_QUERY_KEY`, `GRAMMAR_POINTS_QUERY_KEY`, `FLASHCARD_DECKS_QUERY_KEY` + update `authStore` sehingga seluruh fitur Pro (N2–N1, B2–C2, bebas lompat unit) langsung terbuka tanpa relogin!
  - Tambahkan kartu **Riwayat Transaksi & Masa Aktif Pro** bagi user yang sudah punya transaksi / status Pro.
  - Tambah mapping error ramah (`PAYMENT_UNAVAILABLE`, `PAYMENT_NOT_FOUND`, `INVALID_PLAN_CODE`) di [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts).

#### Definition of Done (Task 3)
- Unit test Go lulus untuk: checkout valid/invalid plan, `503 PAYMENT_UNAVAILABLE` saat key kosong, signature SHA-512 valid/invalid (dengan format desimal `"49000.00"`), `payment_notif_test_` lolos 200, gross_amount tamper rejected, webhook replay & out-of-order downgrade protection, perpanjangan stack Pro aktif, dan unit test cross-user IDOR (`GET /payments/transactions/:order_id` milik user lain wajib `404`, bukan `403`).
- `go vet ./...`, `go test -race -count=1 ./...`, `govulncheck ./...`, `npx eslint .`, `npm run build`, dan `npm audit --omit=dev` semua lulus 0 error/kerentanan.
- [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml), [erd.md](file:///c:/Projects/merantalk/.agents/docs/erd.md), [prd.md](file:///c:/Projects/merantalk/.agents/docs/prd.md) diperbarui 1-to-1.
- Uji end-to-end di **Midtrans Sandbox** sukses (QRIS/VA → webhook masuk → Pro aktif otomatis di UI).


---

### Task 4 — Penyeragaman & Humanisasi 102 Judul Node A1 Jerman Berbasis *Learning Goals* (`000042`)
> **Status:** `DONE & VERIFIED` | **Migrasi:** `000042_goal_based_de_a1_titles.{up,down}.sql`

- `[x]` **4.1 Seragamkan Layout Bubble Aktif vs. Chip Terkunci ([curriculumMapLayout.ts](file:///c:/Projects/merantalk/frontend/src/features/curriculum/components/map-view/curriculumMapLayout.ts), [CurriculumPathNode.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/components/map-view/CurriculumPathNode.tsx)):**
  - Pindahkan awalan `"Pelajaran X"` ke badge atas kartu aktif (`Pelajaran X • Aktif`) agar judul utama kartu aktif tidak lebih panjang secara artifisial dibanding chip node terkunci/selesai.
- `[x]` **4.2 Ganti Seluruh 102 `title` & `short_title` A1 Jerman ke Gaya *Goal-Oriented* Tanpa Jargon Grammar (`000042`):**
  - Hilangkan istilah gramatika/Jerman mentah untuk pemula nol (`sein & haben`, `Objek Akkusativ`, `nicht vs. kein`, `Aturan Posisi 2`, `gern & lieber`, `aufräumen & Co.`, `Perfekt`).
  - Samakan `short_title` dengan `title` (ringkas 4–7 kata hasil belajar nyata, misal: *"Memperkenalkan Diri, Asal & Barangmu"*), sehingga node aktif dan terkunci konsisten panjang serta maknanya.
- `[x]` **4.3 Sinkronisasi Headline [lessonIntroDeA1B1.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/constants/lessonIntroDeA1B1.ts), Migrasi Live Neon DB, Build, & Deploy.**
