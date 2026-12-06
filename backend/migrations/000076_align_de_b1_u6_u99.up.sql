-- Migration 000076: Deep alignment & bug fixes for German B1 Stage 2 (Units 6-10 + Unit 99)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for Units 6-10 and Unit 99
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 21 lessons
--   3. Fix 16 exercise prompt/audio/answer/content bugs across Units 6-10 & Unit 99
BEGIN;

-- 1. Goal-based Unit headers (Units 6-10 & Unit 99)
UPDATE units
SET title = 'Kolaborasi Proyek, Izin & Kepemilikan',
    description = 'Kosakata kata kerja berawalan khas dunia kerja Jerman seperti mengajukan, menyetujui, dan menyerahkan berkas. Pelajari cara menyatakan kepemilikan serta alasan dan batas waktu formal secara lugas.'
WHERE id = 'd4000001-0000-4000-8000-000000000029';

UPDATE units
SET title = 'Idiom Kantor & Hubungkan Dua Gagasan',
    description = 'Idiom populer yang sering terdengar di rapat kerja dan diskusi kampus di Jerman. Pelajari cara menimbang dua sisi argumen, pilihan, dan koreksi gagasan secara terstruktur.'
WHERE id = 'd4000001-0000-4000-8000-000000000030';

UPDATE units
SET title = 'Kolokasi Alami, Harapan & Pengandaian',
    description = 'Pasangan kata kerja dan kata benda baku agar bahasa Jerman Anda terdengar alami tanpa terjemahan kaku. Pelajari cara mengungkapkan pengandaian, saran santun, dan penyesalan dengan akurat.'
WHERE id = 'd4000001-0000-4000-8000-000000000031';

UPDATE units
SET title = 'Wawancara Radio, Prediksi & Rencana',
    description = 'Kosakata khas dialog, wawancara narasumber radio, dan pengumuman pada ujian mendengarkan Jerman. Pelajari cara menyampaikan prediksi, janji kerja, dan dugaan logis untuk masa mendatang.'
WHERE id = 'd4000001-0000-4000-8000-000000000032';

UPDATE units
SET title = 'Esai Opini & Nuansa Percakapan Alami',
    description = 'Kata kunci argumen, struktur opini, dan keterkaitan gagasan untuk ujian menulis tingkat menengah. Pelajari penggunaan kata penegas nuansa agar ucapan Anda terdengar hangat, sopan, dan alami.'
WHERE id = 'd4000001-0000-4000-8000-000000000033';

UPDATE units
SET title = 'Ujian Simulasi Kesiapan Bahasa Jerman B1',
    description = 'Evaluasi menyeluruh empat keterampilan membaca, menyimak, menulis, dan berbicara untuk mengukur kesiapan sertifikasi tingkat menengah.'
WHERE id = 'd4000001-0000-4000-8000-000000000034';

