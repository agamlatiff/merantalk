-- Down migration 000081: Restore pre-000081 German C2 Stage 1 (Units 1-5)
BEGIN;

UPDATE units
SET title = 'Nuansa Nada, Ironi & Pragmatik: Ausklammerung & Nachfeld',
    description = 'Kosakata presisi tinggi untuk menangkap sindiran halus, understatement, dan ketajaman sosial C2. Fokus pola tata bahasa: Memindahkan unsur perbandingan atau frasa preposisional panjang ke luar kurung kalimat (Nachfeld) demi kejelasan ritme.'
WHERE id = 'd5000001-0000-4000-8000-000000000023';
UPDATE units
SET title = 'Filsafat, Budaya & Kehidupan Modern: Konjunktiv I & II Lanjut dalam Diskursus Kritis',
    description = 'Kosakata literer setara esais Jerman untuk membahas makna hidup, seni, dan perubahan zaman. Fokus pola tata bahasa: Menguasai bentuk Konjunktiv I berkelas sastra/akademik serta pergantian sadar ke Konjunktiv II untuk menyiratkan keraguan.'
WHERE id = 'd5000001-0000-4000-8000-000000000024';
UPDATE units
SET title = 'Retorika Eksekutif, Direksi & Diplomasi: Klausa Konsesif & Kondisional Emfatik',
    description = 'Kosakata tingkat C-Suite (Vorstand), komunikasi krisis, dan diplomasi pemangku kepentingan. Fokus pola tata bahasa: Membentuk konsesi bernuansa retoris tinggi dan syarat hipotetis formal dalam debat tingkat eksekutif dan sastra.'
WHERE id = 'd5000001-0000-4000-8000-000000000025';
UPDATE units
SET title = 'Hukum Kontrak, Regulasi & Tata Kelola: Funktionsverbgefüge & Idiomatik Tingkat Tinggi',
    description = 'Kosakata hukum bisnis, kekayaan intelektual, dan perjanjian formal berbahasa Jerman. Fokus pola tata bahasa: Menguasai ungkapan verba-nomina tingkat C2 untuk bahasa hukum, diplomasi, direksi, dan karya ilmiah.'
WHERE id = 'd5000001-0000-4000-8000-000000000026';
UPDATE units
SET title = 'Idiom Eksekutif & Negosiasi: Klausa Partisip Lepas & Konstruksi Absolut (Partizipialkonstruktionen)',
    description = 'Idiom tajam bernuansa tinggi yang dipakai pimpinan, diplomat, dan komentator politik Jerman. Fokus pola tata bahasa: Menggunakan konstruksi partisip lepas dan absolut di awal kalimat untuk kompresi gaya bahasa esai dan sastra.'
WHERE id = 'd5000001-0000-4000-8000-000000000027';

-- Restore lessons metadata
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Nuansa Nada, Ironi & Pragmatik', short_title = 'Kosakata U1 C2' WHERE id = 'd5100001-0000-4000-8000-000000000083';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Ausklammerung & Nachfeld: Ritme Kalimat Kompleks Gaya Editorial', short_title = 'Pola U1 C2' WHERE id = 'd5100001-0000-4000-8000-000000000084';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Nuansa Nada, Ironi & Pragmatik', short_title = 'Praktik U1 C2' WHERE id = 'd5100001-0000-4000-8000-000000000085';
UPDATE lessons SET title = 'Tes Akhir Unit 1 (C2): Ausklammerung & Nachfeld', short_title = 'Tes Akhir Unit 1' WHERE id = 'd5100001-0000-4000-8000-000000000086';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Filsafat, Budaya & Kehidupan Modern', short_title = 'Kosakata U2 C2' WHERE id = 'd5100001-0000-4000-8000-000000000087';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konjunktiv I & II Lanjut dalam Diskursus Kritis & Referat (sei/würde/hätte)', short_title = 'Pola U2 C2' WHERE id = 'd5100001-0000-4000-8000-000000000088';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Filsafat, Budaya & Kehidupan Modern', short_title = 'Praktik U2 C2' WHERE id = 'd5100001-0000-4000-8000-000000000089';
UPDATE lessons SET title = 'Tes Akhir Unit 2 (C2): Konjunktiv I & II Lanjut dalam Diskursus Kritis & Referat (sei/würde/hätte)', short_title = 'Tes Akhir Unit 2' WHERE id = 'd5100001-0000-4000-8000-000000000090';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Retorika Eksekutif, Direksi & Diplomasi', short_title = 'Kosakata U3 C2' WHERE id = 'd5100001-0000-4000-8000-000000000091';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Klausa Konsesif & Kondisional Emfatik (wie ... auch immer, sofern)', short_title = 'Pola U3 C2' WHERE id = 'd5100001-0000-4000-8000-000000000092';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Retorika Eksekutif, Direksi & Diplomasi', short_title = 'Praktik U3 C2' WHERE id = 'd5100001-0000-4000-8000-000000000093';
UPDATE lessons SET title = 'Tes Akhir Unit 3 (C2): Klausa Konsesif & Kondisional Emfatik', short_title = 'Tes Akhir Unit 3' WHERE id = 'd5100001-0000-4000-8000-000000000094';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Hukum Kontrak, Regulasi & Tata Kelola', short_title = 'Kosakata U4 C2' WHERE id = 'd5100001-0000-4000-8000-000000000095';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Funktionsverbgefüge Tingkat Tinggi (in Abrede stellen, Rechnung tragen)', short_title = 'Pola U4 C2' WHERE id = 'd5100001-0000-4000-8000-000000000096';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Hukum Kontrak, Regulasi & Tata Kelola', short_title = 'Praktik U4 C2' WHERE id = 'd5100001-0000-4000-8000-000000000097';
UPDATE lessons SET title = 'Tes Akhir Unit 4 (C2): Funktionsverbgefüge & Idiomatik Tingkat Tinggi', short_title = 'Tes Akhir Unit 4' WHERE id = 'd5100001-0000-4000-8000-000000000098';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Idiom Eksekutif & Negosiasi', short_title = 'Kosakata U5 C2' WHERE id = 'd5100001-0000-4000-8000-000000000099';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Klausa Partisip Lepas & Konstruksi Absolut (Partizipialkonstruktionen)', short_title = 'Pola U5 C2' WHERE id = 'd5100001-0000-4000-8000-000000000100';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Idiom Eksekutif & Negosiasi', short_title = 'Praktik U5 C2' WHERE id = 'd5100001-0000-4000-8000-000000000101';
UPDATE lessons SET title = 'Tes Akhir Unit 5 (C2): Klausa Partisip Lepas & Konstruksi Absolut (Partizipialkonstruktionen)', short_title = 'Tes Akhir Unit 5' WHERE id = 'd5100001-0000-4000-8000-000000000102';

