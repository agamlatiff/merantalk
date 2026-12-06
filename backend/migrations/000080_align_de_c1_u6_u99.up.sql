-- Migration 000080: Deep alignment & bug fixes for German C1 Stage 2 (Units 6-10 + Unit 99)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for C1 Units 6-10 + Unit 99
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 21 lessons (0062..0082)
--   3. Contextual listening prompts & distinct fill_blank prompts eliminating all 5 C1 Stage 2 duplicate_exercise_in_lesson collisions
--   4. Pure-German sentence_template, full Indonesian translations, and U7 L2 #6 target_translation fix ('daran')
BEGIN;

-- 1. Goal-based Unit headers (C1 Units 6-10 + Unit 99)
UPDATE units
SET title = 'Idiom Opini, Diplomasi & Dugaan Tuntas',
    description = 'Idiom berkelas tinggi dari kolom opini Süddeutsche Zeitung, Zeit, dan rapat direksi. Pelajari cara menyatakan tindakan yang akan sudah tuntas atau dugaan kuat tentang kejadian lampau.'
WHERE id = 'd5000001-0000-4000-8000-000000000017';

UPDATE units
SET title = 'Kolokasi Riset & Penunjuk Klausa Utuh',
    description = 'Pasangan kata baku jurnal ilmiah Jerman untuk penulisan esai Goethe C1. Pelajari cara menjadikan anak kalimat sebagai subjek atau objek dengan penunjuk kata yang tepat.'
WHERE id = 'd5000001-0000-4000-8000-000000000018';

UPDATE units
SET title = 'Metodologi Riset & Rakit Kata Majemuk',
    description = 'Kosakata metodologi penelitian, validitas sampel, dan evaluasi argumen pada Goethe C1 dan TestDaF. Pelajari cara membedah serta merakit kata majemuk dan akhiran ilmiah Jerman.'
WHERE id = 'd5000001-0000-4000-8000-000000000019';

UPDATE units
SET title = 'Seni, Sejarah & Kritik Terukur Halus',
    description = 'Kosakata esai budaya, sejarah Eropa, arsitektur, dan sastra pada bacaan Goethe C1. Pelajari cara menyampaikan kritik ilmiah secara berhati-hati serta sanggahan halus.'
WHERE id = 'd5000001-0000-4000-8000-000000000020';

UPDATE units
SET title = 'Ekonomi Makro & Fokus Kalimat Jerman',
    description = 'Kosakata tingkat C1 untuk wacana ekonomi Eropa, keberlanjutan industri, dan kebijakan publik. Pelajari tata urutan keterangan dan penempatan informasi baru sebagai fokus kalimat.'
WHERE id = 'd5000001-0000-4000-8000-000000000021';

UPDATE units
SET title = 'Simulasi Kesiapan Sertifikasi Goethe C1',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat C1.'
WHERE id = 'd5000001-0000-4000-8000-000000000022';

