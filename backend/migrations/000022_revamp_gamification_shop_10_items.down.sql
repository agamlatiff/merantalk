-- Rollback Migration 000022: Revert 10-item shop schema and restore original catalog & coaching_submissions.
BEGIN;

-- 1. Drop cosmetic slots from user_profiles
ALTER TABLE public.user_profiles
    DROP COLUMN IF EXISTS active_frame_id,
    DROP COLUMN IF EXISTS active_title_id;

-- 2. Drop streak repair tracking from user_gamification
ALTER TABLE public.user_gamification
    DROP CONSTRAINT IF EXISTS chk_user_gamification_previous_streak_non_negative,
    DROP COLUMN IF EXISTS previous_streak,
    DROP COLUMN IF EXISTS streak_broken_at;

-- 3. Remove any new activity log types before restoring narrower check constraint
DELETE FROM public.user_activity_logs
WHERE activity_type IN ('streak_repaired', 'pro_trial_activated');

ALTER TABLE public.user_activity_logs DROP CONSTRAINT IF EXISTS user_activity_logs_activity_type_check;
ALTER TABLE public.user_activity_logs
    ADD CONSTRAINT user_activity_logs_activity_type_check CHECK (
        (activity_type)::text = ANY (ARRAY[
            'daily_login'::text,
            'lesson_completed'::text,
            'srs_review_completed'::text,
            'readiness_exam_completed'::text,
            'daily_golden_chest_claim'::text,
            'daily_chest_claimed'::text,
            'quest_completed'::text,
            'daily_vocab_quest_claim'::text,
            'onboarding_completed'::text,
            'badge_unlocked'::text,
            'streak_freeze_consumed'::text,
            'leaderboard_reward_claimed'::text,
            'xp_booster_activated'::text,
            'monthly_badge_claimed'::text
        ])
    );

-- 4. Remove new shop items & inventory references, then drop new columns/indexes on shop_items
DELETE FROM public.user_inventories
WHERE item_id IN (
    'streak-freeze-pack', 'streak-repair', 'xp-booster-30', 'xp-booster-60',
    'pro-trial-pass', 'frame-sakura', 'frame-global-star', 'title-polyglot'
);

DELETE FROM public.shop_items
WHERE id IN (
    'streak-freeze-pack', 'streak-repair', 'xp-booster-30', 'xp-booster-60',
    'pro-trial-pass', 'frame-sakura', 'frame-global-star', 'title-polyglot'
);

DROP INDEX IF EXISTS public.idx_shop_items_cursor;

ALTER TABLE public.shop_items
    DROP CONSTRAINT IF EXISTS shop_items_item_type_check,
    DROP COLUMN IF EXISTS sort_order,
    DROP COLUMN IF EXISTS item_type;

-- 5. Restore original 4 shop_items
INSERT INTO public.shop_items (id, title, subtitle, price_gems, category, badge, is_active)
VALUES
    ('cv-review',      'Kupon Review CV Global',   'Audit CV, Rirekisho/Lebenslauf, dan kesiapan berkas kerja global oleh mentor berpengalaman.',              100, 'career',     'KARIER GLOBAL', true),
    ('mock-interview', 'Akses VIP Mock Interview', 'Simulasi 1-on-1 live interview & Keigo standar perusahaan global berbahasa Jepang/Inggris via Discord.',    150, 'career',     'EKSKLUSIF',     true),
    ('streak-freeze',  'Streak Freeze',            'Perlindungan 1 hari penuh dari pemutusan streak saat Anda berhalangan hadir.',                              20,  'protection', 'POPULER',       true),
    ('xp-booster',     'XP Booster Potion',        'Pengganda 2x XP untuk setiap latihan & kuis selama 15 menit ke depan.',                                     35,  'booster',    'BOOSTER',       true)
ON CONFLICT (id) DO UPDATE SET
    title      = EXCLUDED.title,
    subtitle   = EXCLUDED.subtitle,
    price_gems = EXCLUDED.price_gems,
    category   = EXCLUDED.category,
    badge      = EXCLUDED.badge,
    is_active  = EXCLUDED.is_active;

-- 6. Recreate coaching_submissions table
CREATE TABLE IF NOT EXISTS public.coaching_submissions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    type character varying(50) NOT NULL,
    target_role character varying(120),
    github_url character varying(500),
    resume_url character varying(500),
    discord_handle character varying(100),
    interview_language character varying(50),
    focus_topic character varying(120),
    preferred_time character varying(120),
    notes text,
    status character varying(30) DEFAULT 'pending'::character varying NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT coaching_submissions_pkey PRIMARY KEY (id),
    CONSTRAINT coaching_submissions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_coaching_user_created
    ON public.coaching_submissions USING btree (user_id, created_at DESC);

COMMIT;
