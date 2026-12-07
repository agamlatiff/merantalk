-- Rollback 000102: Restore Japanese N5 Stage 3 (Units 16-23)
BEGIN;
UPDATE exercises SET content = '{"options":["どちら","どれ","だれ","どこ"],"translation":"Docchi / dochira","sentence_template":"A と B と [blank] が すきですか"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-200003000004'::uuid;
UPDATE exercises SET prompt = 'Ucapkan superlatif ''日本 の りょうり で すし が いちばん すき です'':' WHERE id = 'c0000027-0000-0000-0000-200006000007'::uuid;
UPDATE exercises SET explanation = 'Latih gabungan รูป Bentuk-TE dan partikel へ.' WHERE id = 'c0000026-0000-0000-0000-000000210404'::uuid;
UPDATE exercises SET prompt = 'Tanyakan arah di jalan ''すみません、ぎんこう は どこ ですか'':' WHERE id = 'c0000027-0000-0000-0000-210006000008'::uuid;
UPDATE exercises SET content = '{"options":["のみます","のんで","のみませんでし","のむ"],"translation":"Pagi hari bangun tidur, lalu minum kopi.","sentence_template":"あさ おきて、コーヒーを [blank]。"}'::jsonb WHERE id = '5e1b3557-a3f5-46e5-b05b-04c64eee60e4'::uuid;
UPDATE exercises SET content = '{"romaji":"Bangohan o tabetekara hon o yomimasu.","tokens":["ばんごはん","を","たべてから","ほん","を","よみます"],"target_translation":"Setelah makan malam, membaca buku."}'::jsonb, correct_answer = '["ばんごはん","を","たべてから","ほん","を","よみます"]'::jsonb WHERE id = 'c0000018-0000-0000-0000-000000000156'::uuid;
UPDATE exercises SET content = '{"options":["はいり","あび","あらいい","で"],"translation":"Hairimasu","sentence_template":"おふろ に [blank] ます (Mandi berendam)"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-220004000008'::uuid;
UPDATE exercises SET prompt = 'Susun potongan kata menjadi kalimat "Setelah minum obat tidur":', content = '{"romaji":"Kusuri o nonde kara nemasu","tokens":["薬を","飲んでから","寝ます"],"target_translation":"Setelah minum obat tidur"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-220005000010'::uuid;
UPDATE exercises SET prompt = 'Ucapkan larangan ''たばこ を すっては いけません'':' WHERE id = 'c0000027-0000-0000-0000-230001000006'::uuid;
UPDATE exercises SET prompt = 'Ucapkan larangan santun ''しんぱい しないで ください'' (Tolong jangan khawatir):' WHERE id = 'c0000027-0000-0000-0000-230003000007'::uuid;
UPDATE exercises SET content = '{"options":[{"id":"opt_1","text":"Tolong jangan beritahu siapa pun"},{"id":"opt_2","text":"Katakan pada semua orang"},{"id":"opt_3","text":"Siapa yang berbicara?"},{"id":"opt_4","text":"Bicaralah pelan-pelan"}],"audio_text":"だれ にも 言わないで ください"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-230007000008'::uuid;
UPDATE exercises SET prompt = 'Ujian 10: Lafalkan dengan jelas ''パスポート を わすれないで ください'':' WHERE id = 'c0000027-0000-0000-0000-230007000010'::uuid;
UPDATE flashcard_cards SET reading = 'wi • cth: ウィルス / スマホ' WHERE id = 'f3002509-0000-0000-0000-000000000010'::uuid;
COMMIT;
