# Inggris A2 · audit lokal

Ekspor PostgreSQL terisolasi dari migrasi 153 mengonfirmasi 10 unit materi, 70 pelajaran reguler dan satu ujian. Ada 626 soal, termasuk 16 soal ujian. Migrasi 154 mempertahankan semua ID pelajaran dan soal, serta urutan yang sudah dipakai pelajar.

## Materi dan ujian

| Unit | Kemampuan yang dilatih |
| --- | --- |
| 1 | Menceritakan pengalaman lalu dengan penanda waktu dan kata kerja lampau |
| 2 | Menyampaikan rencana, keputusan spontan, dan tujuan |
| 3 | Bertanya tentang sewa dan fasilitas, serta menyebut jumlah |
| 4 | Menjelaskan masalah pesanan dan meminta pengembalian barang |
| 5 | Menyebut gejala dan membuat janji dengan dokter |
| 6 | Menceritakan pengalaman dan durasi dengan present perfect |
| 7 | Membedakan kewajiban, larangan, dan saran |
| 8 | Meminta bantuan dan menanggapi permintaan dengan sopan |
| 9 | Membicarakan kegiatan dan tujuan dengan pola -ing dan to |
| 10 | Mengurutkan kegiatan dan menghubungkan peristiwa dengan klausa waktu |

Unit 1 mengulang masa lalu dari A1 sebelum unit 6 membedakannya dari pengalaman atau durasi yang masih relevan. Unit 7 memperkenalkan modal sebelum permintaan sopan di unit 8. Sampel checkpoint memuat istilah bidang kampus dan kantor, seperti *semiconductor engineering* dan *logistics vendor*. Padanan sehari-hari layak dipertimbangkan saat tinjauan pengajar, terutama bila istilah itu hanya berfungsi sebagai konteks.

- 44 latihan tirukan mendapat terjemahan. Semua 104 teks tirukan memiliki terjemahan dan maksimal 14 kata berdasarkan spasi.
- Lima pilihan pengecoh diganti supaya konteks waktu, kewajiban, dan jenis layanan lebih jelas. Kunci tetap sama.
- Ujian terdiri dari empat isian, empat listening, dua susun kalimat, dua ketik mandiri, dan empat tirukan. Dua respons ketik menguji permintaan sopan dan durasi yang masih berlangsung. Daftar varian terbatas. Jawaban lain yang wajar masih mungkin ditolak. Penilaian percakapan spontan dan kesesuaian CEFR perlu tinjauan pengajar.
- 154 klip listening memakai Flite SLT seperti A1. Respons dengan klip menyembunyikan teks audio dan memakai label opsi yang diurutkan tanpa pola posisi seed. Penilai tetap menerima ID opsi lama. Terbitkan aset frontend sebelum backend mulai mengirim URL baru.

## Pengujian

Migrasi 154 mengubah 51 baris. Siklus naik, turun, naik memulihkan ekspor 626 soal secara identik saat rollback. Pemeriksa Go memakai penilai aplikasi untuk menguji 626 kunci, 1.442 pilihan mentah, pilihan publik, masukan tak valid dan data sebelum submit. Temuan teks listening terbuka turun dari 154 menjadi nol. Posisi jawaban benar untuk isian adalah 58/61/51/54 dan listening 39/50/37/28.

- Simulasi API menolak pelajaran terkunci (403) dan pengiriman ulang penyelesaian tanpa upaya baru (400). Akun menuntaskan 70 pelajaran, mendapat 16/16 pada ujian, dan naik ke B1 dengan 2.050 XP serta streak 1.
- Chromium (390 × 844) menguji interaksi komponen untuk 626 soal dari respons API dan mendekode 154 MP3. Regresi A1 menuntaskan 210 pelajaran, 1.921 interaksi soal, dan naik ke A2 dengan 4.540 XP.
- Tes Go, vet, 48 tes frontend, 6.234 pemeriksaan sinkronisasi kartu awal, lint, dan build lulus. Pengujian browser mencakup komponen soal. Alur halaman lengkap, mikrofon fisik, mutu pelafalan, streak lintas hari, dan akses bersamaan dari dua perangkat masih perlu diuji.

## Mengulang pengujian

Jalankan perintah dari direktori backend dengan PostgreSQL dan Redis uji terisolasi, API di 127.0.0.1:8098, dan Vite di 127.0.0.1:5173. Simulasi membuat akun dan menulis progres. Pakai overlay Go sementara untuk menaikkan kuota permintaan lokal bila diperlukan. Simpan hasil ekspor yang memuat kunci di luar Git.

```sh
set -o pipefail
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/export.sql |
  grep '^\["exercise", "en-us", "A2"' |
  go run ./cmd/auditmateri

psql -XAtq -v ON_ERROR_STOP=1 -v audit_level=A2 -f ../docs/audit-materi/en-a1/export.sql |
  python ../docs/audit-materi/en-a1/journey.py --local-test-db --level A2
```

Atur `AUDIT_CHROMIUM` untuk lokasi Chromium selain `/usr/bin/chromium`. Untuk regenerasi klip, alirkan ekspor umum ke `en-a1/audio.py A2` dengan FFmpeg yang mendukung Flite.
