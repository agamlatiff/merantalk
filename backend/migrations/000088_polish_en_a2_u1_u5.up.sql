-- Stage 1 polish for English (American) A2 Units 1..5
-- Fixes duplicate sentence_builder tokens (01001621), duplicate words ('Bentuk bentuk'), TOEFL alignment (00000389, 00000413), capitalization, IPA article, and ellipsis spacing.

BEGIN;

UPDATE exercises SET explanation = 'Bentuk lampau (V2) dari ''write'' adalah ''wrote'' (sedangkan ''written'' adalah V3).' WHERE id = 'e4200001-0000-4000-8000-000000000362';
UPDATE exercises SET explanation = 'Bentuk lampau dari ''build'' adalah ''built'' (/bɪlt/, huruf d berubah menjadi t).' WHERE id = 'e4200001-0000-4000-8000-000000000370';
UPDATE exercises SET prompt = 'Susun kalimat rencana ujian ini: "Saya berencana mengikuti ujian TOEFL pada bulan Oktober."', content = '{"romaji": "/aɪm ˈɡoʊɪŋ tə teɪk ðə ˈtoʊfəl ɪɡˈzæm ɪn ɑːkˈtoʊbər/", "tokens": ["to take", "October.", "the TOEFL", "follow", "on October.", "I''m going", "exam in"], "target_translation": "Saya berencana mengikuti ujian TOEFL pada bulan Oktober."}'::jsonb, explanation = 'Gunakan ''take the TOEFL exam'' + kata penghubung bulan ''in October''.' WHERE id = 'e4200001-0000-4000-8000-000000000389';
UPDATE exercises SET prompt = 'Susun kalimat rencana belajar kelompok: "Kami berencana meninjau contoh soal TOEFL malam ini."', content = '{"romaji": "/wɪr ˈɡoʊɪŋ tə rɪˈvjuː ˈsæmpəl ˈtoʊfəl ˈkwestʃənz təˈnaɪt/", "tokens": ["to review", "sample TOEFL", "for review", "tonight.", "We''re going", "will to", "questions"], "target_translation": "Kami berencana meninjau contoh soal TOEFL malam ini."}'::jsonb WHERE id = 'e4200001-0000-4000-8000-000000000413';
UPDATE exercises SET content = '{"romaji": "/ði əˈpɑːrtmənt ɪz naɪs, bʌt ðer ˈɪzənt ɪˈnʌf ˈstɔːrɪdʒ speɪs/", "display_text": "The apartment is nice, but there isn''t enough storage space.", "phonetic_breakdown": ["ðə", "ə-ˈpɑːrt-mənt", "ɪz", "naɪs", "bʌt", "ðer", "ˈɪ-zənt", "ɪ-ˈnʌf", "ˈstɔːr-ɪdʒ", "speɪs"]}'::jsonb WHERE id = 'e4200001-0000-4000-8000-000000000431';
UPDATE exercises SET explanation = 'Bagian kalimat pertama adalah sebab dan bagian kalimat kedua adalah akibat setelah koma, sehingga memakai ''so''.' WHERE id = 'e4200001-0000-4000-8000-000000000456';
UPDATE exercises SET explanation = 'Frasa kata kerja standar menebus/mengambil pesanan obat di apotek adalah ''pick up a prescription''.' WHERE id = 'e4200001-0000-4000-8000-000000000498';
UPDATE exercises SET explanation = 'Gunakan ''... ago'' untuk menandai titik waktu yang sudah berlalu.' WHERE id = 'e4200001-0000-4000-8000-000001001580';
UPDATE exercises SET explanation = 'Kata ''wrote'' dan ''built ... a couple of days ago'' merujuk pada pekerjaan yang sudah rampung.' WHERE id = 'e4200001-0000-4000-8000-000001001584';
UPDATE exercises SET explanation = 'Nadia memaparkan jalur bertahap: ''take two UX workshops ... so that I can move into healthcare app design''.' WHERE id = 'e4200001-0000-4000-8000-000001001619';
UPDATE exercises SET content = '{"romaji": "American English A2", "tokens": ["so", "workshops", "that", "I", "can", "grow.", "I attend", "because"], "target_translation": "Saya mengikuti lokakarya supaya saya dapat berkembang."}'::jsonb, correct_answer = '["I attend", "workshops", "so", "that", "I", "can", "grow."]'::jsonb WHERE id = 'e4200001-0000-4000-8000-000001001621';

COMMIT;
