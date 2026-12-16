# Audit materi Merantalk

## Hasil perbaikan lokal

CSV dan tangkapan layar di bawah merekam kondisi awal. Audit statis masih mengenali pola data lama meski aplikasi kini mendukungnya.

- P0. Chromium menampilkan konteks pada 20 isian penempatan yang sebelumnya bermasalah. Setelah migrasi 151, pengujian 21.703 soal dan 47.794 pilihan tidak menemukan lagi IPA yang diterima sebagai jawaban ketik Prancis atau pilihan ganda dengan dua jawaban yang diterima. Migrasi memperbaiki 13 target terjemahan dan satu soal aksen.
- P1. API dan antarmuka membaca panduan bunyi dalam bentuk teks maupun daftar. Pemeriksaan split_preview tetap menandai empat pasangan kata berformat elipsis. Tes frontend memeriksa keempat pasangan dan pola pengulangan Mandarin.
- P2. Dari 282 kemunculan ulang, 149 sudah memiliki contoh berbeda. Migrasi menambahkan 133 contoh tanpa mengubah ID kartu. Setelah migrasi, setiap kemunculan ulang memiliki contoh yang berbeda dari semua kemunculan sebelumnya untuk kata dan arti yang sama. Uji rollback menghasilkan ekspor identik dengan kondisi awal.

## Kondisi awal

**Prioritas pertama** — pulihkan kalimat tes penempatan, lalu perbaiki penilaian ejaan dan kunci yang terlihat. Semua pengujian memakai data lokal dan kode aplikasi di `446064e`. Tiga teks Inggris lama masih ada di snapshot lokal. Perubahan sebelumnya sudah menanganinya lewat tampilan dan migrasi 150. Database produksi tidak diperiksa.

[Rekap 29 level](levels.csv) · [Indeks temuan per ID](findings.csv) · [Bukti tampilan](placement.png)

| Jalur | Level | Pelajaran termasuk tes | Soal | Tata bahasa | Kartu |
|---|---|---:|---:|---:|---:|
| Jepang | N5–N1 | 496 | 4.232 | 69 | 1.819 |
| Inggris AS | A1–C2 | 447 | 3.891 | 79 | 1.500 |
| Jerman | A1–C2 | 417 | 3.556 | 79 | 1.350 |
| Mandarin | HSK1–HSK6 | 567 | 4.873 | 79 | 2.100 |
| Prancis | A1–C2 | 567 | 5.151 | 79 | 2.100 |
| **Total** | **29** | **2.494** | **21.703** | **385** | **8.869** |

## P0 · Validitas soal dan nilai

1. **20 kalimat tes penempatan tidak terlihat** (`placement_template`). Inggris 7, Prancis 6, Mandarin 5, Jepang 2. Kelima API penempatan lokal mengembalikan masing-masing 15 soal. Pengujian Chromium merender setiap isian secara terpisah di komponen Step3PlacementTest. Nomor 1/1 pada gambar berasal dari isolasi tersebut. Komponen membaca question dan sentence, mengabaikan sentence_template. Sebagian perintah tetap cukup jelas, tetapi soal Inggris nomor 2 hanya memberi pilihan take, took, taking, takes tanpa subjek atau penanda waktu. Seharusnya terlihat “Maya ___ the subway to her office in Boston every morning.” Tambahkan dukungan template dan hindari mengulang kalimat yang sudah ada di instruksi. Uji semua 26 isian penempatan.
2. **652 soal ketik Prancis menerima transkripsi IPA** (`ipa_accepted`). Seluruh 652 diuji dengan nilai romaji persis, termasuk garis miring. EvaluateExerciseAnswer menambahkan romaji sebagai kandidat untuk free_typing. Bahkan soal C2 fr-c2-readiness-exam nomor 11 menerima /ɛl lə sɔ̃/ untuk target “Sont-elles réalistes ? Oui, elles le sont.” Batasi IPA ke panduan pelafalan. Tetap dukung varian resmi, romaji Jepang dan pinyin Mandarin sesuai perintah. Pisahkan pengujian ketik dari speaking.
3. **Tiga soal kapitalisasi Jerman A1 menerima dua opsi** (`accepted_options`). Unit 3 tes akhir nomor 6 menerima Das Brot dan Das brot. Praktik terpadu unit 21 nomor 3 serta unit 29 nomor 2 menerima ich dan Ich. Bandingkan identitas opsi secara tepat pada soal pilihan. Uji semua opsi sesudah perbaikan tanpa mengubah toleransi ejaan jawaban bebas.
4. **Jawaban terlihat dalam perintah Prancis A1** (`prompt_contains_key`). fr-a1-u0-alfabet-aksen nomor 9 mencantumkan “ketik 'où'”. POST lokal ke /api/v1/exercises/submit menerima où dan /u/ serta menolak xyz. Usulan perintah “Ketik kata tanya bahasa Prancis yang berarti di mana.” Tinjau juga penerimaan ou karena maknanya berbeda.
5. **Petunjuk berlabel target terjemahan** (`hint_as_target`). Pada 12 soal ujian Prancis, kolom translation berisi instruksi “Gunakan …”. Komponen ExercisePromptRenderer tetap menampilkan kolom ini dalam mode ujian. C2 nomor 11 bahkan memberi potongan “Oui, elles le sont.” Pindahkan petunjuk ke bidang terpisah yang disembunyikan saat ujian. Satu baris tambahan adalah soal penempatan dengan struktur data sama tetapi tampilan berbeda. Semua 13 sudah termasuk dalam 652 soal ketik.

