-- Polish EN-US B1 Stage 2 (Units 6-10 & Readiness): complete prompts, align TOEFL & US terminology, capitalize explanations
BEGIN;

UPDATE exercises
SET
    prompt = 'Susun kalimat proses adaptasi kuliah di AS: "Dia mulai terbiasa angkat bicara selama diskusi kelas."'
WHERE id = 'e4200001-0000-4000-8000-000000000861';

UPDATE exercises
SET
    prompt = 'Bedakan penulisan ''may be'' (2 kata terpisah) dengan ''maybe'' (1 kata):'
WHERE id = 'e4200001-0000-4000-8000-000000000888';

UPDATE exercises
SET
    explanation = 'Bahasa kehati-hatian ilmiah (academic hedging) di konteks akademik selalu menggunakan ''could/may/might indicate'' saat menafsirkan bukti arkeologis.'
WHERE id = 'e4200001-0000-4000-8000-000000000892';

UPDATE exercises
SET
    explanation = 'Diperlukan modal + kata kerja ''be'' setelah subjek ''her connecting flight'' -> ''may be'' (dua kata).'
WHERE id = 'e4200001-0000-4000-8000-000000000905';

UPDATE exercises
SET
    prompt = 'Ucapkan kalimat penyimpulan masalah ini dengan meyakinkan: "Wi-Fi berfungsi normal, jadi masalahnya pasti ada pada kabel printernya."'
WHERE id = 'e4200001-0000-4000-8000-000000000911';

UPDATE exercises
SET
    prompt = 'Kembalikan susunan kata menjadi Subjek + Kata Kerja (urutan pernyataan normal) untuk melaporkan ''Where is Gate C12?'':'
WHERE id = 'e4200001-0000-4000-8000-000000000920';

UPDATE exercises
SET
    explanation = 'Urutan lurus pernyataan (Subjek ''it'' + backshift ''would take''), bukan susunan pertanyaan terbalik ''would it take''.'
WHERE id = 'e4200001-0000-4000-8000-000000000936';

UPDATE exercises
SET
    prompt = 'Terapkan urutan pernyataan normal (Subjek + Kata Kerja) untuk pertanyaan langsung ''Where is the international student office?'':'
WHERE id = 'e4200001-0000-4000-8000-000000000944';

UPDATE exercises
SET
    prompt = 'Susun bagian kalimat setelah ''depends on how much'' dengan urutan pernyataan normal (Subjek + Kata Kerja):'
WHERE id = 'e4200001-0000-4000-8000-000000000960';

UPDATE exercises
SET
    prompt = 'Lengkapi kalimat penekanan pembuka presentasi (pola tunggal ''What...''):',
    explanation = 'Bagian kalimat ''What our customers value most'' (= satu hal utama) + komplemen tunggal ''transparent pricing'' menggunakan kata kerja tunggal ''is''.'
WHERE id = 'e4200001-0000-4000-8000-000000000962';

UPDATE exercises
SET
    prompt = 'Susun pernyataan halus meminta saran buku: "Saya ingin tahu apakah sekiranya Anda bisa merekomendasikan buku persiapan TOEFL yang bagus."',
    content = '{"romaji":"/aɪ wʌz ˈwʌndərɪŋ ɪf juː kʊd ˌrekəˈmend ə ɡʊd ˈtoʊfəl prep bʊk/","tokens":["TOEFL prep book.","recommend a good","I was","you could","could you","wondering if","book?"],"target_translation":"Saya ingin tahu apakah sekiranya Anda bisa merekomendasikan buku persiapan TOEFL yang bagus."}'::jsonb
WHERE id = 'e4200001-0000-4000-8000-000000000974';

UPDATE exercises
SET
    explanation = 'Pasangan kata akademik alami bernilai tinggi untuk esai & presentasi: ''initial budget constraints'' (keterbatasan anggaran awal)!'
WHERE id = 'e4200001-0000-4000-8000-000000000983';

UPDATE exercises
SET
    explanation = 'Frasa kata kerja dunia kerja teknologi AS: ''ramp up'' = mulai produktif dan menguasai alur kerja baru!'
WHERE id = 'e4200001-0000-4000-8000-000000000991';

COMMIT;
