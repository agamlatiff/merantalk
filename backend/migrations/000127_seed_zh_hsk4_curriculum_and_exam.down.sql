-- Rollback Migration 000127: Remove HSK Level 4 curriculum, exam, grammar points, and badge
BEGIN;
DELETE FROM public.units WHERE level_id = '519a0338-f5c6-4bab-9cb8-ad11cbd4c178';
DELETE FROM public.grammar_points WHERE level_id = '519a0338-f5c6-4bab-9cb8-ad11cbd4c178';
DELETE FROM public.badge_definitions WHERE id = 'hsk4_mastery';
COMMIT;
