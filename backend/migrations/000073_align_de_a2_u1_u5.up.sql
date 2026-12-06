-- Migration 000073: Deep alignment & bug fixes for German A2 Stage 1 (Units 1-5)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for Units 1-5
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 20 lessons
--   3. Fix 16 exercise prompt/audio/answer/explanation mismatches & draft typos in Units 1-5
BEGIN;

-- 1. Goal-based Unit headers (Units 1-5)
UPDATE units
SET title = 'Sewa Apartemen, WG & Lapor Domisili',
    description = 'Kosakata mencari kamar WG, memahami biaya sewa, dan lapor domisili (Anmeldung). Pelajari juga cara menandai penerima manfaat (kepada siapa) dan kata kerja pasangan seperti helfen, danken, dan gefallen.'
WHERE id = 'd4000001-0000-4000-8000-000000000013';

UPDATE units
SET title = 'Kesehatan, Dokter & Beli Obat di Apotek',
    description = 'Kosakata membuat janji dokter umum, menjelaskan keluhan sakit, dan menebus resep di apotek. Pelajari cara membedakan posisi diam (di mana) vs. arah gerak (ke mana) pada preposisi lokasi.'
WHERE id = 'd4000001-0000-4000-8000-000000000014';

UPDATE units
SET title = 'Perjalanan Kereta ICE, Hotel & 4 Musim',
    description = 'Kosakata memesan tiket kereta jarak jauh, penginapan, dan membahas empat musim di Jerman. Pelajari cara merangkai alasan dan syarat (weil, dass, wenn) dengan kata kerja di akhir kalimat.'
WHERE id = 'd4000001-0000-4000-8000-000000000015';

UPDATE units
SET title = 'Email Kerja, Telepon & Atur Jadwal Kantor',
    description = 'Kosakata menulis email formal, mengganti jadwal rapat, dan menangani telepon kantor. Pelajari cara bercerita kondisi lampau yang lebih ringkas memakai war, hatte, konnte, dan musste.'
WHERE id = 'd4000001-0000-4000-8000-000000000016';

UPDATE units
SET title = 'Lamaran Kerja, CV & Persiapan Wawancara',
    description = 'Kosakata menyusun CV Jerman, surat pengantar lamaran, dan menghadapi wawancara kerja awal. Pelajari kata kerja untuk menceritakan persiapan diri, ketertarikan, dan keputusan karier.'
WHERE id = 'd4000001-0000-4000-8000-000000000017';

