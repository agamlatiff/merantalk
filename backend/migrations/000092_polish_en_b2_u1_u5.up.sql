-- Polish EN-US B2 Stage 1 (Units 1-5): fix merged words, duplicated V1 label, prompt smoothness, capitalized explanations
BEGIN;

UPDATE exercises
SET
    explanation = 'Frasa kata kerja tiga kata ''follow through on'' bersifat tak terpisahkan dan langsung diikuti objek targetnya.'
WHERE id = 'e5200001-0000-4000-8000-000000000004';

UPDATE exercises
SET
    explanation = 'Bagian kalimat waktu ''Once we factored in + Noun Phrase'' diikuti bagian kalimat utama lampau secara koheren.'
WHERE id = 'e5200001-0000-4000-8000-000000000024';

UPDATE exercises
SET
    explanation = 'Bentuk "had been + -ing" ''had been spending'' menandai masalah berulang sebelum tindakan ''Before I standardized...''.'
WHERE id = 'e5200001-0000-4000-8000-000000000043';

UPDATE exercises
SET
    explanation = 'Kalimat penekanan dengan "What..." dimulai dengan ''What + Subject + Verb'' yang berfungsi sebagai subjek kalimat sebelum ''was''.'
WHERE id = 'e5200001-0000-4000-8000-000000000050';

UPDATE exercises
SET
    explanation = 'Kalimat penekanan dengan "What..." menempatkan ''What I learned from that launch'' sebagai subjek utuh sebelum ''was''.'
WHERE id = 'e5200001-0000-4000-8000-000000000060';

UPDATE exercises
SET
    explanation = 'Bentuk "was/were + -ing" (''were handling'') memberi latar waktu bagi aksi utama bentuk lampau (''I built'').'
WHERE id = 'e5200001-0000-4000-8000-000000000064';

UPDATE exercises
SET
    prompt = 'Susun kalimat akademik menggunakan pertanyaan tak langsung (urutan normal subjek + kata kerja):'
WHERE id = 'e5200001-0000-4000-8000-000000000076';

UPDATE exercises
SET
    explanation = 'Kata sambung kontras ''whereas'' memetakan dua sub-topik kuliah secara seimbang dalam satu kalimat.'
WHERE id = 'e5200001-0000-4000-8000-000000000083';

UPDATE exercises
SET
    prompt = 'Susun kalimat sanggahan akademik bergaya penulisan esai pendapat:'
WHERE id = 'e5200001-0000-4000-8000-000000000100';

UPDATE exercises
SET
    explanation = '''I would argue that + bagian kalimat'' meningkatkan wibawa akademik pada esai maupun diskusi kebijakan.'
WHERE id = 'e5200001-0000-4000-8000-000000000108';

UPDATE exercises
SET
    explanation = 'Kata penghubung ''After + V-ing'' diikuti bagian kalimat utama dengan verba formal ''opted for'' (memilih).'
WHERE id = 'e5200001-0000-4000-8000-000000000116';

UPDATE exercises
SET
    explanation = 'Kausatif aktif ''have + [agent/tool] + kata kerja dasar (V1)'' (''have the linter flag'').'
WHERE id = 'e5200001-0000-4000-8000-000000000136';

UPDATE exercises
SET
    explanation = 'Mengintegrasikan pasangan kata alami ''incur operational overhead'' dan ''real bottleneck'' (titik hambatan) dalam analisis pragmatis rekayasa.'
WHERE id = 'e5200001-0000-4000-8000-000000000155';

COMMIT;
