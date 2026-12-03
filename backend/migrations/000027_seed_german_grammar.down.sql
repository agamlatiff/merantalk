-- Rollback Migration 000027: Remove CEFR A1-C2 German (de) Grammar Points (60 rows)
BEGIN;

DELETE FROM grammar_points
WHERE id BETWEEN 'd2000001-0000-4000-8000-000000000001'::uuid
             AND 'd2000001-0000-4000-8000-000000000060'::uuid;

COMMIT;
