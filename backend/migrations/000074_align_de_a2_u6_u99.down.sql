-- Revert migration 000074: Restore original German A2 Stage 2 units, lessons, and exercises (Units 6-10 & Readiness Exam)
BEGIN;

UPDATE units
SET description = 'Kosakata membuat janji dokter umum, menjelaskan keluhan sakit, dan menebus resep di apotek. Pelajari cara membedakan posisi diam (di mana) vs. arah gerak (ke mana) pada preposisi lokasi.'
WHERE id = 'd4000001-0000-4000-8000-000000000014';

UPDATE units
SET title = 'Kehidupan Kampus & Immatrikulation: Komparativ & Superlativ',
    description = 'Kosakata registrasi mahasiswa, kuliah, perpustakaan, dan kantin kampus (Mensa) di Jerman. Fokus pola tata bahasa: Membandingkan dua hal atau menyatakan tingkat tertinggi, termasuk bentuk tak beraturan (gut → besser → am besten).'
WHERE id = 'd4000001-0000-4000-8000-000000000018';

UPDATE units
SET title = 'Verba Refleksif & Berpreposisi: Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein)',
    description = 'Pasangan verba + preposisi wajib yang menjadi fondasi tata bahasa Goethe A2. Fokus pola tata bahasa: Menambahkan akhiran yang tepat pada kata sifat yang berdiri langsung di depan kata benda.'
WHERE id = 'd4000001-0000-4000-8000-000000000019';

UPDATE units
SET title = 'Ungkapan Sosial & Layanan: Konjunktiv II Sopan',
    description = 'Ekspresi sopan dan santai saat bersosialisasi, menawar bantuan, dan bernegosiasi ringan. Fokus pola tata bahasa: Melembutkan permintaan, saran, dan pengandaian sederhana agar terdengar sangat santun dan profesional.'
WHERE id = 'd4000001-0000-4000-8000-000000000020';

UPDATE units
SET title = 'Kosakata Teks & Pengumuman Goethe: Pertanyaan Tidak Langsung (Indirekte Fragen)',
    description = 'Kosakata kunci untuk membaca artikel pendek, email, dan papan informasi ujian Goethe A2. Fokus pola tata bahasa: Mengajukan pertanyaan secara lebih sopan menggunakan ''ob'' (apakah) atau kata tanya W- dengan kata kerja di akhir.'
WHERE id = 'd4000001-0000-4000-8000-000000000021';

UPDATE units
SET title = 'Kata Penghubung & Deskripsi: Verba Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an)',
    description = 'Konektor inti dan kata sifat deskriptif untuk menyusun paragraf yang runtut di level A2. Fokus pola tata bahasa: Menguasai pasangan wajib verba + preposisi beserta kasusnya, dan cara menggantikan benda dengan ''darauf/damit/wofür''.'
WHERE id = 'd4000001-0000-4000-8000-000000000022';

UPDATE units
SET title = 'Ujian Simulasi Kesiapan Goethe A2 (CEFR A2)',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat A2.'
WHERE id = 'd4000001-0000-4000-8000-000000000023';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kehidupan Kampus & Immatrikulation', short_title = 'Kosakata U6 A2' WHERE id = 'd4100001-0000-4000-8000-000000000063';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie)', short_title = 'Pola U6 A2' WHERE id = 'd4100001-0000-4000-8000-000000000064';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Kehidupan Kampus & Immatrikulation', short_title = 'Praktik U6 A2' WHERE id = 'd4100001-0000-4000-8000-000000000065';
UPDATE lessons SET title = 'Tes Akhir Unit 6 (A2): Komparativ & Superlativ', short_title = 'Tes Akhir Unit 6' WHERE id = 'd4100001-0000-4000-8000-000000000066';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Verba Refleksif & Berpreposisi', short_title = 'Kosakata U7 A2' WHERE id = 'd4100001-0000-4000-8000-000000000067';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein)', short_title = 'Pola U7 A2' WHERE id = 'd4100001-0000-4000-8000-000000000068';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Verba Refleksif & Berpreposisi', short_title = 'Praktik U7 A2' WHERE id = 'd4100001-0000-4000-8000-000000000069';
UPDATE lessons SET title = 'Tes Akhir Unit 7 (A2): Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein)', short_title = 'Tes Akhir Unit 7' WHERE id = 'd4100001-0000-4000-8000-000000000070';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Ungkapan Sosial & Layanan', short_title = 'Kosakata U8 A2' WHERE id = 'd4100001-0000-4000-8000-000000000071';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konjunktiv II Sopan: könnten, würden, hätten, wären', short_title = 'Pola U8 A2' WHERE id = 'd4100001-0000-4000-8000-000000000072';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Ungkapan Sosial & Layanan', short_title = 'Praktik U8 A2' WHERE id = 'd4100001-0000-4000-8000-000000000073';
UPDATE lessons SET title = 'Tes Akhir Unit 8 (A2): Konjunktiv II Sopan', short_title = 'Tes Akhir Unit 8' WHERE id = 'd4100001-0000-4000-8000-000000000074';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kosakata Teks & Pengumuman Goethe', short_title = 'Kosakata U9 A2' WHERE id = 'd4100001-0000-4000-8000-000000000075';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen)', short_title = 'Pola U9 A2' WHERE id = 'd4100001-0000-4000-8000-000000000076';
UPDATE lessons SET title = 'Tes Akhir Unit 9 (A2): Pertanyaan Tidak Langsung (Indirekte Fragen)', short_title = 'Praktik U9 A2' WHERE id = 'd4100001-0000-4000-8000-000000000077';
UPDATE lessons SET title = 'Tes Akhir Unit 9 (A2): Pertanyaan Tidak Langsung (Indirekte Fragen', short_title = 'Tes Akhir Unit 9' WHERE id = 'd4100001-0000-4000-8000-000000000078';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kata Penghubung & Deskripsi', short_title = 'Kosakata U10 A2' WHERE id = 'd4100001-0000-4000-8000-000000000079';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an)', short_title = 'Pola U10 A2' WHERE id = 'd4100001-0000-4000-8000-000000000080';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Kata Penghubung & Deskripsi', short_title = 'Praktik U10 A2' WHERE id = 'd4100001-0000-4000-8000-000000000081';
UPDATE lessons SET title = 'Tes Akhir Unit 10 (A2): Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an)', short_title = 'Tes Akhir Unit 10' WHERE id = 'd4100001-0000-4000-8000-000000000082';

UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman A2', short_title = 'Ujian Siap A2' WHERE id = 'd4100001-0000-4000-8000-000000000083';

UPDATE exercises
SET prompt = 'Susun kalimat tentang jadwal kuliah: "Kuliah dimulai pada bulan Oktober di semester musim dingin."'
WHERE id = 'd4200001-0000-4000-8000-000000000517';

UPDATE exercises
SET prompt = 'Dengarkan komentar dua mahasiswa baru tentang biaya makan di kota. Di mana mereka makan?'
WHERE id = 'd4200001-0000-4000-8000-000000000528';

UPDATE exercises
SET prompt = 'Pilih bentuk Komparativ dengan tambahan ''-e-'' pada kata sifat berujung ''-t/-d/-s/-z'':'
WHERE id = 'd4200001-0000-4000-8000-000000000531';

UPDATE exercises
SET prompt = 'Lengkapi kalimat Superlativ dengan akhiran ''-esten'' (karena berakhiran -t/-d/-z):'
WHERE id = 'd4200001-0000-4000-8000-000000000536';

UPDATE exercises
SET content = '{"options": ["wie", "als", "so", "denn"], "translation": "Proses immatrikulasi di tempat kami sama lamanya dengan di universitas lain.", "sentence_template": "Immatrikulation dauert bei uns genauso lange [blank] an anderen Unis."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000537';

UPDATE exercises
SET prompt = 'Dengarkan percakapan di meja layanan bank. Apa yang ditawarkan staf?'
WHERE id = 'd4200001-0000-4000-8000-000000000602';

UPDATE exercises
SET prompt = 'Pilih kata hubung yang tepat untuk membuat pengandaian sopan memakai verba ''sein'':'
WHERE id = 'd4200001-0000-4000-8000-000000000605';

UPDATE exercises
SET prompt = 'Susun kalimat informasi papan pengumuman: "Pengunjung dapat membaca laporan itu secara gratis."'
WHERE id = 'd4200001-0000-4000-8000-000000000613';

UPDATE exercises
SET prompt = 'Dengarkan percakapan dua peserta konferensi. Mengapa panitia menghubungi mereka?'
WHERE id = 'd4200001-0000-4000-8000-000000000624';

UPDATE exercises
SET content = '{"options": ["ist", "hat", "wird", "war"], "translation": "Saya bertanya-tanya kapan sebenarnya laporan baru itu dipublikasikan.", "sentence_template": "Ich frage mich, wann der neue Bericht eigentlich veröffentlicht worden [blank]."}'::jsonb,
    explanation = 'Perfekt pasif (''worden + sein'') ditutup dengan ''ist'' di paling ujung klausa anak.'
WHERE id = 'd4200001-0000-4000-8000-000000000628';

UPDATE exercises
SET prompt = 'Susun kalimat majemuk dengan konjungsi akibat ''deshalb'': "Dia sakit, oleh karena itu dia tinggal di rumah."'
WHERE id = 'd4200001-0000-4000-8000-000000000645';

UPDATE exercises
SET prompt = 'Pilih kata ganti benda ''da(r)-'' yang tepat untuk menggantikan frasa ''auf die E-Mail'':'
WHERE id = 'd4200001-0000-4000-8000-000000000648';

UPDATE exercises
SET prompt = 'Dengarkan dialog di rumah sebelum pergi kerja. Mengapa dia mencari jas hujan?'
WHERE id = 'd4200001-0000-4000-8000-000000000652';

UPDATE exercises
SET prompt = 'Susun pertanyaan benda menggunakan ''worüber'': "Apa yang sedang kalian bicarakan tadi?"'
WHERE id = 'd4200001-0000-4000-8000-000000000653';

UPDATE exercises
SET prompt = 'Susun kalimat yang menyambungkan ''darüber'' dengan anak kalimat ''dass'': "Saya senang sekali (atas hal itu) bahwa kamu datang."'
WHERE id = 'd4200001-0000-4000-8000-000000000654';

UPDATE exercises
SET prompt = 'Dengarkan dialog singkat dua rekan kerja tentang tugas tim. Apa yang ditanyakan?'
WHERE id = 'd4200001-0000-4000-8000-000000000656';

UPDATE exercises
SET prompt = 'Ucapkan respons santun menyepakati usulan sambil menambahkan alasan:'
WHERE id = 'd4200001-0000-4000-8000-000000000663';

UPDATE exercises
SET prompt = 'Lengkapi perbandingan Superlativ untuk kata sifat tak beraturan ''gern'' / ''gut'':'
WHERE id = 'd4200001-0000-4000-8000-000000000675';

COMMIT;
