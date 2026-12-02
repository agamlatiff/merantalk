# Merantalk — Tracker Solusi Permanen Audio Penutur Asli (`todo_audio.md`)

> **Aturan Kerja Singkat:**
> - File ini melacak backlog **Audio Penutur Asli Lintas Perangkat** untuk menggantikan ketergantungan penuh pada Web Speech API (`window.speechSynthesis`) dengan aset audio Neural TTS ber-hash SHA-256 pada CDN Object Storage.
> - **Jangan mengubah kode aplikasi** tanpa izin eksplisit dari user.
> - Gunakan penomoran migrasi sekuensial berikutnya (saat ini terakhir adalah `000024` di [todo_urgent.md](file:///c:/Projects/merantalk/todo/todo_urgent.md), sehingga migrasi audio dimulai di `000025`).
> - Seluruh aset suara & pesan error end-user memakai Bahasa Indonesia natural tanpa menyebut nama vendor TTS/storage pihak ketiga pada UI publik.

---

## Ringkasan Masalah Saat Ini

1. Seluruh permukaan pelafalan ([ExercisePromptRenderer.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/components/ExercisePromptRenderer.tsx), [LessonIntroView.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/components/LessonIntroView.tsx), [LessonStudyCardsDrawer.tsx](file:///c:/Projects/merantalk/frontend/src/features/exercise/components/LessonStudyCardsDrawer.tsx), [FlashcardFlipCard.tsx](file:///c:/Projects/merantalk/frontend/src/features/flashcard/components/FlashcardFlipCard.tsx), [GrammarDetailPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/GrammarDetailPage.tsx), [KanaPage.tsx](file:///c:/Projects/merantalk/frontend/src/features/curriculum/pages/KanaPage.tsx), [Step3PlacementTest.tsx](file:///c:/Projects/merantalk/frontend/src/features/onboarding/components/Step3PlacementTest.tsx), dan komponen Landing) membaca teks lewat `window.speechSynthesis`.
2. Belum ada file `.mp3` / `audio_url` di database migrasi, sehingga di perangkat tanpa paket suara lokal `ja-JP` (Windows non-JP, Linux, Brave Browser, beberapa browser Android/iOS), pemutaran menjadi hening.
3. Implementasi awal [audioService.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/audioService.ts) belum menangani quirk Chromium (`cancel()` + `speak()` bersamaan, `voiceschanged` asinkron, `paused` state, GC pada `SpeechSynthesisUtterance`, serta kegagalan hening tanpa voice).

---

## Checklist Implementasi

### Prioritas Mendesak (P0 — Client Fallback Hardening)

- `[x]` **AUD-01 (P0 — Hardening Web Speech Fallback Client & Deteksi Silent Failure)** *(Dikerjakan via `speechUtils.ts`, `audioService.ts`, `useExerciseMedia.ts`, dan `unit-tests.test.mjs`)*
  - **Cakupan:**
    1. Ekstrak helper murni [speechUtils.ts](file:///c:/Projects/merantalk/frontend/src/shared/utils/speechUtils.ts) (`sanitizeTextForSpeech`, `selectBestSpeechVoice`) yang dapat diuji unit test.
    2. Di [audioService.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/audioService.ts):
       - Warm-up `getVoices()` + listener `voiceschanged`.
       - Simpan `activeUtterance` di instance agar tidak terkena *garbage collection* di Chromium.
       - Tangani race `cancel()` → `speak()` (~50ms jeda saat `speaking`/`pending`), panggil `resume()` bila `paused`, dan set `utterance.volume = this.masterVolume`.
       - Tambah deteksi *silent failure* saat `voices.length === 0` atau voice bahasa target tidak tersedia (watchdog `onstart` / fast-end `< 80ms`) dengan alasan `'missing_voice'`.
    3. Di [useExerciseMedia.ts](file:///c:/Projects/merantalk/frontend/src/features/exercise/hooks/useExerciseMedia.ts):
       - Pastikan pemutaran `<audio>` CDN menyetel `audio.preservesPitch = true` untuk mode lambat `0.6x Pelan`.
       - Tampilkan pesan panduan jelas berbahasa Indonesia saat `reason === 'missing_voice'`.

---

### Prioritas Utama (P0 — Arsitektur Permanen Neural TTS & Object Storage CDN)

- `[x]` **AUD-02 (P0 — Skema Database `000025_add_tts_audio_assets_and_audio_urls.{up,down}.sql`)** *(File migrasi & `erd.md` selesai; menunggu eksekusi `migrate up` di Neon DB)*
  - Buat tabel `public.tts_audio_assets` (`id`, `content_hash` UNIQUE, `locale`, `voice_id`, `text_preview`, `audio_url`, `byte_size`, `created_at`).
  - Tambah kolom nullable `audio_url text` pada `public.kana_characters` dan `public.flashcard_cards` *(catatan: `exercises.content->>'audio_url'` sudah didukung oleh [exercise/repository.go:224](file:///c:/Projects/merantalk/backend/internal/app/exercise/repository.go#L224) dan [exerciseHelpers.ts:133](file:///c:/Projects/merantalk/frontend/src/features/exercise/utils/exerciseHelpers.ts#L133))*.
  - Sinkronkan [erd.md](file:///c:/Projects/merantalk/.agents/docs/erd.md).

- `[x]` **AUD-03 (P0 — Object Storage CDN + Batch CLI Generator `backend/cmd/audio-gen/main.go`)** *(Kode `provider.go`, `storage.go` Vercel Blob + S3/R2, & CLI `cmd/audio-gen` selesai; pengisian aset MP3 massal menunggu kredensial `AUDIO_TTS_*` & `BLOB_READ_WRITE_TOKEN` / `AUDIO_S3_*`)*
  - **Storage CDN:** **Cloudflare R2** (`AUDIO_S3_*`) atau **Vercel Blob** (`BLOB_READ_WRITE_TOKEN`).
  - **Provider Neural TTS:** **Google Cloud TTS** (`ja-JP-Neural2-B` / `en-US-Neural2-J`), **Azure Speech** (`ja-JP-NanamiNeural` / `en-US-JennyNeural`), atau **OpenAI TTS**.
  - Hitung hash deterministik `sha256(locale + "|" + voice_id + "|" + normalizedText)` → key objek `tts/v1/{locale}/{hash}.mp3` (`Cache-Control: public, max-age=31536000, immutable`).
  - Batch CLI seeder `backend/cmd/audio-gen/main.go` untuk memindai `kana_characters`, `flashcard_cards`, dan `exercises` serta melakukan backfill `audio_url`.
  - **Anti-Spoiler Wajib:** Nama file/URL wajib memakai **hash SHA-256**, bukan teks jawaban mentah, agar soal `listening_choice` tidak bocor di Network tab maupun URL `<audio>`.

- `[x]` **AUD-04 (P1 — Guarded Runtime Audio Endpoint & Unified Frontend `<audio>` Pipeline)**
  - Modul [backend/internal/app/audio/](file:///c:/Projects/merantalk/backend/internal/app/audio/handler.go) untuk endpoint `GET /api/v1/audio/pronounce` (`OptionalAuthMiddleware`, `singleflight`, Redis/Postgres cache, batas 300 karakter, rate limit `60 req/menit`, serta fallback `503 AUDIO_TTS_UNAVAILABLE` bila belum dikonfigurasi).
  - Driver terpadu [audioService.ts](file:///c:/Projects/merantalk/frontend/src/shared/services/audioService.ts) agar seluruh pemanggil audio memprioritaskan `audioUrl` / `/audio/pronounce` (dengan cooldown 5 menit jika `503`) sebelum jatuh ke Web Speech API yang sudah di-hardening.

- `[x]` **AUD-05 (P1 — CSP Hardening, Docs & Automated Tests)**
  - Perbarui `Content-Security-Policy` di [frontend/vercel.json](file:///c:/Projects/merantalk/frontend/vercel.json#L14) dengan menambahkan `media-src 'self' blob: data: https://*.public.blob.vercel-storage.com https://*.r2.dev;` serta origin CDN di `connect-src`.
  - Sinkronkan [openapi.yaml](file:///c:/Projects/merantalk/docs/api/openapi.yaml) dan [backend/.env.example](file:///c:/Projects/merantalk/backend/.env.example) dengan env provider TTS/storage.
  - Tambah unit test backend (`backend/internal/app/audio/usecase_test.go`) dan frontend (`frontend/scripts/unit-tests.test.mjs`).

---

## Definition of Done
- `AUD-01`: Pemutaran Web Speech stabil di Chrome/Edge, `preservesPitch` aktif pada `0.6x Pelan`, dan error ketiadaan voice tampil jelas ke user.
- `AUD-02`–`AUD-05`: Seluruh soal menyimak, kartu materi, flashcard, tata bahasa, dan Kana memutar file `.mp3` penutur asli dari CDN di Chrome, Safari iOS, Android, Firefox, dan Brave tanpa bergantung pada paket suara OS, lulus `go test -race ./...`, `npx eslint .`, `npm run build`, dan `npm test`.
