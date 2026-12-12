-- Rollback Migration 000129: Remove HSK Level 5 curriculum, exam, grammar points, and badge
BEGIN;
DELETE FROM public.units WHERE level_id = '78103873-45ab-4c5e-8545-6671ca7f0a57';
DELETE FROM public.grammar_points WHERE level_id = '78103873-45ab-4c5e-8545-6671ca7f0a57';
DELETE FROM public.badge_definitions WHERE id = 'hsk5_mastery';
COMMIT;
