-- Persistent cross-language script/phonics/Hanzi mastery table.
-- Kept separate from user_kana_progress because kana_characters enforces UNIQUE ("character")
-- across Japanese hiragana/katakana/kanji and restricts script to hiragana/katakana/kanji.
CREATE TABLE IF NOT EXISTS public.user_script_progress (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    language_code character varying(16) NOT NULL,
    category character varying(32) DEFAULT '' NOT NULL,
    symbol character varying(64) NOT NULL,
    practice_count integer DEFAULT 0 NOT NULL CHECK (practice_count >= 0),
    correct_count integer DEFAULT 0 NOT NULL CHECK (correct_count >= 0),
    mastery_score integer DEFAULT 0 NOT NULL CHECK (mastery_score >= 0 AND mastery_score <= 100),
    is_mastered boolean DEFAULT false NOT NULL,
    last_practiced_at timestamp with time zone DEFAULT now() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT user_script_progress_pkey PRIMARY KEY (id),
    CONSTRAINT user_script_progress_user_lang_symbol_key UNIQUE (user_id, language_code, symbol)
);

CREATE INDEX IF NOT EXISTS idx_user_script_progress_user_lang
    ON public.user_script_progress USING btree (user_id, language_code);
