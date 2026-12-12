-- Rollback Migration 000124: Remove HSK Level 2 Flashcard Decks & Cards
BEGIN;
DELETE FROM public.flashcard_decks WHERE language_code = 'zh' AND jlpt_level = 'HSK2';
COMMIT;
