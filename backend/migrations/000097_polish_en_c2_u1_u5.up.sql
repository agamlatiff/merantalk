-- Polish English (en-us) C2 Units 1-5
-- Fixes machine-replaced Indonesian grammar labels, lowercase explanation starts,
-- typo 'Sterisolasi', and tautology 'cross-border carbon border'.

BEGIN;

UPDATE exercises
SET prompt = 'Pilih kata kerja bentuk dasar murni sesudah pembuka kontingensi ''Should + subjek tunggal'':'
WHERE id = 'e5200001-0000-4000-8000-000000000673';
UPDATE exercises
SET prompt = 'Pilih struktur pengandaian formal Tipe 2 untuk kata kerja aksi hipotetis (''default''):'
WHERE id = 'e5200001-0000-4000-8000-000000000681';
UPDATE exercises
SET explanation = 'Pengandaian formal Tipe 3 ''Had central bankers injected..., a panic might never have snowballed...'' menyajikan analisis sejarah tajam.'
WHERE id = 'e5200001-0000-4000-8000-000000000683';
UPDATE exercises
SET prompt = 'Pilih bentuk pengandaian formal Tipe 2 keadaan (*stative ''be''*) tanpa ''to'':'
WHERE id = 'e5200001-0000-4000-8000-000000000686';
UPDATE exercises
SET prompt = 'Susun kalimat pengandaian formal kontrafaktual negatif (*non-contracted ''not''*) berikut:'
WHERE id = 'e5200001-0000-4000-8000-000000000688';
UPDATE exercises
SET prompt = 'Perhatikan kata keterangan ''today'' di akhir kalimat pengandaian campuran berikut:'
WHERE id = 'e5200001-0000-4000-8000-000000000689';
UPDATE exercises
SET explanation = 'Kombinasi ''insulates X from Y'' + ''; were [Subject] to impose..., [Subject] could absorb...'' sangat meyakinkan secara lisan.'
WHERE id = 'e5200001-0000-4000-8000-000000000691';
UPDATE exercises
SET prompt = 'Ucapkan kalimat pengandaian campuran formal berikut dengan ritme eksekutif yang tenang:'
WHERE id = 'e5200001-0000-4000-8000-000000000693';
UPDATE exercises
SET prompt = 'Pilih verba yang berpasangan tepat dengan kata depan ''from'' untuk arti ''melindungi dari guncangan'':'
WHERE id = 'e5200001-0000-4000-8000-000000000694';
UPDATE exercises
SET explanation = 'Pengandaian formal tanpa "if" Tipe 2 pada kata kerja aksi wajib memakai pola ''Were + Subject + to + V1''.'
WHERE id = 'e5200001-0000-4000-8000-000000000697';
UPDATE exercises
SET prompt = 'Evaluasi Unit 1 — Susun kalimat pengandaian campuran formal dengan penanda ''today'':'
WHERE id = 'e5200001-0000-4000-8000-000000000700';
UPDATE exercises
SET prompt = 'Evaluasi Unit 1 — Susun kalimat pengandaian formal Tipe 2 untuk kata sifat predikatif:'
WHERE id = 'e5200001-0000-4000-8000-000000000704';
UPDATE exercises
SET explanation = '''Are to + V1 (convene)'' adalah ragam bahasa standar diplomatik dan jurnalistik untuk agenda resmi yang telah ditetapkan.'
WHERE id = 'e5200001-0000-4000-8000-000000000706';
UPDATE exercises
SET content = '{"romaji":"/ðə rɪˈvaɪzd ˈkɑːrbən ˈbɔːrdər əˈdʒʌstmənt ɪz tə teɪk ɪˈfɛkt ɑːn ɑːkˈtoʊbər fɜːrst/","tokens":["taking effect to","are to take","carbon border adjustment","is to take effect","on October first.","The revised"],"target_translation":"Penyesuaian perbatasan karbon yang telah direvisi dijadwalkan mulai berlaku pada satu Oktober."}'::jsonb, correct_answer = '["The revised","carbon border adjustment","is to take effect","on October first."]'::jsonb
WHERE id = 'e5200001-0000-4000-8000-000000000708';
UPDATE exercises
SET explanation = 'Memahami penghilangan ''be'' pada gaya tajuk berita (*headlinese*: ''[is] to V1'' = dijadwalkan secara resmi untuk).'
WHERE id = 'e5200001-0000-4000-8000-000000000711';
UPDATE exercises
SET explanation = 'Pembuka latar ringkas TIDAK BOLEH memakai kata kerja finit ''are held'' tanpa kata sambung; gunakan partisip pasif ''being held'' (atau ''held'').'
WHERE id = 'e5200001-0000-4000-8000-000000000737';
UPDATE exercises
SET explanation = 'Pembuka latar ringkas ''Its solar panels blanketed in... dust, the rover could no longer...'' merangkum sebab fisik secara sinematik dan presisi.'
WHERE id = 'e5200001-0000-4000-8000-000000000747';
UPDATE exercises
SET explanation = 'Pembuka latar ringkas bahkan dapat melesapkan ''being'' di depan frasa lokasi (''Each vial [being] in its slot,...'')!'
WHERE id = 'e5200001-0000-4000-8000-000000000752';
UPDATE exercises
SET explanation = 'Dalam pengedepanan predikat pertentangan, yang berpindah ke depan HANYA kata sifatnya (''Rigorous''), sedangkan ''the protocol was'' tetap berurutan S + V!'
WHERE id = 'e5200001-0000-4000-8000-000000000782';
UPDATE exercises
SET prompt = 'Susun kalimat pertentangan terbalik berpredikat adverbia ''Swiftly as'':'
WHERE id = 'e5200001-0000-4000-8000-000000000784';
UPDATE exercises
SET explanation = 'Pengedepanan pertentangan ''Impressive as X are,'' dipadukan idiom ''a far cry from [Adj/NP]''.'
WHERE id = 'e5200001-0000-4000-8000-000000000788';
UPDATE exercises
SET prompt = 'Evaluasi Unit 4 — Pilih bentuk kata benda tanpa artikel yang sah untuk pertentangan terbalik di awal kalimat:'
WHERE id = 'e5200001-0000-4000-8000-000000000793';
UPDATE exercises
SET content = '{"romaji":"/haʊˈɛvər ˈɛr ɡæpt ən ɪnˈdʌstriəl ˈnɛtˌwɜːrk əˈpɪrz rɪˈmuːvəbəl ˈmeɪntənəns draɪvz kæn stɪl/","tokens":["removable maintenance drives","can still introduce","malware.","appears network","However air-gapped an","industrial network appears,","However, air-gapped"],"target_translation":"Seterisolasi apa pun tampaknya sebuah jaringan industri dari internet, diska perawatan lepasan tetap dapat menyusupkan program jahat."}'::jsonb
WHERE id = 'e5200001-0000-4000-8000-000000000796';
UPDATE exercises
SET prompt = 'Evaluasi Unit 4 — Susun kalimat pertentangan terbalik dengan urutan S + V yang benar:'
WHERE id = 'e5200001-0000-4000-8000-000000000800';
UPDATE exercises
SET explanation = '''A severe paucity of [records/data]'' adalah ragam bahasa akademik puncak pengganti ''lack of''.'
WHERE id = 'e5200001-0000-4000-8000-000000000817';
UPDATE exercises
SET explanation = 'Konstruksi to + kata kerja progresif ''is rumored to be finalizing'' menunjukkan proses yang dikabarkan sedang berlangsung saat ini.'
WHERE id = 'e5200001-0000-4000-8000-000000000831';

COMMIT;
