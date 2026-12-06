-- Migration 000066: Deep pedagogical, reading, and translation fixes for JLPT N2 (Units 1-99)
BEGIN;

UPDATE exercises
SET prompt = 'Susun kalimat: "Meskipun anggaran terbatas, kita tidak boleh mengabaikan manajemen keselamatan."',
    content = '{"romaji": "Yosan ga kagirarete itemo, anzen kanri o orosoka ni suru wake ni wa ikanai.", "tokens": ["限られていても、", "おろそかにする", "いかない。", "に伴って、", "予算が", "安全管理を", "わけには", "おろそかにした"], "target_translation": "Meskipun anggaran terbatas, kita tidak boleh mengabaikan manajemen keselamatan."}'::jsonb
WHERE id = 'faea9c89-3ad3-451e-8b73-91dd2b08cd04';

UPDATE exercises
SET prompt = 'Susun kalimat: "Karena kesalahan sistem, transaksi daring terpaksa dihentikan sementara."',
    content = '{"romaji": "Shisutemu shougai ni yori, onrain torihiki o ichiji chuudan sezaru o enakatta no desu.", "tokens": ["オンライン取引を", "せざるを", "のです。", "に限らず、", "システム障害により、", "一時中断", "得なかった", "しざるを"], "target_translation": "Karena kesalahan sistem, transaksi daring terpaksa dihentikan sementara."}'::jsonb
WHERE id = '92e7b9db-e0dd-4a2f-ab79-9179828ae747';

UPDATE exercises
SET prompt = 'Susun kalimat: "Dalam hal belajar bahasa asing, membiasakan diri mendengar setiap hari sangat efektif."',
    content = '{"romaji": "Gaikokugo o manabu ue de, mainichi kiku shuukan ga koukateki da.", "tokens": ["学ぶ", "毎日聞く習慣が", "だ。", "にもかかわらず、", "外国語を", "上で、", "効果的", "学んだ"], "target_translation": "Dalam hal belajar bahasa asing, membiasakan diri mendengar setiap hari sangat efektif."}'::jsonb
WHERE id = 'd53dbb73-af78-49b5-a2d1-4964a854d975';

UPDATE exercises
SET prompt = 'Susun kalimat: "Kepercayaan konsumen terhadap merek tersebut perlahan sedang pulih kembali."',
    content = '{"romaji": "Sono burando e no shouhisha no shinrai wa jojo ni modoritsutsu aru.", "tokens": ["消費者の信頼は", "戻り", "ある。", "かねない。", "そのブランドへの", "徐々に", "つつ", "戻った"], "target_translation": "Kepercayaan konsumen terhadap merek tersebut perlahan sedang pulih kembali."}'::jsonb
WHERE id = '0d014cbd-c220-4e13-ba8f-ab2a06d9167f';

UPDATE exercises
SET prompt = 'Susun kalimat: "Budaya kerja fleksibel sedang menyebar luas di kalangan perusahaan rintisan."',
    content = '{"romaji": "Juunan na hatarakikata ga sutaatoappu kigyou ni shintou shitsutsu aru you da.", "tokens": ["スタートアップ企業に", "しつつ", "ようだ。", "かねない", "柔軟な働き方が", "浸透", "ある", "浸透した"], "target_translation": "Budaya kerja fleksibel sedang menyebar luas di kalangan perusahaan rintisan."}'::jsonb
WHERE id = '38e4cc80-443b-4f5d-93b8-df2f95b9bb02';

UPDATE exercises
SET prompt = 'Susun kalimat: "Jika rumor palsu dibiarkan, reputasi perusahaan bisa saja rusak parah."',
    content = '{"romaji": "Konkyo no nai uwasa o houchi suru to, kigyou no hyouban ga kizutsukikanenai.", "tokens": ["放置すると、", "傷つき", "ない。", "にもかかわらず、", "根拠のない噂を", "企業の評判が", "かね", "傷ついた"], "target_translation": "Jika rumor palsu dibiarkan, reputasi perusahaan bisa saja rusak parah."}'::jsonb
WHERE id = 'db714ed2-ea4b-4cbd-a46f-6b50703d876d';

UPDATE exercises
SET prompt = 'Susun kalimat: "Jika terlalu percaya diri, kita bisa saja melewatkan celah kesalahan kecil."',
    content = '{"romaji": "Kashin shi sugiru to, chiisana misu o minogashikanenai.", "tokens": ["しすぎると、", "見逃し", "ない。", "に限らず、", "過信", "小さなミスを", "かね", "見逃した"], "target_translation": "Jika terlalu percaya diri, kita bisa saja melewatkan celah kesalahan kecil."}'::jsonb
WHERE id = '2505af93-dbfc-43a6-aa44-e1cbd6167bb4';

UPDATE exercises
SET prompt = '音声を聞いて、次の文を声に出して読み上げなさい。',
    content = '{"audio_text": "昨日お送りした契約書案は、すでにご覧になりましたでしょうか。", "display_text": "昨日お送りした契約書案は、すでにご覧になりましたでしょうか。"}'::jsonb,
    acceptable_answers = '["さくじつおおくりしたけいやくしょあんはすでにごらんになりましたでしょうか", "きのうおおくりしたけいやくしょあんはすでにごらんになりましたでしょうか"]'::jsonb
WHERE id = 'dbd24bd0-69e8-4a32-9857-04727536c512';

COMMIT;
