-- +migrate Down
-- Rollback scalability index migration (000055).

BEGIN;

CREATE INDEX IF NOT EXISTS idx_flashcard_cards_deck_order
    ON public.flashcard_cards USING btree (deck_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_flashcard_decks_lang_order
    ON public.flashcard_decks USING btree (language_code, sort_order);
CREATE INDEX IF NOT EXISTS idx_user_grammar_progress_user
    ON public.user_grammar_progress USING btree (user_id);
CREATE INDEX IF NOT EXISTS idx_user_flashcard_progress_due
    ON public.user_flashcard_progress USING btree (user_id, next_review_at);

DROP INDEX IF EXISTS public.idx_flashcard_decks_lower_slug;
DROP INDEX IF EXISTS public.idx_grammar_points_upper_code;
DROP INDEX IF EXISTS public.idx_flashcard_cards_front_text;
DROP INDEX IF EXISTS public.idx_user_flashcard_progress_user_last_reviewed;

COMMIT;
