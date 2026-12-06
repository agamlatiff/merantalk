-- Migration 000064: Fix Japanese N4 audio typo, prompt mismatch, and ungrammatical keigo prefix in readiness exam.
BEGIN;

UPDATE public.exercises SET "content" = '{"options": [{"id": "opt_1", "text": "Meminta agar Pak Yamada menelepon balik saat sudah kembali"}, {"id": "opt_2", "text": "Meminta bertemu Pak Yamada hari ini di stasiun"}, {"id": "opt_3", "text": "Meminta membatalkan pesanan minggu ini"}, {"id": "opt_4", "text": "Meminta alamat rumah Pak Yamada"}], "audio_text": "山田様はいらっしゃいませんか。それでは、お戻りになったらお電話をいただけませんか。"}'::jsonb WHERE id = '283609da-85da-4448-96d0-c88b413769bc';
UPDATE public.exercises SET "explanation" = '休める (yasumeru) di sini adalah kata kerja transitif yang berarti "mengistirahatkan" (mata) berpasangan dengan partikel を: 目を休めたほうがいいです.' WHERE id = 'ddec690e-0dbe-4439-910b-68bee2efb035';
UPDATE public.exercises SET "prompt" = 'Lengkapi pengandaian menggunakan kata kerja 当たります (menang undian/lotre): もし宝くじに___、両親に家を建ててあげたいです。' WHERE id = 'ffef84ad-4dd7-429f-9e5f-cf9f3749b242';
UPDATE public.exercises SET "prompt" = '来客（らいきゃく）を案内（あんない）する場面（ばめん）で [blank] に入（はい）る最も丁寧（ていねい）な表現（ひょうげん）を選（えら）んでください：応接室（おうせつしつ）までご___いたします。', "content" = '{"options": ["案内", "質問", "到着", "散歩"], "translation": "Saya akan mengantar Anda sampai ke ruang tamu.", "sentence_template": "応接室までご[blank]いたします。"}'::jsonb, "explanation" = '案内 (annai) adalah kata serapan kanji dua huruf (Kango), sehingga pola Kenjougo memakai awalan ご: ご案内いたします (bukan お案内いたします).' WHERE id = 'd4200001-0000-4000-8000-000001001050';

COMMIT;
