-- Migration 000068: Deep pedagogical and consistency fixes for German A1 (Units -1..4)
BEGIN;

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — intonasi alami", "translation": "Saya berasal dari Indonesia dan sekarang tinggal di Köln.", "display_text": "Ich komme aus Indonesien und wohne jetzt in Köln.", "phonetic_breakdown": "Ikh  ko-me  aʊ̯s  In-do-ne-zi-en  |  unt  voo-ne  yetst  in  Koeln."}'::jsonb,
    correct_answer = '{"expected_transcript": "Ich komme aus Indonesien und wohne jetzt in Köln."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000046';

UPDATE exercises
SET content = '{"options": [{"id": "opt_1", "text": "Pembicara kedua merasa senang berkenalan dengan Ibu Becker"}, {"id": "opt_2", "text": "Pembicara kedua tidak mendengar nama Ibu Becker"}, {"id": "opt_3", "text": "Pembicara kedua menolak undangan makan siang"}, {"id": "opt_4", "text": "Pembicara kedua meminta Ibu Becker menulis namanya"}], "audio_text": "Guten Tag, ich bin Frau Becker. — Freut mich sehr, Frau Becker!"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000035';

UPDATE exercises
SET prompt = 'Susun kalimat rutinitas akhir pekan: "Setiap minggu saya tidur lama di akhir pekan."'
WHERE id = 'd4200001-0000-4000-8000-000000000069';

UPDATE exercises
SET prompt = 'Susun pesanan satu jus apel:'
WHERE id = 'd4200001-0000-4000-8000-000001000103';

UPDATE exercises
SET prompt = 'Pilih bentuk kata kerja yang benar untuk ''du'' pada kata kerja ''wohnen'':'
WHERE id = 'd4200001-0000-4000-8000-000000000122';

UPDATE exercises
SET prompt = 'Dengarkan percakapan singkat melalui telepon kantor. Masalah apa yang disampaikan penelepon?'
WHERE id = 'd4200001-0000-4000-8000-000000000128';

UPDATE exercises
SET prompt = 'Dengarkan diskusi dua rekan tim di ruang kerja. Apa yang sedang dilakukan rekan kerja tersebut terhadap laporan baru?'
WHERE id = 'd4200001-0000-4000-8000-000000000129';

UPDATE exercises
SET prompt = 'Dengarkan percakapan singkat di meja resepsionis. Informasi apa yang diberikan tentang atasan mereka?'
WHERE id = 'd4200001-0000-4000-8000-000000000138';

UPDATE exercises
SET prompt = 'Dengarkan pesan suara tentang perangkat kantor. Kabar apa yang disampaikan pembicara?'
WHERE id = 'd4200001-0000-4000-8000-000000000139';

UPDATE exercises
SET prompt = 'Susun kalimat tanya dengan kata kerja: "Apakah kamu naik bus hari ini?"'
WHERE id = 'd4200001-0000-4000-8000-000000000140';

UPDATE exercises
SET content = '{"options": ["arbeitet", "arbeitest", "arbeiten", "arbeite"], "translation": "Berapa lama lagi kalian bekerja di kantor hari ini?", "sentence_template": "Wie lange [blank] ihr heute noch im Büro?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000144';

UPDATE exercises
SET prompt = 'Dengarkan permintaan rekan kerja berikut. Barang apa yang ingin ia pinjam?'
WHERE id = 'd4200001-0000-4000-8000-000001000145';

COMMIT;
