# Merantalk — Audit Mendalam & TODO Flashcard, Gamification & Leaderboard (`todo_engagement.md`)

> **Aturan Kerja Singkat:**
> - File ini adalah hasil **Vertical Slice Audit (End-to-End)** untuk **Flashcard, Gamification (post-Task 2), dan Leaderboard** lintas DB, Backend, Cache, Router, Frontend, & OpenAPI sesuai [audit-and-verification-discipline.md](file:///c:/Projects/merantalk/.agents/rules/audit-and-verification-discipline.md).
> - **Jangan mengubah kode aplikasi** tanpa izin eksplisit dari user.
> - Perbarui `[ ]` → `[x]` setelah perbaikan diverifikasi lewat compiler, unit test, dan runtime.

---

## Ringkasan Cakupan Audit (Evidence Ledger)

### File yang Diverifikasi Langsung (100% File Produksi + Boundary & Konsumen Sekunder)
- **Database, Migrations & OpenAPI:** [000001_schema_ddl.up.sql](file:///c:/Projects/merantalk/backend/migrations/000001_schema_ddl.up.sql), [000022_revamp_gamification_shop_10_items.up.sql](file:///c:/Projects/merantalk/backend/migrations/000022_revamp_gamification_shop_10_items.up.sql), [000022_revamp_gamification_shop_10_items.down.sql](file:///c:/Projects/merantalk/backend/migrations/000022_revamp_gamification_shop_10_items.down.sql), [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L1300-L1843), [backend/vercel.json](file:///c:/Projects/merantalk/backend/vercel.json)
- **Backend Flashcard, Gamification, Leaderboard & Wiring:**
  - Flashcard: `domain.go`, `handler.go`, `repository.go`, `usecase.go`
  - Gamification: `domain.go`, `handler.go`, `helper.go`, `repository.go`, `usecase.go`
  - Leaderboard: `domain.go`, `handler.go`, `helper.go`, `repository.go`, `usecase.go`
  - Boundaries: [router.go](file:///c:/Projects/merantalk/backend/internal/shared/router/router.go), [main.go](file:///c:/Projects/merantalk/backend/cmd/api/main.go)
- **Frontend Flashcard, Gamification, Leaderboard & Konsumen Sekunder:**
  - `frontend/src/features/flashcard/*` (100% production files)
  - `frontend/src/features/gamification/*` (100% production files, post-Task 2)
  - `frontend/src/features/leaderboard/*` (100% production files, post-Task 2)
  - Boundaries: [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts), [App.tsx](file:///c:/Projects/merantalk/frontend/src/App.tsx), [AppTopBar.tsx](file:///c:/Projects/merantalk/frontend/src/shared/components/layout/top-bar/AppTopBar.tsx), sidebar hooks

### Yang Belum / Hanya Bisa Dibuktikan via Runtime
- Round-trip migrasi `000022` (`up -> down -> up`) di Neon PostgreSQL dan verifikasi `EXPLAIN ANALYZE` pada query leaderboard skala besar.
- Konkurensi nyata pada Upstash Redis (`singleflight` + TTL 30s leaderboard).

### Kontrol Keamanan & Integritas yang Sudah Kuat (Jangan Diubah/Dirusak)
- **Anti Double-Claim & Race Condition (DB-Level Locking):** Seluruh endpoint klaim (`ClaimDailyChest`, `ClaimDailyQuest`, `ClaimMonthlyBadge`, `ClaimPreviousWeekRewardTx`) mengunci `user_gamification ... FOR UPDATE` dan memakai `INSERT ... ON CONFLICT (...) DO NOTHING` dengan `UNIQUE` constraint.
- **Transaksi Toko Atomik (Task 2):** `BuyShopItem` mengunci `shop_items FOR SHARE` + `user_gamification FOR UPDATE` (+ `users FOR UPDATE` untuk `pro-trial-pass`, + `user_inventories FOR UPDATE` untuk kosmetik).
- **Validasi Input & Whitelist Ketat:** `GET /gamification/shop` memvalidasi whitelist kategori, panjang & struktur JSON cursor (`DisallowUnknownFields`, max 256 byte); `EquipCosmetic` memvalidasi slot & prefix + kepemilikan; `ActivateShopItem` memvalidasi whitelist `XPBoosterDurations`.
- **Privasi UUID Leaderboard:** `GetWeeklyLeaderboard` mengosongkan `UserID` untuk semua peserta selain current user.
- **Sinkronisasi Kana↔Flashcard Bebas Deadlock:** `ReviewCardTx` dan `UpsertCardProgress` mengunci `pg_advisory_xact_lock` + `FOR UPDATE`.

---

## Temuan Audit & Daftar Perbaikan (Terurut Berdasarkan Prioritas)

### Prioritas Tinggi (P0 — Security, Abuse & Crash Integrity)

- `[x]` **FC-01 (High — Abuse & Overflow / Unlimited XP Farming + SM-2 `interval_days` & `time.Duration` Overflow pada `POST /flashcards/cards/:id/review`)** — [flashcard/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/flashcard/usecase.go#L161-L198), [flashcard/repository.go](file:///c:/Projects/merantalk/backend/internal/app/flashcard/repository.go#L657-L746), [flashcard/domain.go](file:///c:/Projects/merantalk/backend/internal/app/flashcard/domain.go#L130-L207), [reviewScheduler.ts](file:///c:/Projects/merantalk/frontend/src/features/flashcard/utils/reviewScheduler.ts#L28-L55)
  - **Masalah:**
    1. `ReviewCard` / `ReviewCardTx` selalu memberikan `+5 XP` / `+2 XP` pada **setiap request** tanpa mengecek apakah kartu baru (`!hasPrev`) atau sudah jatuh tempo (`next_review_at <= NOW()`). Dengan rate-limit `60 req/menit`, pengguna bisa memanen hingga **600 XP/menit** dari 1 kartu yang sama.
    2. Di `CalculateSM2`, `interval` tumbuh eksponensial tanpa batas atas. Setelah ~16 kali `quality=5` pada kartu yang sama, `time.Duration(interval) * 24 * time.Hour` overflow `int64` (~292 tahun) sehingga `next_review_at` melompat ke masa lalu, dan ~18 iterasi melewati `INT4` PostgreSQL (HTTP 500).
  - **Perbaikan:** Batasi `interval` di `CalculateSM2` & `reviewScheduler.ts` (`maxSM2IntervalDays = 3650`, `maxSM2EaseFactor = 3.5`). Di `ReviewCardTx`, hanya berikan `xpAwarded > 0` jika kartu baru, jatuh tempo (`!p.NextReviewAt.After(now)`), atau melewati cooldown singkat untuk `quality < 3` (selebihnya tetap simpan jadwal dengan `xp_awarded: 0`).

---

### Prioritas Menengah (P1 — Access Control Parity, State Sync, Fairness & Cache)

- `[x]` **FC-02 (Medium — Access Control & Pagination Mismatch / Tier-Gating Flashcard Hanya di Client, Deep-Link `?deck=` & Backend API Bisa Ditembus + Counter `ALL` Tidak Sinkron)** — [FlashcardPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/flashcard/pages/FlashcardPage.tsx#L214-L217), [L304-L333](file:///c:/Projects/merantalk/frontend/src/features/flashcard/pages/FlashcardPage.tsx#L304-L333), [L514-L573](file:///c:/Projects/merantalk/frontend/src/features/flashcard/pages/FlashcardPage.tsx#L514-L573), [flashcard/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/flashcard/usecase.go#L95-L147), [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L1371-L1382)
  - **Masalah:** Deep-link `/flashcards?deck=<slug-pro>` melewati `checkLevelAccess`, backend `GetDeck`/`ReviewCard` tidak memeriksa tier, dan saat `levelFilter === 'ALL'`, filter client-side membuat `loadedDecks.length` tidak cocok dengan `totalFilteredCount` server.
  - **Perbaikan:** Selaraskan kebijakan SSOT Backend ↔ Frontend ↔ OpenAPI (terapkan validasi tier di `flashcard/usecase.go` + cek `checkLevelAccess` di deep-link `?deck=` + sinkronkan counter `ALL`).

- `[x]` **GAM-01 (Medium — State Sync Bug / Tag `omitempty` pada `ActiveFrameID`, `ActiveTitleID`, `XPBoosterExpiresAt` Membuat Kosmetik yang Dilepas & Booster Tetap Stale di `authStore`)** — [gamification/domain.go](file:///c:/Projects/merantalk/backend/internal/app/gamification/domain.go#L150-L153), [useQuests.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/hooks/useQuests.ts#L386-L404), [L1154-L1178](file:///c:/Projects/merantalk/frontend/src/features/gamification/hooks/useQuests.ts#L1154-L1178)
  - **Masalah:** Saat kosmetik dilepas (`NULL`), `,omitempty` menghilangkan field dari JSON sehingga `useQuests.ts` melewati update `authStore`; `xp_booster_expires_at` juga belum disinkronkan ke `authStore` saat aktivasi booster.
  - **Perbaikan:** Hapus `,omitempty` dari `XPBoosterExpiresAt`, `ActiveFrameID`, dan `ActiveTitleID` di `GamificationStatus`; sinkronkan ketiganya (termasuk `null`) di `useQuests.ts`.

- `[x]` **LB-01 (Medium — Fairness / Logic Bug / `previousWeekStandingQuery` Memakai Total XP *Saat Ini*, Bukan Total XP Akhir Minggu Lalu)** — [leaderboard/repository.go](file:///c:/Projects/merantalk/backend/internal/app/leaderboard/repository.go#L177-L236)
  - **Masalah:** Jika user finis #1 Liga Perunggu lalu mengerjakan pelajaran pada Senin pagi (naik ke Liga Perak) sebelum klaim hadiah podium, `previousWeekStandingQuery` mengevaluasinya di Liga Perak sehingga hadiah #1 Perunggu miliknya hilang.
  - **Perbaikan:** Hitung `prev_total_xp = GREATEST(0, ug.xp - COALESCE(current_week.xp, 0))` untuk `div_bounds` dan filter `peers` di `previousWeekStandingQuery`.

- `[x]` **GAM-02 (Medium — Cache Invalidation / Cache Redis Leaderboard 30 Detik Tidak Diinvalidasi Saat Klaim Peti, Misi Harian, atau Lencana Bulanan)** — [gamification/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/gamification/usecase.go#L227-L316)
  - **Perbaikan:** Panggil `u.leaderboardCache.InvalidateWeeklyLeaderboard(ctx)` setelah commit sukses pada `ClaimDailyChest`, `ClaimDailyQuest`, dan `ClaimMonthlyBadge`.

- `[x]` **GAM-03 (Medium — Frontend Error UX / Kode Error Gamification, Shop, Leaderboard & Flashcard Belum Terdaftar Lengkap di `FRIENDLY_API_ERROR_BY_CODE`)** — [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts#L38-L71)
  - **Perbaikan:** Tambahkan pemetaan Bahasa Indonesia untuk `ITEM_UNAVAILABLE`, `ITEM_NOT_OWNED`, `ITEM_NOT_ACTIVATABLE`, `INVALID_COSMETIC_SLOT`, `CHEST_NOT_UNLOCKED`, `DAILY_QUEST_NOT_COMPLETED`, `MONTHLY_BADGE_NOT_UNLOCKED`, `NO_PENDING_WEEKLY_REWARD`, `WEEKLY_REWARD_ALREADY_CLAIMED`, `FLASHCARD_DECK_NOT_FOUND`, `FLASHCARD_CARD_NOT_FOUND`, dan `INVALID_QUALITY_RATING`.

---

### Prioritas Rendah (P2 — Multi-Language Hygiene, Modal Guard, Rate-Limit & DB Cleanup)

- `[x]` **FC-03 (Low — Multi-Language Parity / `queryDeckLevelCounts` Selalu Mengisi Key `N5..N1` Bahkan untuk Track `en-us`)** — [flashcard/repository.go](file:///c:/Projects/merantalk/backend/internal/app/flashcard/repository.go#L175-L183)
  - **Perbaikan:** Inisialisasi key level sesuai `filter.LanguageCode` (`A1..C2` untuk `en*`, `N5..N1` untuk `ja`).

- `[x]` **GAM-04 (Low — UI Guard & OpenAPI Parity / `MonthlyBadgeModal` Bisa Ditutup Saat Klaim Berjalan + OpenAPI Missing `404` & Field Status Baru)** — [MonthlyBadgeModal.tsx](file:///c:/Projects/merantalk/frontend/src/features/gamification/components/MonthlyBadgeModal.tsx#L39-L51), [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L1473)
  - **Perbaikan:** Tambah guard `if (isClaiming) return` & kunci `onClose` saat klaim di `MonthlyBadgeModal.tsx`; lengkapi `404 SHOP_ITEM_NOT_FOUND` & field status baru di `openapi.yaml`.

- `[x]` **LB-02 (Low — Rate-Limit Isolation / `POST /leaderboard/weekly/claim` Berbagi Bucket `60/menit` dengan `GET /leaderboard/weekly`)** — [leaderboard/handler.go](file:///c:/Projects/merantalk/backend/internal/app/leaderboard/handler.go#L80-L88)
  - **Perbaikan:** Pisahkan bucket mutasi `leaderboard:claim` (`10 req/menit/user`).

- `[x]` **FC-04 (Low — DB Hygiene / Indeks Duplikat pada `user_flashcard_progress`)** — [000001_schema_ddl.up.sql](file:///c:/Projects/merantalk/backend/migrations/000001_schema_ddl.up.sql#L1255-L1262)
  - **Perbaikan:** Hapus salah satu indeks duplikat (`idx_user_flashcard_progress_due`) pada migrasi pembersihan berikutnya. *(Ditambahkan di migrasi `000024_add_payment_transactions_and_cleanup_indexes.{up,down}.sql`; menunggu eksekusi `migrate up` di Neon DB).*
