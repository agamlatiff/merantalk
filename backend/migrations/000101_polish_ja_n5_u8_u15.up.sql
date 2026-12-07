-- Migration 000101: Polish Japanese N5 Stage 2 (Units 8-15)
BEGIN;
UPDATE exercises SET content = '{"options":["ネ","ヌ","ナ","ノ"],"translation":"Indonesia","sentence_template":"インド[blank]シア (Indonesia)"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-080003000008'::uuid;
UPDATE exercises SET content = '{"options":["ありません","あります","です","でした"],"translation":"Bukan, bukan orang Amerika.","sentence_template":"いいえ、アメリカじん では [blank]"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-080006000005'::uuid;
UPDATE exercises SET content = '{"options":["ありますか","いますか","ですか","でした"],"translation":"Apakah ada yang lebih murah?","sentence_template":"もっと やすい の は [blank]"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-090005000004'::uuid;
UPDATE exercises SET content = '{"options":["Baik segera disiapkan","Terima kasih","Sampai jumpa","Silakan duduk"],"translation":"Baik, segera disiapkan","sentence_template":"かしこまりました = Dimengerti / [blank]"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-110006000005'::uuid;
UPDATE exercises SET prompt = 'Tanyakan dalam bahasa Jepang "これ は 日本語で 何ですか" (kore wa nihongo de nan desu ka):' WHERE id = 'c0000027-0000-0000-0000-130003000007'::uuid;
UPDATE exercises SET content = '{"options":[{"id":"opt_1","text":"Department store / Toserba"},{"id":"opt_2","text":"Supermarket"},{"id":"opt_3","text":"Restoran"},{"id":"opt_4","text":"Toko buku"}],"audio_text":"デパート"}'::jsonb, explanation = 'デパート (depaato) = department store.' WHERE id = 'c0000027-0000-0000-0000-130004000002'::uuid;
UPDATE exercises SET content = '{"options":["ません","ます","ました","ましょう"],"translation":"Maukah makan siang bersama?","sentence_template":"いっしょに ひるごはんを たべ [blank] か。"}'::jsonb WHERE id = '84c270c8-d7d6-41a1-92d6-1b23c0dc2a05'::uuid;
UPDATE exercises SET prompt = 'Ucapkan kalimat ''日本 へ 来ました'' (sudah datang ke Jepang):' WHERE id = 'c0000027-0000-0000-0000-150001000009'::uuid;
UPDATE exercises SET content = '{"options":["歩いて (aruite)","歩いて で","歩いて に","バス に"],"translation":"Pergi ke stasiun dengan berjalan kaki.","sentence_template":"えきまで [blank] 行きます。"}'::jsonb WHERE id = 'c0000026-0000-0000-0000-000000150401'::uuid;
UPDATE flashcard_cards SET reading = 'よん・し / よっ(つ) • yon · shi / yot(tsu)' WHERE id = 'f3002510-0000-0000-0000-000000000004'::uuid;
UPDATE flashcard_cards SET reading = 'ろく / むっ(つ) • roku / mut(tsu)' WHERE id = 'f3002510-0000-0000-0000-000000000006'::uuid;
UPDATE flashcard_cards SET reading = 'はち / やっ(つ) • hachi / yat(tsu)' WHERE id = 'f3002510-0000-0000-0000-000000000008'::uuid;
UPDATE flashcard_cards SET reading = 'えん / ひゃくえん • en' WHERE id = 'f3002510-0000-0000-0000-000000000014'::uuid;
COMMIT;
