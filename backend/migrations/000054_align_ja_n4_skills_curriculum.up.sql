-- +migrate Up
-- Align Japanese (ja) JLPT N4 to full skills-curriculum standards:
-- 1. Normalize 16 non-kanji N4 flashcard deck categories -> 'vocab' to match UI filter
-- 2. Polish all 71 N4 lesson & exam titles (title === short_title, <=7 words, <=48 chars, goal-based)
-- 3. Top up n4-readiness-mock-exam (10 -> 16 balanced 4-pillar exercises) -> 600 N4 exercises total

BEGIN;

-- 1. Flashcard categories -> 'vocab'
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '052b8979-2f60-5472-8d66-888e0fdc2dca';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '17ce8863-9218-5d93-8492-99eff299f637';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '195d74cb-de90-5f8a-a016-e7d6fe5969f6';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '1c16de04-8c23-5d76-98cf-ebd8fac480ef';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '24f41b72-4b6e-5728-97b3-c4c008b8fe95';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '35f1d4b1-f2be-5944-a869-31bf9a4f7ff7';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '4989fba7-12b1-509e-ad41-b3ded00cba4c';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '4e0b4f86-00af-5411-be3a-158270cbc66d';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = '56f5f95d-ab4f-5009-91d6-2738bd396365';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'a305a63c-0cb9-5150-a25a-5a8eaa81a580';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'f1000002-0000-0000-0000-000000000001';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'f1000002-0000-0000-0000-000000000002';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'f1000002-0000-0000-0000-000000000003';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'f1000002-0000-0000-0000-000000000004';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'f1000002-0000-0000-0000-000000000005';
UPDATE flashcard_decks SET "category" = 'vocab' WHERE id = 'f1000002-0000-0000-0000-000000000006';