-- 2. Goal-based Lesson titles & matching short_title (Units 1-5, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Cari Kamar WG & Pahami Biaya Sewa', short_title = 'Cari Kamar WG & Pahami Biaya Sewa' WHERE id = 'd4100001-0000-4000-8000-000000000043';
UPDATE lessons SET title = 'Menandai Penerima Bantuan & Pemilik', short_title = 'Menandai Penerima Bantuan & Pemilik' WHERE id = 'd4100001-0000-4000-8000-000000000044';
UPDATE lessons SET title = 'Urus Surat Alamat & Tanya Rute Apartemen', short_title = 'Urus Surat Alamat & Tanya Rute Apartemen' WHERE id = 'd4100001-0000-4000-8000-000000000045';
UPDATE lessons SET title = 'Siap Urus Sewa Apartemen & WG Mandiri', short_title = 'Siap Urus Sewa Apartemen & WG Mandiri' WHERE id = 'd4100001-0000-4000-8000-000000000046';

UPDATE lessons SET title = 'Buat Janji Dokter & Tebus Resep Apotek', short_title = 'Buat Janji Dokter & Tebus Resep Apotek' WHERE id = 'd4100001-0000-4000-8000-000000000047';
UPDATE lessons SET title = 'Bedakan Posisi Diam & Arah Memindah', short_title = 'Bedakan Posisi Diam & Arah Memindah' WHERE id = 'd4100001-0000-4000-8000-000000000048';
UPDATE lessons SET title = 'Jelaskan Gejala Sakit & Minta Surat Izin', short_title = 'Jelaskan Gejala Sakit & Minta Surat Izin' WHERE id = 'd4100001-0000-4000-8000-000000000049';
UPDATE lessons SET title = 'Siap Periksa ke Dokter & Apotek Jerman', short_title = 'Siap Periksa ke Dokter & Apotek Jerman' WHERE id = 'd4100001-0000-4000-8000-000000000050';

UPDATE lessons SET title = 'Pesan Tiket ICE, Bagasi & Penginapan', short_title = 'Pesan Tiket ICE, Bagasi & Penginapan' WHERE id = 'd4100001-0000-4000-8000-000000000051';
UPDATE lessons SET title = 'Rangkai Kalimat Alasan & Syarat Alami', short_title = 'Rangkai Kalimat Alasan & Syarat Alami' WHERE id = 'd4100001-0000-4000-8000-000000000052';
UPDATE lessons SET title = 'Tangani Kereta Terlambat & Ramalan Cuaca', short_title = 'Tangani Kereta Terlambat & Ramalan Cuaca' WHERE id = 'd4100001-0000-4000-8000-000000000053';
UPDATE lessons SET title = 'Siap Bepergian dengan Kereta & Cek Cuaca', short_title = 'Siap Bepergian dengan Kereta & Cek Cuaca' WHERE id = 'd4100001-0000-4000-8000-000000000054';

UPDATE lessons SET title = 'Tulis Email Kantor & Kelola Lampiran', short_title = 'Tulis Email Kantor & Kelola Lampiran' WHERE id = 'd4100001-0000-4000-8000-000000000055';
UPDATE lessons SET title = 'Ceritakan Alasan & Jadwal Kemarin', short_title = 'Ceritakan Alasan & Jadwal Kemarin' WHERE id = 'd4100001-0000-4000-8000-000000000056';
UPDATE lessons SET title = 'Terima Telepon & Minta Konfirmasi Email', short_title = 'Terima Telepon & Minta Konfirmasi Email' WHERE id = 'd4100001-0000-4000-8000-000000000057';
UPDATE lessons SET title = 'Siap Korespondensi & Telepon Kantor A2', short_title = 'Siap Korespondensi & Telepon Kantor A2' WHERE id = 'd4100001-0000-4000-8000-000000000058';

UPDATE lessons SET title = 'Siapkan CV, Surat Lamaran & Berkas', short_title = 'Siapkan CV, Surat Lamaran & Berkas' WHERE id = 'd4100001-0000-4000-8000-000000000059';
UPDATE lessons SET title = 'Ceritakan Minat & Persiapan Wawancara', short_title = 'Ceritakan Minat & Persiapan Wawancara' WHERE id = 'd4100001-0000-4000-8000-000000000060';
UPDATE lessons SET title = 'Jawab HRD & Ceritakan Latar Belakangmu', short_title = 'Jawab HRD & Ceritakan Latar Belakangmu' WHERE id = 'd4100001-0000-4000-8000-000000000061';
UPDATE lessons SET title = 'Siap Melamar Kerja & Wawancara Awal', short_title = 'Siap Melamar Kerja & Wawancara Awal' WHERE id = 'd4100001-0000-4000-8000-000000000062';

-- 3. Exercise prompt / content / answer / explanation fixes (Units 1-5)
-- U1 L4 #5: sync missing 'sudah' ('schon') in prompt and target_translation
UPDATE exercises
SET prompt = 'Susun kalimat tanya berobjek penerima & benda: "Apakah Anda sudah memberikan kunci kepada penyewa baru?"',
    content = '{"romaji": "/ˈɡeːbn̩ ziː deːm ˈnɔɪ̯ən ˈmiːtɐ ʃoːn deːn ˈʃlʏsl̩/", "tokens": ["der", "Geben Sie", "den neuen Mieter", "dem neuen Mieter", "den Schlüssel?", "schon"], "target_translation": "Apakah Anda sudah memberikan kunci kepada penyewa baru itu?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000380';

-- U1 L4 #6: remove unrelated 'pakaian' mention in prompt
UPDATE exercises
SET prompt = 'Pilih kata kerja yang tepat untuk menyatakan ruangan mana yang lebih disukai:'
WHERE id = 'd4200001-0000-4000-8000-000000000381';

-- U2 L2 #4: audio asks for 'das Labor', not 'ruang X-ray'
UPDATE exercises
SET prompt = 'Dengarkan keterangan dokter tentang letak ruang pemeriksaan. Di mana letak laboratoriumnya?'
WHERE id = 'd4200001-0000-4000-8000-000000000395';

-- U2 L3 #1: audio states arrival time ('um elf Uhr'), not a reason ('Mengapa')
UPDATE exercises
SET prompt = 'Dengarkan percakapan dengan resepsionis klinik. Pukul berapa pasien dipersilakan datang?'
WHERE id = 'd4200001-0000-4000-8000-000000000400';

-- U2 L4 #3: audio explains coat rack & glass door instruction, not registration desk
UPDATE exercises
SET prompt = 'Dengarkan instruksi staf klinik gigi untuk pengunjung yang baru masuk. Apa yang diminta staf?'
WHERE id = 'd4200001-0000-4000-8000-000000000410';

-- U3 L1 #6: unify 'Koper' vs 'Bagasi' to 'Bagasi berat saya' matching 'das Gepäck'
UPDATE exercises
SET prompt = 'Susun kalimat perjalanan mengenai bagasi: "Bagasi berat saya berada di atas rak."'
WHERE id = 'd4200001-0000-4000-8000-000000000421';

-- U3 L2 #4: audio never mentions Hamburg
UPDATE exercises
SET prompt = 'Dengarkan alasan Jonas menunda keberangkatannya. Mengapa dia tetap tinggal di Berlin?'
WHERE id = 'd4200001-0000-4000-8000-000000000427';

-- U3 L2 #7: sync prompt with 'morgen' ('besok') instead of phantom 'ikut'
UPDATE exercises
SET prompt = 'Susun kalimat dengan ''dass'': "Saya senang bahwa kamu besok datang berkunjung."'
WHERE id = 'd4200001-0000-4000-8000-000000000430';

-- U3 L3 #6: clarify 'wenn' is a conjunction ('kata hubung'), not an adverb ('kata keterangan')
UPDATE exercises
SET prompt = 'Susun kalimat majemuk memakai kata hubung ''wenn'' di depan: "Kalau kamu punya waktu, ayo kita minum kopi!"'
WHERE id = 'd4200001-0000-4000-8000-000000000437';

-- U4 L1 #6: prompt completely contradicted 'Vielen Dank für Ihre E-Mail und den Anhang.'
UPDATE exercises
SET prompt = 'Susun kalimat pembuka formal untuk email kerja: "Terima kasih banyak atas email Anda dan lampirannya."'
WHERE id = 'd4200001-0000-4000-8000-000000000453';

-- U4 L1 #7: remove phantom time 'pukul empat belas' & align verb 'berlangsung'
UPDATE exercises
SET prompt = 'Susun kalimat informasi jadwal rapat departemen: "Rapat berlangsung di departemen kami."'
WHERE id = 'd4200001-0000-4000-8000-000000000454';

-- U4 L2 #6: align prompt with 'leider' and 'bis achtzehn Uhr'
UPDATE exercises
SET prompt = 'Susun kalimat lampau dengan modal verb Präteritum: "Kemarin saya sayangnya harus bekerja sampai pukul 18.00."'
WHERE id = 'd4200001-0000-4000-8000-000000000461';

-- U4 L4 #7: remove comma after 'Grüßen' so display_text and transcript match German punctuation explained below
UPDATE exercises
SET content = '{"romaji": "/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩ ˈʁaːka pʁaˈtaːma/", "translation": "Hormat saya, Raka Pratama.", "display_text": "Mit freundlichen Grüßen Raka Pratama.", "phonetic_breakdown": ["Mit", "freund-li-chen", "Grü-ßen", "Ra-ka", "Pra-ta-ma."]}'::jsonb,
    correct_answer = '{"expected_transcript": "Mit freundlichen Grüßen Raka Pratama."}'::jsonb,
    explanation = 'Catatan ejaan email Jerman: setelah ''Mit freundlichen Grüßen'' tidak memakai tanda koma (berbeda dari penutup surat bahasa Indonesia).'
WHERE id = 'd4200001-0000-4000-8000-000000000478';

-- U5 L1 #7: include 'dengan penuh minat' matching 'mit großem Interesse'
UPDATE exercises
SET prompt = 'Susun kalimat pembuka lamaran kerja: "Saya telah membaca iklan lowongan kerja Anda dengan penuh minat."'
WHERE id = 'd4200001-0000-4000-8000-000000000486';

-- U5 L2 #1: fix raw draft typo 'er/sie/es/wir-?' in explanation
UPDATE exercises
SET explanation = '''sich freuen auf'' memakai kata ganti refleksif Akkusativ: ich → ''mich'', du → ''dich'', er/sie/es/Sie → ''sich'', wir → ''uns'', ihr → ''euch''.'
WHERE id = 'd4200001-0000-4000-8000-000000000488';

-- U5 L2 #3: reference actual sentence object 'eine Stelle' instead of 'die Hände' / 'eine Arbeit'
UPDATE exercises
SET prompt = 'Pilih bentuk refleksif yang tepat karena sudah ada objek langsung lain (''eine Stelle''):'
WHERE id = 'd4200001-0000-4000-8000-000000000490';

COMMIT;
