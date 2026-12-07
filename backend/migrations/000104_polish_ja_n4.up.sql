-- Japanese N4 (Units 1-10, Unit 99, Flashcards & Grammar Point) Polish
BEGIN;

UPDATE exercises SET content = '{"options": [{"id": "opt_1", "text": "Jadwal libur bulan depan"}, {"id": "opt_2", "text": "Laporan hari ini"}, {"id": "opt_3", "text": "Daftar hadir pelatihan"}, {"id": "opt_4", "text": "Kuitansi perjalanan dinas"}], "audio_text": "部長、今日の報告書を確認お願いします。"}'::jsonb WHERE id = '7469c0d6-12a5-4464-a3de-d1cbc5f25a70';
UPDATE exercises SET prompt = 'Susun kalimat: "Di dalam kereta kita harus mengatur ponsel ke mode senyap."', content = '{"romaji": "Densha no naka de wa keitai o manaamoodo ni shinakereba narimasen.", "tokens": ["マナーモードに", "なりません。", "しなければ", "電車の中では", "します", "した", "携帯を"], "target_translation": "Di dalam kereta kita harus mengatur ponsel ke mode senyap."}'::jsonb WHERE id = '6efe07f5-999a-4a60-918a-7dced5637354';
UPDATE exercises SET prompt = 'Susun kalimat: "Saya sudah membaca surat dari Bapak Direktur dengan baik."', content = '{"romaji": "Shachou kara no otegami o haiken itashimashita.", "tokens": ["拝見", "読みます。", "ご覧になりました。", "いたしました。", "社長からの", "お手紙を"], "target_translation": "Saya sudah membaca surat dari Bapak Direktur dengan baik."}'::jsonb WHERE id = '699dfe6e-f54b-407e-ad99-216f2444a0a1';
UPDATE exercises SET prompt = '次（つぎ）の文（ぶん）の ___ に入（はい）る最（もっと）もよいものを一（ひと）つ選（えら）んでください：工場（こうじょう）に入（はい）るときは、必（かなら）ず安全帽（あんぜんぼう）をかぶら___。' WHERE id = 'd4200001-0000-4000-8000-000001001046';
UPDATE exercises SET content = '{"options": [{"id": "opt_1", "text": "田中先輩が助けて表を作ってくれた"}, {"id": "opt_2", "text": "話している人が先輩に表を作ってあげた"}, {"id": "opt_3", "text": "会議の資料は結局まだできていない"}, {"id": "opt_4", "text": "会議の資料は明日までに印刷しなければならない"}], "audio_text": "昨日、会議の資料が間に合わなくて困っていたら、田中先輩が表を作ってくれました。"}'::jsonb WHERE id = 'd4200001-0000-4000-8000-000001001047';
UPDATE exercises SET prompt = '来客（らいきゃく）を案内（あんない）する場面（ばめん）で ___ に入（はい）る最（もっと）も丁寧（ていねい）な表現（ひょうげん）を選（えら）んでください：応接室（おうせつしつ）までご___いたします。' WHERE id = 'd4200001-0000-4000-8000-000001001050';
UPDATE flashcard_decks SET title = 'Kata Keterangan Derajat & Waktu N4' WHERE slug = 'n4-adverbia-frekuensi-derajat';
UPDATE grammar_points SET title = 'Bahasa Sopan Merendah (Kenjougo / お〜する)' WHERE id = 'd1000019-0000-0000-0000-000000000007';

COMMIT;
