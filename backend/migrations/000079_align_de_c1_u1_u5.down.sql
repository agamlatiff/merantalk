-- Revert migration 000079: Restore original German C1 Stage 1 units, lessons, and exercises (Units 1-5)
BEGIN;

UPDATE units
SET title = 'Wacana Publik, Etika & Kebijakan: Konjunktiv I',
    description = 'Kosakata tingkat lanjut untuk mendiskusikan etika AI, demokrasi, dan dilema kebijakan publik. Fokus pola tata bahasa: Melaporkan pernyataan narasumber, hasil riset, atau berita secara netral dan objektif tanpa menyetujui atau membantah.'
WHERE id = 'd5000001-0000-4000-8000-000000000012';

UPDATE units
SET title = 'Psikologi, Refleksi & Kognisi: Erweiterte Partizipialattribute (Atribut Partisip Diperluas)',
    description = 'Kosakata ekspresif menggambarkan motivasi, bias kognitif, resiliensi, dan perilaku manusia. Fokus pola tata bahasa: Memadatkan klausa relatif kompleks beserta keterangan waktu/agen langsung di antara artikel dan kata benda.'
WHERE id = 'd5000001-0000-4000-8000-000000000013';

UPDATE units
SET title = 'Strategi Korporat & Ekspansi: Gerundiv (zu + Partizip I)',
    description = 'Kosakata manajerial senior untuk analisis pasar, efisiensi operasional, dan tata kelola perusahaan. Fokus pola tata bahasa: Menyatakan bahwa suatu benda ''harus'' atau ''dapat'' dikenai tindakan secara pasif dalam satu frasa nomina ringkas.'
WHERE id = 'd5000001-0000-4000-8000-000000000014';

UPDATE units
SET title = 'Beasiswa DAAD, Master & Riset S2/S3: Preposisi Akademik Genitiv & Dativ Lanjutan',
    description = 'Kosakata berwibawa untuk Motivationsschreiben DAAD, proposal tesis, dan kolokium akademik. Fokus pola tata bahasa: Menggunakan preposisi presisi tinggi untuk menandai dasar bukti, metode, dan pertimbangan dalam tulisan ilmiah.'
WHERE id = 'd5000001-0000-4000-8000-000000000015';

UPDATE units
SET title = 'Verba Analitis & Diskursus: Konektor Diskursus Lanjut (indem, insofern als, wenngleich, zumal)',
    description = 'Kata kerja presisi tinggi yang dipakai akademisi, jurnalis, dan konsultan berbahasa Jerman. Fokus pola tata bahasa: Menghubungkan argumen kompleks dengan nuansa cara, batasan ruang lingkup, konsesi halus, dan penguatan alasan.'
WHERE id = 'd5000001-0000-4000-8000-000000000016';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Wacana Publik, Etika & Kebijakan', short_title = 'Kosakata U1 C1' WHERE id = 'd5100001-0000-4000-8000-000000000042';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konjunktiv I: Kalimat Tidak Langsung & Pelaporan Ilmiah/Jurnalistik', short_title = 'Pola U1 C1' WHERE id = 'd5100001-0000-4000-8000-000000000043';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Wacana Publik, Etika & Kebijakan', short_title = 'Praktik U1 C1' WHERE id = 'd5100001-0000-4000-8000-000000000044';
UPDATE lessons SET title = 'Tes Akhir Unit 1 (C1): Konjunktiv I', short_title = 'Tes Akhir Unit 1' WHERE id = 'd5100001-0000-4000-8000-000000000045';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Psikologi, Refleksi & Kognisi', short_title = 'Kosakata U2 C1' WHERE id = 'd5100001-0000-4000-8000-000000000046';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Erweiterte Partizipialattribute (Atribut Partisip Diperluas)', short_title = 'Pola U2 C1' WHERE id = 'd5100001-0000-4000-8000-000000000047';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Psikologi, Refleksi & Kognisi', short_title = 'Praktik U2 C1' WHERE id = 'd5100001-0000-4000-8000-000000000048';
UPDATE lessons SET title = 'Tes Akhir Unit 2 (C1): Erweiterte Partizipialattribute (Atribut Partisip Diperluas)', short_title = 'Tes Akhir Unit 2' WHERE id = 'd5100001-0000-4000-8000-000000000049';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Strategi Korporat & Ekspansi', short_title = 'Kosakata U3 C1' WHERE id = 'd5100001-0000-4000-8000-000000000050';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Gerundiv (zu + Partizip I): Kewajiban & Kemungkinan dalam Frasa Nomina', short_title = 'Pola U3 C1' WHERE id = 'd5100001-0000-4000-8000-000000000051';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Strategi Korporat & Ekspansi', short_title = 'Praktik U3 C1' WHERE id = 'd5100001-0000-4000-8000-000000000052';
UPDATE lessons SET title = 'Tes Akhir Unit 3 (C1): Gerundiv (zu + Partizip I)', short_title = 'Tes Akhir Unit 3' WHERE id = 'd5100001-0000-4000-8000-000000000053';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Beasiswa DAAD, Master & Riset S2/S3', short_title = 'Kosakata U4 C1' WHERE id = 'd5100001-0000-4000-8000-000000000054';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Preposisi Akademik Genitiv & Dativ (aufgrund, anhand, angesichts)', short_title = 'Pola U4 C1' WHERE id = 'd5100001-0000-4000-8000-000000000055';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Beasiswa DAAD, Master & Riset S2/S3', short_title = 'Praktik U4 C1' WHERE id = 'd5100001-0000-4000-8000-000000000056';
UPDATE lessons SET title = 'Tes Akhir Unit 4 (C1): Preposisi Akademik Genitiv & Dativ Lanjutan', short_title = 'Tes Akhir Unit 4' WHERE id = 'd5100001-0000-4000-8000-000000000057';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Verba Analitis & Diskursus', short_title = 'Kosakata U5 C1' WHERE id = 'd5100001-0000-4000-8000-000000000058';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konektor Diskursus Tingkat Lanjut (indem, insofern als, wenngleich, zumal)', short_title = 'Pola U5 C1' WHERE id = 'd5100001-0000-4000-8000-000000000059';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C1: Verba Analitis & Diskursus', short_title = 'Praktik U5 C1' WHERE id = 'd5100001-0000-4000-8000-000000000060';
UPDATE lessons SET title = 'Tes Akhir Unit 5 (C1): Konektor Diskursus Tingkat Lanjut (indem, insofern als, wenngleich, zumal)', short_title = 'Tes Akhir Unit 5' WHERE id = 'd5100001-0000-4000-8000-000000000061';

UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000341';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000349';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000353';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000358';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000364';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000373';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000381';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000385';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000390';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000396';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000405';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000413';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000417';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000422';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000428';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000437';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000445';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000449';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000454';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000460';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000469';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000477';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000481';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000486';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000492';

UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kohesi sosial (Akkusativ)).',
    content = '{"options": ["Polarisierung", "Gemeinwohl", "gesellschaftlichen Zusammenhalt", "Eigenverantwortung"], "translation": "Kohesi sosial (Akkusativ)", "sentence_template": "Soziale Ungleichheit gefährdet langfristig den [blank] in einer demokratischen Gesellschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000337';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelayakan secara etis).',
    content = '{"options": ["Polarisierung", "Eigenverantwortung", "ethische Vertretbarkeit", "Gemeinwohl"], "translation": "Kelayakan secara etis", "sentence_template": "Beim Einsatz von KI in der Medizin steht die [blank] automatisierter Diagnosen im Mittelpunkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000338';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesejahteraan bersama).',
    content = '{"options": ["Polarisierung", "Eigenverantwortung", "Zusammenhalt", "Gemeinwohl"], "translation": "Kesejahteraan bersama", "sentence_template": "Politische Entscheidungen sollten stets am [blank] und nicht an Partikularinteressen ausgerichtet sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000339';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Polarisasi masyarakat).',
    content = '{"options": ["Polarisierung", "Vertretbarkeit", "Eigenverantwortung", "Gemeinwohl"], "translation": "Polarisasi masyarakat", "sentence_template": "Algorithmen in sozialen Medien können die gesellschaftliche [blank] erheblich verstärken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000340';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tanggung jawab mandiri).',
    content = '{"options": ["Vertretbarkeit", "Gemeinwohl", "Polarisierung", "Eigenverantwortung"], "translation": "Tanggung jawab mandiri", "sentence_template": "Neben gesetzlichen Vorgaben fordern viele Ökonomen mehr [blank] der Unternehmen im Klimaschutz."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000344';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''sein'' (3. Sg.)).',
    content = '{"options": ["ist", "war", "sei", "wäre"], "translation": "Konjunktiv I ''sein'' (3. Sg.)", "sentence_template": "Konjunktiv I (pelaporan netral): Die Ministerin erklärte, die Reform [blank] für das Gemeinwohl unerlässlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000345';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''erfüllen'' (3. Sg.)).',
    content = '{"options": ["erfüllt", "erfüllen", "erfülle", "erfüllte"], "translation": "Konjunktiv I ''erfüllen'' (3. Sg.)", "sentence_template": "Konjunktiv I (verba beraturan): Der Gutachter betonte, der Entwurf [blank] alle ethischen Standards."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000346';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pengganti Konj. I untuk ''sie'' (jamak)).',
    content = '{"options": ["haben", "hätten", "hatten", "habe"], "translation": "Pengganti Konj. I untuk ''sie'' (jamak)", "sentence_template": "Ersatzform Konjunktiv II (saat Konj. I = Indikativ): Die Forscher berichteten, sie [blank] keine eindeutigen Belege gefunden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000347';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''wollen'' (3. Sg.)).',
    content = '{"options": ["wollen", "wolle", "will", "wollte"], "translation": "Konjunktiv I ''wollen'' (3. Sg.)", "sentence_template": "Konjunktiv I Modalverb: Der Sprecher teilte mit, die Behörde [blank] den Vorfall umfassend aufklären."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000348';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''werden'' (3. Sg.)).',
    content = '{"options": ["werde", "würde", "wurde", "wird"], "translation": "Konjunktiv I ''werden'' (3. Sg.)", "sentence_template": "Konjunktiv I Futur: Die Kommission kündigte an, sie [blank] den Bericht im Herbst vorlegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000352';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''sein'').',
    content = '{"options": ["seien", "sei", "ist", "wäre"], "translation": "Konjunktiv I ''sein''", "sentence_template": "Melaporkan argumen di esai C1: ''Die Autorin führt aus, Bildung [blank] der wirksamste Schutz gegen Polarisierung.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000354';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ersatzform Konj. I (3. Pl.)).',
    content = '{"options": ["würden", "werde", "werden", "wurden"], "translation": "Ersatzform Konj. I (3. Pl.)", "sentence_template": "Melaporkan pernyataan jamak: ''Befürworter argumentieren, strengere Regeln [blank] das Vertrauen der Bürger stärken.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000355';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''haben'' (man)).',
    content = '{"options": ["haben", "habe", "hat", "hätte"], "translation": "Konjunktiv I ''haben'' (man)", "sentence_template": "Menjaga jarak netral: ''Der Verband behauptet, man [blank] sämtliche Datenschutzauflagen erfüllt.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000359';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I Passiv).',
    content = '{"options": ["werde", "würde", "wird", "sei"], "translation": "Konjunktiv I Passiv", "sentence_template": "Konjunktiv I Passiv: Die Zeitung meldet, der Gesetzentwurf [blank] im kommenden Monat im Bundestag beraten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000361';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ersatzform plural dari können).',
    content = '{"options": ["können", "konnten", "könne", "könnten"], "translation": "Ersatzform plural dari können", "sentence_template": "Konjunktiv I (3. Sg. von ''können''): Die Expertin erläuterte, nur transparente Verfahren [blank] verlorenes Vertrauen zurückgewinnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000362';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelayakan etis).',
    content = '{"options": ["Gemeinwohl", "ethische Vertretbarkeit", "Eigenverantwortung", "Polarisierung"], "translation": "Kelayakan etis", "sentence_template": "Die [blank] genetischer Eingriffe wird weltweit intensiv zwischen Wissenschaft und Politik diskutiert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000363';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''können'' (3. Sg.)).',
    content = '{"options": ["kann", "könne", "konnte", "könnte"], "translation": "Konjunktiv I ''können'' (3. Sg.)", "sentence_template": "Der Soziologe warnte, eine anhaltende Krise [blank] den gesellschaftlichen Zusammenhalt zerreissen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000367';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kepentingan umum).',
    content = '{"options": ["Zusammenhalt", "Gemeinwohl", "Polarisierung", "Vertretbarkeit"], "translation": "Kepentingan umum", "sentence_template": "Die Debatte kreist um die Frage, wie individuelle Freiheit und [blank] in Einklang gebracht werden können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000368';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bias kognitif).',
    content = '{"options": ["Belastbarkeit", "Selbstreflexion", "kognitive Verzerrung", "Resilienz"], "translation": "Bias kognitif", "sentence_template": "Eine [blank] führt oft dazu, dass wir Informationen bevorzugen, die unsere eigene Meinung bestätigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000369';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ketangguhan mental).',
    content = '{"options": ["Verzerrung", "Selbstreflexion", "Wahrnehmung", "Resilienz"], "translation": "Ketangguhan mental", "sentence_template": "Unter [blank] versteht die Psychologie die Fähigkeit, Krisen ohne langfristige Beeinträchtigung zu bewältigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000370';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Refleksi diri).',
    content = '{"options": ["Resilienz", "Selbstreflexion", "Belastbarkeit", "Wahrnehmung"], "translation": "Refleksi diri", "sentence_template": "Kritische [blank] ermöglicht es Führungskräften, eigene Denkmuster rechtzeitig zu hinterfragen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000371';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Persepsi).',
    content = '{"options": ["Belastbarkeit", "Resilienz", "Verzerrung", "Wahrnehmung"], "translation": "Persepsi", "sentence_template": "Unsere [blank] einer Situation wird stark von früheren Erfahrungen und Emotionen geprägt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000372';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ketahanan terhadap tekanan).',
    content = '{"options": ["Selbstreflexion", "Belastbarkeit", "Wahrnehmung", "Verzerrung"], "translation": "Ketahanan terhadap tekanan", "sentence_template": "In anspruchsvollen Berufen zählt neben Fachwissen vor allem emotionale [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000376';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II diperluas (feminin Nom.)).',
    content = '{"options": ["veröffentlichende", "veröffentlichten", "veröffentlichte", "veröffentlicht"], "translation": "Partizip II diperluas (feminin Nom.)", "sentence_template": "Padatkan ''Die Studie, die gestern in einer Fachzeitschrift veröffentlicht wurde'': Die gestern in einer Fachzeitschrift [blank] Studie liefert neue Erkenntnisse."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000377';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I diperluas (Plural Nom.)).',
    content = '{"options": ["gelittene", "leidenden", "leidend", "leidende"], "translation": "Partizip I diperluas (Plural Nom.)", "sentence_template": "Padatkan ''Menschen, die dauerhaft unter hohem Stress leiden'': Dauerhaft unter hohem Stress [blank] Menschen entwickeln häufiger Erschöpfungssymptome."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000378';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (zu + Partizip I (netral Nom.)).',
    content = '{"options": ["zu durchbrechendes", "zu durchbrochene", "durchbrechendes", "durchbrochenes"], "translation": "zu + Partizip I (netral Nom.)", "sentence_template": "Padatkan ''Ein Denkmuster, das nur schwer zu durchbrechen ist'': Ein nur schwer [blank] Denkmuster prägt viele Alltagsentscheidungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000379';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II (Plural Akk. setelah die)).',
    content = '{"options": ["belegenden", "belegten", "belegter", "belegte"], "translation": "Partizip II (Plural Akk. setelah die)", "sentence_template": "Pilih deklinasi yang tepat: Wir diskutierten über die von den Psychologen empirisch [blank] Ergebnisse."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000380';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penguraian ke Relativsatz pasif).',
    content = '{"options": ["der im Experiment beobachtet wurde", "den im Experiment beobachtet wurde", "der das Experiment beobachtete", "der im Experiment beobachtet"], "translation": "Penguraian ke Relativsatz pasif", "sentence_template": "Ubah kembali ke klausa relatif: ''der im Experiment beobachtete Effekt'' = der Effekt, [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000384';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Yang disurvei (Partizip II)).',
    content = '{"options": ["befragenden", "befragte", "befragter", "befragten"], "translation": "Yang disurvei (Partizip II)", "sentence_template": "Dalam seminar psikologi: ''Die in der Studie [blank] Probanden zeigten eine erstaunlich hohe Resilienz.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000386';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Yang bertumpu pada (Partizip I netral)).',
    content = '{"options": ["beruhendes", "beruhende", "beruhenden", "beruhtes"], "translation": "Yang bertumpu pada (Partizip I netral)", "sentence_template": "Membahas perilaku tim: ''Ein auf Vertrauen [blank] Arbeitsklima stärkt die psychische Belastbarkeit.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000387';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Yang diperoleh (Partizip II Plural)).',
    content = '{"options": ["gewinnenden", "gewonnen", "gewonnenen", "gewonnene"], "translation": "Yang diperoleh (Partizip II Plural)", "sentence_template": "Meringkas temuan: ''Die aus der Langzeitbeobachtung [blank] Erkenntnisse verändern bisherige Coaching-Ansätze.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000391';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I (maskulin Nom.)).',
    content = '{"options": ["beeinflusste", "beeinflussende", "beeinflussender", "beeinflussenden"], "translation": "Partizip I (maskulin Nom.)", "sentence_template": "Padatkan ''der Faktor, der das Verhalten maßgeblich beeinflusst'': der das Verhalten maßgeblich [blank] Faktor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000393';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II (feminin Nom.)).',
    content = '{"options": ["erprobte", "erprobt", "erprobten", "erprobende"], "translation": "Partizip II (feminin Nom.)", "sentence_template": "Padatkan ''die Methode, die von mehreren Instituten erfolgreich erprobt wurde'': die von mehreren Instituten erfolgreich [blank] Methode."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000394';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bias kognitif).',
    content = '{"options": ["kognitive Verzerrung", "Belastbarkeit", "Selbstreflexion", "Resilienz"], "translation": "Bias kognitif", "sentence_template": "Der Bestätigungsfehler ist eine weit verbreitete [blank] in der menschlichen Urteilsbildung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000395';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Yang terganggu (Partizip II)).',
    content = '{"options": ["beeinträchtigte", "beeinträchtigten", "beeinträchtigende", "beeinträchtigt"], "translation": "Yang terganggu (Partizip II)", "sentence_template": "Die durch mangelnden Schlaf [blank] Konzentrationsfähigkeit führt häufig zu Flüchtigkeitsfehlern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000399';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Resiliensi).',
    content = '{"options": ["Resilienz", "Wahrnehmung", "Selbstreflexion", "Verzerrung"], "translation": "Resiliensi", "sentence_template": "Nach der Krise bewies das Team eine bemerkenswerte [blank] und passte seine Arbeitsweise rasch an."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000400';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Jajaran direksi).',
    content = '{"options": ["Geschäftsführung", "Marktdurchdringung", "Umstrukturierung", "Wertschöpfungskette"], "translation": "Jajaran direksi", "sentence_template": "Die [blank] hat beschlossen, im kommenden Geschäftsjahr in den südostasiatischen Markt zu expandieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000401';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Rantai nilai bisnis).',
    content = '{"options": ["Marktdurchdringung", "Wirtschaftlichkeit", "Geschäftsführung", "Wertschöpfungskette"], "translation": "Rantai nilai bisnis", "sentence_template": "Durch die Optimierung unserer gesamten [blank] konnten wir die Produktionskosten um fünfzehn Prozent senken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000402';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelayakan ekonomi).',
    content = '{"options": ["Umstrukturierung", "Marktdurchdringung", "Geschäftsführung", "Wirtschaftlichkeit"], "translation": "Kelayakan ekonomi", "sentence_template": "Vor jeder Großinvestition prüfen Controller die langfristige [blank] des Vorhabens."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000403';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Restrukturisasi).',
    content = '{"options": ["Umstrukturierung", "Wirtschaftlichkeit", "Wertschöpfungskette", "Marktdurchdringung"], "translation": "Restrukturisasi", "sentence_template": "Die geplante [blank] der Vertriebsabteilung soll Entscheidungswege verkürzen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000404';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penetrasi pasar).',
    content = '{"options": ["Umstrukturierung", "Marktdurchdringung", "Wirtschaftlichkeit", "Geschäftsführung"], "translation": "Penetrasi pasar", "sentence_template": "Welche Kennzahlen nutzt der Vorstand, um die [blank] in neuen Zielregionen zu messen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000408';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari einreichen).',
    content = '{"options": ["eingereichte", "einzureichende", "zu einreichende", "einreichende"], "translation": "Gerundiv dari einreichen", "sentence_template": "Gerundiv (kewajiban pasif): Die bis Monatsende [blank] Bilanz liegt nun den Prüfern vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000409';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari bewältigen).',
    content = '{"options": ["bewältigte", "bewältigende", "zu bewältigte", "zu bewältigende"], "translation": "Gerundiv dari bewältigen", "sentence_template": "Gerundiv (kemungkinan pasif): Eine kaum [blank] Herausforderung ist die gleichzeitige Expansion in fünf Märkte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000410';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari unterschätzen).',
    content = '{"options": ["unterschätzende", "unterschätzte", "zu unterschätzende", "unterzuschätzende"], "translation": "Gerundiv dari unterschätzen", "sentence_template": "Gerundiv (verba tak terpisah): Das nicht [blank] Risiko einer Fehlinvestition muss klar beziffert werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000411';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari umsetzen (Dativ Plural)).',
    content = '{"options": ["umgesetzten", "umsetzenden", "zu umsetzenden", "umzusetzenden"], "translation": "Gerundiv dari umsetzen (Dativ Plural)", "sentence_template": "Gerundiv (verba terpisah, Dativ Plural): Wir befassen uns heute mit den dringend [blank] Reformen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000412';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Uraian klausa relatif dari Gerundiv).',
    content = '{"options": ["der noch abgeschlossen werden muss", "der sich selbst abschließt", "der schon abgeschlossen wurde", "den noch abgeschlossen werden muss"], "translation": "Uraian klausa relatif dari Gerundiv", "sentence_template": "Ubah Gerundiv ke klausa relatif: ''ein noch abzuschließender Vertrag'' = ein Vertrag, [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000416';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Yang harus/dapat dicapai (erzielen)).',
    content = '{"options": ["zu erzielte", "zu erzielenden", "erzielten", "erzielenden"], "translation": "Yang harus/dapat dicapai (erzielen)", "sentence_template": "Rapat strategi: ''Die kurzfristig [blank] Einsparungen dürfen unsere Produktqualität nicht gefährden.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000418';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penetrasi pasar).',
    content = '{"options": ["Umstrukturierung", "Marktdurchdringung", "Wertschöpfungskette", "Geschäftsführung"], "translation": "Penetrasi pasar", "sentence_template": "Analisis pasar: ''Für eine nachhaltige [blank] benötigen wir starke regionale Vertriebspartner.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000419';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari rechtfertigen (mask. Akk.)).',
    content = '{"options": ["rechtfertigenden", "zu rechtfertigte", "gerechtfertigten", "zu rechtfertigenden"], "translation": "Gerundiv dari rechtfertigen (mask. Akk.)", "sentence_template": "Menyampaikan rekomendasi: ''Ich halte diesen kaum [blank] Aufwand für wirtschaftlich nicht vertretbar.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000423';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari abbauen).',
    content = '{"options": ["abbauenden", "zu abbauenden", "abgebauten", "abzubauenden"], "translation": "Gerundiv dari abbauen", "sentence_template": "Gerundiv (verba terpisah): Die bis Jahresende [blank] Filialen verursachen derzeit hohe Verluste."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000425';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari kopieren (mask. Nom.)).',
    content = '{"options": ["zu kopierter", "zu kopierender", "kopierter", "kopierender"], "translation": "Gerundiv dari kopieren (mask. Nom.)", "sentence_template": "Gerundiv (verba tak terpisah): Das ist ein schwer [blank] Wettbewerbsvorteil für unser Unternehmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000426';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Rantai nilai).',
    content = '{"options": ["Marktdurchdringung", "Umstrukturierung", "Wertschöpfungskette", "Geschäftsführung"], "translation": "Rantai nilai", "sentence_template": "Wegen gestörter Lieferketten geriet die gesamte [blank] der Automobilbranche unter Druck."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000427';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Gerundiv dari erschließen).',
    content = '{"options": ["erschlossenen", "zu erschlossene", "zu erschließenden", "erschließenden"], "translation": "Gerundiv dari erschließen", "sentence_template": "Die erst noch [blank] Zielgruppen erfordern eine angepasste Marketingkampagne."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000431';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelayakan ekonomi).',
    content = '{"options": ["Wirtschaftlichkeit", "Umstrukturierung", "Wertschöpfungskette", "Geschäftsführung"], "translation": "Kelayakan ekonomi", "sentence_template": "Ohne eine messbare Steigerung der [blank] lohnt sich der Markteintritt nicht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000432';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Esai motivasi).',
    content = '{"options": ["Forschungslücke", "Fragestellung", "Lehrstuhl", "Motivationsschreiben"], "translation": "Esai motivasi", "sentence_template": "Im [blank] für das DAAD-Stipendium sollten Sie Ihre fachliche Motivation präzise begründen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000433';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesenjangan penelitian).',
    content = '{"options": ["Abschlussarbeit", "Forschungslücke", "Lehrstuhl", "Fragestellung"], "translation": "Kesenjangan penelitian", "sentence_template": "Eine überzeugende Masterarbeit identifiziert zunächst eine relevante [blank] in der bisherigen Literatur."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000434';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Rumusan masalah).',
    content = '{"options": ["Fragestellung", "Abschlussarbeit", "Motivationsschreiben", "Forschungslücke"], "translation": "Rumusan masalah", "sentence_template": "Bitte grenzen Sie Ihre zentrale [blank] stärker ein, damit sie im Rahmen einer Thesis bearbeitbar bleibt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000435';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Departemen riset / kursi profesor).',
    content = '{"options": ["Lehrstuhl", "Fragestellung", "Forschungslücke", "Motivationsschreiben"], "translation": "Departemen riset / kursi profesor", "sentence_template": "Sie forscht als wissenschaftliche Mitarbeiterin am [blank] für Angewandte Informatik."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000436';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tugas akhir / tesis).',
    content = '{"options": ["Lehrstuhl", "Abschlussarbeit", "Forschungslücke", "Fragestellung"], "translation": "Tugas akhir / tesis", "sentence_template": "Vor der Anmeldung Ihrer [blank] müssen Sie ein zweiseitiges Exposé bei der Betreuerin einreichen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000440';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berdasarkan data (Genitiv)).',
    content = '{"options": ["Ungeachtet", "Zufolge", "Anhand", "Mangels"], "translation": "Berdasarkan data (Genitiv)", "sentence_template": "Preposisi Genitiv (berdasarkan bukti/metode): [blank] aktueller Messdaten lässt sich der Trend eindeutig belegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000441';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengingat kenyataan (Genitiv)).',
    content = '{"options": ["Anhand", "Mittels", "Entsprechend", "Angesichts"], "translation": "Mengingat kenyataan (Genitiv)", "sentence_template": "Preposisi Genitiv (mengingat situasi genting): [blank] des Klimawandels gewinnt nachhaltige Stadtplanung an Dringlichkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000442';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Karena kekurangan (Genitiv)).',
    content = '{"options": ["Mangels", "Anhand", "Aufgrund", "Gemäß"], "translation": "Karena kekurangan (Genitiv)", "sentence_template": "Preposisi Genitiv (karena kekurangan): [blank] ausreichender Finanzierung musste das Teilprojekt verschoben werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000443';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menurut hasil studi (Dativ postposisi)).',
    content = '{"options": ["mittels", "zufolge", "aufgrund", "angesichts"], "translation": "Menurut hasil studi (Dativ postposisi)", "sentence_template": "Preposisi Dativ (sesuai dengan, bisa di belakang nomina): Den Ergebnissen der Studie [blank] steigt die Nachfrage weiter."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000444';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ditinjau dari segi / terkait (Genitiv)).',
    content = '{"options": ["Mangels", "Hinsichtlich", "Zufolge", "Mittels"], "translation": "Ditinjau dari segi / terkait (Genitiv)", "sentence_template": "Preposisi Genitiv (sehubungan dengan): [blank] Ihrer Fragestellung empfehle ich eine engere zeitliche Eingrenzung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000448';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Karena (Genitiv)).',
    content = '{"options": ["Mittels", "Anhand", "Gemäß", "Aufgrund"], "translation": "Karena (Genitiv)", "sentence_template": "Dalam kolokium tesis: ''[blank] der geringen Stichprobengröße sind die Ergebnisse nur eingeschränkt übertragbar.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000450';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menurut (postposisi Dativ)).',
    content = '{"options": ["zufolge", "hinsichtlich", "mangels", "angesichts"], "translation": "Menurut (postposisi Dativ)", "sentence_template": "Merujuk sumber di esai: ''Einem aktuellen Bericht des DAAD [blank] wächst das Interesse an englischsprachigen Masterprogrammen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000451';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dativ maskulin setelah entsprechend).',
    content = '{"options": ["Ihren Hinweis", "Ihr Hinweis", "Ihres Hinweises", "Ihrem Hinweis"], "translation": "Dativ maskulin setelah entsprechend", "sentence_template": "Korespondensi dengan profesor: ''Entsprechend [blank] habe ich die Gliederung meiner Abschlussarbeit überarbeitet.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000455';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berdasarkan / melalui analisis).',
    content = '{"options": ["Anhand", "Zufolge", "Angesichts", "Mangels"], "translation": "Berdasarkan / melalui analisis", "sentence_template": "[blank] einer systematischen Literaturanalyse wurde eine deutliche Forschungslücke identifiziert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000457';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Karena (Genitiv)).',
    content = '{"options": ["Aufgrund", "Zufolge", "Entsprechend", "Mittels"], "translation": "Karena (Genitiv)", "sentence_template": "[blank] der strengen Auswahlkriterien erhielt nur ein kleiner Teil der Bewerber ein Stipendium."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000458';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tugas akhir).',
    content = '{"options": ["Fragestellung", "Motivationsschreiben", "Abschlussarbeit", "Forschungslücke"], "translation": "Tugas akhir", "sentence_template": "Die Betreuung meiner [blank] übernimmt ein Professor vom Lehrstuhl für Wirtschaftspolitik."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000459';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dengan menggunakan (Genitiv)).',
    content = '{"options": ["mittels", "mangels", "angesichts", "zufolge"], "translation": "Dengan menggunakan (Genitiv)", "sentence_template": "Die Daten wurden [blank] eines standardisierten Online-Fragebogens erhoben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000463';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Esai motivasi).',
    content = '{"options": ["Lehrstuhl", "Fragestellung", "Forschungslücke", "Motivationsschreiben"], "translation": "Esai motivasi", "sentence_template": "Im [blank] sollten persönliche Erfahrungen sinnvoll mit akademischen Zielen verknüpft werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000464';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Membahas mendalam).',
    content = '{"options": ["untermauern", "verdeutlichen", "erörtern", "relativieren"], "translation": "Membahas mendalam", "sentence_template": "Im Hauptteil der Erörterung gilt es, Vor- und Nachteile differenziert zu [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000465';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memperkuat dengan bukti).',
    content = '{"options": ["erörtern", "relativieren", "untermauern", "herausarbeiten"], "translation": "Memperkuat dengan bukti", "sentence_template": "Sie konnte ihre zentrale These durch aktuelle empirische Studien überzeugend [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000466';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memperjelas).',
    content = '{"options": ["verdeutlichen", "erörtern", "untermauern", "relativieren"], "translation": "Memperjelas", "sentence_template": "Ein konkreter Vergleich aus dem Alltag hilft, diesen abstrakten Zusammenhang zu [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000467';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Merelatifkan / membatasi klaim).',
    content = '{"options": ["untermauern", "verdeutlichen", "herausarbeiten", "relativieren"], "translation": "Merelatifkan / membatasi klaim", "sentence_template": "Angesichts neuer Gegenbeispiele musste der Forscher seine frühere Behauptung deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000468';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Diungkap / dirumuskan (Partizip II)).',
    content = '{"options": ["untermauert", "herausgearbeitet", "relativiert", "erörtert"], "translation": "Diungkap / dirumuskan (Partizip II)", "sentence_template": "In der Analyse sollten die Gemeinsamkeiten beider Modelle klar [blank] werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000472';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dengan cara ...).',
    content = '{"options": ["wenngleich", "zumal", "insofern als", "indem"], "translation": "Dengan cara ...", "sentence_template": "Konektor instrumental (dengan cara): Unternehmen sparen Energie, [blank] sie veraltete Anlagen modernisieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000473';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apalagi karena).',
    content = '{"options": ["zumal", "obgleich", "indem", "wenngleich"], "translation": "Apalagi karena", "sentence_template": "Konektor kausal penguat (terlebih lagi karena): Der Vorschlag überzeugt, [blank] er kaum zusätzliche Kosten verursacht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000474';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Meskipun (formal C1)).',
    content = '{"options": ["zumal", "insofern als", "wenngleich", "indem"], "translation": "Meskipun (formal C1)", "sentence_template": "Konektor konsesif tinggi (meskipun): Die Studie ist wegweisend, [blank] ihre Datenbasis noch relativ schmal ist."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000475';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh bahwa).',
    content = '{"options": ["zumal", "insofern als", "indem", "wenngleich"], "translation": "Sejauh bahwa", "sentence_template": "Konektor pembatas ruang lingkup (sejauh bahwa): Die Kritik ist berechtigt, [blank] die Umsetzung tatsächlich lückenhaft blieb."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000476';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Meskipun (formal C1)).',
    content = '{"options": ["Indem", "Zumal", "Insofern", "Obgleich"], "translation": "Meskipun (formal C1)", "sentence_template": "Konektor konsesif (padanan ''obwohl''): [blank] die Mehrheit zustimmte, blieben erhebliche Zweifel bestehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000480';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasangan ''..., als ...'' (sejauh)).',
    content = '{"options": ["insofern", "wenngleich", "zumal", "indem"], "translation": "Pasangan ''..., als ...'' (sejauh)", "sentence_template": "Menanggapi argumen di debat C1: ''Dieser Einwand trifft nur [blank] zu, als er kurzfristige Effekte betrifft.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000482';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apalagi karena).',
    content = '{"options": ["indem", "wenngleich", "zumal", "obgleich"], "translation": "Apalagi karena", "sentence_template": "Menguatkan usulan: ''Wir sollten das Pilotprojekt ausweiten, [blank] die Rückmeldungen durchweg positiv waren.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000483';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memperjelas).',
    content = '{"options": ["verdeutlichen", "untermauern", "relativieren", "erörtern"], "translation": "Memperjelas", "sentence_template": "Memperjelas argumen: ''Lassen Sie mich diesen Punkt anhand eines Beispiels näher [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000487';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dengan cara).',
    content = '{"options": ["zumal", "wenngleich", "insofern als", "indem"], "translation": "Dengan cara", "sentence_template": "Die Effizienz lässt sich steigern, [blank] unnötige Genehmigungsschritte abgeschafft werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000489';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Direlatifkan (Partizip II)).',
    content = '{"options": ["verdeutlicht", "erörtert", "relativiert", "untermauert"], "translation": "Direlatifkan (Partizip II)", "sentence_template": "Diese Schlussfolgerung muss [blank] werden, da die Umfrage nicht repräsentativ war."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000490';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Terlebih lagi karena).',
    content = '{"options": ["zumal", "obgleich", "indem", "wenngleich"], "translation": "Terlebih lagi karena", "sentence_template": "Der Schritt ist unvermeidlich, [blank] sämtliche Alternativen bereits ausgeschöpft wurden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000491';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dirumuskan dengan tajam).',
    content = '{"options": ["relativiert", "untermauert", "erörtert", "herausgearbeitet"], "translation": "Dirumuskan dengan tajam", "sentence_template": "Im Fazit werden die zentralen Ergebnisse der Untersuchung noch einmal prägnant [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000495';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memperjelas).',
    content = '{"options": ["relativieren", "untermauern", "erörtern", "verdeutlichen"], "translation": "Memperjelas", "sentence_template": "Ein praktisches Fallbeispiel kann komplexe Zusammenhänge oft besser [blank] als abstrakte Definitionen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000496';

COMMIT;
