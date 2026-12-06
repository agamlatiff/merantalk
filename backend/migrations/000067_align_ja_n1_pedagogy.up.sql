-- Migration 000067: Deep pedagogical, grammar-label, and romaji fixes for JLPT N1 (Units 1-10)
BEGIN;

UPDATE exercises
SET prompt = 'Dengarkan dan tirukan kalimat: "Mengapa masalah ini sampai berkembang sejauh ini, perlu dilakukan verifikasi."',
    content = '{"romaji": "Naze mondai ga koko made kakudai suru ni itatta no ka, kenshou ga hitsuyou da.", "display_text": "なぜ問題がここまで拡大するに至ったのか、検証が必要だ。", "phonetic_breakdown": ["na-ze", "mon-dai", "ga", "ko-ko", "ma-de", "ka-ku-dai", "su-ru", "ni", "i-ta-tta", "no", "ka", "ken-shou", "ga", "hi-tsu-you", "da"]}'::jsonb
WHERE id = '8fbb4131-c422-408c-96fa-e3f30778d0ad';

UPDATE exercises
SET prompt = 'Dengarkan dan tirukan kalimat: "Meski memang hari libur, saya tetap harus memeriksa email darurat."',
    content = '{"romaji": "Kyuujitsu to wa ie, kinkyuu no renraku ni wa taiou dekiru you ni shite iru.", "display_text": "休日とはいえ、緊急の連絡には対応できるようにしている。", "phonetic_breakdown": ["kyuu-ji-tsu", "to", "wa", "i-e", "kin-kyuu", "no", "ren-ra-ku", "ni", "wa", "tai-ou", "de-ki-ru", "you", "ni", "shi-te", "i-ru"]}'::jsonb
WHERE id = 'dc7a16fe-7d6d-4152-84e4-6e6b86030c13';

UPDATE exercises
SET prompt = 'Susun kalimat: "Kami berupaya memecahkan masalah melalui dialog yang sabar dan terbuka."',
    content = '{"romaji": "Nebarizuyoi taiwa o motte, mondai no heiwateki na kaiketsu o hakaru.", "tokens": ["対話", "問題の平和的な", "図る。", "とはいえ、", "粘り強い", "をもって、", "解決を", "図った"], "target_translation": "Kami berupaya memecahkan masalah melalui dialog yang sabar dan terbuka."}'::jsonb
WHERE id = '01f60dc2-82d5-4de3-ad85-93c326b52a50';

UPDATE exercises
SET prompt = 'Susun kalimat: "Dengan upacara ini, seluruh rangkaian acara peringatan resmi berakhir."',
    content = '{"romaji": "Kore o motte, kinen gyouji no zen nittei o shuuryou itashimasu.", "tokens": ["をもって、", "全日程を", "いたします。", "終了した", "これ", "記念行事の", "終了", "とはいえ、"], "target_translation": "Dengan upacara ini, seluruh rangkaian acara peringatan resmi berakhir."}'::jsonb
WHERE id = '621c5eff-8a61-4fe6-bd0e-187eb540a157';

UPDATE exercises
SET prompt = 'Susun kalimat: "Pernyataan yang mengabaikan fakta sejarah tersebut amat sangat tidak bertanggung jawab."',
    content = '{"romaji": "Rekishi no jijitsu o mushi shita hatsugen wa musekinin kiwamarinai mono da.", "tokens": ["無視した発言は、", "極まり", "ものだ。", "とはいえ、", "歴史の事実を", "無責任", "ない", "無責任に"], "target_translation": "Pernyataan yang mengabaikan fakta sejarah tersebut amat sangat tidak bertanggung jawab."}'::jsonb
WHERE id = '1e932dfb-6b34-46e3-800f-4bb35ee7d807';

UPDATE exercises
SET prompt = 'Susun kalimat: "Membuat keputusan besar tanpa data pendukung adalah tindakan yang sangat gegabah."',
    content = '{"romaji": "Konkyo no nai juudai na handan wa keisotsu kiwamarinai koui da.", "tokens": ["重大な判断は、", "極まり", "行為だ。", "をもって、", "根拠のない", "軽率", "ない", "軽率に"], "target_translation": "Membuat keputusan besar tanpa data pendukung adalah tindakan yang sangat gegabah."}'::jsonb
WHERE id = '043f6e6a-3298-4c89-bb55-84ead4980562';

UPDATE exercises
SET prompt = 'Susun kalimat: "Setiap daerah memiliki kebijaksanaan tradisionalnya sendiri dalam menghadapi bencana."',
    content = '{"romaji": "Sono tochi ni wa sono tochi nari no bousai no chie ga uketsugarete iru.", "tokens": ["その土地", "防災の知恵が", "いる。", "受け継いだ。", "その土地には", "なりの", "受け継がれて", "なりに"], "target_translation": "Setiap daerah memiliki kebijaksanaan tradisionalnya sendiri dalam menghadapi bencana."}'::jsonb
