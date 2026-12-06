-- Revert migration 000073: Restore original German A2 Stage 1 units, lessons, and exercises (Units 1-5)
BEGIN;

UPDATE units
SET title = 'Sewa Apartemen, WG & Anmeldung: Kasus Dativ',
    description = 'Istilah mencari kamar WG, membaca biaya sewa (Warmmiete/Kaltmiete), dan lapor domisili. Fokus pola tata bahasa: Menandai penerima manfaat (kepada siapa) dan objek setelah verba Dativ (helfen, danken, gefallen, gehören).'
WHERE id = 'd4000001-0000-4000-8000-000000000013';

UPDATE units
SET title = 'Kesehatan, Dokter & Apotheke: Wechselpräpositionen',
    description = 'Kosakata membuat janji dokter (Hausarzt), menjelaskan gejala, dan membeli obat di apotek. Fokus pola tata bahasa: Menentukan kasus Dativ atau Akkusativ pada 9 preposisi ruang berdasarkan pertanyaan ''di mana'' (diam) atau ''ke mana'' (bergerak).'
WHERE id = 'd4000001-0000-4000-8000-000000000014';

UPDATE units
SET title = 'Perjalanan, Kereta ICE & Cuaca: Anak Kalimat (Nebensatz)',
    description = 'Kosakata memesan tiket kereta jarak jauh, hotel, dan membahas empat musim di Jerman. Fokus pola tata bahasa: Memindahkan kata kerja terkonjugasi ke posisi paling akhir pada anak kalimat yang diawali konjungsi subordinatif.'
WHERE id = 'd4000001-0000-4000-8000-000000000015';

UPDATE units
SET title = 'Email Kerja, Telepon & Jadwal: Präteritum sein, haben & Modalverben (war, hatte, konnte, musste)',
    description = 'Kosakata menulis email formal, mengatur ulang janji, dan mengirim lampiran di kantor Jerman. Fokus pola tata bahasa: Menggunakan bentuk lampau satu kata (Präteritum) khusus untuk sein, haben, dan modal verb yang lebih alami daripada Perfekt.'
WHERE id = 'd4000001-0000-4000-8000-000000000016';

UPDATE units
SET title = 'Lamaran Kerja & Lebenslauf Awal: Verba Refleksif (sich freuen, sich bewerben, sich interessieren)',
    description = 'Kosakata dasar melamar Ausbildung, Werkstudent, atau pekerjaan awal di Jerman. Fokus pola tata bahasa: Menggunakan kata ganti refleksif ketika tindakan kembali kepada pelaku sendiri, terutama dalam topik karier dan perasaan.'
WHERE id = 'd4000001-0000-4000-8000-000000000017';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Sewa Apartemen, WG & Anmeldung', short_title = 'Kosakata U1 A2' WHERE id = 'd4100001-0000-4000-8000-000000000043';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n)', short_title = 'Pola U1 A2' WHERE id = 'd4100001-0000-4000-8000-000000000044';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Sewa Apartemen, WG & Anmeldung', short_title = 'Praktik U1 A2' WHERE id = 'd4100001-0000-4000-8000-000000000045';
UPDATE lessons SET title = 'Tes Akhir Unit 1 (A2): Kasus Dativ', short_title = 'Tes Akhir Unit 1' WHERE id = 'd4100001-0000-4000-8000-000000000046';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kesehatan, Dokter & Apotheke', short_title = 'Kosakata U2 A2' WHERE id = 'd4100001-0000-4000-8000-000000000047';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ)', short_title = 'Pola U2 A2' WHERE id = 'd4100001-0000-4000-8000-000000000048';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Kesehatan, Dokter & Apotheke', short_title = 'Praktik U2 A2' WHERE id = 'd4100001-0000-4000-8000-000000000049';
UPDATE lessons SET title = 'Tes Akhir Unit 2 (A2): Wechselpräpositionen', short_title = 'Tes Akhir Unit 2' WHERE id = 'd4100001-0000-4000-8000-000000000050';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Perjalanan, Kereta ICE & Cuaca', short_title = 'Kosakata U3 A2' WHERE id = 'd4100001-0000-4000-8000-000000000051';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!)', short_title = 'Pola U3 A2' WHERE id = 'd4100001-0000-4000-8000-000000000052';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Perjalanan, Kereta ICE & Cuaca', short_title = 'Praktik U3 A2' WHERE id = 'd4100001-0000-4000-8000-000000000053';
UPDATE lessons SET title = 'Tes Akhir Unit 3 (A2): Anak Kalimat (Nebensatz)', short_title = 'Tes Akhir Unit 3' WHERE id = 'd4100001-0000-4000-8000-000000000054';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Email Kerja, Telepon & Jadwal', short_title = 'Kosakata U4 A2' WHERE id = 'd4100001-0000-4000-8000-000000000055';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste)', short_title = 'Pola U4 A2' WHERE id = 'd4100001-0000-4000-8000-000000000056';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Email Kerja, Telepon & Jadwal', short_title = 'Praktik U4 A2' WHERE id = 'd4100001-0000-4000-8000-000000000057';
UPDATE lessons SET title = 'Tes Akhir Unit 4 (A2): Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste)', short_title = 'Tes Akhir Unit 4' WHERE id = 'd4100001-0000-4000-8000-000000000058';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Lamaran Kerja & Lebenslauf Awal', short_title = 'Kosakata U5 A2' WHERE id = 'd4100001-0000-4000-8000-000000000059';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Verba Refleksif (sich freuen, sich bewerben, sich interessieren)', short_title = 'Pola U5 A2' WHERE id = 'd4100001-0000-4000-8000-000000000060';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe A2: Lamaran Kerja & Lebenslauf Awal', short_title = 'Praktik U5 A2' WHERE id = 'd4100001-0000-4000-8000-000000000061';
UPDATE lessons SET title = 'Tes Akhir Unit 5 (A2): Verba Refleksif (sich freuen, sich bewerben, sich interessieren)', short_title = 'Tes Akhir Unit 5' WHERE id = 'd4100001-0000-4000-8000-000000000062';

