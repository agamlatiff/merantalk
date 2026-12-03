-- Rollback Migration 000033: Remove German (de) A1 Opening Unit 0 & Lesson 0 (de-a1-u0-huruf-bunyi)
BEGIN;

DELETE FROM exercises WHERE lesson_id = 'd4100001-0000-4000-8000-000000000000';
DELETE FROM lessons WHERE id = 'd4100001-0000-4000-8000-000000000000';
DELETE FROM units WHERE id = 'd4000001-0000-4000-8000-000000000000';

COMMIT;
