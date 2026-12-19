# Merantalk · status proyek

**Fokus berikutnya — tinjauan pengajar dan pelafalan C2.**

## Rilis Inggris C2

[Audit Inggris C2](docs/audit-materi/en-c2/README.md) menguji 40 pelajaran reguler, satu ujian, dan 336 soal melalui API lokal serta Chromium. Uji rollback migrasi 158 lulus.

- Aset audio dirilis lewat `217aa31`. Seluruh 84 klip MP3 di `merantalk.com` cocok byte demi byte dengan file lokal sebelum backend `f879e9f` diaktifkan. [Deploy backend di Vercel](https://vercel.com/agam-latifullahs-projects-58b25af9/merantalk-d21r/FvwEPMQrWAuHKqJCsGmxdLfLGvhP)
- Neon produksi terverifikasi di versi `158` dengan `dirty=false`. Migrasi merevisi 50 dari 336 soal C2. Ujian memuat dua soal ketik dan semua latihan tirukan memiliki terjemahan.
- Akun QA Pro produksi lulus ujian akhir **16/16**. Hasil tersimpan dan ID sertifikat C2 cocok saat diambil kembali lewat API. Percobaan sertifikasi ulang ditolak dengan HTTP 409. Akses Pro sementara dicabut setelah pengujian.

## Rilis Inggris C1

[Audit Inggris C1](docs/audit-materi/en-c1/README.md) menguji 40 pelajaran reguler, satu ujian, dan 336 soal melalui API lokal serta Chromium. Uji rollback migrasi 157 lulus.

- Aset audio dirilis lewat `8c14f65`. Seluruh 84 klip MP3 di `merantalk.com` cocok byte demi byte dengan file lokal sebelum backend `ee30fc1` diaktifkan. [Deploy backend di Vercel](https://vercel.com/agam-latifullahs-projects-58b25af9/merantalk-d21r/2V1cBoGaUGBvUR75WXdjWg6HJFVi)
- Neon produksi terverifikasi di versi `157` dengan `dirty=false`. Migrasi merevisi 50 dari 336 soal C1. Ujian memuat dua soal ketik dan semua latihan tirukan memiliki terjemahan.
- Akun QA Pro produksi lulus ujian melalui API dengan **16/16**, naik dari **C1 ke C2**, dan berhasil membuka ujian C2. Akses Pro sementara dicabut setelah pengujian.

## Rilis Inggris B2

[Audit Inggris B2](docs/audit-materi/en-b2/README.md) menguji 40 pelajaran reguler, satu ujian, dan 336 soal melalui API lokal dan Chromium. Uji rollback migrasi 156 lulus.

- Aset audio dirilis lewat `1a23332`. Seluruh 84 klip MP3 di `merantalk.com` cocok byte demi byte dengan file lokal sebelum backend `734f7c8` diaktifkan. [Deploy backend di Vercel](https://vercel.com/agam-latifullahs-projects-58b25af9/merantalk-d21r/2GcLiuzXuc27mMvwgpSSC9wRWubB)
- Neon produksi terverifikasi di versi `156` dengan `dirty=false`. Migrasi merevisi 50 dari 336 soal B2. Ujian memuat dua soal ketik dan semua latihan tirukan memiliki terjemahan.
- Akun QA Pro produksi lulus ujian melalui API dengan **16/16**, naik dari **B2 ke C1**, dan berhasil membuka ujian C1. Akses Pro sementara dicabut setelah pengujian.

## Rilis Inggris B1

[Audit Inggris B1](docs/audit-materi/en-b1/README.md) menguji 40 pelajaran reguler, satu ujian, dan 336 soal melalui API lokal dan Chromium. Uji rollback migrasi 155 lulus. Akun gratis lokal lulus 16/16 dan tetap di B1 sesuai aturan akses.

- Aset audio dirilis lewat `d5a5008`. Seluruh 84 klip MP3 di `merantalk.com` cocok byte demi byte dengan file lokal sebelum backend `6920295` diaktifkan. [Deploy backend di Vercel](https://vercel.com/agam-latifullahs-projects-58b25af9/merantalk-d21r/EeKnS9jYnjNE9sL9uaCy5FjFbPbu)
- Neon produksi terverifikasi di versi `155` dengan `dirty=false`. Migrasi merevisi 50 dari 336 soal B1. Ujian memuat dua soal ketik dan semua latihan tirukan memiliki terjemahan.
- Akun QA Pro produksi lulus ujian melalui API dengan **16/16**, naik dari **B1 ke B2**, dan berhasil membuka ujian B2. Akses Pro sementara dicabut setelah pengujian.

## Rilis Inggris A2

[Audit Inggris A2](docs/audit-materi/en-a2/README.md) memeriksa 70 pelajaran reguler, satu ujian, dan 626 soal. Simulasi lokal melalui API dan Chromium serta uji rollback migrasi 154 lulus.

- Aset audio dirilis lewat `9685001`. Seluruh 154 MP3 di `merantalk.com` cocok byte demi byte sebelum backend `659c955` diaktifkan.
- Neon produksi dimigrasikan berurutan dari 149 ke 154. Pemeriksaan pascamigrasi mengonfirmasi versi `154`, `dirty=false`, 51 soal direvisi, dan 626 soal A2 tetap tersedia. Ujian memuat dua soal ketik dan semua latihan tirukan memiliki terjemahan.
- Submit ujian sempat mengembalikan HTTP 500 dalam mode pooler. Backend `8cab864` mengirim laporan ujian sebagai teks JSON untuk kolom `jsonb`. Uji pooler lokal, tes Go, dan vet lulus. Akun QA produksi kemudian lulus ujian melalui API dengan **16/16** dan enrollment berubah dari **A2 ke B1**. [Deploy backend di Vercel](https://vercel.com/agam-latifullahs-projects-58b25af9/merantalk-d21r/2t2jCUMC6ATCdCekZFRfpT5JarwC)

## Verifikasi sebelumnya

- [Audit lima bahasa](docs/audit-materi/README.md) mencakup 29 level. CSV temuan awal disimpan sebagai pembanding.
- [Inggris A1](docs/audit-materi/en-a1/README.md) mencakup 30 unit, 210 pelajaran reguler dan 1.921 soal termasuk tes. Dua akun lokal mencapai A2. Progres diuji melalui API, interaksi soal melalui komponen Chromium. Tes Go, vet, tes frontend, lint dan build lulus lokal.
- Validasi pengajar untuk CEFR, pelafalan sintetis, mikrofon fisik, streak lintas hari dan penggunaan dua perangkat masih terbuka.

## Cara melanjutkan

1. Tinjau padanan kosakata kampus dan kantor, kewajaran pengecoh, serta variasi jawaban ketik. Periksa pelafalan klip dan mikrofon di perangkat fisik.
2. Gunakan [ekspor SQL](docs/audit-materi/export.sql), pemeriksa Go di `backend/cmd/auditmateri`, dan [simulasi lokal](docs/audit-materi/en-a1/journey.py) untuk audit berikutnya. Simpan ekspor kunci jawaban di luar Git.
