-- Rollback Migration 000123: Remove HSK Level 2 curriculum, exam, grammar points, and badge
BEGIN;
DELETE FROM public.units WHERE level_id = 'ba74c69f-02aa-4b97-96ba-b529d95141d5';
DELETE FROM public.grammar_points WHERE level_id = 'ba74c69f-02aa-4b97-96ba-b529d95141d5';
DELETE FROM public.badge_definitions WHERE id = 'hsk2_mastery';
COMMIT;
