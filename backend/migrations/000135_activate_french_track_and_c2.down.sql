-- Rollback Migration 000135: Deactivate French (fr) track and remove DELF C2 & CEFR mastery badges
BEGIN;

DELETE FROM public.proficiency_levels
WHERE id = 'f9000001-0000-4000-8000-000000000006';

UPDATE public.proficiency_levels
SET passing_score_percent = 60
WHERE id IN (
    '41400785-87a0-40d8-b372-377ef20f15d0',
    'f5bdc132-2f23-4cc4-ab00-35824aec8e6d',
    '77735785-c5b9-47e5-90ed-26b52b98a06d'
);

UPDATE public.languages
SET is_active = false
WHERE id = '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6';

DELETE FROM public.badge_definitions
WHERE id IN ('a1_mastery', 'a2_mastery', 'b1_mastery', 'b2_mastery', 'c1_mastery', 'c2_mastery');

COMMIT;
