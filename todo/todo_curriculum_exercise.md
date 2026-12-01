# Merantalk — Audit Mendalam & TODO Curriculum, Exercise (SRS & Readiness Exam) & StudyItem (`todo_curriculum_exercise.md`)

> **Aturan Kerja Singkat:**
> - File ini adalah hasil **Vertical Slice Audit (End-to-End)** untuk **Curriculum, Exercise (SRS & Readiness Exam), dan StudyItem Services** lintas DB/Migrations, Backend, Caching, Router, OpenAPI, & Frontend sesuai [audit-and-verification-discipline.md](file:///c:/Projects/merantalk/.agents/rules/audit-and-verification-discipline.md).
> - **Jangan mengubah kode aplikasi** tanpa izin eksplisit dari user.
> - Perbarui `[ ]` → `[x]` setelah perbaikan diverifikasi lewat compiler, unit test, dan runtime.

---

## Ringkasan Cakupan Audit (Evidence Ledger)

### File yang Diverifikasi Langsung (100% File Produksi Slice + Boundary)
- **Database, Infra & Docs:** [000001_schema_ddl.up.sql](file:///c:/Projects/merantalk/backend/migrations/000001_schema_ddl.up.sql), [000020_add_japanese_writing_exercises.up.sql](file:///c:/Projects/merantalk/backend/migrations/000020_add_japanese_writing_exercises.up.sql), [000020_add_japanese_writing_exercises.down.sql](file:///c:/Projects/merantalk/backend/migrations/000020_add_japanese_writing_exercises.down.sql), [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L678-L1296), [main.go](file:///c:/Projects/merantalk/backend/cmd/api/main.go), [router.go](file:///c:/Projects/merantalk/backend/internal/shared/router/router.go)
- **Backend:** 100% file produksi di `backend/internal/app/curriculum/*`, `backend/internal/app/exercise/*`, `backend/internal/app/studyitem/*`.
- **Frontend:** 100% file logika/halaman/komponen inti di `frontend/src/features/curriculum/*`, `frontend/src/features/exercise/*`, [levelAccess.ts](file:///c:/Projects/merantalk/frontend/src/shared/utils/levelAccess.ts), [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts), [App.tsx](file:///c:/Projects/merantalk/frontend/src/App.tsx).

### Yang Belum / Hanya Bisa Dibuktikan via Runtime
- Pengujian konkurensi nyata pada PostgreSQL (`FOR UPDATE`, `pg_advisory_xact_lock`) & Upstash Redis (Lua epoch invalidation & distributed rate-limiters) serta audit seed data aktual di Neon DB.

### Kontrol Keamanan & Integritas yang Sudah Kuat (Jangan Diubah/Dirusak)
- **Anti XP Farming & Double-Submit pada `CompleteLesson`:** `RecordLessonCompletionTx` mengunci `user_gamification FOR UPDATE` + `user_lesson_progress FOR UPDATE`, menghitung skor server-authoritative dari `user_exercise_attempts`, dan menerapkan `dailyReplayXPCap = 50` XP/hari WIB.
- **Idempotensi SRS & Readiness Exam:** `applyReviewTx` dan `RecordExamSubmissionTx` memakai `pg_advisory_xact_lock` untuk mencegah double-review & double-pass.
- **Anti Deadlock Kana ↔ Flashcard Sync:** `RecordKanaPractice` memakai `pg_advisory_xact_lock('kana_fc_sync:' || userID)` + pengurutan karakter.
- **Atomic Epoch-Versioned Redis Curriculum Cache:** `cache_repository.go` memakai hash-tag `{userID}` + Lua script anti stale-write.
- **Kana Catalog Singleflight Cache:** `studyitem/kana_cache.go` memakai `sync.RWMutex` + `singleflight.Group` + fallback aman.

---

## Temuan Audit & Daftar Perbaikan (Terurut Berdasarkan Prioritas)

### Prioritas Tinggi (P0 — Security, Tier-Gating Bypass, Spoiler Leakage & Core UX Breakage)

- `[x]` **CURR-01 (High — Security / Bypass Tier-Gating Pro pada `GET /exercises/lesson`, `POST /exercises/submit`, `POST /curriculum/lessons/:id/complete`, & Auto-Advance Level)**
  - **Lokasi:** [curriculum/repository.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/repository.go#L452-L504), [curriculum/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L362-L378), [L554-L561](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L554-L561), [L881-L891](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L881-L891), [exercise/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/usecase.go#L123-L152), [L690-L721](file:///c:/Projects/merantalk/backend/internal/app/exercise/usecase.go#L690-L721)
  - **Masalah:** `curriculumUnlockPredicateSQL` tidak memeriksa apakah `tl.level_id` adalah level Pro (`N2`/`N1`/`B2`/`C1`/`C2`), sehingga user Free dapat langsung mengerjakan dan menuntaskan 100% materi Pro via API. `maybeAdvanceEnrollmentLevel` & `resolveNextLevelTarget` juga memajukan user Free dari `N3 → N2` / `B1 → B2` tanpa cek `IsPro()`, dan `GetLessonDetail` fail-open bila `GetLevelByID` error.
  - **Perbaikan:** Tegakkan syarat Pro di `curriculumUnlockPredicateSQL` (`403 PRO_REQUIRED_FOR_LEVEL`), cegah auto-advance Free user ke level Pro (atau tegakkan `checkLevelAccess` di `GetCurriculum` tanpa `hasExplicitLevel`), dan buat `GetLessonDetail` fail-closed saat `GetLevelByID` error.

- `[x]` **CURR-02 (High — Content Integrity / Kebocoran Spoiler Jawaban pada `GET /exercises/lesson/:lesson_id` & Checkpoint `GetLessonDetail`)**
  - **Lokasi:** [exercise/repository.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/repository.go#L376-L388), [exercise/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/usecase.go#L147-L151), [exercise/domain.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/domain.go#L33-L66), [curriculum/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L586-L592)
  - **Masalah:** `GetExercisesByLessonID` tidak memilih `correct_answer`, sehingga `SanitizeExercises` menerima `ex.CorrectAnswer == ""` dan gagal menghapus spoiler `fill_blank` pada `content.translation` dan `content.sentence_template` (termasuk soal checkpoint).
  - **Perbaikan:** Baca via `GetRawExercisesByLessonID` lalu jalankan `SanitizeExercises` sebelum dikembalikan ke klien.

- `[x]` **EXAM-01 (High — Functional / Kontradiksi Akses Readiness Exam Test-Out: UI Aktif, Backend Menolak `403`)**
  - **Lokasi:** [exercise/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/usecase.go#L515-L535), [CurriculumPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/CurriculumPage.tsx#L396-L423), [curriculumMapTransformer.ts](file:///c:/Projects/merantalk/frontend/src/features/curriculum/utils/curriculumMapTransformer.ts#L112-L130), [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml#L1192)
  - **Masalah:** UI menampilkan tombol aktif *"Tantang Ujian Kesiapan {level}"* untuk semua level yang diizinkan tier, namun `verifyLevelExamAccess` menolak `403` jika `lvl.OrderIndex > enrollment.CurrentLevel.OrderIndex` (bahkan untuk user Pro), dan baris 521 fail-open bila `u.userRepo == nil`.
  - **Perbaikan:** Selaraskan `verifyLevelExamAccess` dengan aturan tier SSOT, buat cek `u.userRepo == nil` fail-closed, dan perbarui `openapi.yaml`.

---

### Prioritas Menengah (P1 — 4-Way Parity, Guest 401 Safety, Caching & UX)

- `[x]` **EXAM-02 (Medium — 4-Way Schema Parity Bug / `ExamResultSummary` Selalu Menampilkan Pilar Tidak Diuji Sebagai `0%`)** — [exercise/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/usecase.go#L680-L686), [ExamResultSummary.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/components/ExamResultSummary.tsx#L35-L41)
  - **Perbaikan:** Baca `attempt.assessed_pillars ?? attempt.analysis_report?.assessed_pillars` di `ExamResultSummary.tsx` dan/atau tambahkan field top-level `AssessedPillars` di backend.

- `[x]` **CURR-03 (Medium — Guest `401` / Free `403` Request Bocor di `GrammarDetailPage`)** — [GrammarDetailPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/GrammarDetailPage.tsx#L183-L195)
  - **Perbaikan:** Ubah query kurikulum di `GrammarDetailPage.tsx` menjadi `enabled: grammarPoints.length > 0 && detailAccess.allowed`.

- `[x]` **CURR-04 (Medium — Redis Curriculum Cache Staleness pada `SubmitAnswer` & Kedaluwarsa Pro Alami)** — [exercise/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/exercise/usecase.go#L225-L260), [curriculum/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L455-L497)
  - **Perbaikan:** Panggil `u.invalidateCurriculumSafely(ctx, userID)` di `SubmitAnswer` saat `isCorrect && !req.SkipSRSSchedule`, dan batasi TTL cache kurikulum agar tidak melebihi `time.Until(*usr.SubscriptionExpiresAt)` bagi user Pro berbatas waktu.

- `[x]` **CURR-05 (Medium — UX / URL Langsung ke Lesson Terkunci Tier Pro/Login Menampilkan Error Generik)** — [useLearnWorkspace.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/hooks/useLearnWorkspace.ts#L638-L644), [LearnWorkspacePage.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/pages/LearnWorkspacePage.tsx#L226-L258)
  - **Perbaikan:** Bedakan `PRO_REQUIRED_FOR_LEVEL` (CTA Upgrade Pro `/pricing`) dan `LOGIN_REQUIRED_FOR_LEVEL` (CTA Login/Daftar dengan `?redirect=`).

- `[x]` **CURR-06 (Medium — Reliability & UX / 1 Bucket Rate-Limiter Dipakai Bersama 3 Endpoint Mutasi Kurikulum)** — [main.go](file:///c:/Projects/merantalk/backend/cmd/api/main.go#L144-L151), [curriculum/handler.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/handler.go#L326-L332)
  - **Perbaikan:** Pisahkan menjadi 3 bucket independen (`curriculum:complete`, `curriculum:grammar_check`, `curriculum:kana_practice`).

---

### Prioritas Rendah (P2 — Hardening, Parity & UX Polish)

- `[x]` **CURR-07 (Low — Inkonsistensi Tier-Gate Client-Only pada `/grammar` & `/grammar/:id`)** — [GrammarPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/GrammarPage.tsx#L67-L70), [curriculum/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L904-L978)
  - **Perbaikan:** Selaraskan SSOT Backend ↔ Frontend ↔ OpenAPI (terapkan `checkLevelAccess` di backend + filter `level_code`, atau buka referensi penuh tanpa `TierUpgradeBanner`). *(Diverifikasi: `checkLevelAccess` kini ditegakkan pada `GetGrammarPoints` & `GetGrammarPointsByLevelFilter`, + unit test `TestGetGrammarPoints_ActiveLanguagePolicyAnd404` lulus).*

- `[x]` **CURR-08 (Low — UX / Akurasi Replay Menampilkan Skor Historis Tertinggi di `QuestCompletePage`)** — [useLessonCompletePage.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/hooks/useLessonCompletePage.ts#L95-L100)
  - **Perbaikan:** Prioritaskan `completionResult?.session_score ?? state?.accuracyPercent` sebelum `completionResult?.progress?.score`.

- `[x]` **CURR-09 (Low — Dead Code / Ketidaksinkronan Batas Batch `SubmitKanaPractice`)** — [curriculum/usecase.go](file:///c:/Projects/merantalk/backend/internal/app/curriculum/usecase.go#L1061)
  - **Perbaikan:** Samakan `maxKanaPracticeBatch = 50` dengan validasi Gin & OpenAPI (`max=50`).

- `[x]` **EXAM-03 (Low — UX / Kode Error Exam & SRS Belum Dipetakan di `FRIENDLY_API_ERROR_BY_CODE`)** — [api.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/api.ts#L38-L71)
  - **Perbaikan:** Tambah pemetaan Bahasa Indonesia untuk `INVALID_EXAM_EXERCISE`, `EXAM_QUESTIONS_NOT_FOUND`, `EXAM_RESULT_NOT_FOUND`, dan `INVALID_QUALITY_RATING`.
