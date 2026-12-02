-- Rollback Migration 000025: Drop tts_audio_assets and audio_url columns on kana_characters and flashcard_cards.
BEGIN;

ALTER TABLE public.flashcard_cards
    DROP COLUMN IF EXISTS audio_url;

ALTER TABLE public.kana_characters
    DROP COLUMN IF EXISTS audio_url;

DROP TABLE IF EXISTS public.tts_audio_assets;

COMMIT;
