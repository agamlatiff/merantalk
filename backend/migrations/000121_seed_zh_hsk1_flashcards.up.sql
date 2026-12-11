-- Migration 000121: Seed Mandarin (zh) HSK 1 Flashcards (40 Decks, 600 Cards)
BEGIN;

INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000001', 'zh', 'Sapaan & Kesantunan Dasar HSK 1', 'Ungkapan menyapa ramah, berterima kasih, meminta maaf, dan berpamitan sehari-hari.', 'daily', 'hand-waving', 'emerald', 'HSK1', 1, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-01-sapaan'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000001', 'c3000001-0000-4000-8000-000000000001', '你好', 'nǐ hǎo • Contoh: 老师，你好！(Halo, Guru!)', 'Halo', 'Ungkapan', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000002', 'c3000001-0000-4000-8000-000000000001', '您好', 'nín hǎo • Contoh: 王先生，您好！(Halo Pak Wang!)', 'Halo (sopan / hormat)', 'Ungkapan', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000003', 'c3000001-0000-4000-8000-000000000001', '早上好', 'zǎoshang hǎo • Contoh: 大家早上好！(Selamat pagi semuanya!)', 'Selamat pagi', 'Ungkapan', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000004', 'c3000001-0000-4000-8000-000000000001', '晚上好', 'wǎnshang hǎo • Contoh: 朋友，晚上好！(Selamat malam!)', 'Selamat malam', 'Ungkapan', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000005', 'c3000001-0000-4000-8000-000000000001', '晚安', 'wǎnān • Contoh: 妈妈，晚安！(Selamat tidur, Bu!)', 'Selamat tidur / malam', 'Ungkapan', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000006', 'c3000001-0000-4000-8000-000000000001', '谢谢', 'xièxie • Contoh: 谢谢你的茶。(Terima kasih tehnya.)', 'Terima kasih', 'Ungkapan', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000007', 'c3000001-0000-4000-8000-000000000001', '不客气', 'bú kèqi • Contoh: 不客气，小事。(Sama-sama, hal kecil.)', 'Sama-sama / jangan sungkan', 'Ungkapan', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000008', 'c3000001-0000-4000-8000-000000000001', '对不起', 'duìbuqǐ • Contoh: 对不起，我迟到了。(Maaf saya telat.)', 'Mohon maaf', 'Ungkapan', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000009', 'c3000001-0000-4000-8000-000000000001', '没关系', 'méi guānxi • Contoh: 没关系，请坐。(Tidak apa-apa, duduklah.)', 'Tidak apa-apa', 'Ungkapan', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000010', 'c3000001-0000-4000-8000-000000000001', '再见', 'zàijiàn • Contoh: 明天再见！(Sampai jumpa besok!)', 'Sampai jumpa', 'Ungkapan', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000011', 'c3000001-0000-4000-8000-000000000001', '请问', 'qǐngwèn • Contoh: 请问您贵姓？(Permisi tanya marga?)', 'Permisi tanya', 'Ungkapan', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000012', 'c3000001-0000-4000-8000-000000000001', '不好意思', 'bù hǎoyìsi • Contoh: 不好意思打扰了。(Maaf mengganggu.)', 'Maaf / permisi (canggung)', 'Ungkapan', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000013', 'c3000001-0000-4000-8000-000000000001', '请进', 'qǐng jìn • Contoh: 欢迎，请进！(Selamat datang, masuk!)', 'Silakan masuk', 'Ungkapan', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000014', 'c3000001-0000-4000-8000-000000000001', '请坐', 'qǐng zuò • Contoh: 您请坐这儿。(Silakan duduk sini.)', 'Silakan duduk', 'Ungkapan', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000015', 'c3000001-0000-4000-8000-000000000001', '慢走', 'màn zǒu • Contoh: 谢谢来玩，慢走！(Hati-hati di jalan.)', 'Hati-hati di jalan (pamitan)', 'Ungkapan', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000002', 'zh', 'Kata Ganti Orang & Penunjuk HSK 1', 'Menguasai pelaku tunggal, jamak, penunjuk dekat-jauh, dan kepemilikan dalam percakapan.', 'daily', 'cards', 'blue', 'HSK1', 2, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-02-kata-ganti'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000016', 'c3000001-0000-4000-8000-000000000002', '我', 'wǒ • Contoh: 我是学生。(Saya pelajar.)', 'Saya / aku', 'Kata Ganti', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000017', 'c3000001-0000-4000-8000-000000000002', '你', 'nǐ • Contoh: 你好吗？(Apa kabarmu?)', 'Kamu', 'Kata Ganti', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000018', 'c3000001-0000-4000-8000-000000000002', '您', 'nín • Contoh: 请问您是王老师吗？(Apakah Anda Guru Wang?)', 'Anda (bentuk hormat)', 'Kata Ganti', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000019', 'c3000001-0000-4000-8000-000000000002', '他', 'tā • Contoh: 他是我哥哥。(Dia kakak saya.)', 'Dia (laki-laki)', 'Kata Ganti', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000020', 'c3000001-0000-4000-8000-000000000002', '她', 'tā • Contoh: 她是医生。(Dia dokter.)', 'Dia (perempuan)', 'Kata Ganti', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000021', 'c3000001-0000-4000-8000-000000000002', '我们', 'wǒmen • Contoh: 我们是好朋友。(Kami teman baik.)', 'Kami / kita', 'Kata Ganti', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000022', 'c3000001-0000-4000-8000-000000000002', '你们', 'nǐmen • Contoh: 你们去哪儿？(Kalian pergi ke mana?)', 'Kalian', 'Kata Ganti', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000023', 'c3000001-0000-4000-8000-000000000002', '他们', 'tāmen • Contoh: 他们都来了。(Mereka semua datang.)', 'Mereka', 'Kata Ganti', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000024', 'c3000001-0000-4000-8000-000000000002', '大家', 'dàjiā • Contoh: 大家好！(Halo semuanya!)', 'Semuanya / hadirin', 'Kata Ganti', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000025', 'c3000001-0000-4000-8000-000000000002', '这', 'zhè • Contoh: 这是我的书。(Ini buku saya.)', 'Ini', 'Kata Tunjuk', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000026', 'c3000001-0000-4000-8000-000000000002', '那', 'nà • Contoh: 那是我爸爸。(Itu ayah saya.)', 'Itu', 'Kata Tunjuk', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000027', 'c3000001-0000-4000-8000-000000000002', '这儿', 'zhèr • Contoh: 请坐这儿。(Silakan duduk sini.)', 'Di sini', 'Kata Tunjuk', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000028', 'c3000001-0000-4000-8000-000000000002', '那儿', 'nàr • Contoh: 医院在那儿。(Rumah sakit di sana.)', 'Di sana', 'Kata Tunjuk', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000029', 'c3000001-0000-4000-8000-000000000002', '自己', 'zìjǐ • Contoh: 我自己做饭。(Saya masak sendiri.)', 'Diri sendiri', 'Kata Ganti', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000030', 'c3000001-0000-4000-8000-000000000002', '别人', 'biérén • Contoh: 帮助别人很快乐。(Menolong orang lain senang.)', 'Orang lain', 'Kata Ganti', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000003', 'zh', 'Angka 0–100 & Bilangan Harian HSK 1', 'Menyebutkan angka dasar 0 hingga ribuan serta perbedaan 二 dan 两 untuk berhitung.', 'daily', 'clock', 'amber', 'HSK1', 3, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-03-angka-1-100'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000031', 'c3000001-0000-4000-8000-000000000003', '零', 'líng • Contoh: 三点零五分。(Jam 3 lewat 5 menit.)', 'Nol (0)', 'Angka & Takaran', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000032', 'c3000001-0000-4000-8000-000000000003', '一', 'yī • Contoh: 一共十块钱。(Total sepuluh Yuan.)', 'Satu (1)', 'Angka & Takaran', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000033', 'c3000001-0000-4000-8000-000000000003', '二', 'èr • Contoh: 二月八号。(Tanggal 8 Februari.)', 'Dua (2 — berhitung)', 'Angka & Takaran', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000034', 'c3000001-0000-4000-8000-000000000003', '两', 'liǎng • Contoh: 两个人。(Dua orang.)', 'Dua (2 — sebelum satuan)', 'Angka & Takaran', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000035', 'c3000001-0000-4000-8000-000000000003', '三', 'sān • Contoh: 三本书。(Tiga buku.)', 'Tiga (3)', 'Angka & Takaran', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000036', 'c3000001-0000-4000-8000-000000000003', '四', 'sì • Contoh: 四口人。(Empat anggota keluarga.)', 'Empat (4)', 'Angka & Takaran', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000037', 'c3000001-0000-4000-8000-000000000003', '五', 'wǔ • Contoh: 五个苹果。(Lima apel.)', 'Lima (5)', 'Angka & Takaran', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000038', 'c3000001-0000-4000-8000-000000000003', '六', 'liù • Contoh: 六点半。(Jam 6.30.)', 'Enam (6)', 'Angka & Takaran', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000039', 'c3000001-0000-4000-8000-000000000003', '七', 'qī • Contoh: 七月去旅游。(Bulan Juli berwisata.)', 'Tujuh (7)', 'Angka & Takaran', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000040', 'c3000001-0000-4000-8000-000000000003', '八', 'bā • Contoh: 八点上课。(Jam delapan masuk kelas.)', 'Delapan (8)', 'Angka & Takaran', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000041', 'c3000001-0000-4000-8000-000000000003', '九', 'jiǔ • Contoh: 九十九块。(Sembilan puluh sembilan Yuan.)', 'Sembilan (9)', 'Angka & Takaran', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000042', 'c3000001-0000-4000-8000-000000000003', '十', 'shí • Contoh: 十月一号。(Tanggal 1 Oktober.)', 'Sepuluh (10)', 'Angka & Takaran', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000043', 'c3000001-0000-4000-8000-000000000003', '百', 'bǎi • Contoh: 一百个汉字。(Seratus Hanzi.)', 'Ratus (100)', 'Angka & Takaran', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000044', 'c3000001-0000-4000-8000-000000000003', '千', 'qiān • Contoh: 两千块钱。(Dua ribu Yuan.)', 'Ribu (1.000)', 'Angka & Takaran', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000045', 'c3000001-0000-4000-8000-000000000003', '万', 'wàn • Contoh: 一万人。(Sepuluh ribu orang.)', 'Sepuluh ribu (10.000)', 'Angka & Takaran', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000004', 'zh', 'Anggota Keluarga & Kerabat Dekat HSK 1', 'Kosakata orang tua, saudara kandung, anak, dan pasangan di lingkungan keluarga.', 'daily', 'hand-waving', 'rose', 'HSK1', 4, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-04-keluarga'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000046', 'c3000001-0000-4000-8000-000000000004', '家', 'jiā • Contoh: 我回家了。(Saya pulang ke rumah.)', 'Rumah / keluarga', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000047', 'c3000001-0000-4000-8000-000000000004', '爸爸', 'bàba • Contoh: 我爸爸是老师。(Ayah saya guru.)', 'Ayah', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000048', 'c3000001-0000-4000-8000-000000000004', '妈妈', 'māma • Contoh: 妈妈做饭很好吃。(Masakan ibu enak.)', 'Ibu', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000049', 'c3000001-0000-4000-8000-000000000004', '哥哥', 'gēge • Contoh: 哥哥在北京工作。(Kakak kerja di Beijing.)', 'Kakak laki-laki', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000050', 'c3000001-0000-4000-8000-000000000004', '姐姐', 'jiějie • Contoh: 姐姐很漂亮。(Kakak perempuan cantik.)', 'Kakak perempuan', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000051', 'c3000001-0000-4000-8000-000000000004', '弟弟', 'dìdi • Contoh: 我有一个弟弟。(Saya punya satu adik laki-laki.)', 'Adik laki-laki', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000052', 'c3000001-0000-4000-8000-000000000004', '妹妹', 'mèimei • Contoh: 妹妹喜欢唱歌。(Adik perempuan suka menyanyi.)', 'Adik perempuan', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000053', 'c3000001-0000-4000-8000-000000000004', '儿子', 'érzi • Contoh: 他儿子五岁。(Anak laki-lakinya 5 tahun.)', 'Anak laki-laki', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000054', 'c3000001-0000-4000-8000-000000000004', '女儿', 'nǚér • Contoh: 我女儿在上学。(Anak perempuanku sekolah.)', 'Anak perempuan', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000055', 'c3000001-0000-4000-8000-000000000004', '先生', 'xiānsheng • Contoh: 李先生来了。(Pak Li sudah datang.)', 'Tuan / suami', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000056', 'c3000001-0000-4000-8000-000000000004', '妻子', 'qīzi • Contoh: 这是我的妻子。(Ini istri saya.)', 'Istri', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000057', 'c3000001-0000-4000-8000-000000000004', '丈夫', 'zhàngfu • Contoh: 她的丈夫是医生。(Suaminya dokter.)', 'Suami', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000058', 'c3000001-0000-4000-8000-000000000004', '爷爷', 'yéye • Contoh: 爷爷喜欢喝茶。(Kakek suka minum teh.)', 'Kakek (pihak ayah)', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000059', 'c3000001-0000-4000-8000-000000000004', '奶奶', 'nǎinai • Contoh: 奶奶身体很好。(Nenek sehat sekali.)', 'Nenek (pihak ayah)', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000060', 'c3000001-0000-4000-8000-000000000004', '家人', 'jiārén • Contoh: 周末我陪家人。(Akhir pekan temani keluarga.)', 'Anggota keluarga', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000005', 'zh', 'Waktu, Jam & Bagian Hari HSK 1', 'Menyebut pukul berapa sekarang, pagi hingga malam, serta jadwal harian.', 'daily', 'clock', 'blue', 'HSK1', 5, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-05-waktu-jam'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000061', 'c3000001-0000-4000-8000-000000000005', '现在', 'xiànzài • Contoh: 现在几点？(Sekarang jam berapa?)', 'Sekarang', 'Kata Keterangan', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000062', 'c3000001-0000-4000-8000-000000000005', '点', 'diǎn • Contoh: 现在八点。(Sekarang pukul delapan.)', 'Jam / pukul', 'Angka & Takaran', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000063', 'c3000001-0000-4000-8000-000000000005', '分', 'fēn • Contoh: 九点十五分。(Jam 9 lewat 15 menit.)', 'Menit', 'Angka & Takaran', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000064', 'c3000001-0000-4000-8000-000000000005', '半', 'bàn • Contoh: 十点半见。(Ketemu jam 10.30.)', 'Setengah (30 menit)', 'Angka & Takaran', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000065', 'c3000001-0000-4000-8000-000000000005', '早上', 'zǎoshang • Contoh: 早上我喝牛奶。(Pagi saya minum susu.)', 'Pagi hari (06–09)', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000066', 'c3000001-0000-4000-8000-000000000005', '上午', 'shàngwǔ • Contoh: 上午有汉语课。(Pagi ada kelas Mandarin.)', 'Pagi menjelang siang', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000067', 'c3000001-0000-4000-8000-000000000005', '中午', 'zhōngwǔ • Contoh: 中午一起吃饭。(Siang makan bersama.)', 'Tengah hari / siang', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000068', 'c3000001-0000-4000-8000-000000000005', '下午', 'xiàwǔ • Contoh: 下午去医院。(Sore pergi ke rumah sakit.)', 'Sore / siang', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000069', 'c3000001-0000-4000-8000-000000000005', '晚上', 'wǎnshang • Contoh: 晚上十点睡觉。(Malam tidur jam sepuluh.)', 'Malam hari', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000070', 'c3000001-0000-4000-8000-000000000005', '小时', 'xiǎoshí • Contoh: 学习两个小时。(Belajar dua jam.)', 'Jam (lama durasi)', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000071', 'c3000001-0000-4000-8000-000000000005', '分钟', 'fēnzhōng • Contoh: 等五分钟。(Tunggu lima menit.)', 'Menit (durasi)', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000072', 'c3000001-0000-4000-8000-000000000005', '每天', 'měitiān • Contoh: 每天都跑步。(Tiap hari berlari.)', 'Setiap hari', 'Kata Keterangan', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000073', 'c3000001-0000-4000-8000-000000000005', '时候', 'shíhou • Contoh: 你什么时候去？(Kapan kamu pergi?)', 'Saat / waktu', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000074', 'c3000001-0000-4000-8000-000000000005', '刚才', 'gāngcái • Contoh: 他刚才来过。(Dia baru saja datang.)', 'Baru saja / barusan', 'Kata Keterangan', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000075', 'c3000001-0000-4000-8000-000000000005', '以后', 'yǐhòu • Contoh: 下课以后去吃。(Setelah kelas pergi makan.)', 'Setelah / nanti', 'Kata Keterangan', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000006', 'zh', 'Hari, Bulan & Penanggalan HSK 1', 'Hari ini, besok, kemarin, nama hari dalam sepekan, dan bulan kalender Tiongkok.', 'daily', 'clock', 'cyan', 'HSK1', 6, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-06-hari-kalender'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000076', 'c3000001-0000-4000-8000-000000000006', '今天', 'jīntiān • Contoh: 今天很热。(Hari ini panas.)', 'Hari ini', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000077', 'c3000001-0000-4000-8000-000000000006', '明天', 'míngtiān • Contoh: 明天见！(Sampai jumpa besok!)', 'Besok', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000078', 'c3000001-0000-4000-8000-000000000006', '昨天', 'zuótiān • Contoh: 昨天我买书了。(Kemarin saya beli buku.)', 'Kemarin', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000079', 'c3000001-0000-4000-8000-000000000006', '星期', 'xīngqī • Contoh: 今天星期几？(Hari ini hari apa?)', 'Pekan / minggu', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000080', 'c3000001-0000-4000-8000-000000000006', '星期一', 'xīngqīyī • Contoh: 星期一上班。(Senin masuk kerja.)', 'Hari Senin', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000081', 'c3000001-0000-4000-8000-000000000006', '星期三', 'xīngqīsān • Contoh: 星期三开会。(Rabu ada rapat.)', 'Hari Rabu', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000082', 'c3000001-0000-4000-8000-000000000006', '星期天', 'xīngqītiān • Contoh: 星期天我休息。(Minggu saya istirahat.)', 'Hari Minggu', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000083', 'c3000001-0000-4000-8000-000000000006', '周末', 'zhōumò • Contoh: 周末愉快！(Selamat akhir pekan!)', 'Akhir pekan', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000084', 'c3000001-0000-4000-8000-000000000006', '月', 'yuè • Contoh: 五月去北京。(Bulan Mei ke Beijing.)', 'Bulan', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000085', 'c3000001-0000-4000-8000-000000000006', '号', 'hào • Contoh: 八月十五号。(Tanggal 15 Agustus.)', 'Tanggal (lisan)', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000086', 'c3000001-0000-4000-8000-000000000006', '年', 'nián • Contoh: 明年去留学。(Tahun depan kuliah luar negeri.)', 'Tahun', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000087', 'c3000001-0000-4000-8000-000000000006', '今年', 'jīnnián • Contoh: 我今年二十岁。(Tahun ini saya 20 tahun.)', 'Tahun ini', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000088', 'c3000001-0000-4000-8000-000000000006', '明年', 'míngnián • Contoh: 明年会更好。(Tahun depan lebih baik.)', 'Tahun depan', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000089', 'c3000001-0000-4000-8000-000000000006', '去年', 'qùnián • Contoh: 去年我去过上海。(Tahun lalu saya ke Shanghai.)', 'Tahun lalu', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000090', 'c3000001-0000-4000-8000-000000000006', '生日', 'shēngrì • Contoh: 祝你生日快乐！(Selamat ulang tahun!)', 'Hari ulang tahun', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000007', 'zh', 'Makanan Pokok & Menu Restoran HSK 1', 'Kosakata nasi, mie, sayuran, buah-buahan, serta rasa enak di warung dan restoran.', 'daily', 'bowl-food', 'amber', 'HSK1', 7, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-07-makanan-pokok'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000091', 'c3000001-0000-4000-8000-000000000007', '吃', 'chī • Contoh: 你想吃什么？(Kamu ingin makan apa?)', 'Makan', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000092', 'c3000001-0000-4000-8000-000000000007', '米饭', 'mǐfàn • Contoh: 我爱吃米饭。(Saya suka makan nasi.)', 'Nasi putih', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000093', 'c3000001-0000-4000-8000-000000000007', '面条', 'miàntiáo • Contoh: 一碗牛肉面条。(Semangkuk mie sapi.)', 'Mie', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000094', 'c3000001-0000-4000-8000-000000000007', '包子', 'bāozi • Contoh: 早上吃包子。(Pagi makan bakpao.)', 'Bakpao kukus isi', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000095', 'c3000001-0000-4000-8000-000000000007', '菜', 'cài • Contoh: 中国菜很好吃。(Masakan Tiongkok enak.)', 'Sayur / masakan', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000096', 'c3000001-0000-4000-8000-000000000007', '水果', 'shuǐguǒ • Contoh: 多吃水果身体好。(Banyak makan buah sehat.)', 'Buah-buahan', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000097', 'c3000001-0000-4000-8000-000000000007', '苹果', 'píngguǒ • Contoh: 我每天吃苹果。(Tiap hari makan apel.)', 'Apel', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000098', 'c3000001-0000-4000-8000-000000000007', '西瓜', 'xīguā • Contoh: 夏天吃冰西瓜。(Musim panas makan semangka.)', 'Semangka', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000099', 'c3000001-0000-4000-8000-000000000007', '鸡蛋', 'jīdàn • Contoh: 每天一个鸡蛋。(Satu telur tiap hari.)', 'Telur ayam', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000100', 'c3000001-0000-4000-8000-000000000007', '鱼', 'yú • Contoh: 妹妹喜欢吃鱼。(Adik suka makan ikan.)', 'Ikan', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000101', 'c3000001-0000-4000-8000-000000000007', '早饭', 'zǎofàn • Contoh: 吃早饭了吗？(Sudah sarapan?)', 'Sarapan pagi', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000102', 'c3000001-0000-4000-8000-000000000007', '午饭', 'wǔfàn • Contoh: 中午吃午饭。(Siang makan siang.)', 'Makan siang', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000103', 'c3000001-0000-4000-8000-000000000007', '晚饭', 'wǎnfàn • Contoh: 回家吃晚饭。(Pulang makan malam.)', 'Makan malam', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000104', 'c3000001-0000-4000-8000-000000000007', '好吃', 'hǎochī • Contoh: 这个菜真好吃！(Masakan ini enak sekali!)', 'Enak / lezat (makanan)', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000105', 'c3000001-0000-4000-8000-000000000007', '饿', 'è • Contoh: 我饿了，去吃饭吧。(Saya lapar, ayo makan.)', 'Lapar', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000008', 'zh', 'Minuman, Teh, Kopi & Kafe HSK 1', 'Memesan teh hijau, kopi, susu, dan air panas dingin menggunakan kata satuan gelas/botol.', 'daily', 'bowl-food', 'emerald', 'HSK1', 8, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-08-minuman-kafe'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000106', 'c3000001-0000-4000-8000-000000000008', '喝', 'hē • Contoh: 请喝茶！(Silakan minum teh!)', 'Minum', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000107', 'c3000001-0000-4000-8000-000000000008', '水', 'shuǐ • Contoh: 每天多喝水。(Perbanyak minum air tiap hari.)', 'Air', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000108', 'c3000001-0000-4000-8000-000000000008', '茶', 'chá • Contoh: 爸爸爱喝中国茶。(Ayah suka minum teh Tiongkok.)', 'Teh', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000109', 'c3000001-0000-4000-8000-000000000008', '绿茶', 'lǜchá • Contoh: 一杯热绿茶。(Segelas teh hijau panas.)', 'Teh hijau', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000110', 'c3000001-0000-4000-8000-000000000008', '奶茶', 'nǎichá • Contoh: 年轻人爱喝奶茶。(Anak muda suka teh susu.)', 'Teh susu (milk tea)', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000111', 'c3000001-0000-4000-8000-000000000008', '咖啡', 'kāfēi • Contoh: 我想喝黑咖啡。(Saya ingin minum kopi hitam.)', 'Kopi', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000112', 'c3000001-0000-4000-8000-000000000008', '牛奶', 'niúnǎi • Contoh: 早餐喝一杯牛奶。(Sarapan segelas susu.)', 'Susu sapi', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000113', 'c3000001-0000-4000-8000-000000000008', '果汁', 'guǒzhī • Contoh: 橙子果汁很甜。(Jus jeruk manis sekali.)', 'Jus buah', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000114', 'c3000001-0000-4000-8000-000000000008', '杯子', 'bēizi • Contoh: 我的杯子在桌上。(Gelasku di atas meja.)', 'Gelas / cangkir', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000115', 'c3000001-0000-4000-8000-000000000008', '瓶', 'píng • Contoh: 我买一瓶水。(Saya beli sebotol air.)', 'Botol (satuan)', 'Angka & Takaran', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000116', 'c3000001-0000-4000-8000-000000000008', '好喝', 'hǎohē • Contoh: 这杯咖啡很好喝。(Kopi ini enak sekali.)', 'Enak diminum', 'Kata Sifat', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000117', 'c3000001-0000-4000-8000-000000000008', '渴', 'kě • Contoh: 我有点儿渴。(Saya agak haus.)', 'Haus', 'Kata Sifat', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000118', 'c3000001-0000-4000-8000-000000000008', '热', 'rè • Contoh: 请给我热水。(Tolong beri air panas.)', 'Panas', 'Kata Sifat', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000119', 'c3000001-0000-4000-8000-000000000008', '冷', 'lěng • Contoh: 不喝太冷的水。(Jangan minum air terlalu dingin.)', 'Dingin', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000120', 'c3000001-0000-4000-8000-000000000008', '外带', 'wàidài • Contoh: 请问要外带吗？(Mau dibungkus pulang?)', 'Bungkus / bawa pulang', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000009', 'zh', 'Belanja, Uang & Harga di Toko HSK 1', 'Transaksi belanja harian, menawar ringan, dan menghitung jumlah dalam satuan mata uang.', 'daily', 'cards', 'violet', 'HSK1', 9, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-09-belanja-harga'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000121', 'c3000001-0000-4000-8000-000000000009', '买', 'mǎi • Contoh: 我去买水果。(Saya pergi beli buah.)', 'Membeli', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000122', 'c3000001-0000-4000-8000-000000000009', '卖', 'mài • Contoh: 这家店卖茶。(Toko ini menjual teh.)', 'Menjual', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000123', 'c3000001-0000-4000-8000-000000000009', '钱', 'qián • Contoh: 多少钱？(Berapa harganya?)', 'Uang', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000124', 'c3000001-0000-4000-8000-000000000009', '块', 'kuài • Contoh: 十块钱一个。(Sepuluh Yuan per buah.)', 'Yuan RMB (lisan)', 'Angka & Takaran', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000125', 'c3000001-0000-4000-8000-000000000009', '多少', 'duōshao • Contoh: 一共多少钱？(Total semuanya berapa?)', 'Berapa banyak', 'Kata Tanya', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000126', 'c3000001-0000-4000-8000-000000000009', '一共', 'yígòng • Contoh: 一共五十块。(Total lima puluh Yuan.)', 'Total semuanya', 'Kata Keterangan', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000127', 'c3000001-0000-4000-8000-000000000009', '商店', 'shāngdiàn • Contoh: 商店九点开门。(Toko buka jam sembilan.)', 'Toko / kedai', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000128', 'c3000001-0000-4000-8000-000000000009', '超市', 'chāoshì • Contoh: 下班去超市。(Pulang kerja ke supermarket.)', 'Supermarket', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000129', 'c3000001-0000-4000-8000-000000000009', '贵', 'guì • Contoh: 这个不太贵。(Ini tidak terlalu mahal.)', 'Mahal', 'Kata Sifat', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000130', 'c3000001-0000-4000-8000-000000000009', '便宜', 'piányi • Contoh: 苹果很便宜。(Apel sangat murah.)', 'Murah', 'Kata Sifat', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000131', 'c3000001-0000-4000-8000-000000000009', '给', 'gěi • Contoh: 给你零钱。(Ini uang kembalianmu.)', 'Memberi / untuk', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000132', 'c3000001-0000-4000-8000-000000000009', '找', 'zhǎo • Contoh: 找您五块钱。(Kembalian Anda lima Yuan.)', 'Mengembalikan uang / mencari', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000133', 'c3000001-0000-4000-8000-000000000009', '零钱', 'língqián • Contoh: 我没有零钱。(Saya tidak ada uang receh.)', 'Uang receh / kembalian', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000134', 'c3000001-0000-4000-8000-000000000009', '东西', 'dōngxi • Contoh: 买了很多东西。(Membeli banyak barang.)', 'Barang / benda', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000135', 'c3000001-0000-4000-8000-000000000009', '要', 'yào • Contoh: 我要两个。(Saya mau dua buah.)', 'Mau / butuh', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000010', 'zh', 'Barang Pribadi & Pakaian Harian HSK 1', 'Nama barang yang selalu dibawa seperti ponsel, tas, kunci, dan pakaian sehari-hari.', 'daily', 'cards', 'blue', 'HSK1', 10, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-10-benda-pribadi'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000136', 'c3000001-0000-4000-8000-000000000010', '手机', 'shǒujī • Contoh: 看一下手机时间。(Cek jam di ponsel.)', 'Ponsel / HP', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000137', 'c3000001-0000-4000-8000-000000000010', '电脑', 'diànnǎo • Contoh: 用电脑发邮件。(Pakai komputer kirim email.)', 'Komputer / laptop', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000138', 'c3000001-0000-4000-8000-000000000010', '书', 'shū • Contoh: 这是我的中文书。(Ini buku Mandarinku.)', 'Buku', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000139', 'c3000001-0000-4000-8000-000000000010', '笔', 'bǐ • Contoh: 借我一支笔。(Pinjamkan aku satu pulpen.)', 'Pulpen / alat tulis', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000140', 'c3000001-0000-4000-8000-000000000010', '纸', 'zhǐ • Contoh: 给我一张纸。(Beri aku selembar kertas.)', 'Kertas', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000141', 'c3000001-0000-4000-8000-000000000010', '包', 'bāo • Contoh: 书在包里。(Buku ada di dalam tas.)', 'Tas / bungkusan', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000142', 'c3000001-0000-4000-8000-000000000010', '钥匙', 'yàoshi • Contoh: 忘带门钥匙了。(Lupa bawa kunci pintu.)', 'Kunci', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000143', 'c3000001-0000-4000-8000-000000000010', '伞', 'sǎn • Contoh: 下雨请带伞。(Hujan harap bawa payung.)', 'Payung', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000144', 'c3000001-0000-4000-8000-000000000010', '衣服', 'yīfu • Contoh: 买了一件新衣服。(Beli satu baju baru.)', 'Baju / pakaian', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000145', 'c3000001-0000-4000-8000-000000000010', '鞋', 'xié • Contoh: 这双鞋很舒服。(Sepatu ini nyaman sekali.)', 'Sepatu', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000146', 'c3000001-0000-4000-8000-000000000010', '裤子', 'kùzi • Contoh: 黑色的裤子。(Celana warna hitam.)', 'Celana', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000147', 'c3000001-0000-4000-8000-000000000010', '眼镜', 'yǎnjìng • Contoh: 他戴眼镜看书。(Dia pakai kacamata baca buku.)', 'Kacamata', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000148', 'c3000001-0000-4000-8000-000000000010', '手表', 'shǒubiǎo • Contoh: 爸爸的新手表。(Jam tangan baru ayah.)', 'Jam tangan', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000149', 'c3000001-0000-4000-8000-000000000010', '新', 'xīn • Contoh: 我买新手机了。(Saya sudah beli HP baru.)', 'Baru', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000150', 'c3000001-0000-4000-8000-000000000010', '漂亮', 'piàoliang • Contoh: 这件衣服很漂亮。(Baju ini cantik sekali.)', 'Cantik / bagus', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000011', 'zh', 'Rumah, Ruangan & Perabotan HSK 1', 'Mendeskripsikan ruang tamu, kamar tidur, dapur, dan peralatan rumah tangga sehari-hari.', 'daily', 'cards', 'emerald', 'HSK1', 11, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-11-rumah-kamar'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000151', 'c3000001-0000-4000-8000-000000000011', '房间', 'fángjiān • Contoh: 房间很干净。(Kamarnya sangat bersih.)', 'Kamar / ruangan', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000152', 'c3000001-0000-4000-8000-000000000011', '客厅', 'kètīng • Contoh: 在客厅看电视。(Nonton TV di ruang tamu.)', 'Ruang tamu', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000153', 'c3000001-0000-4000-8000-000000000011', '卧室', 'wòshì • Contoh: 卧室里很安静。(Dalam kamar tidur tenang.)', 'Kamar tidur', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000154', 'c3000001-0000-4000-8000-000000000011', '厨房', 'chúfáng • Contoh: 妈妈在厨房做饭。(Ibu masak di dapur.)', 'Dapur', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000155', 'c3000001-0000-4000-8000-000000000011', '洗手间', 'xǐshǒujiān • Contoh: 洗手间在右边。(Toilet di sebelah kanan.)', 'Toilet / kamar kecil', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000156', 'c3000001-0000-4000-8000-000000000011', '床', 'chuáng • Contoh: 卧室有一张大床。(Kamar ada ranjang besar.)', 'Kasur / ranjang', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000157', 'c3000001-0000-4000-8000-000000000011', '桌子', 'zhuōzi • Contoh: 杯子在桌子上。(Gelas di atas meja.)', 'Meja', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000158', 'c3000001-0000-4000-8000-000000000011', '椅子', 'yǐzi • Contoh: 桌子旁边有椅子。(Samping meja ada kursi.)', 'Kursi', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000159', 'c3000001-0000-4000-8000-000000000011', '门', 'mén • Contoh: 请帮我关门。(Tolong bantu tutup pintu.)', 'Pintu', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000160', 'c3000001-0000-4000-8000-000000000011', '窗户', 'chuānghu • Contoh: 打开窗户凉快点儿。(Buka jendela biar sejuk.)', 'Jendela', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000161', 'c3000001-0000-4000-8000-000000000011', '电视', 'diànshì • Contoh: 晚上看一个小时电视。(Malam nonton TV sejam.)', 'Televisi', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000162', 'c3000001-0000-4000-8000-000000000011', '空调', 'kōngtiáo • Contoh: 夏天开空调睡觉。(Musim panas nyalakan AC tidur.)', 'AC (pendingin ruangan)', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000163', 'c3000001-0000-4000-8000-000000000011', '干净', 'gānjìng • Contoh: 桌子擦得很干净。(Meja dilap sangat bersih.)', 'Bersih', 'Kata Sifat', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000164', 'c3000001-0000-4000-8000-000000000011', '安静', 'ānjìng • Contoh: 晚上家里很安静。(Malam rumah sangat tenang.)', 'Tenang / sunyi', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000165', 'c3000001-0000-4000-8000-000000000011', '住', 'zhù • Contoh: 我住在学校附近。(Saya tinggal dekat kampus.)', 'Tinggal / menetap', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000012', 'zh', 'Lokasi Kota, Posisi & Arah Jalan HSK 1', 'Bertanya jalan, membedakan kiri kanan depan belakang, serta gedung fasilitas kota.', 'daily', 'train', 'cyan', 'HSK1', 12, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-12-posisi-arah'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000166', 'c3000001-0000-4000-8000-000000000012', '在', 'zài • Contoh: 车站在前面。(Stasiun ada di depan.)', 'Berada di / di', 'Partikel', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000167', 'c3000001-0000-4000-8000-000000000012', '哪儿', 'nǎr • Contoh: 银行在哪儿？(Bank di mana?)', 'Di mana', 'Kata Tanya', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000168', 'c3000001-0000-4000-8000-000000000012', '前面', 'qiánmiàn • Contoh: 商店在前面。(Toko di depan.)', 'Depan', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000169', 'c3000001-0000-4000-8000-000000000012', '后面', 'hòumiàn • Contoh: 公园在医院后面。(Taman belakang rumah sakit.)', 'Belakang', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000170', 'c3000001-0000-4000-8000-000000000012', '左边', 'zuǒbiān • Contoh: 往左边拐。(Belok ke arah kiri.)', 'Sebelah kiri', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000171', 'c3000001-0000-4000-8000-000000000012', '右边', 'yòubiān • Contoh: 书店在右边。(Toko buku sebelah kanan.)', 'Sebelah kanan', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000172', 'c3000001-0000-4000-8000-000000000012', '上面', 'shàngmiàn • Contoh: 书在桌子上面。(Buku di atas meja.)', 'Bagian atas', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000173', 'c3000001-0000-4000-8000-000000000012', '下面', 'xiàmiàn • Contoh: 猫在椅子下面。(Kucing di bawah kursi.)', 'Bagian bawah', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000174', 'c3000001-0000-4000-8000-000000000012', '里面', 'lǐmiàn • Contoh: 茶在杯子里面。(Teh di dalam gelas.)', 'Bagian dalam', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000175', 'c3000001-0000-4000-8000-000000000012', '旁边', 'pángbiān • Contoh: 我家在银行旁边。(Rumahku di samping bank.)', 'Di samping / sebelah', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000176', 'c3000001-0000-4000-8000-000000000012', '附近', 'fùjìn • Contoh: 附近有超市吗？(Dekat sini ada supermarket?)', 'Sekitar / terdekat', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000177', 'c3000001-0000-4000-8000-000000000012', '一直', 'yìzhí • Contoh: 一直往前走。(Terus berjalan ke depan.)', 'Lurus terus / selalu', 'Kata Keterangan', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000178', 'c3000001-0000-4000-8000-000000000012', '远', 'yuǎn • Contoh: 机场离这儿很远。(Bandara jauh dari sini.)', 'Jauh', 'Kata Sifat', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000179', 'c3000001-0000-4000-8000-000000000012', '近', 'jìn • Contoh: 地铁站很近。(Stasiun MRT sangat dekat.)', 'Dekat', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000180', 'c3000001-0000-4000-8000-000000000012', '银行', 'yínháng • Contoh: 我去银行换钱。(Saya ke bank menukar uang.)', 'Bank', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000013', 'zh', 'Transportasi & Perjalanan Kota HSK 1', 'Berangkat menggunakan bus, MRT, kereta cepat, taksi, atau pesawat terbang menuju tujuan.', 'daily', 'train', 'blue', 'HSK1', 13, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-13-transportasi'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000181', 'c3000001-0000-4000-8000-000000000013', '去', 'qù • Contoh: 我去医院。(Saya pergi ke rumah sakit.)', 'Pergi ke', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000182', 'c3000001-0000-4000-8000-000000000013', '来', 'lái • Contoh: 他明天来北京。(Dia besok datang ke Beijing.)', 'Datang ke', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000183', 'c3000001-0000-4000-8000-000000000013', '回', 'huí • Contoh: 晚上七点回家。(Jam tujuh malam pulang ke rumah.)', 'Pulang / kembali', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000184', 'c3000001-0000-4000-8000-000000000013', '坐', 'zuò • Contoh: 我坐地铁上班。(Saya naik MRT kerja.)', 'Naik (kendaraan) / duduk', 'Kata Kerja', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000185', 'c3000001-0000-4000-8000-000000000013', '走', 'zǒu • Contoh: 我们走过去吧。(Ayo jalan kaki ke sana.)', 'Berjalan / berangkat', 'Kata Kerja', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000186', 'c3000001-0000-4000-8000-000000000013', '出租车', 'chūzūchē • Contoh: 坐出租车很快。(Naik taksi cepat.)', 'Taksi', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000187', 'c3000001-0000-4000-8000-000000000013', '地铁', 'dìtiě • Contoh: 北京地铁很方便。(MRT Beijing sangat praktis.)', 'Kereta bawah tanah (MRT)', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000188', 'c3000001-0000-4000-8000-000000000013', '火车', 'huǒchē • Contoh: 坐火车去上海。(Naik kereta ke Shanghai.)', 'Kereta api', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000189', 'c3000001-0000-4000-8000-000000000013', '火车站', 'huǒchēzhàn • Contoh: 他去火车站接朋友。(Dia ke stasiun jemput teman.)', 'Stasiun kereta api', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000190', 'c3000001-0000-4000-8000-000000000013', '飞机', 'fēijī • Contoh: 飞机八点起飞。(Pesawat lepas landas jam 8.)', 'Pesawat terbang', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000191', 'c3000001-0000-4000-8000-000000000013', '机场', 'jīchǎng • Contoh: 坐车去机场。(Naik kendaraan ke bandara.)', 'Bandara', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000192', 'c3000001-0000-4000-8000-000000000013', '公共汽车', 'gōnggòng qìchē • Contoh: 等公共汽车。(Menunggu bus kota.)', 'Bus umum', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000193', 'c3000001-0000-4000-8000-000000000013', '自行车', 'zìxíngchē • Contoh: 哥哥骑自行车上学。(Kakak naik sepeda sekolah.)', 'Sepeda', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000194', 'c3000001-0000-4000-8000-000000000013', '票', 'piào • Contoh: 我买了火车票。(Saya sudah beli tiket kereta.)', 'Tiket / karcis', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000195', 'c3000001-0000-4000-8000-000000000013', '路上', 'lùshang • Contoh: 路上小心！(Hati-hati di jalan!)', 'Di perjalanan / di jalan', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000014', 'zh', 'Cuaca, Alam & Empat Musim HSK 1', 'Membicarakan kondisi panas, dingin, hujan, salju, dan pergantian empat musim.', 'daily', 'sparkle', 'cyan', 'HSK1', 14, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-14-cuaca-musim'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000196', 'c3000001-0000-4000-8000-000000000014', '天气', 'tiānqì • Contoh: 今天天气怎么样？(Bagaimana cuaca hari ini?)', 'Cuaca', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000197', 'c3000001-0000-4000-8000-000000000014', '晴天', 'qíngtiān • Contoh: 明天是晴天。(Besok hari cerah.)', 'Hari cerah', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000198', 'c3000001-0000-4000-8000-000000000014', '下雨', 'xiàyǔ • Contoh: 外面正在下雨。(Di luar sedang hujan.)', 'Turun hujan', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000199', 'c3000001-0000-4000-8000-000000000014', '下雪', 'xiàxuě • Contoh: 冬天会下雪。(Musim dingin turun salju.)', 'Turun salju', 'Kata Kerja', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000200', 'c3000001-0000-4000-8000-000000000014', '风', 'fēng • Contoh: 今天风很大。(Hari ini angin kencang.)', 'Angin', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000201', 'c3000001-0000-4000-8000-000000000014', '凉快', 'liángkuai • Contoh: 晚上很凉快。(Malam sangat sejuk.)', 'Sejuk / adem', 'Kata Sifat', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000202', 'c3000001-0000-4000-8000-000000000014', '暖和', 'nuǎnhuo • Contoh: 房间里很暖和。(Di kamar sangat hangat.)', 'Hangat nyaman', 'Kata Sifat', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000203', 'c3000001-0000-4000-8000-000000000014', '春天', 'chūntiān • Contoh: 春天花开了。(Musim semi bunga mekar.)', 'Musim semi', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000204', 'c3000001-0000-4000-8000-000000000014', '夏天', 'xiàtiān • Contoh: 夏天我爱游泳。(Musim panas saya suka renang.)', 'Musim panas', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000205', 'c3000001-0000-4000-8000-000000000014', '秋天', 'qiūtiān • Contoh: 北京的秋天最美。(Musim gugur Beijing terindah.)', 'Musim gugur', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000206', 'c3000001-0000-4000-8000-000000000014', '冬天', 'dōngtiān • Contoh: 冬天穿大衣。(Musim dingin pakai mantel.)', 'Musim dingin', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000207', 'c3000001-0000-4000-8000-000000000014', '山', 'shān • Contoh: 周末去爬山。(Akhir pekan naik gunung.)', 'Gunung', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000208', 'c3000001-0000-4000-8000-000000000014', '花', 'huā • Contoh: 公园里有很多花。(Banyak bunga di taman.)', 'Bunga', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000209', 'c3000001-0000-4000-8000-000000000014', '树', 'shù • Contoh: 房子后面有大树。(Belakang rumah ada pohon besar.)', 'Pohon', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000210', 'c3000001-0000-4000-8000-000000000014', '太阳', 'tàiyáng • Contoh: 今天太阳出来了。(Hari ini matahari muncul.)', 'Matahari', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000015', 'zh', 'Tubuh, Kesehatan & Rumah Sakit HSK 1', 'Menyampaikan keluhan flu atau demam, istirahat, serta nasihat sehat ke teman atau dokter.', 'daily', 'bowl-food', 'rose', 'HSK1', 15, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-15-kesehatan'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000211', 'c3000001-0000-4000-8000-000000000015', '身体', 'shēntǐ • Contoh: 祝您身体健康！(Semoga sehat selalu!)', 'Kesehatan / tubuh', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000212', 'c3000001-0000-4000-8000-000000000015', '生病', 'shēngbìng • Contoh: 姐姐生病了。(Kakak perempuan sakit.)', 'Jatuh sakit', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000213', 'c3000001-0000-4000-8000-000000000015', '感冒', 'gǎnmào • Contoh: 多喝水防感冒。(Minum air cegah flu.)', 'Flu / masuk angin', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000214', 'c3000001-0000-4000-8000-000000000015', '发烧', 'fāshāo • Contoh: 孩子发烧了，去医院吧。(Anak demam, ke RS yuk.)', 'Demam', 'Kata Kerja', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000215', 'c3000001-0000-4000-8000-000000000015', '舒服', 'shūfu • Contoh: 肚子不舒服。(Perut kurang nyaman.)', 'Nyaman / enak badan', 'Kata Sifat', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000216', 'c3000001-0000-4000-8000-000000000015', '累', 'lèi • Contoh: 走了一天真累。(Jalan seharian capek.)', 'Lelah / capek', 'Kata Sifat', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000217', 'c3000001-0000-4000-8000-000000000015', '医院', 'yīyuàn • Contoh: 他去医院看病。(Dia berobat ke rumah sakit.)', 'Rumah sakit', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000218', 'c3000001-0000-4000-8000-000000000015', '医生', 'yīshēng • Contoh: 听医生的话。(Patuhi pesan dokter.)', 'Dokter', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000219', 'c3000001-0000-4000-8000-000000000015', '药', 'yào • Contoh: 每天吃三次药。(Minum obat tiga kali sehari.)', 'Obat', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000220', 'c3000001-0000-4000-8000-000000000015', '喝水', 'hē shuǐ • Contoh: 感冒要多喝热水。(Flu harus minum air hangat.)', 'Minum air', 'Kata Kerja', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000221', 'c3000001-0000-4000-8000-000000000015', '睡觉', 'shuìjiào • Contoh: 早点睡觉身体好。(Tidur awal bikin sehat.)', 'Tidur', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000222', 'c3000001-0000-4000-8000-000000000015', '休息', 'xiūxi • Contoh: 累了就休息一下。(Capek ya istirahat sebentar.)', 'Beristirahat', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000223', 'c3000001-0000-4000-8000-000000000015', '头', 'tóu • Contoh: 我有点儿头疼。(Saya agak sakit kepala.)', 'Kepala', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000224', 'c3000001-0000-4000-8000-000000000015', '眼睛', 'yǎnjing • Contoh: 看电脑久了眼睛累。(Lihat layar lama mata lelah.)', 'Mata', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000225', 'c3000001-0000-4000-8000-000000000015', '健康', 'jiànkāng • Contoh: 运动带来健康。(Olahraga membawa kesehatan.)', 'Sehat / kesehatan', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000016', 'zh', 'Hobi, Olahraga & Hiburan HSK 1', 'Kosakata kegiatan favorit akhir pekan: sepak bola, basket, musik, film, dan wisata.', 'daily', 'person-simple-run', 'amber', 'HSK1', 16, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-16-hobi-olahraga'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000226', 'c3000001-0000-4000-8000-000000000016', '喜欢', 'xǐhuan • Contoh: 我喜欢听音乐。(Saya suka dengar musik.)', 'Suka / menggemari', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000227', 'c3000001-0000-4000-8000-000000000016', '电影', 'diànyǐng • Contoh: 去看中国电影。(Menonton film Tiongkok.)', 'Film / bioskop', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000228', 'c3000001-0000-4000-8000-000000000016', '音乐', 'yīnyuè • Contoh: 听音乐放松一下。(Dengar musik untuk santai.)', 'Musik', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000229', 'c3000001-0000-4000-8000-000000000016', '歌', 'gē • Contoh: 这首中文歌好听。(Lagu Mandarin ini enak.)', 'Lagu', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000230', 'c3000001-0000-4000-8000-000000000016', '唱歌', 'chànggē • Contoh: 朋友们一起唱歌。(Teman-teman menyanyi bersama.)', 'Bernyanyi', 'Kata Kerja', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000231', 'c3000001-0000-4000-8000-000000000016', '跳舞', 'tiàowǔ • Contoh: 她跳舞跳得真好。(Dia menari sangat bagus.)', 'Menari', 'Kata Kerja', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000232', 'c3000001-0000-4000-8000-000000000016', '踢足球', 'tī zúqiú • Contoh: 周日去踢足球。(Minggu main sepak bola.)', 'Bermain sepak bola', 'Kata Kerja', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000233', 'c3000001-0000-4000-8000-000000000016', '打篮球', 'dǎ lánqiú • Contoh: 哥哥喜欢打篮球。(Kakak suka main basket.)', 'Bermain bola basket', 'Kata Kerja', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000234', 'c3000001-0000-4000-8000-000000000016', '跑步', 'pǎobù • Contoh: 早上在公园跑步。(Pagi berlari di taman.)', 'Berlari / jogging', 'Kata Kerja', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000235', 'c3000001-0000-4000-8000-000000000016', '游泳', 'yóuyǒng • Contoh: 会游泳吗？(Bisa berenang tidak?)', 'Berenang', 'Kata Kerja', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000236', 'c3000001-0000-4000-8000-000000000016', '公园', 'gōngyuán • Contoh: 公园风景很美。(Pemandangan taman indah.)', 'Taman', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000237', 'c3000001-0000-4000-8000-000000000016', '旅游', 'lǚyóu • Contoh: 喜欢去中国旅游。(Suka berwisata ke Tiongkok.)', 'Berwisata', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000238', 'c3000001-0000-4000-8000-000000000016', '拍照', 'pāizhào • Contoh: 我们一起拍照吧。(Ayo kita berfoto bersama.)', 'Mengambil foto', 'Kata Kerja', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000239', 'c3000001-0000-4000-8000-000000000016', '玩儿', 'wánr • Contoh: 来我家玩儿！(Main ke rumahku!)', 'Bermain / jalan santai', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000240', 'c3000001-0000-4000-8000-000000000016', '快乐', 'kuàilè • Contoh: 新年快乐！(Selamat Tahun Baru!)', 'Bahagia / senang', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000017', 'zh', 'Kata Sifat & Perasaan Sehari-hari HSK 1', 'Kosa kata lawan kata utama seperti tinggi-pendek, cepat-lambat, gampang-susah, serta emosi.', 'daily', 'sparkle', 'violet', 'HSK1', 17, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-17-sifat-kondisi'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000241', 'c3000001-0000-4000-8000-000000000017', '大', 'dà • Contoh: 这个房间很大。(Kamar ini besar.)', 'Besar', 'Kata Sifat', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000242', 'c3000001-0000-4000-8000-000000000017', '小', 'xiǎo • Contoh: 那只小狗很可爱。(Anjing kecil itu lucu.)', 'Kecil', 'Kata Sifat', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000243', 'c3000001-0000-4000-8000-000000000017', '多', 'duō • Contoh: 这里人很多。(Di sini banyak orang.)', 'Banyak', 'Kata Sifat', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000244', 'c3000001-0000-4000-8000-000000000017', '少', 'shǎo • Contoh: 路上车很少。(Di jalan sedikit mobil.)', 'Sedikit', 'Kata Sifat', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000245', 'c3000001-0000-4000-8000-000000000017', '高', 'gāo • Contoh: 弟弟比我高。(Adik lebih tinggi dariku.)', 'Tinggi', 'Kata Sifat', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000246', 'c3000001-0000-4000-8000-000000000017', '快', 'kuài • Contoh: 火车开得很快。(Kereta melaju cepat.)', 'Cepat', 'Kata Sifat', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000247', 'c3000001-0000-4000-8000-000000000017', '慢', 'màn • Contoh: 请说慢一点儿。(Tolong bicara agak pelan.)', 'Lambat / pelan', 'Kata Sifat', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000248', 'c3000001-0000-4000-8000-000000000017', '容易', 'róngyì • Contoh: 汉语拼音很容易。(Pinyin sangat mudah.)', 'Mudah / gampang', 'Kata Sifat', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000249', 'c3000001-0000-4000-8000-000000000017', '难', 'nán • Contoh: 这个题不难。(Soal ini tidak sulit.)', 'Sulit / susah', 'Kata Sifat', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000250', 'c3000001-0000-4000-8000-000000000017', '好', 'hǎo • Contoh: 这个主意真好！(Ide ini bagus sekali!)', 'Baik / bagus', 'Kata Sifat', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000251', 'c3000001-0000-4000-8000-000000000017', '高兴', 'gāoxìng • Contoh: 见到你很高兴。(Senang berjumpa denganmu.)', 'Gembira / senang', 'Kata Sifat', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000252', 'c3000001-0000-4000-8000-000000000017', '开心', 'kāixīn • Contoh: 今天玩得很开心。(Hari ini main gembira sekali.)', 'Bahagia / ceria', 'Kata Sifat', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000253', 'c3000001-0000-4000-8000-000000000017', '忙', 'máng • Contoh: 这周工作非常忙。(Minggu ini kerja sangat sibuk.)', 'Sibuk', 'Kata Sifat', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000254', 'c3000001-0000-4000-8000-000000000017', '有意思', 'yǒuyìsi • Contoh: 这本书很有意思。(Buku ini menarik sekali.)', 'Menarik / seru', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000255', 'c3000001-0000-4000-8000-000000000017', '清楚', 'qīngchu • Contoh: 我听得很清楚。(Saya mendengar sangat jelas.)', 'Jelas / paham', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000018', 'zh', 'Kata Kerja Aktivitas Sehari-hari HSK 1', 'Daftar kata kerja gerak dan tindakan paling sering dari bangun pagi hingga tidur malam.', 'daily', 'person-simple-run', 'emerald', 'HSK1', 18, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-18-aktivitas-harian'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000256', 'c3000001-0000-4000-8000-000000000018', '起床', 'qǐchuáng • Contoh: 七点半起床。(Bangun jam 7.30.)', 'Bangun tidur', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000257', 'c3000001-0000-4000-8000-000000000018', '洗脸', 'xǐliǎn • Contoh: 早上洗脸刷牙。(Pagi cuci muka gosok gigi.)', 'Cuci muka', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000258', 'c3000001-0000-4000-8000-000000000018', '做饭', 'zuòfàn • Contoh: 我自己做晚饭。(Saya masak makan malam sendiri.)', 'Memasak nasi/makanan', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000259', 'c3000001-0000-4000-8000-000000000018', '看', 'kàn • Contoh: 周末看一本书。(Akhir pekan baca satu buku.)', 'Melihat / menonton / membaca', 'Kata Kerja', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000260', 'c3000001-0000-4000-8000-000000000018', '听', 'tīng • Contoh: 听老师讲课。(Mendengarkan guru mengajar.)', 'Mendengarkan', 'Kata Kerja', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000261', 'c3000001-0000-4000-8000-000000000018', '说', 'shuō • Contoh: 请说汉语。(Tolong bicara Mandarin.)', 'Berbicara / berkata', 'Kata Kerja', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000262', 'c3000001-0000-4000-8000-000000000018', '读', 'dú • Contoh: 大声读课文。(Baca nyaring teks pelajaran.)', 'Membaca nyaring', 'Kata Kerja', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000263', 'c3000001-0000-4000-8000-000000000018', '写', 'xiě • Contoh: 用黑笔写字。(Menulis pakai pulpen hitam.)', 'Menulis', 'Kata Kerja', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000264', 'c3000001-0000-4000-8000-000000000018', '做', 'zuò • Contoh: 你做什么工作？(Apa pekerjaanmu?)', 'Melakukan / membuat', 'Kata Kerja', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000265', 'c3000001-0000-4000-8000-000000000018', '笑', 'xiào • Contoh: 她笑着跟我说再见。(Dia tersenyum pamit.)', 'Tertawa / tersenyum', 'Kata Kerja', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000266', 'c3000001-0000-4000-8000-000000000018', '哭', 'kū • Contoh: 小朋友别哭。(Adik kecil jangan menangis.)', 'Menangis', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000267', 'c3000001-0000-4000-8000-000000000018', '等', 'děng • Contoh: 请等我五分钟。(Tunggu aku lima menit.)', 'Menunggu', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000268', 'c3000001-0000-4000-8000-000000000018', '问', 'wèn • Contoh: 有不懂就问老师。(Kalau tak paham tanya guru.)', 'Bertanya', 'Kata Kerja', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000269', 'c3000001-0000-4000-8000-000000000018', '给', 'gěi • Contoh: 给我看看。(Beri lihat ke saya.)', 'Memberikan', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000270', 'c3000001-0000-4000-8000-000000000018', '帮', 'bāng • Contoh: 谢谢你帮我！(Terima kasih membantuku!)', 'Membantu', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000019', 'zh', 'Warna, Hewan Peliharaan & Alam HSK 1', 'Kosakata warna populer dan hewan lucu yang sering muncul dalam percakapan bergambar HSK 1.', 'daily', 'sparkle', 'amber', 'HSK1', 19, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-19-warna-hewan'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000271', 'c3000001-0000-4000-8000-000000000019', '白色', 'báisè • Contoh: 我喜欢白色的杯子。(Saya suka gelas putih.)', 'Warna putih', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000272', 'c3000001-0000-4000-8000-000000000019', '黑色', 'hēisè • Contoh: 黑色的手机壳。(Casing HP hitam.)', 'Warna hitam', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000273', 'c3000001-0000-4000-8000-000000000019', '红色', 'hóngsè • Contoh: 红色在中国代表喜庆。(Merah simbol keberuntungan.)', 'Warna merah', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000274', 'c3000001-0000-4000-8000-000000000019', '蓝色', 'lánsè • Contoh: 蓝色的天空很美。(Langit biru indah sekali.)', 'Warna biru', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000275', 'c3000001-0000-4000-8000-000000000019', '绿色', 'lǜsè • Contoh: 春天树叶是绿色的。(Daun musim semi hijau.)', 'Warna hijau', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000276', 'c3000001-0000-4000-8000-000000000019', '黄色', 'huángsè • Contoh: 买黄色的苹果。(Beli apel kuning.)', 'Warna kuning', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000277', 'c3000001-0000-4000-8000-000000000019', '猫', 'māo • Contoh: 我养了一只小猫。(Saya memelihara seekor kucing.)', 'Kucing', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000278', 'c3000001-0000-4000-8000-000000000019', '狗', 'gǒu • Contoh: 公园里有一只狗。(Di taman ada seekor anjing.)', 'Anjing', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000279', 'c3000001-0000-4000-8000-000000000019', '鸟', 'niǎo • Contoh: 树上有很多小鸟。(Di pohon ada banyak burung.)', 'Burung', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000280', 'c3000001-0000-4000-8000-000000000019', '马', 'mǎ • Contoh: 他会骑马。(Dia bisa berkuda.)', 'Kuda', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000281', 'c3000001-0000-4000-8000-000000000019', '羊', 'yáng • Contoh: 山上有几只羊。(Di bukit ada beberapa kambing.)', 'Domba / kambing', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000282', 'c3000001-0000-4000-8000-000000000019', '牛', 'niú • Contoh: 牛奶很有营养。(Susu sapi bergizi sekali.)', 'Sapi / lembu', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000283', 'c3000001-0000-4000-8000-000000000019', '河', 'hé • Contoh: 家前面有一条河。(Depan rumah ada sungai.)', 'Sungai', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000284', 'c3000001-0000-4000-8000-000000000019', '海', 'hǎi • Contoh: 暑假去海边玩儿。(Liburan main ke tepi laut.)', 'Laut', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000285', 'c3000001-0000-4000-8000-000000000019', '月亮', 'yuèliang • Contoh: 今晚的月亮真圆。(Bulan malam ini bulat sekali.)', 'Bulan (di langit)', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000020', 'zh', 'Fasilitas Umum & Gedung Kota HSK 1', 'Mengenal tempat umum seperti bandara, kantor pos, restoran, pasar, dan sekolah.', 'daily', 'train', 'rose', 'HSK1', 20, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-20-tempat-kota'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000286', 'c3000001-0000-4000-8000-000000000020', '饭店', 'fàndiàn • Contoh: 这家饭店菜很好吃。(Restoran ini makanannya enak.)', 'Restoran / hotel', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000287', 'c3000001-0000-4000-8000-000000000020', '宾馆', 'bīnguǎn • Contoh: 宾馆离车站很近。(Hotel dekat stasiun.)', 'Hotel / penginapan', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000288', 'c3000001-0000-4000-8000-000000000020', '机场', 'jīchǎng • Contoh: 六点半到机场。(Jam 6.30 sampai bandara.)', 'Bandara', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000289', 'c3000001-0000-4000-8000-000000000020', '邮局', 'yóujú • Contoh: 去邮局寄包裹。(Ke kantor pos kirim paket.)', 'Kantor pos', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000290', 'c3000001-0000-4000-8000-000000000020', '药店', 'yàodiàn • Contoh: 去药店买感冒药。(Ke apotek beli obat flu.)', 'Apotek / toko obat', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000291', 'c3000001-0000-4000-8000-000000000020', '书店', 'shūdiàn • Contoh: 书店在二楼。(Toko buku di lantai dua.)', 'Toko buku', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000292', 'c3000001-0000-4000-8000-000000000020', '电影院', 'diànyǐngyuàn • Contoh: 周六去电影院。(Sabtu pergi ke bioskop.)', 'Bioskop', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000293', 'c3000001-0000-4000-8000-000000000020', '菜市场', 'càishìchǎng • Contoh: 奶奶去菜市场买菜。(Nenek ke pasar beli sayur.)', 'Pasar tradisional', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000294', 'c3000001-0000-4000-8000-000000000020', '路', 'lù • Contoh: 这条路人真多。(Jalan ini ramai sekali.)', 'Jalan / rute', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000295', 'c3000001-0000-4000-8000-000000000020', '路口', 'lùkǒu • Contoh: 前面路口左拐。(Persimpangan depan belok kiri.)', 'Persimpangan jalan', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000296', 'c3000001-0000-4000-8000-000000000020', '楼', 'lóu • Contoh: 我住三楼。(Saya tinggal di lantai tiga.)', 'Gedung bertingkat / lantai', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000297', 'c3000001-0000-4000-8000-000000000020', '地方', 'dìfang • Contoh: 这个地方很安静。(Tempat ini tenang sekali.)', 'Tempat / area', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000298', 'c3000001-0000-4000-8000-000000000020', '城市', 'chéngshì • Contoh: 上海是现代城市。(Shanghai kota modern.)', 'Kota', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000299', 'c3000001-0000-4000-8000-000000000020', '门口', 'ménkǒu • Contoh: 我在门口等你。(Saya tunggu di depan pintu.)', 'Depan gerbang / pintu masuk', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000300', 'c3000001-0000-4000-8000-000000000020', '里边', 'lǐbiān • Contoh: 邮局在里边。(Kantor pos ada di sebelah dalam.)', 'Sebelah dalam', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000021', 'zh', 'Frasa Respon Alami & Komunikasi Harian HSK 1', 'Kata sambung dan ekspresi cepat agar percakapan sehari-hari mengalir alami.', 'daily', 'hand-waving', 'blue', 'HSK1', 21, '2026-12-10T00:00:00+00:00', 'zh-hsk1-daily-21-frasa-sosial'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000301', 'c3000001-0000-4000-8000-000000000021', '好吧', 'hǎo ba • Contoh: 好吧，我们走！(Baiklah, ayo kita jalan!)', 'Baiklah / oke deh', 'Ungkapan', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000302', 'c3000001-0000-4000-8000-000000000021', '当然', 'dāngrán • Contoh: 你能来吗？当然！(Bisa datang? Tentu saja!)', 'Tentu saja', 'Kata Keterangan', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000303', 'c3000001-0000-4000-8000-000000000021', '真好', 'zhēn hǎo • Contoh: 能认识你真好！(Senang sekali mengenalmu!)', 'Bagus sekali / asyik', 'Ungkapan', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000304', 'c3000001-0000-4000-8000-000000000021', '太好了', 'tài hǎo le • Contoh: 明天休息，太好了！(Besok libur, asyik!)', 'Bagus sekali / syukurlah!', 'Ungkapan', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000305', 'c3000001-0000-4000-8000-000000000021', '真的吗', 'zhēn de ma • Contoh: 真的吗？太棒了！(Benarkah? Keren!)', 'Benarkah?', 'Ungkapan', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000306', 'c3000001-0000-4000-8000-000000000021', '一点儿', 'yìdiǎnr • Contoh: 会说一点儿中文。(Bisa Mandarin sedikit.)', 'Sedikit', 'Ungkapan', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000307', 'c3000001-0000-4000-8000-000000000021', '有点儿', 'yǒudiǎnr • Contoh: 今天有点儿冷。(Hari ini agak dingin.)', 'Agak (keluhan)', 'Kata Keterangan', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000308', 'c3000001-0000-4000-8000-000000000021', '也是', 'yě shì • Contoh: 我也是学生。(Saya juga pelajar.)', 'Juga adalah', 'Ungkapan', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000309', 'c3000001-0000-4000-8000-000000000021', '都是', 'dōu shì • Contoh: 我们都是朋友。(Kita semua teman.)', 'Semuanya adalah', 'Ungkapan', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000310', 'c3000001-0000-4000-8000-000000000021', '怎么了', 'zěnme le • Contoh: 你怎么了？(Ada apa denganmu?)', 'Ada apa / kenapa?', 'Ungkapan', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000311', 'c3000001-0000-4000-8000-000000000021', '加油', 'jiāyóu • Contoh: 考试加油！(Semangat ujiannya!)', 'Semangat! / Ayo!', 'Ungkapan', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000312', 'c3000001-0000-4000-8000-000000000021', '祝', 'zhù • Contoh: 祝你工作顺利！(Semoga kerja lancar!)', 'Mendoakan / mengucapkan selamat', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000313', 'c3000001-0000-4000-8000-000000000021', '可能', 'kěnéng • Contoh: 他可能在家。(Dia mungkin di rumah.)', 'Mungkin / barangkali', 'Kata Bantu', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000314', 'c3000001-0000-4000-8000-000000000021', '希望', 'xīwàng • Contoh: 希望下次再见。(Berharap bertemu lagi nanti.)', 'Berharap', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000315', 'c3000001-0000-4000-8000-000000000021', '同意', 'tóngyì • Contoh: 我同意你的想法。(Saya setuju pendapatmu.)', 'Setuju', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000022', 'zh', 'Profesi, Jabatan & Lingkungan Kerja HSK 1', 'Mengenal nama pekerjaan populer, atasan, rekan kerja, dan bagian dalam kantor.', 'work_study', 'cards', 'blue', 'HSK1', 22, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-01-profesi-kantor'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000316', 'c3000001-0000-4000-8000-000000000022', '工作', 'gōngzuò • Contoh: 你在哪里工作？(Kamu kerja di mana?)', 'Bekerja / pekerjaan', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000317', 'c3000001-0000-4000-8000-000000000022', '公司', 'gōngsī • Contoh: 我们的公司在市中心。(Kantor kami di pusat kota.)', 'Perusahaan', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000318', 'c3000001-0000-4000-8000-000000000022', '同事', 'tóngshì • Contoh: 同事们很热情。(Rekan-rekan kerja ramah.)', 'Rekan kerja', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000319', 'c3000001-0000-4000-8000-000000000022', '老板', 'lǎobǎn • Contoh: 老板今天很忙。(Bos hari ini sangat sibuk.)', 'Bos / pemilik usaha', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000320', 'c3000001-0000-4000-8000-000000000022', '经理', 'jīnglǐ • Contoh: 王经理去上海了。(Manajer Wang ke Shanghai.)', 'Manajer', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000321', 'c3000001-0000-4000-8000-000000000022', '办公室', 'bàngōngshì • Contoh: 请来我的办公室。(Silakan ke ruang kerjaku.)', 'Ruang kantor', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000322', 'c3000001-0000-4000-8000-000000000022', '上班', 'shàngbān • Contoh: 九点准时上班。(Masuk kerja tepat jam 9.)', 'Masuk kerja', 'Kata Kerja', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000323', 'c3000001-0000-4000-8000-000000000022', '下班', 'xiàbān • Contoh: 下午六点下班。(Jam 6 sore pulang kerja.)', 'Selesai / pulang kerja', 'Kata Kerja', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000324', 'c3000001-0000-4000-8000-000000000022', '开会', 'kāihuì • Contoh: 今天下午要开会。(Sore ini harus rapat.)', 'Mengadakan rapat', 'Kata Kerja', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000325', 'c3000001-0000-4000-8000-000000000022', '会议', 'huìyì • Contoh: 准备明天的会议。(Siapkan rapat besok.)', 'Rapat / pertemuan', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000326', 'c3000001-0000-4000-8000-000000000022', '工人', 'gōngrén • Contoh: 叔叔是工厂工人。(Paman pekerja pabrik.)', 'Pekerja / buruh', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000327', 'c3000001-0000-4000-8000-000000000022', '司机', 'sījī • Contoh: 出租车司机很熟悉路。(Sopir taksi hafal jalan.)', 'Sopir / pengemudi', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000328', 'c3000001-0000-4000-8000-000000000022', '记者', 'jìzhě • Contoh: 她是一位记者。(Dia seorang jurnalis.)', 'Jurnalis / wartawan', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000329', 'c3000001-0000-4000-8000-000000000022', '客户', 'kèhù • Contoh: 下午去见重要客户。(Sore temui klien penting.)', 'Klien / pelanggan', 'Kata Benda', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000330', 'c3000001-0000-4000-8000-000000000022', '忙', 'máng • Contoh: 月底公司特别忙。(Akhir bulan kantor amat sibuk.)', 'Sibuk', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000023', 'zh', 'Sekolah, Kampus & Pelajaran Kelas HSK 1', 'Kosakata di dalam ruang kelas, jurusan kuliah, PR, dosen, serta jadwal ujian.', 'work_study', 'translate', 'emerald', 'HSK1', 23, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-02-kampus-kelas'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000331', 'c3000001-0000-4000-8000-000000000023', '学校', 'xuéxiào • Contoh: 学校在公园旁边。(Sekolah di samping taman.)', 'Sekolah / kampus', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000332', 'c3000001-0000-4000-8000-000000000023', '大学', 'dàxué • Contoh: 北京大学很有名。(Universitas Peking terkenal.)', 'Universitas', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000333', 'c3000001-0000-4000-8000-000000000023', '教室', 'jiàoshì • Contoh: 在教室上课。(Belajar di ruang kelas.)', 'Ruang kelas', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000334', 'c3000001-0000-4000-8000-000000000023', '图书馆', 'túshūguǎn • Contoh: 在图书馆看书。(Membaca buku di perpustakaan.)', 'Perpustakaan', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000335', 'c3000001-0000-4000-8000-000000000023', '上课', 'shàngkè • Contoh: 早上八点上课。(Jam 8 pagi masuk kelas.)', 'Masuk / memulai kelas', 'Kata Kerja', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000336', 'c3000001-0000-4000-8000-000000000023', '下课', 'xiàkè • Contoh: 十一点半下课。(Jam 11.30 kelas selesai.)', 'Selesai kelas', 'Kata Kerja', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000337', 'c3000001-0000-4000-8000-000000000023', '同学', 'tóngxué • Contoh: 我们是大学同学。(Kami teman kuliah.)', 'Teman sekelas', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000338', 'c3000001-0000-4000-8000-000000000023', '作业', 'zuòyè • Contoh: 晚上写汉语作业。(Malam mengerjakan PR Mandarin.)', 'PR / tugas sekolah', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000339', 'c3000001-0000-4000-8000-000000000023', '复习', 'fùxí • Contoh: 考前多复习生词。(Ulang kosakata sebelum tes.)', 'Mengulang pelajaran', 'Kata Kerja', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000340', 'c3000001-0000-4000-8000-000000000023', '预习', 'yùxí • Contoh: 上课前预习课文。(Pelajari dulu sebelum kelas.)', 'Mempersiapkan materi sebelum kelas', 'Kata Kerja', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000341', 'c3000001-0000-4000-8000-000000000023', '考试', 'kǎoshì • Contoh: 下周汉语考试。(Pekan depan ujian Mandarin.)', 'Ujian / tes', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000342', 'c3000001-0000-4000-8000-000000000023', '问题', 'wèntí • Contoh: 老师回答学生的问题。(Guru menjawab pertanyaan murid.)', 'Pertanyaan / masalah', 'Kata Benda', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000343', 'c3000001-0000-4000-8000-000000000023', '回答', 'huídá • Contoh: 请用汉语回答。(Silakan jawab pakai Mandarin.)', 'Menjawab', 'Kata Kerja', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000344', 'c3000001-0000-4000-8000-000000000023', '留学', 'liúxué • Contoh: 去中国留学一年。(Kuliah di Tiongkok setahun.)', 'Studi di luar negeri', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000345', 'c3000001-0000-4000-8000-000000000023', '奖学金', 'jiǎngxuéjīn • Contoh: 申请中国奖学金。(Mendaftar beasiswa Tiongkok.)', 'Beasiswa', 'Kata Benda', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000024', 'zh', 'Belajar Bahasa & Komunikasi Kantor HSK 1', 'Kosakata pelafalan, menerjemahkan, kosakata baru, dan berlatih mendengar-bicara.', 'work_study', 'translate', 'amber', 'HSK1', 24, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-03-bahasa-komunikasi'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000346', 'c3000001-0000-4000-8000-000000000024', '汉语', 'Hànyǔ • Contoh: 我喜欢学汉语。(Saya suka belajar Mandarin.)', 'Bahasa Mandarin', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000347', 'c3000001-0000-4000-8000-000000000024', '中文', 'Zhōngwén • Contoh: 会看中文报纸。(Bisa baca koran Mandarin.)', 'Bahasa Tionghoa / Mandarin', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000348', 'c3000001-0000-4000-8000-000000000024', '英文', 'Yīngwén • Contoh: 她的英文很流利。(Inggrisnya sangat lancar.)', 'Bahasa Inggris', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000349', 'c3000001-0000-4000-8000-000000000024', '汉字', 'Hànzì • Contoh: 每天练五个汉字。(Tiap hari latih 5 Hanzi.)', 'Aksara Hanzi', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000350', 'c3000001-0000-4000-8000-000000000024', '拼音', 'Pīnyīn • Contoh: 学会拼音好打字。(Paham Pinyin mudah mengetik.)', 'Pinyin (sistem ejaan)', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000351', 'c3000001-0000-4000-8000-000000000024', '发音', 'fāyīn • Contoh: 你的发音很标准。(Pelafalanmu sangat standar.)', 'Pelafalan / pengucapan', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000352', 'c3000001-0000-4000-8000-000000000024', '声调', 'shēngdiào • Contoh: 汉语有四个声调。(Mandarin punya 4 nada.)', 'Nada (intonasi Mandarin)', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000353', 'c3000001-0000-4000-8000-000000000024', '词典', 'cídiǎn • Contoh: 买一本汉印词典。(Beli kamus Mandarin-Indo.)', 'Kamus', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000354', 'c3000001-0000-4000-8000-000000000024', '生词', 'shēngcí • Contoh: 今天有十个生词。(Hari ini 10 kosakata baru.)', 'Kosakata baru', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000355', 'c3000001-0000-4000-8000-000000000024', '句子', 'jùzi • Contoh: 请读这个句子。(Tolong baca kalimat ini.)', 'Kalimat', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000356', 'c3000001-0000-4000-8000-000000000024', '意思', 'yìsi • Contoh: 这个词是什么意思？(Kata ini apa artinya?)', 'Arti / makna', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000357', 'c3000001-0000-4000-8000-000000000024', '明白', 'míngbai • Contoh: 老师，我明白了。(Guru, saya mengerti.)', 'Mengerti / paham', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000358', 'c3000001-0000-4000-8000-000000000024', '懂', 'dǒng • Contoh: 我听得懂。(Saya mengerti mendengarnya.)', 'Paham (kemampuan)', 'Kata Kerja', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000359', 'c3000001-0000-4000-8000-000000000024', '练习', 'liànxí • Contoh: 多练习口语。(Banyak berlatih percakapan.)', 'Berlatih / latihan', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000360', 'c3000001-0000-4000-8000-000000000024', '标准', 'biāozhǔn • Contoh: 她的普通话很标准。(Mandarinnya sangat baku.)', 'Baku / standar', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000025', 'zh', 'Telepon, Pesan & Email Profesional HSK 1', 'Berkomunikasi lewat telepon kantor, mengirim pesan email, dan membalas pesan rekan.', 'work_study', 'cards', 'violet', 'HSK1', 25, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-04-telepon-email'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000361', 'c3000001-0000-4000-8000-000000000025', '喂', 'wéi • Contoh: 喂，你好！(Halo — saat angkat telepon!)', 'Halo (di telepon)', 'Ungkapan', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000362', 'c3000001-0000-4000-8000-000000000025', '电话', 'diànhuà • Contoh: 这是我的电话号码。(Ini nomor teleponku.)', 'Telepon', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000363', 'c3000001-0000-4000-8000-000000000025', '打电话', 'dǎ diànhuà • Contoh: 我下午给你打电话。(Sore aku telepon kamu.)', 'Menelepon', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000364', 'c3000001-0000-4000-8000-000000000025', '号码', 'hàomǎ • Contoh: 请留一下手机号码。(Mohon tinggal nomor HP.)', 'Nomor (telepon / kamar)', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000365', 'c3000001-0000-4000-8000-000000000025', '发', 'fā • Contoh: 发邮件给经理。(Kirim email ke manajer.)', 'Mengirim (pesan/email)', 'Kata Kerja', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000366', 'c3000001-0000-4000-8000-000000000025', '邮件', 'yóujiàn • Contoh: 收到你的邮件了。(Sudah terima emailmu.)', 'Surat elektronik (email)', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000367', 'c3000001-0000-4000-8000-000000000025', '收到', 'shōudào • Contoh: 刚收到文件。(Baru saja menerima berkas.)', 'Menerima (pesan/paket)', 'Kata Kerja', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000368', 'c3000001-0000-4000-8000-000000000025', '文件', 'wénjiàn • Contoh: 请打印这个文件。(Tolong cetak berkas ini.)', 'Berkas / dokumen', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000369', 'c3000001-0000-4000-8000-000000000025', '网络', 'wǎngluò • Contoh: 公司网络很快。(Internet kantor sangat cepat.)', 'Jaringan internet', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000370', 'c3000001-0000-4000-8000-000000000025', '打字', 'dǎzì • Contoh: 学会用拼音打字。(Bisa mengetik memakai Pinyin.)', 'Mengetik', 'Kata Kerja', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000371', 'c3000001-0000-4000-8000-000000000025', '告诉', 'gàosu • Contoh: 请告诉我结果。(Tolong beri tahu saya hasilnya.)', 'Memberi tahu', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000372', 'c3000001-0000-4000-8000-000000000025', '联系', 'liánxì • Contoh: 保持联系！(Tetap jaga komunikasi!)', 'Menghubungi / kontak', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000373', 'c3000001-0000-4000-8000-000000000025', '消息', 'xiāoxi • Contoh: 今天有个好消息。(Hari ini ada kabar baik.)', 'Berita / pesan', 'Kata Benda', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000374', 'c3000001-0000-4000-8000-000000000025', '回复', 'huífù • Contoh: 等一下我回复你。(Sebentar saya balas pesanmu.)', 'Membalas (pesan)', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000375', 'c3000001-0000-4000-8000-000000000025', '确认', 'quèrèn • Contoh: 麻烦确认一下时间。(Mohon konfirmasi waktunya.)', 'Mengonfirmasi', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000026', 'zh', 'Janji Temu, Rencana & Target Kerja HSK 1', 'Mengatur jadwal rapat, batas waktu tugas, cuti, dan koordinasi jam kerja.', 'work_study', 'clock', 'cyan', 'HSK1', 26, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-05-jadwal-rencana'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000376', 'c3000001-0000-4000-8000-000000000026', '时间', 'shíjiān • Contoh: 明天有时间吗？(Besok ada waktu?)', 'Waktu', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000377', 'c3000001-0000-4000-8000-000000000026', '打算', 'dǎsuàn • Contoh: 打算下周去出差。(Berencana tugas luar minggu depan.)', 'Berencana', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000378', 'c3000001-0000-4000-8000-000000000026', '准备', 'zhǔnbèi • Contoh: 已经准备好了。(Sudah siap sepenuhnya.)', 'Bersiap / menyiapkan', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000379', 'c3000001-0000-4000-8000-000000000026', '开始', 'kāishǐ • Contoh: 九点开始开会。(Jam sembilan rapat dimulai.)', 'Memulai', 'Kata Kerja', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000380', 'c3000001-0000-4000-8000-000000000026', '结束', 'jiéshù • Contoh: 会议五点结束。(Rapat selesai jam lima.)', 'Berakhir / selesai', 'Kata Kerja', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000381', 'c3000001-0000-4000-8000-000000000026', '准时', 'zhǔnshí • Contoh: 每天准时到公司。(Tiba kantor tepat waktu tiap hari.)', 'Tepat waktu', 'Kata Sifat', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000382', 'c3000001-0000-4000-8000-000000000026', '迟到', 'chídào • Contoh: 下雨差点迟到。(Hujan hampir membuat terlambat.)', 'Terlambat', 'Kata Kerja', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000383', 'c3000001-0000-4000-8000-000000000026', '请假', 'qǐngjià • Contoh: 生病向老师请假。(Sakit izin tidak hadir ke guru.)', 'Meminta izin cuti/absen', 'Kata Kerja', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000384', 'c3000001-0000-4000-8000-000000000026', '有空', 'yǒukòng • Contoh: 晚上有空见面吗？(Malam luang untuk bertemu?)', 'Memiliki waktu luang', 'Kata Kerja', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000385', 'c3000001-0000-4000-8000-000000000026', '一起', 'yìqǐ • Contoh: 大家一起努力！(Mari berjuang bersama!)', 'Bersama-sama', 'Kata Keterangan', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000386', 'c3000001-0000-4000-8000-000000000026', '帮', 'bāng • Contoh: 谢谢你帮我完成。(Makasih bantu menyelesaikannya.)', 'Membantu', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000387', 'c3000001-0000-4000-8000-000000000026', '完成', 'wánchéng • Contoh: 按时完成报告。(Selesaikan laporan tepat waktu.)', 'Menyelesaikan tuntas', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000388', 'c3000001-0000-4000-8000-000000000026', '重要', 'zhòngyào • Contoh: 这件事非常重要。(Hal ini amat penting.)', 'Penting', 'Kata Sifat', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000389', 'c3000001-0000-4000-8000-000000000026', '必须', 'bìxū • Contoh: 今天必须交作业。(Hari ini wajib kumpul tugas.)', 'Harus / wajib', 'Kata Bantu', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000390', 'c3000001-0000-4000-8000-000000000026', '应该', 'yīnggāi • Contoh: 大家应该注意休息。(Sebaiknya jaga istirahat.)', 'Sebaiknya / seharusnya', 'Kata Bantu', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000027', 'zh', 'Kerja Sama Tim & Penyelesaian Masalah HSK 1', 'Kata kerja aksi kantor dan kampus untuk diskusi kelompok, ide, solusi, serta apresiasi.', 'work_study', 'person-simple-run', 'emerald', 'HSK1', 27, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-06-kolaborasi-sikap'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000391', 'c3000001-0000-4000-8000-000000000027', '帮助', 'bāngzhù • Contoh: 感谢您的帮助。(Terima kasih atas bantuan Anda.)', 'Bantuan / membantu', 'Kata Kerja', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000392', 'c3000001-0000-4000-8000-000000000027', '同意', 'tóngyì • Contoh: 大家同意这个方案。(Semua setuju rencana ini.)', 'Menyetujui', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000393', 'c3000001-0000-4000-8000-000000000027', '决定', 'juédìng • Contoh: 老板决定了时间。(Bos sudah tentukan jadwal.)', 'Memutuskan / keputusan', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000394', 'c3000001-0000-4000-8000-000000000027', '选择', 'xuǎnzé • Contoh: 有两个选择。(Ada dua pilihan.)', 'Memilih / pilihan', 'Kata Kerja', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000395', 'c3000001-0000-4000-8000-000000000027', '建议', 'jiànyì • Contoh: 给你一个建议。(Beri kamu satu saran.)', 'Saran / menyarankan', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000396', 'c3000001-0000-4000-8000-000000000027', '办法', 'bànfǎ • Contoh: 一定有办法的。(Pasti ada jalannya.)', 'Cara / solusi', 'Kata Benda', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000397', 'c3000001-0000-4000-8000-000000000027', '主意', 'zhǔyi • Contoh: 这是个好主意。(Ini ide yang bagus.)', 'Ide / gagasan', 'Kata Benda', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000398', 'c3000001-0000-4000-8000-000000000027', '检查', 'jiǎnchá • Contoh: 交以前检查一下。(Periksa dulu sebelum dikumpul.)', 'Memeriksa / mengecek', 'Kata Kerja', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000399', 'c3000001-0000-4000-8000-000000000027', '错', 'cuò • Contoh: 对不起，我写错了。(Maaf, saya salah tulis.)', 'Salah / keliru', 'Kata Sifat', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000400', 'c3000001-0000-4000-8000-000000000027', '对', 'duì • Contoh: 你说得非常对！(Ucapanmu benar sekali!)', 'Benar / tepat', 'Kata Sifat', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000401', 'c3000001-0000-4000-8000-000000000027', '认真', 'rènzhēn • Contoh: 他学习非常认真。(Dia belajar sangat tekun.)', 'Serius / tekun', 'Kata Sifat', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000402', 'c3000001-0000-4000-8000-000000000027', '努力', 'nǔlì • Contoh: 一起努力工作！(Bekerja keras bersama!)', 'Berusaha keras', 'Kata Sifat', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000403', 'c3000001-0000-4000-8000-000000000027', '简单', 'jiǎndān • Contoh: 这个问题很简单。(Masalah ini sederhana.)', 'Sederhana / mudah', 'Kata Sifat', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000404', 'c3000001-0000-4000-8000-000000000027', '方便', 'fāngbiàn • Contoh: 下午四点方便吗？(Jam 4 sore apakah pas/praktis?)', 'Praktis / cocok waktunya', 'Kata Sifat', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000405', 'c3000001-0000-4000-8000-000000000027', '满意', 'mǎnyì • Contoh: 客户非常满意。(Klien sangat puas.)', 'Puas', 'Kata Sifat', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000028', 'zh', 'Target Karier, Prestasi & Pengalaman HSK 1', 'Menyampaikan pencapaian, pengalaman belajar, serta cita-cita kerja di masa depan.', 'work_study', 'sparkle', 'rose', 'HSK1', 28, '2026-12-10T00:00:00+00:00', 'zh-hsk1-work-07-karier-ujian'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000406', 'c3000001-0000-4000-8000-000000000028', '成绩', 'chéngjì • Contoh: 这次考试成绩很好。(Nilai ujian kali ini bagus.)', 'Nilai / prestasi', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000407', 'c3000001-0000-4000-8000-000000000028', '进步', 'jìnbù • Contoh: 你的汉语进步真快！(Mandarinmu maju cepat!)', 'Kemajuan / berkembang', 'Kata Kerja', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000408', 'c3000001-0000-4000-8000-000000000028', '机会', 'jīhuì • Contoh: 很好的工作机会。(Peluang kerja yang bagus.)', 'Kesempatan / peluang', 'Kata Benda', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000409', 'c3000001-0000-4000-8000-000000000028', '经验', 'jīngyàn • Contoh: 有两年的工作经验。(Punya pengalaman kerja 2 tahun.)', 'Pengalaman', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000410', 'c3000001-0000-4000-8000-000000000028', '能力', 'nénglì • Contoh: 提高语言能力。(Tingkatkan kemampuan bahasa.)', 'Kemampuan', 'Kata Benda', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000411', 'c3000001-0000-4000-8000-000000000028', '成功', 'chénggōng • Contoh: 祝你成功！(Semoga kamu berhasil!)', 'Berhasil / sukses', 'Kata Kerja', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000412', 'c3000001-0000-4000-8000-000000000028', '通过', 'tōngguò • Contoh: 希望通过 HSK 考试。(Berharap lulus ujian HSK.)', 'Lulus / melewati', 'Kata Kerja', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000413', 'c3000001-0000-4000-8000-000000000028', '文化', 'wénhuà • Contoh: 了解中国文化。(Mengenal budaya Tiongkok.)', 'Budaya', 'Kata Benda', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000414', 'c3000001-0000-4000-8000-000000000028', '历史', 'lìshǐ • Contoh: 对历史很感兴趣。(Tertarik pada sejarah.)', 'Sejarah', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000415', 'c3000001-0000-4000-8000-000000000028', '新闻', 'xīnwén • Contoh: 每天看国际新闻。(Tiap hari baca berita dunia.)', 'Berita', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000416', 'c3000001-0000-4000-8000-000000000028', '介绍', 'jièshào • Contoh: 请介绍一下自己。(Silakan perkenalkan dirimu.)', 'Memperkenalkan', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000417', 'c3000001-0000-4000-8000-000000000028', '欢迎', 'huānyíng • Contoh: 欢迎加入我们公司！(Selamat bergabung di perusahaan kami!)', 'Menyambut', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000418', 'c3000001-0000-4000-8000-000000000028', '参加', 'cānjiā • Contoh: 参加汉字比赛。(Ikut lomba Hanzi.)', 'Ikut serta / berpartisipasi', 'Kata Kerja', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000419', 'c3000001-0000-4000-8000-000000000028', '毕业', 'bìyè • Contoh: 明年大学毕业。(Tahun depan lulus kuliah.)', 'Lulus sekolah/kuliah', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000420', 'c3000001-0000-4000-8000-000000000028', '非常', 'fēicháng • Contoh: 非常感谢您！(Terima kasih banyak!)', 'Sangat / amat', 'Kata Keterangan', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000029', 'zh', 'Pasangan Kontras 4 Nada Pinyin HSK 1', 'Latih kepekaan telinga pada pasangan kata bermakna jauh berbeda akibat perbedaan nada.', 'pinyin_radicals', 'translate', 'amber', 'HSK1', 29, '2026-12-10T00:00:00+00:00', 'zh-hsk1-rad-01-kontras-nada'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000421', 'c3000001-0000-4000-8000-000000000029', '妈 vs 马', 'mā (ibu) vs mǎ (kuda) • Nada 1 datar vs Nada 3 rendah', 'Perbedaan makna ibu vs kuda karena nada', 'Radikal / Hanzi', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000422', 'c3000001-0000-4000-8000-000000000029', '买 vs 卖', 'mǎi (membeli) vs mài (menjual) • Nada 3 vs Nada 4 tegas', 'Beli (mǎi) vs Jual (mài)', 'Radikal / Hanzi', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000423', 'c3000001-0000-4000-8000-000000000029', '问 vs 吻', 'wèn (bertanya) vs wěn (mencium) • Nada 4 vs Nada 3', 'Bertanya (wèn) vs Mencium (wěn)', 'Radikal / Hanzi', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000424', 'c3000001-0000-4000-8000-000000000029', '睡 vs 水', 'shuì (tidur) vs shuǐ (air) • Nada 4 vs Nada 3', 'Tidur (shuì) vs Air (shuǐ)', 'Radikal / Hanzi', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000425', 'c3000001-0000-4000-8000-000000000029', '书 vs 树', 'shū (buku) vs shù (pohon) • Nada 1 vs Nada 4', 'Buku (shū) vs Pohon (shù)', 'Radikal / Hanzi', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000426', 'c3000001-0000-4000-8000-000000000029', '茶 vs 查', 'chá (teh) vs chá / chā • Contoh: 喝茶 vs 检查', 'Teh (chá) vs Memeriksa (jiǎnchá)', 'Radikal / Hanzi', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000427', 'c3000001-0000-4000-8000-000000000029', '吃 vs 迟', 'chī (makan) vs chí (terlambat) • Nada 1 vs Nada 2', 'Makan (chī) vs Terlambat (chídào)', 'Radikal / Hanzi', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000428', 'c3000001-0000-4000-8000-000000000029', '八 vs 爸', 'bā (delapan) vs bà (ayah) • Nada 1 vs Nada 4', 'Delapan (bā) vs Ayah (bàba)', 'Radikal / Hanzi', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000429', 'c3000001-0000-4000-8000-000000000029', '几 vs 记', 'jǐ (berapa) vs jì (ingat/catat) • Nada 3 vs Nada 4', 'Berapa (jǐ) vs Mengingat (jìde)', 'Radikal / Hanzi', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000430', 'c3000001-0000-4000-8000-000000000029', '哪 vs 那', 'nǎ (mana) vs nà (itu) • Nada 3 vs Nada 4', 'Mana (nǎ) vs Itu (nà)', 'Radikal / Hanzi', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000431', 'c3000001-0000-4000-8000-000000000029', '请 vs 晴', 'qǐng (silakan) vs qíng (cerah) • Nada 3 vs Nada 2', 'Silakan (qǐng) vs Cerah (qíngtiān)', 'Radikal / Hanzi', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000432', 'c3000001-0000-4000-8000-000000000029', '想 vs 向', 'xiǎng (ingin) vs xiàng (mengarah) • Nada 3 vs Nada 4', 'Ingin (xiǎng) vs Menuju ke (xiàng)', 'Radikal / Hanzi', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000433', 'c3000001-0000-4000-8000-000000000029', '有 vs 友', 'yǒu (punya) vs yǒu (teman) • Contoh: 有很多朋友', 'Punya (yǒu) & Teman (péngyou)', 'Radikal / Hanzi', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000434', 'c3000001-0000-4000-8000-000000000029', '一 vs 以', 'yī (satu) vs yǐ (dengan/untuk) • Contoh: 一个人 vs 可以', 'Satu (yī) & Boleh (kěyǐ)', 'Radikal / Hanzi', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000435', 'c3000001-0000-4000-8000-000000000029', '坐 vs 做', 'zuò (duduk) vs zuò (membuat) • Contoh: 请坐 vs 做饭', 'Duduk (zuò) vs Melakukan/Masak (zuò)', 'Radikal / Hanzi', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000030', 'zh', 'Aturan Sandhi Nada & Suku Kata Netral', 'Kata-kata HSK 1 yang nadanya berubah otomatis saat digabungkan dalam ucapan alami.', 'pinyin_radicals', 'sparkle', 'blue', 'HSK1', 30, '2026-12-10T00:00:00+00:00', 'zh-hsk1-rad-02-sandhi-netral'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000436', 'c3000001-0000-4000-8000-000000000030', '你好', 'nǐ hǎo (dibaca ní hǎo) • Sandhi 3 + 3 menjadi 2 + 3', 'Halo (salam pembuka)', 'Radikal / Hanzi', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000437', 'c3000001-0000-4000-8000-000000000030', '很好', 'hěn hǎo (dibaca hén hǎo) • Nada 3 berurutan berubah naik', 'Sangat baik / baik', 'Radikal / Hanzi', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000438', 'c3000001-0000-4000-8000-000000000030', '可以', 'kěyǐ (dibaca kéyǐ) • Contoh: 这里可以坐吗？', 'Boleh / diizinkan', 'Radikal / Hanzi', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000439', 'c3000001-0000-4000-8000-000000000030', '水果', 'shuǐguǒ (dibaca shuíguǒ) • Contoh: 我爱吃水果。', 'Buah-buahan', 'Radikal / Hanzi', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000440', 'c3000001-0000-4000-8000-000000000030', '手表', 'shǒubiǎo (dibaca shóubiǎo) • Contoh: 你的手表真好看。', 'Jam tangan', 'Radikal / Hanzi', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000441', 'c3000001-0000-4000-8000-000000000030', '不是', 'bú shì (bù → bú sebelum Nada 4) • Contoh: 我不是医生。', 'Bukan', 'Radikal / Hanzi', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000442', 'c3000001-0000-4000-8000-000000000030', '不去', 'bú qù (bù → bú sebelum Nada 4) • Contoh: 我明天不去。', 'Tidak pergi', 'Radikal / Hanzi', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000443', 'c3000001-0000-4000-8000-000000000030', '不错', 'bú cuò (bù → bú sebelum Nada 4) • Contoh: 这个菜不错！', 'Lumayan bagus', 'Radikal / Hanzi', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000444', 'c3000001-0000-4000-8000-000000000030', '不会', 'bú huì (bù → bú sebelum Nada 4) • Contoh: 我不会写。', 'Tidak bisa / tidak akan', 'Radikal / Hanzi', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000445', 'c3000001-0000-4000-8000-000000000030', '一个', 'yí ge (yī → yí sebelum Nada 4) • Contoh: 一个苹果。', 'Satu buah / seorang', 'Radikal / Hanzi', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000446', 'c3000001-0000-4000-8000-000000000030', '一天', 'yì tiān (yī → yì sebelum Nada 1/2/3) • Contoh: 工作一天。', 'Satu hari penuh', 'Radikal / Hanzi', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000447', 'c3000001-0000-4000-8000-000000000030', '朋友', 'péngyou (suku kata ke-2 nada netral) • Contoh: 好朋友。', 'Teman', 'Radikal / Hanzi', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000448', 'c3000001-0000-4000-8000-000000000030', '桌子', 'zhuōzi (akhiran -zi selalu nada netral) • Contoh: 桌子上。', 'Meja', 'Radikal / Hanzi', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000449', 'c3000001-0000-4000-8000-000000000030', '妈妈', 'māma (pengulangan kedua nada netral) • Contoh: 我爱妈妈。', 'Ibu', 'Radikal / Hanzi', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000450', 'c3000001-0000-4000-8000-000000000030', '东西', 'dōngxi (bila berarti barang, xi nada netral)', 'Barang / benda', 'Radikal / Hanzi', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000031', 'zh', 'Radikal Orang (亻) & Mulut (口) dalam Hanzi', 'Tebak makna aksara baru dengan mudah hanya dari radikal manusia 亻 dan mulut 口 di sisi kiri.', 'pinyin_radicals', 'book', 'emerald', 'HSK1', 31, '2026-12-10T00:00:00+00:00', 'zh-hsk1-rad-03-radikal-orang'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000451', 'c3000001-0000-4000-8000-000000000031', '人', 'rén • Hanzi dasar: orang berdiri dua kaki', 'Orang / manusia', 'Radikal / Hanzi', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000452', 'c3000001-0000-4000-8000-000000000031', '你', 'nǐ • Pakai radikal orang 亻 (bicara ke orang di depan)', 'Kamu', 'Radikal / Hanzi', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000453', 'c3000001-0000-4000-8000-000000000031', '他', 'tā • Pakai radikal orang 亻 + 也', 'Dia (laki-laki)', 'Radikal / Hanzi', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000454', 'c3000001-0000-4000-8000-000000000031', '们', 'men (nada netral) • Pakai radikal 亻 + 门 (orang dalam jamak)', 'Penanda jamak (kami/kalian)', 'Radikal / Hanzi', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000455', 'c3000001-0000-4000-8000-000000000031', '做', 'zuò • Pakai radikal 亻 + 故 (aktivitas manusia)', 'Melakukan / membuat', 'Radikal / Hanzi', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000456', 'c3000001-0000-4000-8000-000000000031', '住', 'zhù • Pakai radikal 亻 + 主 (orang menetap)', 'Tinggal / menetap', 'Radikal / Hanzi', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000457', 'c3000001-0000-4000-8000-000000000031', '休', 'xiū • Orang 亻 bersandar di pohon 木 = beristirahat!', 'Istirahat (dalam 休息)', 'Radikal / Hanzi', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000458', 'c3000001-0000-4000-8000-000000000031', '体', 'tǐ • Pakai radikal 亻 + 本 (tubuh manusia)', 'Tubuh / badan (dalam 身体)', 'Radikal / Hanzi', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000459', 'c3000001-0000-4000-8000-000000000031', '口', 'kǒu • Hanzi dasar berbentuk mulut terbuka', 'Mulut / anggota keluarga', 'Radikal / Hanzi', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000460', 'c3000001-0000-4000-8000-000000000031', '吃', 'chī • Pakai radikal mulut 口 (makan)', 'Makan', 'Radikal / Hanzi', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000461', 'c3000001-0000-4000-8000-000000000031', '喝', 'hē • Pakai radikal mulut 口 (minum)', 'Minum', 'Radikal / Hanzi', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000462', 'c3000001-0000-4000-8000-000000000031', '叫', 'jiào • Pakai radikal mulut 口 (memanggil nama)', 'Bernama / dipanggil', 'Radikal / Hanzi', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000463', 'c3000001-0000-4000-8000-000000000031', '听', 'tīng • Pakai radikal mulut 口 + 斤 (menyimak ucapan)', 'Mendengarkan', 'Radikal / Hanzi', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000464', 'c3000001-0000-4000-8000-000000000031', '吗', 'ma (nada netral) • Radikal mulut 口 + 马 (partikel lisan)', 'Apakah (partikel tanya)', 'Radikal / Hanzi', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000465', 'c3000001-0000-4000-8000-000000000031', '哪', 'nǎ • Memakai radikal mulut 口 di kiri agar beda dari 那', 'Mana?', 'Radikal / Hanzi', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000032', 'zh', 'Radikal Air (氵), Matahari (日) & Kayu (木)', 'Kenali pola visual alam di puluhan Hanzi HSK 1 supaya mudah mengingat tulisan sekaligus maknanya.', 'pinyin_radicals', 'sparkle', 'cyan', 'HSK1', 32, '2026-12-10T00:00:00+00:00', 'zh-hsk1-rad-04-radikal-alam'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000466', 'c3000001-0000-4000-8000-000000000032', '水', 'shuǐ • Hanzi dasar: aliran sungai bercabang', 'Air', 'Radikal / Hanzi', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000467', 'c3000001-0000-4000-8000-000000000032', '没', 'méi • Tiga titik air 氵 di kiri (seperti hanyut/tiada)', 'Tidak ada / belum', 'Radikal / Hanzi', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000468', 'c3000001-0000-4000-8000-000000000032', '汉', 'hàn • Tiga titik air 氵 + 又 (dari Sungai Han)', 'Etnis Han / Mandarin (汉字)', 'Radikal / Hanzi', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000469', 'c3000001-0000-4000-8000-000000000032', '洗', 'xǐ • Tiga titik air 氵 + 先 (mencuci dengan air)', 'Mencuci (dalam 洗手间)', 'Radikal / Hanzi', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000470', 'c3000001-0000-4000-8000-000000000032', '游', 'yóu • Tiga titik air 氵 (berenang di air)', 'Berenang / wisata (游泳)', 'Radikal / Hanzi', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000471', 'c3000001-0000-4000-8000-000000000032', '日', 'rì • Piktogram jendela matahari', 'Matahari / hari', 'Radikal / Hanzi', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000472', 'c3000001-0000-4000-8000-000000000032', '明', 'míng • Matahari 日 + Bulan 月 bersama = terang / esok!', 'Besok / terang (明天)', 'Radikal / Hanzi', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000473', 'c3000001-0000-4000-8000-000000000032', '时', 'shí • Matahari 日 + 寸 (mengukur gerak waktu)', 'Waktu / jam (时候)', 'Radikal / Hanzi', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000474', 'c3000001-0000-4000-8000-000000000032', '早', 'zǎo • Matahari 日 tepat naik di atas = pagi!', 'Pagi / lebih awal (早上)', 'Radikal / Hanzi', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000475', 'c3000001-0000-4000-8000-000000000032', '晴', 'qíng • Matahari 日 bersinar cerah (青)', 'Cerah tanpa hujan (晴天)', 'Radikal / Hanzi', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000476', 'c3000001-0000-4000-8000-000000000032', '木', 'mù • Piktogram pohon dengan dahan dan akar', 'Kayu / pohon', 'Radikal / Hanzi', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000477', 'c3000001-0000-4000-8000-000000000032', '杯', 'bēi • Radikal kayu 木 + 不 (gelas tradisional dari kayu)', 'Gelas (杯子)', 'Radikal / Hanzi', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000478', 'c3000001-0000-4000-8000-000000000032', '桌', 'zhuō • Bagian bawah memakai radikal kayu 木', 'Meja (桌子)', 'Radikal / Hanzi', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000479', 'c3000001-0000-4000-8000-000000000032', '椅', 'yǐ • Radikal kayu 木 + 奇 (kursi kayu)', 'Kursi (椅子)', 'Radikal / Hanzi', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000480', 'c3000001-0000-4000-8000-000000000032', '校', 'xiào • Radikal kayu 木 + 交 (bangunan kayu sekolah)', 'Sekolah (学校)', 'Radikal / Hanzi', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000033', 'zh', 'Radikal Hati (心/忄), Bahasa (讠) & Gerak (辶)', 'Kelompok karakter perasaan, kata kerja bicara dengan 讠, serta kata gerak perjalanan 辶.', 'pinyin_radicals', 'translate', 'rose', 'HSK1', 33, '2026-12-10T00:00:00+00:00', 'zh-hsk1-rad-05-radikal-hati-bicara'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000481', 'c3000001-0000-4000-8000-000000000033', '心', 'xīn • Hanzi dasar: gambar jantung / hati', 'Hati / perasaan', 'Radikal / Hanzi', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000482', 'c3000001-0000-4000-8000-000000000033', '您', 'nín • Kamu 你 di atas + Hati 心 = Anda hormat!', 'Anda (bentuk hormat)', 'Radikal / Hanzi', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000483', 'c3000001-0000-4000-8000-000000000033', '想', 'xiǎng • 相 di atas + Hati 心 = memikirkan / ingin', 'Ingin / berpikir / rindu', 'Radikal / Hanzi', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000484', 'c3000001-0000-4000-8000-000000000033', '快', 'kuài • Radikal hati tegak 忄 + 夬', 'Cepat / gembira (快乐)', 'Radikal / Hanzi', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000485', 'c3000001-0000-4000-8000-000000000033', '懂', 'dǒng • Radikal hati 忄 + 董 (memahami di dalam hati)', 'Mengerti / paham', 'Radikal / Hanzi', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000486', 'c3000001-0000-4000-8000-000000000033', '说', 'shuō • Radikal bicara 讠 di kiri + 兑', 'Berbicara / berkata', 'Radikal / Hanzi', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000487', 'c3000001-0000-4000-8000-000000000033', '话', 'huà • Radikal bicara 讠 + 舌 (ucapan lidah)', 'Perkataan / ucapan (说话)', 'Radikal / Hanzi', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000488', 'c3000001-0000-4000-8000-000000000033', '请', 'qǐng • Radikal bicara 讠 + 青 (ucapan memohon sopan)', 'Silakan / mohon', 'Radikal / Hanzi', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000489', 'c3000001-0000-4000-8000-000000000033', '谢', 'xiè • Radikal bicara 讠 + 射 (ucapan terima kasih)', 'Berterima kasih (谢谢)', 'Radikal / Hanzi', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000490', 'c3000001-0000-4000-8000-000000000033', '认', 'rèn • Radikal bicara 讠 + 人 (mengenali orang)', 'Mengenal (认识)', 'Radikal / Hanzi', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000491', 'c3000001-0000-4000-8000-000000000033', '读', 'dú • Radikal bicara 讠 + 卖 (membaca dengan suara)', 'Membaca nyaring', 'Radikal / Hanzi', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000492', 'c3000001-0000-4000-8000-000000000033', '这', 'zhè • Radikal jalan 辶 menuntun penunjuk dekat', 'Ini', 'Radikal / Hanzi', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000493', 'c3000001-0000-4000-8000-000000000033', '那', 'nà • Kata tunjuk jarak jauh', 'Itu', 'Radikal / Hanzi', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000494', 'c3000001-0000-4000-8000-000000000033', '进', 'jìn • Radikal jalan 辶 + 井 (melangkah masuk)', 'Masuk (请进)', 'Radikal / Hanzi', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000495', 'c3000001-0000-4000-8000-000000000033', '远', 'yuǎn • Radikal jalan 辶 + 元 (perjalanan jauh)', 'Jauh', 'Radikal / Hanzi', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000034', 'zh', 'Piktogram Asli & Perbedaan Goresan PRC', 'Karakter gambar langsung dan empat karakter utama dengan urutan goresan resmi Tiongkok (PRC).', 'pinyin_radicals', 'book', 'violet', 'HSK1', 34, '2026-12-10T00:00:00+00:00', 'zh-hsk1-rad-06-piktogram-goresan'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000496', 'c3000001-0000-4000-8000-000000000034', '火', 'huǒ • Piktogram lidah api menyala', 'Api (火车 = kereta api)', 'Radikal / Hanzi', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000497', 'c3000001-0000-4000-8000-000000000034', '山', 'shān • Tiga puncak pegunungan menjulang', 'Gunung', 'Radikal / Hanzi', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000498', 'c3000001-0000-4000-8000-000000000034', '月', 'yuè • Sabit bulan di langit malam', 'Bulan kalender', 'Radikal / Hanzi', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000499', 'c3000001-0000-4000-8000-000000000034', '女', 'nǚ • Siluet perempuan anggun', 'Perempuan', 'Radikal / Hanzi', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000500', 'c3000001-0000-4000-8000-000000000034', '子', 'zǐ • Gambar bayi kecil di gendongan', 'Anak / akhiran benda', 'Radikal / Hanzi', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000501', 'c3000001-0000-4000-8000-000000000034', '好', 'hǎo • 女 (perempuan) + 子 (anak) = harmonis / baik!', 'Baik / bagus / sehat', 'Radikal / Hanzi', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000502', 'c3000001-0000-4000-8000-000000000034', '大', 'dà • Orang membentangkan kedua tangan lebar', 'Besar', 'Radikal / Hanzi', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000503', 'c3000001-0000-4000-8000-000000000034', '小', 'xiǎo • Garis tengah diapit dua titik mungil', 'Kecil', 'Radikal / Hanzi', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000504', 'c3000001-0000-4000-8000-000000000034', '中', 'zhōng • Garis panah menembus tepat di tengah kotak', 'Tengah / Tiongkok (中国)', 'Radikal / Hanzi', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000505', 'c3000001-0000-4000-8000-000000000034', '门', 'mén • Sepasang daun pintu gerbang', 'Pintu', 'Radikal / Hanzi', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000506', 'c3000001-0000-4000-8000-000000000034', '车', 'chē • Roda dan sumbu kereta terlihat dari atas', 'Kendaraan / mobil / kereta', 'Radikal / Hanzi', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000507', 'c3000001-0000-4000-8000-000000000034', '田', 'tián • Urutan PRC: garis datar tengah dulu sebelum tiang tengah', 'Sawah / ladang', 'Radikal / Hanzi', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000508', 'c3000001-0000-4000-8000-000000000034', '右', 'yòu • Urutan PRC: datar horizontal dulu baru miring ke kiri!', 'Kanan', 'Radikal / Hanzi', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000509', 'c3000001-0000-4000-8000-000000000034', '万', 'wàn • Urutan PRC: datar atas, sudut berkait, baru miring kiri', 'Sepuluh ribu', 'Radikal / Hanzi', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000510', 'c3000001-0000-4000-8000-000000000034', '方', 'fāng • Urutan PRC: titik atas, datar, sudut kanan, baru miring kiri', 'Arah / persegi', 'Radikal / Hanzi', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000035', 'zh', 'Kata Satuan Wajib & Takaran Benda HSK 1', 'Menguasai pasangan angka dan kata satuan inti untuk ujian membaca HSK 1.', 'academic_hsk', 'cards', 'blue', 'HSK1', 35, '2026-12-10T00:00:00+00:00', 'zh-hsk1-acad-01-kata-satuan'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000511', 'c3000001-0000-4000-8000-000000000035', '个', 'gè / ge • Contoh: 三个苹果。(Tiga buah apel.)', 'Satuan benda & orang umum', 'Angka & Takaran', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000512', 'c3000001-0000-4000-8000-000000000035', '本', 'běn • Contoh: 一本词典。(Sebuah kamus.)', 'Satuan buku & catatan', 'Angka & Takaran', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000513', 'c3000001-0000-4000-8000-000000000035', '口', 'kǒu • Contoh: 我家有四口人。(Keluargaku empat orang.)', 'Satuan jumlah anggota keluarga', 'Angka & Takaran', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000514', 'c3000001-0000-4000-8000-000000000035', '杯', 'bēi • Contoh: 两杯热茶。(Dua cangkir teh panas.)', 'Satuan gelas / cangkir', 'Angka & Takaran', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000515', 'c3000001-0000-4000-8000-000000000035', '件', 'jiàn • Contoh: 一件衣服。(Sebuah baju.)', 'Satuan pakaian & urusan', 'Angka & Takaran', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000516', 'c3000001-0000-4000-8000-000000000035', '张', 'zhāng • Contoh: 一张桌子。(Sebuah meja.)', 'Satuan benda datar (meja/kasur/kertas)', 'Angka & Takaran', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000517', 'c3000001-0000-4000-8000-000000000035', '支', 'zhī • Contoh: 两支笔。(Dua batang pulpen.)', 'Satuan benda memanjang (pulpen)', 'Angka & Takaran', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000518', 'c3000001-0000-4000-8000-000000000035', '只', 'zhī • Contoh: 一只小猫。(Seekor kucing kecil.)', 'Satuan hewan kecil / salah satu pasang', 'Angka & Takaran', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000519', 'c3000001-0000-4000-8000-000000000035', '台', 'tái • Contoh: 一台电脑。(Satu unit komputer.)', 'Satuan mesin / komputer / TV', 'Angka & Takaran', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000520', 'c3000001-0000-4000-8000-000000000035', '家', 'jiā • Contoh: 一家好公司。(Satu perusahaan bagus.)', 'Satuan toko / perusahaan / restoran', 'Angka & Takaran', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000521', 'c3000001-0000-4000-8000-000000000035', '位', 'wèi • Contoh: 这位是王老师。(Ini Bapak/Ibu Guru Wang.)', 'Satuan orang (sangat sopan)', 'Angka & Takaran', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000522', 'c3000001-0000-4000-8000-000000000035', '岁', 'suì • Contoh: 妹妹今年七岁。(Adik tujuh tahun.)', 'Satuan usia (tahun)', 'Angka & Takaran', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000523', 'c3000001-0000-4000-8000-000000000035', '次', 'cì • Contoh: 去过一次上海。(Pernah ke Shanghai sekali.)', 'Satuan kali (frekuensi)', 'Angka & Takaran', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000524', 'c3000001-0000-4000-8000-000000000035', '些', 'xiē • Contoh: 我买了一些水果。(Saya beli beberapa buah.)', 'Beberapa (jamak tak pasti)', 'Angka & Takaran', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000525', 'c3000001-0000-4000-8000-000000000035', '块', 'kuài • Contoh: 一共三十块钱。(Total tiga puluh Yuan.)', 'Satuan mata uang Yuan (lisan)', 'Angka & Takaran', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000036', 'zh', 'Kata Tanya Inti & Struktur Pertanyaan HSK 1', 'Seluruh kata tanya resmi yang selalu diuji di bagian listening dan reading ujian HSK 1.', 'academic_hsk', 'translate', 'emerald', 'HSK1', 36, '2026-12-10T00:00:00+00:00', 'zh-hsk1-acad-02-kata-tanya'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000526', 'c3000001-0000-4000-8000-000000000036', '什么', 'shénme • Contoh: 这是什么？(Ini apa?)', 'Apa?', 'Kata Tanya', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000527', 'c3000001-0000-4000-8000-000000000036', '谁', 'shéi • Contoh: 那个人是谁？(Orang itu siapa?)', 'Siapa?', 'Kata Tanya', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000528', 'c3000001-0000-4000-8000-000000000036', '哪', 'nǎ • Contoh: 你喜欢哪本书？(Suka buku yang mana?)', 'Yang mana?', 'Kata Tanya', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000529', 'c3000001-0000-4000-8000-000000000036', '哪儿', 'nǎr • Contoh: 书店在哪儿？(Di mana toko buku?)', 'Di mana?', 'Kata Tanya', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000530', 'c3000001-0000-4000-8000-000000000036', '几', 'jǐ • Contoh: 现在几点？(Sekarang jam berapa?)', 'Berapa (<10)?', 'Kata Tanya', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000531', 'c3000001-0000-4000-8000-000000000036', '多少', 'duōshao • Contoh: 这个多少钱？(Berapa harganya?)', 'Berapa banyak (>10)?', 'Kata Tanya', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000532', 'c3000001-0000-4000-8000-000000000036', '怎么', 'zěnme • Contoh: 怎么走？(Bagaimana jalannya?)', 'Bagaimana (cara)?', 'Kata Tanya', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000533', 'c3000001-0000-4000-8000-000000000036', '怎么样', 'zěnmeyàng • Contoh: 天气怎么样？(Bagaimana cuacanya?)', 'Bagaimana (keadaan/pendapat)?', 'Kata Tanya', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000534', 'c3000001-0000-4000-8000-000000000036', '为什么', 'wèishénme • Contoh: 为什么不喝茶？(Kenapa tak minum teh?)', 'Mengapa / kenapa?', 'Kata Tanya', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000535', 'c3000001-0000-4000-8000-000000000036', '什么时候', 'shénme shíhou • Contoh: 什么时候回家？(Kapan pulang?)', 'Kapan?', 'Kata Tanya', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000536', 'c3000001-0000-4000-8000-000000000036', '多大', 'duō dà • Contoh: 您今年多大？(Berapa usia Anda?)', 'Berapa umur (dewasa)?', 'Kata Tanya', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000537', 'c3000001-0000-4000-8000-000000000036', '多久', 'duōjiǔ • Contoh: 学习了多久？(Sudah belajar berapa lama?)', 'Berapa lama (durasi)?', 'Kata Tanya', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000538', 'c3000001-0000-4000-8000-000000000036', '吗', 'ma (nada netral) • Contoh: 你忙吗？(Apakah kamu sibuk?)', 'Apakah? (Ya/Tidak)', 'Partikel', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000539', 'c3000001-0000-4000-8000-000000000036', '呢', 'ne (nada netral) • Contoh: 我很好，你呢？(Saya baik, kamu?)', 'Bagaimana dengan...?', 'Partikel', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000540', 'c3000001-0000-4000-8000-000000000036', '还是', 'háishi • Contoh: 喝茶还是喝水？(Minum teh atau air?)', 'Atau? (tanya pilihan)', 'Kata Penghubung', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000037', 'zh', 'Partikel, Penyangkal & Kata Penghubung HSK 1', 'Pilar pembentuk kalimat utuh: 了, 的, 不, 没, 因为...所以..., 如果...就..., dan 比.', 'academic_hsk', 'cards', 'amber', 'HSK1', 37, '2026-12-10T00:00:00+00:00', 'zh-hsk1-acad-03-partikel-penghubung'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000541', 'c3000001-0000-4000-8000-000000000037', '的', 'de (nada netral) • Contoh: 妈妈的书。(Buku ibu.)', 'Partikel milik & deskripsi', 'Partikel', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000542', 'c3000001-0000-4000-8000-000000000037', '了', 'le (nada netral) • Contoh: 下雨了！(Sudah hujan!)', 'Penanda selesai / perubahan', 'Partikel', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000543', 'c3000001-0000-4000-8000-000000000037', '吧', 'ba (nada netral) • Contoh: 我们回家吧。(Yuk pulang.)', 'Partikel saran / ajakan ramah', 'Partikel', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000544', 'c3000001-0000-4000-8000-000000000037', '不', 'bù • Contoh: 我不想吃肉。(Saya tak ingin makan daging.)', 'Tidak (sekarang/kebiasaan)', 'Kata Keterangan', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000545', 'c3000001-0000-4000-8000-000000000037', '没有', 'méiyǒu • Contoh: 昨天没去上课。(Kemarin tak masuk kelas.)', 'Tidak punya / tidak (lampau)', 'Kata Keterangan', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000546', 'c3000001-0000-4000-8000-000000000037', '和', 'hé • Contoh: 爸爸和妈妈。(Ayah dan ibu.)', 'Dan (untuk kata benda)', 'Kata Penghubung', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000547', 'c3000001-0000-4000-8000-000000000037', '都', 'dōu • Contoh: 我们都学汉语。(Kami semua belajar Mandarin.)', 'Semuanya', 'Kata Keterangan', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000548', 'c3000001-0000-4000-8000-000000000037', '也', 'yě • Contoh: 我也很喜欢茶。(Saya juga suka teh.)', 'Juga', 'Kata Keterangan', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000549', 'c3000001-0000-4000-8000-000000000037', '很', 'hěn • Contoh: 今天很凉快。(Hari ini sejuk.)', 'Sangat / jembatan sifat', 'Kata Keterangan', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000550', 'c3000001-0000-4000-8000-000000000037', '太', 'tài • Contoh: 太贵了！(Terlalu mahal!)', 'Terlalu / amat', 'Kata Keterangan', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000551', 'c3000001-0000-4000-8000-000000000037', '因为', 'yīnwèi • Contoh: 因为生病没上班。(Karena sakit tak masuk.)', 'Karena', 'Kata Penghubung', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000552', 'c3000001-0000-4000-8000-000000000037', '所以', 'suǒyǐ • Contoh: 所以在家休息。(Jadi istirahat di rumah.)', 'Jadi / oleh karena itu', 'Kata Penghubung', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000553', 'c3000001-0000-4000-8000-000000000037', '但是', 'dànshì • Contoh: 很累，但是开心。(Capek tapi senang.)', 'Tetapi / namun', 'Kata Penghubung', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000554', 'c3000001-0000-4000-8000-000000000037', '如果', 'rúguǒ • Contoh: 如果明天晴天。(Jika besok cerah.)', 'Jika / kalau', 'Kata Penghubung', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000555', 'c3000001-0000-4000-8000-000000000037', '比', 'bǐ • Contoh: 火车比出租车便宜。(Kereta lebih murah dari taksi.)', 'Dibandingkan (perbandingan)', 'Partikel', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000038', 'zh', 'Kata Kunci Soal & Instruksi Ujian HSK 1', 'Kosa kata petunjuk resmi yang sering muncul saat mengerjakan tes membaca & mendengar HSK 1.', 'academic_hsk', 'translate', 'violet', 'HSK1', 38, '2026-12-10T00:00:00+00:00', 'zh-hsk1-acad-04-instruksi-ujian'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000556', 'c3000001-0000-4000-8000-000000000038', '考试', 'kǎoshì • Contoh: 参加 HSK 考试。(Mengikuti ujian HSK.)', 'Ujian / tes', 'Kata Benda', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000557', 'c3000001-0000-4000-8000-000000000038', '题', 'tí • Contoh: 第一题很容易。(Soal pertama mudah.)', 'Soal / butir pertanyaan', 'Kata Benda', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000558', 'c3000001-0000-4000-8000-000000000038', '选择', 'xuǎnzé • Contoh: 选择正确的答案。(Pilih jawaban yang benar.)', 'Memilih jawaban', 'Kata Kerja', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000559', 'c3000001-0000-4000-8000-000000000038', '答案', 'dáàn • Contoh: 写下你的答案。(Tulis jawabanmu.)', 'Jawaban / kunci jawaban', 'Kata Benda', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000560', 'c3000001-0000-4000-8000-000000000038', '对', 'duì • Contoh: 这个句子是对的。(Kalimat ini benar.)', 'Benar / tepat', 'Kata Sifat', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000561', 'c3000001-0000-4000-8000-000000000038', '错', 'cuò • Contoh: 听错了时间。(Salah dengar waktunya.)', 'Salah / keliru', 'Kata Sifat', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000562', 'c3000001-0000-4000-8000-000000000038', '第一', 'dì-yī • Contoh: 第一次来中国。(Pertama kali ke Tiongkok.)', 'Pertama (ke-1)', 'Angka & Takaran', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000563', 'c3000001-0000-4000-8000-000000000038', '第二', 'dì-èr • Contoh: 读第二遍录音。(Dengarkan rekaman ke-2.)', 'Kedua (ke-2)', 'Angka & Takaran', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000564', 'c3000001-0000-4000-8000-000000000038', '句子', 'jùzi • Contoh: 用新词造句子。(Buat kalimat dengan kata baru.)', 'Kalimat', 'Kata Benda', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000565', 'c3000001-0000-4000-8000-000000000038', '词语', 'cíyǔ • Contoh: 记住今天的词语。(Hafalkan kosakata hari ini.)', 'Kosakata / istilah', 'Kata Benda', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000566', 'c3000001-0000-4000-8000-000000000038', '意思', 'yìsi • Contoh: 明白这句话的意思。(Pahami arti kalimat ini.)', 'Arti / makna', 'Kata Benda', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000567', 'c3000001-0000-4000-8000-000000000038', '一样', 'yíyàng • Contoh: 意思完全一样。(Artinya persis sama.)', 'Sama seperti', 'Kata Sifat', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000568', 'c3000001-0000-4000-8000-000000000038', '开始', 'kāishǐ • Contoh: 现在开始考试。(Ujian dimulai sekarang.)', 'Mulai', 'Kata Kerja', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000569', 'c3000001-0000-4000-8000-000000000038', '结束', 'jiéshù • Contoh: 听力部分结束了。(Bagian menyimak berakhir.)', 'Selesai / berakhir', 'Kata Kerja', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000570', 'c3000001-0000-4000-8000-000000000038', '准备好', 'zhǔnbèihǎo • Contoh: 大家都准备好了。(Semua sudah siap.)', 'Sudah siap sepenuhnya', 'Kata Kerja', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000039', 'zh', 'Kata Kerja Bantu & Penentu Sikap HSK 1', 'Membedakan modal verb resmi wajib ujian HSK 1: 会 vs 能, 想 vs 要, 可以, dan 应该.', 'academic_hsk', 'sparkle', 'cyan', 'HSK1', 39, '2026-12-10T00:00:00+00:00', 'zh-hsk1-acad-05-kata-bantu'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000571', 'c3000001-0000-4000-8000-000000000039', '会', 'huì • Contoh: 我会开车了。(Saya sudah bisa menyetir.)', 'Bisa (hasil belajar) / akan', 'Kata Bantu', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000572', 'c3000001-0000-4000-8000-000000000039', '能', 'néng • Contoh: 今晚你能来吗？(Malam ini bisa datang?)', 'Bisa / sanggup (kondisi/izin)', 'Kata Bantu', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000573', 'c3000001-0000-4000-8000-000000000039', '可以', 'kěyǐ • Contoh: 可以用手机吗？(Boleh pakai ponsel?)', 'Boleh / dapat', 'Kata Bantu', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000574', 'c3000001-0000-4000-8000-000000000039', '想', 'xiǎng • Contoh: 想去上海看看。(Ingin jalan-jalan ke Shanghai.)', 'Ingin / berniat halus', 'Kata Bantu', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000575', 'c3000001-0000-4000-8000-000000000039', '要', 'yào • Contoh: 天黑了，我要回家。(Sudah gelap, saya mau pulang.)', 'Mau / harus / akan', 'Kata Bantu', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000576', 'c3000001-0000-4000-8000-000000000039', '应该', 'yīnggāi • Contoh: 应该多喝水。(Sebaiknya banyak minum air.)', 'Sebaiknya / seharusnya', 'Kata Bantu', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000577', 'c3000001-0000-4000-8000-000000000039', '必须', 'bìxū • Contoh: 必须认真复习。(Harus serius mengulang materi.)', 'Harus / wajib mutlak', 'Kata Bantu', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000578', 'c3000001-0000-4000-8000-000000000039', '愿意', 'yuànyì • Contoh: 我愿意帮助你。(Saya bersedia membantumu.)', 'Bersedia / rela', 'Kata Bantu', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000579', 'c3000001-0000-4000-8000-000000000039', '希望', 'xīwàng • Contoh: 希望明天不下雨。(Berharap besok tidak hujan.)', 'Berharap', 'Kata Kerja', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000580', 'c3000001-0000-4000-8000-000000000039', '喜欢', 'xǐhuan • Contoh: 喜欢学习外语。(Suka belajar bahasa asing.)', 'Menyukai', 'Kata Kerja', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000581', 'c3000001-0000-4000-8000-000000000039', '爱', 'ài • Contoh: 我爱我的家人。(Saya mencintai keluargaku.)', 'Mencintai / sangat gemar', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000582', 'c3000001-0000-4000-8000-000000000039', '需要', 'xūyào • Contoh: 需要休息两天。(Perlu beristirahat dua hari.)', 'Membutuhkan / perlu', 'Kata Kerja', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000583', 'c3000001-0000-4000-8000-000000000039', '正在', 'zhèngzài • Contoh: 正在听老师讲。(Sedang mendengarkan guru.)', 'Sedang berlangsung', 'Kata Keterangan', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000584', 'c3000001-0000-4000-8000-000000000039', '已经', 'yǐjīng • Contoh: 已经十一点了。(Sudah jam sebelas.)', 'Sudah / telah', 'Kata Keterangan', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000585', 'c3000001-0000-4000-8000-000000000039', '还', 'hái • Contoh: 我还想再买一本。(Saya masih mau beli satu lagi.)', 'Masih / juga masih', 'Kata Keterangan', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_decks ("id", "language_code", "title", "description", "category", "icon_name", "accent_color", "jlpt_level", "sort_order", "created_at", "slug") VALUES (
  'c3000001-0000-4000-8000-000000000040', 'zh', 'Penanda Urutan, Frekuensi & Kalimat Majemuk HSK 1', 'Kosa kata transisi cerita agar jawaban dialog dan bacaan terasa mengalir rapi.', 'academic_hsk', 'clock', 'emerald', 'HSK1', 40, '2026-12-10T00:00:00+00:00', 'zh-hsk1-acad-06-frekuensi-urutan'
) ON CONFLICT ("id") DO UPDATE SET "title" = EXCLUDED."title", "description" = EXCLUDED."description", "category" = EXCLUDED."category", "icon_name" = EXCLUDED."icon_name", "accent_color" = EXCLUDED."accent_color", "jlpt_level" = EXCLUDED."jlpt_level", "sort_order" = EXCLUDED."sort_order", "slug" = EXCLUDED."slug";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000586', 'c3000001-0000-4000-8000-000000000040', '先', 'xiān • Contoh: 我们先吃饭。(Kita makan dulu.)', 'Lebih dahulu / dulu', 'Kata Keterangan', 1, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000587', 'c3000001-0000-4000-8000-000000000040', '然后', 'ránhòu • Contoh: 先看书，然后休息。(Baca dulu, lalu istirahat.)', 'Lalu / kemudian', 'Kata Penghubung', 2, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000588', 'c3000001-0000-4000-8000-000000000040', '再', 'zài • Contoh: 请再说一遍！(Tolong ulangi sekali lagi!)', 'Lagi (belum terjadi)', 'Kata Keterangan', 3, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000589', 'c3000001-0000-4000-8000-000000000040', '又', 'yòu • Contoh: 今天又下雨了。(Hari ini turun hujan lagi.)', 'Lagi (sudah terjadi)', 'Kata Keterangan', 4, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000590', 'c3000001-0000-4000-8000-000000000040', '就', 'jiù • Contoh: 到家就给你打电话。(Sampai rumah langsung menelepon.)', 'Langsung / maka', 'Kata Keterangan', 5, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000591', 'c3000001-0000-4000-8000-000000000040', '才', 'cái • Contoh: 怎么现在才来？(Kok baru datang sekarang?)', 'Baru saja (lebih lambat)', 'Kata Keterangan', 6, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000592', 'c3000001-0000-4000-8000-000000000040', '常常', 'chángcháng • Contoh: 常常去图书馆。(Sering ke perpustakaan.)', 'Sering', 'Kata Keterangan', 7, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000593', 'c3000001-0000-4000-8000-000000000040', '总是', 'zǒngshì • Contoh: 他总是很准时。(Dia selalu tepat waktu.)', 'Selalu', 'Kata Keterangan', 8, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000594', 'c3000001-0000-4000-8000-000000000040', '有时', 'yǒushí • Contoh: 有时吃面条。(Kadang-kadang makan mie.)', 'Kadang-kadang', 'Kata Keterangan', 9, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000595', 'c3000001-0000-4000-8000-000000000040', '从', 'cóng • Contoh: 从周一到周五。(Dari Senin sampai Jumat.)', 'Dari', 'Partikel', 10, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000596', 'c3000001-0000-4000-8000-000000000040', '到', 'dào • Contoh: 什么时候到北京？(Kapan tiba di Beijing?)', 'Sampai / tiba', 'Kata Kerja', 11, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000597', 'c3000001-0000-4000-8000-000000000040', '或者', 'huòzhě • Contoh: 周六或者周日。(Sabtu atau Minggu.)', 'Atau (pernyataan)', 'Kata Penghubung', 12, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000598', 'c3000001-0000-4000-8000-000000000040', '非常', 'fēicháng • Contoh: 非常高兴认识你。(Amat senang mengenalmu.)', 'Sangat / luar biasa', 'Kata Keterangan', 13, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000599', 'c3000001-0000-4000-8000-000000000040', '最', 'zuì • Contoh: 最喜欢吃中国菜。(Paling suka masakan Tiongkok.)', 'Paling', 'Kata Keterangan', 14, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";
INSERT INTO flashcard_cards ("id", "deck_id", "front_text", "reading", "back_meaning", "part_of_speech", "sort_order", "created_at") VALUES (
  'c3100001-0000-4000-8000-000000000600', 'c3000001-0000-4000-8000-000000000040', '一共', 'yígòng • Contoh: 一共学了十个月。(Total belajar sepuluh bulan.)', 'Secara keseluruhan / total', 'Kata Keterangan', 15, '2026-12-10T00:00:00+00:00'
) ON CONFLICT ("id") DO UPDATE SET "front_text" = EXCLUDED."front_text", "reading" = EXCLUDED."reading", "back_meaning" = EXCLUDED."back_meaning", "part_of_speech" = EXCLUDED."part_of_speech", "sort_order" = EXCLUDED."sort_order";

COMMIT;