-- Restore listening prompts
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000677';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000685';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000689';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000694';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000700';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000709';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000717';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000721';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000726';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000732';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000741';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000749';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000753';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000758';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000764';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000773';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000781';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000785';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000790';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000796';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000805';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000813';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000817';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000822';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000828';

-- Restore fill_blank prompts & content
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Puncak gagasan tajam).',
    content = '{"options": ["Pointe", "Unterton", "Doppelbödigkeit", "Untertreibung"], "translation": "Puncak gagasan tajam", "sentence_template": "Der Essay glänzt durch eine treffsichere [blank], die das gesamte Argument im Schlusssatz auf den Punkt bringt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000673';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nada tersirat).',
    content = '{"options": ["Pointe", "Ironie", "Untertreibung", "Unterton"], "translation": "Nada tersirat", "sentence_template": "In seiner scheinbar sachlichen Stellungnahme schwang ein deutlich kritischer [blank] mit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000674';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pernyataan merendah / understatement).',
    content = '{"options": ["Doppelbödigkeit", "Unterton", "Untertreibung", "Pointe"], "translation": "Pernyataan merendah / understatement", "sentence_template": "Zu sagen, die Finanzkrise sei ''eine kleine Delle'' gewesen, ist eine geradezu klassische [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000675';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Makna ganda tersirat).',
    content = '{"options": ["Untertreibung", "Pointe", "Unterton", "Doppelbödigkeit"], "translation": "Makna ganda tersirat", "sentence_template": "Gerade die sprachliche [blank] verleiht dem Roman seine literarische Spannung zwischen Humor und Melancholie."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000676';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ironi).',
    content = '{"options": ["Pointe", "Untertreibung", "Unterton", "Ironie"], "translation": "Ironi", "sentence_template": "Mit beißender [blank] kommentierte der Kolumnist die verspätete Krisenreaktion des Ministeriums."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000680';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perbandingan di Nachfeld).',
    content = '{"options": ["als ursprünglich erwartet", "ursprünglich erwartet als", "wie ursprünglich erwartet", "erwartet ursprünglich als"], "translation": "Perbandingan di Nachfeld", "sentence_template": "Ausklammerung perbandingan di Nachfeld: Der Vortrag hat weit mehr Kontroversen ausgelöst [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000681';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Frasa preposisional panjang di Nachfeld).',
    content = '{"options": ["die langfristigen Folgen der neuen Medienregulierung", "über die langfristigen Folgen diskutiert", "über die langfristigen Folgen der neuen Medienregulierung", "dass über die langfristigen Folgen diskutiert"], "translation": "Frasa preposisional panjang di Nachfeld", "sentence_template": "Ausklammerung frasa preposisional panjang: Wir haben im Ausschuss stundenlang diskutiert [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000682';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Batas kaidah Ausklammerung).',
    content = '{"options": ["objek Akkusativ pendek tanpa perluasan (''das Buch'')", "anak kalimat (Nebensatz) atau konstruksi infinitif dengan ''zu''", "frasa preposisional panjang yang ingin ditonjolkan", "klausa perbandingan dengan ''als'' atau ''wie''"], "translation": "Batas kaidah Ausklammerung", "sentence_template": "Dalam bahasa Jerman baku, elemen yang TIDAK lazim diletakkan di Nachfeld (Ausklammerung) adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000683';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nachfeld dengan ''mit + Dativ'').',
    content = '{"options": ["einer derart schnellen Verschiebung der politischen Mehrheiten", "mit einer derart schnellen Verschiebung der politischen Mehrheiten", "dass mit einer schnellen Verschiebung", "mit der schnell"], "translation": "Nachfeld dengan ''mit + Dativ''", "sentence_template": "Ausklammerung gaya sastra/pidato: Niemand hätte damals gerechnet [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000684';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nachfeld setelah verba akhir Nebensatz).',
    content = '{"options": ["scharfe Angriffe in den sozialen Medien", "weil die scharfen Angriffe in den Medien", "von den scharfen Angriffen in den sozialen Medien", "den scharfen Angriffen in den sozialen Medien"], "translation": "Nachfeld setelah verba akhir Nebensatz", "sentence_template": "Ausklammerung pada anak kalimat: Es ist bemerkenswert, dass sie sich nicht einschüchtern ließ [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000688';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nada ironis tersirat).',
    content = '{"options": ["eine sachliche Pointe", "eine reine Zustimmung", "ein offenes Lob", "ein ironischer Unterton"], "translation": "Nada ironis tersirat", "sentence_template": "Menangkap nuansa lisan: ''Wenn er von einer \"interessanten Entscheidung\" spricht, schwingt darin unverkennbar [blank] mit.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000690';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nachfeld retoris dengan ''angesichts'').',
    content = '{"options": ["im eigenen Umfeld offensichtlicher", "offensichtliche Ungerechtigkeiten im eigenen Umfeld", "angesichts offensichtlicher Ungerechtigkeiten im eigenen Umfeld", "dass offensichtliche Ungerechtigkeiten"], "translation": "Nachfeld retoris dengan ''angesichts''", "sentence_template": "Ausklammerung untuk penekanan: ''Man darf nicht schweigen [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000691';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perbandingan komparatif).',
    content = '{"options": ["denn viele Fachaufsätze", "als viele Fachaufsätze", "wie viele Fachaufsätze", "viele Fachaufsätze als"], "translation": "Perbandingan komparatif", "sentence_template": "Menilai gaya tulisan: ''Der Artikel liest sich flüssiger [blank], obwohl er ein hochkomplexes Thema behandelt.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000695';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Klausa perbandingan di Nachfeld).',
    content = '{"options": ["dass alle Beteiligten zunächst geahnt hatten", "ob alle Beteiligten zunächst geahnt hatten", "als alle Beteiligten zunächst geahnt hatten", "wie alle Beteiligten zunächst geahnt hatten"], "translation": "Klausa perbandingan di Nachfeld", "sentence_template": "Ausklammerung: Die Reform hat tiefgreifendere Spuren hinterlassen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000697';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Puncak gagasan tajam).',
    content = '{"options": ["Untertreibung", "Unterton", "Doppelbödigkeit", "Pointe"], "translation": "Puncak gagasan tajam", "sentence_template": "Die [blank] seines Kommentars bestand darin, dass er die Kritiker mit ihren eigenen Zitaten widerlegte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000698';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nachfeld setelah ''erinnerte'').',
    content = '{"options": ["die historische Verantwortung der europäischen Demokratien", "über die historische Verantwortung", "mit der historischen Verantwortung", "an die historische Verantwortung der europäischen Demokratien"], "translation": "Nachfeld setelah ''erinnerte''", "sentence_template": "Ausklammerung frasa preposisional: Die Rednerin erinnerte eindringlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000699';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Makna ganda tersirat).',
    content = '{"options": ["Unterton", "Pointe", "Untertreibung", "Doppelbödigkeit"], "translation": "Makna ganda tersirat", "sentence_template": "Die [blank] der Szene wird erst beim zweiten Lesen wirklich fassbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000703';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (sich abfinden mit (Nachfeld)).',
    content = '{"options": ["mit dem Verlust der redaktionellen Unabhängigkeit", "über den Verlust der Unabhängigkeit", "den Verlust der redaktionellen Unabhängigkeit", "für den Verlust der Unabhängigkeit"], "translation": "sich abfinden mit (Nachfeld)", "sentence_template": "Ausklammerung: Er hat sich niemals abgefunden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000704';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kedewasaan berpikir mandiri).',
    content = '{"options": ["Vergänglichkeit", "Mündigkeit", "Entfremdung", "Schnelllebigkeit"], "translation": "Kedewasaan berpikir mandiri", "sentence_template": "Immanuel Kant definierte Aufklärung als den Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit hin zur [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000705';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ritme hidup serba cepat).',
    content = '{"options": ["Schnelllebigkeit", "Vergänglichkeit", "Entfremdung", "Mündigkeit"], "translation": "Ritme hidup serba cepat", "sentence_template": "Die digitale [blank] unseres Alltags lässt kaum noch Raum für ruhige Kontemplation."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000706';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Keterasingan / alienasi).',
    content = '{"options": ["Vergänglichkeit", "Entfremdung", "Mündigkeit", "Zeitgeist"], "translation": "Keterasingan / alienasi", "sentence_template": "Viele Soziologen beobachten eine wachsende [blank] der Menschen von ihrer eigenen Arbeit und Gemeinschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000707';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Semangat zaman).',
    content = '{"options": ["Mündigkeit", "Zeitgeist", "Entfremdung", "Vergänglichkeit"], "translation": "Semangat zaman", "sentence_template": "Architektur, Mode und Literatur spiegeln stets den jeweiligen [blank] ihrer Epoche wider."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000708';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kefanaan).',
    content = '{"options": ["Vergänglichkeit", "Zeitgeist", "Mündigkeit", "Schnelllebigkeit"], "translation": "Kefanaan", "sentence_template": "Das Barockzeitalter war tief geprägt vom Bewusstsein der menschlichen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000712';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''bringen'').',
    content = '{"options": ["bringt", "würde bringen", "brachte", "bringe"], "translation": "Konjunktiv I ''bringen''", "sentence_template": "Konjunktiv I sastra/akademik (2. Sg./3. Sg. berkelas tinggi): Der Autor legt dar, die Moderne [blank] den Menschen zugleich Freiheit und Entfremdung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000713';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II (menyiratkan keraguan)).',
    content = '{"options": ["könne", "konnte", "könnte", "kann"], "translation": "Konjunktiv II (menyiratkan keraguan)", "sentence_template": "Pergantian sadar ke Konjunktiv II untuk menyiratkan keraguan (Distanzierung): Der Kritiker behauptet, die Technik [blank] allein alle Sinnfragen lösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000714';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''gehen'').',
    content = '{"options": ["geht", "ging", "ginge", "gehe"], "translation": "Konjunktiv I ''gehen''", "sentence_template": "Konjunktiv I bentuk jarang namun baku pada C2 (verba ''gehen''): Der Philosoph schreibt, es [blank] ihm nicht um bloße Nostalgie, sondern um Mündigkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000715';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I Perfekt Passiv).',
    content = '{"options": ["wäre", "ist", "sei", "war"], "translation": "Konjunktiv I Perfekt Passiv", "sentence_template": "Konjunktiv I bentuk lampau pasif: Der Historiker verweist darauf, diese Deutung [blank] schon im 19. Jahrhundert widerlegt worden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000716';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II sintetis ''kennen'').',
    content = '{"options": ["kennte", "kennt", "kenne", "kannte"], "translation": "Konjunktiv II sintetis ''kennen''", "sentence_template": "Konjunktiv II literer (bukan ''würde''): Wenn die Gesellschaft nur noch Effizienz [blank], ginge ihr menschlicher Kern verloren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000720';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''erzeugen'').',
    content = '{"options": ["erzeugt", "erzeugte", "erzeugen", "erzeuge"], "translation": "Konjunktiv I ''erzeugen''", "sentence_template": "Referat C2 (tanpa pengulangan ''dass''): ''Die Soziologin konstatiert, die ständige Erreichbarkeit [blank] neue Formen der Entfremdung.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000722';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Semangat zaman).',
    content = '{"options": ["Vergänglichkeit", "Mündigkeit", "Zeitgeist", "Schnelllebigkeit"], "translation": "Semangat zaman", "sentence_template": "Menyiratkan jarak kritis: ''Der Kommentator gibt vor, das Rezept gegen den [blank] der Orientierungslosigkeit gefunden zu haben.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000723';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''mögen'').',
    content = '{"options": ["mag", "möge", "möchte", "mochte"], "translation": "Konjunktiv I ''mögen''", "sentence_template": "Konjunktiv I pada modal ''mögen'': ''Man [blank] einwenden, diese Sichtweise sei zu pessimistisch.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000727';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv I ''halten'').',
    content = '{"options": ["hielt", "hielte", "hält", "halte"], "translation": "Konjunktiv I ''halten''", "sentence_template": "Konjunktiv I (verba kuat ''halten''): Die Philosophin erläutert, sie [blank] die Beschleunigung des Alltags für demokratisch riskant."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000729';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II ''verfügen'').',
    content = '{"options": ["Verfüge", "Würde verfügen", "Verfügt", "Verfügte"], "translation": "Konjunktiv II ''verfügen''", "sentence_template": "Konjunktiv II sintetis: [blank] der Mensch nicht über Sprache, bliebe ihm abstraktes Denken verschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000730';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ritme serba cepat).',
    content = '{"options": ["Mündigkeit", "Vergänglichkeit", "Zeitgeist", "Schnelllebigkeit"], "translation": "Ritme serba cepat", "sentence_template": "Die zunehmende [blank] moderner Arbeitswelten erschwert oft tiefgehende soziale Bindungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000731';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II untuk jarak skeptis).',
    content = '{"options": ["habe", "hatte", "hat", "hätte"], "translation": "Konjunktiv II untuk jarak skeptis", "sentence_template": "Distanzierung (keraguan tajam): Der Redner behauptete vollmundig, seine Theorie [blank] sämtliche Rätsel der Kulturgeschichte gelöst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000735';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kedewasaan berpikir mandiri).',
    content = '{"options": ["Vergänglichkeit", "Entfremdung", "Mündigkeit", "Schnelllebigkeit"], "translation": "Kedewasaan berpikir mandiri", "sentence_template": "In der Philosophie steht [blank] für die Fähigkeit, unabhängig von fremder Leitung zu urteilen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000736';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dewan direksi eksekutif).',
    content = '{"options": ["Aufsichtsrat", "Tragweite", "Federführung", "Vorstand"], "translation": "Dewan direksi eksekutif", "sentence_template": "Der [blank] einer deutschen Aktiengesellschaft leitet das operative Geschäft eigenverantwortlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000737';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dewan komisaris pengawas).',
    content = '{"options": ["Krisenkommunikation", "Federführung", "Vorstand", "Aufsichtsrat"], "translation": "Dewan komisaris pengawas", "sentence_template": "In der dualen Unternehmensverfassung überwacht der [blank] die strategischen Entscheidungen des Vorstands."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000738';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kepemimpinan / koordinasi utama).',
    content = '{"options": ["Krisenkommunikation", "Aufsichtsrat", "Tragweite", "Federführung"], "translation": "Kepemimpinan / koordinasi utama", "sentence_template": "Das Wirtschaftsministerium übernimmt die [blank] bei der Koordinierung des neuen Infrastrukturpakets."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000739';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Cakupan dampak jangka panjang).',
    content = '{"options": ["Federführung", "Tragweite", "Vorstand", "Krisenkommunikation"], "translation": "Cakupan dampak jangka panjang", "sentence_template": "Die volle [blank] dieser geopolitischen Entscheidung wird sich erst in den kommenden Jahrzehnten zeigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000740';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dewan direksi).',
    content = '{"options": ["Federführung", "Krisenkommunikation", "Vorstand", "Tragweite"], "translation": "Dewan direksi", "sentence_template": "Bei der außerordentlichen Sitzung berieten [blank] und Aufsichtsrat über die strategische Neuausrichtung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000744';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bagaimanapun juga (wie ... auch immer)).',
    content = '{"options": ["Ob", "Falls", "Sofern", "Wie"], "translation": "Bagaimanapun juga (wie ... auch immer)", "sentence_template": "Konsesif emfatik (bagaimanapun juga): [blank] die Verhandlungen auch immer verlaufen, wir bleiben gesprächsbereit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000745';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Betapapun ... (mögen)).',
    content = '{"options": ["Darf", "Soll", "Kann", "Mag"], "translation": "Betapapun ... (mögen)", "sentence_template": "Konsesif emfatik dengan ''mögen'': [blank] der Druck der Märkte noch so groß sein, der Vorstand hält an seinen Prinzipien fest."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000746';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dengan syarat / asalkan (formal)).',
    content = '{"options": ["wenngleich", "obschon", "wie auch immer", "sofern"], "translation": "Dengan syarat / asalkan (formal)", "sentence_template": "Kondisional formal (dengan syarat bahwa): Wir unterstützen die Fusion, [blank] alle Arbeitsplätze am Standort erhalten bleiben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000747';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kecuali jika (+ V2)).',
    content = '{"options": ["sofern", "mag auch", "es sei denn,", "wenngleich"], "translation": "Kecuali jika (+ V2)", "sentence_template": "Kondisional negatif formal (kecuali jika): Der Vertrag verlängert sich automatisch, [blank] er wird fristgerecht gekündigt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000748';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sekiranya / bila terjadi).',
    content = '{"options": ["Es sei denn, dass", "Mag auch", "Für den Fall, dass", "Wie auch immer"], "translation": "Sekiranya / bila terjadi", "sentence_template": "Kondisional formal ''für den Fall, dass'': [blank] die Verhandlungen scheitern, liegt bereits ein Notfallplan bereit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000752';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Betapapun ... (So + Adj. ... auch sein mag)).',
    content = '{"options": ["Wenn", "Ob", "Wie", "So"], "translation": "Betapapun ... (So + Adj. ... auch sein mag)", "sentence_template": "Pidato direksi: ''[blank] umstritten die Maßnahme anfangs auch sein mag, ihre langfristige Tragweite rechtfertigt sie.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000754';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Asalkan / dengan syarat).',
    content = '{"options": ["sofern", "es sei denn", "obschon", "wie auch immer"], "translation": "Asalkan / dengan syarat", "sentence_template": "Negosiasi diplomatik: ''Ein Kompromiss ist nur möglich, [blank] beide Delegationen ihre Kerninteressen gewahrt sehen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000755';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kecuali jika).',
    content = '{"options": ["obgleich", "wie auch immer", "es sei denn,", "sofern"], "translation": "Kecuali jika", "sentence_template": "Menegaskan komitmen: ''Wir werden das Bündnis nicht aufkündigen, [blank] die Gegenseite bricht zentrale Vereinbarungen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000759';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Betapapun kerasnya).',
    content = '{"options": ["Falls", "Weil", "Ob", "So"], "translation": "Betapapun kerasnya", "sentence_template": "[blank] hart die Kritik im Aufsichtsrat auch ausfallen mag, der Vorstand muss Rede und Antwort stehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000761';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kecuali jika (+ V2)).',
    content = '{"options": ["sofern", "vorausgesetzt", "wenngleich", "es sei denn,"], "translation": "Kecuali jika (+ V2)", "sentence_template": "Der Beschluss bleibt bindend, [blank] die Hauptversammlung fasst mit Zweidrittelmehrheit einen gegenteiligen Entschluss."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000762';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Jangkauan dampak).',
    content = '{"options": ["Federführung", "Vorstand", "Tragweite", "Krisenkommunikation"], "translation": "Jangkauan dampak", "sentence_template": "Kein Beteiligter hatte anfangs die volle [blank] dieses Urteils für die gesamte Branche erfasst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000763';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Argumen apa pun).',
    content = '{"options": ["Falls", "Sofern", "Welche", "Ob"], "translation": "Argumen apa pun", "sentence_template": "[blank] Argumente die Gegenseite auch immer vorbringt, die Rechtslage bleibt eindeutig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000767';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Asalkan (verba di akhir)).',
    content = '{"options": ["obschon", "es sei denn", "sofern", "wie auch immer"], "translation": "Asalkan (verba di akhir)", "sentence_template": "Die Verhandlungsgruppe wird das Mandat nur verlängern, [blank] bis Monatsende belastbare Fortschritte vorliegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000768';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Landasan hukum).',
    content = '{"options": ["Klausel", "Verschwiegenheitspflicht", "Rechtsgrundlage", "Haftung"], "translation": "Landasan hukum", "sentence_template": "Ohne eine eindeutige [blank] darf die Behörde keine personenbezogenen Daten an Dritte weitergeben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000769';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kewajiban kerahasiaan).',
    content = '{"options": ["Rechtsgrundlage", "Urheberrecht", "Verschwiegenheitspflicht", "Haftung"], "translation": "Kewajiban kerahasiaan", "sentence_template": "Im Kooperationsvertrag haben beide Partner eine strenge [blank] für vertrauliche Geschäftsdaten vereinbart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000770';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Klausul kontrak).',
    content = '{"options": ["Klausel", "Rechtsgrundlage", "Urheberrecht", "Haftung"], "translation": "Klausul kontrak", "sentence_template": "Eine einzelne unklare [blank] im Vertrag kann später kostspielige Rechtsstreitigkeiten auslösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000771';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Hak cipta).',
    content = '{"options": ["Rechtsgrundlage", "Verschwiegenheitspflicht", "Haftung", "Urheberrecht"], "translation": "Hak cipta", "sentence_template": "Das [blank] schützt geistige Schöpfungen wie Texte, Musik, Softwarecode und wissenschaftliche Werke."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000772';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tanggung jawab hukum (liabilitas)).',
    content = '{"options": ["Klausel", "Urheberrecht", "Haftung", "Rechtsgrundlage"], "translation": "Tanggung jawab hukum (liabilitas)", "sentence_template": "Wer übernimmt im Schadensfall die finanzielle [blank] gegenüber dem Auftraggeber?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000776';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menyangkal secara resmi).',
    content = '{"options": ["in Abrede", "zur Debatte", "in Aussicht", "in Rechnung"], "translation": "Menyangkal secara resmi", "sentence_template": "Funktionsverbgefüge C2 (menyangkal secara resmi): Der Beklagte stellte sämtliche Vorwürfe entschieden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000777';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memperhitungkan (Dativ + ... tragen)).',
    content = '{"options": ["Abrede", "Abhilfe", "Rechnung", "Folge"], "translation": "Memperhitungkan (Dativ + ... tragen)", "sentence_template": "Funktionsverbgefüge C2 (memperhitungkan/mengakomodasi): Der neue Gesetzentwurf trägt den Bedenken der Datenschützer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000778';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berkekuatan hukum tetap).',
    content = '{"options": ["in Abrede", "in Anspruch", "in Rechtskraft", "in Betracht"], "translation": "Berkekuatan hukum tetap", "sentence_template": "Funktionsverbgefüge C2 (menjadi sah secara hukum): Das Gerichtsurteil ist nach Ablauf der Frist [blank] erwachsen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000779';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memanfaatkan / menempuh).',
    content = '{"options": ["in Abrede stellen", "Rechnung tragen", "Folge leisten", "in Anspruch nehmen"], "translation": "Memanfaatkan / menempuh", "sentence_template": "Funktionsverbgefüge C2 (menuntut/mengajukan klaim): Der Lizenznehmer kann im Streitfall gerichtlichen Rechtsschutz [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000780';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berakhir masa berlakunya).',
    content = '{"options": ["in Abrede", "zur Debatte", "in Mitleidenschaft", "außer Kraft"], "translation": "Berakhir masa berlakunya", "sentence_template": "Funktionsverbgefüge C2 (mulai tidak berlaku): Mit dem Inkrafttreten der Neuregelung tritt die alte Verordnung [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000784';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Klausul kontrak).',
    content = '{"options": ["Klausel", "Verschwiegenheitspflicht", "Rechtsgrundlage", "Haftung"], "translation": "Klausul kontrak", "sentence_template": "Dalam konsultasi hukum: ''Diese [blank] benachteiligt den Kunden unangemessen und ist daher rechtlich unwirksam.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000786';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Hak cipta).',
    content = '{"options": ["Urheberrecht", "Klausel", "Haftung", "Rechtsgrundlage"], "translation": "Hak cipta", "sentence_template": "Menyusun regulasi: ''Ein modernes [blank] muss sowohl den Interessen der Kreativen als auch der Wissenschaft Rechnung tragen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000787';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Landasan hukum).',
    content = '{"options": ["Haftung", "Verschwiegenheitspflicht", "Klausel", "Rechtsgrundlage"], "translation": "Landasan hukum", "sentence_template": "Funktionsverbgefüge (mempertanyakan keabsahan): ''Die Verteidigung zog die [blank] der gesamten Maßnahme in Zweifel.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000791';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menyangkal secara resmi).',
    content = '{"options": ["Rechnung", "zur Verfügung", "außer Kraft", "in Abrede"], "translation": "Menyangkal secara resmi", "sentence_template": "Der Konzern stellte jede Beteiligung an den Preisabsprachen kategorisch [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000793';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengakomodasi (Rechnung tragen)).',
    content = '{"options": ["Folge", "Abhilfe", "Abrede", "Rechnung"], "translation": "Mengakomodasi (Rechnung tragen)", "sentence_template": "Das Urteil trägt dem Schutz des geistigen Eigentums in vollem Umfang [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000794';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Liabilitas).',
    content = '{"options": ["Klausel", "Urheberrecht", "Haftung", "Rechtsgrundlage"], "translation": "Liabilitas", "sentence_template": "Eine unbegrenzte [blank] würde viele mittelständische Zulieferer existenziell gefährden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000795';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Klausul).',
    content = '{"options": ["Klausel", "Rechtsgrundlage", "Verschwiegenheitspflicht", "Haftung"], "translation": "Klausul", "sentence_template": "Der Rechtsbeistand riet uns, die riskante [blank] vor der Unterzeichnung streichen zu lassen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000799';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menuntaskan (zum Abschluss)).',
    content = '{"options": ["zum Abschluss", "außer Kraft", "in Zweifel", "in Abrede"], "translation": "Menuntaskan (zum Abschluss)", "sentence_template": "Die Behörde brachte den jahrelangen Rechtsstreit schließlich durch einen Vergleich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000800';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penentu akhir keseimbangan).',
    content = '{"options": ["das Zünglein an der Waage", "die Abrede", "der Kürzere", "die Rechnung"], "translation": "Penentu akhir keseimbangan", "sentence_template": "In der entscheidenden Abstimmung könnte die kleine Fraktion [blank] sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000801';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menerapkan standar ganda).',
    content = '{"options": ["mit zweierlei Maß", "in Abrede", "den Kürzeren", "an der Waage"], "translation": "Menerapkan standar ganda", "sentence_template": "Kritiker werfen dem Gremium vor, bei der Vergabe der Aufträge [blank] zu messen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000802';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berada di pihak yang dirugikan).',
    content = '{"options": ["in Abrede zu stellen", "mit zweierlei Maß zu messen", "den Kürzeren zu ziehen", "Rechnung zu tragen"], "translation": "Berada di pihak yang dirugikan", "sentence_template": "Ohne eine geschlossene Verhandlungsposition drohen kleinere Mitgliedstaaten [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000803';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menerapkan standar ganda).',
    content = '{"options": ["den Kürzeren ziehen", "Rechnung tragen", "mit zweierlei Maß messen", "in Abrede stellen"], "translation": "Menerapkan standar ganda", "sentence_template": "Ein glaubwürdiger Mediator darf niemals [blank], sondern muss alle Parteien gleich behandeln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000804';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menyangkal).',
    content = '{"options": ["in Abrede", "mit zweierlei Maß", "den Kürzeren", "an der Waage"], "translation": "Menyangkal", "sentence_template": "Kein ernstzunehmender Analyst stellt die strategische Bedeutung dieser Region [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000808';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizipialkonstruktion pasif).',
    content = '{"options": ["Von den Forderungen der Gegenseite überrumpelnd", "Überrumpelt von den Forderungen, zog der Konzern sich", "Nachdem von den Forderungen überrumpelt", "Von den Forderungen der Gegenseite überrumpelt"], "translation": "Partizipialkonstruktion pasif", "sentence_template": "Klausa Partisip II lepas (pasif/lampau): [blank], zog sich der Konzern überraschend aus den Gesprächen zurück."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000809';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I lepas (simultan)).',
    content = '{"options": ["Im Kopf behaltende die wichtigsten Zahlen", "Die wichtigsten Zahlen souverän im Kopf behalten", "Die wichtigsten Zahlen souverän im Kopf behaltend", "Als die wichtigsten Zahlen behaltend"], "translation": "Partizip I lepas (simultan)", "sentence_template": "Klausa Partisip I lepas (simultan aktif): [blank], betrat die Verhandlungsführerin den Konferenzsaal."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000810';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konstruksi absolut (Partizip II)).',
    content = '{"options": ["Alle Risiken sorgfältig abgewogen", "Abgewogen alle Risiken sorgfältig", "Nachdem alle Risiken abgewogen", "Alle Risiken sorgfältig abwägend"], "translation": "Konstruksi absolut (Partizip II)", "sentence_template": "Konstruksi absolut (Akkusativ + Partizip II): [blank], stimmte der Aufsichtsrat dem Entwurf schließlich zu."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000811';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Jika diterapkan dengan benar).',
    content = '{"options": ["Richtig umgesetzt", "Umgesetzt richtig", "Richtig umzusetzen", "Richtig umsetzend"], "translation": "Jika diterapkan dengan benar", "sentence_template": "Klausa partisip kondisional: [blank], verspricht die neue Allianz erhebliche Synergieeffekte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000812';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Meskipun dikritik keras (Partizip II)).',
    content = '{"options": ["Heftig kritisiert", "Kritisierend heftig", "Heftig kritisierend", "Zu kritisieren"], "translation": "Meskipun dikritik keras (Partizip II)", "sentence_template": "Klausa partisip konsesif: [blank], verlor der Diplomat keinen Augenblick seine Gelassenheit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000816';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ditinjau secara keseluruhan).',
    content = '{"options": ["Alles in allem betrachtet", "Betrachtend alles in allem", "Alles in allem zu betrachten", "Alles in allem betrachtend"], "translation": "Ditinjau secara keseluruhan", "sentence_template": "Membuka analisis eksekutif: ''[blank], bietet der Vertrag beiden Seiten eine solide Verhandlungsgrundlage.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000818';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dirugikan / kalah).',
    content = '{"options": ["das Zünglein", "die Rechnung", "den Kürzeren", "die Abrede"], "translation": "Dirugikan / kalah", "sentence_template": "Mengkritik ketimpangan: ''Im direkten Vergleich mit Großkonzernen ziehen Start-ups bei öffentlichen Ausschreibungen oft [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000819';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penentu keseimbangan).',
    content = '{"options": ["zweierlei Maß", "Inkrafttreten", "Kürzeren", "Zünglein an der Waage"], "translation": "Penentu keseimbangan", "sentence_template": "Menyoroti aktor penentu: ''In dem zähen Ringen um die Mehrheit wurde eine unabhängige Abgeordnete zum [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000823';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berfokus pada solusi (Partizip II)).',
    content = '{"options": ["Auf eine Lösung bedenkend", "Auf eine Lösung bedacht", "Zu bedenken auf eine Lösung", "Bedenkend auf eine Lösung"], "translation": "Berfokus pada solusi (Partizip II)", "sentence_template": "Klausa Partisip II lepas: [blank], kehrten beide Delegationen am nächsten Morgen an den Verhandlungstisch zurück."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000825';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bila dimoderasi dengan bijak).',
    content = '{"options": ["Klug zu moderieren", "Moderierend klug", "Klug moderiert", "Klug moderierend"], "translation": "Bila dimoderasi dengan bijak", "sentence_template": "Konstruksi partisip kondisional: [blank], lässt sich der Konflikt noch vor dem Gerichtstermin beilegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000826';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Standar ganda).',
    content = '{"options": ["mit zweierlei Maß", "an der Waage", "den Kürzeren", "in Abrede"], "translation": "Standar ganda", "sentence_template": "Die Opposition warf der Regierung vor, bei der Subventionsvergabe [blank] zu messen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000827';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penentu keseimbangan).',
    content = '{"options": ["die Abrede", "das Zünglein an der Waage", "den Kürzeren", "zweierlei Maß"], "translation": "Penentu keseimbangan", "sentence_template": "Angesichts des knappen Ergebnisses gaben die Briefwähler schließlich [blank] ab."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000831';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ditinjau secara objektif).',
    content = '{"options": ["Objektiv betrachtend", "Objektiv betrachtet", "Objektiv zu betrachten", "Betrachtend objektiv"], "translation": "Ditinjau secara objektif", "sentence_template": "[blank], überwiegen die strukturellen Vorteile der Kooperation deutlich gegenüber den Risiken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000832';