UPDATE exercises
SET prompt = 'Susun kalimat ganda berobjek Dativ & Akkusativ: "Apakah Anda memberi kunci kepada penyewa baru?"',
    content = '{"romaji": "/ˈɡeːbn̩ ziː deːm ˈnɔɪ̯ən ˈmiːtɐ ʃoːn deːn ˈʃlʏsl̩/", "tokens": ["der", "Geben Sie", "den neuen Mieter", "dem neuen Mieter", "den Schlüssel?", "schon"], "target_translation": "Apakah Anda memberikan kunci kepada penyewa baru itu?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000380';

UPDATE exercises
SET prompt = 'Pilih verba Dativ yang tepat untuk menggambarkan pakaian atau ukuran kamar:'
WHERE id = 'd4200001-0000-4000-8000-000000000381';

UPDATE exercises
SET prompt = 'Dengarkan keterangan dokter tentang letak ruang pemeriksaan. Di mana ruang X-ray?'
WHERE id = 'd4200001-0000-4000-8000-000000000395';

UPDATE exercises
SET prompt = 'Dengarkan percakapan dengan resepsionis klinik. Mengapa pasien harus datang langsung?'
WHERE id = 'd4200001-0000-4000-8000-000000000400';

UPDATE exercises
SET prompt = 'Dengarkan pengumuman klinik gigi berikut. Di mana ruang pendaftaran pasien baru?'
WHERE id = 'd4200001-0000-4000-8000-000000000410';

UPDATE exercises
SET prompt = 'Susun kalimat perjalanan mengenai bagasi: "Koper berat saya terletak di atas rak."'
WHERE id = 'd4200001-0000-4000-8000-000000000421';

UPDATE exercises
SET prompt = 'Dengarkan alasan pembatalan perjalanan oleh Jonas. Mengapa dia tidak jadi ke Hamburg?'
WHERE id = 'd4200001-0000-4000-8000-000000000427';

UPDATE exercises
SET prompt = 'Susun kalimat dengan ''dass'': "Saya senang bahwa kamu ikut berkunjung."'
WHERE id = 'd4200001-0000-4000-8000-000000000430';

UPDATE exercises
SET prompt = 'Susun kalimat majemuk memakai kata keterangan ''wenn'' di depan: "Jika kamu punya waktu, mari kita minum kopi!"'
WHERE id = 'd4200001-0000-4000-8000-000000000437';

UPDATE exercises
SET prompt = 'Susun kalimat pembuka formal untuk email kerja: "Saya menulis terkait lampiran email Anda."'
WHERE id = 'd4200001-0000-4000-8000-000000000453';

UPDATE exercises
SET prompt = 'Susun kalimat informasi jadwal rapat departemen: "Rapat dimulai pukul empat belas di divisi kami."'
WHERE id = 'd4200001-0000-4000-8000-000000000454';

UPDATE exercises
SET prompt = 'Susun kalimat lampau dengan modal verb Präteritum: "Kemarin saya harus bekerja hingga malam."'
WHERE id = 'd4200001-0000-4000-8000-000000000461';

UPDATE exercises
SET content = '{"romaji": "/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩ ˈʁaːka pʁaˈtaːma/", "translation": "Dengan salam hormat, Raka Pratama.", "display_text": "Mit freundlichen Grüßen, Raka Pratama.", "phonetic_breakdown": ["Mit", "freund-li-chen", "Grü-ßen,", "Ra-ka", "Pra-ta-ma."]}'::jsonb,
    correct_answer = '{"expected_transcript": "Mit freundlichen Grüßen, Raka Pratama."}'::jsonb,
    explanation = 'Catatan ejaan penting: setelah ''Mit freundlichen Grüßen'' dalam bahasa Jerman TIDAK pakai tanda koma!'
WHERE id = 'd4200001-0000-4000-8000-000000000478';

UPDATE exercises
SET prompt = 'Susun kalimat tentang pengiriman lamaran: "Saya telah membaca iklan lowongan kerja Anda."'
WHERE id = 'd4200001-0000-4000-8000-000000000486';

UPDATE exercises
SET explanation = '''sich freuen auf'' memakai kata ganti refleksif Akkusativ: ich → ''mich'', du → ''dich'', er/sie/es/wir-? (er/sie/Sie → ''sich'', wir → ''uns'').'
WHERE id = 'd4200001-0000-4000-8000-000000000488';

UPDATE exercises
SET prompt = 'Pilih bentuk refleksif Dativ yang tepat ketika ada objek langsung lain (''die Hände'' / ''eine Arbeit''):'
WHERE id = 'd4200001-0000-4000-8000-000000000490';

COMMIT;
