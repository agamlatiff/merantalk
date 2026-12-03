-- Rollback Migration 000028: Remove German (de) Flashcard Decks & Cards (cascades to flashcard_cards)
BEGIN;

DELETE FROM flashcard_decks
WHERE language_code = 'de'
  AND id BETWEEN 'd3000001-0000-4000-8000-000000000001'::uuid
             AND 'd3000001-0000-4000-8000-000000000060'::uuid;

COMMIT;
