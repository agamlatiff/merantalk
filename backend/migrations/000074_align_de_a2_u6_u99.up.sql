-- Migration 000074: Deep alignment & bug fixes for German A2 Stage 2 (Units 6-10 & Readiness Exam)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for Units 6-10 + Unit 99
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 21 lessons (incl. fixing duplicate Tes Akhir on U9 L3)
--   3. Fix 18 exercise prompt/audio/content/level mismatches across Units 6-10 & Readiness Exam
BEGIN;

-- 1. Goal-based Unit headers (Units 6-10 & Unit 99)
UPDATE units
SET description = 'Kosakata membuat janji dokter umum, menjelaskan keluhan sakit, dan menebus resep di apotek. Pelajari cara membedakan posisi diam (di mana) dan arah gerak (ke mana) pada preposisi lokasi.'
WHERE id = 'd4000001-0000-4000-8000-000000000014';

UPDATE units
SET title = 'Kehidupan Kampus & Membandingkan Pilihan',
    description = 'Kosakata registrasi mahasiswa, kuliah, perpustakaan, dan kantin kampus (Mensa) di Jerman. Pelajari cara membandingkan pilihan dan menyatakan tingkatan paling unggul dalam percakapan sehari-hari.'
WHERE id = 'd4000001-0000-4000-8000-000000000018';

UPDATE units
SET title = 'Cerita Minat & Jelaskan Sifat Benda',
    description = 'Pasangan kata kerja dan kata depan wajib yang paling sering dipakai sehari-hari di Jerman. Pelajari juga cara memberi akhiran kata sifat di depan kata benda agar deskripsimu terdengar alami.'
WHERE id = 'd4000001-0000-4000-8000-000000000019';

UPDATE units
SET title = 'Ungkapan Sopan, Janji & Layanan Harian',
    description = 'Ekspresi santun saat meminta maaf, berterima kasih, serta menyepakati atau menolak ajakan di Jerman. Pelajari cara melembutkan permintaan dan saran memakai könnten, würden, hätten, dan wären.'
WHERE id = 'd4000001-0000-4000-8000-000000000020';

UPDATE units
SET title = 'Papan Pengumuman & Bertanya Sopan',
    description = 'Kosakata kunci untuk memahami papan jam buka, tarif diskon, dan jadwal acara di Jerman. Pelajari cara mengajukan pertanyaan tidak langsung dengan lebih sopan memakai ob maupun kata tanya.'
WHERE id = 'd4000001-0000-4000-8000-000000000021';

UPDATE units
SET title = 'Rangkai Paragraf & Kata Ganti Benda',
    description = 'Konektor untuk menyusun alasan, kontras, dan urutan langkah secara runtut di level A2. Pelajari cara menggantikan benda memakai darauf, dafür, dan wo(r)- berbeda dari kata ganti orang.'
WHERE id = 'd4000001-0000-4000-8000-000000000022';

UPDATE units
SET title = 'Simulasi Ujian Kesiapan Goethe A2',
    description = 'Evaluasi menyeluruh empat keterampilan bahasa untuk mengukur kesiapan sertifikasi Goethe-Zertifikat A2.'
WHERE id = 'd4000001-0000-4000-8000-000000000023';

