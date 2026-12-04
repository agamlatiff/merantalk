-- Rollback Migration 000037: Drop chronological flashcard review history logs table
BEGIN;

DROP TABLE IF EXISTS public.user_flashcard_review_logs;

COMMIT;
