# Merantalk — Audit Mendalam & TODO User, Onboarding, & Language Services (`todo_user_onboarding_language.md`)

> **Aturan Kerja Singkat:**
> - File ini adalah hasil **Vertical Slice Audit (End-to-End)** untuk **User, Onboarding, dan Language Services** lintas DB, Backend, Router, Cache, Frontend, & OpenAPI sesuai [audit-and-verification-discipline.md](file:///c:/Projects/merantalk/.agents/rules/audit-and-verification-discipline.md).
> - **Jangan mengubah kode aplikasi** tanpa izin eksplisit dari user.
> - Perbarui `[ ]` → `[x]` setelah perbaikan diverifikasi lewat compiler, unit test, dan runtime.

---

## Ringkasan Cakupan Audit (Evidence Ledger)

### File yang Diverifikasi Langsung (100% File Produksi User, Onboarding, & Language Slice + Boundary Callers)
- **Database, Infra & Docs:** [000001_schema_ddl.up.sql](file:///c:/Projects/merantalk/backend/migrations/000001_schema_ddl.up.sql), [000003_seed_gamification_catalog.up.sql](file:///c:/Projects/merantalk/backend/migrations/000003_seed_gamification_catalog.up.sql), [000022_revamp_gamification_shop_10_items.up.sql](file:///c:/Projects/merantalk/backend/migrations/000022_revamp_gamification_shop_10_items.up.sql), [000023_add_case_insensitive_email_username_indexes.up.sql](file:///c:/Projects/merantalk/backend/migrations/000023_add_case_insensitive_email_username_indexes.up.sql), [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L338-L674)
- **Backend:** 100% file produksi di `backend/internal/app/user/*`, `backend/internal/app/onboarding/*`, `backend/internal/app/language/*`, plus `router.go`, `main.go`.
- **Frontend:** 100% file produksi di `frontend/src/features/user/*`, `frontend/src/features/onboarding/*`, plus `SettingsModal.tsx`, `TrackSwitcherModal.tsx`, `AppTopBar.tsx`, `AppLeftSidebar.tsx`, `languageService.ts`, `useCurriculumPage.ts`, `useQuests.ts`, `shared/types/user.ts`, `api.ts`.

### Yang Belum / Hanya Bisa Dibuktikan via Runtime
- Eksekusi migrasi `000022` & `000023` (`up → down → up`) pada Neon PostgreSQL produksi serta pengujian konkurensi nyata pada advisory lock & rate limiter di Upstash Redis.
- Verifikasi runtime bahwa seluruh bahasa aktif (`ja`, `en-us`) memiliki `proficiency_levels` dan soal placement test terisi di DB produksi.

### Kontrol Keamanan & Integritas yang Sudah Kuat (Jangan Diubah/Dirusak)
- **Zero IDOR:** Semua mutasi dan bacaan privat mengambil `userID` eksklusif dari `c.GetString("userID")` setelah `authMiddleware`.
- **Urutan Middleware Rate-Limiter Tepat:** Semua limiter terpasang setelah `authMiddleware` (memakai bucket per `user:<userID>`).
- **Proteksi Race Condition:** `user.ClaimDailyReward` (`FOR UPDATE`), `user.EnsureDailyLogin` (`pg_advisory_xact_lock`), `language.CreateEnrollment` & `SetActiveLanguage` (`pg_advisory_xact_lock` + `uq_user_active_language`).
- **Sanitasi Input & XSS Guard:** `ValidateAndNormalizeUpdateProfile` memblokir skema non-`https` dan membatasi panjang rune; `GetPlacementQuestions` menyaring kunci jawaban via `SanitizeExercises`.
- **Guest `401` Safety:** Semua query privat dikunci `enabled: isAuthenticated` / `Boolean(user)`.

---

## Temuan Audit & Daftar Perbaikan (Terurut Berdasarkan Prioritas)

### Prioritas Tinggi (P0 — Concurrency, Data Integrity & Blocking Flow)

- `[x]` **UOL-01 (High — Concurrency Race & Onboarding Deadlock pada `user_language_enrollments`)** — [onboarding/repository.go](file:///c:/Projects/merantalk/backend/internal/app/onboarding/repository.go#L84-L116), [language/repository.go](file:///c:/Projects/merantalk/backend/internal/app/language/repository.go#L310-L341)
  - **Masalah:** `CompleteOnboardingTx` tidak mengambil `pg_advisory_xact_lock(hashtextextended('lang_enroll:' || $1, 0))` seperti `language/repository.go`, dan `INSERT INTO user_language_enrollments` tidak idempoten sehingga jika user sudah sempat enroll ke bahasa X sebelum onboarding, onboarding gagal permanen dengan `409 ALREADY_ENROLLED`.
  - **Perbaikan:** Tambahkan `pg_advisory_xact_lock` yang sama di `CompleteOnboardingTx` dan ubah `INSERT INTO user_language_enrollments` menjadi upsert idempoten `ON CONFLICT (user_id, language_id) DO UPDATE SET ...`.

- `[x]` **UOL-02 (High — Data Integrity & 4-Way Schema Parity / `CompleteOnboardingTx` Mengembalikan `subscription_tier: ""` dan Menghilangkan Field Profil & Booster)** — [onboarding/repository.go](file:///c:/Projects/merantalk/backend/internal/app/onboarding/repository.go#L57-L73), [L216-L232](file:///c:/Projects/merantalk/backend/internal/app/onboarding/repository.go#L216-L232), [onboarding/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/onboarding/usecase.go#L342-L358)
  - **Masalah:** `lockQuery` di `CompleteOnboardingTx` tidak memilih `COALESCE(u.subscription_tier, 'free')`, `u.subscription_expires_at`, `up.active_frame_id`, `up.active_title_id`, dan `ug.xp_booster_expires_at`, sehingga respons onboarding mengembalikan `subscription_tier: ""`.
  - **Perbaikan:** Tambahkan kelima kolom ke `lockQuery` & `.Scan(...)` lalu isi ke `OnboardingResultResponse` (dan selaraskan jalur fallback non-tx di `onboarding/usecase.go`).

---

### Prioritas Menengah (P1 — Functional, Caching, Type Parity & UX)

- `[x]` **UOL-03 (Medium — Cache Staleness / Invalidation Redis Weekly Leaderboard Hilang pada User, Onboarding, & Language)** — [user/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/user/usecase.go#L50-L58), [onboarding/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/onboarding/usecase.go#L248-L266), [language/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/language/usecase.go#L173-L186), [main.go](file:///c:/Projects/merantalk/backend/cmd/api/main.go#L90-L98)
  - **Perbaikan:** Suntikkan `LeaderboardCacheInvalidator` ke `user`, `onboarding`, dan `language` usecase dan panggil setelah `UpdateProfile`, `ClaimDailyReward`, `CompleteOnboarding`, dan `EnrollLanguage`.

- `[x]` **UOL-04 (Medium — Error Masking & Missing Inactive Language Guard di Onboarding Backend)** — [onboarding/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/onboarding/usecase.go#L82-L116), [L188-L190](file:///c:/Projects/merantalk/backend/internal/app/onboarding/usecase.go#L188-L190)
  - **Perbaikan:** Pisahkan error DB (`lvlErr != nil` → 500) dari `len(levels) == 0` (`404 LEVEL_NOT_FOUND`), dan tambahkan `if !lang.IsActive { return nil, language.ErrLanguageNotActive }` di `GetPlacementQuestions`.

- `[x]` **UOL-05 (Medium — Redundant Double API Call, Stale Enrollment `409`, & Missing Query Invalidation saat Ganti/Daftar Bahasa)** — [useCurriculumPage.ts](file:///c:/Projects/merantalk/frontend/src/features/curriculum/hooks/useCurriculumPage.ts#L374-L391), [useQuests.ts](file:///c:/Projects/merantalk/frontend/src/features/gamification/hooks/useQuests.ts#L970-L990)
  - **Perbaikan:** Jangan panggil `switchActiveLanguage` setelah `enrollLanguage` sukses (hanya sebagai fallback saat `ALREADY_ENROLLED`); tambahkan invalidasi `FLASHCARD_DUE_QUERY_KEY`, `FLASHCARD_DECKS_QUERY_KEY`, `GAMIFICATION_BADGES_QUERY_KEY`, dan `LEADERBOARD_QUERY_KEY`.

- `[x]` **UOL-06 (Medium — Stale `current_level` & Missing Query Invalidation setelah Onboarding & Klaim Hadiah Harian)** — [onboardingService.ts](file:///c:/Projects/merantalk/frontend/src/features/onboarding/services/onboardingService.ts#L43-L58), [useOnboardingWizard.ts](file:///c:/Projects/merantalk/frontend/src/features/onboarding/hooks/useOnboardingWizard.ts#L95-L112), [useDailyRewards.ts](file:///c:/Projects/merantalk/frontend/src/features/user/hooks/useDailyRewards.ts#L40-L51)
  - **Perbaikan:** Petakan `current_level` & `gems` di `onboardingService.ts`, perbarui `current_level` di `authStore`, dan invalidasi `LEADERBOARD_QUERY_KEY`, `getActivityLogsQueryKey`, `GAMIFICATION_BADGES_QUERY_KEY`, serta `GAMIFICATION_STATUS_QUERY_KEY`.

- `[x]` **UOL-07 (Medium — 4-Way Type Drift pada `onboarding.ts` vs Backend Go & OpenAPI)** — [onboarding.ts](file:///c:/Projects/merantalk/frontend/src/features/onboarding/types/onboarding.ts#L11-L80)
  - **Perbaikan:** Selaraskan `OnboardingLanguage`, `PlacementQuestionsResponse`, dan `OnboardingV3ResultResponse` 1-to-1 dengan `language/domain.go` & `onboarding/domain.go`.

---

### Prioritas Rendah (P2 — Localization, UX Polish & OpenAPI Hygiene)

- `[x]` **UOL-08 (Low — Error Localization / Pesan Error Bahasa Inggris Mentah dari Language & User Service)** — [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts#L38-L71)
  - **Perbaikan:** Tambah pemetaan Bahasa Indonesia untuk `LANGUAGE_NOT_FOUND`, `LANGUAGE_NOT_ACTIVE`, `LEVEL_NOT_FOUND`, `ALREADY_ENROLLED`, `ENROLLMENT_NOT_FOUND`, `LEVEL_ALREADY_CHANGED`, dan `USER_NOT_FOUND`.

- `[x]` **UOL-09 (Low — UX / Fallback `"Mulai dari Nol Saja"` di Step 3 Mengirim `placement_test` + Kontrol `SettingsModal` Belum `disabled` Saat Submit)** — [Step3PlacementTest.tsx](file:///c:/Projects/merantalk/frontend/src/features/onboarding/components/Step3PlacementTest.tsx#L284-L293), [SettingsModal.tsx](file:///c:/Projects/merantalk/frontend/src/shared/components/layout/left-sidebar/SettingsModal.tsx#L233-L306)
  - **Perbaikan:** Tambah `overridePlacementType?: InitialPlacementType` untuk fallback `'zero_beginner'`, dan tambah `disabled={isSubmitting}` pada kontrol target harian & avatar di `SettingsModal.tsx`.

- `[x]` **UOL-10 (Low — OpenAPI Contract Completeness untuk `/users/me*`, `/onboarding/*`, `/languages/*`)** — [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L338-L674)
  - **Perbaikan:** Sinkronkan deskripsi `active_frame_id`/`active_title_id`, `400 LANGUAGE_NOT_ACTIVE`, dan skema respons konkret.
