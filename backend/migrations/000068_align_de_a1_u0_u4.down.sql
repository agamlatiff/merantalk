-- Revert migration 000068
BEGIN;

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — intonasi alami", "translation": "Saya berasal dari Indonesia dan sekarang tinggal di Köln.", "display_text": "Ich komme aus Indonesia und wohne jetzt in Köln.", "phonetic_breakdown": "Ikh  ko-me  aʊ̯s  In-do-ne-sia  |  unt  voo-ne  yetst  in  Koeln."}'::jsonb,
    correct_answer = '{"expected_transcript": "Ich komme aus Indonesia und wohne jetzt in Köln."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000046';

UPDATE exercises
SET content = '{"options": [{"id": "opt_1", "text": "Pembicara kedua merasa senang berkenalan dengan Ibu Becker"}, {"id": "opt_2", "text": "Pembicara kedua tidak mendengar nama Ibu Becker"}, {"id": "opt_3", "text": "Pembicara kedua menolak undangan makan siang"}, {"id": "opt_4", "text": "Pembicara kedua meminta Ibu Becker menulis namanya"}], "audio_text": "Ich heiße Frau Becker. — Freut mich sehr, Frau Becker!"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000035';

UPDATE exercises
SET prompt = 'Susun kalimat rutinitas akhir pekan: "Setiap minggu saya beristirahat di akhir pekan."'
WHERE id = 'd4200001-0000-4000-8000-000000000069';

UPDATE exercises
SET prompt = 'Susun pesanan sepotong kue dan jus apel:'
WHERE id = 'd4200001-0000-4000-8000-000001000103';

UPDATE exercises
SET prompt = 'Pilih bentuk bentuk kata kerja yang benar untuk ''du'' pada kata kerja ''wohnen'':'
WHERE id = 'd4200001-0000-4000-8000-000000000122';

UPDATE exercises
SET prompt = 'Dengarkan percakapan singkat melalui telepon kantor. Mengapa panggilan dialihkan?'
WHERE id = 'd4200001-0000-4000-8000-000000000128';

UPDATE exercises
SET prompt = 'Dengarkan diskusi dua rekan tim di ruang kerja. Siapa yang membaca laporan baru?'
WHERE id = 'd4200001-0000-4000-8000-000000000129';

UPDATE exercises
SET prompt = 'Dengarkan percakapan dua rekan di meja resepsionis. Siapa yang dicari tamu?'
WHERE id = 'd4200001-0000-4000-8000-000000000138';

UPDATE exercises
SET prompt = 'Dengarkan pesan suara tentang perangkat kantor. Apa keluhan pembicara?'
WHERE id = 'd4200001-0000-4000-8000-000000000139';

UPDATE exercises
SET prompt = 'Susun kalimat berita dengan kata kerja: "Apakah kamu naik bus ke kantor hari ini?"'
WHERE id = 'd4200001-0000-4000-8000-000000000140';

UPDATE exercises
SET content = '{"options": ["arbeitet", "arbeitest", "arbeiten", "arbeite"], "translation": "Kalian bekerja di kantor", "sentence_template": "Wie lange [blank] ihr heute noch im Büro?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000144';

UPDATE exercises
SET prompt = 'Dengarkan rekan yang meminjam pulpen dan buku catatan:'
WHERE id = 'd4200001-0000-4000-8000-000001000145';

COMMIT;
