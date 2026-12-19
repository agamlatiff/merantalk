# Inggris C2 · audit lokal

Ekspor PostgreSQL terisolasi mencatat 10 unit, 40 pelajaran reguler, satu ujian, dan 336 soal. Setiap unit memiliki empat pelajaran. Panduan kurikulum menargetkan tujuh. Migrasi mempertahankan ID dan urutan soal.

| Unit | Kemampuan yang dilatih |
| --- | --- |
| 1 | Menyatakan syarat dan pengandaian melalui inversi |
| 2 | Menyampaikan aturan, larangan, dan rencana formal |
| 3 | Meringkas latar dan asumsi tanpa mengaburkan subjek |
| 4 | Mengakui keberatan dengan konstruksi konsesif |
| 5 | Menilai kekuatan klaim dan bukti secara kritis |
| 6 | Mengaitkan kewajiban dengan nuansa dan pengecualian |
| 7 | Menambahkan penjelasan lewat aposisi dan klausa relatif |
| 8 | Membatasi cakupan klaim dalam ragam profesional |
| 9 | Memilih kata kerja frasal dan kolokasi yang tepat |
| 10 | Menyejajarkan dan mempertentangkan gagasan |

Unit 1 mempertemukan inversi C1 dengan pengandaian B2. Unit 5 memperluas penanda kepastian C1 ke penilaian klaim ilmiah dan profesional. Sampel mencakup istilah seperti *circuit-breaker halts* dan *cryogenic supply chains*. Tinjauan pengajar perlu memeriksa apakah kosakata bidang dan instruksi teknis mengganggu pengukuran kemampuan bahasa.

- Migrasi 158 menambahkan 44 terjemahan, memperjelas pengecoh pada empat soal, dan mengganti dua soal susun kalimat dengan ketik mandiri. Ujian tetap 16 soal, dengan empat isian, empat listening, dua susun kalimat, dua ketik mandiri, dan empat tirukan. Soal ketik menguji syarat formal dan perbandingan sejajar. Daftar varian jawaban terbatas.
- 84 klip listening memakai Flite SLT. Respons menyembunyikan transkrip audio dan mengurutkan label opsi tanpa mengikuti posisi seed. Penilai tetap menerima ID opsi lama. Terbitkan klip frontend sebelum backend mengirim URL C2.
- Siklus naik, turun, dan naik lagi merevisi 50 baris. Rollback memulihkan ekspor awal secara identik.

## Verifikasi

- Akun Pro menyelesaikan 40 pelajaran melalui API dalam mode pooler, lulus ujian akhir **16/16**, dan tetap terdaftar di **C2**. Hasil dan sertifikat C2 dapat diambil kembali dengan ID yang sama. Seluruh 16 ulasan soal tersedia. API menolak ujian sertifikasi ulang dengan HTTP 409. XP akhir 1.700 dan streak 1. Pengiriman ulang penyelesaian pelajaran tanpa upaya baru ditolak dengan HTTP 400.
- Pemeriksa Go menguji 336 soal dan 832 opsi tanpa temuan otomatis setelah revisi. Posisi jawaban benar adalah 36/29/19/40 untuk isian dan 26/14/19/25 untuk listening.
- Chromium pada 390 × 844 menguji komponen untuk 336 soal dan mendekode 84 MP3. Tinjauan pengajar, pelafalan sintetis, mikrofon fisik, streak lintas hari, dan penggunaan dua perangkat masih terbuka.
- Regresi C1 menguji 336 interaksi Chromium dan kenaikan akun Pro ke C2. Tes Go, vet, 48 tes frontend, lint, dan build lulus.

## Mengulang pengujian

Gunakan PostgreSQL dan Redis lokal terisolasi, API di 127.0.0.1:8098, dan Vite di 127.0.0.1:5173. Buat akun uji Pro yang belum onboarding, lalu set `AUDIT_PRO_EMAIL` dan `AUDIT_PRO_PASSWORD`. Simpan ekspor kunci di luar Git.

```sh
set -o pipefail
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/export.sql |
  grep '^\["exercise", "en-us", "C2"' |
  go run ./cmd/auditmateri

psql -XAtq -v ON_ERROR_STOP=1 -v audit_level=C2 -f ../docs/audit-materi/en-a1/export.sql |
  python ../docs/audit-materi/en-a1/journey.py --local-test-db --level C2 --pro
```

Atur `AUDIT_CHROMIUM` bila lokasi Chromium berbeda dari `/usr/bin/chromium`. Untuk regenerasi, alirkan ekspor umum ke `en-a1/audio.py C2` dengan FFmpeg yang mendukung Flite.
