-- Rollback Migration 000043: Restore pre-000043 A1 grammar guides, units, lesson titles, and listening prompts
BEGIN;

UPDATE grammar_points
SET learning_guide = jsonb_set(jsonb_set(learning_guide, '{breakdowns}', '[]'::jsonb), '{quiz}', '[]'::jsonb)
WHERE id IN (
  'd2000001-0000-4000-8000-000000000061',
  'd2000001-0000-4000-8000-000000000062',
  'd2000001-0000-4000-8000-000000000063',
  'd2000001-0000-4000-8000-000000000064',
  'd2000001-0000-4000-8000-000000000065',
  'd2000001-0000-4000-8000-000000000066',
  'd2000001-0000-4000-8000-000000000067',
  'd2000001-0000-4000-8000-000000000068',
  'd2000001-0000-4000-8000-000000000069',
  'd2000001-0000-4000-8000-000000000070',
  'd2000001-0000-4000-8000-000000000071',
  'd2000001-0000-4000-8000-000000000072',
  'd2000001-0000-4000-8000-000000000073',
  'd2000001-0000-4000-8000-000000000074'
);

UPDATE units SET title = 'Sapaan & Perkenalan Dasar: Kata Kerja sein & haben' WHERE id = 'd4000001-0000-4000-8000-000000000002';
UPDATE units SET title = 'Tubuh, Kesehatan & Janji Dokter Dasar: war / hatte & weh tun', description = 'Kosakata bagian tubuh, keluhan sakit sederhana, dan janji temu dokter. Fokus pola: bentuk lampau singkat ''war'' (adalah) dan ''hatte'' (punya) serta ungkapan ''Mir tut ... weh''.' WHERE id = 'd4000001-0000-4000-8000-000000000040';

UPDATE lessons SET title = 'Kenali Bunyi Huruf Ä, Ö, Ü & ß', short_title = 'Kenali Bunyi Huruf Ä, Ö, Ü & ß' WHERE id = 'd4100001-0000-4000-8000-000000000000';
UPDATE lessons SET title = 'Mengungkapkan Hal yang Bisa & Harus Kamu Lakukan', short_title = 'Mengungkapkan Hal yang Bisa & Harus Kamu Lakukan' WHERE id = 'd4100001-0000-4000-8000-000000000027';

UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id IN (
  'd4200001-0000-4000-8000-000000009030',
  'd4200001-0000-4000-8000-000000009062',
  'd4200001-0000-4000-8000-000000009158',
  'd4200001-0000-4000-8000-000000009190'
);

COMMIT;
