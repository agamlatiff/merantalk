-- Revert migration 000069
BEGIN;

UPDATE exercises
SET prompt = 'Dengarkan dialog singkat di meja HRD. Dokumen apa yang dibutuhkan?'
WHERE id = 'd4200001-0000-4000-8000-000000000156';

UPDATE exercises
SET prompt = 'Susun kalimat pesanan dengan artikel tak tentu maskulin: "Saya punya seorang guru bahasa Jerman."'
WHERE id = 'd4200001-0000-4000-8000-000000000158';

UPDATE exercises
SET prompt = 'Susun kalimat tanya sopan kepada dosen: "Apakah saya boleh mengajukan sebuah pertanyaan?"'
WHERE id = 'd4200001-0000-4000-8000-000000000181';

UPDATE exercises
SET prompt = 'Susun kalimat aktivitas belajar: "Kami belajar di perpustakaan universitas."'
WHERE id = 'd4200001-0000-4000-8000-000000000182';

UPDATE exercises
SET prompt = 'Susun kalimat meminjam buku di perpustakaan:'
WHERE id = 'd4200001-0000-4000-8000-000001000190';

UPDATE exercises
SET prompt = 'Susun kalimat dengan kata kerja modal ''wollen'': "Saya ingin belajar bahasa Jerman di Jerman."'
WHERE id = 'd4200001-0000-4000-8000-000000000221';

UPDATE exercises
SET prompt = 'Pilih bentuk ''dürfen'' / ''müssen'' atau ''wollen'' yang tepat untuk subjek ''du'':'
WHERE id = 'd4200001-0000-4000-8000-000000000237';

UPDATE exercises
SET prompt = 'Dengarkan pengumuman rapat di kantor. Kapan rapat berakhir?'
WHERE id = 'd4200001-0000-4000-8000-000000000257';

UPDATE exercises
SET prompt = 'Susun instruksi memeriksa catatan penting:'
WHERE id = 'd4200001-0000-4000-8000-000001000277';

UPDATE exercises
SET prompt = 'Susun instruksi sopan di kelas: "Tolong periksa jawaban Anda bersama-sama!"'
WHERE id = 'd4200001-0000-4000-8000-000000000293';

UPDATE exercises
SET prompt = 'Ucapkan pertanyaan sopan saat membimbing tamu atau klien:'
WHERE id = 'd4200001-0000-4000-8000-000000000294';

UPDATE exercises
SET prompt = 'Susun petunjuk arah singkat: "Beloklah ke kanan setelah lampu lalu lintas!"'
WHERE id = 'd4200001-0000-4000-8000-000000000310';

UPDATE exercises
SET prompt = 'Pilih bentuk kata kerja lampau yang tepat untuk kata kerja berawalan tak terpisah ''bekommen'' / ''verstehen'':'
WHERE id = 'd4200001-0000-4000-8000-000000000328';

COMMIT;
