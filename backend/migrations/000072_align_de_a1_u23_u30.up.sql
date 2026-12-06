-- Migration 000072: Deep pedagogical, grammar, and translation fixes for German A1 (Units 23-30)
BEGIN;

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Musim panas lalu kami pergi naik kereta ke Austria.", "display_text": "Letzten Sommer sind wir mit dem Zug nach Österreich gefahren.", "phonetic_breakdown": "Letzten Sommer sind wir mit dem Zug nach Österreich gefahren."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009430';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Mulai pukul berapa sarapan tersedia di hotel besok?", "display_text": "Ab wie viel Uhr gibt es morgen Frühstück im Hotel?", "phonetic_breakdown": "Ab wie viel Uhr gibt es morgen Frühstück im Hotel?"}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009432';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Saya mengepak koper saya dan berangkat besok pagi ke bandara.", "display_text": "Ich packe meinen Koffer und fahre morgen früh zum Flughafen.", "phonetic_breakdown": "Ich packe meinen Koffer und fahre morgen früh zum Flughafen."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009435';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Perhatian! Kereta menuju Hamburg hari ini terlambat dua puluh menit.", "display_text": "Achtung! Der Zug nach Hamburg hat heute zwanzig Minuten Verspätung.", "phonetic_breakdown": "Achtung! Der Zug nach Hamburg hat heute zwanzig Minuten Verspätung."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009456';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Museum itu tutup pada hari Senin, tetapi buka pada hari Minggu.", "display_text": "Das Museum ist am Montag geschlossen, aber am Sonntag geöffnet.", "phonetic_breakdown": "Das Museum ist am Montag geschlossen, aber am Sonntag geöffnet."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009462';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Tiket masuk untuk anak-anak di bawah 12 tahun gratis pada akhir pekan.", "display_text": "Der Eintritt für Kinder unter zwölf Jahren ist am Wochenende kostenlos.", "phonetic_breakdown": "Der Eintritt für Kinder unter zwölf Jahren ist am Wochenende kostenlos."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000000009464';

UPDATE exercises
SET content = '{"romaji": "Hochdeutsch A1 — pelafalan jelas", "translation": "Silakan segera menuju Pintu Keluar B, penerbangan Anda siap untuk boarding.", "display_text": "Bitte kommen Sie sofort zum Ausgang B, Ihr Flug ist zum Einsteigen bereit.", "phonetic_breakdown": "Bitte kommen Sie sofort zum Ausgang B, Ihr Flug ist zum Einsteigen bereit."}'::jsonb,
    explanation = '''zum Einsteigen bereit'' berarti pesawat atau penerbangan sudah siap untuk proses naik penumpang (boarding).'
WHERE id = 'd4200001-0000-4000-8000-000000009467';

UPDATE exercises
SET prompt = 'Susun kalimat menyampaikan akan membalas email sore nanti:'
WHERE id = 'd4200001-0000-4000-8000-000001000777';

UPDATE exercises
SET prompt = 'Susun kalimat kewajiban membuka jendela kamar mandi setelah mandi:'
WHERE id = 'd4200001-0000-4000-8000-000001000870';

UPDATE exercises
SET prompt = 'Susun permintaan sopan meminta peta kota:'
WHERE id = 'd4200001-0000-4000-8000-000001000942';

UPDATE exercises
SET content = '{"options": ["gelesen", "lesen", "gelest", "liest"], "translation": "kemarin saya membaca iklan Anda", "sentence_template": "Gestern habe ich Ihr Wohnungsinserat im Internet [blank]."}'::jsonb
WHERE id = 'd4200001-0000-4000-8000-000001000991';

UPDATE exercises
SET prompt = 'Susun kalimat mencari apartemen berfasilitas dengan preposisi ''mit'':'
WHERE id = 'd4200001-0000-4000-8000-000001000997';

UPDATE exercises
SET prompt = 'Susun kalimat pembuka email resmi untuk memesan kamar hotel:'
WHERE id = 'd4200001-0000-4000-8000-000001001033';

UPDATE exercises
SET prompt = 'Susun kalimat penutup menantikan balasan pesan:'
WHERE id = 'd4200001-0000-4000-8000-000001001034';

COMMIT;
