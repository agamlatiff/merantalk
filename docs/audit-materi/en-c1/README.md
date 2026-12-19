# Inggris C1 · audit lokal

Ekspor PostgreSQL terisolasi mencatat 10 unit, 40 pelajaran reguler, satu ujian, dan 336 soal. Setiap unit memiliki empat pelajaran. Panduan kurikulum menargetkan tujuh pelajaran per unit. Migrasi mempertahankan ID dan urutan soal.

| Unit | Kemampuan yang dilatih |
| --- | --- |
| 1 | Mengatur urutan kata untuk memberi penekanan |
| 2 | Membedakan anjuran formal dari pernyataan fakta |
| 3 | Menakar kepastian dan membedakan bukti dari dugaan |
| 4 | Menonjolkan informasi penting dalam narasi akademik |
| 5 | Menyatakan batasan klaim dan membandingkan dua argumen |
| 6 | Menyampaikan sikap profesional dan menandai hal yang perlu diteliti |
| 7 | Merangkum sebab, kendala, dan akibat dari beberapa kalimat |
| 8 | Menyampaikan preferensi dan kritik dengan nuansa |
| 9 | Menyejajarkan unsur pembanding dan menghubungkan alasan |
| 10 | Merujuk kembali ke tindakan dan gagasan tanpa pengulangan |

Unit 3 memperluas inferensi B2 dengan penanda kepastian. Unit 5 kembali memakai perbandingan argumen yang dilatih di B2. Sampel memuat istilah khusus seperti *membrane fouling* dan *battery downstreaming* serta instruksi teknis seperti *objek ekstraposisi*. Tinjauan pengajar perlu memeriksa beban kosakata dan kejelasan instruksi.

- Migrasi 157 menambahkan 44 terjemahan, mempersingkat satu ujaran di antara latihan tersebut, memperjelas empat pengecoh, dan mengubah dua soal susun kalimat menjadi ketik mandiri. Ujian tetap 16 soal dengan empat isian, empat listening, dua susun kalimat, dua ketik mandiri, dan empat tirukan. Dua soal ketik menguji penekanan dan aturan formal. Daftar varian jawaban terbatas.
- 84 klip listening menggunakan Flite SLT. Respons menyembunyikan teks audio dan mengurutkan label opsi tanpa mengikuti posisi seed. Penilai masih menerima ID opsi lama. Terbitkan aset frontend sebelum backend mengirim URL C1.
- Siklus naik, turun, dan naik lagi merevisi 50 baris. Rollback memulihkan ekspor awal secara identik.

## Verifikasi

- Akun Pro lokal menyelesaikan 40 pelajaran dalam mode pooler, mendapat 16/16 pada ujian, naik ke C2, dan berhasil membuka soal ujian C2. XP akhir 1.550 dan streak 1. Pengiriman ulang penyelesaian tanpa percobaan baru ditolak dengan HTTP 400.
- Pemeriksa Go menguji 336 soal dan 832 opsi tanpa temuan otomatis setelah revisi. Posisi jawaban benar setelah pengurutan adalah 27/37/36/24 untuk isian dan 23/26/20/15 untuk listening.
- Chromium pada 390 × 844 menguji komponen untuk 336 soal dan mendekode 84 MP3. Validasi pengajar, pelafalan sintetis, mikrofon fisik, streak lintas hari, dan penggunaan dua perangkat masih terbuka.
- Regresi B2 menguji 336 interaksi Chromium dan kenaikan akun Pro ke C1. Tes Go, vet, 48 tes frontend, lint, dan build lulus.

## Mengulang pengujian

Gunakan PostgreSQL dan Redis lokal terisolasi, API di 127.0.0.1:8098, dan Vite di 127.0.0.1:5173. Buat akun uji Pro yang belum onboarding, lalu set `AUDIT_PRO_EMAIL` dan `AUDIT_PRO_PASSWORD`. Simpan ekspor kunci di luar Git.

```sh
set -o pipefail
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/export.sql |
  grep '^\["exercise", "en-us", "C1"' |
  go run ./cmd/auditmateri

psql -XAtq -v ON_ERROR_STOP=1 -v audit_level=C1 -f ../docs/audit-materi/en-a1/export.sql |
  python ../docs/audit-materi/en-a1/journey.py --local-test-db --level C1 --pro
```

Atur `AUDIT_CHROMIUM` bila lokasi Chromium berbeda dari `/usr/bin/chromium`. Untuk regenerasi klip, alirkan ekspor umum ke `en-a1/audio.py C1` dengan FFmpeg yang mendukung Flite.
