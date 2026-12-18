# Merantalk · status proyek

**Fokus berikutnya — tinjauan pengajar dan rilis A2.** [Audit Inggris A2](docs/audit-materi/en-a2/README.md) memeriksa 70 pelajaran reguler, satu ujian, dan 626 soal dari PostgreSQL lokal. Migrasi 154 merevisi 51 soal dan lulus uji rollback. Simulasi API dan Chromium lulus, dengan akun A2 naik ke B1. Aset listening A2 perlu tersedia di frontend sebelum backend baru dirilis.

## Rilis terakhir yang diperiksa

Vercel melaporkan frontend dan backend berhasil deploy untuk `main` di `a0a7036`. GitHub Actions gagal memulai pekerjaan karena masalah billing. Proxy mengembalikan 403 saat pengecekan langsung ke produksi.

- [Audit lima bahasa](docs/audit-materi/README.md) mencakup 29 level. CSV temuan awal disimpan sebagai pembanding.
- [Inggris A1](docs/audit-materi/en-a1/README.md) mencakup 30 unit, 210 pelajaran reguler dan 1.921 soal termasuk tes. Dua akun lokal mencapai A2. Progres diuji melalui API, interaksi soal melalui komponen Chromium. Tes Go, vet, tes frontend, lint dan build lulus lokal.
- Validasi pengajar untuk CEFR, pelafalan sintetis, mikrofon fisik, streak lintas hari dan penggunaan dua perangkat masih terbuka.
- Migrasi 150–153 di Neon produksi belum terverifikasi. Backend menyediakan revisi untuk 245 soal Inggris bila data lama cocok. Verifikasi database sebelum menghapus kompatibilitas tersebut. Simpan kredensial di Secrets.

## Cara melanjutkan

1. Tinjau padanan kosakata kampus dan kantor, kewajaran pengecoh, serta variasi jawaban ketik. Periksa pelafalan klip dan mikrofon di perangkat fisik.
2. Saat merilis, pastikan aset frontend sudah tersedia. Terapkan migrasi 154 dan periksa layanan serta data di lingkungan tujuan.
3. Gunakan [ekspor SQL](docs/audit-materi/export.sql), pemeriksa Go di `backend/cmd/auditmateri`, dan [simulasi lokal](docs/audit-materi/en-a1/journey.py) untuk audit berikutnya. Simpan ekspor kunci jawaban di luar Git.
