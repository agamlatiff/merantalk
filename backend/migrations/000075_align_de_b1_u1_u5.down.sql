-- Revert migration 000075: Restore original German B1 Stage 1 units, lessons, and exercises (Units 1-5)
BEGIN;

UPDATE units
SET title = 'Keuangan, Bank & Sperrkonto: Klausa Relatif (Relativsätze: der / die / das / denen)',
    description = 'Kosakata rekening bank di Jerman, transfer SEPA, Sperrkonto mahasiswa, dan anggaran bulanan. Fokus pola tata bahasa: Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti relatif yang sesuai gender dan kasus klausa anak.'
WHERE id = 'd4000001-0000-4000-8000-000000000024';

UPDATE units
SET title = 'Kehidupan Sosial, Budaya & Opini: Infinitiv mit zu & um ... zu / ohne ... zu / statt ... zu',
    description = 'Kosakata menyampaikan opini, membahas budaya kerja-hidup (Feierabend), dan isu sosial harian. Fokus pola tata bahasa: Menyatakan tujuan (um...zu), rencana/harapan (es ist wichtig, ... zu), atau pengecualian (ohne...zu) saat subjek sama.'
WHERE id = 'd4000001-0000-4000-8000-000000000025';

UPDATE units
SET title = 'Rapat Kerja, Homeoffice & Tim: Kalimat Pasif (Vorgangspassiv: werden + Partizip II)',
    description = 'Kosakata kolaborasi proyek, kerja jarak jauh (Homeoffice), dan koordinasi tim di perusahaan Jerman. Fokus pola tata bahasa: Menyoroti proses atau hasil tindakan secara objektif dalam laporan, prosedur resmi, dan berita.'
WHERE id = 'd4000001-0000-4000-8000-000000000026';

UPDATE units
SET title = 'Wawancara Kerja & Karier Jerman: Konjungsi Kontras & Konsesi',
    description = 'Kosakata menjawab HRD Jerman, membahas kualifikasi, dan merencanakan pengembangan karier. Fokus pola tata bahasa: Menghubungkan dua fakta yang bertentangan dengan tepat membedakan struktur anak kalimat vs. kata keterangan.'
WHERE id = 'd4000001-0000-4000-8000-000000000027';

UPDATE units
SET title = 'Presentasi & Grafik Data: Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als)',
    description = 'Kosakata memaparkan slide, menjelaskan tren naik-turun, dan membuka sesi tanya jawab. Fokus pola tata bahasa: Menunjukkan satu peristiwa masa lalu terjadi lebih dahulu sebelum peristiwa masa lalu lainnya.'
WHERE id = 'd4000001-0000-4000-8000-000000000028';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Keuangan, Bank & Sperrkonto', short_title = 'Kosakata U1 B1' WHERE id = 'd4100001-0000-4000-8000-000000000084';
UPDATE lessons SET title = 'Tes Akhir Unit 1 (B1): Klausa Relatif (Relativsätze)', short_title = 'Pola U1 B1' WHERE id = 'd4100001-0000-4000-8000-000000000085';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Keuangan, Bank & Sperrkonto', short_title = 'Praktik U1 B1' WHERE id = 'd4100001-0000-4000-8000-000000000086';
UPDATE lessons SET title = 'Tes Akhir Unit 1 (B1): Klausa Relatif (Relativsätze', short_title = 'Tes Akhir Unit 1' WHERE id = 'd4100001-0000-4000-8000-000000000087';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kehidupan Sosial, Budaya & Opini', short_title = 'Kosakata U2 B1' WHERE id = 'd4100001-0000-4000-8000-000000000088';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Infinitiv mit zu & um ... zu / ohne ... zu / statt ... zu', short_title = 'Pola U2 B1' WHERE id = 'd4100001-0000-4000-8000-000000000089';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Kehidupan Sosial, Budaya & Opini', short_title = 'Praktik U2 B1' WHERE id = 'd4100001-0000-4000-8000-000000000090';
UPDATE lessons SET title = 'Tes Akhir Unit 2 (B1): Infinitiv mit zu & um ... zu / ohne ... zu / statt ... zu', short_title = 'Tes Akhir Unit 2' WHERE id = 'd4100001-0000-4000-8000-000000000091';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Rapat Kerja, Homeoffice & Tim', short_title = 'Kosakata U3 B1' WHERE id = 'd4100001-0000-4000-8000-000000000092';
UPDATE lessons SET title = 'Tes Akhir Unit 3 (B1): Kalimat Pasif (Vorgangspassiv)', short_title = 'Pola U3 B1' WHERE id = 'd4100001-0000-4000-8000-000000000093';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Rapat Kerja, Homeoffice & Tim', short_title = 'Praktik U3 B1' WHERE id = 'd4100001-0000-4000-8000-000000000094';
UPDATE lessons SET title = 'Tes Akhir Unit 3 (B1): Kalimat Pasif (Vorgangspassiv', short_title = 'Tes Akhir Unit 3' WHERE id = 'd4100001-0000-4000-8000-000000000095';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Wawancara Kerja & Karier Jerman', short_title = 'Kosakata U4 B1' WHERE id = 'd4100001-0000-4000-8000-000000000096';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konjungsi Kontras & Konsesi: obwohl vs. trotzdem', short_title = 'Pola U4 B1' WHERE id = 'd4100001-0000-4000-8000-000000000097';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Wawancara Kerja & Karier Jerman', short_title = 'Praktik U4 B1' WHERE id = 'd4100001-0000-4000-8000-000000000098';
UPDATE lessons SET title = 'Tes Akhir Unit 4 (B1): Konjungsi Kontras & Konsesi', short_title = 'Tes Akhir Unit 4' WHERE id = 'd4100001-0000-4000-8000-000000000099';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Presentasi & Grafik Data', short_title = 'Kosakata U5 B1' WHERE id = 'd4100001-0000-4000-8000-000000000100';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als)', short_title = 'Pola U5 B1' WHERE id = 'd4100001-0000-4000-8000-000000000101';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B1: Presentasi & Grafik Data', short_title = 'Praktik U5 B1' WHERE id = 'd4100001-0000-4000-8000-000000000102';
UPDATE lessons SET title = 'Tes Akhir Unit 5 (B1): Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als)', short_title = 'Tes Akhir Unit 5' WHERE id = 'd4100001-0000-4000-8000-000000000103';

