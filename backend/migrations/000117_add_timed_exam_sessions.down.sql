DROP INDEX IF EXISTS public.idx_readiness_exam_attempts_history;

ALTER TABLE public.readiness_exam_attempts
    DROP COLUMN IF EXISTS duration_seconds,
    DROP COLUMN IF EXISTS mode,
    DROP COLUMN IF EXISTS session_id;

DROP INDEX IF EXISTS public.idx_readiness_exam_sessions_user_level;
DROP INDEX IF EXISTS public.idx_readiness_exam_sessions_active;
DROP TABLE IF EXISTS public.readiness_exam_sessions;
