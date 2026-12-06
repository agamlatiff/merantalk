-- Down migration 000082: Restore pre-000082 German C2 Stage 2 (Units 6-10 + Unit 99)
BEGIN;

UPDATE units
SET title = 'Verba Prefiks Ganda & Nuansa Retoris: Modalpartikeln & Abtönungspartikeln Lanjutan',
    description = 'Verba berprefiks halus (durch-, über-, um-, unter-) dengan perbedaan makna konkret vs. kiasan. Fokus pola tata bahasa: Mengendalikan nada argumentasi, presisi pragmatik, dan asumsi bersama lewat partikel nuansa tingkat C2.'
WHERE id = 'd5000001-0000-4000-8000-000000000028';
UPDATE units
SET title = 'Kolokasi Presisi Tinggi & Editorial: Verba Prefiks Terpisah vs. Tak Terpisah Bermakna Ganda',
    description = 'Pasangan kata berwibawa untuk pidato utama, publikasi akademik, dan tulisan editorial C2. Fokus pola tata bahasa: Membedakan pasangan verba kembar (durch-, über-, um-, unter-, wieder-) yang berubah makna dan bentuk Perfekt-nya berdasarkan tekanan suku kata.'
WHERE id = 'd5000001-0000-4000-8000-000000000029';
UPDATE units
SET title = 'Retorika Akademik & Epistemologi: Klausa Korrelatif & Pembatas Ruang Lingkup',
    description = 'Kosakata puncak Goethe C2 (GDS) untuk membedah struktur argumen, kritik literatur, dan teori. Fokus pola tata bahasa: Merumuskan pertanyaan riset, membatasi generalisasi klaim, dan membangun eskalasi argumen (''geschweige denn'').'
WHERE id = 'd5000001-0000-4000-8000-000000000030';
UPDATE units
SET title = 'Adjektiva & Verba Presisi Goethe: Rekcja Adjektiva & Nomina Tingkat Lanjut',
    description = 'Kata sifat dan kata kerja bernilai tinggi untuk soal nuansa makna tersulit pada Goethe C2. Fokus pola tata bahasa: Menggunakan adjektiva dan frasa predikatif yang menuntut kasus Genitiv atau Dativ secara presisi.'
WHERE id = 'd5000001-0000-4000-8000-000000000031';
UPDATE units
SET title = 'Sains Mutakhir, AI & Bioetika: Register Stilistik, Retorika Pidato & Kohesi Teks C2',
    description = 'Kosakata riset interdisipliner tentang kecerdasan buatan, neurosains, bioetika, dan komputasi C2. Fokus pola tata bahasa: Menyelaraskan register bahasa (Umgangssprache vs. Fach-/Bildungssprache), paralelisme retoris, dan kohesi teks utuh.'
WHERE id = 'd5000001-0000-4000-8000-000000000032';
UPDATE units
SET title = 'Ujian Simulasi Kesiapan Goethe C2 (CEFR C2)',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat C2.'
WHERE id = 'd5000001-0000-4000-8000-000000000033';

-- Restore lessons metadata
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Verba Prefiks Ganda & Nuansa Retoris', short_title = 'Kosakata U6 C2' WHERE id = 'd5100001-0000-4000-8000-000000000103';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Modalpartikeln Lanjutan (immerhin, ohnehin, schließlich, etwa)', short_title = 'Pola U6 C2' WHERE id = 'd5100001-0000-4000-8000-000000000104';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Verba Prefiks Ganda & Nuansa Retoris', short_title = 'Praktik U6 C2' WHERE id = 'd5100001-0000-4000-8000-000000000105';
UPDATE lessons SET title = 'Tes Akhir Unit 6 (C2): Nuansa Modalpartikeln & Abtönungspartikeln Lanjutan', short_title = 'Tes Akhir Unit 6' WHERE id = 'd5100001-0000-4000-8000-000000000106';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kolokasi Presisi Tinggi & Editorial', short_title = 'Kosakata U7 C2' WHERE id = 'd5100001-0000-4000-8000-000000000107';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Verba Prefiks Terpisah vs. Tak Terpisah (übersetzen, umgehen)', short_title = 'Pola U7 C2' WHERE id = 'd5100001-0000-4000-8000-000000000108';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Kolokasi Presisi Tinggi & Editorial', short_title = 'Praktik U7 C2' WHERE id = 'd5100001-0000-4000-8000-000000000109';
UPDATE lessons SET title = 'Tes Akhir Unit 7 (C2): Verba Berprefiks Terpisah vs. Tak Terpisah Bermakna Ganda', short_title = 'Tes Akhir Unit 7' WHERE id = 'd5100001-0000-4000-8000-000000000110';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Retorika Akademik & Epistemologi', short_title = 'Kosakata U8 C2' WHERE id = 'd5100001-0000-4000-8000-000000000111';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Klausa Korrelatif & Ruang Lingkup (inwiefern, geschweige denn)', short_title = 'Pola U8 C2' WHERE id = 'd5100001-0000-4000-8000-000000000112';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Retorika Akademik & Epistemologi', short_title = 'Praktik U8 C2' WHERE id = 'd5100001-0000-4000-8000-000000000113';
UPDATE lessons SET title = 'Tes Akhir Unit 8 (C2): Klausa Korrelatif & Pembatas Ruang Lingkup', short_title = 'Tes Akhir Unit 8' WHERE id = 'd5100001-0000-4000-8000-000000000114';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Adjektiva & Verba Presisi Goethe', short_title = 'Kosakata U9 C2' WHERE id = 'd5100001-0000-4000-8000-000000000115';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Rekcja Adjektiva & Nomina Lanjut (sich bewusst sein, imstande)', short_title = 'Pola U9 C2' WHERE id = 'd5100001-0000-4000-8000-000000000116';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Adjektiva & Verba Presisi Goethe', short_title = 'Praktik U9 C2' WHERE id = 'd5100001-0000-4000-8000-000000000117';
UPDATE lessons SET title = 'Tes Akhir Unit 9 (C2): Rekcja Adjektiva & Nomina Tingkat Lanjut', short_title = 'Tes Akhir Unit 9' WHERE id = 'd5100001-0000-4000-8000-000000000118';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Sains Mutakhir, AI & Bioetika', short_title = 'Kosakata U10 C2' WHERE id = 'd5100001-0000-4000-8000-000000000119';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Register Stilistik, Retorika Pidato & Kohesi Teks C2 (Bildungssprache)', short_title = 'Pola U10 C2' WHERE id = 'd5100001-0000-4000-8000-000000000120';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe C2: Sains Mutakhir, AI & Bioetika', short_title = 'Praktik U10 C2' WHERE id = 'd5100001-0000-4000-8000-000000000121';
UPDATE lessons SET title = 'Tes Akhir Unit 10 (C2): Register Stilistik, Retorika Pidato & Kohesi Teks C2 (Bildungssprache)', short_title = 'Tes Akhir Unit 10' WHERE id = 'd5100001-0000-4000-8000-000000000122';
UPDATE lessons SET title = 'Simulasi Ujian Kesiapan Bahasa Jerman C2', short_title = 'Ujian Siap C2' WHERE id = 'd5100001-0000-4000-8000-000000000123';

