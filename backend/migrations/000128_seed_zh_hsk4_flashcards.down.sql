-- Rollback Migration 000128: Remove HSK Level 4 Flashcard Decks & Cards
BEGIN;
DELETE FROM public.flashcard_decks WHERE language_code = 'zh' AND jlpt_level = 'HSK4';
COMMIT;
