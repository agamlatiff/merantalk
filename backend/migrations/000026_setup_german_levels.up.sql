-- Migration 000026: Activate German (de) and configure full 6-level CEFR A1-C2 / Goethe-Zertifikat progression.
BEGIN;

UPDATE languages
SET is_active = true,
    name = 'Jerman'
WHERE id = 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c';

INSERT INTO proficiency_levels (
    id,
    language_id,
    code,
    name,
    tier,
    official_exam_name,
    passing_score_percent,
    order_index
) VALUES
    ('d3829947-c82f-4cd2-a626-98b61e36d4ff', 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c', 'A1', 'Goethe A1 (Start Deutsch 1)', 'beginner', 'Goethe-Zertifikat', 60, 1),
    ('f8410743-c289-4c3c-8216-274c2812f63a', 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c', 'A2', 'Goethe A2 (Start Deutsch 2)', 'beginner', 'Goethe-Zertifikat', 60, 2),
    ('d8f526af-1c4c-4553-8c8e-37e5d39e78b8', 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c', 'B1', 'Goethe B1 (Zertifikat Deutsch)', 'intermediate', 'Goethe-Zertifikat', 65, 3),
    ('336bea77-79f1-463a-95b5-6afba4ed0191', 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c', 'B2', 'Goethe B2 (Beruf & Studium)', 'intermediate', 'Goethe-Zertifikat', 65, 4),
    ('844b428c-2878-47a4-bbfb-2d63ea488fe8', 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c', 'C1', 'Goethe C1 (Akademisch)', 'advanced', 'Goethe-Zertifikat', 70, 5),
    ('d9000001-0000-4000-8000-000000000006', 'f2b394fb-8a3a-46ea-b9a5-a4dfd548210c', 'C2', 'Goethe C2 (GDS)', 'advanced', 'Goethe-Zertifikat', 75, 6)
ON CONFLICT (id) DO UPDATE SET
    language_id = EXCLUDED.language_id,
    code = EXCLUDED.code,
    name = EXCLUDED.name,
    tier = EXCLUDED.tier,
    official_exam_name = EXCLUDED.official_exam_name,
    passing_score_percent = EXCLUDED.passing_score_percent,
    order_index = EXCLUDED.order_index;

COMMIT;
