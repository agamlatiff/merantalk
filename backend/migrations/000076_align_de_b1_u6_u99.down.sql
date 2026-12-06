-- Revert migration 000076: Restore original German B1 Stage 2 units, lessons, and exercises (Units 6-10 + Unit 99)
BEGIN;

UPDATE units
SET title = 'Verba Prefiks Kerja & Kolaborasi: Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb',
    description = 'Kata kerja berawalan (be-, ver-, er-, ab-, ein-) yang sangat produktif di dunia kerja Jerman. Fokus pola tata bahasa: Menyatakan kepemilikan formal dan menguasai 4 preposisi utama Genitiv yang sangat sering muncul di teks B1–C1.'
WHERE id = 'd4000001-0000-4000-8000-000000000029';

UPDATE units
SET title = 'Partikel Modal & Idiom Harian: Konjungsi Berpasangan (sowohl ... als auch, weder ... noch)',
    description = 'Idiom populer dan frasa berpartikel modal yang sering terdengar di kantor dan kampus Jerman. Fokus pola tata bahasa: Menghubungkan dua gagasan sejajar, pilihan eksklusif, atau konsesi terstruktur agar argumen terdengar matang.'
WHERE id = 'd4000001-0000-4000-8000-000000000030';

UPDATE units
SET title = 'Kolokasi Verba + Nomina: Konjunktiv II untuk Pengandaian (Wenn ich ... hätte/wäre, würde ich ...)',
    description = 'Pasangan kata kerja dan kata benda baku agar bahasa Jermanmu terdengar alami tanpa terjemahan kaku. Fokus pola tata bahasa: Mengungkapkan skenario hipotesis, harapan, dan syarat tidak nyata pada masa kini atau masa depan.'
WHERE id = 'd4000001-0000-4000-8000-000000000031';

UPDATE units
SET title = 'Percakapan & Radio Goethe Hören: Futur I (werden + Infinitiv)',
    description = 'Kosakata khas dialog, wawancara radio, dan pengumuman pada ujian Goethe-Zertifikat B1. Fokus pola tata bahasa: Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, atau dugaan kuat tentang masa kini.'
WHERE id = 'd4000001-0000-4000-8000-000000000032';

UPDATE units
SET title = 'Kosakata Inti Esai & Opini Goethe: Partikel Modal Harian (doch, mal, ja, halt, eben)',
    description = 'Kata kunci argumen, struktur opini, dan kohesi teks untuk ujian menulis Goethe B1. Fokus pola tata bahasa: Menambahkan nuansa keramahan, penekanan, keheranan, atau empati khas percakapan penutur asli Jerman.'
WHERE id = 'd4000001-0000-4000-8000-000000000033';

UPDATE units
SET title = 'Ujian Simulasi Kesiapan Goethe B1 (CEFR B1)',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat B1.'
WHERE id = 'd4000001-0000-4000-8000-000000000034';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Verba Prefiks Kerja & Kolaborasi', short_title = 'Kosakata U6 B1' WHERE id = 'd4100001-0000-4000-8000-000000000104';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb', short_title = 'Pola U6 B1' WHERE id = 'd4100001-0000-4000-8000-000000000105';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Verba Prefiks Kerja & Kolaborasi', short_title = 'Praktik U6 B1' WHERE id = 'd4100001-0000-4000-8000-000000000106';
UPDATE lessons SET title = 'Tes Akhir Unit 6 (B1): Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb', short_title = 'Tes Akhir Unit 6' WHERE id = 'd4100001-0000-4000-8000-000000000107';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Partikel Modal & Idiom Harian', short_title = 'Kosakata U7 B1' WHERE id = 'd4100001-0000-4000-8000-000000000108';
UPDATE lessons SET title = 'Tes Akhir Unit 7 (B1): Konjungsi Berpasangan (sowohl ... als auch)', short_title = 'Pola U7 B1' WHERE id = 'd4100001-0000-4000-8000-000000000109';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Partikel Modal & Idiom Harian', short_title = 'Praktik U7 B1' WHERE id = 'd4100001-0000-4000-8000-000000000110';
UPDATE lessons SET title = 'Tes Akhir Unit 7 (B1): Konjungsi Berpasangan (Zweiteilige Konnektoren', short_title = 'Tes Akhir Unit 7' WHERE id = 'd4100001-0000-4000-8000-000000000111';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kolokasi Verba + Nomina', short_title = 'Kosakata U8 B1' WHERE id = 'd4100001-0000-4000-8000-000000000112';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konjunktiv II untuk Pengandaian (Wenn ich ... hätte/wäre, würde ich ...)', short_title = 'Pola U8 B1' WHERE id = 'd4100001-0000-4000-8000-000000000113';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Kolokasi Verba + Nomina', short_title = 'Praktik U8 B1' WHERE id = 'd4100001-0000-4000-8000-000000000114';
UPDATE lessons SET title = 'Tes Akhir Unit 8 (B1): Konjunktiv II untuk Pengandaian (Wenn ich ... hätte/wäre, würde ich ...)', short_title = 'Tes Akhir Unit 8' WHERE id = 'd4100001-0000-4000-8000-000000000115';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Percakapan & Radio Goethe Hören', short_title = 'Kosakata U9 B1' WHERE id = 'd4100001-0000-4000-8000-000000000116';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas', short_title = 'Pola U9 B1' WHERE id = 'd4100001-0000-4000-8000-000000000117';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Percakapan & Radio Goethe Hören', short_title = 'Praktik U9 B1' WHERE id = 'd4100001-0000-4000-8000-000000000118';
UPDATE lessons SET title = 'Tes Akhir Unit 9 (B1): Futur I (werden + Infinitiv)', short_title = 'Tes Akhir Unit 9' WHERE id = 'd4100001-0000-4000-8000-000000000119';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kosakata Inti Esai & Opini Goethe', short_title = 'Kosakata U10 B1' WHERE id = 'd4100001-0000-4000-8000-000000000120';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Partikel Modal Harian (doch, mal, ja, halt, eben)', short_title = 'Pola U10 B1' WHERE id = 'd4100001-0000-4000-8000-000000000121';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Kosakata Inti Esai & Opini Goethe', short_title = 'Praktik U10 B1' WHERE id = 'd4100001-0000-4000-8000-000000000122';
UPDATE lessons SET title = 'Tes Akhir Unit 10 (B1): Partikel Modal Harian (doch, mal, ja, halt, eben)', short_title = 'Tes Akhir Unit 10' WHERE id = 'd4100001-0000-4000-8000-000000000123';

UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman B1', short_title = 'Ujian Siap B1' WHERE id = 'd4100001-0000-4000-8000-000000000124';

UPDATE exercises
SET prompt = 'Dengarkan percakapan dua staf kantor soal pergantian nama file. Apa isi pengumuman tersebut?'
WHERE id = 'd4200001-0000-4000-8000-000000000864';

UPDATE exercises
SET prompt = 'Dengarkan pesan suara tentang pengajuan visa. Dokumen apa yang kurang?'
WHERE id = 'd4200001-0000-4000-8000-000000000866';

UPDATE exercises
SET prompt = 'Pilih arti preposisi Genitiv yang tepat untuk menyatakan ''berkat / karena alasan positif'' atau ''di luar'':',
    content = '{"options": ["Aufgrund", "Während", "Trotz", "Außerhalb"], "translation": "Berdasarkan / karena persiapan baik saya, saya bisa menjawab semua pertanyaan saat wawancara kerja.", "sentence_template": "[blank] meiner guten Vorbereitung konnte ich alle Fragen beim Vorstellungsgespräch beantworten."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000877';

UPDATE exercises
SET prompt = 'Susun kalimat dengan ''nicht nur ... sondern auch'': "Kursus ini tidak hanya informatif, tetapi juga menyenangkan."'
WHERE id = 'd4200001-0000-4000-8000-000000000908';

UPDATE exercises
SET prompt = 'Susun kalimat pengandaian dengan modal verb Konjunktiv II: "Seandainya aku punya lebih banyak waktu, aku bisa membantu kamu."',
    content = '{"romaji": "/vɛn ɪç meːɐ̯ tsaɪ̯t ˈhɛtə ˈkœntə ɪç diːɐ̯ zeːɐ̯ ɡɛʁn ˈhɛlfn̩/", "tokens": ["konnte", "Wenn ich", "hatte", "mehr Zeit hätte,", "dir sehr gern helfen.", "könnte ich"], "target_translation": "Seandainya saya punya lebih banyak waktu, saya bisa sangat senang membantumu."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000925';

UPDATE exercises
SET prompt = 'Susun kalimat pengandaian tanpa ''wenn'' (Inversi): "Seandainya kereta tidak terlambat, kita sudah di sana."'
WHERE id = 'd4200001-0000-4000-8000-000000000926';

UPDATE exercises
SET prompt = 'Susun kalimat pengandaian berkolokasi ''einen Antrag stellen'': "Seandainya aku jadi kamu, aku akan langsung mengajukan permohonan."'
WHERE id = 'd4200001-0000-4000-8000-000000000940';

UPDATE exercises
SET prompt = 'Susun kalimat rencana jangka panjang dalam Futur I: "Tahun depan saya akan kuliah di Munich."'
WHERE id = 'd4200001-0000-4000-8000-000000000957';

UPDATE exercises
SET prompt = 'Susun kalimat dugaan dengan partikel ''bestimmt'' dalam Futur I: "Dia pasti akan segera menelepon balik."'
WHERE id = 'd4200001-0000-4000-8000-000000000965';

UPDATE exercises
SET prompt = 'Susun kalimat penawaran bantuan hangat memakai partikel ''doch'': "Duduklah sebentar dan minum kopi dulu!"'
WHERE id = 'd4200001-0000-4000-8000-000000000989';

UPDATE exercises
SET prompt = 'Susun kalimat memakai partikel ''ja'' untuk fakta yang sudah sama-sama dimaklumi: "Kita tahu kan bahwa ujian itu sulit."'
WHERE id = 'd4200001-0000-4000-8000-000000000990';

UPDATE exercises
SET prompt = 'Pilih partikel modal ''eigentlich'' atau ''ruhig'' untuk memberi izin tanpa rasa sungkan:'
WHERE id = 'd4200001-0000-4000-8000-000000000996';

UPDATE exercises
SET prompt = 'Pilih kata jawaban yang benar saat menjawab pertanyaan negatif ''Warst du noch nie in Berlin?'':'
WHERE id = 'd4200001-0000-4000-8000-000000001000';

UPDATE exercises
SET prompt = 'Susun kalimat untuk mengakhiri opini tertulis dengan seimbang: "Menurut saya setiap topik selalu punya dua sisi."'
WHERE id = 'd4200001-0000-4000-8000-000000001004';

UPDATE exercises
SET prompt = 'Pilih partikel modal yang membuat peringatan terdengar ramah namun tegas (''bloß / ja''):'
WHERE id = 'd4200001-0000-4000-8000-000000001005';

UPDATE exercises
SET prompt = 'Goethe B1 Schreiben — Susun kalimat pengandaian Konjunktiv II: "Seandainya punya lebih banyak cuti, saya akan pergi ke Swiss."'
WHERE id = 'd4200001-0000-4000-8000-000000001018';

COMMIT;
