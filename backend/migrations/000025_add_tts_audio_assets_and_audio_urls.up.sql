-- Migration 000025: Add tts_audio_assets registry and audio_url columns
-- for permanent cross-device Neural TTS audio playback (AUD-02).
BEGIN;

CREATE TABLE IF NOT EXISTS public.tts_audio_assets (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    content_hash varchar(64) NOT NULL UNIQUE,
    locale varchar(16) NOT NULL,
    voice_id varchar(64) NOT NULL,
    text_preview varchar(160) NOT NULL,
    audio_url text NOT NULL,
    byte_size integer NOT NULL DEFAULT 0 CHECK (byte_size >= 0),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tts_audio_assets_locale_created
    ON public.tts_audio_assets (locale, created_at DESC);

ALTER TABLE public.kana_characters
    ADD COLUMN IF NOT EXISTS audio_url text;

ALTER TABLE public.flashcard_cards
    ADD COLUMN IF NOT EXISTS audio_url text;

COMMIT;