## P1 · Bantuan saat latihan

- **907 panduan bunyi berformat string** (`guide_string`). Inggris 473, Jerman 428, Jepang 6. API lokal Inggris dan Jerman mengirim string. readStringArray di exerciseHelpers.ts mengembalikan daftar kosong untuk string. Dampak terbatas pada panduan phonetic_breakdown. Audio dan panduan lain mungkin tetap tersedia. Normalisasi string tak kosong menjadi satu elemen lalu uji tampilan string dan daftar.
- **Empat pratinjau Jerman mengulang pasangan kata** (`split_preview`). Misalnya “Ich [blank] jetzt die neue Deutsch-App [blank].” dengan kunci “lade ... herunter”. formatSentenceTemplateWithBlank hanya memisahkan garis miring atau titik tengah. Tambahkan pemisah elipsis. Pastikan pola Mandarin yang mengulang satu kata di dua posisi tetap berfungsi.

## P2 · Tinjauan editorial

**282 kartu setelah kemunculan pertama mengulang teks depan dan arti dalam bahasa sama** (`repeated_card`). Mandarin 163, Jerman 56, Jepang 53, Prancis 5, Inggris 5. Periksa perbedaan konteks, bacaan, level dan contoh sebelum menggabungkan. Pengulangan dapat disengaja. Urutan kemunculan mengikuti slug dek lalu posisi. Tidak ditemukan pasangan identik dalam satu dek.

## Cakupan verifikasi

Semua kunci utama diterima oleh fungsi penilai Go. Dari 11.966 soal pilihan, semua kunci mentah cocok ke tepat satu opsi. Penilaian 47.794 opsi menemukan tiga pengecualian di atas. Seluruh 4.110 susunan kalimat memiliki token yang cukup, termasuk token berulang. Semua 4.311 teks speaking dan 280 target tulisan diterima fungsi penilai. Pemeriksaan tata bahasa meliputi kelengkapan judul, penjelasan dan 772 contoh dengan teks, arti serta bacaan. Pemeriksa intro frontend melaporkan 2.070 dek statis dan 6.234 pemeriksaan lulus.

Ini audit struktur, perilaku penilaian, dan sampel tampilan. Kebenaran setiap terjemahan, kewajaran kalimat, tingkat kesulitan resmi, pengucapan audio, serta pengenalan ucapan manusia masih perlu tinjauan tersendiri. Satu ID dapat memiliki beberapa temuan. Jumlah baris CSV tidak mewakili jumlah soal rusak.

## Reproduksi

Jalankan dari root dengan koneksi psql ke salinan lokal kurikulum. Berkas sementara memuat kunci jawaban. Simpan hanya rekap dan indeks ID di repositori.

```sh
set -eu
work=$(mktemp -d)
psql -XqAt -v ON_ERROR_STOP=1 < docs/audit-materi/export.sql > "$work/data.jsonl"
(cd backend && go run ./cmd/auditmateri) < "$work/data.jsonl" > "$work/check.csv"
python3 docs/audit-materi/summary.py "$work/check.csv" < "$work/data.jsonl"
(cd frontend && node scripts/verify-intro-sync.mjs)
```

Pemeriksaan di atas mengulang analisis data dan penilaian. Untuk verifikasi visual, pilih Inggris AS pada onboarding, pilih tes penempatan, lalu cek soal tentang rutinitas kerja Maya. Untuk regresi penilaian, ulangi tes API lokal dengan tiga jawaban pada poin 4.
