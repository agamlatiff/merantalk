-- Rollback Migration 000125: Remove HSK Level 3 curriculum, exam, grammar points, and badge
BEGIN;
DELETE FROM public.units WHERE level_id = '6ab46929-480d-4d12-af4a-5dbeededcef7';
DELETE FROM public.grammar_points WHERE level_id = '6ab46929-480d-4d12-af4a-5dbeededcef7';
DELETE FROM public.badge_definitions WHERE id = 'hsk3_mastery';
COMMIT;
