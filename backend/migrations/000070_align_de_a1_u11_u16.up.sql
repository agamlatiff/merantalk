-- Migration 000070: Deep pedagogical and German accuracy fixes for German A1 (Units 11-16)
BEGIN;

UPDATE exercises
SET content = '{"options": ["Großeltern", "Tanten", "Eltern", "Geschwister"], "translation": "Saudara kandung", "sentence_template": "Hast du Geschwister? — Ja, ich habe zwei [blank]."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009048';

UPDATE exercises
SET prompt = 'Susun pertanyaan apakah ada lift di gedung:'
WHERE id = 'd4200001-0000-4000-8000-000001000401';

UPDATE exercises
SET prompt = 'Susun pendapat tentang konser musik kemarin:',
    content = '{"romaji": "Hochdeutsch A1", "tokens": ["war", "gestern", "Konzert", "richtig", "toll.", "Das", "ist"], "target_translation": "Konser kemarin benar-benar luar biasa."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000430';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — intonasi alami", "translation": "Di musim semi bunga mekar indah, tetapi di musim dingin sering bersalju.", "display_text": "Im Frühling blühen die Blumen schön, aber im Winter schneit es oft.", "phonetic_breakdown": "Im  Fry-ling  bly-en  di  Blu-men  syoen,  |  a-ber  im  Vin-ter  synait  es  oft."}'::jsonb,
    correct_answer = '{"expected_transcript": "Im Frühling blühen die Blumen schön, aber im Winter schneit es oft."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000443';

UPDATE exercises
SET prompt = 'Susun kalimat mencari mantel musim dingin di toko:'
WHERE id = 'd4200001-0000-4000-8000-000001000451';

UPDATE exercises
SET prompt = 'Tanyakan harga sweter kepada pelayan toko:'
WHERE id = 'd4200001-0000-4000-8000-000001000453';

UPDATE exercises
SET prompt = 'Susun pertanyaan menanyakan pendapat tentang mantel:'
WHERE id = 'd4200001-0000-4000-8000-000001000459';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — intonasi alami", "translation": "Selamat siang, saya ingin membuat janji periksa dengan Ibu Dokter Berg.", "display_text": "Guten Tag, ich möchte bitte einen Termin bei Frau Doktor Berg machen.", "phonetic_breakdown": "Gu-ten  Tak,  |  ikh  moekh-te  bi-te  ai-nen  Ter-min  bai  Frau  Dok-tor  Berk  ma-khen."}'::jsonb,
    correct_answer = '{"expected_transcript": "Guten Tag, ich möchte bitte einen Termin bei Frau Doktor Berg machen."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000490';

COMMIT;
