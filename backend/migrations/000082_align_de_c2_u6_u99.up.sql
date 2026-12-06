-- Migration 000082: Deep alignment & bug fixes for German C2 Stage 2 (Units 6-10 + Unit 99)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence descriptions for C2 Units 6-10 + Unit 99
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 21 lessons (0103..0123)
--   3. Unique contextual listening prompts across all 27 listening_choice exercises (eliminating U6 L3, U8 L3, U9 L3 duplicate_exercise_in_lesson)
--   4. Clean fill_blank prompts, pure-German sentence_template (fixing U7 L1 #8 wrong auxiliary 'sind'->'haben' on 'Folge leisten' + stripping Unit 10 & Unit 99 inline tags), and full Indonesian translations across all 100 fill_blank items
--   5. Deduplicated tokens in 4 sentence_builder items (0916, 0974, 0980, 0989) & fixed stub target_translation + IPA on Unit 99 sentence_builders (1005, 1006)
BEGIN;

-- 1. Goal-based Unit headers (C2 Units 6-10 + Unit 99)
UPDATE units
SET title = 'Verba Prefiks Ganda & Partikel Nuansa',
    description = 'Verba berprefiks halus (durch-, über-, um-, unter-) dengan perbedaan makna konkret dan kiasan. Pelajari pengendalian nada argumentasi dan presisi pragmatik melalui partikel nuansa tingkat C2.'
WHERE id = 'd5000001-0000-4000-8000-000000000028';
UPDATE units
SET title = 'Kolokasi Editorial & Verba Bermakna Ganda',
    description = 'Pasangan kata berwibawa untuk pidato utama, publikasi akademik, dan tulisan editorial C2. Pelajari pasangan verba kembar yang berubah makna berdasarkan tekanan suku kata dan pemisahan prefiks.'
WHERE id = 'd5000001-0000-4000-8000-000000000029';
UPDATE units
SET title = 'Retorika Akademik, Epistemologi & Logika',
    description = 'Kosakata puncak Goethe C2 (GDS) untuk membedah struktur argumen, kritik literatur, dan teori. Pelajari cara merumuskan pertanyaan riset, membatasi generalisasi klaim, dan membangun eskalasi argumen.'
WHERE id = 'd5000001-0000-4000-8000-000000000030';
UPDATE units
SET title = 'Adjektiva & Verba Presisi Tingkat Lanjut',
    description = 'Kata sifat dan kata kerja bernilai tinggi untuk soal nuansa makna tersulit pada Goethe C2. Pelajari kata sifat dan frasa predikatif yang menuntut pasangan kasus khusus secara presisi.'
WHERE id = 'd5000001-0000-4000-8000-000000000031';
UPDATE units
SET title = 'Sains Mutakhir, AI, Bioetika & Retorika',
    description = 'Kosakata riset interdisipliner tentang kecerdasan buatan, neurosains, bioetika, dan komputasi C2. Pelajari penyelarasan ragam bahasa terpelajar, paralelisme retoris, dan kohesi teks utuh.'
WHERE id = 'd5000001-0000-4000-8000-000000000032';
UPDATE units
SET title = 'Ujian Simulasi Kesiapan Goethe C2',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat C2.'
WHERE id = 'd5000001-0000-4000-8000-000000000033';

-- 2. Goal-based Lesson titles & matching short_title (C2 Units 6-10 + Unit 99)
UPDATE lessons SET title = 'Verba Prefiks Ganda & Makna Kiasan', short_title = 'Verba Prefiks Ganda & Makna Kiasan' WHERE id = 'd5100001-0000-4000-8000-000000000103';
UPDATE lessons SET title = 'Kendalikan Nada lewat Partikel Nuansa', short_title = 'Kendalikan Nada lewat Partikel Nuansa' WHERE id = 'd5100001-0000-4000-8000-000000000104';
UPDATE lessons SET title = 'Tangkap Partikel Nuansa dalam Debat C2', short_title = 'Tangkap Partikel Nuansa dalam Debat C2' WHERE id = 'd5100001-0000-4000-8000-000000000105';
UPDATE lessons SET title = 'Siap Pakai Prefiks Ganda & Partikel', short_title = 'Siap Pakai Prefiks Ganda & Partikel' WHERE id = 'd5100001-0000-4000-8000-000000000106';
UPDATE lessons SET title = 'Kolokasi Presisi Tajuk Rencana & Pidato', short_title = 'Kolokasi Presisi Tajuk Rencana & Pidato' WHERE id = 'd5100001-0000-4000-8000-000000000107';
UPDATE lessons SET title = 'Bedakan Verba Prefiks Terpisah & Melekat', short_title = 'Bedakan Verba Prefiks Terpisah & Melekat' WHERE id = 'd5100001-0000-4000-8000-000000000108';
UPDATE lessons SET title = 'Ulas Editorial & Makna Verba Kembar', short_title = 'Ulas Editorial & Makna Verba Kembar' WHERE id = 'd5100001-0000-4000-8000-000000000109';
UPDATE lessons SET title = 'Siap Pakai Kolokasi & Verba Kembar C2', short_title = 'Siap Pakai Kolokasi & Verba Kembar C2' WHERE id = 'd5100001-0000-4000-8000-000000000110';
UPDATE lessons SET title = 'Epistemologi, Premis & Ketajaman Logika', short_title = 'Epistemologi, Premis & Ketajaman Logika' WHERE id = 'd5100001-0000-4000-8000-000000000111';
UPDATE lessons SET title = 'Batasi Klaim Riset & Eskalasi Argumen', short_title = 'Batasi Klaim Riset & Eskalasi Argumen' WHERE id = 'd5100001-0000-4000-8000-000000000112';
UPDATE lessons SET title = 'Bedah Kelemahan Logika & Premis Riset', short_title = 'Bedah Kelemahan Logika & Premis Riset' WHERE id = 'd5100001-0000-4000-8000-000000000113';
UPDATE lessons SET title = 'Siap Analisis Epistemologi & Riset C2', short_title = 'Siap Analisis Epistemologi & Riset C2' WHERE id = 'd5100001-0000-4000-8000-000000000114';
UPDATE lessons SET title = 'Adjektiva & Verba Evaluasi Tingkat C2', short_title = 'Adjektiva & Verba Evaluasi Tingkat C2' WHERE id = 'd5100001-0000-4000-8000-000000000115';
UPDATE lessons SET title = 'Pasangkan Kasus Tepat setelah Kata Sifat', short_title = 'Pasangkan Kasus Tepat setelah Kata Sifat' WHERE id = 'd5100001-0000-4000-8000-000000000116';
UPDATE lessons SET title = 'Uji Nuansa Adjektiva dalam Wacana C2', short_title = 'Uji Nuansa Adjektiva dalam Wacana C2' WHERE id = 'd5100001-0000-4000-8000-000000000117';
UPDATE lessons SET title = 'Siap Pakai Adjektiva Presisi Tinggi C2', short_title = 'Siap Pakai Adjektiva Presisi Tinggi C2' WHERE id = 'd5100001-0000-4000-8000-000000000118';
UPDATE lessons SET title = 'Sains Mutakhir, AI, Kuantum & Bioetika', short_title = 'Sains Mutakhir, AI, Kuantum & Bioetika' WHERE id = 'd5100001-0000-4000-8000-000000000119';
UPDATE lessons SET title = 'Selaraskan Ragam Bahasa Terpelajar & Kohesi', short_title = 'Selaraskan Ragam Bahasa Terpelajar & Kohesi' WHERE id = 'd5100001-0000-4000-8000-000000000120';
UPDATE lessons SET title = 'Debat Etika AI & Retorika Pidato C2', short_title = 'Debat Etika AI & Retorika Pidato C2' WHERE id = 'd5100001-0000-4000-8000-000000000121';
UPDATE lessons SET title = 'Siap Kuasai Ragam Pidato & Kohesi C2', short_title = 'Siap Kuasai Ragam Pidato & Kohesi C2' WHERE id = 'd5100001-0000-4000-8000-000000000122';
UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman C2', short_title = 'Simulasi Ujian Kesiapan Bahasa Jerman C2' WHERE id = 'd5100001-0000-4000-8000-000000000123';

-- 3. Unique contextual listening prompts (C2 U6-U10 + U99)
UPDATE exercises SET prompt = 'Dengarkan ulasan dampak reformasi pendidikan terhadap siklus ketimpangan sosial berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000837';
UPDATE exercises SET prompt = 'Dengarkan evaluasi berimbang terhadap reformasi yang memotong waktu proses administrasi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000845';
UPDATE exercises SET prompt = 'Dengarkan teguran diplomatis seorang penelaah tentang celah dalam pasal kontrak berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000849';
UPDATE exercises SET prompt = 'Dengarkan penghargaan terhadap sikap tenang dalam menghadapi kemunduran tak terduga berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000854';
UPDATE exercises SET prompt = 'Dengarkan alasan perlunya pembaruan prosedur lama yang sudah ketinggalan standar teknologi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000860';
UPDATE exercises SET prompt = 'Dengarkan laporan kepatuhan seluruh karyawan terhadap arahan petugas keselamatan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000869';
UPDATE exercises SET prompt = 'Dengarkan keterangan alur pidato saat pembicara beralih ke tema utama berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000877';
UPDATE exercises SET prompt = 'Dengarkan pernyataan tegas pemimpin redaksi dalam tajuk rencana tentang tindakan setengah hati berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000881';
UPDATE exercises SET prompt = 'Dengarkan laporan mengenai kepatuhan perbankan setelah peringatan keras otoritas pengawas berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000886';
UPDATE exercises SET prompt = 'Dengarkan analisis dampak pengabaian infrastruktur bertahun-tahun terhadap daya saing daerah berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000892';
UPDATE exercises SET prompt = 'Dengarkan prinsip metodologi ilmiah tentang kapan sebuah hipotesis memperoleh kelogisan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000901';
UPDATE exercises SET prompt = 'Dengarkan refleksi epistemologis mengenai batas kemampuan manusia mengendalikan dampak jangka panjang berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000909';
UPDATE exercises SET prompt = 'Dengarkan kritik ilmiah mengenai kelemahan mendasar sebuah studi terhadap premisnya berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000913';
UPDATE exercises SET prompt = 'Dengarkan definisi kritik ilmiah yang produktif sekaligus konstruktif berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000918';
UPDATE exercises SET prompt = 'Dengarkan pembelaan terhadap tesis yang sekilas paradoks namun sangat logis saat ditelaah berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000924';
UPDATE exercises SET prompt = 'Dengarkan sikap berimbang pembicara yang mengakui logika lawan meski tidak sependapat berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000933';
UPDATE exercises SET prompt = 'Dengarkan laporan mengenai kendala jumlah staf yang menghambat pemeriksaan permohonan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000941';
UPDATE exercises SET prompt = 'Dengarkan pernyataan mengenai pentingnya kesadaran akan keterbatasan diri di kalangan rekan kerja berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000945';
UPDATE exercises SET prompt = 'Dengarkan penilaian atas argumen klasik yang tetap relevan di hadapan data baru berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000950';
UPDATE exercises SET prompt = 'Dengarkan catatan mengenai syarat kritis untuk terlibat dalam wacana yang adil berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000956';
UPDATE exercises SET prompt = 'Dengarkan pandangan mengenai pengaruh kecerdasan buatan terhadap kreativitas dan tanggung jawab berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000965';
UPDATE exercises SET prompt = 'Dengarkan refleksi mengenai kebutuhan pembatasan etis seiring makin kuatnya teknologi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000973';
UPDATE exercises SET prompt = 'Dengarkan prinsip pokok bioetika dalam menilai batasan rekayasa genetika berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000977';
UPDATE exercises SET prompt = 'Dengarkan syarat menyeluruh untuk merancang kecerdasan buatan secara bertanggung jawab berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000982';
UPDATE exercises SET prompt = 'Dengarkan perbandingan antara pengenalan pola oleh jaringan saraf tiruan dan pertimbangan moral manusia berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000988';
UPDATE exercises SET prompt = 'Simulasi Hören Goethe C2 (1/2): Dengarkan pemaparan penulis kolom mengenai syarat bertumbuhnya kohesi sosial berikut, lalu pilih pernyataan yang paling tepat:' WHERE id = 'd5200001-0000-4000-8000-000000001003';
UPDATE exercises SET prompt = 'Simulasi Hören Goethe C2 (2/2): Dengarkan ulasan berimbang tentang keunggulan teknis metode baru sekaligus isu perlindungan datanya berikut, lalu pilih pernyataan yang paling tepat:' WHERE id = 'd5200001-0000-4000-8000-000000001004';

-- 4. Fill-blank clean prompts, pure-German sentence_template & full Indonesian translations (all 100 in U6-U99)
UPDATE exercises
SET prompt = 'Pilih infinitif tak terpisah (tanpa ''zu'' di tengah) sesudah ''zu'' yang bermakna ''menghindari / mengakali aturan'':',
    content = '{"options": ["übergehen", "umzugehen", "umgehen", "unterstellen"], "translation": "Korporasi tersebut berupaya menghindari peraturan lingkungan yang ketat melalui celah-celah hukum.", "sentence_template": "Der Konzern versuchte, die strengen Umweltauflagen durch juristische Schlupflöcher zu [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000833';
UPDATE exercises
SET prompt = 'Pilih infinitif berprefiks terpisah (memakai sisipan ''-zu-'') untuk makna ''menangani / menghadapi kritik'':',
    content = '{"options": ["zu durchbrechen", "umzugehen", "zu umgehen", "zu übergehen"], "translation": "Bagaimana seorang pemimpin belajar menangani kritik yang berdasar secara konstruktif?", "sentence_template": "Wie lernt eine Führungskraft, konstruktiv mit berechtigter Kritik [blank]?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000834';
UPDATE exercises
SET prompt = 'Pilih verba tak terpisah yang berarti ''menuduhkan atau menyangkakan niat buruk'':',
    content = '{"options": ["übergehen", "durchbrechen", "umgehen", "unterstellen"], "translation": "Saya sama sekali tidak bermaksud menuduhkan niat buruk kepada Anda, namun rumusan kalimatnya terkesan multitafsir.", "sentence_template": "Ich möchte Ihnen keineswegs böse Absichten [blank], doch die Formulierung wirkt missverständlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000835';
UPDATE exercises
SET prompt = 'Pilih Partizip II tak terpisah (tanpa ''-ge-'') dari ''übergehen'' yang bermakna ''mengabaikan / melewatkan'':',
    content = '{"options": ["übergegangen", "untergestellt", "umgegangen", "übergangen"], "translation": "Dalam kata penutupnya, moderator begitu saja mengabaikan keberatan utama saya.", "sentence_template": "In seinem Schlusswort hat der Moderator meinen zentralen Einwand schlicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000836';
UPDATE exercises
SET prompt = 'Pilih verba C2 yang tepat sesudah objek ''unlautere Motive'' (''menuduhkan motif tidak jujur''):',
    content = '{"options": ["unterstellen", "übergehen", "durchbrechen", "umgehen"], "translation": "Seseorang sebaiknya tidak tergesa-gesa menuduhkan motif yang tidak jujur kepada mitra perundingan.", "sentence_template": "Man sollte dem Verhandlungspartner nicht vorschnell unlautere Motive [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000840';
UPDATE exercises
SET prompt = 'Pilih partikel nuansa yang memberi pengakuan positif terbatas (''setidaknya / bagaimanapun patut dihargai''):',
    content = '{"options": ["ohnehin", "überhaupt", "schließlich", "immerhin"], "translation": "Rancangan itu memang belum sempurna, namun setidaknya ia menawarkan landasan yang layak dipertahankan.", "sentence_template": "Der Entwurf ist noch nicht perfekt, aber er bietet [blank] eine tragfähige Grundlage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000841';
UPDATE exercises
SET prompt = 'Pilih partikel bernada formal (padanan tulis dari ''sowieso'') yang berarti ''toh memang sudah akan dilakukan'':',
    content = '{"options": ["wohl", "etwa", "immerhin", "ohnehin"], "translation": "Kita toh memang harus mengganti server tersebut tahun depan — jadi pembaruan ini nyaris tidak menghemat biaya.", "sentence_template": "Wir müssen die Server [blank] nächstes Jahr austauschen — das Update spart also kaum Kosten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000842';
UPDATE exercises
SET prompt = 'Pilih partikel pengingat argumen dasar (''lagipula / bagaimanapun juga menyangkut ...''):',
    content = '{"options": ["bloß", "etwa", "schließlich", "immerhin"], "translation": "Kita tidak boleh mengabaikan risiko ini; bagaimanapun juga hal ini menyangkut keselamatan pelanggan kita.", "sentence_template": "Wir können dieses Risiko nicht ignorieren; es geht hier [blank] um die Sicherheit unserer Kunden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000843';
UPDATE exercises
SET prompt = 'Pilih partikel dalam pertanyaan ya/tidak yang bernada retoris penuh keterkejutan (''masa iya ...?''):',
    content = '{"options": ["immerhin", "schließlich", "etwa", "ohnehin"], "translation": "Masa iya Anda hendak mengklaim bahwa studi ini disusun tanpa landasan hukum?", "sentence_template": "Wollen Sie [blank] behaupten, diese Studie sei ohne Rechtsgrundlage entstanden?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000844';
UPDATE exercises
SET prompt = 'Pilih partikel bernuansa formal (padanan tulis ''halt'') yang menyatakan kenyataan yang memang harus diterima apa adanya:',
    content = '{"options": ["denn", "eben", "etwa", "immerhin"], "translation": "Sejumlah konflik kepentingan memang pada dasarnya tidak dapat diselesaikan sepenuhnya.", "sentence_template": "Manche Zielkonflikte lassen sich [blank] nicht vollständig auflösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000848';
UPDATE exercises
SET prompt = 'Pilih partikel penyangkal asumsi dalam pertanyaan retoris debat (''Glauben Sie ... im Ernst''):',
    content = '{"options": ["immerhin", "schließlich", "ohnehin", "etwa"], "translation": "\"Apakah Anda sungguh-sungguh mengira bahwa perubahan struktural dapat dibendung hanya melalui larangan?\"", "sentence_template": "Glauben Sie [blank] im Ernst, dass sich der Strukturwandel durch Verbote aufhalten lässt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000850';
UPDATE exercises
SET prompt = 'Pilih partikel yang menonjolkan capaian parsial yang tetap positif di tengah jalan buntu (''setidaknya''):',
    content = '{"options": ["etwa", "ohnehin", "immerhin", "schließlich"], "translation": "\"Perundingan itu memang belum menghasilkan terobosan, tetapi setidaknya kedua pihak menyepakati jadwal pertemuan baru.\"", "sentence_template": "Die Gespräche brachten zwar keinen Durchbruch, [blank] vereinbarten beide Seiten einen neuen Termin."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000851';
UPDATE exercises
SET prompt = 'Pilih partikel penguat pembenaran di posisi awal klausa kedua sebelum verba ''sinken'' (''lagipula''):',
    content = '{"options": ["bloß", "immerhin", "etwa", "schließlich"], "translation": "\"Investasi ini menguntungkan dalam jangka panjang; lagipula biaya perawatannya turun hingga setengahnya.\"", "sentence_template": "Die Investition rechnet sich langfristig; [blank] sinken die Wartungskosten um die Hälfte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000855';
UPDATE exercises
SET prompt = 'Pilih partikel nuansa yang menekankan hasil positif minimal di balik kegagalan perundingan:',
    content = '{"options": ["ohnehin", "denn", "etwa", "immerhin"], "translation": "Perundingan itu gagal — namun setidaknya eskalasi lebih lanjut berhasil dicegah.", "sentence_template": "Die Verhandlungen sind gescheitert — [blank] wurde aber eine weitere Eskalation verhindert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000857';
UPDATE exercises
SET prompt = 'Pilih verba infinitif tak terpisah yang berarti ''mengakali / menghindari kewajiban pajak'':',
    content = '{"options": ["umzugehen", "umgehen", "unterstellen", "übergehen"], "translation": "Pembuat undang-undang menutup celah aturan agar platform besar tidak lagi dapat menghindari kewajiban pajak.", "sentence_template": "Der Gesetzgeber schloss die Lücke, damit große Plattformen die Steuerpflicht nicht länger [blank] können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000858';
UPDATE exercises
SET prompt = 'Pilih partikel retoris yang mengungkapkan ketidaksetujuan atau keterkejutan dalam pertanyaan tertutup:',
    content = '{"options": ["etwa", "ohnehin", "immerhin", "schließlich"], "translation": "Masa iya Anda bermaksud menyiratkan bahwa komite sengaja memoles angka-angka tersebut?", "sentence_template": "Wollen Sie [blank] andeuten, der Ausschuss habe die Zahlen absichtlich geschönt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000859';
UPDATE exercises
SET prompt = 'Pilih Partizip II terpisah (memakai sisipan ''-ge-'') dari ''umgehen mit'' yang berarti ''menangani / menghadapi'':',
    content = '{"options": ["umgegangen", "übergangen", "umgangen", "durchbrochen"], "translation": "Bagaimana Anda menangani pemberitaan media yang saling bertentangan selama krisis berlangsung?", "sentence_template": "Wie sind Sie in der Krise mit den widersprüchlichen Medienberichten [blank]?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000863';
UPDATE exercises
SET prompt = 'Pilih verba yang tepat sesudah objek ''Befangenheit'' (''menuduhkan keberpihakan tanpa bukti''):',
    content = '{"options": ["durchbrechen", "unterstellen", "umgehen", "übergehen"], "translation": "Tak seorang pun boleh menuduhkan keberpihakan kepada seorang hakim perempuan tanpa bukti.", "sentence_template": "Niemand darf einer Richterin ohne Beweise Befangenheit [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000864';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi pidato resmi ''etwas klar ... bringen'' (''mengungkapkan secara tegas''):',
    content = '{"options": ["in Mitleidenschaft", "außer Zweifel", "zum Ausdruck", "Abhilfe"], "translation": "Dalam pidato kuncinya, Presiden Federal mengungkapkan secara jelas keprihatinannya terhadap demokrasi.", "sentence_template": "In seiner Grundsatzrede brachte der Bundespräsident seine Sorge um die Demokratie klar [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000865';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi keilmuan ''längst ... stehen'' (''sudah sama sekali tidak diragukan lagi''):',
    content = '{"options": ["Folge", "außer Zweifel", "zum Ausdruck", "in Mitleidenschaft"], "translation": "Bahwa perubahan iklim disebabkan oleh ulah manusia sudah lama tidak diragukan lagi dalam dunia sains.", "sentence_template": "Dass der Klimawandel menschengemacht ist, steht in der Wissenschaft längst [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000866';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi berita ''etwas schwer ... ziehen'' (''membuat ikut terdampak parah / rusak''):',
    content = '{"options": ["in Mitleidenschaft", "außer Zweifel", "Abhilfe", "zum Ausdruck"], "translation": "Banjir bandang tersebut membuat banyak bangunan bersejarah di kota tua ikut terdampak rusak parah.", "sentence_template": "Das Hochwasser zog zahlreiche historische Gebäude der Altstadt schwer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000867';
UPDATE exercises
SET prompt = 'Pilih kolokasi formal bersama ''dringend ...'' yang berarti ''segera menghadirkan solusi perbaikan konkret'':',
    content = '{"options": ["Folge leisten", "außer Zweifel stehen", "zum Ausdruck bringen", "Abhilfe schaffen"], "translation": "Menghadapi kekurangan tenaga pengajar yang kronis, kalangan politisi harus segera menghadirkan solusi perbaikan.", "sentence_template": "Angesichts des chronischen Lehrkräftemangels muss die Politik dringend [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000868';
UPDATE exercises
SET prompt = 'Lengkapi Perfekt bersama ''haben'' (''memenuhi undangan ramah dengan senang hati''):',
    content = '{"options": ["außer Zweifel gestanden", "Folge geleistet", "Abhilfe geschaffen", "zum Ausdruck gebracht"], "translation": "Kami dengan senang hati telah memenuhi undangan ramah dari kedutaan besar.", "sentence_template": "Wir haben der freundlichen Einladung der Botschaft sehr gerne [blank]."}'::jsonb,
    explanation = 'Perfekt dari ''Folge leisten'' (memenuhi undangan/imbauan) selalu menggunakan verba bantu ''haben'': ''haben ... Folge geleistet''.'
WHERE id = 'd5200001-0000-4000-8000-000000000872';
UPDATE exercises
SET prompt = 'Pilih Partizip II tak terpisah (tanpa ''-ge-'') dari ''übersetzen'' untuk makna kiasan ''menerjemahkan'':',
    content = '{"options": ["gesetzt über", "übersetzte", "übergesetzt", "übersetzt"], "translation": "Ia telah menerjemahkan seluruh kontrak tersebut secara presisi ke dalam bahasa Jerman.", "sentence_template": "Sie hat den gesamten Vertrag präzise ins Deutsche [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000873';
UPDATE exercises
SET prompt = 'Pilih Partizip II terpisah (memakai ''-ge-'') dari ''übersetzen'' untuk makna konkret ''menyeberangkan'':',
    content = '{"options": ["übersetzen", "übersetzt", "übergesetzt", "gesetzt über"], "translation": "Kapal feri tersebut telah menyeberangkan para penumpang dengan selamat ke tepi seberang.", "sentence_template": "Die Fähre hat die Reisenden sicher ans andere Ufer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000874';
UPDATE exercises
SET prompt = 'Pilih bentuk Präteritum tak terpisah dari ''wiederholen'' dalam makna ''mengulang pernyataan'':',
    content = '{"options": ["wiederholte", "wiedergeholt", "holte wieder", "holte ... wieder"], "translation": "Juru bicara itu mengulang peringatannya di hadapan pers sebanyak dua kali.", "sentence_template": "Der Sprecher [blank] seine Warnung vor der Presse zweimal."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000875';
UPDATE exercises
SET prompt = 'Pilih Partizip II tak terpisah dari ''umfahren'' yang bermakna ''mengitari / menghindari kemacetan'':',
    content = '{"options": ["umgefahren", "umfahren", "umfuhr", "gefahren um"], "translation": "Syukurlah pengemudi itu berhasil mengitari kemacetan dengan cerdik.", "sentence_template": "Zum Glück hat der Fahrer den Stau geschickt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000876';
UPDATE exercises
SET prompt = 'Pilih Partizip II terpisah (memakai ''-ge-'') dari ''unterstellen'' dalam makna konkret ''menitipkan di bawah atap'':',
    content = '{"options": ["unterstellt", "untergestellt", "unterstellen", "gestellt unter"], "translation": "Karena hujan deras mengguyur, kami menitipkan sepeda-sepeda kami di bawah atap halaman.", "sentence_template": "Wegen des Platzregens haben wir unsere Fahrräder im Hof [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000880';
UPDATE exercises
SET prompt = 'Pilih bentuk Präteritum tak terpisah dari ''übergehen'' untuk makna ''mengabaikan pertanyaan kritis'':',
    content = '{"options": ["ging über", "überging", "unterstellte", "umging"], "translation": "\"Menteri itu mengabaikan pertanyaan kritis sang jurnalis perempuan dengan langsung mengganti topik.\"", "sentence_template": "Der Minister [blank] die kritische Frage der Journalistin, indem er sofort das Thema wechselte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000882';
UPDATE exercises
SET prompt = 'Lengkapi Perfekt pasif/aktif bersama ''hat ... schwer ...'' (''berdampak merugikan banyak usaha menengah''):',
    content = '{"options": ["außer Zweifel gestellt", "Folge geleistet", "in Mitleidenschaft gezogen", "zum Ausdruck gebracht"], "translation": "\"Krisis rantai pasok yang berkepanjangan telah membuat banyak usaha skala menengah ikut terdampak berat.\"", "sentence_template": "Die anhaltende Lieferkrise hat zahlreiche mittelständische Betriebe schwer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000883';
UPDATE exercises
SET prompt = 'Pilih Partizip II tak terpisah dari ''durchschauen'' untuk makna kiasan ''membongkar / menembus tipu daya'':',
    content = '{"options": ["durchschauten", "durchschaut", "durchgeschaut", "geschaut durch"], "translation": "Para pemeriksa berpengalaman tersebut segera membongkar manuver pengelabuan itu.", "sentence_template": "Die erfahrenen Prüfer haben das Täuschungsmanöver sofort [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000887';
UPDATE exercises
SET prompt = 'Pilih Partizip II terpisah (memakai ''-ge-'') dari ''umfahren'' untuk makna konkret ''menabrak hingga roboh'':',
    content = '{"options": ["gefahren um", "umfahren", "umgefahren", "umfuhr"], "translation": "Dalam kabut tebal, sebuah truk menabrak rambu lalu lintas itu hingga roboh.", "sentence_template": "Bei dichtem Nebel hat ein Lastwagen das Verkehrsschild [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000889';
UPDATE exercises
SET prompt = 'Pilih Partizip II terpisah (memakai ''-ge-'') dari ''wiederholen'' dalam makna harfiah ''mengambil kembali'':',
    content = '{"options": ["wiederholt", "wiederholen", "geholt wieder", "wiedergeholt"], "translation": "Anjing itu melompat ke dalam air dan langsung mengambil bola tersebut kembali.", "sentence_template": "Der Hund sprang ins Wasser und hat den Ball sofort [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000890';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi formal sesudah ''steht ...'' untuk makna ''sama sekali tidak diragukan lagi'':',
    content = '{"options": ["außer Zweifel", "in Mitleidenschaft", "Folge", "zum Ausdruck"], "translation": "Kebutuhan akan prosedur perizinan yang lebih cepat tidak lagi diragukan oleh seluruh asosiasi ekonomi.", "sentence_template": "Die Notwendigkeit schnellerer Genehmigungsverfahren steht bei allen Wirtschaftsverbänden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000891';
UPDATE exercises
SET prompt = 'Pilih Partizip II tak terpisah dari ''übertreiben'' (''melebih-lebihkan polemik''):',
    content = '{"options": ["übertrieben", "übertrieb", "getrieben über", "übergetrieben"], "translation": "Kritikus itu kali ini jelas telah melebih-lebihkan polemiknya.", "sentence_template": "Der Kritiker hat seine Polemik diesmal deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000895';
UPDATE exercises
SET prompt = 'Lengkapi klausa relatif dengan verba konjugasi akhir (''tidak memenuhi / mematuhi panggilan pengadilan''):',
    content = '{"options": ["Folge leistet", "außer Zweifel steht", "zum Ausdruck bringt", "Abhilfe schafft"], "translation": "Barang siapa tidak mematuhi panggilan resmi pengadilan harus bersiap menerima denda administratif.", "sentence_template": "Wer einer gerichtlichen Vorladung nicht [blank], muss mit einem Ordnungsgeld rechnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000896';
UPDATE exercises
SET prompt = 'Pilih istilah filsafat Jerman untuk ''epistemologi / teori tentang hakikat dan pembenaran pengetahuan'':',
    content = '{"options": ["Stringenz", "Erkenntnistheorie", "Prämisse", "Plausibilität"], "translation": "Epistemologi mempertanyakan bagaimana pengetahuan yang andal dapat terbentuk serta dibenarkan.", "sentence_template": "Die [blank] fragt danach, wie verlässliches Wissen überhaupt entsteht und gerechtfertigt werden kann."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000897';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''premis / asumsi dasar argumen'' sesudah ''die grundlegende'':',
    content = '{"options": ["Prämisse", "Trugschluss", "Plausibilität", "Stringenz"], "translation": "Jika premis dasar sebuah argumen saja sudah keliru, kesimpulannya pun ikut kehilangan keabsahan.", "sentence_template": "Wenn bereits die grundlegende [blank] eines Arguments fehlerhaft ist, verliert auch die Schlussfolgerung ihre Gültigkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000898';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin untuk ''sesat pikir / kekeliruan logika'' (fallacy):',
    content = '{"options": ["Trugschluss", "Erkenntnistheorie", "Stringenz", "Prämisse"], "translation": "Menyimpulkan hubungan sebab-akibat secara otomatis dari urutan waktu merupakan sebuah sesat pikir klasik.", "sentence_template": "Aus einer zeitlichen Abfolge automatisch auf eine Ursache zu schließen, ist ein klassischer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000899';
UPDATE exercises
SET prompt = 'Pilih istilah akademik untuk ''ketajaman serta konsistensi alur logika'' disertasi:',
    content = '{"options": ["Stringenz", "Trugschluss", "Erkenntnistheorie", "Prämisse"], "translation": "Para penilai secara khusus memuji ketajaman alur berpikir serta susunan kerangka yang jernih dari disertasi tersebut.", "sentence_template": "Die Gutachter lobten besonders die gedankliche [blank] und klare Gliederung der Dissertation."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000900';
UPDATE exercises
SET prompt = 'Pilih nomina feminin yang berarti ''kelogisan / masuk-akal-nya'' dua tafsir sejarah:',
    content = '{"options": ["Prämisse", "Plausibilität", "Trugschluss", "Erkenntnistheorie"], "translation": "Di dalam seminar, kami menguji kelogisan historis dari kedua penafsiran yang saling bersaing tersebut.", "sentence_template": "Im Seminar überprüften wir die historische [blank] dieser beiden konkurrierenden Deutungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000904';
UPDATE exercises
SET prompt = 'Pilih kata tanya korrelatif pembuka pertanyaan riset untuk menanyakan ''sampai batas sejauh mana'':',
    content = '{"options": ["sofern", "inwieweit", "geschweige denn", "ungeachtet dessen"], "translation": "Studi ini meneliti sejauh mana platform pembelajaran digital sungguh-sungguh meningkatkan kesetaraan kesempatan.", "sentence_template": "Die Studie untersucht, [blank] digitale Lernplattformen die Chancengleichheit tatsächlich verbessern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000905';
UPDATE exercises
SET prompt = 'Lengkapi eskalasi setelah kalimat negatif ''nicht einmal ..., ...'' (''bahkan ... saja tidak, apalagi ...''):',
    content = '{"options": ["inwieweit", "inwiefern", "geschweige denn", "ungeachtet dessen"], "translation": "Data tersebut bahkan tidak cukup untuk perkiraan kasar, apalagi untuk proyeksi yang dapat diandalkan.", "sentence_template": "Die Daten reichen nicht einmal für eine grobe Schätzung aus, [blank] für eine verlässliche Prognose."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000906';
UPDATE exercises
SET prompt = 'Pilih kata hubung pembatas aspek penelitian (''dari segi apa / sejauh mana premis ini dapat diterapkan''):',
    content = '{"options": ["ungeachtet", "weder", "inwiefern", "geschweige denn"], "translation": "Masih perlu diklarifikasi sejauh mana premis ini dapat dialihkan ke konteks di luar Eropa.", "sentence_template": "Es bleibt zu klären, [blank] diese Prämisse auf nicht-europäische Kontexte übertragbar ist."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000907';
UPDATE exercises
SET prompt = 'Pilih pembuka konsesif bernada ilmiah tinggi yang bermakna ''terlepas dari kenyataan bahwa'':',
    content = '{"options": ["Inwieweit, dass", "Inwiefern, dass", "Geschweige denn, dass", "Ungeachtet dessen, dass"], "translation": "Terlepas dari kenyataan bahwa sampelnya kecil, analisis tersebut menghasilkan pola yang sangat konsisten.", "sentence_template": "[blank] die Stichprobe klein war, lieferte die Analyse bemerkenswert konsistente Muster."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000908';
UPDATE exercises
SET prompt = 'Pilih kata pembatas ruang lingkup kesimpulan di awal kalimat (''sejauh yang dapat direkonstruksi ...''):',
    content = '{"options": ["Geschweige denn", "Ungeachtet", "Soweit", "Inwiefern"], "translation": "Sejauh yang dapat direkonstruksi dari sumber-sumbernya, rancangan itu tidak pernah dimaksudkan sebagai naskah final.", "sentence_template": "[blank] sich aus den Quellen rekonstruieren lässt, war der Entwurf nie als Endfassung gedacht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000912';
UPDATE exercises
SET prompt = 'Pilih kata hubung untuk menanyakan ''sejauh mana'' model penelitian bertahan dalam kondisi tak stabil:',
    content = '{"options": ["inwieweit", "ungeachtet dessen", "geschweige denn", "entweder"], "translation": "\"Saya khususnya tertarik mengetahui sejauh mana model Anda tetap mempertahankan keabsahannya di bawah kerangka kondisi yang labil.\"", "sentence_template": "Mich interessiert besonders, [blank] Ihr Modell auch unter instabilen Rahmenbedingungen Gültigkeit behält."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000914';
UPDATE exercises
SET prompt = 'Pilih kata pembatas klaim di awal kalimat untuk ungkapan akademis ''sejauh pengetahuan saya'':',
    content = '{"options": ["Soweit", "Geschweige denn", "Ungeachtet", "Inwiefern"], "translation": "\"Sejauh yang saya ketahui, keberatan epistemologis ini hingga kini nyaris belum dikaji secara sistematis.\"", "sentence_template": "[blank] mir bekannt ist, wurde dieser erkenntnistheoretische Einwand bislang kaum systematisch untersucht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000915';
UPDATE exercises
SET prompt = 'Pilih istilah untuk ''kekuatan & konsistensi alur logika'' laporan telaah:',
    content = '{"options": ["Stringenz", "Trugschluss", "Erkenntnistheorie", "Prämisse"], "translation": "\"Laporan tinjauan itu meyakinkan berkat ketajaman alur logikanya yang tinggi; setiap langkah mengikuti langkah sebelumnya secara runtut.\"", "sentence_template": "Das Gutachten überzeugt durch seine hohe [blank]; jeder Schritt folgt logisch aus dem vorherigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000919';
UPDATE exercises
SET prompt = 'Lengkapi eskalasi negasi ''nicht einmal ..., ...'' (''apalagi memenuhi kriteria mutu isi''):',
    content = '{"options": ["inwiefern", "soweit", "geschweige denn", "inwieweit"], "translation": "Rancangan itu bahkan tidak memenuhi syarat minimum formal, apalagi kriteria kualitas isinya.", "sentence_template": "Der Entwurf erfüllt nicht einmal die formalen Mindestanforderungen, [blank] die inhaltlichen Qualitätskriterien."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000921';
UPDATE exercises
SET prompt = 'Pilih penghubung tak langsung sesudah ''untersuche ich'' (''dalam hal apa / sejauh mana konsep ini dapat dialihkan''):',
    content = '{"options": ["ungeachtet", "geschweige denn", "inwiefern", "sondern"], "translation": "Dalam karya ilmiah saya, saya meneliti sejauh mana konsep kedewasaan berpikir dapat diterapkan pada platform digital.", "sentence_template": "In meiner Arbeit untersuche ich, [blank] sich das Konzept der Mündigkeit auf digitale Plattformen übertragen lässt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000922';
UPDATE exercises
SET prompt = 'Pilih kata benda yang dirujuk oleh ''ihre unausgesprochene ...'' (''premis tak terucap''):',
    content = '{"options": ["Plausibilität", "Stringenz", "Prämisse", "Erkenntnistheorie"], "translation": "Seluruh argumentasi tersebut runtuh seketika begitu seseorang membantah premis tersiratnya.", "sentence_template": "Die gesamte Argumentation fällt in sich zusammen, sobald man ihre unausgesprochene [blank] widerlegt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000923';
UPDATE exercises
SET prompt = 'Pilih kata hubung sesudah ''Es bleibt abzuwarten'' (''sejauh mana pedoman baru benar-benar diterapkan''):',
    content = '{"options": ["geschweige denn", "inwieweit", "obwohl", "ungeachtet"], "translation": "Masih harus dilihat sejauh mana pedoman baru tersebut sungguh-sungguh diterapkan dalam praktik.", "sentence_template": "Es bleibt abzuwarten, [blank] die neuen Leitlinien in der Praxis tatsächlich umgesetzt werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000927';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk ''ketajaman & kekokohan pembuktian'' dalam kalimat pembuka:',
    content = '{"options": ["Trugschluss", "Erkenntnistheorie", "Stringenz", "Prämisse"], "translation": "Ketajaman pembuktian argumennya menjadikan makalah ini contoh teladan penulisan akademik.", "sentence_template": "Die [blank] der Beweisführung macht diesen Aufsatz zu einem Musterbeispiel akademischen Schreibens."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000928';
UPDATE exercises
SET prompt = 'Pilih kata sifat C2 yang berarti ''mutlak tidak dapat ditiadakan'' bagi perluasan jaringan listrik:',
    content = '{"options": ["nachvollziehbar", "maßgeblich", "hinlänglich", "unverzichtbar"], "translation": "Demi transisi energi yang berkelanjutan, percepatan perluasan jaringan listrik mutlak tak dapat ditiadakan.", "sentence_template": "Für eine nachhaltige Energiewende ist der rasche Ausbau der Stromnetze schlicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000929';
UPDATE exercises
SET prompt = 'Pilih kata keterangan sebelum ''dokumentiert'' yang berarti ''sudah terdokumentasi cukup memadai / luas'':',
    content = '{"options": ["unerlässlich", "maßgeblich", "hinlänglich", "unverzichtbar"], "translation": "Penyebab krisis tersebut sudah terdokumentasi secara memadai dalam literatur keilmuan.", "sentence_template": "Die Ursachen der Krise sind in der Fachliteratur bereits [blank] dokumentiert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000930';
UPDATE exercises
SET prompt = 'Pilih adverbia dalam kolokasi ''... beteiligt sein an'' (''berperan paling menentukan''):',
    content = '{"options": ["hinlänglich", "nachvollziehbar", "unerlässlich", "maßgeblich"], "translation": "Peneliti perempuan itu berperan paling menentukan dalam pengembangan vaksin baru tersebut.", "sentence_template": "Die Forscherin war [blank] an der Entwicklung des neuen Impfstoffs beteiligt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000931';
UPDATE exercises
SET prompt = 'Pilih kata sifat sesudah ''absolut'' yang berarti ''sangat esensial / wajib ada'' bagi jurnalisme serius:',
    content = '{"options": ["maßgeblich", "unerlässlich", "hinlänglich", "nachvollziehbar"], "translation": "Verifikasi sumber secara menyeluruh sangat esensial bagi jurnalisme yang dapat dipercaya.", "sentence_template": "Eine gründliche Quellenprüfung ist für seriösen Journalismus absolut [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000932';
UPDATE exercises
SET prompt = 'Pilih kata sifat yang berpasangan dengan ''schlüssig'' untuk argumen yang ''dapat diikuti dan dipahami logikanya'':',
    content = '{"options": ["nachvollziehbar", "maßgeblich", "unverzichtbar", "hinlänglich"], "translation": "Argumentasi tinjauan ahli tersebut runtut dan dapat diikuti logikanya di setiap langkah.", "sentence_template": "Die Argumentation des Gutachtens ist schlüssig und in jedem Schritt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000936';
UPDATE exercises
SET prompt = 'Pilih frasa ber-kasus Genitiv feminin sesudah ''sich ... bewusst sein'' (''menyadari sepenuhnya cakupan dampak''):',
    content = '{"options": ["der Tragweite", "über die Tragweite", "die Tragweite", "an der Tragweite"], "translation": "Dewan direksi menyadari sepenuhnya cakupan dampak dari keputusan bersejarah ini.", "sentence_template": "Der Vorstand ist sich [blank] dieser historischen Entscheidung voll bewusst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000937';
UPDATE exercises
SET prompt = 'Pilih pasangan angka + kata benda dalam kasus Genitiv jamak sesudah ''mächtig sein'' (''menguasai empat bahasa''):',
    content = '{"options": ["vier Sprachen", "mit vier Sprachen", "auf vier Sprachen", "vierer Sprachen"], "translation": "Diplomat perempuan itu menguasai empat bahasa dengan fasih.", "sentence_template": "Die Diplomatin ist [blank] fließend mächtig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000938';
UPDATE exercises
SET prompt = 'Pilih frasa maskulin ber-kasus Genitiv yang diminta oleh kata sifat ''fähig sein'' (''mampu melakukan perubahan haluan radikal''):',
    content = '{"options": ["einen radikalen Kurswechsel", "einem radikalen Kurswechsel", "für einen Kurswechsel", "eines radikalen Kurswechsels"], "translation": "Hanya sedikit institusi yang mampu melakukan perubahan haluan radikal demi koreksi diri secara cepat.", "sentence_template": "Nur wenige Institutionen sind [blank] zur schnellen Selbstkorrektur fähig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000939';
UPDATE exercises
SET prompt = 'Pilih kata sifat berpasangan kasus Dativ (''der bisherigen Methode'') yang berarti ''lebih unggul daripada'':',
    content = '{"options": ["mächtig", "würdig", "bewusst", "überlegen"], "translation": "Prosedur baru tersebut jelas lebih unggul daripada metode sebelumnya dari segi efisiensi.", "sentence_template": "Das neue Verfahren ist der bisherigen Methode in puncto Effizienz deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000940';
UPDATE exercises
SET prompt = 'Pilih frasa feminin tanpa artikel dalam kasus Genitiv yang diminta oleh ''würdig sein'' (''layak menerima pengakuan tertinggi''):',
    content = '{"options": ["höchste Anerkennung", "mit höchster Anerkennung", "auf höchste Anerkennung", "höchster Anerkennung"], "translation": "Karya penelitiannya selama puluhan tahun layak menerima pengakuan tertinggi.", "sentence_template": "Ihre jahrzehntelange Forschungsarbeit ist [blank] würdig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000944';
UPDATE exercises
SET prompt = 'Pilih kata sifat berpasangan Dativ jamak (''den ... Nutzerzahlen'') yang berarti ''sanggup menampung / menghadapi'':',
    content = '{"options": ["bewusst", "gewachsen", "würdig", "mächtig"], "translation": "\"Sistem yang ada hingga kini tidak lagi sanggup menampung jumlah pengguna yang melonjak drastis.\"", "sentence_template": "Das bisherige System ist den stark gestiegenen Nutzerzahlen schlicht nicht mehr [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000946';
UPDATE exercises
SET prompt = 'Pilih kata keterangan dalam ungkapan ''... dazu beitragen'' (''berkontribusi paling menentukan''):',
    content = '{"options": ["hinlänglich", "unerlässlich", "nachvollziehbar", "maßgeblich"], "translation": "\"Ia telah berkontribusi secara paling menentukan dalam memperdalam dialog internasional antar kedua universitas.\"", "sentence_template": "Er hat [blank] dazu beigetragen, den internationalen Dialog zwischen beiden Universitäten zu vertiefen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000947';
UPDATE exercises
SET prompt = 'Pilih frasa feminin berkasus Genitiv sebelum ''bedürftig'' (''sangat membutuhkan renovasi menyeluruh''):',
    content = '{"options": ["für eine Sanierung", "eine umfassende Sanierung", "einer umfassenden Sanierung", "mit einer Sanierung"], "translation": "Bangunan tua yang rusak parah tersebut sangat membutuhkan renovasi menyeluruh.", "sentence_template": "Der schwer beschädigte Altbau ist dringend [blank] bedürftig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000951';
UPDATE exercises
SET prompt = 'Pilih bentuk Genitiv jamak sesudah ''er sei sich ... voll bewusst'' (''menyadari sepenuhnya segala risikonya''):',
    content = '{"options": ["mit den Risiken", "der Risiken", "die Risiken", "über die Risiken"], "translation": "Menteri itu menegaskan bahwa ia sepenuhnya menyadari risiko-risiko dari reformasi ini.", "sentence_template": "Der Minister betonte, er sei sich [blank] dieser Reform voll bewusst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000953';
UPDATE exercises
SET prompt = 'Pilih kata sifat sebelum klausa infinitif ''..., ... umzusetzen'' yang berarti ''sanggup mewujudkan'':',
    content = '{"options": ["überlegen", "würdig", "imstande", "gewachsen"], "translation": "Apakah birokrasi sungguh sanggup mewujudkan digitalisasi dalam rentang waktu dua tahun?", "sentence_template": "Ist die Verwaltung überhaupt [blank], die Digitalisierung innerhalb von zwei Jahren umzusetzen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000954';
UPDATE exercises
SET prompt = 'Pilih kata sifat ber-pasangan ''für'' yang berarti ''mutlak tak dapat ditiadakan bagi masa depan pendidikan'':',
    content = '{"options": ["maßgeblich", "nachvollziehbar", "hinlänglich", "unverzichtbar"], "translation": "Tenaga pengajar yang berkualifikasi mutlak tak dapat ditiadakan bagi daya saing masa depan sistem pendidikan.", "sentence_template": "Qualifizierte Lehrkräfte sind für die Zukunftsfähigkeit des Bildungssystems [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000955';
UPDATE exercises
SET prompt = 'Pilih kata sifat sesudah Dativ jamak (''den ... Realitäten'') yang berarti ''memadai / sanggup menghadapi'':',
    content = '{"options": ["imstande", "bewusst", "mächtig", "gewachsen"], "translation": "Strategi sebelumnya tidak lagi memadai untuk menghadapi realitas geopolitik yang baru.", "sentence_template": "Die bisherige Strategie ist den neuen geopolitischen Realitäten nicht mehr [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000959';
UPDATE exercises
SET prompt = 'Pilih kata sifat yang bermakna ''sangat esensial / wajib ada'' demi diagnosis yang kuat:',
    content = '{"options": ["hinlänglich", "überlegen", "unerlässlich", "maßgeblich"], "translation": "Untuk diagnosis yang dapat dipertanggungjawabkan, pemahaman utuh atas riwayat sebelumnya sangatlah esensial.", "sentence_template": "Für eine belastbare Diagnose ist die vollständige Kenntnis der Vorgeschichte [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000960';
UPDATE exercises
SET prompt = 'Pilih disiplin ilmu yang mengkaji batas moral intervensi medis terhadap materi genetik manusia:',
    content = '{"options": ["Gentechnik", "künstliche Intelligenz", "Quanteninformatik", "Bioethik"], "translation": "Bioetika mengkaji batas-batas moral dalam intervensi medis terhadap materi genetik manusia.", "sentence_template": "Die [blank] untersucht moralische Grenzen bei medizinischen Eingriffen in das menschliche Erbgut."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000961';
UPDATE exercises
SET prompt = 'Pilih istilah netral sesudah ''Ein tiefes'' untuk ''jaringan saraf tiruan'' dalam pembelajaran mesin:',
    content = '{"options": ["neuronales Netz", "Bioethik", "Gentechnik", "Quanteninformatik"], "translation": "Sebuah jaringan saraf tiruan mendalam mempelajari pola-pola kompleks dari jutaan contoh pelatihan.", "sentence_template": "Ein tiefes [blank] lernt komplexe Muster aus Millionen von Trainingsbeispielen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000962';
UPDATE exercises
SET prompt = 'Pilih bidang ilmu komputer generasi baru untuk simulasi kimia dan kriptografi:',
    content = '{"options": ["Quanteninformatik", "neuronales Netz", "Gentechnik", "Bioethik"], "translation": "Komputasi kuantum menjanjikan daya komputasi luar biasa bagi simulasi kriptografi dan kimia.", "sentence_template": "Die [blank] verspricht enorme Rechenleistungen für kryptografische und chemische Simulationen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000963';
UPDATE exercises
SET prompt = 'Pilih istilah feminin sebelum ''wie CRISPR'' untuk teknologi penyuntingan gen:',
    content = '{"options": ["Quanteninformatik", "künstliche Intelligenz", "Bioethik", "Gentechnik"], "translation": "Rekayasa genetika modern seperti CRISPR membuka peluang terapi penyakit keturunan berat, tetapi memunculkan pertanyaan etis.", "sentence_template": "Moderne [blank] wie CRISPR eröffnet Chancen für die Therapie schwerer Erbkrankheiten, wirft aber ethische Fragen auf."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000964';
UPDATE exercises
SET prompt = 'Perhatikan bentuk Dativ feminin tanpa artikel setelah ''von'' untuk ''kecerdasan buatan'':',
    content = '{"options": ["künstlicher Intelligenz", "künstlichen Intelligenz", "künstliches Intelligenz", "künstliche Intelligenz"], "translation": "Bagaimana Uni Eropa mengatur penerapan berisiko tinggi dari kecerdasan buatan di bidang kesehatan?", "sentence_template": "Wie reguliert die Europäische Union risikoreiche Anwendungen von [blank] im Gesundheitswesen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000968';
UPDATE exercises
SET prompt = 'Alihkan ungkapan lisan ''Das macht große Probleme'' menjadi ragam bahasa tulis terpelajar C2:',
    content = '{"options": ["macht ziemlich Ärger", "bringt Stress rein", "wirft erhebliche Probleme auf", "ist total blöd"], "translation": "Hal ini memunculkan persoalan-persoalan yang cukup besar.", "sentence_template": "Dies [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000969';
UPDATE exercises
SET prompt = 'Lengkapi paralelisme tiga nomina abstrak (Trikolon) agar kalimat berirama retoris berwibawa:',
    content = '{"options": ["viel Neugier, dass man verantwortlich ist, Augenmaß", "Neugier, verantworten und maßvoll", "neugierig, die Verantwortung und man muss aufpassen", "Neugier, Verantwortung und Augenmaß"], "translation": "Kemajuan membutuhkan rasa ingin tahu, tanggung jawab, dan kearifan dalam menakar.", "sentence_template": "Fortschritt braucht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000970';
UPDATE exercises
SET prompt = 'Pilih kata rujukan balik presisi tinggi yang merujuk tepat kembali pada ''klare Risiken'':',
    content = '{"options": ["Etliche", "Ebendiese", "Irgendwelche", "Manche"], "translation": "Studi tersebut membuktikan risiko-risiko yang jelas. Tepat risiko-risiko itulah yang kelak tidak boleh lagi diabaikan oleh politisi.", "sentence_template": "Die Studie belegt klare Risiken. [blank] darf die Politik künftig nicht mehr ignorieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000971';
UPDATE exercises
SET prompt = 'Pilih kata hubung pembentuk antitesis tajam ''Nicht A, ... B'' (''bukan ..., melainkan ...''):',
    content = '{"options": ["aber", "sondern", "obwohl", "jedoch"], "translation": "Bukan penolakan membabi buta terhadap teknologi, melainkan kompetensi perancangan kritis yang menuntun jalan ke masa depan.", "sentence_template": "Nicht blinde Technikfeindlichkeit, [blank] kritische Gestaltungskompetenz weist den Weg in die Zukunft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000972';
UPDATE exercises
SET prompt = 'Pilih penghubung kohesif berregister tinggi untuk mempertajam kontras antarkalimat (''sebaliknya''):',
    content = '{"options": ["deshalb", "ebenfalls", "demzufolge", "demgegenüber"], "translation": "Daya komputasi tumbuh secara eksponensial; sebaliknya, penyusunan undang-undang kerap tertinggal bertahun-tahun di belakang.", "sentence_template": "Die Rechenleistung wächst exponentiell; [blank] hinkt die Gesetzgebung oft Jahre hinterher."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000976';
UPDATE exercises
SET prompt = 'Tingkatkan ungkapan kolokial ''völlig unklar'' menjadi diksi riset ilmiah C2 yang tepat dan netral:',
    content = '{"options": ["total unbekannt und komisch", "weitgehend unerforscht", "irgendwie offen", "keine Ahnung wie das läuft"], "translation": "\"Dampak jangka panjang dari terapi ini hingga kini sebagian besar masih belum diteliti secara memadai.\"", "sentence_template": "Die Langzeitfolgen dieser Therapie sind bislang [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000978';
UPDATE exercises
SET prompt = 'Lengkapi pasangan pengimbang argumen ''Einerseits ...; ...'' (''di sisi lain''):',
    content = '{"options": ["demzufolge", "mithin", "andererseits", "infolgedessen"], "translation": "\"Di satu sisi jaringan saraf tiruan membuka peluang diagnosis dini yang presisi; di sisi lain mengancam bias akibat data pelatihan yang berat sebelah.\"", "sentence_template": "Einerseits eröffnen neuronale Netze präzise Frühdiagnosen; [blank] drohen Verzerrungen durch einseitige Trainingsdaten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000979';
UPDATE exercises
SET prompt = 'Pilih penghubung penyimpul berregister tulis C2 (''dengan demikian / oleh sebab itu''):',
    content = '{"options": ["etwa", "dennoch", "immerhin", "mithin"], "translation": "\"Peluangnya hanya lebih besar bila ada rambu pengaman yang jelas; dengan demikian kendali kebijakan tetap mutlak tak tergantikan.\"", "sentence_template": "Die Chancen überwiegen nur bei klaren Leitplanken; [blank] bleibt politische Steuerung unverzichtbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000983';
UPDATE exercises
SET prompt = 'Alihkan ungkapan santai ''Die neue Technik hat die Medizin total verändert'' ke gaya tajuk rencana C2:',
    content = '{"options": ["voll anders gemacht", "ziemlich durcheinandergebracht", "echt krass umgekrempelt", "grundlegend transformiert"], "translation": "Teknologi baru tersebut telah mentransformasi dunia kedokteran secara mendasar.", "sentence_template": "Die neue Technologie hat die Medizin [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000985';
UPDATE exercises
SET prompt = 'Pilih penghubung kontras antarklausa sebelum verba ''mangelt'' (''sebaliknya justru kekurangan ...''):',
    content = '{"options": ["mithin", "ebendies", "demgegenüber", "folglich"], "translation": "Investasi di bidang AI melonjak pesat; sebaliknya, di banyak bidang standar pengujian yang jelas justru masih kurang.", "sentence_template": "Die Investitionen in KI steigen rasant; [blank] mangelt es vielerorts noch an klaren Prüfstandards."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000986';
UPDATE exercises
SET prompt = 'Pilih nomina feminin sesudah ''in der'' untuk teknologi simulasi molekuler pengembangan obat:',
    content = '{"options": ["Bioethik", "künstliche Intelligenz", "Quanteninformatik", "Gentechnik"], "translation": "Kemajuan dalam komputasi kuantum berpotensi mempercepat pengembangan obat-obatan baru secara drastis dalam jangka panjang.", "sentence_template": "Fortschritte in der [blank] könnten langfristig die Entwicklung neuer Medikamente drastisch beschleunigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000987';
UPDATE exercises
SET prompt = 'Pilih bentuk Dativ feminin dari kata penunjuk kohesif yang merujuk langsung kembali ke ''mehr Transparenz'':',
    content = '{"options": ["ebendieser", "mancher", "irgendeiner", "weniger"], "translation": "Komite menuntut transparansi lebih besar atas data pelatihan; tepat tuntutan itulah yang kemudian didukung oleh banyak asosiasi.", "sentence_template": "Der Ausschuss forderte mehr Transparenz bei Trainingsdaten; [blank] Forderung schlossen sich zahlreiche Verbände an."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000991';
UPDATE exercises
SET prompt = 'Lengkapi struktur paralelisme kontras ''nicht gegen, ... nur mit'' (''bukan melawan, melainkan hanya bersama''):',
    content = '{"options": ["obwohl", "aber", "sondern", "dennoch"], "translation": "Kemajuan berhasil bukan dengan melawan, melainkan hanya bersama kepercayaan masyarakat.", "sentence_template": "Fortschritt gelingt nicht gegen, [blank] nur mit dem Vertrauen der Gesellschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000992';
UPDATE exercises
SET prompt = '[Lesen / Stilistik] Lengkapi unsur perbandingan di luar kurung kalimat (Nachfeld) sesudah ''ausgelöst'':',
    content = '{"options": ["wie selbst skeptische Beobachter erwartet hatten", "dass selbst skeptische Beobachter erwartet hatten", "ob selbst skeptische Beobachter erwartet hatten", "als selbst skeptische Beobachter erwartet hatten"], "translation": "Reformasi tersebut memicu perdebatan masyarakat yang jauh lebih mendalam daripada yang semula diperkirakan oleh pengamat skeptis sekalipun.", "sentence_template": "Die Reform hat weit tiefgreifendere gesellschaftliche Debatten ausgelöst [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000993';
UPDATE exercises
SET prompt = '[Sprachbausteine / Referat] Pilih bentuk kutipan ilmiah orang ke-3 tunggal dari verba terpisah ''voraussetzen'':',
    content = '{"options": ["setzte", "setzt", "setze", "setzen"], "translation": "Filsuf perempuan itu memaparkan bahwa kedewasaan berpikir sejati selalu mensyaratkan kesiapan untuk mengkritik diri sendiri.", "sentence_template": "Die Philosophin führt aus, echte Mündigkeit [blank] stets die Bereitschaft zur Selbstkritik voraus."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000994';
UPDATE exercises
SET prompt = '[Lesen / Diskurs] Lengkapi pembuka konstruksi konsesif emfatik di depan kata sifat ''scharf'':',
    content = '{"options": ["So", "Falls", "Wie", "Ob"], "translation": "Betapapun tajamnya kritik di dewan komisaris, dewan direksi tetap berpegang pada strategi tersebut.", "sentence_template": "[blank] scharf die Kritik im Aufsichtsrat auch ausfallen mag, der Vorstand hält an der Strategie fest."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000995';
UPDATE exercises
SET prompt = '[Sprachbausteine / Rechtssprache] Lengkapi ungkapan resmi berpasangan kasus Dativ (''mengakomodasi tuntutan hak cipta''):',
    content = '{"options": ["Rechnung", "Folge", "Abrede", "Abhilfe"], "translation": "Peraturan baru tersebut mengakomodasi secara menyeluruh tuntutan hukum hak cipta.", "sentence_template": "Die neue Verordnung trägt den Anforderungen des Urheberrechts umfassend [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000996';
UPDATE exercises
SET prompt = '[Lesen / Syntax] Pilih konstruksi partisip kondisional pasif di awal kalimat (''Jika diterapkan secara konsisten''):',
    content = '{"options": ["Konsequent umsetzend", "Konsequent umgesetzt", "Umsetzend konsequent", "Konsequent umzusetzen"], "translation": "Apabila diterapkan secara konsisten, kerja sama tersebut menjanjikan sinergi jangka panjang yang signifikan.", "sentence_template": "[blank], verspricht die Kooperation erhebliche langfristige Synergien."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000997';
UPDATE exercises
SET prompt = '[Sprachbausteine / Pragmatik] Pilih partikel nuansa yang menyatakan pengakuan positif terbatas (''setidaknya''):',
    content = '{"options": ["etwa", "ohnehin", "denn", "immerhin"], "translation": "Undang-undang tersebut memang tidak menghilangkan seluruh kekurangan, tetapi setidaknya menciptakan transparansi lebih besar.", "sentence_template": "Das Gesetz beseitigt nicht alle Mängel, schafft aber [blank] mehr Transparenz."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000998';
UPDATE exercises
SET prompt = '[Sprachbausteine / Doppelpräfixverben] Pilih Partizip II tak terpisah dari ''umgehen'' yang bermakna ''menghindari kewajiban'':',
    content = '{"options": ["umgangen", "gegangen um", "umgegangen", "übergangen"], "translation": "Selama bertahun-tahun perusahaan tersebut menghindari kewajiban pelaporan yang ketat secara lihai.", "sentence_template": "Das Unternehmen hat die strengen Meldepflichten über Jahre geschickt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000999';
UPDATE exercises
SET prompt = '[Lesen / Epistemologie] Lengkapi eskalasi negasi bertingkat ''nicht einmal ..., ...'' (''apalagi pernyataan kausal''):',
    content = '{"options": ["inwiefern", "ungeachtet dessen", "inwieweit", "geschweige denn"], "translation": "Basis data tersebut bahkan tidak memadai untuk analisis tren sementara, apalagi untuk pernyataan hubungan sebab-akibat yang pasti.", "sentence_template": "Die Datenbasis reicht nicht einmal für eine vorläufige Trendanalyse aus, [blank] für eine gesicherte Kausalaussage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001000';
UPDATE exercises
SET prompt = '[Sprachbausteine / Rektion] Lengkapi frasa feminin berkasus Genitiv yang diwajibkan oleh ''sich bewusst sein'':',
    content = '{"options": ["die Tragweite", "an der Tragweite", "der Tragweite", "über die Tragweite"], "translation": "Komisi tersebut menyadari sepenuhnya cakupan dampak dari keputusan prinsip bioetika ini.", "sentence_template": "Die Kommission ist sich [blank] dieser bioethischen Grundsatzentscheidung voll bewusst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001001';
UPDATE exercises
SET prompt = '[Schreiben / Kohäsion] Pilih konektor antarklausa bernada tulis tinggi untuk mempertajam kontras (''sebaliknya''):',
    content = '{"options": ["mithin", "folglich", "ebendies", "demgegenüber"], "translation": "Daya komputasi meningkat pesat; sebaliknya, standar pengujian yang mengikat masih menyisakan banyak celah.", "sentence_template": "Die Rechenleistung wächst rasant; [blank] bleiben verbindliche Prüfstandards noch lückenhaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001002';

-- 5. Deduplicate tokens & fix stub target_translation in sentence_builder exercises
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["einig,", "sind sich", "Nicht einmal", "geschweige denn", "Öffentlichkeit.", "die Fachleute", "die breite"], "target_translation": "Bahkan para ahli tidak sepakat, apalagi masyarakat awam."}'::jsonb,
    correct_answer = '["Nicht einmal", "die Fachleute", "sind sich", "einig,", "geschweige denn", "die breite", "Öffentlichkeit."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000916';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["ist", "blind;", "Ethik ohne Wissenschaft", "machtlos.", "Wissenschaft ohne Ethik", "bleibt"], "target_translation": "Sains tanpa etika buta; etika tanpa sains tidak berdaya."}'::jsonb,
    correct_answer = '["Wissenschaft ohne Ethik", "ist", "blind;", "Ethik ohne Wissenschaft", "bleibt", "machtlos."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000974';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["hängt", "allein", "Unsere", "von Algorithmen", "von menschlicher", "Urteilskraft.", "ab,", "sondern", "Zukunft", "nicht"], "target_translation": "Masa depan kita bergantung bukan hanya pada algoritma, melainkan pada penilaian manusia."}'::jsonb,
    correct_answer = '["Unsere", "Zukunft", "hängt", "nicht", "allein", "von Algorithmen", "ab,", "sondern", "von menschlicher", "Urteilskraft."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000980';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["ethische", "Verantwortung", "Mithin", "Hand in Hand", "müssen", "und", "Offenheit", "wissenschaftliche", "gehen."], "target_translation": "Dengan demikian, keterbukaan ilmiah dan tanggung jawab etis harus berjalan seiring."}'::jsonb,
    correct_answer = '["Mithin", "müssen", "wissenschaftliche", "Offenheit", "und", "ethische", "Verantwortung", "Hand in Hand", "gehen."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000989';