WHERE id = '4cb90d4c-c228-43ac-8c28-03a0d1ff785d';

UPDATE exercises
SET prompt = 'Susun kalimat: "Meskipun hasilnya belum maksimal, saya sudah berupaya sebaik mungkin dengan cara saya."',
    content = '{"romaji": "Kekka wa fujuubun da ga, watashi nari ni zenryoku o tsukushita.", "tokens": ["不十分だが、", "なりに", "尽くした。", "を余儀なくされた。", "結果は", "私", "全力を", "なりの"], "target_translation": "Meskipun hasilnya belum maksimal, saya sudah berupaya sebaik mungkin dengan cara saya."}'::jsonb
WHERE id = '433fb4cc-0c32-4343-b909-f07da12c12c2';

UPDATE exercises
SET prompt = 'Pilih konjugasi yang tepat untuk kata kerja もたらす (Golongan 1): この画期的な発見は、今後の医学界に大きな変革をもたら___。',
    content = '{"options": ["さずにはおかない", "しずにはおかない", "せずにはおかない", "すずにはおかない"], "translation": "Penemuan terobosan ini pasti akan membawa perubahan besar bagi dunia kedokteran ke depan.", "sentence_template": "この画期的な発見は、今後の医学界に大きな変革をもたら[blank]。"}'::jsonb
WHERE id = '4ad6eb42-cea6-43d0-8702-c67b26d854ea';

UPDATE exercises
SET prompt = 'Susun kalimat: "Jika sudah menjadi atlet nasional, menjaga pola makan sehari-hari pun bagian dari pekerjaan."',
    content = '{"romaji": "Daihyou senshu to mo nareba, hibi no shokuji kanri mo juuyou na shigoto da.", "tokens": ["とも", "日々の食事管理も", "仕事だ。", "仕事だった。", "代表選手", "なれば、", "重要な", "なりに、"], "target_translation": "Jika sudah menjadi atlet nasional, menjaga pola makan sehari-hari pun bagian dari pekerjaan."}'::jsonb
WHERE id = '7d52bfb2-e721-46c0-94ea-eb1c074c3495';

UPDATE exercises
SET prompt = 'Susun kalimat: "Tanpa memandang untung atau rugi, keselamatan konsumen harus selalu dinomorsatukan."',
    content = '{"romaji": "Soneki no ikan ni yorazu, shouhisha no anzen ga saiyuusen sareru beki da.", "tokens": ["いかん", "消費者の安全が", "べきだ。", "とはいえ、", "損益の", "によらず、", "最優先される", "最優先した"], "target_translation": "Tanpa memandang untung atau rugi, keselamatan konsumen harus selalu dinomorsatukan."}'::jsonb
WHERE id = '2a677611-5c1e-476c-bcf8-b32464516f3f';

UPDATE exercises
SET prompt = 'Susun kalimat: "Tanpa memandang pengalaman kerja sebelumnya, seluruh karyawan wajib mengikuti pelatihan kepatuhan."',
    content = '{"romaji": "Keiken no ikan ni yorazu, zenshain wa konpuraiansu kenshuu no jukou ga hissu da.", "tokens": ["いかん", "全社員は", "受講が必須だ。", "受講した。", "経験の", "によらず、", "コンプライアンス研修の", "なりに、"], "target_translation": "Tanpa memandang pengalaman kerja sebelumnya, seluruh karyawan wajib mengikuti pelatihan kepatuhan."}'::jsonb
WHERE id = 'd0c3c907-3e1a-4cd2-900a-e0f39127c9ad';

UPDATE exercises
SET prompt = 'Susun kalimat: "Tanpa memandang hasilnya nanti, pengalaman ini pasti menjadi bekal berharga."',
    content = '{"romaji": "Gouhi no ikan ni yorazu, kono keiken wa kichou na kate ni naru hazu da.", "tokens": ["いかん", "この経験は", "なるはずだ。", "をもって、", "合否の", "によらず、", "貴重な糧に", "なった。"], "target_translation": "Tanpa memandang hasilnya nanti, pengalaman ini pasti menjadi bekal berharga."}'::jsonb
WHERE id = 'a0558f6e-b4c1-4522-b82a-84b71c73542a';

UPDATE exercises
SET prompt = 'Susun kalimat: "Kualitas layanan mereka tidak layak dijadikan alasan untuk mengeluh."',
    content = '{"romaji": "Karera no saabisu wa hinan suru ni taranai hodo rippa da.", "tokens": ["サービスは、", "に", "ほど立派だ。", "とはいえ、", "彼らの", "非難する", "足らない", "足る"], "target_translation": "Kualitas layanan mereka tidak layak dijadikan alasan untuk mengeluh."}'::jsonb
WHERE id = 'a64c5509-b23f-4930-a9d3-28da93bc870c';

COMMIT;
