DROP INDEX IF EXISTS public.idx_enrollments_user_target_level;

ALTER TABLE public.user_language_enrollments
    DROP CONSTRAINT IF EXISTS chk_enrollment_goal_purpose,
    DROP COLUMN IF EXISTS target_date,
    DROP COLUMN IF EXISTS target_level_id,
    DROP COLUMN IF EXISTS goal_purpose;
