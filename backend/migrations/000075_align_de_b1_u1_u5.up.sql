-- Migration 000075: Deep alignment & bug fixes for German B1 Stage 1 (Units 1-5)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for Units 1-5
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 20 lessons
--   3. Fix 13 exercise prompt/content/answer/explanation bugs across Units 1-5
BEGIN;

-- 1. Goal-based Unit headers (Units 1-5)
UPDATE units
SET title = 'Keuangan, Bank & Sperrkonto',
    description = 'Kosakata rekening bank di Jerman, transfer SEPA, Sperrkonto mahasiswa, dan anggaran bulanan. Pelajari cara merinci informasi benda atau orang dalam satu kalimat padu yang terstruktur.'
WHERE id = 'd4000001-0000-4000-8000-000000000024';

UPDATE units
SET title = 'Kehidupan Sosial, Budaya & Opini',
    description = 'Kosakata menyampaikan opini, membahas keseimbangan hidup (Feierabend), dan isu sosial harian. Pelajari cara menyatakan tujuan, syarat, dan perbandingan pilihan dengan frasa kerja berangkai.'
WHERE id = 'd4000001-0000-4000-8000-000000000025';

UPDATE units
SET title = 'Rapat Kerja, Homeoffice & Tim',
    description = 'Kosakata kolaborasi proyek, kerja jarak jauh (Homeoffice), dan koordinasi tim di kantor Jerman. Pelajari cara menyoroti proses maupun hasil tindakan secara objektif dalam laporan dan rapat.'
WHERE id = 'd4000001-0000-4000-8000-000000000026';

UPDATE units
SET title = 'Wawancara Kerja & Karier Jerman',
    description = 'Kosakata menjawab HRD Jerman, membahas kualifikasi, dan merencanakan pengembangan karier. Pelajari cara menghubungkan dua fakta yang kontras dengan struktur kalimat yang akurat.'
WHERE id = 'd4000001-0000-4000-8000-000000000027';

UPDATE units
SET title = 'Presentasi, Grafik & Tren Data',
    description = 'Kosakata memaparkan slide, menjelaskan tren naik-turun, dan membuka sesi tanya jawab. Pelajari cara menata kronologi peristiwa masa lampau yang berurutan secara presisi.'
WHERE id = 'd4000001-0000-4000-8000-000000000028';

