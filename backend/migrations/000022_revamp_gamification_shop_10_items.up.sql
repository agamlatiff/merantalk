-- Migration 000022: Remove coaching items/table, extend schema for 10 automated shop items,
-- keyset pagination, streak repair tracking, and equippable cosmetics.
BEGIN;

-- 1. Permanently remove legacy coaching items and table
DELETE FROM public.user_inventories WHERE item_id IN ('cv-review', 'mock-interview');
DELETE FROM public.shop_items WHERE id IN ('cv-review', 'mock-interview');
DROP TABLE IF EXISTS public.coaching_submissions;

-- 2. Extend shop_items for deterministic keyset pagination & item types
ALTER TABLE public.shop_items
    ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS item_type character varying(24) NOT NULL DEFAULT 'consumable';

ALTER TABLE public.shop_items DROP CONSTRAINT IF EXISTS shop_items_item_type_check;
ALTER TABLE public.shop_items
    ADD CONSTRAINT shop_items_item_type_check CHECK (item_type IN ('consumable', 'instant', 'cosmetic'));

CREATE INDEX IF NOT EXISTS idx_shop_items_cursor
    ON public.shop_items (is_active, category, sort_order ASC, id ASC);

-- 3. Extend user_activity_logs activity_type check constraint for streak repair & pro trial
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
            'monthly_badge_claimed'::text,
            'streak_repaired'::text,
            'pro_trial_activated'::text
        ])
    );

-- 4. Track broken streaks on user_gamification for 48-hour Streak Repair
ALTER TABLE public.user_gamification
    ADD COLUMN IF NOT EXISTS previous_streak integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS streak_broken_at timestamp with time zone;

ALTER TABLE public.user_gamification DROP CONSTRAINT IF EXISTS chk_user_gamification_previous_streak_non_negative;
ALTER TABLE public.user_gamification
    ADD CONSTRAINT chk_user_gamification_previous_streak_non_negative CHECK (previous_streak >= 0);

-- 5. Add equippable cosmetic slots on user_profiles (FK to shop_items)
ALTER TABLE public.user_profiles
    ADD COLUMN IF NOT EXISTS active_frame_id character varying(50) REFERENCES public.shop_items(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS active_title_id character varying(50) REFERENCES public.shop_items(id) ON DELETE SET NULL;

-- 6. Seed exact 10 automated language-learning shop items
INSERT INTO public.shop_items (id, title, subtitle, price_gems, category, badge, is_active, sort_order, item_type)
VALUES
    ('streak-freeze',      'Streak Freeze (1 Hari)',      'Perlindungan otomatis 1 hari penuh agar streak belajarmu tidak putus saat berhalangan hadir.',                       20,  'protection', 'POPULER',   true, 1,  'consumable'),
    ('streak-freeze-pack', 'Paket 3x Streak Freeze',      'Langsung tambahkan +3 stok Streak Freeze ke tas perlengkapanmu dengan hemat 10 Gems.',                                 50,  'protection', 'HEMAT 10',  true, 2,  'consumable'),
    ('streak-repair',      'Pulihkan Streak',             'Kembalikan streak belajarmu yang baru saja terputus dalam 48 jam terakhir secara instan.',                               60,  'protection', 'INSTAN',    true, 3,  'instant'),
    ('xp-booster',         'XP Booster 2x (15 Menit)',    'Gandakan 2x perolehan XP di setiap latihan dan kuis selama 15 menit setelah diaktifkan.',                              35,  'booster',    'BOOSTER',   true, 4,  'consumable'),
    ('xp-booster-30',      'XP Booster 2x (30 Menit)',    'Gandakan 2x perolehan XP di setiap latihan dan kuis selama 30 menit untuk sesi belajar lebih panjang.',                60,  'booster',    '2X XP',     true, 5,  'consumable'),
    ('xp-booster-60',      'XP Booster 2x (60 Menit)',    'Gandakan 2x perolehan XP selama 1 jam penuh — cocok untuk maraton latihan dan target liga mingguan.',                  100, 'booster',    'MARATON',   true, 6,  'consumable'),
    ('pro-trial-pass',     'Tiket Coba Pro 24 Jam',       'Buka penuh seluruh materi Pro (N2–N1, B2–C2) dan bebas lompat unit selama 24 jam secara instan.',                      120, 'access',     'AKSES PRO', true, 7,  'instant'),
    ('frame-sakura',       'Bingkai Sakura Emas',         'Bingkai avatar gradien emas-pink sakura eksklusif yang tampil di profil, bilah atas, dan Papan Peringkat.',              80,  'cosmetic',   'KOSMETIK',  true, 8,  'cosmetic'),
    ('frame-global-star',  'Bingkai Bintang Biru',        'Bingkai avatar gradien biru royal-cyan berbintang yang tampil di profil, bilah atas, dan Papan Peringkat.',              80,  'cosmetic',   'KOSMETIK',  true, 9,  'cosmetic'),
    ('title-polyglot',     'Gelar "Penjelajah Bahasa"',   'Lencana gelar permanen "Penjelajah Bahasa" yang tampil di bawah namamu pada profil dan Papan Peringkat.',              120, 'cosmetic',   'GELAR',     true, 10, 'cosmetic')
ON CONFLICT (id) DO UPDATE SET
    title      = EXCLUDED.title,
    subtitle   = EXCLUDED.subtitle,
    price_gems = EXCLUDED.price_gems,
    category   = EXCLUDED.category,
    badge      = EXCLUDED.badge,
    is_active  = EXCLUDED.is_active,
    sort_order = EXCLUDED.sort_order,
    item_type  = EXCLUDED.item_type;

COMMIT;
