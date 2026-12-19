# Inggris B2 · audit lokal

Ekspor PostgreSQL terisolasi mencatat 10 unit, 40 pelajaran reguler, satu ujian, dan 336 soal. Tiap unit memiliki empat pelajaran. Panduan kurikulum menargetkan tujuh. Migrasi mempertahankan seluruh ID dan urutan soal.

| Unit | Kemampuan yang dilatih |
| --- | --- |
| 1 | Memilih kata kerja frasal dalam negosiasi dan penjelasan |
| 2 | Menjelaskan tindakan dan hasil kerja dalam urutan waktu |
| 3 | Membahas temuan ilmiah dan menjelaskan hubungan sebab-akibat |
| 4 | Menanggapi pendapat dan menyampaikan keberatan secara diplomatis |
| 5 | Menjelaskan proses teknis dan menilai kompromi |
| 6 | Menghubungkan sebab lampau dan akibat hipotetis |
| 7 | Meringkas informasi dengan klausa partisipial |
| 8 | Menegosiasikan syarat, tenggat, dan kelonggaran |
| 9 | Menarik kesimpulan dari bukti dan memperjelas hubungan antargagasan |
| 10 | Membandingkan argumen bacaan dan kuliah |

Unit 4 memakai kembali pola keberatan yang dilatih di B1. Unit 6 memperluas pengandaian B1, lalu unit 9–10 memakai inferensi dan bukti untuk membandingkan argumen. Soal memakai istilah khusus seperti *homomorphic encryption* dan *phytoremediation*. Tinjauan pengajar perlu memeriksa seberapa banyak pengetahuan bidang yang dibutuhkan untuk memahami konteks tersebut.

- Migrasi 156 menambahkan 44 terjemahan, mempersingkat satu ucapan di antara latihan tersebut, memperjelas empat pilihan pengecoh, dan mengganti dua susun kalimat dengan ketik mandiri. Ujian menguji empat isian, empat listening, dua susun kalimat, dua ketik mandiri, dan empat tirukan. Soal ketik menguji keberatan diplomatis dan akibat hipotetis di masa lalu. Daftar varian jawaban terbatas.
- 84 klip listening menggunakan Flite SLT. Backend menyembunyikan teks audio dan mengurutkan label tanpa mengikuti posisi seed. Penilai tetap mengenali ID opsi lama. Klip frontend perlu terbit sebelum backend mengirim URL baru.
- Siklus migrasi naik, turun, dan naik lagi mengubah 50 baris. Rollback memulihkan ekspor awal secara identik.

## Verifikasi

- Akun Pro lokal menyelesaikan 40 pelajaran melalui API dalam mode pooler, mendapat 16/16 pada ujian, naik ke C1, dan berhasil membuka soal ujian C1. XP akhir 1.400 dan streak 1. Pengiriman ulang penyelesaian tanpa percobaan baru ditolak dengan HTTP 400.
- Pemeriksa Go menguji 336 soal dan 832 opsi tanpa temuan otomatis. Posisi jawaban benar pascapengurutan adalah 28/34/28/34 untuk isian dan 24/24/22/14 untuk listening.
- Chromium pada 390 × 844 menguji komponen untuk 336 soal dan mendekode 84 MP3. Penilaian pengajar, kejelasan pelafalan sintetis, mikrofon fisik, streak lintas hari, dan penggunaan dua perangkat masih terbuka.
- Regresi B1 dengan akun gratis lulus 16/16, menguji 336 interaksi Chromium, dan mengonfirmasi bahwa ujian B2 ditolak dengan HTTP 403. Tes Go, vet, 48 tes frontend, lint, dan build lulus.

## Mengulang pengujian

Gunakan PostgreSQL dan Redis lokal terisolasi, API di 127.0.0.1:8098, dan Vite di 127.0.0.1:5173. Buat akun uji yang belum onboarding, beri tier Pro di database lokal, lalu set `AUDIT_PRO_EMAIL` dan `AUDIT_PRO_PASSWORD`. Simpan ekspor kunci di luar Git.

```sh
set -o pipefail
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/export.sql |
  grep '^\["exercise", "en-us", "B2"' |
  go run ./cmd/auditmateri

psql -XAtq -v ON_ERROR_STOP=1 -v audit_level=B2 -f ../docs/audit-materi/en-a1/export.sql |
  python ../docs/audit-materi/en-a1/journey.py --local-test-db --level B2 --pro
```

Atur `AUDIT_CHROMIUM` bila lokasi Chromium berbeda dari `/usr/bin/chromium`. Untuk regenerasi klip, alirkan ekspor umum ke `en-a1/audio.py B2` dengan FFmpeg yang mendukung Flite.