-- 2. Goal-based N4 lesson & exam titles (title === short_title)
UPDATE lessons SET "title" = 'Ujian Kesiapan JLPT N4', "short_title" = 'Ujian Kesiapan JLPT N4' WHERE id = '6725a578-30b6-408f-b571-fb82c71c292c';
UPDATE lessons SET "title" = 'Baca Memo & Email Permintaan Kantor', "short_title" = 'Baca Memo & Email Permintaan Kantor' WHERE id = '5440b53b-c2c7-47e9-832e-80deb653081c';
UPDATE lessons SET "title" = 'Ucapkan Permintaan Bantuan Santun', "short_title" = 'Ucapkan Permintaan Bantuan Santun' WHERE id = '7629bf0c-ab25-4754-993a-7787e433d09f';
UPDATE lessons SET "title" = 'Pahami Permohonan Sopan di Kantor', "short_title" = 'Pahami Permohonan Sopan di Kantor' WHERE id = '88be0b49-99b1-4034-9ed7-d9ff6455d81e';
UPDATE lessons SET "title" = 'Kenali Kosakata Kantor & Layanan', "short_title" = 'Kenali Kosakata Kantor & Layanan' WHERE id = 'aebc0c55-8705-4c53-916b-67d0deebb95c';
UPDATE lessons SET "title" = 'Minta Tolong Halus (～ていただけませんか)', "short_title" = 'Minta Tolong Halus (～ていただけませんか)' WHERE id = '92e8f853-8217-483d-92af-d4801236393d';
UPDATE lessons SET "title" = 'Praktik Minta Bantuan di Kerja', "short_title" = 'Praktik Minta Bantuan di Kerja' WHERE id = '25412363-1d94-4407-abf5-0efc18d2c8ab';
UPDATE lessons SET "title" = 'Uji Permohonan Sopan di Kantor', "short_title" = 'Uji Permohonan Sopan di Kantor' WHERE id = 'e390e7ff-edb0-4f15-925b-71b575f40e82';
UPDATE lessons SET "title" = 'Baca Etika Bisnis & Email Resmi N4', "short_title" = 'Baca Etika Bisnis & Email Resmi N4' WHERE id = 'eef2b2f9-db0f-41ac-8799-ab29810fb8bc';
UPDATE lessons SET "title" = 'Layani Tamu dengan Bahasa Hormat', "short_title" = 'Layani Tamu dengan Bahasa Hormat' WHERE id = '50c53ca9-5279-43cb-8951-c6b625ef77ec';
UPDATE lessons SET "title" = 'Pahami Dialog Layanan & Resepsionis', "short_title" = 'Pahami Dialog Layanan & Resepsionis' WHERE id = '317cb772-2e5c-4dee-8c7c-dfe0d3a1371b';
UPDATE lessons SET "title" = 'Kenali Etika Bisnis & Sambut Tamu', "short_title" = 'Kenali Etika Bisnis & Sambut Tamu' WHERE id = 'c14a8f2d-95b4-4dd6-b4d7-d5cfd1d652b7';
UPDATE lessons SET "title" = 'Gunakan Ungkapan Merendah (お〜する)', "short_title" = 'Gunakan Ungkapan Merendah (お〜する)' WHERE id = '93cc9e35-8317-41f3-8a2e-ee77d414829a';
UPDATE lessons SET "title" = 'Praktik Etika Layanan Bahasa Hormat', "short_title" = 'Praktik Etika Layanan Bahasa Hormat' WHERE id = 'f82bf388-beb0-42cf-80cb-4fa87d892eb1';
UPDATE lessons SET "title" = 'Uji Etika Bisnis & Bahasa Hormat', "short_title" = 'Uji Etika Bisnis & Bahasa Hormat' WHERE id = 'cbbaaf25-f745-4750-bc80-a2075386c88e';
UPDATE lessons SET "title" = 'Baca Catatan Kondisi Ruang Rapat', "short_title" = 'Baca Catatan Kondisi Ruang Rapat' WHERE id = '3bec9304-6cb4-4c35-a609-cbbd795f97b6';
UPDATE lessons SET "title" = 'Sampaikan Hasil Penataan Ruangan', "short_title" = 'Sampaikan Hasil Penataan Ruangan' WHERE id = 'ff114aac-30bb-431e-ae56-0767dd581036';
UPDATE lessons SET "title" = 'Pahami Kondisi Ruang & Pesanan', "short_title" = 'Pahami Kondisi Ruang & Pesanan' WHERE id = '8892b332-7234-4356-8b25-ae143a019550';
UPDATE lessons SET "title" = 'Kenali Benda Ruang & Persiapan', "short_title" = 'Kenali Benda Ruang & Persiapan' WHERE id = '07df9785-1ad9-431e-a512-08bc0be9776f';
UPDATE lessons SET "title" = 'Laporkan Hasil Persiapan (～てあります)', "short_title" = 'Laporkan Hasil Persiapan (～てあります)' WHERE id = '94e24275-54cb-409e-89c8-265ffe304909';
UPDATE lessons SET "title" = 'Praktik Laporkan Kesiapan Ruang', "short_title" = 'Praktik Laporkan Kesiapan Ruang' WHERE id = '99a4293e-2ea5-426a-92cb-a827e322bb09';
UPDATE lessons SET "title" = 'Uji Laporan Hasil Persiapan', "short_title" = 'Uji Laporan Hasil Persiapan' WHERE id = 'd7838805-e017-4a35-ac31-a4b509454f3b';
UPDATE lessons SET "title" = 'Baca Prosedur Keselamatan Kerja', "short_title" = 'Baca Prosedur Keselamatan Kerja' WHERE id = '402a30af-24e7-43e3-ae5d-fd9c71b374d2';
UPDATE lessons SET "title" = 'Sampaikan Kewajiban & Tenggat Tim', "short_title" = 'Sampaikan Kewajiban & Tenggat Tim' WHERE id = 'a96727a0-c619-4298-b48e-ca2d92305e73';
UPDATE lessons SET "title" = 'Pahami Prosedur & Aturan Pabrik', "short_title" = 'Pahami Prosedur & Aturan Pabrik' WHERE id = '83372d52-be22-4e51-8d29-ada95529644a';
UPDATE lessons SET "title" = 'Kenali Aturan Keselamatan & Tenggat', "short_title" = 'Kenali Aturan Keselamatan & Tenggat' WHERE id = '119ea6f5-61a2-4a6c-8571-d37f851a514a';
UPDATE lessons SET "title" = 'Nyatakan Kewajiban (～なければなりません)', "short_title" = 'Nyatakan Kewajiban (～なければなりません)' WHERE id = '771f0b85-9916-41dd-81f0-7f9cbafb40d3';
UPDATE lessons SET "title" = 'Praktik Aturan & Tenggat Kerja', "short_title" = 'Praktik Aturan & Tenggat Kerja' WHERE id = 'f72199e3-e1cd-4b58-bbc8-dad2cadb89f2';
UPDATE lessons SET "title" = 'Uji Aturan & Kewajiban Kerja', "short_title" = 'Uji Aturan & Kewajiban Kerja' WHERE id = 'd4ce6b53-ce6b-452f-ae68-13bbd3183338';
UPDATE lessons SET "title" = 'Baca Profil Keahlian & Brosur Umum', "short_title" = 'Baca Profil Keahlian & Brosur Umum' WHERE id = '33f9dc08-5086-4162-80ea-5322cfccd842';
UPDATE lessons SET "title" = 'Ceritakan Keahlian & Izin Kemampuan', "short_title" = 'Ceritakan Keahlian & Izin Kemampuan' WHERE id = '74ff2c80-f8bf-4e06-81bd-7a4905d3f0a1';
UPDATE lessons SET "title" = 'Pahami Informasi Fasilitas & Bahasa', "short_title" = 'Pahami Informasi Fasilitas & Bahasa' WHERE id = '784b6901-b78f-43e7-b045-e3a0dcf431e1';
UPDATE lessons SET "title" = 'Kenali Kosakata Keahlian & Layanan', "short_title" = 'Kenali Kosakata Keahlian & Layanan' WHERE id = 'e8f66fd9-706b-4a81-9a72-6a083be995ed';
UPDATE lessons SET "title" = 'Sebutkan Kemampuan (～られる / ～える)', "short_title" = 'Sebutkan Kemampuan (～られる / ～える)' WHERE id = '341abfe0-0d08-44cc-9cbc-925dbcff2c99';
UPDATE lessons SET "title" = 'Praktik Jelaskan Keahlian & Layanan', "short_title" = 'Praktik Jelaskan Keahlian & Layanan' WHERE id = '36dd2d59-eee2-48fb-9c9a-12d634da9be9';
UPDATE lessons SET "title" = 'Uji Ungkapan Kemampuan & Fasilitas', "short_title" = 'Uji Ungkapan Kemampuan & Fasilitas' WHERE id = 'bf4fb6a6-ffeb-4fdb-a4cf-e10c81b566bb';
UPDATE lessons SET "title" = 'Baca Kisah Kerja Sama di Kantor', "short_title" = 'Baca Kisah Kerja Sama di Kantor' WHERE id = '5f4e5aaa-f1c7-439c-a72e-3569f9df1ab1';
UPDATE lessons SET "title" = 'Ungkapkan Bantuan & Terima Kasih', "short_title" = 'Ungkapkan Bantuan & Terima Kasih' WHERE id = 'cab219f5-431f-4928-86cf-2bd5a4362110';
UPDATE lessons SET "title" = 'Pahami Cerita Saling Membantu Rekan', "short_title" = 'Pahami Cerita Saling Membantu Rekan' WHERE id = '7eab6736-77f7-4b2d-a45f-a52343fd545d';
UPDATE lessons SET "title" = 'Kenali Kosakata Kerja Sama Tim', "short_title" = 'Kenali Kosakata Kerja Sama Tim' WHERE id = '3bc4a95f-90ae-4269-a01a-71ad7e3185ba';
UPDATE lessons SET "title" = 'Bedakan Memberi & Menerima (あげる・くれる)', "short_title" = 'Bedakan Memberi & Menerima (あげる・くれる)' WHERE id = '1b9d28b8-37da-4578-a088-aebee5486b04';
UPDATE lessons SET "title" = 'Praktik Perspektif Memberi & Menerima', "short_title" = 'Praktik Perspektif Memberi & Menerima' WHERE id = 'f823c1a1-dbf7-4b5e-b709-675fdf2121b8';
UPDATE lessons SET "title" = 'Uji Ungkapan Saling Membantu', "short_title" = 'Uji Ungkapan Saling Membantu' WHERE id = 'b90df921-3f6f-4e9b-bbac-da8f4d8c4064';
UPDATE lessons SET "title" = 'Baca Panduan Kesehatan & Gaya Hidup', "short_title" = 'Baca Panduan Kesehatan & Gaya Hidup' WHERE id = 'fd76ea7c-1983-41ba-a3a9-425cb4c37f34';
UPDATE lessons SET "title" = 'Sampaikan Saran Pemulihan & Obat', "short_title" = 'Sampaikan Saran Pemulihan & Obat' WHERE id = '9f641c26-498d-4e99-8846-91d915f2e53a';
UPDATE lessons SET "title" = 'Pahami Nasihat Dokter & Apotek', "short_title" = 'Pahami Nasihat Dokter & Apotek' WHERE id = '45a980af-99e5-4b28-af40-9cc695063f22';
UPDATE lessons SET "title" = 'Kenali Gejala Sakit & Klinik', "short_title" = 'Kenali Gejala Sakit & Klinik' WHERE id = '4f360f65-8d89-4043-bb0c-1132d140b17e';
UPDATE lessons SET "title" = 'Beri Saran Bijak (～たほうがいい)', "short_title" = 'Beri Saran Bijak (～たほうがいい)' WHERE id = 'd912d2f1-3f0c-4419-9905-a5a5be083ea0';
UPDATE lessons SET "title" = 'Praktik Beri Saran Kesehatan Tepat', "short_title" = 'Praktik Beri Saran Kesehatan Tepat' WHERE id = '0b77eafb-99f5-4544-b1b7-ef62132f5292';
UPDATE lessons SET "title" = 'Uji Saran Kesehatan & Harian', "short_title" = 'Uji Saran Kesehatan & Harian' WHERE id = '23906bd8-e71b-4a0c-9483-5f027ba1d0e0';
UPDATE lessons SET "title" = 'Baca Surat Izin & Pemberitahuan Resmi', "short_title" = 'Baca Surat Izin & Pemberitahuan Resmi' WHERE id = '748c991e-b8af-43d7-b1c5-9a5ab009fec7';
UPDATE lessons SET "title" = 'Ajukan Izin & Alasan Keterlambatan', "short_title" = 'Ajukan Izin & Alasan Keterlambatan' WHERE id = '871e7cd1-52ba-403d-bb15-480f34de9241';
UPDATE lessons SET "title" = 'Pahami Pengumuman & Alasan Sopan', "short_title" = 'Pahami Pengumuman & Alasan Sopan' WHERE id = 'df0a36ff-61c5-4f69-9381-fad00c0938fb';
UPDATE lessons SET "title" = 'Kenali Kosakata Izin & Transportasi', "short_title" = 'Kenali Kosakata Izin & Transportasi' WHERE id = 'b6cc7134-fc28-4525-9d38-53467e7993da';
UPDATE lessons SET "title" = 'Jelaskan Alasan Halus dengan ～ので', "short_title" = 'Jelaskan Alasan Halus dengan ～ので' WHERE id = '19259446-840c-4bfd-ac51-5591d33f5054';
UPDATE lessons SET "title" = 'Praktik Alasan Halus & Minta Izin', "short_title" = 'Praktik Alasan Halus & Minta Izin' WHERE id = '3712fa8d-79d2-4e86-9ea0-9d4877ecc4c3';
UPDATE lessons SET "title" = 'Uji Alasan Halus & Izin Sopan', "short_title" = 'Uji Alasan Halus & Izin Sopan' WHERE id = 'd07fc343-b7e3-4732-9f82-6e9b0a1b652e';
UPDATE lessons SET "title" = 'Baca Rencana Wisata & Panduan Syarat', "short_title" = 'Baca Rencana Wisata & Panduan Syarat' WHERE id = '6883817e-cb8f-4d48-a531-0505ea919191';
UPDATE lessons SET "title" = 'Rangkai Rencana Jika & Setelah', "short_title" = 'Rangkai Rencana Jika & Setelah' WHERE id = '6889b273-7a2f-47ca-a32c-a3e2ae26e22f';
UPDATE lessons SET "title" = 'Pahami Prosedur & Prakiraan Cuaca', "short_title" = 'Pahami Prosedur & Prakiraan Cuaca' WHERE id = '3c5b234c-0db2-4f9b-b252-4116f8e98584';
UPDATE lessons SET "title" = 'Kenali Kosakata Cuaca & Liburan', "short_title" = 'Kenali Kosakata Cuaca & Liburan' WHERE id = '6752f180-a7c5-4bc8-b6cf-9fd7f1e43ec2';
UPDATE lessons SET "title" = 'Buat Kalimat Syarat dengan ～たら', "short_title" = 'Buat Kalimat Syarat dengan ～たら' WHERE id = '31fbbfd6-670b-41a1-9e0c-bcdf169ef221';
UPDATE lessons SET "title" = 'Praktik Pengandaian & Urutan Aksi', "short_title" = 'Praktik Pengandaian & Urutan Aksi' WHERE id = '4213596a-cb6c-4cd0-81d1-8e5f08639df1';
UPDATE lessons SET "title" = 'Uji Kalimat Syarat & Pengandaian', "short_title" = 'Uji Kalimat Syarat & Pengandaian' WHERE id = '398d1683-3a0f-4ec6-8bfe-30db4f7b380f';
UPDATE lessons SET "title" = 'Baca Memo Persiapan Sebelum Perjalanan', "short_title" = 'Baca Memo Persiapan Sebelum Perjalanan' WHERE id = '3890b342-5e24-4d10-97c3-dd18962bf593';
UPDATE lessons SET "title" = 'Sampaikan Hal yang Sudah Disiapkan', "short_title" = 'Sampaikan Hal yang Sudah Disiapkan' WHERE id = '74788deb-130c-46d6-a312-f152431b6156';
UPDATE lessons SET "title" = 'Pahami Daftar Persiapan Acara', "short_title" = 'Pahami Daftar Persiapan Acara' WHERE id = '05c6edd0-d6cb-4785-86a5-60a4fe3aab6b';
UPDATE lessons SET "title" = 'Kenali Kosakata Persiapan & Rapat', "short_title" = 'Kenali Kosakata Persiapan & Rapat' WHERE id = '0433cfee-b60c-4987-b456-60d1c60f829c';
UPDATE lessons SET "title" = 'Nyatakan Persiapan Awal (～ておく)', "short_title" = 'Nyatakan Persiapan Awal (～ておく)' WHERE id = '78c8a451-d78a-4f88-8fd8-18b1526df2c8';
UPDATE lessons SET "title" = 'Praktik Tindakan Antisipasi Kerja', "short_title" = 'Praktik Tindakan Antisipasi Kerja' WHERE id = '647161c2-7fb3-428c-b07b-d50c3c53d7b8';
UPDATE lessons SET "title" = 'Uji Ungkapan Persiapan Awal', "short_title" = 'Uji Ungkapan Persiapan Awal' WHERE id = '8757af6e-bc98-4b42-9b83-a2426e3ffe6c';

