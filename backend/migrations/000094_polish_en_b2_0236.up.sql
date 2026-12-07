-- Polish EN-US B2 exercise 0236 explanation wording
BEGIN;

UPDATE exercises
SET
    explanation = 'Ejaan Amerika standar memakai satu huruf ''l'' pada ''canceled'', dalam struktur bagian kalimat ringkas ''unless canceled''.'
WHERE id = 'e5200001-0000-4000-8000-000000000236';

COMMIT;
