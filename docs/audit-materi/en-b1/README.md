# Inggris B1 · audit lokal

Ekspor PostgreSQL terisolasi mencatat 10 unit, 40 pelajaran reguler, satu ujian, dan 336 soal. Setiap unit memiliki empat pelajaran. Target kepadatan di panduan kurikulum adalah tujuh pelajaran per unit. Audit mempertahankan ID, urutan, dan cakupan unit yang dipakai pelajar.

## Materi

| Unit | Kemampuan yang dilatih |
| --- | --- |
| 1 | Membedakan pengalaman yang masih relevan dari peristiwa lampau yang selesai |
| 2 | Membedakan hasil dan kegiatan yang berlangsung hingga kini |
| 3 | Membicarakan kemungkinan, syarat, dan saran hipotetis |
| 4 | Menjelaskan proses dan hasil dengan kalimat pasif |
| 5 | Menjelaskan orang, tempat, dan benda dengan klausa relatif |
| 6 | Membandingkan kebiasaan lama, penyesuaian, dan fungsi suatu benda |
| 7 | Menyimpulkan kemungkinan dan penyebab dari petunjuk |
| 8 | Melaporkan ucapan, pertanyaan, dan permintaan |
| 9 | Bertanya secara tidak langsung dan memakai klausa sebagai subjek |
| 10 | Menghubungkan alasan, pertentangan, dan hasil |

Unit 1 memperluas present perfect A2. Unit 8 mengenalkan urutan kata dalam pertanyaan yang dilaporkan sebelum unit 9 memakainya dalam pertanyaan tidak langsung. Sampel masih memakai kosakata teknis seperti *semiconductor fabs* dan *automated deployment pipeline*. Tinjauan pengajar perlu memeriksa apakah konteks teknis membantu atau menghambat penilaian kompetensi yang dituju.

- Migrasi 155 menambahkan 44 terjemahan latihan tirukan, memperjelas empat pengecoh, dan mengganti dua soal susun kalimat dengan soal ketik mandiri. Semua latihan tirukan memiliki terjemahan dan maksimal 14 kata. Ujian tetap 16 soal, dengan empat isian, empat listening, dua susun kalimat, dua ketik mandiri, dan empat tirukan. Soal ketik menguji keberatan sopan dan saran hipotetis. Penilai menerima varian yang tercantum.
- Ada 84 klip listening Flite SLT. Backend menyembunyikan teks audio dan memakai label opsi tanpa urutan dari seed. ID opsi lama masih diterima penilai. Terbitkan klip frontend sebelum backend mulai mengirim URL B1.
- Uji migrasi naik, turun, dan naik lagi mengubah 50 soal. Rollback memulihkan ekspor secara identik.

## Cakupan verifikasi

Akses B2 membutuhkan Pro. Simulasi gratis menguji bahwa ujian B1 dapat diluluskan dan akses ujian B2 ditolak. Simulasi Pro memakai akun uji lokal baru dengan tier Pro untuk memeriksa perubahan enrollment ke B2 dan akses ujian B2.

- Kedua akun menyelesaikan 40 pelajaran, lulus 16/16, memperoleh 1.300 XP, dan mempertahankan streak 1 dalam mode pooler. Akses pelajaran lanjutan akun gratis ditolak dengan 403 sebelum pelajaran prasyarat selesai. Pengiriman ulang penyelesaian tanpa percobaan baru ditolak dengan 400.
- Pemeriksa Go menguji 336 soal dan 832 opsi. Temuan teks listening terbuka turun dari 84 ke nol. Posisi jawaban benar setelah pengurutan adalah 30/28/36/30 untuk isian dan 22/22/16/24 untuk listening.
- Chromium pada 390 × 844 menguji 336 interaksi dan mendekode 84 MP3 pada setiap skenario. Tes Go, vet, 48 tes frontend, 6.234 pemeriksaan sinkronisasi kartu awal, lint dan build lulus. Pengujian mencakup komponen soal dan API. Tinjauan CEFR oleh pengajar, pelafalan, mikrofon fisik, streak lintas hari, serta penggunaan dua perangkat masih terbuka.

## Mengulang pengujian

Gunakan PostgreSQL dan Redis lokal terisolasi, API di 127.0.0.1:8098, dan Vite di 127.0.0.1:5173. Ekspor mengandung kunci jawaban. Simpan di luar Git. Jalankan dari direktori backend.

```sh
set -o pipefail
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/export.sql |
  grep '^\["exercise", "en-us", "B1"' |
  go run ./cmd/auditmateri

psql -XAtq -v ON_ERROR_STOP=1 -v audit_level=B1 -f ../docs/audit-materi/en-a1/export.sql |
  python ../docs/audit-materi/en-a1/journey.py --local-test-db --level B1
```

Untuk skenario Pro, buat akun uji lokal yang belum onboarding, beri tier Pro di database uji, set `AUDIT_PRO_EMAIL` dan `AUDIT_PRO_PASSWORD`, lalu tambahkan `--b1-pro`. Set `AUDIT_CHROMIUM` bila lokasi Chromium berbeda dari `/usr/bin/chromium`. Untuk regenerasi, alirkan ekspor umum ke `en-a1/audio.py B1` dengan FFmpeg yang mendukung Flite.
