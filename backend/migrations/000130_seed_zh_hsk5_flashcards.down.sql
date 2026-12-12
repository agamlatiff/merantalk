-- Rollback Migration 000130: Remove HSK Level 5 Flashcard Decks & Cards
BEGIN;
DELETE FROM public.flashcard_decks WHERE language_code = 'zh' AND jlpt_level = 'HSK5';
COMMIT;
