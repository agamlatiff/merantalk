# Inggris A1 · hasil uji lokal

[Urutan dan tujuan 30 unit](unit.csv) · [Perbandingan 156 latihan ucapan](review.csv)

## Revisi A1 dan ujian kesiapan · migrasi 153

Setiap unit memiliki satu contoh pembuka tambahan. Urutan unit tetap sama agar ID pelajaran dan riwayat tidak berubah. [Pemetaan unit](unit.csv) mencantumkan prasyarat yang disarankan dan skala CEFR utama untuk tinjauan pengajar. Unit awal melatih identitas dan kebutuhan konkret, unit 20 memperkenalkan masa lalu sebelum cerita unit 21, dan unit 29 menggabungkan perkenalan, jadwal serta alasan sederhana. Topik perbankan dan wawancara diperlakukan sebagai situasi terbimbing. Kosakata baru masih perlu diuji dengan pengguna pemula, terutama pada istilah lokal AS dan kata yang hanya muncul di tes unit.

- 156 ucapan disederhanakan dan 44 terjemahan ditambahkan. Semua 457 contoh pengulangan punya terjemahan dan maksimal 14 kata berdasarkan spasi. Batas ini merupakan pilihan editorial. Ejaan fonetik lama dihapus dari 156 contoh agar tidak bertentangan dengan rekaman suara yang dihasilkan dari teks baru.
- 12 latihan terpadu meminta satu kalimat tanpa bank kata. Ujian memakai empat isian, empat listening, dua susun kalimat, dua ketik mandiri dan empat tirukan. Soal ketik menguji kemampuan dan peristiwa lampau. Varian kalimat yang tidak tercantum di kunci masih dapat ditolak. Ujian ini belum mengukur percakapan spontan atau memberikan sertifikasi CEFR.
- Enam soal checkpoint diperbaiki, termasuk penjelasan bunyi akhir -ed dan pilihan kalimat yang tidak lengkap. Empat listening ujian memakai opsi yang lebih singkat. Terjemahan isian Inggris dikirim setelah submit.
- Audit lokal setelah migrasi dan pada snapshot asli memeriksa 1.921 soal serta 4.172 opsi per snapshot. Distribusi posisi benar isian 190/218/183/153 dan listening 72/72/75/80. Tidak ada temuan dari pemeriksaan otomatis tersebut. Uji rollback 226 baris memulihkan ekspor Inggris A1 secara identik. Playwright menguji 210 penyelesaian pelajaran melalui API, 16 soal ujian, dan interaksi 1.921 soal di komponen Chromium. Akun uji berakhir di A2 dengan XP 4.540 dan streak 1.
- Backend memuat salinan revisi untuk 245 soal dari migrasi 150, 152 dan 153 ketika ID, instruksi dan isi data asli cocok. Jalur ini membantu instalasi dengan seed lama. Data mentah PostgreSQL tetap memerlukan migrasi. Jalankan ekspor uji dari basis data yang sudah dimigrasi agar kunci simulasi sesuai. Jangan memakai data produksi untuk simulasi.

## Hasil awal sebelum revisi 153

Salinan PostgreSQL lokal sampai migrasi 152 memuat 210 pelajaran reguler dengan 1.890 soal, 15 soal penempatan dan 16 soal ujian kesiapan. Migrasi 152 memperjelas 13 instruksi dan menyederhanakan tiga latihan susun kalimat di unit 7, 8, dan 28. Uji naik, turun, dan naik kembali mengenai 13 + 3 baris pada masing-masing langkah setelah seluruh skrip tersedia.

