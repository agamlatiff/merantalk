# Merantalk · status proyek

**Fokus berikutnya — audit Inggris A2.** [Data awal](docs/audit-materi/levels.csv) mencatat 71 pelajaran termasuk ujian dan 626 soal. Audit mendalam A2 belum dimulai. Periksa jumlah aktual dari ekspor baru sebelum mengubah materi.

## Rilis terakhir yang diperiksa

Vercel melaporkan frontend dan backend berhasil deploy untuk `main` di `a0a7036`. GitHub Actions gagal memulai pekerjaan karena masalah billing. Proxy mengembalikan 403 saat pengecekan langsung ke produksi.

- [Audit lima bahasa](docs/audit-materi/README.md) mencakup 29 level. CSV temuan awal disimpan sebagai pembanding.
- [Inggris A1](docs/audit-materi/en-a1/README.md) mencakup 30 unit, 210 pelajaran reguler dan 1.921 soal termasuk tes. Dua akun lokal mencapai A2. Progres diuji melalui API, interaksi soal melalui komponen Chromium. Tes Go, vet, tes frontend, lint dan build lulus lokal.
- Validasi pengajar untuk CEFR, pelafalan sintetis, mikrofon fisik, streak lintas hari dan penggunaan dua perangkat masih terbuka.
- Migrasi 150–153 di Neon produksi belum terverifikasi. Backend menyediakan revisi untuk 245 soal Inggris bila data lama cocok. Verifikasi database sebelum menghapus kompatibilitas tersebut. Simpan kredensial di Secrets.

## Cara melanjutkan

1. Cek branch dan perubahan lokal. Gunakan [ekspor SQL](docs/audit-materi/export.sql) di database uji terisolasi dan jalankan pemeriksa Go di `backend/cmd/auditmateri`. Simpan kunci jawaban hasil ekspor di luar Git.
2. Sesuaikan [simulasi A1](docs/audit-materi/en-a1/journey.py) untuk A2 dan kenaikan ke B1. Periksa urutan kompetensi, kosakata, terjemahan, opsi ambigu dan data yang terlihat sebelum submit. Pertahankan ID serta riwayat belajar.
3. Uji migrasi naik dan turun, penilaian, audio, XP, streak, akses terkunci dan ujian. Jika ada klip baru, rilis aset sebelum backend mengirim URL baru.
4. Perbarui ringkasan ini setelah pekerjaan selesai. Gunakan bahasa Indonesia santai, simpan laporan rinci di repo, dan tampilkan hasil penting serta kendala saja di chat.
