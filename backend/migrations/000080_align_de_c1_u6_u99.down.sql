-- Revert migration 000080: Restore original German C1 Stage 2 units, lessons, and exercises (Units 6-10 + Unit 99)
BEGIN;

UPDATE units
SET title = 'Idiom Media, Kepemimpinan & Diplomasi: Futur II',
    description = 'Idiom berkelas tinggi dari kolom opini Süddeutsche Zeitung, Zeit, dan rapat direksi. Fokus pola tata bahasa: Menyatakan tindakan yang akan sudah tuntas pada titik waktu depan, atau dugaan kuat tentang kejadian masa lampau.'
WHERE id = 'd5000001-0000-4000-8000-000000000017';

UPDATE units
SET title = 'Kolokasi Akademik & Penulisan Riset: Klausa Subjek & Objek serta Korrelat ''es'' / ''da(r)-''',
    description = 'Pasangan kata baku jurnal ilmiah Jerman (Wissenschaftssprache) untuk esai Goethe C1. Fokus pola tata bahasa: Menggunakan seluruh anak kalimat sebagai subjek/objek dengan pengelolaan kata penunjuk (Korrelat) ''es'' atau ''da(r)-'' yang akurat.'
WHERE id = 'd5000001-0000-4000-8000-000000000018';

UPDATE units
SET title = 'Metodologi Riset & Sintesis Goethe: Wortbildung',
    description = 'Kosakata metodologi penelitian, validitas sampel, dan evaluasi argumen pada Goethe C1 & TestDaF. Fokus pola tata bahasa: Membedah dan membentuk kata majemuk panjang khas bahasa Jerman serta sufiks derivasi untuk memperkaya kosakata C1.'
WHERE id = 'd5000001-0000-4000-8000-000000000019';

UPDATE units
SET title = 'Seni, Sejarah & Humaniora Goethe: Negasi Bertingkat, Litotes & Hedging Akademik',
    description = 'Kosakata esai budaya, sejarah Eropa, arsitektur, dan sastra pada soal bacaan Goethe C1. Fokus pola tata bahasa: Mengekspresikan kritik ilmiah yang terukur, kehati-hatian epistemik (hedging), dan penyangkalan halus.'
WHERE id = 'd5000001-0000-4000-8000-000000000020';

UPDATE units
SET title = 'Ekonomi Makro, Energi & Kebijakan: Urutan Kalimat Lanjut',
    description = 'Kosakata tingkat C1 untuk wacana ekonomi Eropa, keberlanjutan industri, dan kebijakan publik. Fokus pola tata bahasa: Mengatur urutan keterangan di tengah kalimat (Mittelfeld) dan menaruh informasi baru (Rhema) di posisi fokus akhir.'
WHERE id = 'd5000001-0000-4000-8000-000000000021';

UPDATE units
SET title = 'Ujian Simulasi Kesiapan Goethe C1 (CEFR C1)',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat C1.'
WHERE id = 'd5000001-0000-4000-8000-000000000022';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Idiom Media, Kepemimpinan & Diplomasi', short_title = 'Kosakata U6 C1' WHERE id = 'd5100001-0000-4000-8000-000000000062';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Futur II: Dugaan Masa Lalu & Penyelesaian di Masa Depan', short_title = 'Pola U6 C1' WHERE id = 'd5100001-0000-4000-8000-000000000063';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Idiom Media, Kepemimpinan & Diplomasi', short_title = 'Praktik U6 C1' WHERE id = 'd5100001-0000-4000-8000-000000000064';
UPDATE lessons SET title = 'Tes Akhir Unit 6 (C1): Futur II', short_title = 'Tes Akhir Unit 6' WHERE id = 'd5100001-0000-4000-8000-000000000065';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kolokasi Akademik & Penulisan Riset', short_title = 'Kosakata U7 C1' WHERE id = 'd5100001-0000-4000-8000-000000000066';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Klausa Subjek & Objek (Subjekt-/Objektsätze & Korrelat ''es'' / ''darauf'')', short_title = 'Pola U7 C1' WHERE id = 'd5100001-0000-4000-8000-000000000067';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Kolokasi Akademik & Penulisan Riset', short_title = 'Praktik U7 C1' WHERE id = 'd5100001-0000-4000-8000-000000000068';
UPDATE lessons SET title = 'Tes Akhir Unit 7 (C1): Klausa Subjek & Objek (Subjekt-/Objektsätze & Korrelat ''es'' / ''darauf'')', short_title = 'Tes Akhir Unit 7' WHERE id = 'd5100001-0000-4000-8000-000000000069';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Metodologi Riset & Sintesis Goethe', short_title = 'Kosakata U8 C1' WHERE id = 'd5100001-0000-4000-8000-000000000070';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Wortbildung — Kata Majemuk & Sufiks Akademik (-ung, -keit, -fähig)', short_title = 'Pola U8 C1' WHERE id = 'd5100001-0000-4000-8000-000000000071';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Metodologi Riset & Sintesis Goethe', short_title = 'Praktik U8 C1' WHERE id = 'd5100001-0000-4000-8000-000000000072';
UPDATE lessons SET title = 'Tes Akhir Unit 8 (C1): Wortbildung', short_title = 'Tes Akhir Unit 8' WHERE id = 'd5100001-0000-4000-8000-000000000073';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Seni, Sejarah & Humaniora Goethe', short_title = 'Kosakata U9 C1' WHERE id = 'd5100001-0000-4000-8000-000000000074';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Negasi Bertingkat, Litotes & Hedging Akademik (keineswegs, kaum, durchaus)', short_title = 'Pola U9 C1' WHERE id = 'd5100001-0000-4000-8000-000000000075';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Seni, Sejarah & Humaniora Goethe', short_title = 'Praktik U9 C1' WHERE id = 'd5100001-0000-4000-8000-000000000076';
UPDATE lessons SET title = 'Tes Akhir Unit 9 (C1): Negasi Bertingkat, Litotes & Hedging Akademik (keineswegs, kaum, durchaus)', short_title = 'Tes Akhir Unit 9' WHERE id = 'd5100001-0000-4000-8000-000000000077';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Ekonomi Makro, Energi & Kebijakan', short_title = 'Kosakata U10 C1' WHERE id = 'd5100001-0000-4000-8000-000000000078';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Urutan Kalimat Lanjut: Tekamolo & Fokus Informasi (Thema–Rhema)', short_title = 'Pola U10 C1' WHERE id = 'd5100001-0000-4000-8000-000000000079';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Ekonomi Makro, Energi & Kebijakan', short_title = 'Praktik U10 C1' WHERE id = 'd5100001-0000-4000-8000-000000000080';
UPDATE lessons SET title = 'Tes Akhir Unit 10 (C1): Urutan Kalimat Lanjut', short_title = 'Tes Akhir Unit 10' WHERE id = 'd5100001-0000-4000-8000-000000000081';
UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman C1', short_title = 'Ujian Siap C1' WHERE id = 'd5100001-0000-4000-8000-000000000082';

UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000501';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000509';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000513';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000518';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000524';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000533';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000541';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000545';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000550';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000556';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000565';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000573';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000577';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000582';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000588';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000597';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000605';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000609';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000614';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000620';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000629';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000637';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000641';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000646';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000652';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000667';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000668';

UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menjadi faktor penentu).',
    content = '{"options": ["den Ausschlag geben", "auf fruchtbaren Boden fallen", "auf der Strecke bleiben", "in den Schatten stellen"], "translation": "Menjadi faktor penentu", "sentence_template": "Bei der Vergabe des Großauftrags dürfte vor allem unsere Zuverlässigkeit [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000497';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Disambut positif & berbuah hasil).',
    content = '{"options": ["in den Schatten gestellt", "auf fruchtbaren Boden gefallen", "auf der Strecke geblieben", "ins Gewicht gefallen"], "translation": "Disambut positif & berbuah hasil", "sentence_template": "Die neue Initiative für betriebliche Weiterbildung ist bei der Belegschaft [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000498';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tertinggal / terkorbankan).',
    content = '{"options": ["den Ausschlag geben", "ins Gewicht fallen", "auf fruchtbaren Boden fallen", "auf der Strecke bleiben"], "translation": "Tertinggal / terkorbankan", "sentence_template": "Bei einer rein renditeorientierten Strategie darf der Umweltschutz nicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000499';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berbobot / sangat menentukan).',
    content = '{"options": ["ins Gewicht", "in den Schatten", "auf den Boden", "auf die Strecke"], "translation": "Berbobot / sangat menentukan", "sentence_template": "Neben dem Preis fällt bei öffentlichen Ausschreibungen auch die Nachhaltigkeit stark [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000500';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menjadi penentu (Perfekt)).',
    content = '{"options": ["den Ausschlag gegeben", "in den Schatten gestellt", "auf der Strecke geblieben", "ins Gewicht gefallen"], "translation": "Menjadi penentu (Perfekt)", "sentence_template": "Letztlich hat die persönliche Glaubwürdigkeit der Kandidatin im Gremium [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000504';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (werden + Partizip II + haben).',
    content = '{"options": ["sind", "würden", "werden", "haben"], "translation": "werden + Partizip II + haben", "sentence_template": "Futur II (penyelesaian di masa depan): Bis zum Jahresende [blank] wir die Umstrukturierung vollständig abgeschlossen haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000505';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dugaan masa lalu (Futur II)).',
    content = '{"options": ["hat", "wird", "wurde", "ist"], "translation": "Dugaan masa lalu (Futur II)", "sentence_template": "Futur II (dugaan kuat tentang masa lalu): Der Minister [blank] den Bericht wohl bereits gelesen haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000506';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II + sein (ankommen)).',
    content = '{"options": ["angekommen sein", "ankommen sein", "angekommen haben", "angekommen werden"], "translation": "Partizip II + sein (ankommen)", "sentence_template": "Futur II dengan ''sein'': Bis morgen Mittag wird die Delegation sicher in Brüssel [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000507';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Futur II Passiv (plural)).',
    content = '{"options": ["werden", "wurden", "haben", "sind"], "translation": "Futur II Passiv (plural)", "sentence_template": "Futur II Passiv (selesai pasif): Bis zum Beginn der Konferenz [blank] alle Anträge geprüft worden sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000508';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Futur II dugaan (entstehen)).',
    content = '{"options": ["wird", "hat", "wurde", "ist"], "translation": "Futur II dugaan (entstehen)", "sentence_template": "Dugaan lampau (verba perubahan keadaan): Der Konflikt [blank] damals wohl aus einem Missverständnis entstanden sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000512';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Futur II (plural)).',
    content = '{"options": ["haben", "würden", "sind", "werden"], "translation": "Futur II (plural)", "sentence_template": "Proyeksi strategis: ''Bis zum Ende des Jahrzehnts [blank] erneuerbare Energien fossile Kraftwerke weitgehend verdrängt haben.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000514';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dugaan lampau (Futur II)).',
    content = '{"options": ["hat", "ist", "wurde", "wird"], "translation": "Dugaan lampau (Futur II)", "sentence_template": "Menilai reaksi publik: ''Die Rede des Kanzlers [blank] bei vielen Wählern auf fruchtbaren Boden gefallen sein.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000515';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tertinggal / terkorbankan).',
    content = '{"options": ["den Ausschlag geben", "auf der Strecke bleiben", "auf fruchtbaren Boden fallen", "ins Gewicht fallen"], "translation": "Tertinggal / terkorbankan", "sentence_template": "Menghindari dampak sosial: ''Wir müssen verhindern, dass kleine Betriebe bei dieser Wende [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000519';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Futur II (3. Sg.)).',
    content = '{"options": ["ist", "wurde", "wird", "hat"], "translation": "Futur II (3. Sg.)", "sentence_template": "Bis zur nächsten Hauptversammlung [blank] der Vorstand sämtliche Kennzahlen ausgewertet haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000521';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II + sein).',
    content = '{"options": ["gefahren haben", "gefahren sein", "gefahren werden", "fahren sein"], "translation": "Partizip II + sein", "sentence_template": "Er antwortet nicht auf unsere E-Mail — er wird wohl schon ins Wochenende [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000522';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Disambut positif).',
    content = '{"options": ["auf die Strecke", "ins Gewicht", "auf fruchtbaren Boden", "in den Schatten"], "translation": "Disambut positif", "sentence_template": "Seine konstruktiven Vorschläge fielen im Gremium sofort [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000523';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengungguli jauh).',
    content = '{"options": ["in den Schatten", "auf die Strecke", "auf fruchtbaren Boden", "ins Gewicht"], "translation": "Mengungguli jauh", "sentence_template": "Die neue Forschungsleistung stellt bisherige Ansätze klar [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000527';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tertinggal).',
    content = '{"options": ["den Ausschlag geben", "ins Gewicht fallen", "in den Schatten stellen", "auf der Strecke bleiben"], "translation": "Tertinggal", "sentence_template": "Ohne gezielte Förderung könnten ländliche Regionen wirtschaftlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000528';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengajukan tesis).',
    content = '{"options": ["Studie durchführen", "Daten auswerten", "Schlüsse ziehen", "These aufstellen"], "translation": "Mengajukan tesis", "sentence_template": "Zu Beginn eines wissenschaftlichen Essays sollte man eine klar formulierte [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000529';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengemukakan bukti).',
    content = '{"options": ["Daten auswerten", "Studie durchführen", "Beleg anführen", "These aufstellen"], "translation": "Mengemukakan bukti", "sentence_template": "Um eine Behauptung zu stützen, muss man mindestens einen belastbaren [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000530';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Melaksanakan studi).',
    content = '{"options": ["Schlüsse ziehen", "Studie durchführen", "These aufstellen", "Beleg anführen"], "translation": "Melaksanakan studi", "sentence_template": "Das Institut wird im kommenden Jahr eine repräsentative [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000531';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengevaluasi data (dengan zu)).',
    content = '{"options": ["Schlüsse zu ziehen", "Daten auszuwerten", "These aufzustellen", "Beleg anzuführen"], "translation": "Mengevaluasi data (dengan zu)", "sentence_template": "Nachdem wir alle Fragebögen gesammelt hatten, begannen wir, die [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000532';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesimpulan (jamak)).',
    content = '{"options": ["Schlüsse", "Belege", "Studien", "Thesen"], "translation": "Kesimpulan (jamak)", "sentence_template": "Welche [blank] lassen sich aus den neuen Messreihen für die Praxis ziehen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000536';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat subjek di posisi 1).',
    content = '{"options": ["Darauf", "Es", "Das", "Daran"], "translation": "Korrelat subjek di posisi 1", "sentence_template": "Korrelat ''es'' pada Subjektsatz: [blank] ist bemerkenswert, dass die Studie völlig neue Zusammenhänge aufzeigt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000537';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba V2 langsung (tanpa ''es'')).',
    content = '{"options": ["das steht", "steht", "es steht", "steht es"], "translation": "Verba V2 langsung (tanpa ''es'')", "sentence_template": "Tanpa Korrelat ''es'' saat Subjektsatz di depan: Dass die Daten sauber ausgewertet wurden, [blank] außer Zweifel."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000538';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''achten auf'').',
    content = '{"options": ["darauf", "davon", "daran", "dafür"], "translation": "Korrelat dari ''achten auf''", "sentence_template": "Korrelat ''da(r)-'' dengan ''achten auf'': Die Gutachterin achtet streng [blank], dass alle Quellen korrekt zitiert werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000539';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''abhängen von'').',
    content = '{"options": ["darauf", "darüber", "daran", "davon"], "translation": "Korrelat dari ''abhängen von''", "sentence_template": "Korrelat ''da(r)-'' dengan ''abhängen von'': Die Aussagekraft hängt maßgeblich [blank] ab, wie die Stichprobe gewählt wurde."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000540';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''beitragen zu'').',
    content = '{"options": ["dazu", "daran", "darauf", "davon"], "translation": "Korrelat dari ''beitragen zu''", "sentence_template": "Korrelat dengan ''beitragen zu'': Diese Entdeckung trägt entscheidend [blank] bei, das Phänomen besser zu verstehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000544';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''ankommen auf'').',
    content = '{"options": ["daran", "dazu", "darauf", "davon"], "translation": "Korrelat dari ''ankommen auf''", "sentence_template": "Diskusi metodologi: ''Es kommt vor allem [blank] an, ob die Ergebnisse reproduzierbar sind.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000546';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba V2 tanpa ''es'').',
    content = '{"options": ["es erhöht", "erhöht es", "das erhöht", "erhöht"], "translation": "Verba V2 tanpa ''es''", "sentence_template": "Mengemukakan temuan: ''Dass die Studie unter realistischen Bedingungen durchgeführt wurde, [blank] ihre Glaubwürdigkeit.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000547';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''achten auf'').',
    content = '{"options": ["davon", "darüber", "daran", "darauf"], "translation": "Korrelat dari ''achten auf''", "sentence_template": "Menghindari kesalahan logika: ''Wir müssen [blank] achten, Korrelation nicht mit Kausalität zu verwechseln.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000551';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba V2 tanpa Korrelat ''es'').',
    content = '{"options": ["es überzeugte", "überzeugte", "das überzeugte", "überzeugte es"], "translation": "Verba V2 tanpa Korrelat ''es''", "sentence_template": "Korrelat ''es'' wajib hilang di posisi 1: Dass er überzeugende Belege anführte, [blank] die Prüfungskommission sofort."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000553';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''abhängen von'').',
    content = '{"options": ["daran", "dazu", "davon", "darauf"], "translation": "Korrelat dari ''abhängen von''", "sentence_template": "Die Qualität der Arbeit hängt [blank] ab, wie sorgfältig die Daten ausgewertet werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000554';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''warnen vor'').',
    content = '{"options": ["davor", "davon", "daran", "darauf"], "translation": "Korrelat dari ''warnen vor''", "sentence_template": "Die Forscherin warnt [blank], voreilige Schlüsse aus vorläufigen Zahlen zu ziehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000555';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengajukan tesis (Perfekt)).',
    content = '{"options": ["Schlüsse geführt", "Beleg gezogen", "Studie ausgewertet", "These aufgestellt"], "translation": "Mengajukan tesis (Perfekt)", "sentence_template": "In ihrer Dissertation hat sie eine provokante [blank] und mit Archivmaterial untermauert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000559';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari ''interessiert sein an'').',
    content = '{"options": ["daran", "davon", "darauf", "dazu"], "translation": "Korrelat dari ''interessiert sein an''", "sentence_template": "Wir sind [blank] interessiert, die Methode an einer größeren Stichprobe zu testen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000560';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sampel penelitian).',
    content = '{"options": ["Kausalität", "Herangehensweise", "Langzeitstudie", "Stichprobe"], "translation": "Sampel penelitian", "sentence_template": "Eine repräsentative [blank] ist entscheidend, damit Studienergebnisse auf die Gesamtbevölkerung übertragbar sind."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000561';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Studi jangka panjang).',
    content = '{"options": ["Langzeitstudie", "Aussagekraft", "Kausalität", "Stichprobe"], "translation": "Studi jangka panjang", "sentence_template": "Nur eine [blank] über mehrere Jahre zeigt, ob der Effekt tatsächlich dauerhaft anhält."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000562';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Hubungan sebab-akibat).',
    content = '{"options": ["Stichprobe", "Aussagekraft", "Herangehensweise", "Kausalität"], "translation": "Hubungan sebab-akibat", "sentence_template": "Ein bloßer statistischer Zusammenhang beweist noch lange keine echte [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000563';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Daya bukti / signifikansi).',
    content = '{"options": ["Stichprobe", "Kausalität", "Langzeitstudie", "Aussagekraft"], "translation": "Daya bukti / signifikansi", "sentence_template": "Aufgrund methodischer Mängel besitzt diese Erhebung leider nur geringe [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000564';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sampel penelitian).',
    content = '{"options": ["Kausalität", "Langzeitstudie", "Stichprobe", "Herangehensweise"], "translation": "Sampel penelitian", "sentence_template": "Je größer und vielfältiger die [blank] ist, desto verlässlicher fallen die Schätzungen aus."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000568';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Fugen-s + genus kata terakhir).',
    content = '{"options": ["das Forschungergebnis", "der Forschungsergebnis", "die Forschungsergebnis", "das Forschungsergebnis"], "translation": "Fugen-s + genus kata terakhir", "sentence_template": "Wortbildung (Fugen-s): Gabungan ''Forschung'' + ''Ergebnis'' menjadi [blank] (hasil penelitian)."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000569';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nomina dari ''nachhaltig'').',
    content = '{"options": ["die Nachhaltigheit", "die Nachhaltigkeit", "der Nachhaltigkeit", "das Nachhaltigung"], "translation": "Nomina dari ''nachhaltig''", "sentence_template": "Wortbildung (sufiks ''-keit''): Bentuk nomina dari adjektiva ''nachhaltig'' (berkelanjutan) adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000570';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mampu bersaing).',
    content = '{"options": ["wettbewerbsfähig", "wettbewerbbar", "wettbewerblich", "wettbewerbfähig"], "translation": "Mampu bersaing", "sentence_template": "Wortbildung (sufiks ''-fähig''): Kata sifat untuk ''mampu bersaing'' (Wettbewerb + fähig) adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000571';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Salah paham (prefiks miss-)).',
    content = '{"options": ["die Missverständnis", "das Missverständnis", "das Unverständnis", "das Nichtverständnis"], "translation": "Salah paham (prefiks miss-)", "sentence_template": "Wortbildung (prefiks negasi ''miss-''): Bentuk kata benda untuk ''kesalahpahaman'' dari ''Verständnis'' adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000572';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tanpa hasil (-los)).',
    content = '{"options": ["unergebnis", "ergebnisarm", "ergebnisfrei", "ergebnislos"], "translation": "Tanpa hasil (-los)", "sentence_template": "Wortbildung (sufiks ''-los''): Padanan formal untuk ''ohne Ergebnis'' (tanpa hasil) adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000576';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tanpa celah (-los)).',
    content = '{"options": ["fraglose", "bedeutungslose", "lückenlose", "ergebnislose"], "translation": "Tanpa celah (-los)", "sentence_template": "Evaluasi metodologi: ''Eine [blank] Dokumentation ermöglicht anderen Forschenden die Überprüfung der Daten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000578';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat diterapkan ke konteks lain (-barkeit)).',
    content = '{"options": ["Übertragungsfähig", "Übertragbarkeit", "Übertragung", "Übertragenheit"], "translation": "Dapat diterapkan ke konteks lain (-barkeit)", "sentence_template": "Membahas validitas: ''Die [blank] der Ergebnisse auf andere Länder ist jedoch begrenzt.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000579';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Siap menghadapi masa depan (-fähig)).',
    content = '{"options": ["zukunftsfähiges", "zukünftigkeit", "zukunftbares", "zukunftsloses"], "translation": "Siap menghadapi masa depan (-fähig)", "sentence_template": "Menilai kelayakan jangka panjang: ''Ein [blank] Gesundheitssystem braucht präventive statt nur kurative Maßnahmen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000583';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nomina dari ''vergleichbar'').',
    content = '{"options": ["die Vergleichbarheit", "das Vergleichung", "der Vergleichbarkeit", "die Vergleichbarkeit"], "translation": "Nomina dari ''vergleichbar''", "sentence_template": "Bentuk nomina dari ''vergleichbar'' (dapat dibandingkan) adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000585';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Fugen-s + genus System).',
    content = '{"options": ["das Bildungsystem", "der Bildungssystem", "das Bildungssystem", "die Bildungssystem"], "translation": "Fugen-s + genus System", "sentence_template": "Gabungan ''Bildung'' + ''System'' dengan Fugen-s yang benar adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000586';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sebab-akibat).',
    content = '{"options": ["Kausalität", "Herangehensweise", "Langzeitstudie", "Stichprobe"], "translation": "Sebab-akibat", "sentence_template": "Um eine echte [blank] nachzuweisen, sind kontrollierte Experimente erforderlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000587';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Layak dibaca (-wert)).',
    content = '{"options": ["leselos", "lesbar", "lesenswert", "lesefähig"], "translation": "Layak dibaca (-wert)", "sentence_template": "Sufiks ''-wert'' (layak untuk): Eine Studie, die es wert ist, gelesen zu werden, nennt man [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000591';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sampel penelitian).',
    content = '{"options": ["Kausalität", "Aussagekraft", "Herangehensweise", "Stichprobe"], "translation": "Sampel penelitian", "sentence_template": "Wegen der zu kleinen [blank] ließen sich keine statistisch signifikanten Unterschiede feststellen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000592';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Abad Pencerahan).',
    content = '{"options": ["Epoche", "Aufklärung", "Strömung", "Ästhetik"], "translation": "Abad Pencerahan", "sentence_template": "Die [blank] des 18. Jahrhunderts stellte Vernunft, Wissenschaft und individuelle Freiheit in den Mittelpunkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000593';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Warisan budaya).',
    content = '{"options": ["Epoche", "Ästhetik", "Strömung", "Kulturerbe"], "translation": "Warisan budaya", "sentence_template": "Historische Altstädte gehören zum schützenswerten [blank] einer gesamten Region."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000594';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Aliran pemikiran/seni).',
    content = '{"options": ["Strömung", "Aufklärung", "Kulturerbe", "Epoche"], "translation": "Aliran pemikiran/seni", "sentence_template": "Jede künstlerische [blank] reagiert oft kritisch auf die vorherrschenden Ideale ihrer Vorgänger."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000595';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Estetika).',
    content = '{"options": ["Epoche", "Kulturerbe", "Ästhetik", "Aufklärung"], "translation": "Estetika", "sentence_template": "In der Architekturdebatte prallen funktionale Effizienz und zeitlose [blank] häufig aufeinander."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000596';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Era sejarah).',
    content = '{"options": ["Ästhetik", "Aufklärung", "Kulturerbe", "Epoche"], "translation": "Era sejarah", "sentence_template": "Welche historische [blank] hat die moderne europäische Literatur am nachhaltigsten geprägt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000600';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sama sekali tidak (formal)).',
    content = '{"options": ["keineswegs", "etwa", "wenig", "kaum"], "translation": "Sama sekali tidak (formal)", "sentence_template": "Negasi tegas akademis (sama sekali tidak): Diese Interpretation ist [blank] so eindeutig, wie häufig behauptet wird."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000601';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Litotes (cukup signifikan)).',
    content = '{"options": ["nicht unbedeutend", "kaum unbedeutend", "nicht bedeutend", "völlig unbedeutend"], "translation": "Litotes (cukup signifikan)", "sentence_template": "Litotes (negasi ganda untuk penegasan halus): Der Einfluss dieser Epoche auf die Gegenwart ist [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000602';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Hampir tidak (hedging)).',
    content = '{"options": ["nichts", "keineswegs", "kaum", "niemals"], "translation": "Hampir tidak (hedging)", "sentence_template": "Hedging epistemik (hampir tidak): Ohne Kenntnis des historischen Kontexts lässt sich das Werk [blank] vollständig erfassen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000603';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sama sekali bukan).',
    content = '{"options": ["kaum", "selten", "keinesfalls", "etwas"], "translation": "Sama sekali bukan", "sentence_template": "Negasi tegas (jauh dari): Das Bauwerk ist [blank] bloß ein funktionaler Zweckbau, sondern ein kulturelles Symbol."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000604';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Cukup / sungguh (hedging positif)).',
    content = '{"options": ["keineswegs", "nirgends", "durchaus", "niemals"], "translation": "Cukup / sungguh (hedging positif)", "sentence_template": "Hedging akademis (cenderung / pada prinsipnya): Die These erscheint [blank] plausibel, bedarf jedoch historischer Differenzierung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000608';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sama sekali tidak).',
    content = '{"options": ["kaum", "beinahe", "gewissermaßen", "keineswegs"], "translation": "Sama sekali tidak", "sentence_template": "Resensi seni: ''Die Inszenierung wirkt [blank] veraltet, sondern überrascht durch moderne Bezüge.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000610';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Secara terbatas (hedging)).',
    content = '{"options": ["völlig", "unbedingt", "bedingt", "keinesfalls"], "translation": "Secara terbatas (hedging)", "sentence_template": "Menyampaikan keraguan terukur: ''Diese Deutung ist zwar originell, überzeugt mich jedoch nur [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000611';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sama sekali tidak).',
    content = '{"options": ["kaum", "durchaus", "lediglich", "keinesfalls"], "translation": "Sama sekali tidak", "sentence_template": "Menjaga objektivitas: ''Der Wandel vollzog sich [blank] über Nacht, sondern über mehrere Jahrzehnte.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000615';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Litotes (sangat besar)).',
    content = '{"options": ["kaum zu bemerken", "nicht vorhanden", "nicht zu unterschätzen", "völlig unbedeutend"], "translation": "Litotes (sangat besar)", "sentence_template": "Litotes: Die Bedeutung dieses Museums für die Stadt ist [blank] (= sehr groß)."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000617';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Hampir tidak).',
    content = '{"options": ["kaum", "niemals", "keinesfalls", "nirgendwo"], "translation": "Hampir tidak", "sentence_template": "Hedging: Die Quellenlage lässt [blank] einen eindeutigen Schluss über die genaue Entstehungszeit zu."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000618';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Warisan budaya (Genitiv)).',
    content = '{"options": ["Kulturerbes", "Ästhetik", "Aufklärung", "Epoche"], "translation": "Warisan budaya (Genitiv)", "sentence_template": "Die UNESCO setzt sich weltweit für den Schutz des immateriellen [blank] ein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000619';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sama sekali tidak).',
    content = '{"options": ["durchaus", "bedingt", "etwa", "keineswegs"], "translation": "Sama sekali tidak", "sentence_template": "Diese Entwicklung war für die Zeitgenossen [blank] absehbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000623';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Aliran budaya).',
    content = '{"options": ["Kulturerbe", "Aufklärung", "Strömung", "Ästhetik"], "translation": "Aliran budaya", "sentence_template": "Welche kulturelle [blank] prägte die Architektur der Weimarer Republik maßgeblich?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000624';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Inflasi).',
    content = '{"options": ["Inflation", "Konjunktur", "Kreislaufwirtschaft", "Subvention"], "translation": "Inflasi", "sentence_template": "Eine anhaltend hohe [blank] verringert die Kaufkraft der privaten Haushalte spürbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000625';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ekonomi sirkular).',
    content = '{"options": ["Konjunktur", "Kreislaufwirtschaft", "Subvention", "Inflation"], "translation": "Ekonomi sirkular", "sentence_template": "In der [blank] werden Rohstoffe möglichst lange wiederverwendet statt nach einmaligem Gebrauch entsorgt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000626';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Transformasi struktural).',
    content = '{"options": ["Inflation", "Subvention", "Strukturwandel", "Konjunktur"], "translation": "Transformasi struktural", "sentence_template": "Der tiefgreifende [blank] in ehemaligen Kohleregionen erfordert gezielte Investitionen in Zukunftsbranchen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000627';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Subsidi pemerintah (jamak)).',
    content = '{"options": ["Inflationen", "Konjunkturen", "Kreislaufwirtschaften", "Subventionen"], "translation": "Subsidi pemerintah (jamak)", "sentence_template": "Ökonomen streiten häufig darüber, ob staatliche [blank] Innovationen fördern oder den Wettbewerb verzerren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000628';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Inflasi).',
    content = '{"options": ["Subvention", "Konjunktur", "Inflation", "Kreislaufwirtschaft"], "translation": "Inflasi", "sentence_template": "Die Zentralbank erhöhte den Leitzins, um die steigende [blank] einzudämmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000632';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (TeKaMoLo: Waktu – Sebab – Cara – Tempat).',
    content = '{"options": ["in Berlin überraschend wegen der schwachen Konjunktur gestern", "überraschend gestern in Berlin wegen der schwachen Konjunktur", "wegen der schwachen Konjunktur in Berlin gestern überraschend", "gestern wegen der schwachen Konjunktur überraschend in Berlin"], "translation": "TeKaMoLo: Waktu – Sebab – Cara – Tempat", "sentence_template": "Urutan TeKaMoLo (Temporal–Kausal–Modal–Lokal): Die Regierung hat [blank] ein neues Förderpaket beschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000633';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pronomina: Akkusativ dulu, baru Dativ).',
    content = '{"options": ["uns sie", "ihnen es", "uns es", "sie uns"], "translation": "Pronomina: Akkusativ dulu, baru Dativ", "sentence_template": "Urutan pronomina objek (Akkusativ sebelum Dativ bila keduanya pronomina): Das Ministerium hat [blank] rechtzeitig zugesagt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000634';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Objek Dativ sebelum Akkusativ).',
    content = '{"options": ["die Unternehmen jungen", "junge Unternehmen", "gezielte Subventionen jungen Unternehmen", "jungen Unternehmen"], "translation": "Objek Dativ sebelum Akkusativ", "sentence_template": "Urutan objek nomina (Dativ sebelum Akkusativ): Der Staat gewährt [blank] gezielte Subventionen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000635';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Prinsip Thema–Rhema).',
    content = '{"options": ["tengah-tengah antara artikel dan kata benda", "sebelum pronomina subjek di klausa utama", "posisi pertama tepat sebelum kata kerja V2", "akhir Mittelfeld sebelum verba akhir"], "translation": "Prinsip Thema–Rhema", "sentence_template": "Fokus informasi (Thema–Rhema): Informasi baru (Rhema) dalam kalimat netral cenderung diletakkan di [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000636';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pronomina sebelum nomina).',
    content = '{"options": ["es den Journalisten", "ihm das Konzept nicht", "den Journalisten es", "dem Konzept es"], "translation": "Pronomina sebelum nomina", "sentence_template": "Urutan 1 pronomina + 1 nomina: Pronomina selalu mendahului nomina -> Der Sprecher hat [blank] ausführlich erläutert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000640';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dari sudut pandang ekonomi).',
    content = '{"options": ["Es aus ökonomischer Sicht", "Weil aus ökonomischer Sicht", "Dass aus ökonomischer Sicht", "Aus ökonomischer Sicht"], "translation": "Dari sudut pandang ekonomi", "sentence_template": "Menekankan tema di Vorfeld: ''[blank] ist es entscheidend, die Kreislaufwirtschaft europaweit einheitlich zu regulieren.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000642';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Temporal – Kausal – Lokal).',
    content = '{"options": ["in München aufgrund aktueller Exportzahlen heute Morgen", "aufgrund aktueller Exportzahlen in München heute Morgen", "in München heute Morgen aufgrund aktueller Exportzahlen", "heute Morgen aufgrund aktueller Exportzahlen in München"], "translation": "Temporal – Kausal – Lokal", "sentence_template": "Urutan TeKaMoLo alami: Das Institut hat [blank] neue Konjunkturprognosen veröffentlicht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000643';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Keberlanjutan).',
    content = '{"options": ["Inflation", "Nachhaltigkeit", "Subvention", "Konjunktur"], "translation": "Keberlanjutan", "sentence_template": "Menonjolkan Rhema: ''Nicht die Höhe der Fördermittel allein, sondern vor allem ihre [blank] entscheidet über den Erfolg.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000647';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (TeKaMoLo lengkap).',
    content = '{"options": ["in Berlin gestern mit großem Ernst wegen der angespannten Lage", "mit großem Ernst in Berlin gestern wegen der angespannten Lage", "wegen der angespannten Lage in Berlin gestern mit großem Ernst", "gestern wegen der angespannten Lage mit großem Ernst in Berlin"], "translation": "TeKaMoLo lengkap", "sentence_template": "TeKaMoLo: Der Sachverständigenrat hat [blank] sein Jahresgutachten vorgestellt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000649';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Akkusativ pronomina + Dativ pronomina).',
    content = '{"options": ["ihnen es", "dem Parlament es", "es ihnen", "sie ihm"], "translation": "Akkusativ pronomina + Dativ pronomina", "sentence_template": "Urutan dua pronomina: Die Kommission hat das Gutachten geprüft und wird [blank] morgen übermitteln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000650';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Transformasi struktural).',
    content = '{"options": ["Inflation", "Strukturwandel", "Subvention", "Konjunktur"], "translation": "Transformasi struktural", "sentence_template": "Ohne gezielte Begleitung kann der industrielle [blank] zu regionalen Arbeitsplatzverlusten führen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000651';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Inflasi).',
    content = '{"options": ["Konjunktur", "Subvention", "Kreislaufwirtschaft", "Inflation"], "translation": "Inflasi", "sentence_template": "Nach Monaten hoher [blank] normalisieren sich die Verbraucherpreise allmählich wieder."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000655';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dalam penilaian ini (Vorfeld)).',
    content = '{"options": ["Dass in dieser Einschätzung", "Es in dieser Einschätzung", "In dieser Einschätzung", "Weil in dieser Einschätzung"], "translation": "Dalam penilaian ini (Vorfeld)", "sentence_template": "Vorfeld fokus: [blank] sind sich fast alle Wirtschaftsinstitute einig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000656';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I (3. Sg.)).',
    content = '{"options": ["erfüllt", "erfüllte", "erfüllen", "erfülle"], "translation": "Konjunktiv I (3. Sg.)", "sentence_template": "[Lesen / Indirekte Rede] Die Gutachterin betonte, der vorliegende Entwurf [blank] sämtliche Kriterien der ethischen Vertretbarkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000657';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II diperluas).',
    content = '{"options": ["durchführende", "durchgeführt", "durchgeführten", "durchgeführte"], "translation": "Partizip II diperluas", "sentence_template": "[Sprachbausteine] Die von mehreren europäischen Instituten gemeinsam [blank] Langzeitstudie liefert wegweisende Daten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000658';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv (umsetzen)).',
    content = '{"options": ["umsetzende", "zu umsetzende", "umgesetzte", "umzusetzende"], "translation": "Gerundiv (umsetzen)", "sentence_template": "[Sprachbausteine] Die bis zum Quartalsende [blank] Umstrukturierung wird derzeit mit dem Betriebsrat abgestimmt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000659';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Karena ketiadaan (Genitiv)).',
    content = '{"options": ["Mangels", "Mittels", "Anhand", "Gemäß"], "translation": "Karena ketiadaan (Genitiv)", "sentence_template": "[Lesen / Wissenschaftssprache] [blank] belastbarer Vergleichsdaten lässt sich die Hypothese vorerst nicht endgültig bestätigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000660';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Terlebih lagi karena).',
    content = '{"options": ["zumal", "indem", "wenngleich", "obgleich"], "translation": "Terlebih lagi karena", "sentence_template": "[Schreiben / Diskurs] Die Maßnahme ist zu begrüßen, [blank] sie die soziale Chancengleichheit gezielt stärkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000661';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Futur II (plural)).',
    content = '{"options": ["haben", "würden", "sind", "werden"], "translation": "Futur II (plural)", "sentence_template": "[Sprachbausteine] Bis zum Abschluss der Konferenz [blank] die Delegationen wohl eine gemeinsame Erklärung verabschiedet haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000662';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (V2 langsung tanpa ''es'').',
    content = '{"options": ["es steht", "steht", "das steht", "steht es"], "translation": "V2 langsung tanpa ''es''", "sentence_template": "[Schreiben / Syntax] Dass eine repräsentative Stichprobe unerlässlich ist, [blank] in der Methodik außer Frage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000663';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Korrelat dari abhängen von).',
    content = '{"options": ["dazu", "davon", "darauf", "daran"], "translation": "Korrelat dari abhängen von", "sentence_template": "[Sprachbausteine] Der Erfolg des Projekts hängt maßgeblich [blank] ab, ob alle Beteiligten transparent kommunizieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000664';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nomina dari -bar).',
    content = '{"options": ["Nachvollziehbarheit", "Nachvollziehung", "Nachvollziehfähigkeit", "Nachvollziehbarkeit"], "translation": "Nomina dari -bar", "sentence_template": "[Wortbildung] Pilih bentuk nomina yang tepat dari ''nachvollziehbar'' (dapat diikuti logikanya): die [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000665';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sama sekali tidak).',
    content = '{"options": ["kaum", "lediglich", "etwa", "keineswegs"], "translation": "Sama sekali tidak", "sentence_template": "[Lesen / Hedging] Der Beitrag des Autors ist [blank] unbedeutend, bedarf jedoch einer kritischen Einordnung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000666';

UPDATE exercises
SET prompt = 'Susun kalimat dengan Korrelat ''daran'': ''Saya ragu apakah kesimpulan ini dapat dipertahankan secara ilmiah.''',
    content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Schluss", "ob", "wissenschaftlich", "haltbar", "zweifle", "ist.", "daran,", "Ich", "dieser"], "target_translation": "daran"}'::jsonb,
    correct_answer = '["Ich", "zweifle", "daran,", "ob", "dieser", "Schluss", "wissenschaftlich", "haltbar", "ist."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000542';
UPDATE exercises
SET prompt = 'Susun kalimat: ''Bank sentral menurunkan suku bunga tahun ini untuk menghidupkan kembali perekonomian.''',
    content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["senkte", "Zinsen,", "die", "die", "in", "zu", "Jahr", "diesem", "Zentralbank", "beleben.", "Konjunktur", "Die", "um"], "target_translation": "Bank sentral menurunkan suku bunga tahun ini untuk menghidupkan kembali perekonomian."}'::jsonb,
    correct_answer = '["Die", "Zentralbank", "senkte", "in", "diesem", "Jahr", "die", "Zinsen,", "um", "die", "Konjunktur", "zu", "beleben."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000653';

COMMIT;
