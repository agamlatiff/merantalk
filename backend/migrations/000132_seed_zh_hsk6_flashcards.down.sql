-- Rollback Migration 000132: Remove HSK Level 6 Flashcard Decks & Cards
BEGIN;
DELETE FROM public.flashcard_decks WHERE language_code = 'zh' AND jlpt_level = 'HSK6';
COMMIT;
