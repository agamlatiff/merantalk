-- Migration 000069: Deep pedagogical and prompt-consistency fixes for German A1 (Units 5-10)
BEGIN;

UPDATE exercises
SET prompt = 'Dengarkan dialog singkat di meja HRD. Apa status kontrak kerjanya?'
WHERE id = 'd4200001-0000-4000-8000-000000000156';

UPDATE exercises
SET prompt = 'Susun kalimat dengan artikel tak tentu maskulin: "Saya punya seorang guru bahasa Jerman."'
WHERE id = 'd4200001-0000-4000-8000-000000000158';

UPDATE exercises
SET prompt = 'Susun kalimat sopan kepada dosen: "Saya punya sebuah pertanyaan."'
WHERE id = 'd4200001-0000-4000-8000-000000000181';

UPDATE exercises
SET prompt = 'Susun kalimat aktivitas belajar: "Kami belajar di universitas."'
WHERE id = 'd4200001-0000-4000-8000-000000000182';

UPDATE exercises
SET prompt = 'Susun kalimat belajar bersama di perpustakaan:'
WHERE id = 'd4200001-0000-4000-8000-000001000190';

UPDATE exercises
SET prompt = 'Susun kalimat dengan kata kerja modal ''möchten'': "Saya ingin belajar bahasa Jerman di Jerman."'
WHERE id = 'd4200001-0000-4000-8000-000000000221';

UPDATE exercises
SET prompt = 'Pilih bentuk kata kerja modal ''müssen'' yang tepat untuk subjek ''du'':'
WHERE id = 'd4200001-0000-4000-8000-000000000237';

UPDATE exercises
SET prompt = 'Dengarkan pengumuman rapat di kantor. Kapan rapat dimulai dan berakhir?'
WHERE id = 'd4200001-0000-4000-8000-000000000257';

UPDATE exercises
SET prompt = 'Susun pengingat sopan agar tidak melupakan janji temu:'
WHERE id = 'd4200001-0000-4000-8000-000001000277';

UPDATE exercises
SET prompt = 'Susun instruksi sopan di kelas: "Silakan periksa jawaban Anda!"'
WHERE id = 'd4200001-0000-4000-8000-000000000293';

UPDATE exercises
SET prompt = 'Ucapkan arahan sopan saat membimbing tamu atau klien:'
WHERE id = 'd4200001-0000-4000-8000-000000000294';

UPDATE exercises
SET prompt = 'Susun petunjuk arah singkat: "Beloklah ke kanan di lampu lalu lintas!"'
WHERE id = 'd4200001-0000-4000-8000-000000000310';

UPDATE exercises
SET prompt = 'Pilih bentuk kata kerja lampau yang tepat untuk kata kerja berawalan tak terpisah ''bekommen'':'
WHERE id = 'd4200001-0000-4000-8000-000000000328';

COMMIT;