-- 2. Goal-based Lesson titles & matching short_title (Units 1-5, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Kelola Rekening, Sperrkonto & Transfer', short_title = 'Kelola Rekening, Sperrkonto & Transfer' WHERE id = 'd4100001-0000-4000-8000-000000000084';
UPDATE lessons SET title = 'Jelaskan Benda & Orang Secara Rinci', short_title = 'Jelaskan Benda & Orang Secara Rinci' WHERE id = 'd4100001-0000-4000-8000-000000000085';
UPDATE lessons SET title = 'Buka Rekening & Urus Masalah Bank', short_title = 'Buka Rekening & Urus Masalah Bank' WHERE id = 'd4100001-0000-4000-8000-000000000086';
UPDATE lessons SET title = 'Siap Kelola Keuangan & Layanan Bank', short_title = 'Siap Kelola Keuangan & Layanan Bank' WHERE id = 'd4100001-0000-4000-8000-000000000087';

UPDATE lessons SET title = 'Bahas Budaya Kerja, Sosial & Lingkungan', short_title = 'Bahas Budaya Kerja, Sosial & Lingkungan' WHERE id = 'd4100001-0000-4000-8000-000000000088';
UPDATE lessons SET title = 'Nyatakan Tujuan, Pilihan & Rencana', short_title = 'Nyatakan Tujuan, Pilihan & Rencana' WHERE id = 'd4100001-0000-4000-8000-000000000089';
UPDATE lessons SET title = 'Sampaikan Opini & Berdiskusi Santun', short_title = 'Sampaikan Opini & Berdiskusi Santun' WHERE id = 'd4100001-0000-4000-8000-000000000090';
UPDATE lessons SET title = 'Siap Beropini Soal Budaya & Sosial', short_title = 'Siap Beropini Soal Budaya & Sosial' WHERE id = 'd4100001-0000-4000-8000-000000000091';

UPDATE lessons SET title = 'Atur Agenda Rapat, Notulen & Tim', short_title = 'Atur Agenda Rapat, Notulen & Tim' WHERE id = 'd4100001-0000-4000-8000-000000000092';
UPDATE lessons SET title = 'Soroti Proses & Hasil Kerja Objektif', short_title = 'Soroti Proses & Hasil Kerja Objektif' WHERE id = 'd4100001-0000-4000-8000-000000000093';
UPDATE lessons SET title = 'Koordinasi Rapat & Kerja Homeoffice', short_title = 'Koordinasi Rapat & Kerja Homeoffice' WHERE id = 'd4100001-0000-4000-8000-000000000094';
UPDATE lessons SET title = 'Siap Pimpin & Laporkan Proyek Tim', short_title = 'Siap Pimpin & Laporkan Proyek Tim' WHERE id = 'd4100001-0000-4000-8000-000000000095';

UPDATE lessons SET title = 'Siapkan Kualifikasi, Kontrak & Karier', short_title = 'Siapkan Kualifikasi, Kontrak & Karier' WHERE id = 'd4100001-0000-4000-8000-000000000096';
UPDATE lessons SET title = 'Sampaikan Alasan & Fakta yang Kontras', short_title = 'Sampaikan Alasan & Fakta yang Kontras' WHERE id = 'd4100001-0000-4000-8000-000000000097';
UPDATE lessons SET title = 'Jawab Wawancara Kerja HRD Jerman', short_title = 'Jawab Wawancara Kerja HRD Jerman' WHERE id = 'd4100001-0000-4000-8000-000000000098';
UPDATE lessons SET title = 'Siap Hadapi Wawancara & Kontrak Kerja', short_title = 'Siap Hadapi Wawancara & Kontrak Kerja' WHERE id = 'd4100001-0000-4000-8000-000000000099';

UPDATE lessons SET title = 'Baca Grafik, Rata-Rata & Tren Data', short_title = 'Baca Grafik, Rata-Rata & Tren Data' WHERE id = 'd4100001-0000-4000-8000-000000000100';
UPDATE lessons SET title = 'Urutkan Kejadian Lampau Secara Tepat', short_title = 'Urutkan Kejadian Lampau Secara Tepat' WHERE id = 'd4100001-0000-4000-8000-000000000101';
UPDATE lessons SET title = 'Paparkan Grafik & Jawab Tanya Audiens', short_title = 'Paparkan Grafik & Jawab Tanya Audiens' WHERE id = 'd4100001-0000-4000-8000-000000000102';
UPDATE lessons SET title = 'Siap Presentasi & Analisis Tren Data', short_title = 'Siap Presentasi & Analisis Tren Data' WHERE id = 'd4100001-0000-4000-8000-000000000103';

-- 3. Exercise bug fixes (Units 1-5)
-- U1 L4 #2: fix illogical 'niedrige Überweisungsgebühr ... stört' & remove draft parenthetical note
UPDATE exercises
SET content = '{"options": ["was", "das", "die", "welche"], "translation": "Biaya transfer yang tinggi adalah satu-satunya hal yang mengganggu saya di bank ini.", "sentence_template": "Eine hohe Überweisungsgebühr ist das Einzige, [blank] mich an dieser Bank stört."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000713';

-- U1 L4 #5: remove grammar-note slash in prompt & align quote with target_translation
UPDATE exercises
SET prompt = 'Susun kalimat rujukan hal umum memakai ''worauf'': "Itulah persis hal yang selama ini saya harapkan."'
WHERE id = 'd4200001-0000-4000-8000-000000000716';

-- U2 L4 #3: fix audio mismatch (Tierheim != panti jompo/taman kota) & typo/draft '?' in explanation
UPDATE exercises
SET prompt = 'Dengarkan pilihan kegiatan akhir pekan sukarelawan berikut. Apa yang lebih dipilih oleh pembicara?',
    explanation = '''statt ... zu schauen'' menutup klausa pertama dengan infinitif + zu, sedangkan klausa utama memakai ''helfe ... mit'' secara terpisah.'
WHERE id = 'd4200001-0000-4000-8000-000000000746';

-- U2 L4 #6: fix 'bleiben' bare infinitive exercise so answer 'sitzen' matches prompt instead of coordinated clause 'und lese'
UPDATE exercises
SET prompt = 'Pilih kata kerja dasar yang TIDAK memakai ''zu'' setelah ''bleiben'':',
    content = '{"options": ["sitzen", "zu sitzen", "gesessen", "sitzt"], "translation": "Hari ini saya lebih suka duduk diam di rumah, alih-alih pergi ke bioskop.", "sentence_template": "Ich bleibe heute lieber zu Hause [blank], statt ins Kino zu gehen."}'::jsonb,
    correct_answer = '{"selected": "sitzen"}'::jsonb,
    explanation = 'Kata kerja ''bleiben'' (tetap) langsung diikuti bentuk dasar tanpa ''zu'' (''sitzen bleiben''), berbeda dari klausa ''statt ... zu gehen''.'
WHERE id = 'd4200001-0000-4000-8000-000000000749';

-- U3 L1 #7: align missing 'banyak' between prompt and target_translation
UPDATE exercises
SET prompt = 'Susun kalimat apresiasi kerja sama kantor: "Terima kasih banyak atas kerja sama yang sangat baik!"'
WHERE id = 'd4200001-0000-4000-8000-000000000758';

-- U3 L3 #5: fix awkward repeated 'ditandatangani ... telah ditandatangani'
UPDATE exercises
SET content = '{"options": ["worden", "geworden", "werden", "wurde"], "translation": "Kontrak sudah diperiksa dan disepakati kedua pihak sore ini — kini dokumen tersebut resmi telah ditandatangani.", "sentence_template": "Der Vertrag wurde geprüft und am Nachmittag von beiden Seiten unterschrieben — er ist jetzt unterzeichnet [blank]."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000000772';

-- U3 L3 #6: fix completely mismatched prompt vs sentence 'Es wird in diesem Team immer sehr effizient gearbeitet.'
UPDATE exercises
SET prompt = 'Susun kalimat pasif tanpa subjek eksplisit (subjek semu ''Es''): "Di tim ini pekerjaan selalu dilakukan dengan sangat efisien."'
WHERE id = 'd4200001-0000-4000-8000-000000000773';

-- U3 L4 #5: remove phantom 'kemarin' not present in 'Das Problem konnte glücklicherweise schnell gelöst werden.'
UPDATE exercises
SET prompt = 'Susun kalimat pasif lampau dengan kata kerja modal: "Masalahnya untungnya dapat diselesaikan dengan cepat."'
WHERE id = 'd4200001-0000-4000-8000-000000000780';

-- U4 L2 #6: align prompt quote with target_translation
UPDATE exercises
SET prompt = 'Susun kalimat kontras dengan ''obwohl'' di akhir: "Pekerjaan itu menyenangkan bagi saya, meskipun gajinya masih rendah."'
WHERE id = 'd4200001-0000-4000-8000-000000000797';

-- U4 L2 #7: align prompt quote with target_translation
UPDATE exercises
SET prompt = 'Susun kalimat berurutan memakai ''trotzdem'': "Jadwal kita sangat mepet; meski demikian kita tetap tenang."'
WHERE id = 'd4200001-0000-4000-8000-000000000798';

-- U4 L4 #6: fix prompt asking for adjective when adjective 'großen' is already given and blank expects feminine noun 'Berufserfahrung'
UPDATE exercises
SET prompt = 'Pilih kata benda feminin yang tepat sesudah ''mit seiner großen'' untuk menjelaskan keahlian:'
WHERE id = 'd4200001-0000-4000-8000-000000000813';

-- U5 L3 #5: fix prompt mislabeling Perfekt Passiv ('ist gedruckt worden') as Plusquamperfekt & remove draft note
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu yang selaras sesudah ''nachdem'' ketika klausa induk berbentuk waktu kini:'
WHERE id = 'd4200001-0000-4000-8000-000000000836';

-- U5 L4 #5: unify pronoun 'aku' -> 'saya' to match target_translation
UPDATE exercises
SET prompt = 'Susun kalimat waktu lampau sekali pakai ''als'': "Ketika saya berumur sepuluh tahun, kami pindah ke Berlin."'
WHERE id = 'd4200001-0000-4000-8000-000000000844';

COMMIT;
