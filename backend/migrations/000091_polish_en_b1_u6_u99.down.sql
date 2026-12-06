-- Revert EN-US B1 Stage 2 (Units 6-10 & Readiness) polish
BEGIN;

UPDATE exercises
SET
    prompt = 'Susun kalimat proses adaptasi kuliah di AS: "Dia mulai terbiasa memanggil profesornya secara langsung di diskusi kelas."'
WHERE id = 'e4200001-0000-4000-8000-000000000861';

UPDATE exercises
SET
    prompt = 'Bedakan penulisan ''may be'' (2 kata:'
WHERE id = 'e4200001-0000-4000-8000-000000000888';

UPDATE exercises
SET
    explanation = 'Bahasa kehati-hatian ilmiah (academic menyampaikan pendapat dengan halus) di konteks akademik selalu menggunakan ''could/may/might indicate'' saat menafsirkan bukti arkeologis.'
WHERE id = 'e4200001-0000-4000-8000-000000000892';

UPDATE exercises
SET
    explanation = 'Diperlukan kata kerja bantu pasif/kata kerja / keterangan setelah subjek ''her connecting flight'' -> ''may be'' (dua kata).'
WHERE id = 'e4200001-0000-4000-8000-000000000905';

UPDATE exercises
SET
    prompt = 'Ucapkan kalimat penyimpulan masalah ini dengan meyakinkan:'
WHERE id = 'e4200001-0000-4000-8000-000000000911';

UPDATE exercises
SET
    prompt = 'Kembalikan susunan kata menjadi Subjek + Kata Kerja (dengan urutan normal (subjek lalu kata kerja)!) untuk melaporkan ''Where is Gate C12?'':'
WHERE id = 'e4200001-0000-4000-8000-000000000920';

UPDATE exercises
SET
    explanation = 'Urutan lurus pernyataan (Subjek ''it'' + backshift ''would take''), dengan urutan normal (subjek lalu kata kerja) tanya ''would it take''.'
WHERE id = 'e4200001-0000-4000-8000-000000000936';

UPDATE exercises
SET
    prompt = 'Terapkan aturan dengan urutan normal (subjek lalu kata kerja) kedua untuk pertanyaan langsung ''Where is the international student office?'':'
WHERE id = 'e4200001-0000-4000-8000-000000000944';

UPDATE exercises
SET
    prompt = 'Susun bagian kalimat setelah ''depends on how much'' dengan urutan normal (subjek lalu kata kerja) tanya:'
WHERE id = 'e4200001-0000-4000-8000-000000000960';

UPDATE exercises
SET
    prompt = 'Lengkapi kalimat penekanan pembuka presentasi (''What-bagian kalimat'' tunggal):',
    explanation = 'bagian kalimat ''What our customers value most'' (= satu hal utama) + komplemen tunggal ''transparent pricing'' menggunakan kata kerja tunggal ''is''.'
WHERE id = 'e4200001-0000-4000-8000-000000000962';

UPDATE exercises
SET
    prompt = 'Susun pernyataan halus meminta saran buku: "Saya ingin tahu apakah sekiranya Anda bisa merekomendasikan buku persiapan akademik yang bagus."',
    content = '{"romaji":"/aɪ wʌz ˈwʌndərɪŋ ɪf juː kʊd ˌrekəˈmend ə ɡʊd ˈtoʊfəl prep bʊk/","tokens":["TOEFL prep book.","recommend a good","I was","you could","could you","wondering if","book?"],"target_translation":"Saya ingin tahu apakah sekiranya Anda bisa merekomendasikan buku persiapan akademik yang bagus."}'::jsonb
WHERE id = 'e4200001-0000-4000-8000-000000000974';

UPDATE exercises
SET
    explanation = 'pasangan kata akademik alami bernilai tinggi untuk esai & presentasi: ''initial budget constraints'' (keterbatasan anggaran awal)!'
WHERE id = 'e4200001-0000-4000-8000-000000000983';

UPDATE exercises
SET
    explanation = 'frasa kata kerja dunia kerja teknologi AS: ''ramp up'' = mulai produktif dan menguasai alur kerja baru!'
WHERE id = 'e4200001-0000-4000-8000-000000000991';

COMMIT;
