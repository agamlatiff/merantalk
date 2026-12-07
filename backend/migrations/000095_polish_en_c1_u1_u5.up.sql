-- Polish EN-US C1 Stage 1 (Units 1-5): fix prompt mismatches, wrapped translation, hedging phrasing, capitalized explanations
BEGIN;

UPDATE exercises
SET
    explanation = 'Urutan balik untuk penekanan ''Seldom have [Subjects] converged...'' memberi penekanan retoris pada kelangkaan dan kehebatan pencapaian tersebut.'
WHERE id = 'e5200001-0000-4000-8000-000000000339';

UPDATE exercises
SET
    content = '{"options":["then","when","than","whereas"],"translation":"Begitu pidato utama simposium baru saja usai, puluhan mahasiswa pascasarjana langsung mengantre di mikrofon.","sentence_template":"Scarcely had the symposium keynote concluded [blank] dozens of graduate students lined up at the microphone."}'::jsonb
WHERE id = 'e5200001-0000-4000-8000-000000000350';

UPDATE exercises
SET
    explanation = 'Urutan balik untuk penekanan bentuk "had + V3" ''Hardly had the patch gone live'' berpasangan dengan ''when + bentuk lampau''.'
WHERE id = 'e5200001-0000-4000-8000-000000000352';

UPDATE exercises
SET
    explanation = 'Kata sambung negatif ''nor'' memicu pembalikan urutan kata bantu untuk penekanan: ''nor + does + Subject (it) + V1 (preclude)''.'
WHERE id = 'e5200001-0000-4000-8000-000000000354';

UPDATE exercises
SET
    explanation = 'Urutan balik untuk penekanan terjadi di induk kalimat: ''did + Subject (electric propulsion) + V1 (become)''.'
WHERE id = 'e5200001-0000-4000-8000-000000000361';

UPDATE exercises
SET
    explanation = 'Bagian kalimat pertama normal (''we profiled''), bagian kalimat kedua terinversi (''did the lock contention surface'').'
WHERE id = 'e5200001-0000-4000-8000-000000000365';

UPDATE exercises
SET
    prompt = 'Evaluasi Unit 1 — Pilih susunan urutan balik untuk penekanan yang tepat dengan subjek tunggal ''the network'':'
WHERE id = 'e5200001-0000-4000-8000-000000000366';

UPDATE exercises
SET
    prompt = 'Ucapkan kalimat rekomendasi eksekutif dengan pola saran formal berikut secara mantap:'
WHERE id = 'e5200001-0000-4000-8000-000000000373';

UPDATE exercises
SET
    prompt = 'Ucapkan kalimat kontras Indikatif vs. anjuran formal berikut dengan jelas:'
WHERE id = 'e5200001-0000-4000-8000-000000000381';

UPDATE exercises
SET
    explanation = 'Pasangan kata alami tetap C1: ''of paramount importance''.'
WHERE id = 'e5200001-0000-4000-8000-000000000390';

UPDATE exercises
SET
    explanation = 'Kata penghubung ''upon'' diikuti subjek kata kerja -ing formal ''municipalities publishing...''.'
WHERE id = 'e5200001-0000-4000-8000-000000000392';

UPDATE exercises
SET
    prompt = 'Ucapkan kalimat akademik dengan penyampaian hati-hati (hedging) berikut secara objektif:'
WHERE id = 'e5200001-0000-4000-8000-000000000405';

UPDATE exercises
SET
    prompt = 'Pilih bentuk ''to have + V3'' (perfect infinitive) untuk peristiwa lampau sesudah ''is estimated'':'
WHERE id = 'e5200001-0000-4000-8000-000000000409';

UPDATE exercises
SET
    prompt = 'Pilih bentuk kata kerja dasar aktif masa kini sesudah ''are widely held'' untuk fakta yang berlaku sekarang:',
    explanation = 'Karena kondisi tersebut masih berlangsung saat ini, gunakan bentuk dasar ''to harbor'' (ejaan AS tanpa ''u''!).'
WHERE id = 'e5200001-0000-4000-8000-000000000414';

UPDATE exercises
SET
    prompt = 'Evaluasi Unit 3 — Pilih bentuk ''to have + V3'' pasif epistemik untuk peristiwa kuno:'
WHERE id = 'e5200001-0000-4000-8000-000000000425';

UPDATE exercises
SET
    explanation = 'Pembuka kalimat ringkas ber-adverbia '', ostensibly designed to...,'' membedah motif tersembunyi kebijakan.'
WHERE id = 'e5200001-0000-4000-8000-000000000428';

UPDATE exercises
SET
    prompt = 'Evaluasi Unit 3 — Ucapkan kalimat ilmiah berhati-hati (hedged) C1 berikut dengan jelas:'
WHERE id = 'e5200001-0000-4000-8000-000000000429';

UPDATE exercises
SET
    explanation = 'Bagian kalimat benda ketidakpastian di posisi subjek kalimat wajib diawali ''Whether'' (bukan ''If'').'
WHERE id = 'e5200001-0000-4000-8000-000000000430';

UPDATE exercises
SET
    explanation = 'Kalimat penekanan dengan "It is/was..." menyoroti nomina tunggal ''this intersection...'', sehingga diikuti verba tunggal ''motivates''.'
WHERE id = 'e5200001-0000-4000-8000-000000000444';

UPDATE exercises
SET
    explanation = 'Kalimat penekanan dengan "It is/was..." ''It was while + V-ing... that + S + V2'' memberikan pembuka paragraf yang hidup dan terfokus.'
WHERE id = 'e5200001-0000-4000-8000-000000000448';

UPDATE exercises
SET
    explanation = 'Kalimat penekanan dengan "It is/was..." menggunakan ''that'' untuk mengikat elemen fokus kata penghubung tempat (''at a rural desalination plant'').'
WHERE id = 'e5200001-0000-4000-8000-000000000457';

UPDATE exercises
SET
    explanation = 'Melembagakan inovasi ke mekanisme rutin (*embeds directly into onboarding*) membuktikan kelayakan jangka panjang.'
WHERE id = 'e5200001-0000-4000-8000-000000000463';

UPDATE exercises
SET
    explanation = 'Pasangan kata alami tetap C1: ''lend credence to + Noun Phrase'' (''credence'' tak terhitung, tanpa -s!).'
WHERE id = 'e5200001-0000-4000-8000-000000000468';

UPDATE exercises
SET
    explanation = 'Kata kerja -ing tunggal ''Stratifying patients...'' diikuti verba tunggal ''reconciles''.'
WHERE id = 'e5200001-0000-4000-8000-000000000492';

COMMIT;
