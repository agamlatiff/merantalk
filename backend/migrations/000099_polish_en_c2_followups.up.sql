-- Follow-up polish for English (en-us) C2 Units 2-5 terminology
-- Aligns preposition terminology ('kata depan') and progressive/perfect infinitive notation.

BEGIN;

UPDATE exercises
SET prompt = 'Pilih frasa kata depan hukum untuk melengkapi klausul pelaksanaan audit:'
WHERE id = 'e5200001-0000-4000-8000-000000000710';
UPDATE exercises
SET prompt = 'Susun kalimat konstruksi absolut berpredikat frasa kata depan (*verbless absolute*):'
WHERE id = 'e5200001-0000-4000-8000-000000000752';
UPDATE exercises
SET explanation = 'Idiom baku memakai kata depan ''AT face value'' (bukan *''on''* atau *''in''*).'
WHERE id = 'e5200001-0000-4000-8000-000000000804';
UPDATE exercises
SET prompt = 'Pilih konstruksi ''to be + V-ing'' untuk rumor negosiasi korporat yang SEDANG berlangsung minggu ini:'
WHERE id = 'e5200001-0000-4000-8000-000000000810';
UPDATE exercises
SET prompt = 'Pilih konstruksi ''to have + V3'' AKTIF untuk subjek pelaku (''Polynesian navigators'') yang berlayar berabad-abad silam:'
WHERE id = 'e5200001-0000-4000-8000-000000000814';
UPDATE exercises
SET prompt = 'Evaluasi Unit 5 — Pilih bentuk pelaporan ''to have been + V3'' untuk lukisan yang diperkirakan DIPALSUKAN pada dekade 1920-an:'
WHERE id = 'e5200001-0000-4000-8000-000000000825';
UPDATE exercises
SET explanation = 'Konstruksi ''to be + V-ing'' (''is rumored to be finalizing'') menunjukkan proses yang dikabarkan sedang berlangsung saat ini.'
WHERE id = 'e5200001-0000-4000-8000-000000000831';

COMMIT;
