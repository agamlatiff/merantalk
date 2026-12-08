-- Smart Mistake Bank active unresolved exercise tracker
CREATE TABLE IF NOT EXISTS public.user_exercise_mistakes (
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    exercise_id uuid NOT NULL REFERENCES public.exercises(id) ON DELETE CASCADE,
    mistake_count integer NOT NULL DEFAULT 1 CHECK (mistake_count >= 1),
    consecutive_correct integer NOT NULL DEFAULT 0 CHECK (consecutive_correct >= 0),
    last_wrong_answer text NOT NULL DEFAULT '',
    last_failed_at timestamp with time zone NOT NULL DEFAULT now(),
    resolved_at timestamp with time zone,
    PRIMARY KEY (user_id, exercise_id)
);

CREATE INDEX IF NOT EXISTS idx_user_exercise_mistakes_active
    ON public.user_exercise_mistakes (user_id, last_failed_at DESC, mistake_count DESC)
    WHERE resolved_at IS NULL;

-- Atomic per-day quota ledger for Free-tier Smart Mistake Bank drills
CREATE TABLE IF NOT EXISTS public.user_mistake_daily_quota (
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    usage_date date NOT NULL,
    used_count integer NOT NULL DEFAULT 0 CHECK (used_count >= 0),
    PRIMARY KEY (user_id, usage_date)
);
