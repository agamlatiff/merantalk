-- Rollback Migration 000026: Revert German (de) to inactive 5-level baseline from 000002.
BEGIN;

UPDATE user_language_enrollments
SET current_level_id = '844b428c-2878-47a4-bbfb-2d63ea488fe8'
WHERE current_level_id = 'd9000001-0000-4000-8000-000000000006';

UPDATE readiness_exam_attempts
SET level_id = '844b428c-2878-47a4-bbfb-2d63ea488fe8'
WHERE level_id = 'd9000001-0000-4000-8000-000000000006';

DELETE FROM proficiency_levels
WHERE id = 'd9000001-0000-4000-8000-000000000006';

UPDATE proficiency_levels SET passing_score_percent = 60 WHERE id = 'd8f526af-1c4c-4553-8c8e-37e5d39e78b8';
UPDATE proficiency_levels SET name = 'Goethe B2', passing_score_percent = 60 WHERE id = '336bea77-79f1-463a-95b5-6afba4ed0191';
UPDATE proficiency_levels SET name = 'Goethe C1', passing_score_percent = 60 WHERE id = '844b428c-2878-47a4-bbfb-2d63ea488fe8';

UPDATE languages
SET is_active = false
WHERE id = 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c';

COMMIT;
