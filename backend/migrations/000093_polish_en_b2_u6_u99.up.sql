-- Polish EN-US B2 Stage 2 (Units 6-10 & Readiness): fix duplicated word, phrasing consistency, capitalized explanations
BEGIN;

UPDATE exercises
SET
    explanation = 'Bagian kalimat pengandaian negatif ''if X hadn''t lined up..., Y would have ground to a halt'' berarti pada kenyataannya X SUDAH menyiapkan gudang tersebut!'
WHERE id = 'e5200001-0000-4000-8000-000000000163';

UPDATE exercises
SET
    explanation = 'Kalimat pengandaian sebab lampau & dampak kini tipe kedua (''If I weren''t [present trait], they wouldn''t have placed me [past action]'') menyiratkan sifat tersebut memang dimiliki pembicara!'
WHERE id = 'e5200001-0000-4000-8000-000000000171';

UPDATE exercises
SET
    explanation = 'Kata kerja -ing lampau kontekstual (''in 2008'') diikuti kalimat berandai-andai soal masa lalu ''would have triggered''.'
WHERE id = 'e5200001-0000-4000-8000-000000000180';

UPDATE exercises
SET
    explanation = 'Urutan balik untuk penekanan ''Had + S + V3'' dipasangkan dengan ''would have unfolded''.'
WHERE id = 'e5200001-0000-4000-8000-000000000184';

UPDATE exercises
SET
    explanation = 'Kalimat pengandaian sebab lampau & dampak kini (sebab masa lalu → kondisi faktual ''today'') menuntut ''would not be''.'
WHERE id = 'e5200001-0000-4000-8000-000000000185';

UPDATE exercises
SET
    explanation = 'Bagian kalimat ''if'' pada kalimat berandai-andai soal masa lalu wajib memakai bentuk "had + V3" (''had overlooked'').'
WHERE id = 'e5200001-0000-4000-8000-000000000186';

UPDATE exercises
SET
    explanation = 'Kalimat pengandaian sebab lampau & dampak kini tipe Present-State → Past-Event: ''If I didn''t know X [kemampuan umum], my analysis last semester would have taken...''.'
WHERE id = 'e5200001-0000-4000-8000-000000000191';

UPDATE exercises
SET
    explanation = 'Kalimat penjelas ringkas aktif ''stemming from...'' memodifikasi ''Supply delays'' tanpa kata ''which stemmed''.'
WHERE id = 'e5200001-0000-4000-8000-000000000196';

UPDATE exercises
SET
    prompt = 'Ucapkan kalimat laporan teknis dengan bagian kalimat ringkas ''Once deployed'' berikut:'
WHERE id = 'e5200001-0000-4000-8000-000000000205';

UPDATE exercises
SET
    explanation = 'Bagian kalimat utama bentuk lampau diikuti '', accounting for...'' untuk porsi persentase/pecahan.'
WHERE id = 'e5200001-0000-4000-8000-000000000216';

UPDATE exercises
SET
    explanation = 'Bagian kalimat syarat ''provided that'' memakai pola rutinitas sehari-hari (''executes'' = menandatangani/mengesahkan kontrak), bukan ''will''.'
WHERE id = 'e5200001-0000-4000-8000-000000000249';

UPDATE exercises
SET
    explanation = 'Bagian kalimat pengandaian ringkas ''unless explicitly assigned'' ringkas dan presisi secara hukum.'
WHERE id = 'e5200001-0000-4000-8000-000000000252';

UPDATE exercises
SET
    explanation = 'Pada konteks akademik Sentence Simplification, jawaban benar selalu menjaga relasi logis utama (sebab-akibat/kontras) dan mengabaikan daftar contoh minor.'
WHERE id = 'e5200001-0000-4000-8000-000000000267';

UPDATE exercises
SET
    explanation = 'Bagian kalimat kontras ringkas ''while omitting...'' menjaga kepadatan definisi.'
WHERE id = 'e5200001-0000-4000-8000-000000000280';

UPDATE exercises
SET
    explanation = 'Kata penghubung ''to'' membutuhkan objek nomina atau bagian kalimat benda (''what the dealer claimed''), tidak bisa diikuti bagian kalimat S+V telanjang.'
WHERE id = 'e5200001-0000-4000-8000-000000000298';

UPDATE exercises
SET
    explanation = 'Bagian kalimat benda yang diawali ''That...'' atau ''The fact that...'' selalu dihitung sebagai subjek TUNGGAL (''is'').'
WHERE id = 'e5200001-0000-4000-8000-000000000302';

UPDATE exercises
SET
    prompt = 'Evaluasi Unit 10 — Ucapkan kalimat pembuka sintesis bacaan dan kuliah berikut:'
WHERE id = 'e5200001-0000-4000-8000-000000000317';

COMMIT;
