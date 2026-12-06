-- Revert migration 000078: Restore original German B2 Stage 2 units, lessons, and exercises (Units 6-10 + Unit 99)
BEGIN;

UPDATE units
SET title = 'Funktionsverbgefüge Profesional: Penggunaan Subjektif Modalverben (muss, dürfte, könnte, soll, will)',
    description = 'Kolokasi verba-nomina resmi tingkat B2 yang sering diuji dalam Goethe B2 & dunia kerja. Fokus pola tata bahasa: Menyatakan tingkat keyakinan pembicara, dugaan logis, atau klaim pihak lain dengan presisi tinggi.'
WHERE id = 'd5000001-0000-4000-8000-000000000006';

UPDATE units
SET title = 'Idiom & Nuansa Komunikasi: Konektor Kausal, Konsekutif & Final (deshalb, sodass, damit)',
    description = 'Idiom khas Jerman yang sering muncul dalam rapat bisnis, berita, dan percakapan profesional. Fokus pola tata bahasa: Membangun alur sebab-akibat dan tujuan antarkalimat secara kohesif dalam esai dan presentasi.'
WHERE id = 'd5000001-0000-4000-8000-000000000007';

UPDATE units
SET title = 'Sains, Energi & Ekologi Goethe: Funktionsverbgefüge (Kolokasi Verba-Nomina Resmi)',
    description = 'Kosakata bacaan populer tentang energi terbarukan (Energiewende), iklim, dan riset Jerman. Fokus pola tata bahasa: Menggunakan frasa verba-nomina baku yang menjadi standar bahasa administrasi, bisnis, dan jurnalistik Jerman.'
WHERE id = 'd5000001-0000-4000-8000-000000000008';

UPDATE units
SET title = 'Ekonomi, Pendidikan & Sosial Goethe: Kalimat Proporsional & Perbandingan',
    description = 'Kosakata artikel berita ekonomi, pasar tenaga kerja, dan sistem pendidikan Jerman. Fokus pola tata bahasa: Menyatakan hubungan korelasi (''semakin ..., semakin ...'') dengan struktur terbalik yang presisi.'
WHERE id = 'd5000001-0000-4000-8000-000000000009';

UPDATE units
SET title = 'Transisi & Argumen Goethe Schreiben/Sprechen: Pengandaian Tanpa wenn & als ob',
    description = 'Verba pelaporan dan frasa penghubung terstruktur untuk esai forum dan diskusi Goethe B2. Fokus pola tata bahasa: Menghilangkan ''wenn'' melalui inversi formal pada korespondensi bisnis serta membuat perbandingan imajiner dengan ''als ob''.'
WHERE id = 'd5000001-0000-4000-8000-000000000010';

UPDATE units
SET title = 'Ujian Simulasi Kesiapan Goethe B2 (CEFR B2)',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat B2.'
WHERE id = 'd5000001-0000-4000-8000-000000000011';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Funktionsverbgefüge Profesional', short_title = 'Kosakata U6 B2' WHERE id = 'd5100001-0000-4000-8000-000000000021';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Penggunaan Subjektif Modalverben (muss, dürfte, könnte, soll, will)', short_title = 'Pola U6 B2' WHERE id = 'd5100001-0000-4000-8000-000000000022';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Funktionsverbgefüge Profesional', short_title = 'Praktik U6 B2' WHERE id = 'd5100001-0000-4000-8000-000000000023';
UPDATE lessons SET title = 'Tes Akhir Unit 6 (B2): Penggunaan Subjektif Modalverben (muss, dürfte, könnte, soll, will)', short_title = 'Tes Akhir Unit 6' WHERE id = 'd5100001-0000-4000-8000-000000000024';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Idiom & Nuansa Komunikasi', short_title = 'Kosakata U7 B2' WHERE id = 'd5100001-0000-4000-8000-000000000025';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konektor Kausal, Konsekutif & Final (deshalb, sodass, damit, infolgedessen)', short_title = 'Pola U7 B2' WHERE id = 'd5100001-0000-4000-8000-000000000026';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Idiom & Nuansa Komunikasi', short_title = 'Praktik U7 B2' WHERE id = 'd5100001-0000-4000-8000-000000000027';
UPDATE lessons SET title = 'Tes Akhir Unit 7 (B2): Konektor Kausal, Konsekutif & Final (deshalb, sodass, damit, infolgedessen)', short_title = 'Tes Akhir Unit 7' WHERE id = 'd5100001-0000-4000-8000-000000000028';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Sains, Energi & Ekologi Goethe', short_title = 'Kosakata U8 B2' WHERE id = 'd5100001-0000-4000-8000-000000000029';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Funktionsverbgefüge (Kolokasi Verba-Nomina Resmi: eine Entscheidung treffen)', short_title = 'Pola U8 B2' WHERE id = 'd5100001-0000-4000-8000-000000000030';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Sains, Energi & Ekologi Goethe', short_title = 'Praktik U8 B2' WHERE id = 'd5100001-0000-4000-8000-000000000031';
UPDATE lessons SET title = 'Tes Akhir Unit 8 (B2): Funktionsverbgefüge (Kolokasi Verba-Nomina Resmi)', short_title = 'Tes Akhir Unit 8' WHERE id = 'd5100001-0000-4000-8000-000000000032';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Ekonomi, Pendidikan & Sosial Goethe', short_title = 'Kosakata U9 B2' WHERE id = 'd5100001-0000-4000-8000-000000000033';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Kalimat Proporsional & Perbandingan: je ... desto / umso', short_title = 'Pola U9 B2' WHERE id = 'd5100001-0000-4000-8000-000000000034';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Ekonomi, Pendidikan & Sosial Goethe', short_title = 'Praktik U9 B2' WHERE id = 'd5100001-0000-4000-8000-000000000035';
UPDATE lessons SET title = 'Tes Akhir Unit 9 (B2): Kalimat Proporsional & Perbandingan', short_title = 'Tes Akhir Unit 9' WHERE id = 'd5100001-0000-4000-8000-000000000036';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Transisi & Argumen Goethe Schreiben/Sprechen', short_title = 'Kosakata U10 B2' WHERE id = 'd5100001-0000-4000-8000-000000000037';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Klausa Pengandaian Tanpa wenn & als ob (Irreale Vergleiche)', short_title = 'Pola U10 B2' WHERE id = 'd5100001-0000-4000-8000-000000000038';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Transisi & Argumen Goethe Schreiben/Sprechen', short_title = 'Praktik U10 B2' WHERE id = 'd5100001-0000-4000-8000-000000000039';
UPDATE lessons SET title = 'Tes Akhir Unit 10 (B2): Klausa Pengandaian Tanpa wenn & als ob (Irreale Vergleiche)', short_title = 'Tes Akhir Unit 10' WHERE id = 'd5100001-0000-4000-8000-000000000040';
UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman B2', short_title = 'Ujian Siap B2' WHERE id = 'd5100001-0000-4000-8000-000000000041';

UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000165';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000173';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000177';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000182';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000188';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000197';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000205';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000209';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000214';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000220';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000229';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000237';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000241';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000246';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000252';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000261';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000269';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000273';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000278';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000284';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000293';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000301';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000305';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000310';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000316';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000331';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000332';

UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mempertimbangkan).',
    content = '{"options": ["in Kraft treten", "Stellung nehmen zu", "in Betracht ziehen", "Kritik üben an"], "translation": "Mempertimbangkan", "sentence_template": "Angesichts der hohen Kosten sollten wir auch günstigere Alternativen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000161';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mulai berlaku).',
    content = '{"options": ["zur Sprache bringen", "Stellung nehmen zu", "in Kraft treten", "in Betracht ziehen"], "translation": "Mulai berlaku", "sentence_template": "Die neue Datenschutzverordnung wird am ersten Juli [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000162';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengangkat ke pembahasan).',
    content = '{"options": ["zur Sprache bringen", "in Betracht ziehen", "in Kraft treten", "Kritik üben an"], "translation": "Mengangkat ke pembahasan", "sentence_template": "Ich möchte diesen sensiblen Punkt heute im Meeting offen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000163';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memberi tanggapan resmi).',
    content = '{"options": ["in Kraft treten", "in Betracht ziehen", "zur Sprache bringen", "Stellung nehmen"], "translation": "Memberi tanggapan resmi", "sentence_template": "Der Pressesprecher wollte zunächst nicht zu den Vorwürfen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000164';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengkritik (+ an)).',
    content = '{"options": ["Stellung zu", "Betracht in", "Sprache zur", "Kritik an"], "translation": "Mengkritik (+ an)", "sentence_template": "Warum haben viele Fachleute [blank] dem neuen Entwurf geübt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000168';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dugaan hampir pasti (müssen)).',
    content = '{"options": ["muss", "könnte", "will", "dürfte"], "translation": "Dugaan hampir pasti (müssen)", "sentence_template": "Dugaan hampir pasti (95%): Das Licht im Büro brennt noch — die Chefin [blank] noch da sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000169';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kemungkinan besar (dürfte)).',
    content = '{"options": ["dürfte", "will", "soll", "muss"], "translation": "Kemungkinan besar (dürfte)", "sentence_template": "Dugaan cukup kuat (75%): Der neue Vertrag [blank] bis morgen fertig sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000170';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kabarnya / menurut rumor (sollen)).',
    content = '{"options": ["soll", "muss", "will", "kann"], "translation": "Kabarnya / menurut rumor (sollen)", "sentence_template": "Kabar/klaim pihak ketiga (katanya): Das Unternehmen [blank] demnächst einen neuen Standort in Berlin eröffnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000171';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengklaim dirinya (wollen)).',
    content = '{"options": ["muss", "dürfte", "soll", "will"], "translation": "Mengklaim dirinya (wollen)", "sentence_template": "Klaim diri sendiri yang diragukan: Der Bewerber [blank] fünf Jahre in der Schweiz gearbeitet haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000172';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kemungkinan terbuka (könnte)).',
    content = '{"options": ["könnte", "soll", "will", "muss"], "translation": "Kemungkinan terbuka (könnte)", "sentence_template": "Kemungkinan terbuka (50%): Der Fehler [blank] bei der letzten Datenübertragung entstanden sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000176';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasti (masa lalu)).',
    content = '{"options": ["soll", "darf", "will", "muss"], "translation": "Pasti (masa lalu)", "sentence_template": "Diskusi analisis: ''Das [blank] ein Missverständnis gewesen sein — so war mein Hinweis nicht gemeint.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000178';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengangkat ke pembahasan).',
    content = '{"options": ["in Kraft treten", "zur Sprache bringen", "Stellung nehmen", "Kritik üben"], "translation": "Mengangkat ke pembahasan", "sentence_template": "Mengangkat isu dalam rapat: ''Ich würde gern noch die personelle Lage [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000179';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bisa saja dipertimbangkan).',
    content = '{"options": ["will", "soll", "darf", "könnte"], "translation": "Bisa saja dipertimbangkan", "sentence_template": "Menimbang opsi: ''Eine Verlagerung der Produktion [blank] durchaus in Betracht gezogen werden.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000183';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasti (lampau)).',
    content = '{"options": ["will", "muss", "kann", "soll"], "translation": "Pasti (lampau)", "sentence_template": "Keyakinan hampir pasti di masa lalu: Sie ist völlig erschöpft — die Verhandlung [blank] sehr anstrengend gewesen sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000185';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengklaim dirinya).',
    content = '{"options": ["will", "kann", "muss", "dürfte"], "translation": "Mengklaim dirinya", "sentence_template": "Klaim diri sendiri yang diragukan: Der Politiker [blank] von den Unregelmäßigkeiten nichts gewusst haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000186';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mulai berlaku).',
    content = '{"options": ["in Betracht ziehen", "zur Sprache bringen", "Stellung nehmen", "in Kraft treten"], "translation": "Mulai berlaku", "sentence_template": "Wann wird die überarbeitete Betriebsvereinbarung offiziell [blank]?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000187';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Infinitiv dengan ''zu'').',
    content = '{"options": ["zu Stellung nehmen", "Stellung nehmen", "Stellung zu nehmen", "in Stellung nehmen"], "translation": "Infinitiv dengan ''zu''", "sentence_template": "Die Redaktion bat den Minister, zu den neuen Zahlen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000191';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tidak mungkin (kann nicht)).',
    content = '{"options": ["will", "soll", "kann", "muss"], "translation": "Tidak mungkin (kann nicht)", "sentence_template": "Mustahil secara logis: Das [blank] nicht wahr sein, denn die Zahlen stammen vom Statistischen Bundesamt!"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000192';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kehilangan benang merah).',
    content = '{"options": ["Nägel mit Köpfen gemacht", "über den Tellerrand geschaut", "den roten Faden verloren", "ins kalte Wasser gesprungen"], "translation": "Kehilangan benang merah", "sentence_template": "Entschuldigung, ich habe kurz [blank] — worüber sprachen wir gerade?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000193';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Keliru asumsi).',
    content = '{"options": ["am roten Faden", "über dem Tellerrand", "auf dem Holzweg", "im kalten Wasser"], "translation": "Keliru asumsi", "sentence_template": "Wenn du glaubst, das Projekt sei ohne Testphase fertig, bist du leider [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000194';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bertindak serius & tuntas).',
    content = '{"options": ["auf dem Holzweg sein", "ins kalte Wasser springen", "Nägel mit Köpfen machen", "den roten Faden verlieren"], "translation": "Bertindak serius & tuntas", "sentence_template": "Statt endlos zu diskutieren, sollten wir heute endlich [blank] und einen konkreten Plan beschließen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000195';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Langsung terjun menghadapi tantangan).',
    content = '{"options": ["auf dem Holzweg sein", "den roten Faden verlieren", "Nägel mit Köpfen machen", "ins kalte Wasser springen"], "translation": "Langsung terjun menghadapi tantangan", "sentence_template": "Am ersten Tag im neuen Job musste ich direkt [blank] und eine Kundenpräsentation übernehmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000196';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berada di asumsi keliru).',
    content = '{"options": ["im kalten Wasser", "ohne roten Faden", "auf dem Holzweg", "über dem Tellerrand"], "translation": "Berada di asumsi keliru", "sentence_template": "Mit deiner Vermutung über die Ursache des Fehlers bist du völlig [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000200';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasangan ''so + Adjektiv'').',
    content = '{"options": ["dass", "deshalb", "damit", "sodass"], "translation": "Pasangan ''so + Adjektiv''", "sentence_template": "Konsekutif (akibat, anak kalimat): Der Vortrag war so gut strukturiert, [blank] niemand den roten Faden verlor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000201';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sehingga (verba di akhir)).',
    content = '{"options": ["damit", "infolgedessen", "deshalb", "sodass"], "translation": "Sehingga (verba di akhir)", "sentence_template": "Konsekutif (akibat langsung): Die Bahn hatte eine Stunde Verspätung, [blank] wir den Beginn der Konferenz verpassten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000202';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Akibatnya (formal, V2)).',
    content = '{"options": ["infolgedessen", "weil", "damit", "sodass"], "translation": "Akibatnya (formal, V2)", "sentence_template": "Konsekutif (adverbia formal, V2): Die Nachfrage brach ein; [blank] musste das Werk seine Produktion drosseln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000203';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Agar (subjek berbeda)).',
    content = '{"options": ["um", "deshalb", "damit", "sodass"], "translation": "Agar (subjek berbeda)", "sentence_template": "Final (tujuan dengan subjek berbeda): Ich schicke Ihnen die Folien vorab, [blank] Sie sich gut vorbereiten können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000204';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Oleh karena itu (V2)).',
    content = '{"options": ["daher", "damit", "sodass", "obwohl"], "translation": "Oleh karena itu (V2)", "sentence_template": "Kausal (formal, V2): Mehrere Lieferanten fielen aus; [blank] verzögerte sich der gesamte Bauplan."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000208';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konsekuensinya (V2)).',
    content = '{"options": ["damit", "weil", "sodass", "folglich"], "translation": "Konsekuensinya (V2)", "sentence_template": "Dalam presentasi Goethe B2: ''Die Kosten steigen rasant; [blank] müssen wir neue Einsparpotenziale prüfen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000210';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Agar (subjek berbeda)).',
    content = '{"options": ["deshalb", "infolgedessen", "um", "damit"], "translation": "Agar (subjek berbeda)", "sentence_template": "Menjelaskan tujuan: ''Wir organisieren einen Austausch zwischen den Abteilungen, [blank] alle über den Tellerrand schauen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000211';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sehingga (anak kalimat)).',
    content = '{"options": ["deshalb", "sodass", "infolgedessen", "damit"], "translation": "Sehingga (anak kalimat)", "sentence_template": "Menghubungkan alasan: ''Er hat sehr überzeugend argumentiert, [blank] die Jury seinen Vorschlag annahm.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000215';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Akibatnya (V2)).',
    content = '{"options": ["damit", "weil", "infolgedessen", "sodass"], "translation": "Akibatnya (V2)", "sentence_template": "Das System stürzte ab; [blank] gingen die nicht gespeicherten Änderungen verloren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000217';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Agar).',
    content = '{"options": ["um", "deshalb", "infolgedessen", "damit"], "translation": "Agar", "sentence_template": "Sie bereitete die Beispiele sorgfältig vor, [blank] das Publikum dem Vortrag mühelos folgen konnte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000218';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Keliru asumsi).',
    content = '{"options": ["über dem Tellerrand", "auf dem Holzweg", "im kalten Wasser", "mit Nägeln"], "translation": "Keliru asumsi", "sentence_template": "Wer denkt, man könne B2 ohne regelmäßiges Sprechen bestehen, ist leider [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000219';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasangan ''so stark'').',
    content = '{"options": ["damit", "sodass", "dass", "deshalb"], "translation": "Pasangan ''so stark''", "sentence_template": "Es regnete so stark, [blank] die gesamte Veranstaltung nach drinnen verlegt werden musste."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000223';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berpikir terbuka).',
    content = '{"options": ["ins kalte Wasser zu fallen", "über den Tellerrand zu schauen", "auf dem Holzweg zu gehen", "den roten Faden zu halten"], "translation": "Berpikir terbuka", "sentence_template": "Wer immer nur eigene Routinen wiederholt, vergisst oft, [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000224';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Transisi energi).',
    content = '{"options": ["Ausstoß", "Klimawandel", "Energiewende", "Forschung"], "translation": "Transisi energi", "sentence_template": "Die [blank] zielt darauf ab, fossile Brennstoffe schrittweise durch Wind- und Solarenergie zu ersetzen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000225';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Emisi gas).',
    content = '{"options": ["Klimawandel", "Energiewende", "Forschung", "Ausstoß"], "translation": "Emisi gas", "sentence_template": "Um den [blank] von Treibhausgasen zu senken, investiert die Industrie in grünen Wasserstoff."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000226';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perubahan iklim).',
    content = '{"options": ["Ausstoß", "Energiewende", "Forschung", "Klimawandel"], "translation": "Perubahan iklim", "sentence_template": "Der weltweite [blank] führt zunehmend zu extremen Wetterereignissen wie Dürren und Starkregen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000227';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penelitian / riset).',
    content = '{"options": ["Ausstoß", "Klimawandel", "Forschung", "Energiewende"], "translation": "Penelitian / riset", "sentence_template": "Universitäten und Institute treiben die [blank] zu modernen Batteriespeichern intensiv voran."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000228';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv Plural dari erneuerbare Energien).',
    content = '{"options": ["erneuerbarer Energien", "erneuerbarer Energie", "erneuerbaren Energien", "erneuerbare Energien"], "translation": "Genitiv Plural dari erneuerbare Energien", "sentence_template": "Der Ausbau [blank] ist entscheidend, um die Klimaziele bis 2045 zu erreichen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000232';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menyediakan (zur Verfügung)).',
    content = '{"options": ["zur Verfügung", "zum Ausdruck", "in Betrieb", "in Frage"], "translation": "Menyediakan (zur Verfügung)", "sentence_template": "Funktionsverbgefüge (menyediakan): Die Stadt stellt Fördermittel für Solaranlagen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000233';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mempertanyakan).',
    content = '{"options": ["in Betrieb", "unter Beweis", "zur Verfügung", "in Frage"], "translation": "Mempertanyakan", "sentence_template": "Funktionsverbgefüge (mempertanyakan): Niemand stellt die Dringlichkeit des Klimaschutzes ernsthaft [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000234';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mulai dioperasikan).',
    content = '{"options": ["in Frage gestellt", "in Kauf genommen", "in Betrieb genommen", "zur Verfügung gestellt"], "translation": "Mulai dioperasikan", "sentence_template": "Funktionsverbgefüge (mulai beroperasi): Der neue Windpark in der Nordsee wurde gestern [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000235';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menerima risiko/konsekuensi).',
    content = '{"options": ["zur Verfügung gestellt", "in Betrieb genommen", "in Kauf genommen", "in Anspruch genommen"], "translation": "Menerima risiko/konsekuensi", "sentence_template": "Funktionsverbgefüge (menerima risiko): Für schnellen Profit wurden erhebliche Umweltschäden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000236';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Keputusan (treffen)).',
    content = '{"options": ["Verfügung", "Anspruch", "Beitrag", "Entscheidung"], "translation": "Keputusan (treffen)", "sentence_template": "Funktionsverbgefüge (mengambil keputusan): Das Parlament muss bald eine klare [blank] über die Kohleausstiegsfristen treffen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000240';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kontribusi).',
    content = '{"options": ["Anspruch", "Ausstoß", "Beitrag", "Betrieb"], "translation": "Kontribusi", "sentence_template": "Argumen Goethe B2: ''Jeder Einzelne kann im Alltag einen [blank] zum Klimaschutz leisten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000242';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menampakkan hasil (Wirkung ...)).',
    content = '{"options": ["genommen", "getreten", "gezeigt", "gestellt"], "translation": "Menampakkan hasil (Wirkung ...)", "sentence_template": "Menjelaskan dampak: ''Die Maßnahmen zur Senkung des Ausstoßes haben bereits erste Wirkung [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000243';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tersedia).',
    content = '{"options": ["in Betrieb", "in Kauf", "in Frage", "zur Verfügung"], "translation": "Tersedia", "sentence_template": "Menyebutkan sumber daya: ''Für das Forschungsprojekt stehen drei Millionen Euro [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000247';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba untuk ''zur Verfügung'').',
    content = '{"options": ["nimmt", "leistet", "tritt", "stellt"], "translation": "Verba untuk ''zur Verfügung''", "sentence_template": "Das Forschungsinstitut [blank] sämtliche Messwerte öffentlich zur Verfügung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000249';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menerima konsekuensi).',
    content = '{"options": ["in Betrieb", "in Kauf", "in Kraft", "in Frage"], "translation": "Menerima konsekuensi", "sentence_template": "Bei der Planung der Trasse wurden lange Bauzeiten [blank] genommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000250';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Emisi).',
    content = '{"options": ["Klimawandel", "Forschung", "Ausstoß", "Energiewende"], "translation": "Emisi", "sentence_template": "Der [blank] von Kohlendioxid im Verkehrssektor sinkt bisher nur sehr langsam."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000251';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penelitian).',
    content = '{"options": ["Klimawandel", "Ausstoß", "Forschung", "Energiewende"], "translation": "Penelitian", "sentence_template": "Eine solide [blank] ist die Grundlage für bezahlbare und saubere Energie."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000255';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mempertanyakan).',
    content = '{"options": ["in Kraft", "in Betrieb", "in Frage", "zur Verfügung"], "translation": "Mempertanyakan", "sentence_template": "Wir sollten die Ergebnisse der Klimastudie nicht leichtfertig [blank] stellen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000256';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelangkaan tenaga ahli).',
    content = '{"options": ["Chancengleichheit", "Wirtschaft", "Fachkräftemangel", "Arbeitsmarkt"], "translation": "Kelangkaan tenaga ahli", "sentence_template": "In der Pflege und im IT-Bereich bremst der [blank] das Wachstum vieler Unternehmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000257';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perubahan demografi).',
    content = '{"options": ["demografische Wandel", "Fachkräftemangel", "Arbeitsmarkt", "Chancengleichheit"], "translation": "Perubahan demografi", "sentence_template": "Der [blank] führt dazu, dass immer mehr Menschen in Rente gehen als junge nachrücken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000258';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesetaraan kesempatan).',
    content = '{"options": ["Wirtschaft", "Fachkräftemangel", "Arbeitsmarkt", "Chancengleichheit"], "translation": "Kesetaraan kesempatan", "sentence_template": "Ein gutes Bildungssystem sollte [blank] unabhängig von der sozialen Herkunft garantieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000259';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasar tenaga kerja).',
    content = '{"options": ["Fachkräftemangel", "Wirtschaft", "Chancengleichheit", "Arbeitsmarkt"], "translation": "Pasar tenaga kerja", "sentence_template": "Dank flexibler Arbeitsmodelle hat sich die Lage auf dem [blank] für Eltern verbessert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000260';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perekonomian).',
    content = '{"options": ["Arbeitsmarkt", "Chancengleichheit", "Fachkräftemangel", "Wirtschaft"], "translation": "Perekonomian", "sentence_template": "Wie reagiert die deutsche [blank] auf steigende Energiepreise und globale Konkurrenz?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000264';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasangan ''je'' (semakin)).',
    content = '{"options": ["als", "ob", "wie", "desto"], "translation": "Pasangan ''je'' (semakin)", "sentence_template": "Je früher Kinder gefördert werden, [blank] besser sind ihre Bildungschancen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000265';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Komparativ + Verba langsung).',
    content = '{"options": ["stärker", "ist stärker", "stärker ist", "sie ist stärker"], "translation": "Komparativ + Verba langsung", "sentence_template": "Je qualifizierter die Bewerberin ist, desto [blank] sie auf dem Arbeitsmarkt gefragt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000266';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sinonim ''desto'').',
    content = '{"options": ["als", "dass", "wie", "umso"], "translation": "Sinonim ''desto''", "sentence_template": "Je älter die Gesellschaft wird, [blank] dringender braucht das Land Zuwanderung von Fachkräften."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000267';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba V2 langsung setelah Komparativ).',
    content = '{"options": ["sie finden", "zu finden", "finden", "gefunden"], "translation": "Verba V2 langsung setelah Komparativ", "sentence_template": "Je mehr Unternehmen flexible Arbeitszeiten anbieten, desto leichter [blank] sie neue Talente."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000268';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perbandingan setara (genauso ...)).',
    content = '{"options": ["als", "desto", "umso", "wie"], "translation": "Perbandingan setara (genauso ...)", "sentence_template": "Perbandingan berimbang: Die duale Ausbildung in Deutschland ist genauso angesehen [blank] ein Hochschulstudium."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000272';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasangan ''je'').',
    content = '{"options": ["wie", "weil", "als", "desto"], "translation": "Pasangan ''je''", "sentence_template": "Esai Goethe B2: ''Je besser die Kinderbetreuung ausgebaut ist, [blank] eher können beide Eltern voll arbeiten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000274';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Daripada (setelah Komparativ)).',
    content = '{"options": ["wie", "umso", "als", "desto"], "translation": "Daripada (setelah Komparativ)", "sentence_template": "Membandingkan sistem: ''In Großstädten ist der Wohnraum deutlich knapper [blank] in ländlichen Regionen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000275';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Semakin lebar (immer + Komparativ)).',
    content = '{"options": ["weit", "desto weiter", "weiter", "am weitesten"], "translation": "Semakin lebar (immer + Komparativ)", "sentence_template": "Menyampaikan tren: ''Die Schere zwischen Arm und Reich öffnet sich immer [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000279';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba V2 langsung setelah Komparativ).',
    content = '{"options": ["wird sein", "ist", "hat", "sein"], "translation": "Verba V2 langsung setelah Komparativ", "sentence_template": "Je transparenter das Bewerbungsverfahren gestaltet wird, desto größer [blank] die Chancengleichheit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000281';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perubahan demografi).',
    content = '{"options": ["Arbeitsmarkt", "Fachkräftemangel", "demografische Wandel", "Chancengleichheit"], "translation": "Perubahan demografi", "sentence_template": "Der [blank] stellt das Renten- und Gesundheitssystem vor große finanzielle Aufgaben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000282';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Daripada).',
    content = '{"options": ["wie", "desto", "umso", "als"], "translation": "Daripada", "sentence_template": "Die Arbeitslosenquote liegt in diesem Jahr deutlich niedriger [blank] im Vorjahr."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000283';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasar tenaga kerja).',
    content = '{"options": ["Arbeitsmarkt", "Wirtschaft", "Chancengleichheit", "Fachkräftemangel"], "translation": "Pasar tenaga kerja", "sentence_template": "Auf dem modernen [blank] gewinnen digitale Kompetenzen rasant an Bedeutung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000287';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesetaraan kesempatan).',
    content = '{"options": ["Fachkräftemangel", "demografischen Wandel", "Arbeitsmarkt", "Chancengleichheit"], "translation": "Kesetaraan kesempatan", "sentence_template": "Je konsequenter wir [blank] fördern, desto gerechter wird unsere Gesellschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000288';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Oleh karenanya).',
    content = '{"options": ["im Gegensatz zu", "darüber hinaus", "demzufolge", "dennoch"], "translation": "Oleh karenanya", "sentence_template": "Die Mieten sind stark gestiegen; [blank] müssen viele Pendler weiter außerhalb wohnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000289';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Namun demikian).',
    content = '{"options": ["demzufolge", "daraus folgt", "darüber hinaus", "dennoch"], "translation": "Namun demikian", "sentence_template": "Das Projekt war kostenintensiv; [blank] hat es sich langfristig gelohnt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000290';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Selain itu / lebih jauh lagi).',
    content = '{"options": ["dennoch", "darüber hinaus", "im Gegensatz zu", "demzufolge"], "translation": "Selain itu / lebih jauh lagi", "sentence_template": "Die neue App spart Zeit; [blank] reduziert sie Fehler bei der Dateneingabe."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000291';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berlawanan dengan).',
    content = '{"options": ["Demzufolge", "Dennoch", "Im Gegensatz zu", "Darüber hinaus"], "translation": "Berlawanan dengan", "sentence_template": "[blank] früheren Studien berücksichtigt die neue Umfrage auch kleinere Betriebe."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000292';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dari situ disimpulkan).',
    content = '{"options": ["dennoch", "darüber hinaus", "im Gegensatz zu", "daraus folgt"], "translation": "Dari situ disimpulkan", "sentence_template": "Die Bewerberzahl ist zurückgegangen; [blank], dass wir unsere Stellenanzeigen moderner gestalten müssen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000296';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Inversi formal ''apabila'' (sollen)).',
    content = '{"options": ["Sollten", "Haben", "Würden", "Wenn"], "translation": "Inversi formal ''apabila'' (sollen)", "sentence_template": "Pengandaian formal tanpa ''wenn'': [blank] Sie weitere Fragen haben, stehen wir Ihnen jederzeit zur Verfügung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000297';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Seolah-olah (verba di akhir)).',
    content = '{"options": ["obwohl", "sodass", "als ob", "als wenn"], "translation": "Seolah-olah (verba di akhir)", "sentence_template": "Perbandingan imajiner ''als ob'': Er spricht so souverän über das Thema, [blank] er jahrelang in diesem Bereich geforscht hätte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000298';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (als + Konjunktiv II (inversi)).',
    content = '{"options": ["hatte", "würde", "hätte", "ob"], "translation": "als + Konjunktiv II (inversi)", "sentence_template": "Perbandingan imajiner tanpa ''ob'' (inversi): Sie tat so, als [blank] sie den Fehler gar nicht bemerkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000299';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Seandainya kita punya (tanpa wenn)).',
    content = '{"options": ["Wären", "Hätten", "Wenn", "Haben"], "translation": "Seandainya kita punya (tanpa wenn)", "sentence_template": "Pengandaian tanpa ''wenn'' (Konjunktiv II): [blank] wir mehr Budget, könnten wir das Projekt sofort ausweiten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000300';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II dari ''sein'' (plural)).',
    content = '{"options": ["waren", "seien", "sind", "wären"], "translation": "Konjunktiv II dari ''sein'' (plural)", "sentence_template": "Klausa ''als ob'' masa kini: Viele verhalten sich, als ob die Ressourcen der Erde unbegrenzt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000304';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apabila (formal)).',
    content = '{"options": ["Würden", "Wären", "Hätten", "Sollten"], "translation": "Apabila (formal)", "sentence_template": "Penutup email resmi Goethe B2 Schreiben Teil 2: ''[blank] Sie noch Rückfragen haben, stehe ich Ihnen gerne zur Verfügung.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000306';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (als + Konjunktiv II (inversi)).',
    content = '{"options": ["wird", "ob", "hätte", "würde"], "translation": "als + Konjunktiv II (inversi)", "sentence_template": "Mengkritik sikap dalam diskusi: ''Manchmal wirkt es so, als [blank] das Problem einfach ignoriert.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000307';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Namun demikian).',
    content = '{"options": ["darüber hinaus", "dennoch", "demzufolge", "daraus folgt"], "translation": "Namun demikian", "sentence_template": "Memperkuat kesimpulan: ''Die Kosten sind hoch; [blank] überwiegt der gesellschaftliche Nutzen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000311';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apabila (tunggal)).',
    content = '{"options": ["Sollte", "Hätte", "Würde", "Wenn"], "translation": "Apabila (tunggal)", "sentence_template": "Pengandaian formal tanpa ''wenn'': [blank] der Termin nicht passen, schlagen Sie bitte einen Ersatztermin vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000313';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (als + Konjunktiv II (tanpa ob)).',
    content = '{"options": ["hätte", "ob", "wäre", "hatte"], "translation": "als + Konjunktiv II (tanpa ob)", "sentence_template": "Perbandingan imajiner: Er blickte auf die Zahlen, als [blank] er sie zum ersten Mal gesehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000314';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Oleh karenanya).',
    content = '{"options": ["im Gegensatz zu", "dennoch", "demzufolge", "darüber hinaus"], "translation": "Oleh karenanya", "sentence_template": "Die Teilnehmerzahl hat sich verdoppelt; [blank] benötigen wir einen größeren Veranstaltungssaal."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000315';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Selain itu).',
    content = '{"options": ["im Gegensatz zu", "daraus folgt", "darüber hinaus", "dennoch"], "translation": "Selain itu", "sentence_template": "Die Ergebnisse sind überzeugend; [blank] lassen sie sich leicht auf andere Bereiche übertragen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000319';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berlawanan dengan).',
    content = '{"options": ["Dennoch", "Demzufolge", "Im Gegensatz zu", "Darüber hinaus"], "translation": "Berlawanan dengan", "sentence_template": "[blank] der vorherigen Version verbraucht das neue Gerät deutlich weniger Strom."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000320';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nominalisasi ''nachdem'').',
    content = '{"options": ["Während der Einführung", "Nach der Einführung", "Ohne die Einführung", "Trotz der Einführung"], "translation": "Nominalisasi ''nachdem''", "sentence_template": "[Lesen Teil 1] Ubah ke gaya nominal berita: [blank] des neuen Gesetzes müssen Anbieter Nutzerdaten strenger schützen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000321';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasif Konjunktiv II Lampau).',
    content = '{"options": ["würde", "ist", "hätte", "wäre"], "translation": "Pasif Konjunktiv II Lampau", "sentence_template": "[Sprachbausteine] Wenn wir den Lieferanten früher informiert hätten, [blank] der Engpass vermieden worden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000322';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II (plural setelah Alle)).',
    content = '{"options": ["eingehenden", "eingegangene", "eingegangenen", "eingegangen"], "translation": "Partizip II (plural setelah Alle)", "sentence_template": "[Lesen Teil 2] Alle bis Freitag [blank] Anträge werden noch in diesem Monat bearbeitet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000323';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Zustandspassiv).',
    content = '{"options": ["wird", "wurde", "hat", "ist"], "translation": "Zustandspassiv", "sentence_template": "[Sprachbausteine] Der Vertrag [blank] bereits unterschrieben und liegt der Geschäftsleitung vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000324';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Alternatif pasif (plural)).',
    content = '{"options": ["haben sich", "lassen sich", "sind zu", "werden sich"], "translation": "Alternatif pasif (plural)", "sentence_template": "[Sprachbausteine] Komplexe Konflikte im Team [blank] selten ohne ein persönliches Gespräch lösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000325';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kabarnya (modal subjektif)).',
    content = '{"options": ["will", "muss", "darf", "soll"], "translation": "Kabarnya (modal subjektif)", "sentence_template": "[Lesen Teil 3] Laut aktuellen Berichten [blank] die neue Bahnstrecke schon nächstes Jahr eröffnet werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000326';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Akibatnya (V2)).',
    content = '{"options": ["damit", "sodass", "infolgedessen", "obwohl"], "translation": "Akibatnya (V2)", "sentence_template": "[Schreiben Teil 1] Die Mieten in Ballungsräumen steigen rasant; [blank] pendeln immer mehr Berufstätige."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000327';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menyediakan).',
    content = '{"options": ["zur Verfügung", "in Frage", "in Kauf", "in Betrieb"], "translation": "Menyediakan", "sentence_template": "[Sprachbausteine] Die Gemeinde stellt für lokale Klimaprojekte zusätzliche Mittel [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000328';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Komparativ + Verba).',
    content = '{"options": ["ist entspannter", "entspannt ist", "entspannter", "entspannter ist"], "translation": "Komparativ + Verba", "sentence_template": "[Sprachbausteine] Je früher man mit der Prüfungsvorbereitung beginnt, desto [blank] man am Prüfungstag."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000329';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apabila (formal tanpa wenn)).',
    content = '{"options": ["Hätten", "Wären", "Würden", "Sollten"], "translation": "Apabila (formal tanpa wenn)", "sentence_template": "[Schreiben Teil 2] [blank] Sie mit dem geänderten Termin einverstanden sein, bitte ich um eine kurze Bestätigung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000330';

UPDATE exercises
SET prompt = 'Susun kalimat proporsional: ''Semakin baik pendidikannya, semakin tinggi gajinya.''',
    content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["höher", "Ausbildung", "das", "Gehalt.", "ist", "die", "desto", "Je", "besser", "ist,"], "target_translation": "Semakin baik pendidikannya, semakin tinggi gajinya."}'::jsonb,
    correct_answer = '["Je", "besser", "die", "Ausbildung", "ist,", "desto", "höher", "ist", "das", "Gehalt."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000270';
UPDATE exercises
SET prompt = 'Susun kalimat ''als ob'': ''Tampaknya seolah-olah kesepakatan itu sudah tercapai.''',
    content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Es", "bereits", "wäre.", "eine", "als", "Einigung", "worden", "sieht", "so", "aus,", "ob", "erzielt"], "target_translation": "als ob"}'::jsonb,
    correct_answer = '["Es", "sieht", "so", "aus,", "als", "ob", "eine", "Einigung", "bereits", "erzielt", "worden", "wäre."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000302';

COMMIT;
