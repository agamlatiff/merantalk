-- +migrate Up
-- Add missing hot-path B-tree/functional indexes and drop strictly redundant overlapping indexes.

BEGIN;

CREATE INDEX IF NOT EXISTS idx_user_flashcard_progress_user_last_reviewed
    ON public.user_flashcard_progress USING btree (user_id, last_reviewed_at DESC);

CREATE INDEX IF NOT EXISTS idx_flashcard_cards_front_text
    ON public.flashcard_cards USING btree (front_text);

CREATE INDEX IF NOT EXISTS idx_grammar_points_upper_code
    ON public.grammar_points USING btree (UPPER(code));

CREATE INDEX IF NOT EXISTS idx_flashcard_decks_lower_slug
    ON public.flashcard_decks USING btree (LOWER(COALESCE(slug, '')));

-- Drop strictly redundant prefix/duplicate B-tree indexes
DROP INDEX IF EXISTS public.idx_flashcard_cards_deck_order;
DROP INDEX IF EXISTS public.idx_flashcard_decks_lang_order;
DROP INDEX IF EXISTS public.idx_user_grammar_progress_user;
DROP INDEX IF EXISTS public.idx_user_flashcard_progress_due;

COMMIT;
