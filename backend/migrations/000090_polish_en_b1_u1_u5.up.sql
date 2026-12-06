-- Polish EN-US B1 Stage 1 (Units 1-5): US terminology, complete prompts, capitalized explanations
BEGIN;

UPDATE exercises
SET
    content = '{"options":[{"id":"opt_1","text":"Ia belum pernah menjalankan eksperimen A/B sama sekali"},{"id":"opt_2","text":"Ia merangkum total pengalamannya (>30 eksperimen) lalu memberi contoh spesifik musim gugur lalu yang menaikkan konversi 8%"},{"id":"opt_3","text":"Ia hanya membaca buku teori tentang eksperimen A/B"},{"id":"opt_4","text":"Eksperimennya menurunkan penjualan sebesar delapan persen"}],"audio_text":"I''ve run over thirty A/B experiments across mobile apps. For example, last fall I redesigned a checkout button that lifted conversion by eight percent."}'::jsonb,
    explanation = 'Transisi emas wawancara AS: ''I''ve run...'' (portofolio akumulatif) -> ''For example, last fall I redesigned...'' (bukti konkret bentuk lampau).'
WHERE id = 'e4200001-0000-4000-8000-000000000700';

UPDATE exercises
SET
    explanation = 'Bagian kalimat ''when I was an undergrad'' mengunci peristiwa ke masa kuliah S1 yang sudah selesai -> bentuk lampau ''took''.'
WHERE id = 'e4200001-0000-4000-8000-000000000712';

UPDATE exercises
SET
    content = '{"options":["has taken","has been taking","is taking","have taken"],"translation":"Raka telah menyelesaikan tiga ujian simulasi penuh TOEFL sejauh bulan ini.","sentence_template":"Raka [blank] three full-length TOEFL mock exams so far this month."}'::jsonb,
    explanation = 'Angka hasil tuntas (''three full-length TOEFL mock exams'') mewajibkan bentuk "have/has + V3" tunggal ''has taken''.'
WHERE id = 'e4200001-0000-4000-8000-000000000744';

UPDATE exercises
SET
    prompt = 'Pilih bentuk kalimat berandai-andai soal situasi kini yang tepat (fakta saat ini: sewa di Manhattan mahal):'
WHERE id = 'e4200001-0000-4000-8000-000000000760';

UPDATE exercises
SET
    prompt = 'Lengkapi bagian kalimat utama pengandaian situasi kini berikut:',
    explanation = 'Bagian kalimat ''If + bentuk lampau (ran)'' berpasangan dengan bagian kalimat utama ''would + V1 (would drive)''.'
WHERE id = 'e4200001-0000-4000-8000-000000000761';

UPDATE exercises
SET
    prompt = 'Pilih kata kerja bentuk lampau di dalam pertanyaan hipotesis wawancara kerja:'
WHERE id = 'e4200001-0000-4000-8000-000000000762';

UPDATE exercises
SET
    prompt = 'Pilih bentuk kata kerja untuk peluang nyata masa depan:'
WHERE id = 'e4200001-0000-4000-8000-000000000768';

UPDATE exercises
SET
    prompt = 'Pilih bentuk pengandaian negatif yang berlawanan dengan fakta biologis saat ini:'
WHERE id = 'e4200001-0000-4000-8000-000000000769';

UPDATE exercises
SET
    explanation = 'Bentuk "am/is/are + -ing" pasif untuk subjek tunggal memakai ''is + being + V3'' (''is being inspected'').'
WHERE id = 'e4200001-0000-4000-8000-000000000786';

UPDATE exercises
SET
    explanation = 'Bagian kalimat ''where undergraduate students can join...'' menjelaskan aktivitas akademik yang berlangsung di dalam gedung tersebut.'
WHERE id = 'e4200001-0000-4000-8000-000000000835';

COMMIT;
