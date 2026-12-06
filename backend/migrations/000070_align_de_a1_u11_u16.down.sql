-- Revert migration 000070
BEGIN;

UPDATE exercises
SET content = '{"options": ["Großeltern", "Tanten", "Eltern", "Geschwister"], "translation": "Saudara kandung", "sentence_template": "Apakah kamu punya saudara kandung? — Ja, ich habe zwei [blank]."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009048';

UPDATE exercises
SET prompt = 'Susun pertanyaan apakah ada lift menuju lantai 4:'
WHERE id = 'd4200001-0000-4000-8000-000001000401';

UPDATE exercises
SET prompt = 'Susun pendapat tentang konser musik kemarin malam:',
    content = '{"romaji": "Hochdeutsch A1", "tokens": ["war", "gestern", "Konzert", "richtig", "toll.", "Das", "ist"], "target_translation": "Konser kemarin malam benar-benar luar biasa."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000430';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — intonasi alami", "translation": "Di musim semi bunga mekar indah, tetapi di musim dingin sering bersalju.", "display_text": "Im Frühling scheinen die Blumen schön, aber im Winter schneit es oft.", "phonetic_breakdown": "Im  Fry-ling  syai-nen  di  Blu-men  syoen,  |  a-ber  im  Vin-ter  synait  es  oft."}'::jsonb,
    correct_answer = '{"expected_transcript": "Im Frühling scheinen die Blumen schön, aber im Winter schneit es oft."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000443';

UPDATE exercises
SET prompt = 'Susun kalimat mencari jas hujan di toko:'
WHERE id = 'd4200001-0000-4000-8000-000001000451';

UPDATE exercises
SET prompt = 'Tanyakan harga dan ukuran jaket kepada pelayan toko:'
WHERE id = 'd4200001-0000-4000-8000-000001000453';

UPDATE exercises
SET prompt = 'Susun pertanyaan apakah mantel pas dipakai:'
WHERE id = 'd4200001-0000-4000-8000-000001000459';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — intonasi alami", "translation": "Selamat siang, saya ingin membuat janji periksa dengan Ibu Dokter Berg.", "display_text": "Guten Tag, ich möchte bitte einen Termin bei Frau Doktor Berg.", "phonetic_breakdown": "Gu-ten  Tak,  |  ikh  moekh-te  bi-te  ai-nen  Ter-min  bai  Frau  Dok-tor  Berk."}'::jsonb,
    correct_answer = '{"expected_transcript": "Guten Tag, ich möchte bitte einen Termin bei Frau Doktor Berg."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000490';

COMMIT;