-- 2. Goal-based Lesson titles & matching short_title (Units 6-10 & Readiness Exam, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Daftar Kuliah, Kantin & Perpus Kampus', short_title = 'Daftar Kuliah, Kantin & Perpus Kampus' WHERE id = 'd4100001-0000-4000-8000-000000000063';
UPDATE lessons SET title = 'Bandingkan Kota, Transportasi & Kualitas', short_title = 'Bandingkan Kota, Transportasi & Kualitas' WHERE id = 'd4100001-0000-4000-8000-000000000064';
UPDATE lessons SET title = 'Bandingkan Biaya Makan, Rute & Ujian', short_title = 'Bandingkan Biaya Makan, Rute & Ujian' WHERE id = 'd4100001-0000-4000-8000-000000000065';
UPDATE lessons SET title = 'Siap Jalani Kuliah & Bandingkan Pilihan', short_title = 'Siap Jalani Kuliah & Bandingkan Pilihan' WHERE id = 'd4100001-0000-4000-8000-000000000066';

UPDATE lessons SET title = 'Pasangkan Kata Kerja & Kata Depan', short_title = 'Pasangkan Kata Kerja & Kata Depan' WHERE id = 'd4100001-0000-4000-8000-000000000067';
UPDATE lessons SET title = 'Beri Akhiran Sifat Sebelum Kata Benda', short_title = 'Beri Akhiran Sifat Sebelum Kata Benda' WHERE id = 'd4100001-0000-4000-8000-000000000068';
UPDATE lessons SET title = 'Ceritakan Kota, Menu & Benda Sekitar', short_title = 'Ceritakan Kota, Menu & Benda Sekitar' WHERE id = 'd4100001-0000-4000-8000-000000000069';
UPDATE lessons SET title = 'Siap Deskripsikan Benda & Rencana A2', short_title = 'Siap Deskripsikan Benda & Rencana A2' WHERE id = 'd4100001-0000-4000-8000-000000000070';

UPDATE lessons SET title = 'Balas Maaf, Setuju & Tolak Halus', short_title = 'Balas Maaf, Setuju & Tolak Halus' WHERE id = 'd4100001-0000-4000-8000-000000000071';
UPDATE lessons SET title = 'Ajukan Permintaan & Pesanan Lebih Sopan', short_title = 'Ajukan Permintaan & Pesanan Lebih Sopan' WHERE id = 'd4100001-0000-4000-8000-000000000072';
UPDATE lessons SET title = 'Beri Saran & Atur Jadwal Alternatif', short_title = 'Beri Saran & Atur Jadwal Alternatif' WHERE id = 'd4100001-0000-4000-8000-000000000073';
UPDATE lessons SET title = 'Siap Bernegosiasi & Minta Tolong Sopan', short_title = 'Siap Bernegosiasi & Minta Tolong Sopan' WHERE id = 'd4100001-0000-4000-8000-000000000074';

UPDATE lessons SET title = 'Pahami Jam Buka, Harga & Acara', short_title = 'Pahami Jam Buka, Harga & Acara' WHERE id = 'd4100001-0000-4000-8000-000000000075';
UPDATE lessons SET title = 'Tanya Informasi dengan Lebih Sopan', short_title = 'Tanya Informasi dengan Lebih Sopan' WHERE id = 'd4100001-0000-4000-8000-000000000076';
UPDATE lessons SET title = 'Tanya Rute & Tarif di Loket', short_title = 'Tanya Rute & Tarif di Loket' WHERE id = 'd4100001-0000-4000-8000-000000000077';
UPDATE lessons SET title = 'Siap Tangkap Pengumuman & Bertanya A2', short_title = 'Siap Tangkap Pengumuman & Bertanya A2' WHERE id = 'd4100001-0000-4000-8000-000000000078';

UPDATE lessons SET title = 'Rangkai Alasan, Kontras & Urutan Ide', short_title = 'Rangkai Alasan, Kontras & Urutan Ide' WHERE id = 'd4100001-0000-4000-8000-000000000079';
UPDATE lessons SET title = 'Rujuk Benda & Topik Pakai da-/wo-', short_title = 'Rujuk Benda & Topik Pakai da-/wo-' WHERE id = 'd4100001-0000-4000-8000-000000000080';
UPDATE lessons SET title = 'Bedakan Benda vs. Orang Saat Ngobrol', short_title = 'Bedakan Benda vs. Orang Saat Ngobrol' WHERE id = 'd4100001-0000-4000-8000-000000000081';
UPDATE lessons SET title = 'Siap Rangkai Kalimat Padu Level A2', short_title = 'Siap Rangkai Kalimat Padu Level A2' WHERE id = 'd4100001-0000-4000-8000-000000000082';

UPDATE lessons SET title = 'Uji Kesiapan Penuh Bahasa Jerman A2', short_title = 'Uji Kesiapan Penuh Bahasa Jerman A2' WHERE id = 'd4100001-0000-4000-8000-000000000083';

-- 3. Exercise prompt / content / level fixes (Units 6-10 & Readiness Exam)
-- U6 L1 #6: align Indonesian quote with Wintersemester and 'in Deutschland'
UPDATE exercises
SET prompt = 'Susun kalimat tentang jadwal kuliah: "Semester musim dingin di Jerman dimulai pada bulan Oktober."'
WHERE id = 'd4200001-0000-4000-8000-000000000517';

-- U6 L3 #1: audio compares prices between city (€12) and Mensa (€3), doesn't ask where they eat
UPDATE exercises
SET prompt = 'Dengarkan komentar dua mahasiswa baru tentang biaya makan di kota. Bagaimana perbandingan harganya?'
WHERE id = 'd4200001-0000-4000-8000-000000000528';

-- U6 L3 #4: 'kälter' uses umlaut rule, not the '-e-' Superlativ suffix rule
UPDATE exercises
SET prompt = 'Pilih bentuk Komparativ dengan perubahan umlaut vokal (a → ä) untuk kata ''kalt'':'
WHERE id = 'd4200001-0000-4000-8000-000000000531';

-- U6 L4 #1: 'ruhigsten' ends in '-g' and takes '-sten', not '-esten' on '-t/-d/-z'
UPDATE exercises
SET prompt = 'Lengkapi bentuk Superlativ di depan kata benda jamak sesudah artikel ''die'':'
WHERE id = 'd4200001-0000-4000-8000-000000000536';

-- U6 L4 #2: restore missing article 'Die' at start of German sentence
UPDATE exercises
SET content = '{"options": ["wie", "als", "so", "denn"], "translation": "Proses immatrikulasi di tempat kami sama lamanya dengan di universitas lain.", "sentence_template": "Die Immatrikulation dauert bei uns genauso lange [blank] an anderen Unis."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000537';

-- U8 L4 #3: opt_1 states what the customer politely requested, not what staff offered
UPDATE exercises
SET prompt = 'Dengarkan percakapan di meja layanan bank. Apa yang diminta nasabah dengan sopan?'
WHERE id = 'd4200001-0000-4000-8000-000000000602';

-- U8 L4 #6: 'wäre' is a verb form (Konjunktiv II of sein), not a conjunction ('kata hubung')
UPDATE exercises
SET prompt = 'Pilih bentuk halus kata kerja ''sein'' untuk kalimat pengandaian sopan:'
WHERE id = 'd4200001-0000-4000-8000-000000000605';

-- U9 L1 #6: align quote subject ('Anda'), 'terbaru', and 'di situs web' with German tokens
UPDATE exercises
SET prompt = 'Susun kalimat informasi papan pengumuman: "Anda dapat membaca laporan terbaru di situs web secara gratis."'
WHERE id = 'd4200001-0000-4000-8000-000000000613';

-- U9 L3 #1: audio is a single-sentence report about what the organizer asked, not why they called
UPDATE exercises
SET prompt = 'Dengarkan informasi dari peserta konferensi berikut. Apa yang ditanyakan penyelenggara?'
WHERE id = 'd4200001-0000-4000-8000-000000000624';

-- U9 L3 #5: replace B1/B2 Passiv Perfekt ('veröffentlicht worden ist') with A2 active Perfekt ('fertig geworden ist')
UPDATE exercises
SET content = '{"options": ["ist", "hat", "wird", "war"], "translation": "Saya bertanya-tanya kapan sebenarnya laporan baru itu selesai dibuat.", "sentence_template": "Ich frage mich, wann der neue Bericht eigentlich fertig geworden [blank]."}'::jsonb,
    explanation = 'Kata kerja ''werden'' di bentuk lampau memakai ''ist'' (''fertig geworden ist''), dan duduk di paling akhir pertanyaan tidak langsung.'
WHERE id = 'd4200001-0000-4000-8000-000000000628';

-- U10 L1 #6: sync missing 'hari ini' ('heute') in prompt
UPDATE exercises
SET prompt = 'Susun kalimat majemuk dengan kata penghubung akibat ''deshalb'': "Dia sakit, oleh sebab itu hari ini dia tinggal di rumah."'
WHERE id = 'd4200001-0000-4000-8000-000000000645';

-- U10 L2 #1: sentence has 'auf die Antwort', not 'auf die E-Mail'
UPDATE exercises
SET prompt = 'Pilih kata ganti benda ''da(r)-'' yang tepat untuk menggantikan frasa ''auf die Antwort'':'
WHERE id = 'd4200001-0000-4000-8000-000000000648';

-- U10 L2 #5: audio discusses fear of cold wind, nothing about looking for a raincoat
UPDATE exercises
SET prompt = 'Dengarkan dialog sebelum berangkat kerja saat cuaca buruk. Apa yang sebenarnya dia khawatirkan?'
WHERE id = 'd4200001-0000-4000-8000-000000000652';

-- U10 L2 #6: include 'begitu lama' for token 'so lange'
UPDATE exercises
SET prompt = 'Susun pertanyaan benda menggunakan ''worüber'': "Tentang apa kalian berbicara begitu lama?"'
WHERE id = 'd4200001-0000-4000-8000-000000000653';

-- U10 L2 #7: include 'hari ini' for 'dass du heute'
UPDATE exercises
SET prompt = 'Susun kalimat yang menyambungkan ''darüber'' dengan ''dass'': "Saya sangat senang bahwa kamu datang hari ini."'
WHERE id = 'd4200001-0000-4000-8000-000000000654';

-- U10 L3 #1: opt_1 describes what they decided to start with, not the question itself
UPDATE exercises
SET prompt = 'Dengarkan dialog singkat dua rekan kerja tentang tugas tim. Apa yang mereka putuskan untuk dikerjakan lebih dulu?'
WHERE id = 'd4200001-0000-4000-8000-000000000656';

-- U10 L3 #8: sentence has no reason clause, remove 'sambil menambahkan alasan'
UPDATE exercises
SET prompt = 'Ucapkan respons santun saat menyepakati usulan dengan tegas:'
WHERE id = 'd4200001-0000-4000-8000-000000000663';

-- Unit 99 #4: 'am besten' belongs to 'gut', whereas 'gern' -> 'am liebsten'
UPDATE exercises
SET prompt = 'Lengkapi perbandingan tingkat paling tinggi untuk kata sifat tak beraturan ''gut'':'
WHERE id = 'd4200001-0000-4000-8000-000000000675';

COMMIT;
