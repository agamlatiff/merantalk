-- Migration 000100: Polish Japanese N5 Stage 1 (Unit -1 diagnostic & Units 1-7)
BEGIN;
UPDATE exercises SET explanation = 'Subjek perkenalan diri (わたし) diikuti penanda topik は (wa), predikat (がくせい), dan diakhiri penutup sopan です (desu).' WHERE id = '3467f0fb-6b83-4444-a226-c3f3b4d621f5'::uuid;
UPDATE exercises SET explanation = 'Dalam bahasa Jepang, partikel は (wa) diletakkan setelah topik/subjek (わたし), diikuti predikat (エンジニア), dan diakhiri penutup sopan です (desu).' WHERE id = 'b5727a28-8d3f-44aa-aff1-75c111d4e66d'::uuid;
UPDATE exercises SET correct_answer = '{"expected_transcript":"はじめまして、わたしはエンジニアです"}'::jsonb, explanation = 'Ucapkan salam pembuka 「はじめまして」 dengan nada ramah, diikuti nama profesi dan penutup sopan 「です」.' WHERE id = '3814cecc-9973-4c34-9067-a0ed4d2de24f'::uuid;
UPDATE exercises SET explanation = 'そ (so) + ら (ra) = そら (langit).' WHERE id = 'c0000027-0000-0000-0000-040001000006'::uuid;
UPDATE exercises SET correct_answer = '{"expected_transcript":"これ は じしょ ですか。"}'::jsonb WHERE id = 'c0000027-0000-0000-0000-040005000008'::uuid;
UPDATE exercises SET explanation = 'Konsonan rangkap (っ) menahan napas sejenak untuk menggandakan konsonan setelahnya (cth: きって = kitte).' WHERE id = 'c0000027-0000-0000-0000-050003000001'::uuid;
UPDATE exercises SET prompt = 'Lengkapi akhiran sopan (desu) pada kalimat afirmatif "Tanaka juga murid":' WHERE id = 'c0000027-0000-0000-0000-050006000004'::uuid;
UPDATE exercises SET prompt = 'Ujian Tahap 1: Pilih partikel kesamaan "juga" pada kalimat berikut:' WHERE id = 'c0000026-0000-0000-0000-000000050401'::uuid;
UPDATE exercises SET explanation = 'きって (kitte) menggunakan konsonan rangkap (っ).' WHERE id = 'c0000027-0000-0000-0000-050007000008'::uuid;
UPDATE exercises SET content = '{"romaji":"mae / zen","script":"kanji","meaning":"Depan / sebelum (contoh: 前の駅 = stasiun depan; bunyi mae di 名前)","mnemonic":"Dua titik atas dan garis datar, lalu unsur 月 di kiri bawah serta dua garis vertikal berkait 刂 di kanan bawah.","audio_text":"前","target_character":"前"}'::jsonb WHERE id = 'd2000001-0000-4000-8000-000000000031'::uuid;
UPDATE flashcard_cards SET reading = 'o-genki desu ka' WHERE id = '2f92f81f-8b0d-5ef3-ae17-ccdef77a00e1'::uuid;
UPDATE flashcard_cards SET reading = 'yoroshiku onegaishimasu' WHERE id = '35948b7c-72d4-5cda-afc0-8da418a6dc0a'::uuid;
COMMIT;
