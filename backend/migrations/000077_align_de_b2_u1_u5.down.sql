-- Revert migration 000077: Restore original German B2 Stage 1 units, lessons, and exercises (Units 1-5)
BEGIN;

UPDATE units
SET title = 'Media Digital, Privasi & Masyarakat: Nominalisierung vs. Verbalisierung',
    description = 'Kosakata kritis membahas digitalisasi, perlindungan data (Datenschutz), dan media di Jerman. Fokus pola tata bahasa: Mengubah anak kalimat menjadi frasa nomina padat untuk laporan bisnis, berita, dan ujian Goethe B2.'
WHERE id = 'd5000001-0000-4000-8000-000000000001';

UPDATE units
SET title = 'Relokasi, Visa Blue Card & Kontrak: Konjunktiv II Lampau (hätte / wäre + Partizip II)',
    description = 'Kosakata imigrasi Jerman (Aufenthaltstitel, Blaue Karte EU), pajak, dan hak pekerja. Fokus pola tata bahasa: Mengevaluasi skenario masa lalu yang tidak terjadi (post-mortem proyek, penyesalan, dan hipotesis sejarah).'
WHERE id = 'd5000001-0000-4000-8000-000000000002';

UPDATE units
SET title = 'Produk, Teknologi & Manajemen Proyek: Partizip I & II sebagai Kata Sifat (Partizipialattribute)',
    description = 'Kosakata tim teknik, inovasi industri (Industrie 4.0), dan pengelolaan proyek di Jerman. Fokus pola tata bahasa: Memadatkan klausa relatif menjadi atribut partisip di depan kata benda—ciri khas bahasa Jerman B2–C2.'
WHERE id = 'd5000001-0000-4000-8000-000000000003';

UPDATE units
SET title = 'Negosiasi, Klien & Komunikasi Bisnis: Zustandspassiv vs. Vorgangspassiv',
    description = 'Kosakata menyusun penawaran bisnis, negosiasi kontrak, dan menangani keluhan klien. Fokus pola tata bahasa: Membedakan kalimat pasif yang menekankan proses berlangsungnya tindakan vs. hasil akhir yang sudah tercipta.'
WHERE id = 'd5000001-0000-4000-8000-000000000004';

UPDATE units
SET title = 'Kepemimpinan, Evaluasi & Mentoring: Alternatif Pasif (Passiversatzformen)',
    description = 'Kosakata penilaian kinerja tahunan (Mitarbeitergespräch), umpan balik konstruktif, dan manajemen tim. Fokus pola tata bahasa: Mengungkapkan makna pasif dan kemungkinan secara elegan tanpa mengulang ''''werden'''' terus-menerus.'
WHERE id = 'd5000001-0000-4000-8000-000000000005';

UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Media Digital, Privasi & Masyarakat', short_title = 'Kosakata U1 B2' WHERE id = 'd5100001-0000-4000-8000-000000000001';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Nominalisierung vs. Verbalisierung: Gaya Resmi & Berita', short_title = 'Pola U1 B2' WHERE id = 'd5100001-0000-4000-8000-000000000002';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Media Digital, Privasi & Masyarakat', short_title = 'Praktik U1 B2' WHERE id = 'd5100001-0000-4000-8000-000000000003';
UPDATE lessons SET title = 'Tes Akhir Unit 1 (B2): Nominalisierung vs. Verbalisierung', short_title = 'Tes Akhir Unit 1' WHERE id = 'd5100001-0000-4000-8000-000000000004';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Relokasi, Visa Blue Card & Kontrak', short_title = 'Kosakata U2 B2' WHERE id = 'd5100001-0000-4000-8000-000000000005';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Konjunktiv II Lampau (hätte / wäre + Partizip II): Evaluasi & Penyesalan', short_title = 'Pola U2 B2' WHERE id = 'd5100001-0000-4000-8000-000000000006';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Relokasi, Visa Blue Card & Kontrak', short_title = 'Praktik U2 B2' WHERE id = 'd5100001-0000-4000-8000-000000000007';
UPDATE lessons SET title = 'Tes Akhir Unit 2 (B2): Konjunktiv II Lampau (hätte / wäre + Partizip II)', short_title = 'Tes Akhir Unit 2' WHERE id = 'd5100001-0000-4000-8000-000000000008';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Produk, Teknologi & Manajemen Proyek', short_title = 'Kosakata U3 B2' WHERE id = 'd5100001-0000-4000-8000-000000000009';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Partizip I & Partizip II sebagai Kata Sifat (Partizipialattribute)', short_title = 'Pola U3 B2' WHERE id = 'd5100001-0000-4000-8000-000000000010';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Produk, Teknologi & Manajemen Proyek', short_title = 'Praktik U3 B2' WHERE id = 'd5100001-0000-4000-8000-000000000011';
UPDATE lessons SET title = 'Tes Akhir Unit 3 (B2): Partizip I & Partizip II sebagai Kata Sifat (Partizipialattribute)', short_title = 'Tes Akhir Unit 3' WHERE id = 'd5100001-0000-4000-8000-000000000012';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Negosiasi, Klien & Komunikasi Bisnis', short_title = 'Kosakata U4 B2' WHERE id = 'd5100001-0000-4000-8000-000000000013';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Zustandspassiv vs. Vorgangspassiv (ist geöffnet vs. wird geöffnet)', short_title = 'Pola U4 B2' WHERE id = 'd5100001-0000-4000-8000-000000000014';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Negosiasi, Klien & Komunikasi Bisnis', short_title = 'Praktik U4 B2' WHERE id = 'd5100001-0000-4000-8000-000000000015';
UPDATE lessons SET title = 'Tes Akhir Unit 4 (B2): Zustandspassiv vs. Vorgangspassiv (ist geöffnet vs. wird geöffnet)', short_title = 'Tes Akhir Unit 4' WHERE id = 'd5100001-0000-4000-8000-000000000016';
UPDATE lessons SET title = 'Kosakata & Pelafalan Jerman: Kepemimpinan, Evaluasi & Mentoring', short_title = 'Kosakata U5 B2' WHERE id = 'd5100001-0000-4000-8000-000000000017';
UPDATE lessons SET title = 'Struktur & Tata Bahasa: Alternatif Pasif (Passiversatzformen: sich lassen, -bar, sein + zu)', short_title = 'Pola U5 B2' WHERE id = 'd5100001-0000-4000-8000-000000000018';
UPDATE lessons SET title = 'Menyimak & Bicara Goethe B2: Kepemimpinan, Evaluasi & Mentoring', short_title = 'Praktik U5 B2' WHERE id = 'd5100001-0000-4000-8000-000000000019';
UPDATE lessons SET title = 'Tes Akhir Unit 5 (B2): Alternatif Pasif (Passiversatzformen)', short_title = 'Tes Akhir Unit 5' WHERE id = 'd5100001-0000-4000-8000-000000000020';

UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000005';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000013';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000017';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000022';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000028';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000037';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000045';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000049';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000054';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000060';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000069';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000077';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000081';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000086';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000092';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000101';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000109';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000113';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000118';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000124';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000133';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000141';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000145';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000150';
UPDATE exercises SET prompt = 'Dengarkan audio bahasa Jerman berikut dengan saksama, lalu pilih transkrip/pernyataan yang paling tepat.' WHERE id = 'd5200001-0000-4000-8000-000000000156';

UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perlindungan data pribadi).',
    content = '{"options": ["die Quelle", "die Glaubwürdigkeit", "die Informationsflut", "der Datenschutz"], "translation": "Perlindungan data pribadi", "sentence_template": "In Deutschland spielt [blank] bei digitalen Diensten wegen der DSGVO eine zentrale Rolle."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000001';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kredibilitas sumber).',
    content = '{"options": ["Informationsflut", "Datenschutz", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Kredibilitas sumber", "sentence_template": "Vor dem Teilen eines Artikels sollte man stets die [blank] der Quelle kritisch prüfen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000002';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Banjir informasi).',
    content = '{"options": ["Digitalisierung", "Quelle", "Glaubwürdigkeit", "Informationsflut"], "translation": "Banjir informasi", "sentence_template": "Angesichts der täglichen [blank] in sozialen Netzwerken fällt es schwer, Wesentliches zu filtern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000003';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Digitalisasi).',
    content = '{"options": ["Quelle", "Digitalisierung", "Glaubwürdigkeit", "Informationsflut"], "translation": "Digitalisasi", "sentence_template": "Die [blank] der öffentlichen Verwaltung schreitet in vielen deutschen Städten langsam voran."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000004';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sumber referensi).',
    content = '{"options": ["Quelle", "Informationsflut", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Sumber referensi", "sentence_template": "Welche [blank] haben Sie für diese Statistik im Bericht herangezogen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000008';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nominalisasi ''nachdem'').',
    content = '{"options": ["Während der Verabschiedung", "Wegen der Verabschiedung", "Vor der Verabschiedung", "Nach der Verabschiedung"], "translation": "Nominalisasi ''nachdem''", "sentence_template": "Ubah ''Nachdem das Gesetz verabschiedet wurde'' ke bentuk nominal: [blank] des Gesetzes traten neue Regeln in Kraft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000009';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nominalisasi kausal ''weil'').',
    content = '{"options": ["Bei der unsicheren Speicherung", "Ohne die unsichere Speicherung", "Trotz der unsicheren Speicherung", "Wegen der unsicheren Speicherung"], "translation": "Nominalisasi kausal ''weil''", "sentence_template": "Ubah ''Weil die Daten unsicher gespeichert waren'' ke gaya resmi: [blank] der Daten kam es zu einem Vorfall."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000010';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nominalisasi ''obwohl'').',
    content = '{"options": ["Wegen der Proteste", "Nach den Protesten", "Durch die Proteste", "Trotz der Proteste"], "translation": "Nominalisasi ''obwohl''", "sentence_template": "Ubah ''Obwohl viele Nutzer protestierten'' ke bentuk nominal: [blank] vieler Nutzer blieb die Richtlinie bestehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000011';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nominalisasi tujuan ''um ... zu'').',
    content = '{"options": ["Beim Schutz", "Nach dem Schutz", "Vom Schutz", "Zum Schutz"], "translation": "Nominalisasi tujuan ''um ... zu''", "sentence_template": "Ubah ''Um die Privatsphäre zu schützen'' ke frasa nominal: [blank] der Privatsphäre nutzen viele verschlüsselte Messenger."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000012';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verbalisasi ''bei'').',
    content = '{"options": ["Obwohl die Mediennutzung steigt", "Nachdem die Mediennutzung stieg", "Damit die Mediennutzung steigt", "Wenn die Mediennutzung steigt"], "translation": "Verbalisasi ''bei''", "sentence_template": "Ubah frasa nominal ''Bei steigender Mediennutzung'' kembali ke verbalisasi: [blank], sinkt oft die Konzentrationsdauer."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000016';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Verba ''gegenüberstehen'').',
    content = '{"options": ["entgegen", "gegenüber", "dazwischen", "hinterher"], "translation": "Verba ''gegenüberstehen''", "sentence_template": "Diskusi Goethe B2: ''Ich stehe der vollständigen Überwachung kritisch [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000018';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasangan ''einerseits'').',
    content = '{"options": ["trotzdem", "außerdem", "deshalb", "andererseits"], "translation": "Pasangan ''einerseits''", "sentence_template": "Menanggapi lawan bicara di Goethe B2: ''Einerseits spart Digitalisierung Zeit, [blank] entstehen neue Sicherheitsrisiken.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000019';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Secara ringkas / sebagai kesimpulan).',
    content = '{"options": ["Anfänglich", "Zusammenfassend", "Eigentlich", "Stattdessen"], "translation": "Secara ringkas / sebagai kesimpulan", "sentence_template": "Menutup presentasi Goethe B2: ''[blank] lässt sich sagen, dass Datenschutz und Innovation vereinbar sind.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000023';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Nominalisasi ''während'').',
    content = '{"options": ["Nach der Analyse", "Während der Analyse", "Trotz der Analyse", "Vor der Analyse"], "translation": "Nominalisasi ''während''", "sentence_template": "Ubah ''Während die Daten analysiert werden'' ke gaya nominal: [blank] der Daten darf das System nicht abgeschaltet werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000025';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kredibilitas).',
    content = '{"options": ["Informationsflut", "Verabschiedung", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Kredibilitas", "sentence_template": "Die [blank] einer Nachricht lässt sich oft erst durch den Vergleich mehrerer unabhängiger Medien beurteilen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000026';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Preposisi kausal Genitiv).',
    content = '{"options": ["Trotz des zu schwachen Passworts", "Nach dem zu schwachen Passwort", "Für das zu schwache Passwort", "Aufgrund des zu schwachen Passworts"], "translation": "Preposisi kausal Genitiv", "sentence_template": "Pilih padanan nominal untuk ''Weil das Passwort zu schwach war'': [blank] wurde das Konto gehackt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000027';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Setelah laporan diterbitkan).',
    content = '{"options": ["Während der Bericht veröffentlicht wird", "Bevor der Bericht veröffentlicht wurde", "Obwohl der Bericht veröffentlicht wurde", "Nachdem der Bericht veröffentlicht worden war"], "translation": "Setelah laporan diterbitkan", "sentence_template": "Verbalisasi ''Nach der Veröffentlichung des Berichts'' yang paling tepat adalah: [blank], reagierte die Behörde sofort."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000031';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Digitalisasi).',
    content = '{"options": ["Informationsflut", "Quelle", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Digitalisasi", "sentence_template": "Im Rahmen der [blank] werden Akten schrittweise in elektronische Systeme überführt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000032';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Visa tenaga ahli EU).',
    content = '{"options": ["Blaue Karte EU", "Kündigungsfrist", "Anerkennung", "Ausländerbehörde"], "translation": "Visa tenaga ahli EU", "sentence_template": "Für hochqualifizierte Fachkräfte aus Nicht-EU-Staaten ist die [blank] ein schneller Weg nach Deutschland."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000033';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kantor imigrasi).',
    content = '{"options": ["Ausländerbehörde", "Anerkennung", "Blaue Karte EU", "Arbeitserlaubnis"], "translation": "Kantor imigrasi", "sentence_template": "Vor dem Ablauf Ihres Visums müssen Sie rechtzeitig einen Termin bei der [blank] vereinbaren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000034';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penyetaraan ijazah).',
    content = '{"options": ["Ausländerbehörde", "Aufenthaltstitel", "Arbeitserlaubnis", "Anerkennung"], "translation": "Penyetaraan ijazah", "sentence_template": "Ohne die offizielle [blank] des Hochschulabschlusses kann man in reglementierten Berufen nicht arbeiten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000035';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Izin tinggal resmi).',
    content = '{"options": ["Anerkennung", "Arbeitserlaubnis", "Ausländerbehörde", "Aufenthaltstitel"], "translation": "Izin tinggal resmi", "sentence_template": "Mein befristeter [blank] wurde um drei Jahre verlängert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000036';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Izin kerja).',
    content = '{"options": ["Arbeitserlaubnis", "Blaue Karte EU", "Ausländerbehörde", "Anerkennung"], "translation": "Izin kerja", "sentence_template": "Im Arbeitsvertrag sollte man besonders auf das Gehalt, den Urlaub und die [blank] achten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000040';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II Lampau + bekommen).',
    content = '{"options": ["hätte", "würde", "hatte", "wäre"], "translation": "Konjunktiv II Lampau + bekommen", "sentence_template": "Wenn ich früher einen Termin gebucht hätte, [blank] ich das Visum rechtzeitig bekommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000041';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II Lampau + ankommen).',
    content = '{"options": ["hätten", "würden", "waren", "wären"], "translation": "Konjunktiv II Lampau + ankommen", "sentence_template": "Wenn wir pünktlicher losgefahren wären, [blank] wir nicht zu spät bei der Behörde angekommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000042';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Doppelter Infinitiv (seharusnya membaca)).',
    content = '{"options": ["hätte", "würde", "konnte", "wäre"], "translation": "Doppelter Infinitiv (seharusnya membaca)", "sentence_template": "Ich [blank] den Vertrag vor der Unterschrift gründlicher lesen sollen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000043';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II Lampau + ausfüllen).',
    content = '{"options": ["wäre", "hätte", "würde", "hatte"], "translation": "Konjunktiv II Lampau + ausfüllen", "sentence_template": "Ohne deine Hilfe [blank] ich die ganzen Formulare niemals allein ausgefüllt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000044';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II Lampau + umziehen).',
    content = '{"options": ["würde", "war", "hätte", "wäre"], "translation": "Konjunktiv II Lampau + umziehen", "sentence_template": "Wenn sie das Jobangebot in München angenommen hätte, [blank] sie letztes Jahr nach Bayern umgezogen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000048';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II Lampau + sparen).',
    content = '{"options": ["hätten", "hatten", "würden", "wären"], "translation": "Konjunktiv II Lampau + sparen", "sentence_template": "Evaluasi proyek: ''Wenn wir das Risiko früher erkannt hätten, [blank] wir viel Zeit gespart.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000050';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Urutan infinitif dengan lassen + müssen).',
    content = '{"options": ["lassen müssen", "müssen lassen", "lassen gemusst", "gelassen müssen"], "translation": "Urutan infinitif dengan lassen + müssen", "sentence_template": "Dalam konsultasi imigrasi: ''Sie hätten die Übersetzung von einem vereidigten Übersetzer anfertigen [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000051';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Di posisimu (lampau)).',
    content = '{"options": ["wäre", "hatte", "hätte", "würde"], "translation": "Di posisimu (lampau)", "sentence_template": "Memberi masukan sopan soal masa lalu: ''An deiner Stelle [blank] ich noch einmal nachverhandelt.''"}'::jsonb,
    explanation = '''An deiner Stelle hätte ich ...'' = di posisimu, aku dulu pasti sudah ...'
WHERE id = 'd5200001-0000-4000-8000-000000000055';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pasif Konjunktiv II Lampau).',
    content = '{"options": ["würde", "hätte", "wäre", "ist"], "translation": "Pasif Konjunktiv II Lampau", "sentence_template": "Wenn mein Arbeitgeber das Formular sofort unterschrieben hätte, [blank] der Antrag nicht verzögert worden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000057';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (EU Blue Card (Genitiv)).',
    content = '{"options": ["Blauen Karte EU", "Arbeitserlaubnis", "Anerkennung", "Ausländerbehörde"], "translation": "EU Blue Card (Genitiv)", "sentence_template": "Für die Beantragung der [blank] ist ein anerkanntes Hochschulstudium sowie ein Mindestgehalt erforderlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000058';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II Lampau ''du'' + dürfen).',
    content = '{"options": ["würdest", "wärest", "hättest", "hattest"], "translation": "Konjunktiv II Lampau ''du'' + dürfen", "sentence_template": "Du [blank] den Termin bei der Ausländerbehörde nicht absagen dürfen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000059';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kantor imigrasi).',
    content = '{"options": ["Ausländerbehörde", "Arbeitserlaubnis", "Anerkennung", "Blauen Karte EU"], "translation": "Kantor imigrasi", "sentence_template": "Bei der [blank] musste ich meinen Reisepass, den Arbeitsvertrag und die Meldebestätigung vorlegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000063';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Seharusnya bisa bernegosiasi).',
    content = '{"options": ["würde", "konnte", "hätte", "wäre"], "translation": "Seharusnya bisa bernegosiasi", "sentence_template": "Er bereut es, denn er [blank] damals besser auf Deutsch verhandeln können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000064';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Antarmuka sistem).',
    content = '{"options": ["Schnittstelle", "Fehlerbehebung", "Machbarkeit", "Anforderung"], "translation": "Antarmuka sistem", "sentence_template": "Die neue [blank] verbindet unser Kassensystem direkt mit der Lagerverwaltung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000065';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kelayakan proyek).',
    content = '{"options": ["Anforderung", "Machbarkeit", "Fehlerbehebung", "Schnittstelle"], "translation": "Kelayakan proyek", "sentence_template": "Bevor wir entwickeln, prüfen wir die technische und wirtschaftliche [blank] der Idee."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000066';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tonggak capaian proyek).',
    content = '{"options": ["Meilenstein", "Fehlerbehebung", "Anforderung", "Schnittstelle"], "translation": "Tonggak capaian proyek", "sentence_template": "Mit dem Abschluss der Testphase haben wir den wichtigsten [blank] des Quartals erreicht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000067';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perbaikan kendala/bug).',
    content = '{"options": ["Machbarkeit", "Anforderung", "Schnittstelle", "Fehlerbehebung"], "translation": "Perbaikan kendala/bug", "sentence_template": "Das Team konzentriert sich diese Woche vollständig auf die [blank] vor dem Produktstart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000068';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Persyaratan (jamak)).',
    content = '{"options": ["Anforderungen", "Schnittstellen", "Fehlerbehebungen", "Meilensteine"], "translation": "Persyaratan (jamak)", "sentence_template": "Welche [blank] stellt der Auftraggeber an die Datensicherheit der neuen Software?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000072';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I dari wachsen (feminin Nominativ)).',
    content = '{"options": ["gewachsene", "wachsend", "wachsen", "wachsende"], "translation": "Partizip I dari wachsen (feminin Nominativ)", "sentence_template": "Partizip I (aktif): Die schnell [blank] Technologie verändert ganze Branchen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000073';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II dari veröffentlichen).',
    content = '{"options": ["veröffentlichende", "veröffentlicht", "veröffentlichen", "veröffentlichte"], "translation": "Partizip II dari veröffentlichen", "sentence_template": "Partizip II (pasif/selesai): Das gestern [blank] Update behebt mehrere Sicherheitslücken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000074';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I dari arbeiten (maskulin Akkusativ)).',
    content = '{"options": ["arbeitenden", "arbeitender", "arbeitende", "gearbeiteten"], "translation": "Partizip I dari arbeiten (maskulin Akkusativ)", "sentence_template": "Partizip I (aktif): Wir suchen einen selbstständig [blank] Projektleiter."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000075';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II dari einreichen (plural setelah alle)).',
    content = '{"options": ["eingereichten", "eingereichte", "einreichenden", "eingereichter"], "translation": "Partizip II dari einreichen (plural setelah alle)", "sentence_template": "Partizip II (pasif/selesai): Alle rechtzeitig [blank] Vorschläge werden morgen besprochen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000076';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II (maskulin Nominativ setelah ein)).',
    content = '{"options": ["zufriedengestellte", "zufriedenstellend", "zufriedenstellender", "zufriedengestellter"], "translation": "Partizip II (maskulin Nominativ setelah ein)", "sentence_template": "Bedakan aktif vs pasif: Ein [blank] Kunde (pelanggan yang puas) empfiehlt das Produkt weiter."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000080';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Tonggak proyek).',
    content = '{"options": ["Schnittstelle", "Meilenstein", "Machbarkeit", "Fehlerbehebung"], "translation": "Tonggak proyek", "sentence_template": "Dalam rapat sprint: ''Können wir den geplanten [blank] trotz des Bugs einhalten?''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000082';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perbaikan kendala).',
    content = '{"options": ["Fehlerbehebung", "Anforderung", "Machbarkeit", "Meilenstein"], "translation": "Perbaikan kendala", "sentence_template": "Menjelaskan dampak teknis: ''Die laufende [blank] blockiert derzeit keine anderen Teams.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000083';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Layak/dapat dilaksanakan).',
    content = '{"options": ["behoben", "angefordert", "machbar", "geschnitten"], "translation": "Layak/dapat dilaksanakan", "sentence_template": "Menilai ide produk: ''Aus meiner Sicht ist die vorgeschlagene Lösung technisch [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000087';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I dari voranschreiten).',
    content = '{"options": ["vorangeschrittene", "voranschreitend", "vorangeschritten", "voranschreitende"], "translation": "Partizip I dari voranschreiten", "sentence_template": "Die rasch [blank] Automatisierung stellt Unternehmen vor neue Herausforderungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000089';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip II dari vorstellen).',
    content = '{"options": ["vorgestellt", "vorstellen", "vorstellende", "vorgestellte"], "translation": "Partizip II dari vorstellen", "sentence_template": "Der im letzten Meeting [blank] Entwurf wurde von der Geschäftsleitung genehmigt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000090';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Antarmuka).',
    content = '{"options": ["Machbarkeit", "Anforderung", "Fehlerbehebung", "Schnittstelle"], "translation": "Antarmuka", "sentence_template": "Ohne eine stabile [blank] können die beiden Datenbanken nicht synchronisiert werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000091';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Partizip I dari sinken (Dativ Plural)).',
    content = '{"options": ["gesunkenen", "sinkende", "gesunkene", "sinkenden"], "translation": "Partizip I dari sinken (Dativ Plural)", "sentence_template": "Wir benötigen eine Lösung mit [blank] Kosten (biaya yang terus menurun)."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000095';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Perbaikan kendala).',
    content = '{"options": ["Meilenstein", "Schnittstelle", "Anforderung", "Fehlerbehebung"], "translation": "Perbaikan kendala", "sentence_template": "Die [blank] des Prototyps erwies sich als aufwendiger als erwartet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000096';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Negosiasi).',
    content = '{"options": ["Lieferzeit", "Vereinbarung", "Auftrag", "Verhandlung"], "translation": "Negosiasi", "sentence_template": "Nach intensiver [blank] einigten sich beide Seiten auf einen Rabatt von zehn Prozent."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000097';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penawaran resmi).',
    content = '{"options": ["Auftrag", "Lieferzeit", "Angebot", "Vereinbarung"], "translation": "Penawaran resmi", "sentence_template": "Vielen Dank für Ihr Interesse; anbei erhalten Sie unser unverbindliches [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000098';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Waktu pengiriman).',
    content = '{"options": ["Verhandlung", "Angebot", "Lieferzeit", "Vereinbarung"], "translation": "Waktu pengiriman", "sentence_template": "Wegen hoher Nachfrage verlängert sich die [blank] derzeit auf drei Wochen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000099';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pesanan / mandat proyek).',
    content = '{"options": ["Angebot", "Verhandlung", "Auftrag", "Lieferzeit"], "translation": "Pesanan / mandat proyek", "sentence_template": "Wir freuen uns sehr über Ihren [blank] und beginnen umgehend mit der Umsetzung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000100';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesepakatan).',
    content = '{"options": ["Vereinbarung", "Verhandlung", "Angebot", "Lieferzeit"], "translation": "Kesepakatan", "sentence_template": "Gemäß unserer [blank] erfolgt die Zahlung innerhalb von dreißig Tagen nach Rechnungseingang."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000104';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Vorgangspassiv (sedang diperiksa)).',
    content = '{"options": ["wurde", "war", "ist", "wird"], "translation": "Vorgangspassiv (sedang diperiksa)", "sentence_template": "Vorgangspassiv (proses sedang terjadi): Der Vertrag [blank] gerade von unserer Rechtsabteilung geprüft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000105';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Zustandspassiv (sudah tertandatangani)).',
    content = '{"options": ["wird", "hat", "wurde", "ist"], "translation": "Zustandspassiv (sudah tertandatangani)", "sentence_template": "Zustandspassiv (keadaan hasil): Der Vertrag [blank] bereits von beiden Parteien unterschrieben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000106';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Vorgangspassiv (proses rutin)).',
    content = '{"options": ["werden", "haben", "sind", "waren"], "translation": "Vorgangspassiv (proses rutin)", "sentence_template": "Vorgangspassiv (proses rutin): Die Büros [blank] jeden Abend um achtzehn Uhr abgeschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000107';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Zustandspassiv (dalam keadaan tutup)).',
    content = '{"options": ["wird", "war", "ist", "hat"], "translation": "Zustandspassiv (dalam keadaan tutup)", "sentence_template": "Zustandspassiv (keadaan): Ab neunzehn Uhr [blank] das Gebäude vollständig geschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000108';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Zustandspassiv Präteritum).',
    content = '{"options": ["wurden", "waren", "sind", "hatten"], "translation": "Zustandspassiv Präteritum", "sentence_template": "Zustandspassiv Präteritum: Als wir im Konferenzraum ankamen, [blank] alle Unterlagen schon vorbereitet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000112';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Vorgangspassiv (sedang diproses)).',
    content = '{"options": ["ist", "hat", "war", "wird"], "translation": "Vorgangspassiv (sedang diproses)", "sentence_template": "Menangani keluhan klien: ''Die Verzögerung tut uns sehr leid; Ihre Sendung [blank] bereits priorisiert bearbeitet.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000114';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Konjunktiv II sopan (bisa memberi kelonggaran)).',
    content = '{"options": ["würden", "sind", "könnten", "müssten"], "translation": "Konjunktiv II sopan (bisa memberi kelonggaran)", "sentence_template": "Menawar dalam negosiasi: ''Bei einer größeren Abnahmemenge [blank] wir Ihnen preislich entgegenkommen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000115';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Kesepakatan).',
    content = '{"options": ["Vereinbarung", "Lieferzeit", "Verhandlung", "Angebot"], "translation": "Kesepakatan", "sentence_template": "Konfirmasi akhir negosiasi: ''Dann halte ich fest, dass die [blank] ab dem ersten Mai gilt.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000119';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Vorgangspassiv).',
    content = '{"options": ["ist", "war", "hat", "wird"], "translation": "Vorgangspassiv", "sentence_template": "Pilih bentuk yang tepat untuk proses yang sedang berjalan: Der neue Preisliste [blank] momentan erstellt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000121';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Zustandspassiv).',
    content = '{"options": ["wurde", "wird", "ist", "hat"], "translation": "Zustandspassiv", "sentence_template": "Pilih bentuk yang tepat untuk status selesai: Die Reklamation [blank] seit gestern vollständig geklärt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000122';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Waktu pengiriman).',
    content = '{"options": ["Lieferzeit", "Vereinbarung", "Verhandlung", "Auftrag"], "translation": "Waktu pengiriman", "sentence_template": "Aufgrund von Lieferengpässen müssen wir die [blank] leider um fünf Werktage verlängern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000123';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Penawaran).',
    content = '{"options": ["Verhandlung", "Lieferzeit", "Auftrag", "Angebot"], "translation": "Penawaran", "sentence_template": "Ist das geänderte [blank] bereits an die Einkaufsabteilung geschickt worden?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000127';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Masih sedang diperiksa).',
    content = '{"options": ["geprüft werden", "geprüft waren", "prüfen werden", "geprüft sind"], "translation": "Masih sedang diperiksa", "sentence_template": "Während die Verträge noch [blank], bereitet das Team bereits die Übergabe vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000128';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sesi evaluasi kinerja).',
    content = '{"options": ["Rückmeldung", "Kritikfähigkeit", "Mitarbeitergespräch", "Führungskraft"], "translation": "Sesi evaluasi kinerja", "sentence_template": "Im jährlichen [blank] besprechen wir erreichte Ziele und Entwicklungswünsche."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000129';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pimpinan / manajer).',
    content = '{"options": ["Rückmeldung", "Kritikfähigkeit", "Führungskraft", "Anerkennung"], "translation": "Pimpinan / manajer", "sentence_template": "Eine gute [blank] fördert das Vertrauen im Team und delegiert Verantwortung klar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000130';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Umpan balik).',
    content = '{"options": ["Rückmeldung", "Anerkennung", "Mitarbeitergespräch", "Führungskraft"], "translation": "Umpan balik", "sentence_template": "Konstruktive [blank] hilft Mitarbeitenden, ihre Stärken gezielt weiterzuentwickeln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000131';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Keterbukaan menerima kritik).',
    content = '{"options": ["Führungskraft", "Mitarbeitergespräch", "Rückmeldung", "Kritikfähigkeit"], "translation": "Keterbukaan menerima kritik", "sentence_template": "Für eine offene Teamkultur ist gegenseitige [blank] genauso wichtig wie fachliche Kompetenz."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000132';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Apresiasi kinerja).',
    content = '{"options": ["Kritikfähigkeit", "Führungskraft", "Mitarbeitergespräch", "Anerkennung"], "translation": "Apresiasi kinerja", "sentence_template": "Die [blank] ihrer Leistung motivierte sie, das nächste Großprojekt zu leiten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000136';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (sich lassen + Infinitiv).',
    content = '{"options": ["hat zu", "wird sich", "ist zu", "lässt sich"], "translation": "sich lassen + Infinitiv", "sentence_template": "Alternatif pasif ''können'' (sich lassen): Dieser Konflikt [blank] durch ein offenes Gespräch leicht lösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000137';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (sein + zu + Infinitiv (plural)).',
    content = '{"options": ["haben", "sind", "lassen", "werden"], "translation": "sein + zu + Infinitiv (plural)", "sentence_template": "Alternatif pasif ''müssen'' (sein + zu): Die vereinbarten Ziele [blank] bis Ende des Quartals zu erreichen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000138';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat diukur (-bar)).',
    content = '{"options": ["messbar", "zu messen", "messend", "gemessen"], "translation": "Dapat diukur (-bar)", "sentence_template": "Alternatif pasif dengan sufiks ''-bar'': Die Fortschritte des Teams sind deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000139';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat dipahami (-lich)).',
    content = '{"options": ["verstanden", "verstehend", "verstehbar", "verständlich"], "translation": "Dapat dipahami (-lich)", "sentence_template": "Alternatif pasif dengan ''-lich'': Ihre Argumentation ist für alle Beteiligten gut [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000140';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat direalisasikan (-bar)).',
    content = '{"options": ["realisierend", "zu realisieren", "realisierbar", "realisiert"], "translation": "Dapat direalisasikan (-bar)", "sentence_template": "Ubah ''Dieser Zeitplan kann nicht eingehalten werden'' dengan ''-bar'': Dieser Zeitplan ist leider nicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000144';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (sich lassen (tunggal)).',
    content = '{"options": ["lassen", "wird", "ist", "lässt"], "translation": "sich lassen (tunggal)", "sentence_template": "Dalam sesi mentoring: ''Auf Basis deines Feedbacks [blank] sich der Arbeitsablauf deutlich verbessern.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000146';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (sein + zu + Infinitiv (hervorheben)).',
    content = '{"options": ["ist", "wird", "hat", "lässt"], "translation": "sein + zu + Infinitiv (hervorheben)", "sentence_template": "Memberi penguatan di Mitarbeitergespräch: ''Besonders positiv [blank] Ihr souveräner Umgang mit schwierigen Kunden hervorzuheben.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000147';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat dikenali (-bar)).',
    content = '{"options": ["erkennend", "erkannt", "erkennbar", "zu erkennen"], "translation": "Dapat dikenali (-bar)", "sentence_template": "Menunjukkan keterbukaan: ''Ich schätze offenes Feedback, weil nur so Schwachstellen [blank] sind.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000151';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Alternatif pasif ''können'').',
    content = '{"options": ["wird sich", "ist zu", "lässt sich", "hat sich"], "translation": "Alternatif pasif ''können''", "sentence_template": "Ubah ''Das Problem kann schnell behoben werden'' dengan ''sich lassen'': Das Problem [blank] schnell beheben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000153';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Alternatif pasif ''müssen'').',
    content = '{"options": ["lassen", "werden", "haben", "sind"], "translation": "Alternatif pasif ''müssen''", "sentence_template": "Ubah ''Die Datenschutzregeln müssen strikt beachtet werden'' dengan ''sein + zu'': Die Datenschutzregeln [blank] strikt zu beachten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000154';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Pimpinan tim).',
    content = '{"options": ["Anerkennung", "Kritikfähigkeit", "Rückmeldung", "Führungskraft"], "translation": "Pimpinan tim", "sentence_template": "Eine empathische [blank] erkennt Überlastung im Team, bevor Konflikte eskalieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000155';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Sesi evaluasi kinerja).',
    content = '{"options": ["Führungskraft", "Anerkennung", "Rückmeldung", "Mitarbeitergespräch"], "translation": "Sesi evaluasi kinerja", "sentence_template": "Im [blank] wurden klare Meilensteine für meine berufliche Weiterentwicklung vereinbart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000159';
UPDATE exercises
SET prompt = 'Lengkapi bagian [blank] dengan pilihan bahasa Jerman yang paling tepat (Dapat dipahami alurnya (-bar)).',
    content = '{"options": ["durchschaut", "durchschauend", "durchschauen", "durchschaubar"], "translation": "Dapat dipahami alurnya (-bar)", "sentence_template": "Einige komplexe Prozesse sind ohne Einarbeitung kaum [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000160';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Einführung", "muss", "Bei", "Datenschutz", "neuen", "werden.", "der", "beachtet", "der", "App", "der"], "target_translation": "Saat memperkenalkan aplikasi baru, perlindungan data harus diperhatikan."}'::jsonb,
    correct_answer = '["Bei", "der", "Einführung", "der", "neuen", "App", "muss", "der", "Datenschutz", "beachtet", "werden."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000014';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["wir", "hätten", "unterschrieben.", "den", "Vertrag", "nicht", "wir", "die", "Klausel", "Hätten", "gelesen,"], "target_translation": "Seandainya kita membaca klausul itu, kita tidak akan menandatangani kontrak tersebut."}'::jsonb,
    correct_answer = '["Hätten", "wir", "die", "Klausel", "gelesen,", "hätten", "wir", "den", "Vertrag", "nicht", "unterschrieben."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000061';

COMMIT;
