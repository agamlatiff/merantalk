-- Migration 000071: Fix speaking_repeat translations and prompt mismatches in German A1 (Units 17-22)
BEGIN;

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Saya memotong buah dan kamu memasak nasi.", "display_text": "Ich schneide das Obst und du kochst den Reis.", "phonetic_breakdown": "Ich schneide das Obst und du kochst den Reis."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009243';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Apakah Anda punya stroberi segar yang sedang promo hari ini?", "display_text": "Haben Sie heute frische Erdbeeren im Sonderangebot?", "phonetic_breakdown": "Haben Sie heute frische Erdbeeren im Sonderangebot?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009270';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Di kasir saya biasanya membayar dengan kartu, kadang-kadang tunai.", "display_text": "An der Kasse bezahle ich meistens mit Karte, manchmal bar.", "phonetic_breakdown": "An der Kasse bezahle ich meistens mit Karte, manchmal bar."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009272';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Dua botol jus dan setengah kilo tomat harganya total enam euro.", "display_text": "Zwei Flaschen Saft und ein Pfund Tomaten kosten zusammen sechs Euro.", "phonetic_breakdown": "Zwei Flaschen Saft und ein Pfund Tomaten kosten zusammen sechs Euro."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009275';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Bulan depan saya pergi naik kereta ke Swiss.", "display_text": "Nächsten Monat fahre ich mit dem Zug in die Schweiz.", "phonetic_breakdown": "Nächsten Monat fahre ich mit dem Zug in die Schweiz."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009302';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Di Jerman, Austria, dan Swiss orang berbicara bahasa Jerman.", "display_text": "In Deutschland, Österreich und der Schweiz spricht man Deutsch.", "phonetic_breakdown": "In Deutschland, Österreich und der Schweiz spricht man Deutsch."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009304';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Jangan lupa kuncimu saat kamu menutup pintu.", "display_text": "Vergiss bitte deinen Schlüssel nicht, wenn du die Tür zumachst.", "phonetic_breakdown": "Vergiss bitte deinen Schlüssel nicht, wenn du die Tür zumachst."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009334';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Di dalam kulkas masih ada keju, susu, dan sayur segar.", "display_text": "Im Kühlschrank gibt es noch Käse, Milch und frisches Gemüse.", "phonetic_breakdown": "Im Kühlschrank gibt es noch Käse, Milch und frisches Gemüse."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009336';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Pada akhir pekan saya membersihkan kamar mandi dan mencuci pakaian saya.", "display_text": "Am Wochenende putze ich das Bad und wasche meine Kleidung.", "phonetic_breakdown": "Am Wochenende putze ich das Bad und wasche meine Kleidung."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009339';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Sara tersayang, terima kasih banyak atas undanganmu, saya senang sekali datang!", "display_text": "Liebe Sara, vielen Dank für deine Einladung, ich komme sehr gern!", "phonetic_breakdown": "Liebe Sara, vielen Dank für deine Einladung, ich komme sehr gern!"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009360';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Sayangnya saya tidak bisa datang pada hari Sabtu karena saya harus bekerja.", "display_text": "Ich kann am Samstag leider nicht kommen, weil ich arbeiten muss.", "phonetic_breakdown": "Ich kann am Samstag leider nicht kommen, weil ich arbeiten muss."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009366';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Apakah saya sebaiknya membawa kue atau minuman ke pesta?", "display_text": "Soll ich einen Kuchen oder Getränke zur Party mitbringen?", "phonetic_breakdown": "Soll ich einen Kuchen oder Getränke zur Party mitbringen?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009368';

UPDATE exercises
SET prompt = 'Bacakan pembuka email resmi pemesanan kamar hotel:'
WHERE id = 'd4200001-0000-4000-8000-000001000617';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Ibu Weber yang terhormat, saya ingin mendaftar untuk kursus bahasa Jerman.", "display_text": "Sehr geehrte Frau Weber, ich möchte mich für den Deutschkurs anmelden.", "phonetic_breakdown": "Sehr geehrte Frau Weber, ich möchte mich für den Deutschkurs anmelden."}'::jsonb,
    explanation = '''Sehr geehrte Frau...'' adalah sapaan pembuka email resmi; ''sich anmelden für'' berarti mendaftar untuk.'
WHERE id = 'd4200001-0000-4000-8000-000000009371';

UPDATE exercises
SET prompt = 'Susun pertanyaan ajakan naik bus bersama ke acara:'
WHERE id = 'd4200001-0000-4000-8000-000001000633';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Selamat siang, saya ingin mengirim paket ini ke Indonesia.", "display_text": "Guten Tag, ich möchte dieses Paket nach Indonesien schicken.", "phonetic_breakdown": "Guten Tag, ich möchte dieses Paket nach Indonesien schicken."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009392';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Bisakah Anda membantu saya mengisi formulir ini?", "display_text": "Können Sie mir bitte helfen, dieses Formular auszufüllen?", "phonetic_breakdown": "Können Sie mir bitte helfen, dieses Formular auszufüllen?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009398';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Ini kartu identitas saya, saya ingin mengambil paket saya.", "display_text": "Hier ist mein Ausweis, ich möchte mein Paket abholen.", "phonetic_breakdown": "Hier ist mein Ausweis, ich möchte mein Paket abholen."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009400';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Saya selalu mentransfer uang sewa pada hari pertama setiap bulan.", "display_text": "Ich überweise die Miete immer am ersten Tag im Monat.", "phonetic_breakdown": "Ich überweise die Miete immer am ersten Tag im Monat."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009403';

COMMIT;
