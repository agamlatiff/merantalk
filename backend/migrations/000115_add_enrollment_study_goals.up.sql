-- Add per-language study goal tracking columns to user_language_enrollments
ALTER TABLE public.user_language_enrollments
    ADD COLUMN IF NOT EXISTS goal_purpose varchar(40),
    ADD COLUMN IF NOT EXISTS target_level_id uuid REFERENCES public.proficiency_levels(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS target_date date;

ALTER TABLE public.user_language_enrollments
    DROP CONSTRAINT IF EXISTS chk_enrollment_goal_purpose;

ALTER TABLE public.user_language_enrollments
    ADD CONSTRAINT chk_enrollment_goal_purpose
    CHECK (
        goal_purpose IS NULL
        OR goal_purpose IN ('career_abroad', 'certification', 'study_scholarship', 'daily_fluency')
    );

CREATE INDEX IF NOT EXISTS idx_enrollments_user_target_level
    ON public.user_language_enrollments (user_id, target_level_id)
    WHERE target_level_id IS NOT NULL;
