-- Rollback Migration 000126: Remove HSK Level 3 Flashcard Decks & Cards
BEGIN;
DELETE FROM public.flashcard_decks WHERE language_code = 'zh' AND jlpt_level = 'HSK3';
COMMIT;