- Pemeriksa Go menerima kunci 1.921 soal dan menguji 4.172 pilihan asli serta label publik. Masing-masing soal pilihan memiliki tepat satu opsi yang diterima. Input kosong, spasi, dan string uji acak ditolak. Pemeriksaan ini tidak menilai apakah pilihan lain juga masuk akal secara linguistik.
- Sebelumnya 744 dari 744 isian menaruh jawaban di posisi pertama dalam data mentah. Setelah pengurutan di server, posisi benar pada respons API berjumlah 190, 216, 185, 153. Untuk listening posisi benar berjumlah 69, 73, 76, 81. Tampilan mengacak lagi. Label menggantikan ID ordinal pada klip yang tersedia. ID lama tetap dikenali oleh penilai demi kompatibilitas.
- Pengurutan opsi isian dan token serta penyembunyian transkripsi fonetik susun kalimat berlaku untuk jalur en-us. Daftar klip mencakup teks Inggris A1. Frontend harus memuat aset audio sebelum backend baru diaktifkan. Perubahan teks listening membutuhkan regenerasi klip. Jika teks belum terdaftar, sistem masih menggunakan sintesis suara lama.
- Akun lokal baru mulai dari nol, ditolak saat meminta pelajaran terkunci (403), menyelesaikan 210 pelajaran dan ditolak saat mengirim ulang penyelesaian pertama tanpa upaya baru (400). Streak tetap 1 selama hari yang sama. XP awal 100, hadiah pelajaran 4.190, setelah ujian 4.540. Ujian 16/16, enrollment menjadi A2. Simulasi memakai jawaban dari basis data. Hasil ini menguji konsistensi implementasi.
- Playwright menjalankan perjalanan lewat API. Chromium pada 390 × 844 menguji komponen ExercisePromptRenderer secara terpisah untuk setiap soal menggunakan respons API. Uji mengklik pilihan dan token, mengetik transkrip speaking, serta mendekode 299 MP3. Belum menguji setiap perpindahan halaman, izin mikrofon, pemutaran di perangkat fisik, akurasi pengucapan sintetis, streak lintas hari, atau kondisi balapan dua perangkat.

## Tinjauan awal CEFR

Rujukan untuk penilaian lanjutan adalah [CEFR Companion Volume, Council of Europe](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume). Tujuan di unit.csv merupakan usulan kerja berdasarkan tema dan sampel. Topik awal mencakup identitas, harga dan kebutuhan konkret. Unit 20–29 mencampurkan narasi lampau, layanan dan bahasa kantor. Gunakan dialog singkat dan contoh terbimbing sebelum meminta jawaban mandiri. Unit 21 memuat 14 dari 19 latihan tirukan dengan setidaknya 15 kata, unit 29 memuat 17 dari 19. Ambang ini hanya untuk memilih sampel tinjauan.

Ujian kesiapan terdiri dari empat soal per tipe. Menyusun token dan menirukan ucapan memberikan bukti terbatas tentang produksi mandiri. Tambahkan tugas memperkenalkan diri, menulis pesan pendek, dan menjawab pertanyaan sederhana tanpa contoh. Pengajar perlu menilai kejelasan, ketepatan makna, kewajaran terjemahan, dan kemampuan berinteraksi dengan bantuan sebelum menyatakan tingkat CEFR.

## Mengulang pengujian

Gunakan hanya basis data dan Redis pengujian terisolasi. Skrip membuat pengguna dan menulis progres. Siapkan API lokal di 127.0.0.1 port 8098, Vite di port 5173, Chromium di /usr/bin/chromium dan Playwright Python. Saat pengujian cepat, batas permintaan API lokal dinaikkan dengan overlay Go sementara. Untuk batas normal, beri jeda sesuai kuota. Jangan jalankan terhadap produksi. Ekspor soal mengandung kunci dan harus tetap lokal.

Dari direktori backend, jalankan perintah berikut dengan koneksi psql yang menunjuk salinan pengujian.

```sh
set -o pipefail
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/export.sql | grep '^\["exercise", "en-us", "A1"' | go run ./cmd/auditmateri
psql -XAtq -v ON_ERROR_STOP=1 -f ../docs/audit-materi/en-a1/export.sql | python ../docs/audit-materi/en-a1/journey.py --local-test-db
```

Hasil CSV pemeriksa yang bersih hanya memuat judul kolom. Untuk membuat ulang audio, alirkan hasil export.sql umum ke audio.py. Generator menggunakan FFmpeg dengan Flite suara SLT. Pastikan hasil suara dan pelafalan diperiksa sebelum rilis.