UPDATE exercises
SET content = '{"options": ["was", "das", "die", "welche"], "translation": "Biaya transfer kecil (atau kekurangan lain) adalah satu-satunya hal yang mengganggu saya di bank ini.", "sentence_template": "Eine niedrige Überweisungsgebühr ist das Einzige, [blank] mich an dieser Bank stört."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000713';

UPDATE exercises
SET prompt = 'Susun kalimat ber-Relativsatz memakai ''worauf'' vs preposisi+relatif: "Hal itu yang saya harapkan."'
WHERE id = 'd4200001-0000-4000-8000-000000000716';

UPDATE exercises
SET prompt = 'Dengarkan percakapan tentang kerja sukarela di panti jompo atau taman kota. Mengapa Maya ikut?',
    explanation = '''mithelfen'' memakai ''zu'' menjadi ''mitzuhlefen''? Di sini ''helfe ... mit'' di klausa utama, sedangkan ''statt ... zu schauen'' di klausa pertama!'
WHERE id = 'd4200001-0000-4000-8000-000000000746';

UPDATE exercises
SET prompt = 'Pilih kata kerja yang TIDAK memakai ''zu'' sebelum Infinitiv:',
    content = '{"options": ["und lese", "zu lesen", "lese zu", "gelesen"], "translation": "Hari ini saya lebih suka tinggal di rumah dan membaca, alih-alih pergi ke bioskop.", "sentence_template": "Ich bleibe heute lieber zu Hause [blank], statt ins Kino zu gehen."}'::jsonb,
    correct_answer = '{"selected": "und lese"}'::jsonb,
    explanation = 'Setelah ''bleiben'', bentuk langsungnya bisa ''bleiben + Infinitiv'' atau klausa paralel ''und lese''; ''zu lesen'' salah di sini.'
WHERE id = 'd4200001-0000-4000-8000-000000000749';

UPDATE exercises
SET prompt = 'Susun kalimat apresiasi kerja sama kantor: "Terima kasih atas kerja sama yang sangat baik!"'
WHERE id = 'd4200001-0000-4000-8000-000000000758';

UPDATE exercises
SET content = '{"options": ["worden", "geworden", "werden", "wurde"], "translation": "Kontrak sudah diperiksa dan ditandatangani kedua pihak sore ini — kini dokumen itu telah ditandatangani.", "sentence_template": "Der Vertrag wurde geprüft und am Nachmittag von beiden Seiten unterschrieben — er ist jetzt unterzeichnet [blank]."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000772';

UPDATE exercises
SET prompt = 'Susun kalimat pasif tanpa subjek eksplisit (subjek semu ''Es''): "Sekarang rapat dimulai / bekerja dengan keras."'
WHERE id = 'd4200001-0000-4000-8000-000000000773';

UPDATE exercises
SET prompt = 'Susun kalimat pasif dengan kata kerja modal Präteritum: "Masalahnya dapat diselesaikan kemarin."'
WHERE id = 'd4200001-0000-4000-8000-000000000780';

UPDATE exercises
SET prompt = 'Susun kalimat kontras dengan ''obwohl'' di akhir: "Saya menikmati pekerjaan ini walaupun gajinya belum tinggi."'
WHERE id = 'd4200001-0000-4000-8000-000000000797';

UPDATE exercises
SET prompt = 'Susun kalimat berurutan memakai ''trotzdem'': "Jadwalnya padat, meski begitu kami tetap tenang."'
WHERE id = 'd4200001-0000-4000-8000-000000000798';

UPDATE exercises
SET prompt = 'Pilih bentuk kata sifat yang benar sesudah ''mit'' + ''seiner'' untuk mendeskripsikan keahlian:'
WHERE id = 'd4200001-0000-4000-8000-000000000813';

UPDATE exercises
SET prompt = 'Lengkapi kalimat Plusquamperfekt apabila menggunakan ''nachdem'' + waktu kini (boleh juga Perfekt jika induk Präsens!):'
WHERE id = 'd4200001-0000-4000-8000-000000000836';

UPDATE exercises
SET prompt = 'Susun kalimat waktu lampau sekali pakai ''als'': "Ketika aku berumur sepuluh tahun, kami pindah ke Berlin."'
WHERE id = 'd4200001-0000-4000-8000-000000000844';

COMMIT;
