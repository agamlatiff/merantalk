-- Rollback Migration 000024: Drop payment_transactions and restore idx_user_flashcard_progress_due.
BEGIN;

DROP TABLE IF EXISTS public.payment_transactions;

CREATE INDEX IF NOT EXISTS idx_user_flashcard_progress_due
    ON public.user_flashcard_progress USING btree (user_id, next_review_at);

COMMIT;
