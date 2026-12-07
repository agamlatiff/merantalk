-- Rollback English (en-us) C2 Units 2-5 follow-up polish

BEGIN;

UPDATE exercises
SET prompt = 'Pilih frasa kata penghubung hukum untuk melengkapi klausul pelaksanaan audit:'
WHERE id = 'e5200001-0000-4000-8000-000000000710';
UPDATE exercises
SET prompt = 'Susun kalimat konstruksi absolut berpredikat frasa kata penghubung (*verbless absolute*):'
WHERE id = 'e5200001-0000-4000-8000-000000000752';
UPDATE exercises
SET explanation = 'Idiom baku memakai kata penghubung ''AT face value'' (bukan *''on''* atau *''in''*).'
WHERE id = 'e5200001-0000-4000-8000-000000000804';
UPDATE exercises
SET prompt = 'Pilih to + kata kerja progresif untuk rumor negosiasi korporat yang SEDANG berlangsung minggu ini:'
WHERE id = 'e5200001-0000-4000-8000-000000000810';
UPDATE exercises
SET prompt = 'Pilih to + kata kerja perfek AKTIF untuk subjek pelaku (''Polynesian navigators'') yang berlayar berabad-abad silam:'
WHERE id = 'e5200001-0000-4000-8000-000000000814';
UPDATE exercises
SET prompt = 'Evaluasi Unit 5 — Pilih bentuk to + kata kerja pelaporan untuk lukisan yang diperkirakan DIPALSUKAN pada dekade 1920-an:'
WHERE id = 'e5200001-0000-4000-8000-000000000825';
UPDATE exercises
SET explanation = 'Konstruksi to + kata kerja progresif ''is rumored to be finalizing'' menunjukkan proses yang dikabarkan sedang berlangsung saat ini.'
WHERE id = 'e5200001-0000-4000-8000-000000000831';

COMMIT;
