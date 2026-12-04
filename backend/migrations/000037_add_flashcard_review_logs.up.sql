-- Migration 000037: Add chronological flashcard review history logs table
BEGIN;

CREATE TABLE IF NOT EXISTS public.user_flashcard_review_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    card_id UUID NOT NULL REFERENCES public.flashcard_cards(id) ON DELETE CASCADE,
    deck_id UUID NOT NULL REFERENCES public.flashcard_decks(id) ON DELETE CASCADE,
    quality SMALLINT NOT NULL CHECK (quality BETWEEN 0 AND 5),
    interval_days INT NOT NULL DEFAULT 1,
    ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
    next_review_at TIMESTAMPTZ NOT NULL,
    reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_flashcard_review_logs_user_reviewed
    ON public.user_flashcard_review_logs (user_id, reviewed_at DESC);

CREATE INDEX IF NOT EXISTS idx_flashcard_review_logs_user_card
    ON public.user_flashcard_review_logs (user_id, card_id);

COMMIT;