-- Restore listening prompts
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000837';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000845';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000849';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000854';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000860';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000869';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000877';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000881';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000886';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000892';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000901';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000909';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000913';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000918';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000924';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000933';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000941';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000945';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000950';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000956';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000965';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000973';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000977';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000982';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000988';
UPDATE exercises SET prompt = 'Hören Sie den Abschnitt genau an und wählen Sie die inhaltlich exakt passende Aussage.' WHERE id = 'd5200001-0000-4000-8000-000000001003';
UPDATE exercises SET prompt = 'Hören Sie den Abschnitt genau an und wählen Sie die inhaltlich exakt passende Aussage.' WHERE id = 'd5200001-0000-4000-8000-000000001004';

-- Restore fill_blank prompts, content & explanations
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menghindari aturan (tak terpisah)).',
    content = '{"options": ["übergehen", "umzugehen", "umgehen", "unterstellen"], "translation": "Menghindari aturan (tak terpisah)", "sentence_template": "Der Konzern versuchte, die strengen Umweltauflagen durch juristische Schlupflöcher zu [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000833';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menangani (terpisah: umgehen mit)).',
    content = '{"options": ["zu durchbrechen", "umzugehen", "zu umgehen", "zu übergehen"], "translation": "Menangani (terpisah: umgehen mit)", "sentence_template": "Wie lernt eine Führungskraft, konstruktiv mit berechtigter Kritik [blank]?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000834';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menuduhkan niat (tak terpisah)).',
    content = '{"options": ["übergehen", "durchbrechen", "umgehen", "unterstellen"], "translation": "Menuduhkan niat (tak terpisah)", "sentence_template": "Ich möchte Ihnen keineswegs böse Absichten [blank], doch die Formulierung wirkt missverständlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000835';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengabaikan (Partizip II tak terpisah)).',
    content = '{"options": ["übergegangen", "untergestellt", "umgegangen", "übergangen"], "translation": "Mengabaikan (Partizip II tak terpisah)", "sentence_template": "In seinem Schlusswort hat der Moderator meinen zentralen Einwand schlicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000836';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menuduhkan motif).',
    content = '{"options": ["unterstellen", "übergehen", "durchbrechen", "umgehen"], "translation": "Menuduhkan motif", "sentence_template": "Man sollte dem Verhandlungspartner nicht vorschnell unlautere Motive [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000840';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Setidaknya / bagaimanapun).',
    content = '{"options": ["ohnehin", "überhaupt", "schließlich", "immerhin"], "translation": "Setidaknya / bagaimanapun", "sentence_template": "Modalpartikel ''immerhin'' (setidaknya / bagaimanapun patut dihargai): Der Entwurf ist noch nicht perfekt, aber er bietet [blank] eine tragfähige Grundlage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000841';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Toh memang sudah (formal)).',
    content = '{"options": ["wohl", "etwa", "immerhin", "ohnehin"], "translation": "Toh memang sudah (formal)", "sentence_template": "Modalpartikel ''ohnehin'' (toh memang sudah): Wir müssen die Server [blank] nächstes Jahr austauschen — das Update spart also kaum Kosten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000842';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Lagipula / bagaimanapun juga).',
    content = '{"options": ["bloß", "etwa", "schließlich", "immerhin"], "translation": "Lagipula / bagaimanapun juga", "sentence_template": "Modalpartikel ''schließlich'' (lagipula / bagaimanapun juga sebagai pengingat): Wir können dieses Risiko nicht ignorieren; es geht hier [blank] um die Sicherheit unserer Kunden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000843';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Masa iya ...? (pertanyaan retoris)).',
    content = '{"options": ["immerhin", "schließlich", "etwa", "ohnehin"], "translation": "Masa iya ...? (pertanyaan retoris)", "sentence_template": "Modalpartikel ''etwa'' (dalam pertanyaan retoris/tidak percaya): Wollen Sie [blank] behaupten, diese Studie sei ohne Rechtsgrundlage entstanden?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000844';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memang begitu adanya).',
    content = '{"options": ["denn", "eben", "etwa", "immerhin"], "translation": "Memang begitu adanya", "sentence_template": "Modalpartikel ''halt / eben'' (register formal ''eben'' = memang sudah begitu): Manche Zielkonflikte lassen sich [blank] nicht vollständig auflösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000848';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Masa iya (pertanyaan retoris)).',
    content = '{"options": ["immerhin", "schließlich", "ohnehin", "etwa"], "translation": "Masa iya (pertanyaan retoris)", "sentence_template": "Menyangkal asumsi dalam debat: ''Glauben Sie [blank] im Ernst, dass sich der Strukturwandel durch Verbote aufhalten lässt?''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000850';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Setidaknya).',
    content = '{"options": ["etwa", "ohnehin", "immerhin", "schließlich"], "translation": "Setidaknya", "sentence_template": "Mengakui hasil parsial: ''Die Gespräche brachten zwar keinen Durchbruch, [blank] vereinbarten beide Seiten einen neuen Termin.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000851';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Lagipula (penguat argumen)).',
    content = '{"options": ["bloß", "immerhin", "etwa", "schließlich"], "translation": "Lagipula (penguat argumen)", "sentence_template": "Menutup argumen dengan pengingat logis: ''Die Investition rechnet sich langfristig; [blank] sinken die Wartungskosten um die Hälfte.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000855';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Setidaknya).',
    content = '{"options": ["ohnehin", "denn", "etwa", "immerhin"], "translation": "Setidaknya", "sentence_template": "Die Verhandlungen sind gescheitert — [blank] wurde aber eine weitere Eskalation verhindert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000857';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menghindari kewajiban).',
    content = '{"options": ["umzugehen", "umgehen", "unterstellen", "übergehen"], "translation": "Menghindari kewajiban", "sentence_template": "Der Gesetzgeber schloss die Lücke, damit große Plattformen die Steuerpflicht nicht länger [blank] können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000858';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Masa iya ...?).',
    content = '{"options": ["etwa", "ohnehin", "immerhin", "schließlich"], "translation": "Masa iya ...?", "sentence_template": "Wollen Sie [blank] andeuten, der Ausschuss habe die Zahlen absichtlich geschönt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000859';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II dari ''umgehen mit'' (terpisah)).',
    content = '{"options": ["umgegangen", "übergangen", "umgangen", "durchbrochen"], "translation": "Partizip II dari ''umgehen mit'' (terpisah)", "sentence_template": "Wie sind Sie in der Krise mit den widersprüchlichen Medienberichten [blank]?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000863';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menuduhkan).',
    content = '{"options": ["durchbrechen", "unterstellen", "umgehen", "übergehen"], "translation": "Menuduhkan", "sentence_template": "Niemand darf einer Richterin ohne Beweise Befangenheit [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000864';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengungkapkan secara tegas).',
    content = '{"options": ["in Mitleidenschaft", "außer Zweifel", "zum Ausdruck", "Abhilfe"], "translation": "Mengungkapkan secara tegas", "sentence_template": "In seiner Grundsatzrede brachte der Bundespräsident seine Sorge um die Demokratie klar [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000865';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tidak diragukan lagi).',
    content = '{"options": ["Folge", "außer Zweifel", "zum Ausdruck", "in Mitleidenschaft"], "translation": "Tidak diragukan lagi", "sentence_template": "Dass der Klimawandel menschengemacht ist, steht in der Wissenschaft längst [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000866';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ikut terdampak rusak/rugi).',
    content = '{"options": ["in Mitleidenschaft", "außer Zweifel", "Abhilfe", "zum Ausdruck"], "translation": "Ikut terdampak rusak/rugi", "sentence_template": "Das Hochwasser zog zahlreiche historische Gebäude der Altstadt schwer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000867';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memberikan solusi perbaikan).',
    content = '{"options": ["Folge leisten", "außer Zweifel stehen", "zum Ausdruck bringen", "Abhilfe schaffen"], "translation": "Memberikan solusi perbaikan", "sentence_template": "Angesichts des chronischen Lehrkräftemangels muss die Politik dringend [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000868';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memenuhi undangan (Perfekt)).',
    content = '{"options": ["außer Zweifel gestanden", "Folge geleistet", "Abhilfe geschaffen", "zum Ausdruck gebracht"], "translation": "Memenuhi undangan (Perfekt)", "sentence_template": "Wir sind der freundlichen Einladung der Botschaft sehr gerne [blank]."}'::jsonb,
    explanation = 'Perfekt dari ''Folge leisten'' (memenuhi undangan): ''sind ... Folge geleistet'' (atau ''haben ... Folge geleistet'').'
