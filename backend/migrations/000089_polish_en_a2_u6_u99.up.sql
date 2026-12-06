-- Stage 2 polish for English (American) A2 Units 6..10 & Unit 99
-- Fixes duplicate sentence_builder tokens (01001829), US English 'last fall' (01001727), prompt alignment (01001857), capitalization, and ellipsis spacing.

BEGIN;

UPDATE exercises SET explanation = 'Gunakan ''Have you + V3 (checked) ... + yet?'' untuk menanyakan progres penyelesaian.' WHERE id = 'e4200001-0000-4000-8000-000000000542';
UPDATE exercises SET explanation = 'Subjek jamak ''interns'' memakai ''Do ... have to + V1?''.' WHERE id = 'e4200001-0000-4000-8000-000000000573';
UPDATE exercises SET explanation = 'Frasa kata kerja ''head out'' sangat lazim dipakai di kantor AS untuk pamit berangkat/pulang secara santun.' WHERE id = 'e4200001-0000-4000-8000-000000000582';
UPDATE exercises SET explanation = 'Kata penghubung ''for'' langsung diikuti kata kerja -ing ''reviewing''!' WHERE id = 'e4200001-0000-4000-8000-000000000639';
UPDATE exercises SET explanation = 'Bagian kalimat waktu masa depan (''When...'') wajib memakai pola rutinitas sehari-hari tunggal ''arrives'', bukan ''will arrive''.' WHERE id = 'e4200001-0000-4000-8000-000000000664';
UPDATE exercises SET explanation = 'Frasa kata kerja ''went off'' untuk alarm berarti ''berbunyi nyaring'', menyela aksi ''While Maya was answering...''.' WHERE id = 'e4200001-0000-4000-8000-000000000668';
UPDATE exercises SET content = '{"options": [{"id": "opt_1", "text": "Ia terkesan dengan tebing merah tinggi di Taman Nasional Zion musim gugur lalu"}, {"id": "opt_2", "text": "Ia belum pernah bepergian keluar kota tempat tinggalnya"}, {"id": "opt_3", "text": "Ia kehilangan kameranya saat mendaki minggu lalu"}], "audio_text": "Noah: Have you ever traveled out west? Maya: Yes! I went to Zion Park last fall — I''ve never seen red cliffs that tall before."}'::jsonb WHERE id = 'e4200001-0000-4000-8000-000001001727';
UPDATE exercises SET content = '{"romaji": "American English A2", "tokens": ["please", "meantime,", "the", "review", "the agenda.", "In", "during"], "target_translation": "Sementara itu, silakan tinjau agenda rapatnya."}'::jsonb, correct_answer = '["In", "the", "meantime,", "please", "review", "the agenda."]'::jsonb WHERE id = 'e4200001-0000-4000-8000-000001001829';
UPDATE exercises SET prompt = 'Perhatikan aturan kata depan setelah ''look forward to'':' WHERE id = 'e4200001-0000-4000-8000-000001001857';

COMMIT;