-- 2. Goal-based Lesson titles & matching short_title (Units 6-10 + Unit 99, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Ajukan, Setujui & Serahkan Berkas Kerja', short_title = 'Ajukan, Setujui & Serahkan Berkas Kerja' WHERE id = 'd4100001-0000-4000-8000-000000000104';
UPDATE lessons SET title = 'Nyatakan Sebab, Kepemilikan & Tenggat', short_title = 'Nyatakan Sebab, Kepemilikan & Tenggat' WHERE id = 'd4100001-0000-4000-8000-000000000105';
UPDATE lessons SET title = 'Pahami Instruksi Resmi & Tenggat Kerja', short_title = 'Pahami Instruksi Resmi & Tenggat Kerja' WHERE id = 'd4100001-0000-4000-8000-000000000106';
UPDATE lessons SET title = 'Siap Kelola Prosedur & Berkas Kantor', short_title = 'Siap Kelola Prosedur & Berkas Kantor' WHERE id = 'd4100001-0000-4000-8000-000000000107';

UPDATE lessons SET title = 'Pahami Idiom Rapat & Diskusi Kantor', short_title = 'Pahami Idiom Rapat & Diskusi Kantor' WHERE id = 'd4100001-0000-4000-8000-000000000108';
UPDATE lessons SET title = 'Timbang Pilihan, Koreksi & Perbandingan', short_title = 'Timbang Pilihan, Koreksi & Perbandingan' WHERE id = 'd4100001-0000-4000-8000-000000000109';
UPDATE lessons SET title = 'Berdiskusi Pro-Kontra & Buat Kesimpulan', short_title = 'Berdiskusi Pro-Kontra & Buat Kesimpulan' WHERE id = 'd4100001-0000-4000-8000-000000000110';
UPDATE lessons SET title = 'Siap Berargumen dengan Idiom B1', short_title = 'Siap Berargumen dengan Idiom B1' WHERE id = 'd4100001-0000-4000-8000-000000000111';

UPDATE lessons SET title = 'Kuasai Pasangan Kata Kerja & Benda', short_title = 'Kuasai Pasangan Kata Kerja & Benda' WHERE id = 'd4100001-0000-4000-8000-000000000112';
UPDATE lessons SET title = 'Ungkapkan Harapan & Skenario Pengandaian', short_title = 'Ungkapkan Harapan & Skenario Pengandaian' WHERE id = 'd4100001-0000-4000-8000-000000000113';
UPDATE lessons SET title = 'Beri Saran Santun & Bahas Penyesalan', short_title = 'Beri Saran Santun & Bahas Penyesalan' WHERE id = 'd4100001-0000-4000-8000-000000000114';
UPDATE lessons SET title = 'Siap Berandai & Berdiskusi Lebih Alami', short_title = 'Siap Berandai & Berdiskusi Lebih Alami' WHERE id = 'd4100001-0000-4000-8000-000000000115';

UPDATE lessons SET title = 'Ikuti Wawancara & Berita Radio Jerman', short_title = 'Ikuti Wawancara & Berita Radio Jerman' WHERE id = 'd4100001-0000-4000-8000-000000000116';
UPDATE lessons SET title = 'Buat Prediksi, Janji & Dugaan Logis', short_title = 'Buat Prediksi, Janji & Dugaan Logis' WHERE id = 'd4100001-0000-4000-8000-000000000117';
UPDATE lessons SET title = 'Tangkap Maksud Siaran & Beri Komitmen', short_title = 'Tangkap Maksud Siaran & Beri Komitmen' WHERE id = 'd4100001-0000-4000-8000-000000000118';
UPDATE lessons SET title = 'Siap Pahami Radio & Bahas Rencana', short_title = 'Siap Pahami Radio & Bahas Rencana' WHERE id = 'd4100001-0000-4000-8000-000000000119';

UPDATE lessons SET title = 'Susun Sudut Pandang & Alasan Esai', short_title = 'Susun Sudut Pandang & Alasan Esai' WHERE id = 'd4100001-0000-4000-8000-000000000120';
UPDATE lessons SET title = 'Perhalus Ajakan, Tanya & Penegasan', short_title = 'Perhalus Ajakan, Tanya & Penegasan' WHERE id = 'd4100001-0000-4000-8000-000000000121';
UPDATE lessons SET title = 'Bantah Halus & Simpulkan Topik Diskusi', short_title = 'Bantah Halus & Simpulkan Topik Diskusi' WHERE id = 'd4100001-0000-4000-8000-000000000122';
UPDATE lessons SET title = 'Siap Tulis Opini & Debat Menengah', short_title = 'Siap Tulis Opini & Debat Menengah' WHERE id = 'd4100001-0000-4000-8000-000000000123';

UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman B1', short_title = 'Simulasi Ujian Kesiapan Bahasa Jerman B1' WHERE id = 'd4100001-0000-4000-8000-000000000124';

-- 3. Exercise bug fixes (Units 6-10 + Unit 99)
-- U6 L3 #1: audio announces holiday rescheduling, not a staff conversation about renaming files
UPDATE exercises
SET prompt = 'Dengarkan pengumuman perubahan jadwal departemen berikut. Apa isi pengumumannya?'
WHERE id = 'd4200001-0000-4000-8000-000000000864';

-- U6 L3 #3: audio explains bringing original passport to the office appointment, not missing voicemail doc
UPDATE exercises
SET prompt = 'Dengarkan petunjuk petugas mengenai janji temu di kantor instansi. Apa yang wajib dibawa?'
WHERE id = 'd4200001-0000-4000-8000-000000000866';

-- U6 L4 #6: remove distractor giveaway "atau 'di luar'" in prompt & tidy translation slash
UPDATE exercises
SET prompt = 'Pilih preposisi formal yang tepat untuk menyatakan ''berdasarkan / karena'' suatu hal:',
    content = '{"options": ["Aufgrund", "Während", "Trotz", "Außerhalb"], "translation": "Berkat persiapan baik saya, saya bisa menjawab semua pertanyaan saat wawancara kerja.", "sentence_template": "[blank] meiner guten Vorbereitung konnte ich alle Fragen beim Vorstellungsgespräch beantworten."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000877';

-- U7 L4 #5: sync prompt quote with target_translation ('sangat mendidik, melainkan juga menghibur')
UPDATE exercises
SET prompt = 'Susun kalimat dengan ''nicht nur ... sondern auch'': "Kursus itu tidak hanya sangat mendidik, melainkan juga menghibur."'
WHERE id = 'd4200001-0000-4000-8000-000000000908';

-- U8 L2 #6: unify 'aku' -> 'saya' and align prompt & target_translation with 'sehr gern'
UPDATE exercises
SET prompt = 'Susun kalimat pengandaian dengan kata kerja modal: "Seandainya saya punya lebih banyak waktu, saya bisa dengan senang hati membantumu."',
    content = '{"romaji": "/vɛn ɪç meːɐ̯ tsaɪ̯t ˈhɛtə ˈkœntə ɪç diːɐ̯ zeːɐ̯ ɡɛʁn ˈhɛlfn̩/", "tokens": ["konnte", "Wenn ich", "hatte", "mehr Zeit hätte,", "dir sehr gern helfen.", "könnte ich"], "target_translation": "Seandainya saya punya lebih banyak waktu, saya bisa dengan senang hati membantumu."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000925';

-- U8 L2 #7: sync prompt quote with 'beim Meeting' ('tepat waktu di rapat')
UPDATE exercises
SET prompt = 'Susun kalimat pengandaian tanpa ''wenn'' (Inversi): "Seandainya kereta tidak terlambat, kita akan tepat waktu di rapat."'
WHERE id = 'd4200001-0000-4000-8000-000000000926';

-- U8 L4 #5: unify 'aku' -> 'saya' and add missing 'hari ini juga' ('heute noch')
UPDATE exercises
SET prompt = 'Susun kalimat pengandaian berkolokasi ''einen Antrag stellen'': "Seandainya saya di posisimu, hari ini juga saya akan mengajukan permohonan."'
WHERE id = 'd4200001-0000-4000-8000-000000000940';

-- U9 L2 #6: align missing 'semoga' ('hoffentlich') & city spelling 'München'
UPDATE exercises
SET prompt = 'Susun kalimat rencana jangka panjang dalam Futur I: "Tahun depan semoga saya akan berkuliah di München."'
WHERE id = 'd4200001-0000-4000-8000-000000000957';

-- U9 L3 #6: align missing 'kita' ('uns') in prompt quote
UPDATE exercises
SET prompt = 'Susun kalimat dugaan dengan partikel ''bestimmt'' dalam Futur I: "Dia pasti akan segera menelepon kita kembali."'
WHERE id = 'd4200001-0000-4000-8000-000000000965';

-- U10 L2 #6: replace 'kopi' with 'sesuatu' matching 'etwas'
UPDATE exercises
SET prompt = 'Susun kalimat penawaran bantuan hangat memakai partikel ''doch'': "Silakan duduk dulu sebentar dan minumlah sesuatu!"'
WHERE id = 'd4200001-0000-4000-8000-000000000989';

-- U10 L2 #7: sync prompt quote with target_translation ('Kita semua kan tahu bahwa ujian ini tidak mudah.')
UPDATE exercises
SET prompt = 'Susun kalimat memakai partikel ''ja'' untuk fakta yang sudah sama-sama dimaklumi: "Kita semua kan tahu bahwa ujian ini tidak mudah."'
WHERE id = 'd4200001-0000-4000-8000-000000000990';

-- U10 L3 #5: remove answer giveaway "'eigentlich' atau 'ruhig'" in prompt
UPDATE exercises
SET prompt = 'Pilih partikel modal yang tepat untuk memberi izin hangat tanpa rasa sungkan:'
WHERE id = 'd4200001-0000-4000-8000-000000000996';

-- U10 L4 #1: fix Berlin vs München city mismatch between prompt & sentence_template
UPDATE exercises
SET prompt = 'Pilih kata jawaban yang benar saat menjawab pertanyaan negatif ''Warst du wirklich noch nie in München?'':'
WHERE id = 'd4200001-0000-4000-8000-000000001000';

-- U10 L4 #5: sync missing 'dalam keseharian' ('im Alltag') & 'pandangan'
UPDATE exercises
SET prompt = 'Susun kalimat untuk mengakhiri opini tertulis dengan seimbang: "Menurut pandangan saya, setiap topik dalam keseharian selalu memiliki dua sisi."'
WHERE id = 'd4200001-0000-4000-8000-000000001004';

-- U10 L4 #6: remove answer giveaway "('bloß / ja')" in prompt
UPDATE exercises
SET prompt = 'Pilih partikel modal yang membuat peringatan kepada teman terdengar akrab namun tegas:'
WHERE id = 'd4200001-0000-4000-8000-000000001005';

-- U99 #11: align 'saya memiliki ... hari cuti' & 'bepergian' cleanly with target_translation
UPDATE exercises
SET prompt = 'Goethe B1 Schreiben — Susun kalimat pengandaian: "Seandainya saya memiliki lebih banyak hari cuti, saya akan bepergian ke Swiss."'
WHERE id = 'd4200001-0000-4000-8000-000000001018';

COMMIT;
