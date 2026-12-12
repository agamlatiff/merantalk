-- Rollback Migration 000131: Remove HSK Level 6 curriculum, exam, grammar points, and badge
BEGIN;
DELETE FROM public.units WHERE level_id = '40017629-0c51-4d2c-991f-3e305ce13264';
DELETE FROM public.grammar_points WHERE level_id = '40017629-0c51-4d2c-991f-3e305ce13264';
DELETE FROM public.badge_definitions WHERE id = 'hsk6_mastery';
COMMIT;
