-- Polish English (en-us) C1 Units 6-10 & Readiness Exam (Unit 99)
-- Fixes awkward machine-replaced Indonesian terminology, lowercase explanation starts,
-- missing spaces, and mixed-language quotes in prompts and explanations.

BEGIN;

UPDATE exercises
SET explanation = 'Pasangan kata alami hukum baku: ''set a binding legal precedent''.'
WHERE id = 'e5200001-0000-4000-8000-000000000522';
UPDATE exercises
SET explanation = 'Kalimat penekanan dengan "What..." tunggal (''What the... draft boils down to'') diikuti verba tunggal ''is''.'
WHERE id = 'e5200001-0000-4000-8000-000000000552';
UPDATE exercises
SET prompt = 'Evaluasi Unit 7 — Susun kalimat padat dengan nominalisasi ''proliferation'':'
WHERE id = 'e5200001-0000-4000-8000-000000000556';
UPDATE exercises
SET prompt = 'Dengarkan situasi komunikasi tim Jakarta dan pimpinan AS. Mengapa diamnya tim saat ditanya ''Any blockers?'' memicu masalah?'
WHERE id = 'e5200001-0000-4000-8000-000000000567';
UPDATE exercises
SET explanation = 'Kata kerja -ing pembuka diikuti ''helped + Object + kata kerja dasar V1 (find common ground)''.'
WHERE id = 'e5200001-0000-4000-8000-000000000592';
UPDATE exercises
SET explanation = 'Penekanan di awal kalimat lokatif-metaforis ''At the heart of X lies [Subject]'' menyoroti inti persoalan kuliah sejak kalimat pertama.'
WHERE id = 'e5200001-0000-4000-8000-000000000595';
UPDATE exercises
SET explanation = 'Pasangan kata alami ''in tandem with'' mengikat dua kebijakan yang saling bergantung.'
WHERE id = 'e5200001-0000-4000-8000-000000000611';
UPDATE exercises
SET explanation = 'Pastikan bagian kalimat partisip ringkas ''when deployed'' mengalir langsung ke ''in tandem with''.'
WHERE id = 'e5200001-0000-4000-8000-000000000613';
UPDATE exercises
SET explanation = 'Kata kerja -ing ''enacting'' sesudah ''not only'' wajib disejajarkan dengan kata kerja -ing ''funding'' sesudah ''but also''.'
WHERE id = 'e5200001-0000-4000-8000-000000000616';
UPDATE exercises
SET explanation = 'Penekanan di awal kalimat ''Particularly troubling to X was [the discovery that...]'' menonjolkan bobot evaluasi atas temuan faktual.'
WHERE id = 'e5200001-0000-4000-8000-000000000619';
UPDATE exercises
SET prompt = 'Pilih bentuk yang bebas dari pemangkasan kata bantu yang tak kompatibel (''has'' membutuhkan V3, ''will'' membutuhkan V1):'
WHERE id = 'e5200001-0000-4000-8000-000000000633';
UPDATE exercises
SET prompt = 'Pilih sisipan ringkas pembatas yang tepat sesudah kata benda jamak ''few'':'
WHERE id = 'e5200001-0000-4000-8000-000000000634';
UPDATE exercises
SET prompt = 'Susun kalimat penyingkatan ''to'' negatif (''not to'') yang alami berikut:', explanation = 'Urutan standar penyingkatan ''to'' negatif adalah ''opted not to'' (menghentikan kalimat tepat pada partikel ''to'').'
WHERE id = 'e5200001-0000-4000-8000-000000000636';
UPDATE exercises
SET prompt = 'Ucapkan kalimat dengan pemangkasan kata kerja berulang berikut secara tegas:', explanation = 'Baik ''can'' maupun ''should'' diikuti V1 murni ''waive'', sehingga pemangkasan kata kerja berulang ini 100% gramatikal dan tegas.'
WHERE id = 'e5200001-0000-4000-8000-000000000637';
UPDATE exercises
SET prompt = 'Pilih sisipan ringkas frekuensi yang berpasangan alami dengan adverbia ''seldom'':'
WHERE id = 'e5200001-0000-4000-8000-000000000638';
UPDATE exercises
SET prompt = 'Susun kalimat konsesi ringkas ''while + adjective'' berikut:', explanation = 'Penghilangan subjek + be (''While [it is] mathematically elegant, [it] consumes...'') sah karena subjek kedua bagian kalimat identik!'
WHERE id = 'e5200001-0000-4000-8000-000000000640';
UPDATE exercises
SET explanation = 'Inilah rahasia pembeda skor penulisan esai akademik (25 vs. 29–30): kohesi referensial menggantikan penghubung hafalan.'
WHERE id = 'e5200001-0000-4000-8000-000000000647';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Pilih sisipan konsesi ringkas yang tepat sesudah adverbia ''rarely'':', explanation = '''Rarely, if ever,'' adalah pasangan kata alami baku untuk menekankan kelangkaan kejadian.'
WHERE id = 'e5200001-0000-4000-8000-000000000650';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Susun kalimat tanpa cacat pemangkasan kata bantu berbeda tuntutan:'
WHERE id = 'e5200001-0000-4000-8000-000000000652';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Susun kalimat konsesi ringkas berikut:', explanation = 'Konstruksi ringkas ''Though [they were] initially skeptical, rural cooperatives...'' padat dan bebas dari kesalahan *dangling modifier*.'
WHERE id = 'e5200001-0000-4000-8000-000000000656';

COMMIT;
