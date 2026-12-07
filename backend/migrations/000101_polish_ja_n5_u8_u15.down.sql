-- Rollback 000101: Restore Japanese N5 Stage 2 (Units 8-15)
BEGIN;
UPDATE exercises SET content = '{"options":["ネ","ヌ","ナ","ノ"],"translation":"Indoneshia","sentence_template":"インド[blank]シア (Indonesia)"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-080003000008'::uuid;
UPDATE exercises SET content = '{"options":["ありません","あります","です","でした"],"translation":"Dewa arimasen","sentence_template":"いいえ、アメリカじん では [blank]"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-080006000005'::uuid;
UPDATE exercises SET content = '{"options":["ありますか","いますか","ですか","でした"],"translation":"Arimasu ka","sentence_template":"もっと やすい の は [blank]"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-090005000004'::uuid;
UPDATE exercises SET content = '{"options":["Baik segera disiapkan","Terima kasih","Sampai jumpa","Silakan duduk"],"translation":"Baik","sentence_template":"かしこまりました (Dimengerti / [blank])"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-110006000005'::uuid;
UPDATE exercises SET prompt = 'Tanyakan dalam bahasa Jepang ''これ は にほんご で なん ですか'':' WHERE id = 'c0000027-0000-0000-0000-130003000007'::uuid;
UPDATE exercises SET content = '{"options":[{"id":"opt_1","text":"Departement store / Toserba"},{"id":"opt_2","text":"Supermarket"},{"id":"opt_3","text":"Restoran"},{"id":"opt_4","text":"Toko buku"}],"audio_text":"デパート"}'::jsonb, explanation = 'デパート (depaato) = departement store.' WHERE id = 'c0000027-0000-0000-0000-130004000002'::uuid;
UPDATE exercises SET content = '{"options":["ません","ます","ました","ませんでし"],"translation":"Maukah makan siang bersama?","sentence_template":"いっしょに ひるごはんを たべ [blank] か。"}'::jsonb WHERE id = '84c270c8-d7d6-41a1-92d6-1b23c0dc2a05'::uuid;
UPDATE exercises SET prompt = 'Ucapkan kata ''来ました'' (sudah datang):' WHERE id = 'c0000027-0000-0000-0000-150001000009'::uuid;
UPDATE exercises SET content = '{"options":["歩いて (aruite)","歩いて で","でんしゃ で","バス に"],"translation":"Pergi ke stasiun dengan berjalan kaki.","sentence_template":"えきまで [blank] 行きます。"}'::jsonb WHERE id = 'c0000026-0000-0000-0000-000000150401'::uuid;
UPDATE flashcard_cards SET reading = 'よん・し / よっ(つ) • yon · shi / yo(tsu)' WHERE id = 'f3002510-0000-0000-0000-000000000004'::uuid;
UPDATE flashcard_cards SET reading = 'ろく / むっ(つ) • roku / mu(tsu)' WHERE id = 'f3002510-0000-0000-0000-000000000006'::uuid;
UPDATE flashcard_cards SET reading = 'はち / やっ(つ) • hachi / ya(tsu)' WHERE id = 'f3002510-0000-0000-0000-000000000008'::uuid;
UPDATE flashcard_cards SET reading = 'en • えん • cth: ひゃくえん' WHERE id = 'f3002510-0000-0000-0000-000000000014'::uuid;
COMMIT;