-- 3. Expand n4-readiness-mock-exam from 10 to 16 exercises (order_index 11..16)
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES ('d4200001-0000-4000-8000-000001001046', '6725a578-30b6-408f-b571-fb82c71c292c', 'cb4acb75-471c-4397-a72b-1df038d3176a', 'reading', 'fill_blank', '次（つぎ）の文（ぶん）の [blank] に入（はい）る最（もっと）もよいものを一（ひと）つ選（えら）んでください：工場（こうじょう）に入（はい）るときは、必（かなら）ず安全帽（あんぜんぼう）をかぶら___。', '{"sentence_template":"工場に入るときは、必ず安全帽をかぶら[blank]。","options":["なければなりません","なくてもいいです","てはいけません","たほうがいいです"],"translation":"Saat masuk pabrik, wajib mengenakan helm pengaman."}'::jsonb, '{"selected":"なければなりません"}'::jsonb, NULL, NULL, 'Kewajiban aturan keselamatan (''wajib/harus ...'') memakai bentuk-Nai tanpa い + なければなりません -> かぶらなければなりません.', 11, '2026-12-06T00:00:00+00:00') ON CONFLICT ("id") DO UPDATE SET "grammar_point_id" = EXCLUDED."grammar_point_id", "skill_pillar" = EXCLUDED."skill_pillar", "exercise_type" = EXCLUDED."exercise_type", "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES ('d4200001-0000-4000-8000-000001001047', '6725a578-30b6-408f-b571-fb82c71c292c', 'd1000019-0000-0000-0000-000000000002', 'listening', 'listening_choice', '職場（しょくば）の会話（かいわ）を聞（き）いて、誰（だれ）が資料（しりょう）を作（つく）ったか正（ただ）しいものを選（えら）んでください。', '{"audio_text":"昨日、会議の資料が間に合わなくて困っていたら、田中先輩が表を作ってくれました。","options":[{"id":"opt_1","text":"田中先輩が助けて表を作ってくれた"},{"id":"opt_2","text":"話している人が先輩に表を作ってあげた"},{"id":"opt_3","text":"会議の資料は結局まだできていない"}]}'::jsonb, '{"selected_id":"opt_1"}'::jsonb, NULL, NULL, '「田中先輩が作ってくれました」menunjukkan Senior Tanaka berinisiatif membantu membuatkan tabel untuk pembicara.', 12, '2026-12-06T00:00:00+00:00') ON CONFLICT ("id") DO UPDATE SET "grammar_point_id" = EXCLUDED."grammar_point_id", "skill_pillar" = EXCLUDED."skill_pillar", "exercise_type" = EXCLUDED."exercise_type", "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES ('d4200001-0000-4000-8000-000001001048', '6725a578-30b6-408f-b571-fb82c71c292c', 'd1000019-0000-0000-0000-000000000003', 'writing', 'sentence_builder', '正（ただ）しい文（ぶん）になるように言葉（ことば）を並（なら）べかえてください（ヒント：熱（ねつ）があるときの助言（じょげん））。', '{"romaji":"Netsu ga aru toki wa, hayaku byouin e itta hou ga ii desu.","tokens":["熱が","早く","いいです。","あるときは、","行ったほうが","病院へ","行く"],"target_translation":"Saat demam, sebaiknya cepat pergi ke rumah sakit."}'::jsonb, '["熱が","あるときは、","早く","病院へ","行ったほうが","いいです。"]'::jsonb, NULL, NULL, 'Pola saran positif memakai bentuk-Ta (行った) + ほうがいいです.', 13, '2026-12-06T00:00:00+00:00') ON CONFLICT ("id") DO UPDATE SET "grammar_point_id" = EXCLUDED."grammar_point_id", "skill_pillar" = EXCLUDED."skill_pillar", "exercise_type" = EXCLUDED."exercise_type", "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES ('d4200001-0000-4000-8000-000001001049', '6725a578-30b6-408f-b571-fb82c71c292c', 'd1000019-0000-0000-0000-000000000006', 'speaking', 'speaking_repeat', '会議前（かいぎまえ）の用意（ようい）を伝（つた）えるつもりで、次（つぎ）の文（ぶん）を声（こえ）に出（だ）して言（い）ってください。', '{"romaji":"Ashita no kaigi no tame ni, shiryou o kopii shite okimasu.","display_text":"明日の会議のために、資料をコピーしておきます。","audio_text":"明日の会議のために、資料をコピーしておきます。","phonetic_breakdown":"ashita no kaigi no tame ni, shiryou o kopii shite okimasu","translation":"Demi rapat besok, saya akan menyalin materinya terlebih dahulu."}'::jsonb, '{"expected_transcript":"明日の会議のために、資料をコピーしておきます。"}'::jsonb, NULL, NULL, '～ておきます mengungkapkan persiapan yang sengaja diselesaikan sebelum acara dimulai.', 14, '2026-12-06T00:00:00+00:00') ON CONFLICT ("id") DO UPDATE SET "grammar_point_id" = EXCLUDED."grammar_point_id", "skill_pillar" = EXCLUDED."skill_pillar", "exercise_type" = EXCLUDED."exercise_type", "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES ('d4200001-0000-4000-8000-000001001050', '6725a578-30b6-408f-b571-fb82c71c292c', 'd1000019-0000-0000-0000-000000000007', 'reading', 'fill_blank', '来客（らいきゃく）を案内（あんない）する場面（ばめん）で [blank] に入（はい）る最も丁寧（ていねい）な表現（ひょうげん）を選（えら）んでください：応接室（おうせつしつ）までお___いたします。', '{"sentence_template":"応接室までお[blank]いたします。","options":["案内","伺い","申し","拝見"],"translation":"Saya akan mengantar Anda sampai ke ruang tamu."}'::jsonb, '{"selected":"案内"}'::jsonb, NULL, NULL, 'Pola merendah sopan (Kenjougo) untuk mengantar tamu adalah 「ご案内いたします / お案内いたします」.', 15, '2026-12-06T00:00:00+00:00') ON CONFLICT ("id") DO UPDATE SET "grammar_point_id" = EXCLUDED."grammar_point_id", "skill_pillar" = EXCLUDED."skill_pillar", "exercise_type" = EXCLUDED."exercise_type", "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";
INSERT INTO exercises ("id", "lesson_id", "grammar_point_id", "skill_pillar", "exercise_type", "prompt", "content", "correct_answer", "acceptable_answers", "diagnostic_rubric", "explanation", "order_index", "created_at") VALUES ('d4200001-0000-4000-8000-000001001051', '6725a578-30b6-408f-b571-fb82c71c292c', 'd1000019-0000-0000-0000-000000000005', 'writing', 'sentence_builder', '正（ただ）しい文（ぶん）になるように並（なら）べかえてください（ヒント：雨（あめ）がやんだ後（あと）の予定（よてい））。', '{"romaji":"Ame ga yandara, ekimae no mise e ikimashou.","tokens":["駅前の","雨が","行きましょう。","やんだら、","店へ","やむたら"],"target_translation":"Jika hujan sudah reda, mari pergi ke toko depan stasiun."}'::jsonb, '["雨が","やんだら、","駅前の","店へ","行きましょう。"]'::jsonb, NULL, NULL, 'Bentuk-Ta dari やむ adalah やんだ -> tambahkan ら menjadi やんだら (jika/setelah reda).', 16, '2026-12-06T00:00:00+00:00') ON CONFLICT ("id") DO UPDATE SET "grammar_point_id" = EXCLUDED."grammar_point_id", "skill_pillar" = EXCLUDED."skill_pillar", "exercise_type" = EXCLUDED."exercise_type", "prompt" = EXCLUDED."prompt", "content" = EXCLUDED."content", "correct_answer" = EXCLUDED."correct_answer", "explanation" = EXCLUDED."explanation", "order_index" = EXCLUDED."order_index";

COMMIT;