-- Restore sentence_builder tokens & answers
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Fänden", "die", "wir", "wahr.", "mehr", "Ruhe,", "nähmen", "wir", "klarer", "Welt"], "target_translation": "Seandainya kita memiliki lebih banyak ketenangan, kita akan melihat dunia lebih jernih."}'::jsonb,
    correct_answer = '["Fänden", "wir", "mehr", "Ruhe,", "nähmen", "wir", "die", "Welt", "klarer", "wahr."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000724';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["besonnen", "schwierig", "So", "mag,", "auch", "sein", "Lage", "muss", "Krisenkommunikation", "die", "die", "bleiben."], "target_translation": "Betapapun sulitnya situasinya, komunikasi krisis harus tetap tenang."}'::jsonb,
    correct_answer = '["So", "schwierig", "die", "Lage", "auch", "sein", "mag,", "die", "Krisenkommunikation", "muss", "besonnen", "bleiben."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000750';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Wer", "immer", "auch", "tragen.", "Verantwortung", "für", "die", "die", "muss", "übernimmt,", "Federführung", "Ergebnis", "das"], "target_translation": "Siapa pun yang memegang koordinasi utama harus bertanggung jawab atas hasilnya."}'::jsonb,
    correct_answer = '["Wer", "auch", "immer", "die", "Federführung", "übernimmt,", "muss", "die", "Verantwortung", "für", "das", "Ergebnis", "tragen."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000756';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["in", "erwies", "Waage.", "Zünglein", "der", "Koalition", "das", "als", "sich", "Partei", "an", "Die", "kleine", "der"], "target_translation": "Partai kecil itu terbukti menjadi penentu akhir keseimbangan dalam koalisi."}'::jsonb,
    correct_answer = '["Die", "kleine", "Partei", "erwies", "sich", "in", "der", "Koalition", "als", "das", "Zünglein", "an", "der", "Waage."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000806';

COMMIT;