-- 2. Goal-based Lesson titles & matching short_title (C1 Units 6-10 + Unit 99, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Idiom Tajam Media, Direksi & Diplomasi', short_title = 'Idiom Tajam Media, Direksi & Diplomasi' WHERE id = 'd5100001-0000-4000-8000-000000000062';
UPDATE lessons SET title = 'Nyatakan Aksi Tuntas & Dugaan Masa Lalu', short_title = 'Nyatakan Aksi Tuntas & Dugaan Masa Lalu' WHERE id = 'd5100001-0000-4000-8000-000000000063';
UPDATE lessons SET title = 'Debat Media dengan Idiom & Proyeksi C1', short_title = 'Debat Media dengan Idiom & Proyeksi C1' WHERE id = 'd5100001-0000-4000-8000-000000000064';
UPDATE lessons SET title = 'Siap Pakai Idiom & Proyeksi Tuntas', short_title = 'Siap Pakai Idiom & Proyeksi Tuntas' WHERE id = 'd5100001-0000-4000-8000-000000000065';
UPDATE lessons SET title = 'Kolokasi Baku Jurnal & Penulisan Riset', short_title = 'Kolokasi Baku Jurnal & Penulisan Riset' WHERE id = 'd5100001-0000-4000-8000-000000000066';
UPDATE lessons SET title = 'Kelola Penunjuk Klausa Subjek & Objek', short_title = 'Kelola Penunjuk Klausa Subjek & Objek' WHERE id = 'd5100001-0000-4000-8000-000000000067';
UPDATE lessons SET title = 'Susun Argumen Riset & Rujukan Terarah', short_title = 'Susun Argumen Riset & Rujukan Terarah' WHERE id = 'd5100001-0000-4000-8000-000000000068';
UPDATE lessons SET title = 'Siap Tulis Riset & Penunjuk Klausa', short_title = 'Siap Tulis Riset & Penunjuk Klausa' WHERE id = 'd5100001-0000-4000-8000-000000000069';
UPDATE lessons SET title = 'Istilah Metodologi Riset & Validitas', short_title = 'Istilah Metodologi Riset & Validitas' WHERE id = 'd5100001-0000-4000-8000-000000000070';
UPDATE lessons SET title = 'Rakit Kata Majemuk & Akhiran Ilmiah C1', short_title = 'Rakit Kata Majemuk & Akhiran Ilmiah C1' WHERE id = 'd5100001-0000-4000-8000-000000000071';
UPDATE lessons SET title = 'Evaluasi Validitas Riset & Sintesis Data', short_title = 'Evaluasi Validitas Riset & Sintesis Data' WHERE id = 'd5100001-0000-4000-8000-000000000072';
UPDATE lessons SET title = 'Siap Evaluasi Riset & Kata Majemuk C1', short_title = 'Siap Evaluasi Riset & Kata Majemuk C1' WHERE id = 'd5100001-0000-4000-8000-000000000073';
UPDATE lessons SET title = 'Wacana Seni, Sejarah & Humaniora C1', short_title = 'Wacana Seni, Sejarah & Humaniora C1' WHERE id = 'd5100001-0000-4000-8000-000000000074';
UPDATE lessons SET title = 'Sampaikan Kritik Halus & Sanggahan Kuat', short_title = 'Sampaikan Kritik Halus & Sanggahan Kuat' WHERE id = 'd5100001-0000-4000-8000-000000000075';
UPDATE lessons SET title = 'Kupas Resensi Seni & Sejarah Berimbang', short_title = 'Kupas Resensi Seni & Sejarah Berimbang' WHERE id = 'd5100001-0000-4000-8000-000000000076';
UPDATE lessons SET title = 'Siap Bahas Humaniora & Kritik Halus', short_title = 'Siap Bahas Humaniora & Kritik Halus' WHERE id = 'd5100001-0000-4000-8000-000000000077';
UPDATE lessons SET title = 'Wacana Ekonomi Makro, Inflasi & Energi', short_title = 'Wacana Ekonomi Makro, Inflasi & Energi' WHERE id = 'd5100001-0000-4000-8000-000000000078';
UPDATE lessons SET title = 'Atur Urutan Keterangan & Fokus Kalimat', short_title = 'Atur Urutan Keterangan & Fokus Kalimat' WHERE id = 'd5100001-0000-4000-8000-000000000079';
UPDATE lessons SET title = 'Debat Kebijakan Ekonomi & Fokus Argumen', short_title = 'Debat Kebijakan Ekonomi & Fokus Argumen' WHERE id = 'd5100001-0000-4000-8000-000000000080';
UPDATE lessons SET title = 'Siap Bahas Ekonomi & Urutan Kalimat C1', short_title = 'Siap Bahas Ekonomi & Urutan Kalimat C1' WHERE id = 'd5100001-0000-4000-8000-000000000081';
UPDATE lessons SET title = 'Simulasi Kesiapan Bahasa Jerman C1', short_title = 'Simulasi Kesiapan Bahasa Jerman C1' WHERE id = 'd5100001-0000-4000-8000-000000000082';

-- 3. Unique contextual listening prompts (C1 U6-U99)
UPDATE exercises SET prompt = 'Dengarkan laporan mengenai kesuksesan tak terduga model baru terhadap rekor penjualan lama berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000501';
UPDATE exercises SET prompt = 'Dengarkan proyeksi mengenai hasil awal inisiatif diplomatik pada pekan depan berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000509';
UPDATE exercises SET prompt = 'Dengarkan ulasan kolom opini tentang bobot sinyal tersirat dalam penanganan krisis diplomatik berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000513';
UPDATE exercises SET prompt = 'Dengarkan peringatan strategis mengenai dampak jika perusahaan menunda investasi berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000518';
UPDATE exercises SET prompt = 'Dengarkan penilaian tim seleksi mengenai bobot pengalaman kepemimpinan pelamar berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000524';
UPDATE exercises SET prompt = 'Dengarkan nasihat metodologis tentang bahaya menarik kesimpulan terburu-buru dari survei kecil berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000533';
UPDATE exercises SET prompt = 'Dengarkan komentar akademik tentang dampak rumusan masalah yang kurang presisi berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000541';
UPDATE exercises SET prompt = 'Dengarkan pernyataan mengenai kontribusi pengolahan himpunan data besar bagi bidang riset baru berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000545';
UPDATE exercises SET prompt = 'Dengarkan catatan mengenai perlunya survei lanjutan sebelum menilai keberlanjutan hipotesis berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000550';
UPDATE exercises SET prompt = 'Dengarkan kesimpulan tentang kebutuhan studi tambahan untuk memperkuat tesis secara empiris berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000556';
UPDATE exercises SET prompt = 'Dengarkan penjelasan tim riset mengenai pemilihan pendekatan interdisipliner berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000565';
UPDATE exercises SET prompt = 'Dengarkan ketentuan metodologis mengenai pencatatan metode pengumpulan data sebelum studi jangka panjang dimulai:' WHERE id = 'd5200001-0000-4000-8000-000000000573';
UPDATE exercises SET prompt = 'Dengarkan ulasan tentang kekuatan bukti suatu studi berbasis observasi jangka panjang yang utuh berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000577';
UPDATE exercises SET prompt = 'Dengarkan tinjauan kritis terhadap kelemahan metodologis meskipun ukuran sampel studi tersebut besar:' WHERE id = 'd5200001-0000-4000-8000-000000000582';
UPDATE exercises SET prompt = 'Dengarkan pernyataan tentang ketergantungan daya bukti studi jangka panjang pada mutu sampel awal:' WHERE id = 'd5200001-0000-4000-8000-000000000588';
UPDATE exercises SET prompt = 'Dengarkan uraian sejarah sastra mengenai ciri khas era Romantisisme dibanding rasionalisme murni:' WHERE id = 'd5200001-0000-4000-8000-000000000597';
UPDATE exercises SET prompt = 'Dengarkan laporan kritik seni mengenai sambutan signifikan terhadap pameran terbaru berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000605';
UPDATE exercises SET prompt = 'Dengarkan pandangan berimbang mengenai cara menilai warisan Abad Pencerahan berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000609';
UPDATE exercises SET prompt = 'Dengarkan argumen kritik budaya terhadap sikap meremehkan seni modern secara pukul rata berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000614';
UPDATE exercises SET prompt = 'Dengarkan resensi sastra yang menegaskan nilai historis sebuah novel melampaui bacaan hiburan biasa:' WHERE id = 'd5200001-0000-4000-8000-000000000620';
UPDATE exercises SET prompt = 'Dengarkan berita ekonomi mengenai tanda-tanda mulai bergeraknya kembali konjungtur setelah dua kuartal lemah:' WHERE id = 'd5200001-0000-4000-8000-000000000629';
UPDATE exercises SET prompt = 'Dengarkan laporan parlemen mengenai pengesahan undang-undang setelah perdebatan panjang di Berlin berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000637';
UPDATE exercises SET prompt = 'Dengarkan argumen kebijakan mengenai ketepatan sasaran subsidi negara di masa inflasi tinggi:' WHERE id = 'd5200001-0000-4000-8000-000000000641';
UPDATE exercises SET prompt = 'Dengarkan ulasan kebijakan moneter yang menimbang dampak jangka pendek dan jangka panjang suku bunga tinggi:' WHERE id = 'd5200001-0000-4000-8000-000000000646';
UPDATE exercises SET prompt = 'Dengarkan tuntutan asosiasi mengenai kuota daur ulang wajib untuk memperkuat ekonomi sirkular:' WHERE id = 'd5200001-0000-4000-8000-000000000652';
UPDATE exercises SET prompt = 'Simulasi Hören Goethe C1 (1/2): Dengarkan pemaparan seorang ekonom tentang insentif politik dan tanggung jawab perusahaan:' WHERE id = 'd5200001-0000-4000-8000-000000000667';
UPDATE exercises SET prompt = 'Simulasi Hören Goethe C1 (2/2): Dengarkan penilaian akademis atas pendekatan baru yang hasil awalnya menjanjikan:' WHERE id = 'd5200001-0000-4000-8000-000000000668';

-- 4. Fill-blank clean prompts, pure-German sentence_template & full Indonesian translations
UPDATE exercises
SET prompt = 'Pilih idiom C1 yang bermakna ''menjadi faktor penentu akhir dalam keputusan'':',
    content = '{"options": ["den Ausschlag geben", "auf fruchtbaren Boden fallen", "auf der Strecke bleiben", "in den Schatten stellen"], "translation": "Dalam pemberian proyek besar tersebut, keandalan kamilah yang kemungkinan besar akan menjadi faktor penentu.", "sentence_template": "Bei der Vergabe des Großauftrags dürfte vor allem unsere Zuverlässigkeit [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000497';
UPDATE exercises
SET prompt = 'Pilih bentuk lampau idiom yang berarti ''disambut positif dan langsung membuahkan hasil'':',
    content = '{"options": ["in den Schatten gestellt", "auf fruchtbaren Boden gefallen", "auf der Strecke geblieben", "ins Gewicht gefallen"], "translation": "Inisiatif baru untuk pelatihan kerja di perusahaan itu disambut baik dan membuahkan hasil di kalangan karyawan.", "sentence_template": "Die neue Initiative für betriebliche Weiterbildung ist bei der Belegschaft [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000498';
UPDATE exercises
SET prompt = 'Pilih idiom yang berarti ''tertinggal atau terkorbankan'' di tengah prioritas bisnis:',
    content = '{"options": ["den Ausschlag geben", "ins Gewicht fallen", "auf fruchtbaren Boden fallen", "auf der Strecke bleiben"], "translation": "Dalam strategi yang semata-mata berorientasi keuntungan, perlindungan lingkungan tidak boleh terkorbankan.", "sentence_template": "Bei einer rein renditeorientierten Strategie darf der Umweltschutz nicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000499';
UPDATE exercises
SET prompt = 'Lengkapi idiom ''stark ... fallen'' yang berarti ''sangat berbobot atau menentukan'':',
    content = '{"options": ["ins Gewicht", "in den Schatten", "auf den Boden", "auf die Strecke"], "translation": "Di samping harga, aspek keberlanjutan juga sangat berbobot dalam tender publik.", "sentence_template": "Neben dem Preis fällt bei öffentlichen Ausschreibungen auch die Nachhaltigkeit stark [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000500';
UPDATE exercises
SET prompt = 'Lengkapi bentuk Perfekt idiom setelah ''hat ...'' yang menyatakan faktor tersebut ''telah menjadi penentu'':',
    content = '{"options": ["den Ausschlag gegeben", "in den Schatten gestellt", "auf der Strecke geblieben", "ins Gewicht gefallen"], "translation": "Pada akhirnya, kredibilitas pribadi kandidat itulah yang menjadi penentu dalam komite.", "sentence_template": "Letztlich hat die persönliche Glaubwürdigkeit der Kandidatin im Gremium [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000504';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu proyeksi tuntas di masa depan (''akan sudah kami selesaikan''):',
    content = '{"options": ["sind", "würden", "werden", "haben"], "translation": "Hingga akhir tahun nanti, kami akan sudah menyelesaikan restrukturisasi ini sepenuhnya.", "sentence_template": "Bis zum Jahresende [blank] wir die Umstrukturierung vollständig abgeschlossen haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000505';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu yang menyatakan dugaan kuat mengenai kejadian lampau (''pasti sudah membaca''):',
    content = '{"options": ["hat", "wird", "wurde", "ist"], "translation": "Menteri tersebut kemungkinan besar sudah membaca laporan itu.", "sentence_template": "Der Minister [blank] den Bericht wohl bereits gelesen haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000506';
UPDATE exercises
SET prompt = 'Karena kata kerja ''ankommen'' menggunakan ''sein'', pilih pelengkap frasa akhir yang tepat untuk menyatakan ''akan sudah tiba'':',
    content = '{"options": ["angekommen sein", "ankommen sein", "angekommen haben", "angekommen werden"], "translation": "Menjelang besok siang, delegasi tersebut pasti sudah tiba di Brussel.", "sentence_template": "Bis morgen Mittag wird die Delegation sicher in Brüssel [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000507';
UPDATE exercises
SET prompt = 'Lengkapi kalimat pasif proyeksi tuntas untuk subjek jamak ''alle Anträge'' (''akan sudah diperiksa''):',
    content = '{"options": ["werden", "wurden", "haben", "sind"], "translation": "Hingga dimulainya konferensi, seluruh permohonan akan sudah selesai diperiksa.", "sentence_template": "Bis zum Beginn der Konferenz [blank] alle Anträge geprüft worden sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000508';
UPDATE exercises
SET prompt = 'Pilih verba bantu dugaan lampau sebelum ''... entstanden sein'' untuk menyatakan sebab konflik masa lalu:',
    content = '{"options": ["wird", "hat", "wurde", "ist"], "translation": "Konflik tersebut dahulu kemungkinan besar muncul akibat sebuah kesalahpahaman.", "sentence_template": "Der Konflikt [blank] damals wohl aus einem Missverständnis entstanden sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000512';
UPDATE exercises
SET prompt = 'Pilih verba bantu jamak untuk memproyeksikan pencapaian sebelum akhir dekade:',
    content = '{"options": ["haben", "würden", "sind", "werden"], "translation": "\"Menjelang akhir dekade ini, energi terbarukan akan sudah sebagian besar menggantikan pembangkit fosil.\"", "sentence_template": "''Bis zum Ende des Jahrzehnts [blank] erneuerbare Energien fossile Kraftwerke weitgehend verdrängt haben.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000514';
UPDATE exercises
SET prompt = 'Pilih verba bantu dugaan kuat atas reaksi pemilih terhadap pidato kanselir yang baru berlangsung:',
    content = '{"options": ["hat", "ist", "wurde", "wird"], "translation": "\"Pidato kanselir tersebut kemungkinan besar disambut positif oleh banyak pemilih.\"", "sentence_template": "''Die Rede des Kanzlers [blank] bei vielen Wählern auf fruchtbaren Boden gefallen sein.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000515';
UPDATE exercises
SET prompt = 'Pilih idiom yang berarti usaha kecil jangan sampai ''tertinggal / terkorbankan'':',
    content = '{"options": ["den Ausschlag geben", "auf der Strecke bleiben", "auf fruchtbaren Boden fallen", "ins Gewicht fallen"], "translation": "\"Kita harus mencegah agar usaha-usaha kecil tidak tertinggal dalam transisi ini.\"", "sentence_template": "''Wir müssen verhindern, dass kleine Betriebe bei dieser Wende [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000519';
UPDATE exercises
SET prompt = 'Pilih bentuk tunggal kata kerja bantu proyeksi tuntas untuk subjek ''der Vorstand'':',
    content = '{"options": ["ist", "wurde", "wird", "hat"], "translation": "Hingga rapat umum pemegang saham berikutnya, direksi akan sudah mengevaluasi seluruh indikator kinerja.", "sentence_template": "Bis zur nächsten Hauptversammlung [blank] der Vorstand sämtliche Kennzahlen ausgewertet haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000521';
UPDATE exercises
SET prompt = 'Lengkapi dugaan kuat tentang rekan yang pergi berakhir pekan menggunakan bentuk ''Partizip II + sein'':',
    content = '{"options": ["gefahren haben", "gefahren sein", "gefahren werden", "fahren sein"], "translation": "Dia tidak membalas email kita — dia kemungkinan besar sudah berangkat menikmati akhir pekan.", "sentence_template": "Er antwortet nicht auf unsere E-Mail — er wird wohl schon ins Wochenende [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000522';
UPDATE exercises
SET prompt = 'Lengkapi frasa bentuk lampau yang berarti usulannya ''disambut positif'' oleh komite:',
    content = '{"options": ["auf die Strecke", "ins Gewicht", "auf fruchtbaren Boden", "in den Schatten"], "translation": "Usulan-usulan konstruktifnya langsung disambut dengan sangat baik di dalam komite.", "sentence_template": "Seine konstruktiven Vorschläge fielen im Gremium sofort [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000523';
UPDATE exercises
SET prompt = 'Lengkapi idiom yang bermakna riset baru ini ''jauh mengungguli'' pendekatan sebelumnya:',
    content = '{"options": ["in den Schatten", "auf die Strecke", "auf fruchtbaren Boden", "ins Gewicht"], "translation": "Capaian riset baru tersebut dengan jelas melampaui dan membayangi pendekatan-pendekatan sebelumnya.", "sentence_template": "Die neue Forschungsleistung stellt bisherige Ansätze klar [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000527';
UPDATE exercises
SET prompt = 'Pilih idiom yang berarti daerah pedesaan berisiko ''tertinggal'' secara ekonomi tanpa dukungan terarah:',
    content = '{"options": ["den Ausschlag geben", "ins Gewicht fallen", "in den Schatten stellen", "auf der Strecke bleiben"], "translation": "Tanpa dukungan yang terarah, wilayah pedesaan dapat tertinggal secara ekonomi.", "sentence_template": "Ohne gezielte Förderung könnten ländliche Regionen wirtschaftlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000528';
UPDATE exercises
SET prompt = 'Pilih kolokasi ilmiah baku untuk ''mengajukan tesis'' pada bagian awal esai:',
    content = '{"options": ["Studie durchführen", "Daten auswerten", "Schlüsse ziehen", "These aufstellen"], "translation": "Pada bagian awal sebuah esai ilmiah, seseorang sebaiknya mengajukan tesis yang dirumuskan secara jelas.", "sentence_template": "Zu Beginn eines wissenschaftlichen Essays sollte man eine klar formulierte [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000529';
UPDATE exercises
SET prompt = 'Pilih kolokasi akademik yang bermakna ''mengemukakan bukti pendukung'':',
    content = '{"options": ["Daten auswerten", "Studie durchführen", "Beleg anführen", "These aufstellen"], "translation": "Untuk menopang sebuah pernyataan, seseorang harus mengemukakan setidaknya satu bukti yang kuat.", "sentence_template": "Um eine Behauptung zu stützen, muss man mindestens einen belastbaren [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000530';
UPDATE exercises
SET prompt = 'Pilih kolokasi kata benda dan verba untuk ''melaksanakan sebuah studi'':',
    content = '{"options": ["Schlüsse ziehen", "Studie durchführen", "These aufstellen", "Beleg anführen"], "translation": "Lembaga tersebut akan melaksanakan sebuah studi yang representatif pada tahun mendatang.", "sentence_template": "Das Institut wird im kommenden Jahr eine repräsentative [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000531';
UPDATE exercises
SET prompt = 'Lengkapi kalimat setelah ''begannen wir, die ...'' dengan frasa berinfinitif ''mengolah dan mengevaluasi data'':',
    content = '{"options": ["Schlüsse zu ziehen", "Daten auszuwerten", "These aufzustellen", "Beleg anzuführen"], "translation": "Setelah mengumpulkan seluruh kuesioner, kami mulai mengolah dan mengevaluasi datanya.", "sentence_template": "Nachdem wir alle Fragebögen gesammelt hatten, begannen wir, die [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000532';
UPDATE exercises
SET prompt = 'Pilih kata benda jamak pasangan dari ''ziehen aus'' (''kesimpulan apa yang dapat ditarik''):',
    content = '{"options": ["Schlüsse", "Belege", "Studien", "Thesen"], "translation": "Kesimpulan apa saja yang dapat ditarik dari rangkaian pengukuran baru tersebut untuk diterapkan dalam praktik?", "sentence_template": "Welche [blank] lassen sich aus den neuen Messreihen für die Praxis ziehen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000536';
UPDATE exercises
SET prompt = 'Pilih kata penunjuk pembuka kalimat ketika anak kalimat subjek (''dass ...'') berdiri di bagian belakang:',
    content = '{"options": ["Darauf", "Es", "Das", "Daran"], "translation": "Sangat menarik dicatat bahwa studi tersebut menyingkap keterkaitan-keterkaitan yang sama sekali baru.", "sentence_template": "[blank] ist bemerkenswert, dass die Studie völlig neue Zusammenhänge aufzeigt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000537';
UPDATE exercises
SET prompt = 'Ketika anak kalimat subjek berdiri di posisi pertama, hilangkan ''es'' dan langsung pilih kata kerja yang tepat:',
    content = '{"options": ["das steht", "steht", "es steht", "steht es"], "translation": "Bahwa data tersebut telah dievaluasi dengan bersih berada di luar keraguan.", "sentence_template": "Dass die Daten sauber ausgewertet wurden, [blank] außer Zweifel."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000538';
UPDATE exercises
SET prompt = 'Pilih penunjuk ''da(r)-'' yang berpasangan dengan kata kerja ''achten auf'' sebelum anak kalimat ''dass ...'':',
    content = '{"options": ["darauf", "davon", "daran", "dafür"], "translation": "Penilai memperhatikan dengan ketat agar seluruh sumber dikutip secara benar.", "sentence_template": "Die Gutachterin achtet streng [blank], dass alle Quellen korrekt zitiert werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000539';
UPDATE exercises
SET prompt = 'Pilih penunjuk preposisional yang diminta kata kerja ''abhängen von'' sebelum klausa ''wie ...'':',
    content = '{"options": ["darauf", "darüber", "daran", "davon"], "translation": "Daya bukti temuan sangat bergantung pada bagaimana sampel penelitian dipilih.", "sentence_template": "Die Aussagekraft hängt maßgeblich [blank] ab, wie die Stichprobe gewählt wurde."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000540';
UPDATE exercises
SET prompt = 'Pilih kata penunjuk yang tepat pasangan dari ''beitragen zu'' sebelum klausa tujuan:',
    content = '{"options": ["dazu", "daran", "darauf", "davon"], "translation": "Penemuan ini berkontribusi besar membantu memahami fenomena tersebut dengan lebih baik.", "sentence_template": "Diese Entdeckung trägt entscheidend [blank] bei, das Phänomen besser zu verstehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000544';
UPDATE exercises
SET prompt = 'Pilih kata penunjuk pasangan ''ankommen auf'' dalam kutipan diskusi metodologi berikut:',
    content = '{"options": ["daran", "dazu", "darauf", "davon"], "translation": "\"Yang terpenting adalah apakah hasil penelitian tersebut dapat direplikasi kembali.\"", "sentence_template": "''Es kommt vor allem [blank] an, ob die Ergebnisse reproduzierbar sind.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000546';
UPDATE exercises
SET prompt = 'Karena anak kalimat subjek berada di awal, pilih verba V2 langsung tanpa menyisipkan ''es'':',
    content = '{"options": ["es erhöht", "erhöht es", "das erhöht", "erhöht"], "translation": "\"Bahwa studi ini dilaksanakan dalam kondisi nyata meningkatkan kredibilitasnya.\"", "sentence_template": "''Dass die Studie unter realistischen Bedingungen durchgeführt wurde, [blank] ihre Glaubwürdigkeit.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000547';
UPDATE exercises
SET prompt = 'Pilih kata penunjuk yang berpasangan dengan ''achten auf'' agar tidak menyamakan korelasi dengan kausalitas:',
    content = '{"options": ["davon", "darüber", "daran", "darauf"], "translation": "\"Kita harus berhati-hati agar tidak mencampuradukkan korelasi dengan hubungan sebab-akibat.\"", "sentence_template": "''Wir müssen [blank] achten, Korrelation nicht mit Kausalität zu verwechseln.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000551';
UPDATE exercises
SET prompt = 'Pilih kata kerja posisi kedua tanpa kata penunjuk ''es'' ketika klausa ''Dass ...'' mendahului:',
    content = '{"options": ["es überzeugte", "überzeugte", "das überzeugte", "überzeugte es"], "translation": "Bahwa dia mengemukakan bukti-bukti yang meyakinkan langsung meyakinkan komisi penguji.", "sentence_template": "Dass er überzeugende Belege anführte, [blank] die Prüfungskommission sofort."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000553';
UPDATE exercises
SET prompt = 'Lengkapi kalimat bergantung ''hängt ... ab'' dengan kata penunjuk dari preposisi ''von'':',
    content = '{"options": ["daran", "dazu", "davon", "darauf"], "translation": "Kualitas karya tulis itu bergantung pada seberapa cermat data diolah dan dievaluasi.", "sentence_template": "Die Qualität der Arbeit hängt [blank] ab, wie sorgfältig die Daten ausgewertet werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000554';
UPDATE exercises
SET prompt = 'Pilih kata penunjuk pasangan dari kata kerja ''warnt vor'' sebelum klausa infinitif:',
    content = '{"options": ["davor", "davon", "daran", "darauf"], "translation": "Peneliti tersebut memperingatkan agar tidak menarik kesimpulan terburu-buru dari angka sementara.", "sentence_template": "Die Forscherin warnt [blank], voreilige Schlüsse aus vorläufigen Zahlen zu ziehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000555';
UPDATE exercises
SET prompt = 'Lengkapi bentuk Perfekt kolokasi ''mengajukan tesis'' sesudah kata benda feminin ''eine provokante'':',
    content = '{"options": ["Schlüsse geführt", "Beleg gezogen", "Studie ausgewertet", "These aufgestellt"], "translation": "Dalam disertasinya, ia mengajukan sebuah tesis yang menggugah pikiran dan memperkuatnya dengan bahan arsip.", "sentence_template": "In ihrer Dissertation hat sie eine provokante [blank] und mit Archivmaterial untermauert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000559';
UPDATE exercises
SET prompt = 'Pilih kata penunjuk yang berpasangan dengan ''interessiert sein an'' dalam kalimat berikut:',
    content = '{"options": ["daran", "davon", "darauf", "dazu"], "translation": "Kami tertarik untuk menguji metode tersebut pada ukuran sampel yang lebih besar.", "sentence_template": "Wir sind [blank] interessiert, die Methode an einer größeren Stichprobe zu testen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000560';
UPDATE exercises
SET prompt = 'Pilih istilah Jerman untuk ''sampel penelitian'' yang mewakili populasi keseluruhan:',
    content = '{"options": ["Kausalität", "Herangehensweise", "Langzeitstudie", "Stichprobe"], "translation": "Sampel penelitian yang representatif sangat menentukan agar hasil studi dapat diterapkan pada populasi umum.", "sentence_template": "Eine repräsentative [blank] ist entscheidend, damit Studienergebnisse auf die Gesamtbevölkerung übertragbar sind."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000561';
UPDATE exercises
SET prompt = 'Pilih istilah untuk ''studi jangka panjang'' yang mengamati dampak dalam rentang beberapa tahun:',
    content = '{"options": ["Langzeitstudie", "Aussagekraft", "Kausalität", "Stichprobe"], "translation": "Hanya sebuah studi jangka panjang selama beberapa tahun yang menunjukkan apakah dampaknya benar-benar bertahan.", "sentence_template": "Nur eine [blank] über mehrere Jahre zeigt, ob der Effekt tatsächlich dauerhaft anhält."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000562';
UPDATE exercises
SET prompt = 'Pilih kata benda yang bermakna ''hubungan sebab-akibat'' yang harus dibedakan dari korelasi statistik:',
    content = '{"options": ["Stichprobe", "Aussagekraft", "Herangehensweise", "Kausalität"], "translation": "Keterkaitan statistik semata sama sekali belum membuktikan adanya hubungan sebab-akibat yang nyata.", "sentence_template": "Ein bloßer statistischer Zusammenhang beweist noch lange keine echte [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000563';
UPDATE exercises
SET prompt = 'Pilih istilah ilmiah untuk ''daya bukti atau signifikansi'' suatu survei penelitian:',
    content = '{"options": ["Stichprobe", "Kausalität", "Langzeitstudie", "Aussagekraft"], "translation": "Akibat kekurangan metodologis, survei ini sayangnya hanya memiliki daya bukti yang rendah.", "sentence_template": "Aufgrund methodischer Mängel besitzt diese Erhebung leider nur geringe [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000564';
UPDATE exercises
SET prompt = 'Lengkapi pola perbandingan bertingkat berikut dengan kata benda untuk ''sampel penelitian'' (''Je größer ... die ...''):',
    content = '{"options": ["Kausalität", "Langzeitstudie", "Stichprobe", "Herangehensweise"], "translation": "Semakin besar dan beragam sampel penelitiannya, semakin andal pula hasil estimasi yang diperoleh.", "sentence_template": "Je größer und vielfältiger die [blank] ist, desto verlässlicher fallen die Schätzungen aus."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000568';
UPDATE exercises
SET prompt = 'Gabungkan ''Forschung'' dan ''Ergebnis'' memakai huruf sambung ''-s-'' serta artikel dari kata terakhir:',
    content = '{"options": ["das Forschungergebnis", "der Forschungsergebnis", "die Forschungsergebnis", "das Forschungsergebnis"], "translation": "Gabungan kata benda yang tepat dari ''Forschung'' (penelitian) dan ''Ergebnis'' (hasil) adalah ''das Forschungsergebnis''.", "sentence_template": "Die korrekte Zusammensetzung aus ‚Forschung‘ und ‚Ergebnis‘ lautet [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000569';
UPDATE exercises
SET prompt = 'Ubahlah kata sifat ''nachhaltig'' (''berkelanjutan'') menjadi kata benda feminin berakhiran ''-keit'':',
    content = '{"options": ["die Nachhaltigheit", "die Nachhaltigkeit", "der Nachhaltigkeit", "das Nachhaltigung"], "translation": "Bentuk kata benda yang tepat dari kata sifat ''nachhaltig'' (berkelanjutan) adalah ''die Nachhaltigkeit'' (keberlanjutan).", "sentence_template": "Das Substantiv zum Adjektiv ‚nachhaltig‘ lautet korrekt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000570';
UPDATE exercises
SET prompt = 'Bentuk kata sifat majemuk untuk ''mampu bersaing'' dengan menyisipkan ''-s-'' antara ''Wettbewerb'' dan ''-fähig'':',
    content = '{"options": ["wettbewerbsfähig", "wettbewerbbar", "wettbewerblich", "wettbewerbfähig"], "translation": "Kata sifat yang tepat untuk menyatakan ''mampu bersaing'' (berdaya saing) adalah ''wettbewerbsfähig''.", "sentence_template": "Das passende Adjektiv aus ‚Wettbewerb‘ und ‚-fähig‘ lautet [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000571';
UPDATE exercises
SET prompt = 'Pilih kata benda netral dengan awalan ''miss-'' yang menyatakan ''kesalahpahaman'':',
    content = '{"options": ["die Missverständnis", "das Missverständnis", "das Unverständnis", "das Nichtverständnis"], "translation": "Bentuk kata benda dengan awalan ''miss-'' untuk arti ''kesalahpahaman'' adalah ''das Missverständnis''.", "sentence_template": "Die Substantivbildung mit dem Präfix ‚miss-‘ zu ‚Verständnis‘ heißt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000572';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-los'' yang berarti ''tanpa hasil'' (padanan resmi dari ''ohne Ergebnis''):',
    content = '{"options": ["unergebnis", "ergebnisarm", "ergebnisfrei", "ergebnislos"], "translation": "Bentuk kata sifat ringkas yang sepadan dengan ''ohne Ergebnis'' (tanpa hasil) adalah ''ergebnislos''.", "sentence_template": "Die kompakte Adjektivform für ‚ohne Ergebnis‘ endet auf ‚-los‘ und lautet [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000576';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-los'' yang bermakna dokumentasi ''lengkap tanpa celah'':',
    content = '{"options": ["fraglose", "bedeutungslose", "lückenlose", "ergebnislose"], "translation": "\"Dokumentasi yang utuh tanpa celah memungkinkan peneliti lain memverifikasi data tersebut.\"", "sentence_template": "''Eine [blank] Dokumentation ermöglicht anderen Forschenden die Überprüfung der Daten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000578';
UPDATE exercises
SET prompt = 'Pilih nomina turunan dari ''übertragbar'' yang berarti ''keterterapan hasil ke konteks negara lain'':',
    content = '{"options": ["Übertragungsfähig", "Übertragbarkeit", "Übertragung", "Übertragenheit"], "translation": "\"Meskipun demikian, keterterapan hasil studi tersebut ke negara-negara lain masih terbatas.\"", "sentence_template": "''Die [blank] der Ergebnisse auf andere Länder ist jedoch begrenzt.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000579';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-fähig'' yang bermakna sistem kesehatan yang ''siap bertahan di masa depan'':',
    content = '{"options": ["zukunftsfähiges", "zukünftigkeit", "zukunftbares", "zukunftsloses"], "translation": "\"Sistem kesehatan yang tangguh menghadapi masa depan membutuhkan langkah preventif, bukan sekadar kuratif.\"", "sentence_template": "''Ein [blank] Gesundheitssystem braucht präventive statt nur kurative Maßnahmen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000583';
UPDATE exercises
SET prompt = 'Ubah kata sifat ''vergleichbar'' menjadi kata benda feminin berakhiran ''-keit'' (''keterbandingan''):',
    content = '{"options": ["die Vergleichbarheit", "das Vergleichung", "der Vergleichbarkeit", "die Vergleichbarkeit"], "translation": "Kata benda yang benar turunan dari kata sifat ''vergleichbar'' (dapat dibandingkan) adalah ''die Vergleichbarkeit''.", "sentence_template": "Das korrekte Substantiv zum Adjektiv ‚vergleichbar‘ heißt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000585';
UPDATE exercises
SET prompt = 'Gabungkan ''Bildung'' dan ''System'' memakai bunyi sambung ''-s-'' dan artikel netral kata terakhir:',
    content = '{"options": ["das Bildungsystem", "der Bildungssystem", "das Bildungssystem", "die Bildungssystem"], "translation": "Gabungan kata benda ''Bildung'' (pendidikan) dan ''System'' (sistem) yang tepat adalah ''das Bildungssystem''.", "sentence_template": "Die korrekte Zusammensetzung aus ‚Bildung‘ und ‚System‘ lautet [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000586';
UPDATE exercises
SET prompt = 'Pilih istilah ilmiah untuk ''hubungan sebab-akibat'' yang perlu dibuktikan dengan eksperimen terkontrol:',
    content = '{"options": ["Kausalität", "Herangehensweise", "Langzeitstudie", "Stichprobe"], "translation": "Untuk membuktikan hubungan sebab-akibat yang nyata, diperlukan eksperimen yang terkontrol.", "sentence_template": "Um eine echte [blank] nachzuweisen, sind kontrollierte Experimente erforderlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000587';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-wert'' yang bermakna studi tersebut ''layak dibaca'':',
    content = '{"options": ["leselos", "lesbar", "lesenswert", "lesefähig"], "translation": "Sebuah studi yang memang bernilai dan layak untuk dibaca disebut ''lesenswert''.", "sentence_template": "Eine Studie, die es wert ist, gelesen zu werden, nennt man [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000591';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat sesudah ''Wegen der zu kleinen'' (''karena ukuran sampel yang terlalu kecil''):',
    content = '{"options": ["Kausalität", "Aussagekraft", "Herangehensweise", "Stichprobe"], "translation": "Karena sampel yang terlalu kecil, perbedaan yang signifikan secara statistik tidak dapat dipastikan.", "sentence_template": "Wegen der zu kleinen [blank] ließen sich keine statistisch signifikanten Unterschiede feststellen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000592';
UPDATE exercises
SET prompt = 'Pilih istilah sejarah Eropa abad ke-18 yang berarti ''Abad Pencerahan'':',
    content = '{"options": ["Epoche", "Aufklärung", "Strömung", "Ästhetik"], "translation": "Abad Pencerahan pada abad ke-18 menempatkan akal budi, ilmu pengetahuan, dan kebebasan individu sebagai pusatnya.", "sentence_template": "Die [blank] des 18. Jahrhunderts stellte Vernunft, Wissenschaft und individuelle Freiheit in den Mittelpunkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000593';
UPDATE exercises
SET prompt = 'Pilih kata benda netral sesudah ''zum schützenswerten'' yang berarti ''warisan budaya'':',
    content = '{"options": ["Epoche", "Ästhetik", "Strömung", "Kulturerbe"], "translation": "Kawasan kota tua bersejarah termasuk dalam warisan budaya yang patut dilindungi dari suatu wilayah.", "sentence_template": "Historische Altstädte gehören zum schützenswerten [blank] einer gesamten Region."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000594';
UPDATE exercises
SET prompt = 'Pilih istilah seni dan filsafat yang bermakna ''aliran pemikiran atau gerakan seni'':',
    content = '{"options": ["Strömung", "Aufklärung", "Kulturerbe", "Epoche"], "translation": "Setiap aliran seni sering kali bereaksi secara kritis terhadap cita-cita dominan pendahulunya.", "sentence_template": "Jede künstlerische [blank] reagiert oft kritisch auf die vorherrschenden Ideale ihrer Vorgänger."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000595';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk prinsip keindahan atau ''estetika'' dalam debat arsitektur:',
    content = '{"options": ["Epoche", "Kulturerbe", "Ästhetik", "Aufklärung"], "translation": "Dalam perdebatan arsitektur, efisiensi fungsional dan estetika yang tak lekang oleh waktu sering kali berbenturan.", "sentence_template": "In der Architekturdebatte prallen funktionale Effizienz und zeitlose [blank] häufig aufeinander."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000596';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat sesudah ''Welche historische'' untuk menanyakan ''era atau zaman sejarah'':',
    content = '{"options": ["Ästhetik", "Aufklärung", "Kulturerbe", "Epoche"], "translation": "Era sejarah manakah yang paling membekas membentuk sastra Eropa modern?", "sentence_template": "Welche historische [blank] hat die moderne europäische Literatur am nachhaltigsten geprägt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000600';
UPDATE exercises
SET prompt = 'Pilih kata sanggahan tegas bergaya akademik yang bermakna ''sama sekali tidak'':',
    content = '{"options": ["keineswegs", "etwa", "wenig", "kaum"], "translation": "Tafsiran ini sama sekali tidak sejelas seperti yang sering diklaim.", "sentence_template": "Diese Interpretation ist [blank] so eindeutig, wie häufig behauptet wird."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000601';
UPDATE exercises
SET prompt = 'Pilih ungkapan negasi ganda halus untuk menyatakan pengaruh era tersebut ''cukup signifikan'' (= durchaus bedeutend):',
    content = '{"options": ["nicht unbedeutend", "kaum unbedeutend", "nicht bedeutend", "völlig unbedeutend"], "translation": "Pengaruh era tersebut terhadap masa kini tidaklah kecil (artinya cukup signifikan).", "sentence_template": "Der Einfluss dieser Epoche auf die Gegenwart ist [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000602';
UPDATE exercises
SET prompt = 'Pilih penanda kehati-hatian ilmiah yang bermakna ''hampir tidak'':',
    content = '{"options": ["nichts", "keineswegs", "kaum", "niemals"], "translation": "Tanpa memahami konteks sejarahnya, karya tersebut hampir tidak dapat dipahami secara utuh.", "sentence_template": "Ohne Kenntnis des historischen Kontexts lässt sich das Werk [blank] vollständig erfassen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000603';
UPDATE exercises
SET prompt = 'Pilih kata penolakan tegas untuk melengkapi pasangan ''ist ... bloß ..., sondern ...'' (''sama sekali bukan''):',
    content = '{"options": ["kaum", "selten", "keinesfalls", "etwas"], "translation": "Bangunan itu sama sekali bukan sekadar gedung fungsional biasa, melainkan sebuah simbol budaya.", "sentence_template": "Das Bauwerk ist [blank] bloß ein funktionaler Zweckbau, sondern ein kulturelles Symbol."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000604';
UPDATE exercises
SET prompt = 'Pilih kata keterangan pelunak positif yang bermakna ''cukup / memang masuk akal'':',
    content = '{"options": ["keineswegs", "nirgends", "durchaus", "niemals"], "translation": "Tesis tersebut tampak cukup masuk akal, namun tetap membutuhkan pembedaan konteks sejarah.", "sentence_template": "Die These erscheint [blank] plausibel, bedarf jedoch historischer Differenzierung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000608';
UPDATE exercises
SET prompt = 'Lengkapi resensi seni berikut dengan penegas sanggahan sebelum '', sondern überrascht...'':',
    content = '{"options": ["kaum", "beinahe", "gewissermaßen", "keineswegs"], "translation": "\"Pementasan itu sama sekali tidak terkesan kuno, melainkan mengejutkan lewat rujukan modernnya.\"", "sentence_template": "''Die Inszenierung wirkt [blank] veraltet, sondern überrascht durch moderne Bezüge.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000610';
UPDATE exercises
SET prompt = 'Pilih kata keterangan yang berarti hanya meyakinkan ''secara terbatas / bersyarat'':',
    content = '{"options": ["völlig", "unbedingt", "bedingt", "keinesfalls"], "translation": "\"Penafsiran ini memang orisinal, namun hanya meyakinkan saya secara terbatas.\"", "sentence_template": "''Diese Deutung ist zwar originell, überzeugt mich jedoch nur [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000611';
UPDATE exercises
SET prompt = 'Pilih kata negasi tegas yang mempertegas kontras ''... über Nacht, sondern über mehrere Jahrzehnte'':',
    content = '{"options": ["kaum", "durchaus", "lediglich", "keinesfalls"], "translation": "\"Perubahan tersebut sama sekali tidak terjadi dalam semalam, melainkan berlangsung selama beberapa dekade.\"", "sentence_template": "''Der Wandel vollzog sich [blank] über Nacht, sondern über mehrere Jahrzehnte.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000615';
UPDATE exercises
SET prompt = 'Pilih ungkapan negasi halus yang bermakna arti museum itu ''sangat besar / tak boleh diremehkan'':',
    content = '{"options": ["kaum zu bemerken", "nicht vorhanden", "nicht zu unterschätzen", "völlig unbedeutend"], "translation": "Arti penting museum ini bagi kota tersebut sama sekali tidak boleh diremehkan.", "sentence_template": "Die Bedeutung dieses Museums für die Stadt ist [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000617';
UPDATE exercises
SET prompt = 'Pilih kata pelunak klaim yang menyatakan kondisi sumber ''hampir tidak'' memungkinkan kesimpulan pasti:',
    content = '{"options": ["kaum", "niemals", "keinesfalls", "nirgendwo"], "translation": "Ketersediaan sumber hampir tidak memungkinkan penarikan kesimpulan yang pasti tentang waktu penciptaannya.", "sentence_template": "Die Quellenlage lässt [blank] einen eindeutigen Schluss über die genaue Entstehungszeit zu."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000618';
UPDATE exercises
SET prompt = 'Pilih bentuk kasus Genitiv yang tepat sesudah ''des immateriellen'' untuk ''warisan budaya'':',
    content = '{"options": ["Kulturerbes", "Ästhetik", "Aufklärung", "Epoche"], "translation": "UNESCO berkomitmen di seluruh dunia untuk melindungi warisan budaya takbenda.", "sentence_template": "Die UNESCO setzt sich weltweit für den Schutz des immateriellen [blank] ein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000619';
UPDATE exercises
SET prompt = 'Pilih kata sanggahan formal yang berarti perkembangan tersebut ''sama sekali tidak'' terduga oleh orang sezaman:',
    content = '{"options": ["durchaus", "bedingt", "etwa", "keineswegs"], "translation": "Perkembangan tersebut sama sekali tidak dapat diperkirakan oleh masyarakat pada zamannya.", "sentence_template": "Diese Entwicklung war für die Zeitgenossen [blank] absehbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000623';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk ''aliran budaya'' dalam sejarah arsitektur Republik Weimar:',
    content = '{"options": ["Kulturerbe", "Aufklärung", "Strömung", "Ästhetik"], "translation": "Aliran budaya manakah yang sangat membekas membentuk arsitektur Republik Weimar?", "sentence_template": "Welche kulturelle [blank] prägte die Architektur der Weimarer Republik maßgeblich?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000624';
UPDATE exercises
SET prompt = 'Pilih istilah ekonomi makro Jerman untuk kenaikan harga umum yang menggerus daya beli (''inflasi''):',
    content = '{"options": ["Inflation", "Konjunktur", "Kreislaufwirtschaft", "Subvention"], "translation": "Inflasi yang bertahan tinggi mengurangi daya beli rumah tangga secara nyata.", "sentence_template": "Eine anhaltend hohe [blank] verringert die Kaufkraft der privaten Haushalte spürbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000625';
UPDATE exercises
SET prompt = 'Pilih istilah sistem ekonomi berkelanjutan di mana bahan baku digunakan berulang (''ekonomi sirkular''):',
    content = '{"options": ["Konjunktur", "Kreislaufwirtschaft", "Subvention", "Inflation"], "translation": "Dalam ekonomi sirkular, bahan baku dimanfaatkan ulang selama mungkin alih-alih dibuang setelah sekali pakai.", "sentence_template": "In der [blank] werden Rohstoffe möglichst lange wiederverwendet statt nach einmaligem Gebrauch entsorgt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000626';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin yang merujuk pada ''transformasi struktural ekonomi'' bekas wilayah batu bara:',
    content = '{"options": ["Inflation", "Subvention", "Strukturwandel", "Konjunktur"], "translation": "Transformasi struktural yang mendalam di bekas wilayah pertambangan batu bara menuntut investasi terarah pada sektor masa depan.", "sentence_template": "Der tiefgreifende [blank] in ehemaligen Kohleregionen erfordert gezielte Investitionen in Zukunftsbranchen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000627';
UPDATE exercises
SET prompt = 'Pilih bentuk jamak kata benda untuk ''subsidi pemerintah'' yang menyertai kata sifat ''staatliche'':',
    content = '{"options": ["Inflationen", "Konjunkturen", "Kreislaufwirtschaften", "Subventionen"], "translation": "Para ekonom sering berdebat mengenai apakah subsidi pemerintah mendorong inovasi atau justru mendistorsi persaingan.", "sentence_template": "Ökonomen streiten häufig darüber, ob staatliche [blank] Innovationen fördern oder den Wettbewerb verzerren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000628';
UPDATE exercises
SET prompt = 'Lengkapi kalimat kebijakan moneter bank sentral tentang menaikkan suku bunga demi meredam laju kenaikan harga:',
    content = '{"options": ["Subvention", "Konjunktur", "Inflation", "Kreislaufwirtschaft"], "translation": "Bank sentral menaikkan suku bunga acuan guna meredam inflasi yang terus meningkat.", "sentence_template": "Die Zentralbank erhöhte den Leitzins, um die steigende [blank] einzudämmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000632';
UPDATE exercises
SET prompt = 'Susun keterangan di tengah kalimat sesuai urutan baku Jerman: Waktu – Sebab – Cara – Tempat:',
    content = '{"options": ["in Berlin überraschend wegen der schwachen Konjunktur gestern", "überraschend gestern in Berlin wegen der schwachen Konjunktur", "wegen der schwachen Konjunktur in Berlin gestern überraschend", "gestern wegen der schwachen Konjunktur überraschend in Berlin"], "translation": "Pemerintah kemarin secara mengejutkan di Berlin memutuskan paket stimulus baru karena situasi ekonomi yang lemah.", "sentence_template": "Die Regierung hat [blank] ein neues Förderpaket beschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000633';
UPDATE exercises
SET prompt = 'Ketika kedua objek berupa pronomina persona (Akkusativ + Dativ), pilih urutan yang benar:',
    content = '{"options": ["uns sie", "ihnen es", "uns es", "sie uns"], "translation": "Kementerian telah menjanjikannya (subsidi itu) kepada kami tepat waktu.", "sentence_template": "Das Ministerium hat [blank] rechtzeitig zugesagt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000634';
UPDATE exercises
SET prompt = 'Ketika kedua objek berupa kata benda, letakkan objek Dativ sebelum ''gezielte Subventionen'' (Akkusativ):',
    content = '{"options": ["die Unternehmen jungen", "junge Unternehmen", "gezielte Subventionen jungen Unternehmen", "jungen Unternehmen"], "translation": "Negara memberikan subsidi yang terarah kepada perusahaan-perusahaan muda.", "sentence_template": "Der Staat gewährt [blank] gezielte Subventionen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000635';
UPDATE exercises
SET prompt = 'Sesuai prinsip alur informasi Thema–Rhema dalam bahasa Jerman, tentukan letak informasi baru (Rhema):',
    content = '{"options": ["tengah-tengah antara artikel dan kata benda", "sebelum pronomina subjek di klausa utama", "posisi pertama tepat sebelum kata kerja V2", "akhir Mittelfeld sebelum verba akhir"], "translation": "Dalam struktur kalimat netral bahasa Jerman, informasi baru (Rhema) biasanya ditempatkan di bagian akhir bidang tengah kalimat tepat sebelum kata kerja penutup.", "sentence_template": "Die neue Information (Rhema) steht in einem neutralen deutschen Satz meist am [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000636';
UPDATE exercises
SET prompt = 'Perhatikan aturan urutan satu pronomina dengan satu nomina (pronomina selalu mendahului nomina):',
    content = '{"options": ["es den Journalisten", "ihm das Konzept nicht", "den Journalisten es", "dem Konzept es"], "translation": "Juru bicara tersebut telah menjelaskannya secara rinci kepada para jurnalis.", "sentence_template": "Der Sprecher hat [blank] ausführlich erläutert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000640';
UPDATE exercises
SET prompt = 'Pilih frasa preposisi yang menempati posisi pertama sebelum verba ''ist'' untuk menata sudut pandang argumen:',
    content = '{"options": ["Es aus ökonomischer Sicht", "Weil aus ökonomischer Sicht", "Dass aus ökonomischer Sicht", "Aus ökonomischer Sicht"], "translation": "\"Dari sudut pandang ekonomi, sangatlah penting untuk mengatur ekonomi sirkular secara seragam di seluruh Eropa.\"", "sentence_template": "''[blank] ist es entscheidend, die Kreislaufwirtschaft europaweit einheitlich zu regulieren.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000642';
UPDATE exercises
SET prompt = 'Lengkapi deretan keterangan alami di tengah kalimat dengan urutan Waktu – Sebab – Tempat:',
    content = '{"options": ["in München aufgrund aktueller Exportzahlen heute Morgen", "aufgrund aktueller Exportzahlen in München heute Morgen", "in München heute Morgen aufgrund aktueller Exportzahlen", "heute Morgen aufgrund aktueller Exportzahlen in München"], "translation": "Lembaga tersebut pagi ini di München merilis proyeksi konjungtur terbaru berdasarkan angka ekspor terkini.", "sentence_template": "Das Institut hat [blank] neue Konjunkturprognosen veröffentlicht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000643';
UPDATE exercises
SET prompt = 'Lengkapi penekanan fokus akhir dalam pola kontras ''Nicht ..., sondern vor allem ...'' (''keberlanjutan''):',
    content = '{"options": ["Inflation", "Nachhaltigkeit", "Subvention", "Konjunktur"], "translation": "\"Bukan besaran dana bantuannya semata, melainkan terutama keberlanjutannyalah yang menentukan keberhasilan.\"", "sentence_template": "''Nicht die Höhe der Fördermittel allein, sondern vor allem ihre [blank] entscheidet über den Erfolg.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000647';
UPDATE exercises
SET prompt = 'Urutkan empat keterangan secara alami sesuai kaidah Waktu – Sebab – Cara – Tempat:',
    content = '{"options": ["in Berlin gestern mit großem Ernst wegen der angespannten Lage", "mit großem Ernst in Berlin gestern wegen der angespannten Lage", "wegen der angespannten Lage in Berlin gestern mit großem Ernst", "gestern wegen der angespannten Lage mit großem Ernst in Berlin"], "translation": "Dewan pakar ekonomi kemarin memaparkan laporan tahunannya dengan penuh kesungguhan di Berlin mengingat situasi yang tegang.", "sentence_template": "Der Sachverständigenrat hat [blank] sein Jahresgutachten vorgestellt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000649';
UPDATE exercises
SET prompt = 'Pilih urutan dua pronomina objek yang tepat (Akkusativ ''es'' lebih dulu daripada Dativ ''ihnen''):',
    content = '{"options": ["ihnen es", "dem Parlament es", "es ihnen", "sie ihm"], "translation": "Komisi telah memeriksa laporan penilaian tersebut dan akan menyampaikannya kepada mereka besok.", "sentence_template": "Die Kommission hat das Gutachten geprüft und wird [blank] morgen übermitteln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000650';
UPDATE exercises
SET prompt = 'Pilih istilah ekonomi yang tepat setelah ''der industrielle'' (''transformasi struktural industri''):',
    content = '{"options": ["Inflation", "Strukturwandel", "Subvention", "Konjunktur"], "translation": "Tanpa pendampingan yang terarah, transformasi struktural industri dapat memicu hilangnya lapangan kerja di tingkat daerah.", "sentence_template": "Ohne gezielte Begleitung kann der industrielle [blank] zu regionalen Arbeitsplatzverlusten führen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000651';
UPDATE exercises
SET prompt = 'Lengkapi frasa ''Nach Monaten hoher ...'' dengan istilah kenaikan harga umum (''inflasi''):',
    content = '{"options": ["Konjunktur", "Subvention", "Kreislaufwirtschaft", "Inflation"], "translation": "Setelah berbulan-bulan mengalami inflasi tinggi, harga barang konsumen berangsur-angsur kembali normal.", "sentence_template": "Nach Monaten hoher [blank] normalisieren sich die Verbraucherpreise allmählich wieder."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000655';
UPDATE exercises
SET prompt = 'Pilih frasa fokus di posisi awal kalimat sebelum verba posisi kedua ''sind'':',
    content = '{"options": ["Dass in dieser Einschätzung", "Es in dieser Einschätzung", "In dieser Einschätzung", "Weil in dieser Einschätzung"], "translation": "Dalam penilaian ini, hampir semua lembaga riset ekonomi sepakat.", "sentence_template": "[blank] sind sich fast alle Wirtschaftsinstitute einig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000656';
UPDATE exercises
SET prompt = '[Lesen / Indirekte Rede] Pilih bentuk pelaporan netral orang ketiga tunggal untuk kata kerja ''erfüllen'':',
    content = '{"options": ["erfüllt", "erfüllte", "erfüllen", "erfülle"], "translation": "Penilai menekankan bahwa rancangan yang diajukan memenuhi seluruh kriteria kelayakan etis.", "sentence_template": "Die Gutachterin betonte, der vorliegende Entwurf [blank] sämtliche Kriterien der ethischen Vertretbarkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000657';
UPDATE exercises
SET prompt = '[Sprachbausteine] Pilih bentuk atribut partisip pasif diperluas untuk kata benda feminin tunggal ''Langzeitstudie'':',
    content = '{"options": ["durchführende", "durchgeführt", "durchgeführten", "durchgeführte"], "translation": "Studi jangka panjang yang dilaksanakan bersama oleh beberapa lembaga Eropa itu menghasilkan data perintis.", "sentence_template": "Die von mehreren europäischen Instituten gemeinsam [blank] Langzeitstudie liefert wegweisende Daten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000658';
UPDATE exercises
SET prompt = '[Sprachbausteine] Bentuk sifat kewajiban pasif dari verba terpisah ''umsetzen'' untuk ''Umstrukturierung'' yang harus dijalankan:',
    content = '{"options": ["umsetzende", "zu umsetzende", "umgesetzte", "umzusetzende"], "translation": "Restrukturisasi yang harus dilaksanakan paling lambat akhir kuartal tersebut saat ini sedang dikoordinasikan dengan dewan pekerja.", "sentence_template": "Die bis zum Quartalsende [blank] Umstrukturierung wird derzeit mit dem Betriebsrat abgestimmt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000659';
UPDATE exercises
SET prompt = '[Lesen / Wissenschaftssprache] Pilih preposisi Genitiv di awal kalimat yang berarti ''karena ketiadaan data pembanding'':',
    content = '{"options": ["Mangels", "Mittels", "Anhand", "Gemäß"], "translation": "Karena ketiadaan data pembanding yang kuat, hipotesis tersebut untuk sementara belum dapat dikonfirmasi secara final.", "sentence_template": "[blank] belastbarer Vergleichsdaten lässt sich die Hypothese vorerst nicht endgültig bestätigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000660';
UPDATE exercises
SET prompt = '[Schreiben / Diskurs] Pilih kata sambung penguat alasan yang berarti ''terlebih lagi karena'':',
    content = '{"options": ["zumal", "indem", "wenngleich", "obgleich"], "translation": "Langkah tersebut patut disambut baik, terlebih lagi karena ia memperkuat kesetaraan kesempatan sosial secara terarah.", "sentence_template": "Die Maßnahme ist zu begrüßen, [blank] sie die soziale Chancengleichheit gezielt stärkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000661';
UPDATE exercises
SET prompt = '[Sprachbausteine] Pilih kata kerja bantu jamak untuk memperkirakan kesepakatan yang akan telah disahkan:',
    content = '{"options": ["haben", "würden", "sind", "werden"], "translation": "Menjelang penutupan konferensi, para delegasi kemungkinan sudah mengesahkan pernyataan bersama.", "sentence_template": "Bis zum Abschluss der Konferenz [blank] die Delegationen wohl eine gemeinsame Erklärung verabschiedet haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000662';
UPDATE exercises
SET prompt = '[Schreiben / Syntax] Karena anak kalimat subjek menempati posisi pertama, langsung pilih kata kerja V2 tanpa ''es'':',
    content = '{"options": ["es steht", "steht", "das steht", "steht es"], "translation": "Bahwa sampel yang representatif sangatlah mutlak tidak lagi dipertanyakan dalam metodologi penelitian.", "sentence_template": "Dass eine repräsentative Stichprobe unerlässlich ist, [blank] in der Methodik außer Frage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000663';
UPDATE exercises
SET prompt = '[Sprachbausteine] Pilih kata penunjuk pasangan dari ''abhängt ... ab'' sebelum anak kalimat ''ob ...'':',
    content = '{"options": ["dazu", "davon", "darauf", "daran"], "translation": "Keberhasilan proyek tersebut sangat bergantung pada apakah semua pihak berkomunikasi secara transparan.", "sentence_template": "Der Erfolg des Projekts hängt maßgeblich [blank] ab, ob alle Beteiligten transparent kommunizieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000664';
UPDATE exercises
SET prompt = '[Wortbildung] Pilih bentuk kata benda feminin yang diturunkan dari kata sifat ''nachvollziehbar'':',
    content = '{"options": ["Nachvollziehbarheit", "Nachvollziehung", "Nachvollziehfähigkeit", "Nachvollziehbarkeit"], "translation": "Bentuk kata benda dari kata sifat ''nachvollziehbar'' (dapat diikuti logikanya) adalah ''die Nachvollziehbarkeit'' (keterlacakan logika).", "sentence_template": "Das korrekte Substantiv zum Adjektiv ‚nachvollziehbar‘ lautet die [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000665';
UPDATE exercises
SET prompt = '[Lesen / Hedging] Pilih penegas sanggahan halus sebelum ''unbedeutend'' (''sama sekali tidak sepele''):',
    content = '{"options": ["kaum", "lediglich", "etwa", "keineswegs"], "translation": "Kontribusi penulis tersebut sama sekali tidak sepele, namun tetap memerlukan penempatan konteks secara kritis.", "sentence_template": "Der Beitrag des Autors ist [blank] unbedeutend, bedarf jedoch einer kritischen Einordnung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000666';

-- 5. Fix U7 L2 #6 sentence_builder target_translation ('daran')
UPDATE exercises
SET prompt = 'Susun kalimat dengan kata penunjuk ''daran'': ''Saya ragu apakah kesimpulan ini dapat dipertahankan secara ilmiah.''',
    content = '{"romaji": "/ɪç ˈtsvaɪ̯flə daˈʁan ɔp ˈdiːzɐ ʃlʊs ˈvɪsn̩ʃaftlɪç ˈhaltbaːɐ̯ ɪst/", "tokens": ["Schluss", "ob", "wissenschaftlich", "haltbar", "zweifle", "ist.", "daran,", "Ich", "dieser"], "target_translation": "Saya ragu apakah kesimpulan ini dapat dipertahankan secara ilmiah."}'::jsonb,
    correct_answer = '["Ich", "zweifle", "daran,", "ob", "dieser", "Schluss", "wissenschaftlich", "haltbar", "ist."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000542';
UPDATE exercises
SET prompt = 'Susun kalimat: ''Bank sentral menurunkan suku bunga tahun ini untuk menghidupkan kembali perekonomian.''',
    content = '{"romaji": "/diː tsɛnˈtʁaːlˌbaŋk ˈzɛŋktə ɪn ˈdiːzm̩ jaːɐ̯ diː ˈtsɪnzn̩ ʊm diː kɔnjʊŋkˈtuːɐ̯ tsuː bəˈleːbn̩/", "tokens": ["beleben.", "Die Zentralbank", "zu", "in diesem Jahr", "die Zinsen,", "senkte", "die Konjunktur", "um"], "target_translation": "Bank sentral menurunkan suku bunga tahun ini untuk menghidupkan kembali perekonomian."}'::jsonb,
    correct_answer = '["Die Zentralbank", "senkte", "in diesem Jahr", "die Zinsen,", "um", "die Konjunktur", "zu", "beleben."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000653';

COMMIT;