WHERE id = 'd5200001-0000-4000-8000-000000000872';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menerjemahkan (tak terpisah)).',
    content = '{"options": ["gesetzt über", "übersetzte", "übergesetzt", "übersetzt"], "translation": "Menerjemahkan (tak terpisah)", "sentence_template": "Verba kembar ''übersetzen'' (tak terpisah = menerjemahkan): Sie hat den gesamten Vertrag präzise ins Deutsche [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000873';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menyeberangkan (terpisah)).',
    content = '{"options": ["übersetzen", "übersetzt", "übergesetzt", "gesetzt über"], "translation": "Menyeberangkan (terpisah)", "sentence_template": "Verba kembar ''übersetzen'' (terpisah = menyeberangkan): Die Fähre hat die Reisenden sicher ans andere Ufer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000874';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengulang (tak terpisah)).',
    content = '{"options": ["wiederholte", "wiedergeholt", "holte wieder", "holte ... wieder"], "translation": "Mengulang (tak terpisah)", "sentence_template": "Verba kembar ''wiederholen'' (tak terpisah = mengulang): Der Sprecher [blank] seine Warnung vor der Presse zweimal."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000875';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengitari macet (tak terpisah)).',
    content = '{"options": ["umgefahren", "umfahren", "umfuhr", "gefahren um"], "translation": "Mengitari macet (tak terpisah)", "sentence_template": "Verba kembar ''umfahren'' (tak terpisah = mengitari/menghindari vs terpisah = menabrak): Zum Glück hat der Fahrer den Stau geschickt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000876';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Meletakkan di bawah naungan (terpisah)).',
    content = '{"options": ["unterstellt", "untergestellt", "unterstellen", "gestellt unter"], "translation": "Meletakkan di bawah naungan (terpisah)", "sentence_template": "Verba kembar ''unterstellen'' (terpisah = menitipkan/meletakkan di bawah atap): Wegen des Platzregens haben wir unsere Fahrräder im Hof [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000880';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengabaikan (tak terpisah, Präteritum)).',
    content = '{"options": ["ging über", "überging", "unterstellte", "umging"], "translation": "Mengabaikan (tak terpisah, Präteritum)", "sentence_template": "Membedakan verba kembar: ''Der Minister [blank] die kritische Frage der Journalistin, indem er sofort das Thema wechselte.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000882';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Ikut terdampak rugi (Perfekt)).',
    content = '{"options": ["außer Zweifel gestellt", "Folge geleistet", "in Mitleidenschaft gezogen", "zum Ausdruck gebracht"], "translation": "Ikut terdampak rugi (Perfekt)", "sentence_template": "Konteks risiko ekonomi: ''Die anhaltende Lieferkrise hat zahlreiche mittelständische Betriebe schwer [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000883';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menembus tipu daya (tak terpisah)).',
    content = '{"options": ["durchschauten", "durchschaut", "durchgeschaut", "geschaut durch"], "translation": "Menembus tipu daya (tak terpisah)", "sentence_template": "Verba kembar ''durchschauen'' (tak terpisah = menembus/memahami tipu daya): Die erfahrenen Prüfer haben das Täuschungsmanöver sofort [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000887';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Menabrak hingga roboh (terpisah)).',
    content = '{"options": ["gefahren um", "umfahren", "umgefahren", "umfuhr"], "translation": "Menabrak hingga roboh (terpisah)", "sentence_template": "Verba kembar ''umfahren'' (terpisah = menabrak hingga roboh): Bei dichtem Nebel hat ein Lastwagen das Verkehrsschild [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000889';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mengambil kembali (terpisah)).',
    content = '{"options": ["wiederholt", "wiederholen", "geholt wieder", "wiedergeholt"], "translation": "Mengambil kembali (terpisah)", "sentence_template": "Verba kembar ''wiederholen'' (terpisah = mengambil kembali): Der Hund sprang ins Wasser und hat den Ball sofort [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000890';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tidak diragukan lagi).',
    content = '{"options": ["außer Zweifel", "in Mitleidenschaft", "Folge", "zum Ausdruck"], "translation": "Tidak diragukan lagi", "sentence_template": "Die Notwendigkeit schnellerer Genehmigungsverfahren steht bei allen Wirtschaftsverbänden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000891';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Melebih-lebihkan (Partizip II)).',
    content = '{"options": ["übertrieben", "übertrieb", "getrieben über", "übergetrieben"], "translation": "Melebih-lebihkan (Partizip II)", "sentence_template": "Verba kembar ''übertreiben'' (selalu tak terpisah = melebih-lebihkan): Der Kritiker hat seine Polemik diesmal deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000895';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mematuhi panggilan).',
    content = '{"options": ["Folge leistet", "außer Zweifel steht", "zum Ausdruck bringt", "Abhilfe schafft"], "translation": "Mematuhi panggilan", "sentence_template": "Wer einer gerichtlichen Vorladung nicht [blank], muss mit einem Ordnungsgeld rechnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000896';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Epistemologi / teori pengetahuan).',
    content = '{"options": ["Stringenz", "Erkenntnistheorie", "Prämisse", "Plausibilität"], "translation": "Epistemologi / teori pengetahuan", "sentence_template": "Die [blank] fragt danach, wie verlässliches Wissen überhaupt entsteht und gerechtfertigt werden kann."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000897';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Premis argumen).',
    content = '{"options": ["Prämisse", "Trugschluss", "Plausibilität", "Stringenz"], "translation": "Premis argumen", "sentence_template": "Wenn bereits die grundlegende [blank] eines Arguments fehlerhaft ist, verliert auch die Schlussfolgerung ihre Gültigkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000898';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesalahan logika (fallacy)).',
    content = '{"options": ["Trugschluss", "Erkenntnistheorie", "Stringenz", "Prämisse"], "translation": "Kesalahan logika (fallacy)", "sentence_template": "Aus einer zeitlichen Abfolge automatisch auf eine Ursache zu schließen, ist ein klassischer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000899';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konsistensi alur logika).',
    content = '{"options": ["Stringenz", "Trugschluss", "Erkenntnistheorie", "Prämisse"], "translation": "Konsistensi alur logika", "sentence_template": "Die Gutachter lobten besonders die gedankliche [blank] und klare Gliederung der Dissertation."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000900';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelogisan / plausibilitas).',
    content = '{"options": ["Prämisse", "Plausibilität", "Trugschluss", "Erkenntnistheorie"], "translation": "Kelogisan / plausibilitas", "sentence_template": "Im Seminar überprüften wir die historische [blank] dieser beiden konkurrierenden Deutungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000904';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh mana (pertanyaan riset)).',
    content = '{"options": ["sofern", "inwieweit", "geschweige denn", "ungeachtet dessen"], "translation": "Sejauh mana (pertanyaan riset)", "sentence_template": "Pertanyaan riset pembatas (''sejauh mana''): Die Studie untersucht, [blank] digitale Lernplattformen die Chancengleichheit tatsächlich verbessern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000905';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apalagi (setelah kalimat negatif)).',
    content = '{"options": ["inwieweit", "inwiefern", "geschweige denn", "ungeachtet dessen"], "translation": "Apalagi (setelah kalimat negatif)", "sentence_template": "Eskalasi negasi (''apalagi''): Die Daten reichen nicht einmal für eine grobe Schätzung aus, [blank] für eine verlässliche Prognose."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000906';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dalam hal apa / sejauh mana).',
    content = '{"options": ["ungeachtet", "weder", "inwiefern", "geschweige denn"], "translation": "Dalam hal apa / sejauh mana", "sentence_template": "Pembatas cara/aspek (''dalam hal apa / sejauh mana''): Es bleibt zu klären, [blank] diese Prämisse auf nicht-europäische Kontexte übertragbar ist."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000907';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Terlepas dari kenyataan bahwa).',
    content = '{"options": ["Inwieweit, dass", "Inwiefern, dass", "Geschweige denn, dass", "Ungeachtet dessen, dass"], "translation": "Terlepas dari kenyataan bahwa", "sentence_template": "Konsesi formal ''ungeachtet dessen, dass'': [blank] die Stichprobe klein war, lieferte die Analyse bemerkenswert konsistente Muster."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000908';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh yang dapat...).',
    content = '{"options": ["Geschweige denn", "Ungeachtet", "Soweit", "Inwiefern"], "translation": "Sejauh yang dapat...", "sentence_template": "Klausa korrelatif pembatas (''sejauh''): [blank] sich aus den Quellen rekonstruieren lässt, war der Entwurf nie als Endfassung gedacht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000912';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh mana).',
    content = '{"options": ["inwieweit", "ungeachtet dessen", "geschweige denn", "entweder"], "translation": "Sejauh mana", "sentence_template": "Kolokium doktoral: ''Mich interessiert besonders, [blank] Ihr Modell auch unter instabilen Rahmenbedingungen Gültigkeit behält.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000914';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh pengetahuan saya).',
    content = '{"options": ["Soweit", "Geschweige denn", "Ungeachtet", "Inwiefern"], "translation": "Sejauh pengetahuan saya", "sentence_template": "Menghindari generalisasi: ''[blank] mir bekannt ist, wurde dieser erkenntnistheoretische Einwand bislang kaum systematisch untersucht.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000915';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kekuatan alur logika).',
    content = '{"options": ["Stringenz", "Trugschluss", "Erkenntnistheorie", "Prämisse"], "translation": "Kekuatan alur logika", "sentence_template": "Menilai argumen: ''Das Gutachten überzeugt durch seine hohe [blank]; jeder Schritt folgt logisch aus dem vorherigen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000919';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apalagi).',
    content = '{"options": ["inwiefern", "soweit", "geschweige denn", "inwieweit"], "translation": "Apalagi", "sentence_template": "Der Entwurf erfüllt nicht einmal die formalen Mindestanforderungen, [blank] die inhaltlichen Qualitätskriterien."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000921';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh mana / dalam hal apa).',
    content = '{"options": ["ungeachtet", "geschweige denn", "inwiefern", "sondern"], "translation": "Sejauh mana / dalam hal apa", "sentence_template": "In meiner Arbeit untersuche ich, [blank] sich das Konzept der Mündigkeit auf digitale Plattformen übertragen lässt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000922';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Premis).',
    content = '{"options": ["Plausibilität", "Stringenz", "Prämisse", "Erkenntnistheorie"], "translation": "Premis", "sentence_template": "Die gesamte Argumentation fällt in sich zusammen, sobald man ihre unausgesprochene [blank] widerlegt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000923';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sejauh mana).',
    content = '{"options": ["geschweige denn", "inwieweit", "obwohl", "ungeachtet"], "translation": "Sejauh mana", "sentence_template": "Es bleibt abzuwarten, [blank] die neuen Leitlinien in der Praxis tatsächlich umgesetzt werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000927';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kekokohan logika).',
    content = '{"options": ["Trugschluss", "Erkenntnistheorie", "Stringenz", "Prämisse"], "translation": "Kekokohan logika", "sentence_template": "Die [blank] der Beweisführung macht diesen Aufsatz zu einem Musterbeispiel akademischen Schreibens."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000928';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mutlak tak dapat ditiadakan).',
    content = '{"options": ["nachvollziehbar", "maßgeblich", "hinlänglich", "unverzichtbar"], "translation": "Mutlak tak dapat ditiadakan", "sentence_template": "Für eine nachhaltige Energiewende ist der rasche Ausbau der Stromnetze schlicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000929';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sudah cukup memadai / dikenal luas).',
    content = '{"options": ["unerlässlich", "maßgeblich", "hinlänglich", "unverzichtbar"], "translation": "Sudah cukup memadai / dikenal luas", "sentence_template": "Die Ursachen der Krise sind in der Fachliteratur bereits [blank] dokumentiert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000930';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Berperan menentukan).',
    content = '{"options": ["hinlänglich", "nachvollziehbar", "unerlässlich", "maßgeblich"], "translation": "Berperan menentukan", "sentence_template": "Die Forscherin war [blank] an der Entwicklung des neuen Impfstoffs beteiligt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000931';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sangat esensial / wajib ada).',
    content = '{"options": ["maßgeblich", "unerlässlich", "hinlänglich", "nachvollziehbar"], "translation": "Sangat esensial / wajib ada", "sentence_template": "Eine gründliche Quellenprüfung ist für seriösen Journalismus absolut [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000932';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat dipahami logikanya).',
    content = '{"options": ["nachvollziehbar", "maßgeblich", "unverzichtbar", "hinlänglich"], "translation": "Dapat dipahami logikanya", "sentence_template": "Die Argumentation des Gutachtens ist schlüssig und in jedem Schritt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000936';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv feminin (sich bewusst sein)).',
    content = '{"options": ["der Tragweite", "über die Tragweite", "die Tragweite", "an der Tragweite"], "translation": "Genitiv feminin (sich bewusst sein)", "sentence_template": "Rekcja Genitiv (''sich bewusst sein''): Der Vorstand ist sich [blank] dieser historischen Entscheidung voll bewusst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000937';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv setelah ''mächtig sein'').',
    content = '{"options": ["vier Sprachen", "mit vier Sprachen", "auf vier Sprachen", "vierer Sprachen"], "translation": "Genitiv setelah ''mächtig sein''", "sentence_template": "Rekcja Genitiv (''mächtig sein'' = menguasai): Die Diplomatin ist [blank] fließend mächtig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000938';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv maskulin (fähig sein)).',
    content = '{"options": ["einen radikalen Kurswechsel", "einem radikalen Kurswechsel", "für einen Kurswechsel", "eines radikalen Kurswechsels"], "translation": "Genitiv maskulin (fähig sein)", "sentence_template": "Rekcja Genitiv (''fähig sein'' = mampu): Nur wenige Institutionen sind [blank] zur schnellen Selbstkorrektur fähig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000939';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Lebih unggul dari (+ Dativ)).',
    content = '{"options": ["mächtig", "würdig", "bewusst", "überlegen"], "translation": "Lebih unggul dari (+ Dativ)", "sentence_template": "Rekcja Dativ (''überlegen sein'' = lebih unggul dari): Das neue Verfahren ist der bisherigen Methode in puncto Effizienz deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000940';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv feminin (würdig sein)).',
    content = '{"options": ["höchste Anerkennung", "mit höchster Anerkennung", "auf höchste Anerkennung", "höchster Anerkennung"], "translation": "Genitiv feminin (würdig sein)", "sentence_template": "Rekcja Genitiv (''würdig sein'' = layak menerima): Ihre jahrzehntelange Forschungsarbeit ist [blank] würdig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000944';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sanggup menghadapi (+ Dativ)).',
    content = '{"options": ["bewusst", "gewachsen", "würdig", "mächtig"], "translation": "Sanggup menghadapi (+ Dativ)", "sentence_template": "Evaluasi proyek: ''Das bisherige System ist den stark gestiegenen Nutzerzahlen schlicht nicht mehr [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000946';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Secara menentukan).',
    content = '{"options": ["hinlänglich", "unerlässlich", "nachvollziehbar", "maßgeblich"], "translation": "Secara menentukan", "sentence_template": "Pidato penghargaan: ''Er hat [blank] dazu beigetragen, den internationalen Dialog zwischen beiden Universitäten zu vertiefen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000947';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv feminin (bedürftig)).',
    content = '{"options": ["für eine Sanierung", "eine umfassende Sanierung", "einer umfassenden Sanierung", "mit einer Sanierung"], "translation": "Genitiv feminin (bedürftig)", "sentence_template": "Rekcja Genitiv (''bedürftig'' = membutuhkan): Der schwer beschädigte Altbau ist dringend [blank] bedürftig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000951';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Genitiv Plural).',
    content = '{"options": ["mit den Risiken", "der Risiken", "die Risiken", "über die Risiken"], "translation": "Genitiv Plural", "sentence_template": "Der Minister betonte, er sei sich [blank] dieser Reform voll bewusst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000953';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sanggup (+ zu Infinitiv)).',
    content = '{"options": ["überlegen", "würdig", "imstande", "gewachsen"], "translation": "Sanggup (+ zu Infinitiv)", "sentence_template": "Ist die Verwaltung überhaupt [blank], die Digitalisierung innerhalb von zwei Jahren umzusetzen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000954';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Mutlak diperlukan).',
    content = '{"options": ["maßgeblich", "nachvollziehbar", "hinlänglich", "unverzichtbar"], "translation": "Mutlak diperlukan", "sentence_template": "Qualifizierte Lehrkräfte sind für die Zukunftsfähigkeit des Bildungssystems [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000955';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Memadai menghadapi (+ Dativ)).',
    content = '{"options": ["imstande", "bewusst", "mächtig", "gewachsen"], "translation": "Memadai menghadapi (+ Dativ)", "sentence_template": "Die bisherige Strategie ist den neuen geopolitischen Realitäten nicht mehr [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000959';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sangat esensial).',
    content = '{"options": ["hinlänglich", "überlegen", "unerlässlich", "maßgeblich"], "translation": "Sangat esensial", "sentence_template": "Für eine belastbare Diagnose ist die vollständige Kenntnis der Vorgeschichte [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000960';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Bioetika).',
    content = '{"options": ["Gentechnik", "künstliche Intelligenz", "Quanteninformatik", "Bioethik"], "translation": "Bioetika", "sentence_template": "Die [blank] untersucht moralische Grenzen bei medizinischen Eingriffen in das menschliche Erbgut."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000961';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Jaringan saraf tiruan).',
    content = '{"options": ["neuronales Netz", "Bioethik", "Gentechnik", "Quanteninformatik"], "translation": "Jaringan saraf tiruan", "sentence_template": "Ein tiefes [blank] lernt komplexe Muster aus Millionen von Trainingsbeispielen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000962';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Komputasi kuantum).',
    content = '{"options": ["Quanteninformatik", "neuronales Netz", "Gentechnik", "Bioethik"], "translation": "Komputasi kuantum", "sentence_template": "Die [blank] verspricht enorme Rechenleistungen für kryptografische und chemische Simulationen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000963';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Rekayasa genetika).',
    content = '{"options": ["Quanteninformatik", "künstliche Intelligenz", "Bioethik", "Gentechnik"], "translation": "Rekayasa genetika", "sentence_template": "Moderne [blank] wie CRISPR eröffnet Chancen für die Therapie schwerer Erbkrankheiten, wirft aber ethische Fragen auf."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000964';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kecerdasan buatan (Dativ tanpa artikel)).',
    content = '{"options": ["künstlicher Intelligenz", "künstlichen Intelligenz", "künstliches Intelligenz", "künstliche Intelligenz"], "translation": "Kecerdasan buatan (Dativ tanpa artikel)", "sentence_template": "Wie reguliert die Europäische Union risikoreiche Anwendungen von [blank] im Gesundheitswesen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000968';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Register Bildungssprache).',
    content = '{"options": ["macht ziemlich Ärger", "bringt Stress rein", "wirft erhebliche Probleme auf", "ist total blöd"], "translation": "Register Bildungssprache", "sentence_template": "Penyelarasan register (Umgangssprache -> Bildungssprache): Ganti ''Das macht große Probleme'' ke gaya pidato/esai C2: ''Dies [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000969';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Paralelisme 3 nomina (Trikolon)).',
    content = '{"options": ["viel Neugier, dass man verantwortlich ist, Augenmaß", "Neugier, verantworten und maßvoll", "neugierig, die Verantwortung und man muss aufpassen", "Neugier, Verantwortung und Augenmaß"], "translation": "Paralelisme 3 nomina (Trikolon)", "sentence_template": "Paralelisme retoris (Trikolon): Fortschritt braucht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000970';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Rujukan balik presisi (kohesi C2)).',
    content = '{"options": ["Etliche", "Ebendiese", "Irgendwelche", "Manche"], "translation": "Rujukan balik presisi (kohesi C2)", "sentence_template": "Kohesi teks (kata rujukan balik/Anaphora): Die Studie belegt klare Risiken. [blank] darf die Politik künftig nicht mehr ignorieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000971';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Antitesis (Nicht ..., ...)).',
    content = '{"options": ["aber", "sondern", "obwohl", "jedoch"], "translation": "Antitesis (Nicht ..., ...)", "sentence_template": "Antitesis retoris: Nicht blinde Technikfeindlichkeit, [blank] kritische Gestaltungskompetenz weist den Weg in die Zukunft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000972';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sebaliknya (kohesi kontras C2)).',
    content = '{"options": ["deshalb", "ebenfalls", "demzufolge", "demgegenüber"], "translation": "Sebaliknya (kohesi kontras C2)", "sentence_template": "Penghalus kohesi paragraf (''sebaliknya / sebaliknya dari itu''): Die Rechenleistung wächst exponentiell; [blank] hinkt die Gesetzgebung oft Jahre hinterher."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000976';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Register ilmiah C2).',
    content = '{"options": ["total unbekannt und komisch", "weitgehend unerforscht", "irgendwie offen", "keine Ahnung wie das läuft"], "translation": "Register ilmiah C2", "sentence_template": "Penyelarasan register (ubah ''völlig unklar'' ke gaya akademis): ''Die Langzeitfolgen dieser Therapie sind bislang [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000978';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Di sisi lain).',
    content = '{"options": ["demzufolge", "mithin", "andererseits", "infolgedessen"], "translation": "Di sisi lain", "sentence_template": "Kohesi lanjutan: ''Einerseits eröffnen neuronale Netze präzise Frühdiagnosen; [blank] drohen Verzerrungen durch einseitige Trainingsdaten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000979';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dengan demikian (register C2)).',
    content = '{"options": ["etwa", "dennoch", "immerhin", "mithin"], "translation": "Dengan demikian (register C2)", "sentence_template": "Penutup sintetis (''dengan demikian'' formal C2): ''Die Chancen überwiegen nur bei klaren Leitplanken; [blank] bleibt politische Steuerung unverzichtbar.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000983';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Register ilmiah/editorial).',
    content = '{"options": ["voll anders gemacht", "ziemlich durcheinandergebracht", "echt krass umgekrempelt", "grundlegend transformiert"], "translation": "Register ilmiah/editorial", "sentence_template": "Register Bildungssprache: Ganti ''Die neue Technik hat die Medizin total verändert'' ke gaya C2: ''Die neue Technologie hat die Medizin [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000985';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sebaliknya / berhadapan dengan itu).',
    content = '{"options": ["mithin", "ebendies", "demgegenüber", "folglich"], "translation": "Sebaliknya / berhadapan dengan itu", "sentence_template": "Kohesi kontras C2: Die Investitionen in KI steigen rasant; [blank] mangelt es vielerorts noch an klaren Prüfstandards."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000986';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Komputasi kuantum).',
    content = '{"options": ["Bioethik", "künstliche Intelligenz", "Quanteninformatik", "Gentechnik"], "translation": "Komputasi kuantum", "sentence_template": "Fortschritte in der [blank] könnten langfristig die Entwicklung neuer Medikamente drastisch beschleunigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000987';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Rujukan balik presisi (Dativ)).',
    content = '{"options": ["ebendieser", "mancher", "irgendeiner", "weniger"], "translation": "Rujukan balik presisi (Dativ)", "sentence_template": "Rujukan balik presisi: Der Ausschuss forderte mehr Transparenz bei Trainingsdaten; [blank] Forderung schlossen sich zahlreiche Verbände an."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000991';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Melainkan).',
    content = '{"options": ["obwohl", "aber", "sondern", "dennoch"], "translation": "Melainkan", "sentence_template": "Kiasmus/antitesis: Fortschritt gelingt nicht gegen, [blank] nur mit dem Vertrauen der Gesellschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000992';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["wie selbst skeptische Beobachter erwartet hatten", "dass selbst skeptische Beobachter erwartet hatten", "ob selbst skeptische Beobachter erwartet hatten", "als selbst skeptische Beobachter erwartet hatten"], "translation": "Nachfeld-Vergleichssatz", "sentence_template": "[Lesen / Stilistik] Ergänzen Sie die Ausklammerung im Nachfeld: Die Reform hat weit tiefgreifendere gesellschaftliche Debatten ausgelöst [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000993';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["setzte", "setzt", "setze", "setzen"], "translation": "Konjunktiv I (3. Sg.)", "sentence_template": "[Sprachbausteine / Referat] Ergänzen Sie den Konjunktiv I: Die Philosophin führt aus, echte Mündigkeit [blank] stets die Bereitschaft zur Selbstkritik voraus."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000994';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["So", "Falls", "Wie", "Ob"], "translation": "Konzessiver Satzbau (C2)", "sentence_template": "[Lesen / Diskurs] Ergänzen Sie die konzessive Konstruktion: [blank] scharf die Kritik im Aufsichtsrat auch ausfallen mag, der Vorstand hält an der Strategie fest."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000995';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["Rechnung", "Folge", "Abrede", "Abhilfe"], "translation": "Funktionsverbgefüge (+ Dativ)", "sentence_template": "[Sprachbausteine / Rechtssprache] Wählen Sie das passende Funktionsverbgefüge: Die neue Verordnung trägt den Anforderungen des Urheberrechts umfassend [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000996';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["Konsequent umsetzend", "Konsequent umgesetzt", "Umsetzend konsequent", "Konsequent umzusetzen"], "translation": "Partizipialkonstruktion (konditional)", "sentence_template": "[Lesen / Syntax] Vervollständigen Sie die Partizipialkonstruktion: [blank], verspricht die Kooperation erhebliche langfristige Synergien."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000997';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["etwa", "ohnehin", "denn", "immerhin"], "translation": "Modalpartikel (Teilerfolg)", "sentence_template": "[Sprachbausteine / Pragmatik] Welche Modalpartikel drückt eine eingeschränkte positive Anerkennung aus? Das Gesetz beseitigt nicht alle Mängel, schafft aber [blank] mehr Transparenz."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000998';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["umgangen", "gegangen um", "umgegangen", "übergangen"], "translation": "Partizip II (untrennbar)", "sentence_template": "[Sprachbausteine / Doppelpräfixverben] Wählen Sie das korrekte Partizip II (untrennbar = vermeiden): Das Unternehmen hat die strengen Meldepflichten über Jahre geschickt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000999';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["inwiefern", "ungeachtet dessen", "inwieweit", "geschweige denn"], "translation": "Steigernde Negation", "sentence_template": "[Lesen / Epistemologie] Ergänzen Sie die steigernde Negation: Die Datenbasis reicht nicht einmal für eine vorläufige Trendanalyse aus, [blank] für eine gesicherte Kausalaussage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001000';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["die Tragweite", "an der Tragweite", "der Tragweite", "über die Tragweite"], "translation": "Rektion mit Genitiv", "sentence_template": "[Sprachbausteine / Rektion] Ergänzen Sie den erforderlichen Kasus: Die Kommission ist sich [blank] dieser bioethischen Grundsatzentscheidung voll bewusst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001001';
UPDATE exercises
SET prompt = 'Ergänzen Sie die Lücke stilistisch und grammatikalisch korrekt.',
    content = '{"options": ["mithin", "folglich", "ebendies", "demgegenüber"], "translation": "Kontrastiver Konnektor (C2)", "sentence_template": "[Schreiben / Kohäsion] Welcher Konnektor schafft einen gehobenen kontrastiven Anschluss? Die Rechenleistung wächst rasant; [blank] bleiben verbindliche Prüfstandards noch lückenhaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001002';

-- Restore sentence_builder prompts, content & answers
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["einig,", "sind", "Nicht", "geschweige", "breite", "die", "die", "denn", "Öffentlichkeit.", "einmal", "sich", "Fachleute"], "target_translation": "Bahkan para ahli tidak sepakat, apalagi masyarakat awam."}'::jsonb,
    correct_answer = '["Nicht", "einmal", "die", "Fachleute", "sind", "sich", "einig,", "geschweige", "denn", "die", "breite", "Öffentlichkeit."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000916';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Wissenschaft", "ohne", "Ethik", "blind;", "bleibt", "ohne", "Ethik", "Wissenschaft", "ist", "machtlos."], "target_translation": "Sains tanpa etika buta; etika tanpa sains tidak berdaya."}'::jsonb,
    correct_answer = '["Wissenschaft", "ohne", "Ethik", "ist", "blind;", "Ethik", "ohne", "Wissenschaft", "bleibt", "machtlos."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000974';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["hängt", "allein", "Unsere", "Algorithmen", "von", "von", "Urteilskraft.", "ab,", "sondern", "menschlicher", "Zukunft", "nicht"], "target_translation": "Masa depan kita bergantung bukan hanya pada algoritma, melainkan pada penilaian manusia."}'::jsonb,
    correct_answer = '["Unsere", "Zukunft", "hängt", "nicht", "allein", "von", "Algorithmen", "ab,", "sondern", "von", "menschlicher", "Urteilskraft."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000980';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Hand", "ethische", "Verantwortung", "Mithin", "in", "Hand", "müssen", "und", "Offenheit", "wissenschaftliche", "gehen."], "target_translation": "Dengan demikian, keterbukaan ilmiah dan tanggung jawab etis harus berjalan seiring."}'::jsonb,
    correct_answer = '["Mithin", "müssen", "wissenschaftliche", "Offenheit", "und", "ethische", "Verantwortung", "Hand", "in", "Hand", "gehen."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000989';
UPDATE exercises
SET prompt = '[Schreiben] Bilden Sie einen C2-Satz mit der Wendung ''an Plausibilität verlieren'' (Fehlende methodische Stringenz schwächt sogar eine originelle These).',
    content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["methodische", "Stringenz", "originelle", "eine", "rasch", "Plausibilität.", "an", "Ohne", "verliert", "selbst", "These"], "target_translation": "an Plausibilität verlieren"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001005';
UPDATE exercises
SET prompt = '[Schreiben] Bilden Sie einen Satz mit freistehender Partizipialkonstruktion (''Realistisch betrachtet'') und Passiversatzform (''lässt sich'').',
    content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["sich", "lösen.", "durch", "Konflikt", "Dialog", "lässt", "dieser", "nur", "betrachtet,", "Realistisch"], "target_translation": "Realistisch betrachtet"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000001006';

COMMIT;
