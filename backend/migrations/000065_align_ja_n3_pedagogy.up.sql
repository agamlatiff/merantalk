-- Migration 000065: Deep pedagogical and grammatical audit fixes for JLPT N3 (Units 1-10)
BEGIN;

UPDATE exercises
SET prompt = 'Pilih bentuk lampau kata sifat yang tepat: 天気が ___ おかげで、富士山がきれいに見えました。',
    content = '{"options": ["よかった", "いいな", "よくて", "よかったです"], "translation": "Berkat cuaca yang cerah, Gunung Fuji terlihat dengan jelas.", "sentence_template": "天気が [blank] おかげで、富士山がきれいに見えました。"}'::jsonb,
    explanation = 'Bentuk biasa lampau dari いい adalah よかった, sehingga menjadi 天気がよかったおかげで.'
WHERE id = 'cc0c9d58-dbd0-5896-8085-cb768c8a3071';

UPDATE exercises
SET prompt = 'Apa perbandingan yang dijelaskan pembicara tentang dua wilayah tersebut?',
    content = '{"options": [{"id": "opt_1", "text": "Pusat kota lebih murah sewanya daripada pinggiran kota"}, {"id": "opt_2", "text": "Pinggiran kota lebih ramai dan praktis transportasinya"}, {"id": "opt_3", "text": "Pusat kota praktis transportasinya, sedangkan pinggiran kota murah sewanya dan asri"}, {"id": "opt_4", "text": "Kedua wilayah memiliki biaya hidup yang hampir sama"}], "audio_text": "都心は交通が便利なのに対して、郊外は家賃が安くて自然が豊かです。"}'::jsonb,
    explanation = 'Pembicara mengontraskan 都心 (pusat kota: transportasi praktis) dengan 郊外 (pinggiran: sewa murah dan kaya alam).'
WHERE id = '408b46ca-1f43-5566-9e1d-327bd228c752';

UPDATE exercises
SET prompt = 'Susun kalimat: "Karena dia orang yang sungguh-sungguh, tidak mungkin dia mengingkari janji."',
    content = '{"romaji": "Kare wa majime dakara, yakusoku o yaburu hazu ga arimasen.", "tokens": ["はずを", "彼は", "破る", "を", "真面目だから、", "はずが", "約束を", "ありません。"], "target_translation": "Karena dia orang yang sungguh-sungguh, tidak mungkin dia mengingkari janji."}'::jsonb,
    explanation = '～はずがありません menyatakan penyangkalan kuat (''mustahil / tidak mungkin'').'
WHERE id = '1f85c6bf-1959-4d0d-afb8-6283f9099fc3';

UPDATE exercises
SET prompt = 'Lengkapi kalimat evaluasi kerja: 丁寧な仕事ぶりが上司に高く ___ されました。',
    content = '{"options": ["評価", "誤解", "批判", "延期"], "translation": "Cara kerja yang teliti mendapat penilaian tinggi dari atasan.", "sentence_template": "丁寧な仕事ぶりが上司に高く [blank] されました。"}'::jsonb,
    explanation = '評価 (hyouka) berarti penilaian/apresiasi. Bersama pelaku 上司に, bentuk pasifnya adalah 評価されました.'
WHERE id = 'fc0dce68-56b1-575a-85f4-953d478d5612';

UPDATE exercises
SET prompt = 'Susun kalimat: "Kue yang saya simpan dimakan oleh kakak."',
    content = '{"romaji": "Totte oita keeki o ani ni taberaremashita.", "tokens": ["食べられました。", "兄に", "食べました。", "とっておいたケーキを", "兄が"], "target_translation": "Kue yang saya simpan dimakan oleh kakak."}'::jsonb,
    explanation = '食べられました menyatakan pengalaman dirugikan karena kue dimakan kakak.'
WHERE id = '5c4db2aa-b3a6-52fd-9ef3-2b5fb2ecc9c6';

COMMIT;
