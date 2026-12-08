-- Server-authoritative timed exam sessions & simulation retake history
CREATE TABLE IF NOT EXISTS public.readiness_exam_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    level_id uuid NOT NULL REFERENCES public.proficiency_levels(id) ON DELETE CASCADE,
    mode text NOT NULL DEFAULT 'certification' CHECK (mode IN ('certification', 'mock_retake')),
    question_ids uuid[] NOT NULL,
    duration_seconds integer NOT NULL CHECK (duration_seconds > 0 AND duration_seconds <= 7200),
    started_at timestamp with time zone NOT NULL DEFAULT now(),
    expires_at timestamp with time zone NOT NULL,
    submitted_at timestamp with time zone,
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'submitted', 'expired'))
);

-- At most one active session per user, level, and exam mode so page refreshes resume cleanly without timer resets
CREATE UNIQUE INDEX IF NOT EXISTS idx_readiness_exam_sessions_active
    ON public.readiness_exam_sessions (user_id, level_id, mode)
    WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_readiness_exam_sessions_user_level
    ON public.readiness_exam_sessions (user_id, level_id, started_at DESC);

ALTER TABLE public.readiness_exam_attempts
    ADD COLUMN IF NOT EXISTS session_id uuid REFERENCES public.readiness_exam_sessions(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS mode text NOT NULL DEFAULT 'certification' CHECK (mode IN ('certification', 'mock_retake')),
    ADD COLUMN IF NOT EXISTS duration_seconds integer NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0);

CREATE INDEX IF NOT EXISTS idx_readiness_exam_attempts_history
    ON public.readiness_exam_attempts (user_id, level_id, attempted_at DESC);