UPDATE exercises
SET prompt = '[Schreiben] Susun kalimat C2 menggunakan ungkapan ''an Plausibilität verlieren'': ''Tanpa ketajaman alur logika metodologis, bahkan tesis yang orisinal sekalipun cepat kehilangan kelogisannya.''',
    content = '{"romaji": "/ˈoːnə meˈtoːdɪʃə ʃtʁɪŋˈɡɛnts fɛɐ̯ˈliːɐ̯t zɛlpst ˈaɪ̯nə oʁiɡiˈnɛlə ˈteːzə ʁaʃ an plaʊ̯zibiliˈtɛːt/", "tokens": ["methodische", "Stringenz", "originelle", "eine", "rasch", "Plausibilität.", "an", "Ohne", "verliert", "selbst", "These"], "target_translation": "Tanpa ketajaman alur logika metodologis, bahkan tesis yang orisinal sekalipun cepat kehilangan kelogisannya."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001005';
UPDATE exercises
SET prompt = '[Schreiben] Susun kalimat C2 dengan konstruksi partisip lepas ''Realistisch betrachtet'': ''Dilihat secara realistis, konflik ini hanya dapat diselesaikan melalui dialog.''',
    content = '{"romaji": "/ʁeaˈlɪstɪʃ bəˈtʁaxtət lɛst zɪç ˈdiːzɐ kɔnˈflɪkt nuːɐ̯ dʊʁç diaˈloːk ˈløːzn̩/", "tokens": ["sich", "lösen.", "durch", "Konflikt", "Dialog", "lässt", "dieser", "nur", "betrachtet,", "Realistisch"], "target_translation": "Dilihat secara realistis, konflik ini hanya dapat diselesaikan melalui dialog."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001006';

COMMIT;
