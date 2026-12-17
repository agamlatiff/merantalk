UPDATE exercises AS e SET prompt = v.original
FROM (VALUES
  ('e4200001-0000-4000-8000-000001000143', 'Ucapan kasir menyebutkan jumlah total akhir tagihanmu:', 'Lengkapi ucapan kasir saat menyebutkan jumlah akhir tagihan.'),
  ('e4200001-0000-4000-8000-000000000169', 'Ingat aturan kata ''downtown'':', 'Lengkapi pertanyaan tentang bus menuju pusat kota.'),
  ('e4200001-0000-4000-8000-000000000202', 'Pilih bentuk kepemilikan jamak yang benar untuk kata ''students'':', 'Pilih bentuk kepemilikan untuk ruang bersama para mahasiswa.'),
  ('e4200001-0000-4000-8000-000000000250', 'Pilih bentuk yang benar untuk kata kerja pikiran ''understand'':', 'Pilih bentuk kata kerja yang menyatakan bahwa kamu sekarang memahami grafik.'),
  ('e4200001-0000-4000-8000-000001000271', 'Pilih bentuk alami untuk kata kerja kebutuhan (''need'') meski saat ini:', 'Lengkapi kalimat yang menyatakan kebutuhanmu saat ini.'),
  ('e4200001-0000-4000-8000-000000000265', 'Ingat aturan kata kerja keadaan untuk kata ''know'':', 'Lengkapi pertanyaan untuk mengetahui apakah seseorang tahu kata sandi Wi-Fi.'),
  ('e4200001-0000-4000-8000-000001000423', 'Kata untuk bahan pokok yang bisa dihitung satu per satu (''eggs''):', 'Pilih bahan kue yang bisa dihitung satu per satu.'),
  ('e4200001-0000-4000-8000-000001000629', 'Pilih perbaikan tepat menghindari ganda negatif (''doesn''t never''):', 'Lengkapi kalimat tanpa menggunakan dua bentuk negatif sekaligus.'),
  ('e4200001-0000-4000-8000-000001000685', 'Ganti kata benda tunggal ''jacket'' dengan ''one'' agar tidak berulang:', 'Ganti kata benda tunggal yang sudah disebutkan agar tidak berulang.'),
  ('e4200001-0000-4000-8000-000001000713', 'Batas periode waktu penukaran memakai kata depan ''within'':', 'Pilih kata depan untuk menyatakan batas waktu pengembalian barang.'),
  ('e4200001-0000-4000-8000-000001000795', 'Pilih arti ''funny'' yang tepat dibanding ''fun'':', 'Pilih sifat yang menjelaskan mengapa Mark membuat penonton tertawa.'),
  ('e4200001-0000-4000-8000-000001000796', 'Pilih preposisi menunjuk seseorang dari ciri jaketnya (''in'' vs ''with''):', 'Pilih kata depan untuk mengenali Alex dari pakaian yang dikenakannya.'),
  ('e4200001-0000-4000-8000-000001000871', 'Sebutan warga/bahasa untuk orang berasal dari Jerman (''Germany''):', 'Lengkapi kalimat dengan nama bahasa yang digunakan Lukas di rumah.')
) AS v(id, original, revised)
WHERE e.id = v.id::uuid AND e.prompt = v.revised;

-- Preserve the grammar objectives while reducing specialist vocabulary.
UPDATE exercises e
SET prompt=v.old_prompt, content=v.old_content, correct_answer=v.old_key, explanation=v.old_why
FROM (VALUES
  ('e4200001-0000-4000-8000-000000000213', 'Susun kalimat kemampuan teknis ini: "Dia bisa menganalisis data besar menggunakan Python."', '{"romaji": "/ʃiː kən ˈænəlaɪz lɑːrdʒ ˈdeɪtəsets ˈjuːzɪŋ ˈpaɪθɑːn/", "tokens": ["large datasets", "to analyze", "analyzes", "analyze", "using Python.", "She can"], "target_translation": "Dia bisa menganalisis data besar menggunakan Python."}'::jsonb, '["She can", "analyze", "large datasets", "using Python."]'::jsonb, 'Perhatikan ejaan Amerika ''analyze'' memakai huruf ''z'' (sedangkan British memakai ''analyse''), diikuti objek.', 'Susun kalimat tentang kemampuan seseorang.', '{"target_translation": "Dia bisa membaca buku dalam bahasa Inggris.", "tokens": ["read", "a book", "reads", "She can", "in English.", "to read"]}'::jsonb, '["She can", "read", "a book", "in English."]'::jsonb, 'Setelah can, gunakan bentuk dasar read tanpa to.'),
  ('e4200001-0000-4000-8000-000000000245', 'Susun kalimat laporan progres kerja ini: "Saya sedang mengerjakan anggaran kuartalan minggu ini."', '{"romaji": "/aɪ æm ˈwɜːrkɪŋ ɑːn ðə ˈkwɔːrtərli ˈbʌdʒɪt ðɪs wiːk/", "tokens": ["this week.", "work on", "I am", "working on", "budget", "is working", "the quarterly"], "target_translation": "Saya sedang mengerjakan anggaran kuartalan minggu ini."}'::jsonb, '["I am", "working on", "the quarterly", "budget", "this week."]'::jsonb, 'bentuk "am/is/are + -ing" juga dipakai untuk proyek sementara yang sedang digarap ''this week'' atau ''this semester''!', 'Susun kalimat tentang kegiatan yang sedang berlangsung.', '{"target_translation": "Saya sedang menulis surat untuk ibu saya.", "tokens": ["a letter", "write", "to my mother.", "I am", "writing", "writes"]}'::jsonb, '["I am", "writing", "a letter", "to my mother."]'::jsonb, 'Gunakan I am diikuti bentuk -ing untuk kegiatan yang sedang berlangsung.'),
  ('e4200001-0000-4000-8000-000001001447', 'Susun kalimat mengingatkan tetangga aturan pemilahan kertas dan botol:', '{"romaji": "American English A1", "tokens": ["flatten", "must", "tenants", "cardboard", "boxes", "before", "tossing", "them", "in", "recycling.", "All"], "target_translation": "Semua penyewa wajib meratakan kotak kardus sebelum membuangnya ke tempat daur ulang."}'::jsonb, '["All", "tenants", "must", "flatten", "cardboard", "boxes", "before", "tossing", "them", "in", "recycling."]'::jsonb, '''All tenants must...'' tanpa ''to''.', 'Susun kalimat tentang aturan kebersihan di rumah.', '{"target_translation": "Kita harus menjaga dapur tetap bersih.", "tokens": ["the kitchen", "keep", "must", "We", "clean.", "to keep", "keeps"]}'::jsonb, '["We", "must", "keep", "the kitchen", "clean."]'::jsonb, 'Setelah must, gunakan bentuk dasar keep tanpa to.')
) AS v(id, old_prompt, old_content, old_key, old_why, new_prompt, new_content, new_key, new_why)
WHERE e.id=v.id::uuid AND e.prompt=v.new_prompt AND e.content=v.new_content
  AND e.correct_answer=v.new_key AND e.explanation=v.new_why;
