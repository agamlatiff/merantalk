-- Migration 000135: Activate French (fr) track, configure DELF A1 - DALF C2 levels, and seed CEFR mastery badges
BEGIN;

-- 1. Activate French language track
UPDATE public.languages
SET is_active = true,
    name = 'Prancis'
WHERE id = '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6';

-- 2. Configure all 6 French CEFR levels (DELF A1–B2 & DALF C1–C2)
INSERT INTO public.proficiency_levels (
    id,
    language_id,
    code,
    name,
    tier,
    official_exam_name,
    passing_score_percent,
    order_index
) VALUES
    ('05ea0cc2-ebc1-4335-9f4b-3ff2d6c65a81', '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6', 'A1', 'DELF A1 (Découverte)', 'beginner', 'DELF', 60, 1),
    ('2e422340-bdce-40c9-b3fc-df8d40ba192e', '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6', 'A2', 'DELF A2 (Survie)', 'beginner', 'DELF', 60, 2),
    ('41400785-87a0-40d8-b372-377ef20f15d0', '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6', 'B1', 'DELF B1 (Seuil)', 'intermediate', 'DELF', 65, 3),
    ('f5bdc132-2f23-4cc4-ab00-35824aec8e6d', '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6', 'B2', 'DELF B2 (Avancé)', 'intermediate', 'DELF', 65, 4),
    ('77735785-c5b9-47e5-90ed-26b52b98a06d', '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6', 'C1', 'DALF C1 (Autonome)', 'advanced', 'DALF', 70, 5),
    ('f9000001-0000-4000-8000-000000000006', '8954aadd-4c31-44d3-9fa4-af0a8a23aeb6', 'C2', 'DALF C2 (Maîtrise)', 'advanced', 'DALF', 75, 6)
ON CONFLICT (id) DO UPDATE SET
    language_id = EXCLUDED.language_id,
    code = EXCLUDED.code,
    name = EXCLUDED.name,
    tier = EXCLUDED.tier,
    official_exam_name = EXCLUDED.official_exam_name,
    passing_score_percent = EXCLUDED.passing_score_percent,
    order_index = EXCLUDED.order_index;

-- 3. Ensure CEFR mastery badges exist idempotently for readiness exam completion
INSERT INTO public.badge_definitions ("id", "title", "description", "category", "icon", "xp_reward", "created_at") VALUES
    ('a1_mastery', 'Penakluk CEFR A1', 'Meraih skor kelulusan ≥ 60% pada ujian kesiapan tingkat pemula A1 (DELF / Goethe / TOEFL).', 'mastery', 'medal', 250, '2026-12-13T00:00:00+00:00'),
    ('a2_mastery', 'Penakluk CEFR A2', 'Meraih skor kelulusan ≥ 60% pada ujian kesiapan tingkat dasar A2.', 'mastery', 'medal', 350, '2026-12-13T00:00:00+00:00'),
    ('b1_mastery', 'Penakluk CEFR B1', 'Meraih skor kelulusan ≥ 65% pada ujian kesiapan tingkat menengah B1.', 'mastery', 'medal', 400, '2026-12-13T00:00:00+00:00'),
    ('b2_mastery', 'Penakluk CEFR B2', 'Meraih skor kelulusan ≥ 65% pada ujian kesiapan tingkat menengah atas B2.', 'mastery', 'medal', 500, '2026-12-13T00:00:00+00:00'),
    ('c1_mastery', 'Penakluk CEFR C1', 'Meraih skor kelulusan ≥ 70% pada ujian kesiapan tingkat mahir C1.', 'mastery', 'medal', 650, '2026-12-13T00:00:00+00:00'),
    ('c2_mastery', 'Penakluk CEFR C2', 'Meraih skor kelulusan ≥ 75% pada ujian kesiapan tingkat penguasaan tertinggi C2.', 'mastery', 'medal', 800, '2026-12-13T00:00:00+00:00')
ON CONFLICT ("id") DO NOTHING;

COMMIT;
