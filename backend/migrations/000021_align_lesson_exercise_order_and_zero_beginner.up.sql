-- Migration 000021: Align n5-vokal-utama-hiragana exercise order for Micro-Batch pedagogy
-- and relocate misplaced writing_trace exercises (か, き) to n5-konsonan-dasar-hiragana.
BEGIN;

-- 1. Focus lesson title purely on the 5 Hiragana vowels
UPDATE public.lessons
SET title = 'Mengenal & Menulis 5 Vokal Hiragana (A-I-U-E-O)'
WHERE id = 'b0000002-0000-0000-0000-000000000002';

-- 2. Reorder the 13 vowel exercises in n5-vokal-utama-hiragana + relocate か/き & shift n5-konsonan-dasar-hiragana
DO $$
DECLARE
    v_updated_vowels integer := 0;
    v_updated_krow   integer := 0;
BEGIN
    UPDATE public.exercises AS e
    SET order_index = v.new_order
    FROM (VALUES
        -- Batch 1 (あ, い)
        ('d2000001-0000-4000-8000-000000000001'::uuid, 1),
        ('391f7a5b-309f-45fd-9fed-ee7d488f0b6b'::uuid, 2),
        ('d2000001-0000-4000-8000-000000000002'::uuid, 3),
        ('c0000027-0000-0000-0000-010001000007'::uuid, 4),
        -- Batch 2 (う, え, お)
        ('c0000018-0000-0000-0000-000000000001'::uuid, 5),
        ('d2000001-0000-4000-8000-000000000003'::uuid, 6),
        ('69d24ca1-43fc-487a-ae4f-7f72e4aee15b'::uuid, 7),
        ('d2000001-0000-4000-8000-000000000004'::uuid, 8),
        ('d2000001-0000-4000-8000-000000000005'::uuid, 9),
        ('c0000018-0000-0000-0000-000000000002'::uuid, 10),
        -- Full 5-vowel review
        ('c0000027-0000-0000-0000-010001000006'::uuid, 11),
        ('c0000015-0000-0000-0000-000000000001'::uuid, 12),
        ('c0000027-0000-0000-0000-010001000008'::uuid, 13)
    ) AS v(id, new_order)
    WHERE e.id = v.id
      AND e.lesson_id = 'b0000002-0000-0000-0000-000000000002';

    GET DIAGNOSTICS v_updated_vowels = ROW_COUNT;
    IF v_updated_vowels <> 13 THEN
        RAISE EXCEPTION 'Migration 000021 expected 13 vowel exercises updated, got %', v_updated_vowels;
    END IF;

    UPDATE public.exercises AS e
    SET lesson_id   = 'b0000001-0000-0000-0000-000000000008',
        order_index = v.new_order
    FROM (VALUES
        ('2b63ddd7-3031-42e9-a141-fbe7564a073e'::uuid, 1),
        ('d2000001-0000-4000-8000-000000000006'::uuid, 2),
        ('beefe423-7e82-440c-b5d2-450a66771823'::uuid, 3),
        ('b7a5b3ed-131f-48d2-bfc3-a50013a04a3a'::uuid, 4),
        ('c0000018-0000-0000-0000-000000000005'::uuid, 5),
        ('c0000018-0000-0000-0000-000000000006'::uuid, 6),
        ('d2000001-0000-4000-8000-000000000007'::uuid, 7),
        ('c0000027-0000-0000-0000-010005000006'::uuid, 8),
        ('c0000027-0000-0000-0000-010005000007'::uuid, 9),
        ('c0000027-0000-0000-0000-010005000008'::uuid, 10)
    ) AS v(id, new_order)
    WHERE e.id = v.id;

    GET DIAGNOSTICS v_updated_krow = ROW_COUNT;
    IF v_updated_krow <> 10 THEN
        RAISE EXCEPTION 'Migration 000021 expected 10 K-row exercises updated, got %', v_updated_krow;
    END IF;
END $$;

COMMIT;
