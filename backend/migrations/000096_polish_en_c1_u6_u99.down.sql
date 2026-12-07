-- Rollback English (en-us) C1 Units 6-10 & Readiness Exam polish

BEGIN;

UPDATE exercises
SET explanation = 'pasangan kata alami hukum baku: ''set a binding legal precedent''.'
WHERE id = 'e5200001-0000-4000-8000-000000000522';
UPDATE exercises
SET explanation = 'kalimat penekanan dengan "What..." tunggal (''What the... draft boils down to'') diikuti verba tunggal ''is''.'
WHERE id = 'e5200001-0000-4000-8000-000000000552';
UPDATE exercises
SET prompt = 'Evaluasi Unit 7 — Susun kalimat padat ber-nominalisasi ''proliferation'':'
WHERE id = 'e5200001-0000-4000-8000-000000000556';
UPDATE exercises
SET prompt = 'Dengarkan situasi komunikasi tim Jakarta dan pimpinan AS. Mengapa diamnya tim saat ditanya ''Any kendala kerja?'' memicu masalah?'
WHERE id = 'e5200001-0000-4000-8000-000000000567';
UPDATE exercises
SET explanation = 'kata kerja -ing pembuka diikuti ''helped + Object + kata kerja dasar V1 (find common ground)''.'
WHERE id = 'e5200001-0000-4000-8000-000000000592';
UPDATE exercises
SET explanation = 'penekanan di awal kalimat lokatif-metaforis ''At the heart of X lies [Subject]'' menyoroti inti persoalan kuliah sejak kalimat pertama.'
WHERE id = 'e5200001-0000-4000-8000-000000000595';
UPDATE exercises
SET explanation = 'pasangan kata alami ''in tandem with'' mengikat dua kebijakan yang saling bergantung.'
WHERE id = 'e5200001-0000-4000-8000-000000000611';
UPDATE exercises
SET explanation = 'Pastikan bagian kalimat penyingkatan kalimat alami partisip ''when deployed'' mengalir langsung ke ''in tandem with''.'
WHERE id = 'e5200001-0000-4000-8000-000000000613';
UPDATE exercises
SET explanation = 'kata kerja -ing ''enacting'' sesudah ''not only'' wajib disejajarkan dengan kata kerja -ing ''funding'' sesudah ''but also''.'
WHERE id = 'e5200001-0000-4000-8000-000000000616';
UPDATE exercises
SET explanation = 'penekanan di awal kalimat ''Particularly troubling to X was [the discovery that...]'' menonjolkan bobot evaluasi atas temuan faktual.'
WHERE id = 'e5200001-0000-4000-8000-000000000619';
UPDATE exercises
SET prompt = 'Pilih bentuk yang bebas dari kesalahan *incompatible penyingkatan kata bantu alami* (''has'' membutuhkan V3, ''will'' membutuhkan V1):'
WHERE id = 'e5200001-0000-4000-8000-000000000633';
UPDATE exercises
SET prompt = 'Pilih sisipan penyingkatan kalimat alami pembatas yang tepat sesudah kata benda terhitung ''few'':'
WHERE id = 'e5200001-0000-4000-8000-000000000634';
UPDATE exercises
SET prompt = 'Susun kalimat *reduced to + kata kerja* (''not to'') yang alami berikut:', explanation = 'Urutan standar penyingkatan kalimat alami to + kata kerja negatif adalah ''opted not to'' (menghentikan kalimat tepat pada partikel ''to'').'
WHERE id = 'e5200001-0000-4000-8000-000000000636';
UPDATE exercises
SET prompt = 'Ucapkan kalimat sisipan penyingkatan kata bantu alami sejenis berikut dengan tegas:', explanation = 'Baik ''can'' maupun ''should'' diikuti V1 murni ''waive'', sehingga penyingkatan kalimat alami ini 100% gramatikal dan retoris.'
WHERE id = 'e5200001-0000-4000-8000-000000000637';
UPDATE exercises
SET prompt = 'Pilih sisipan penyingkatan kalimat alami frekuensi yang berpasangan alami dengan adverbia ''seldom'':'
WHERE id = 'e5200001-0000-4000-8000-000000000638';
UPDATE exercises
SET prompt = 'Susun kalimat penyingkatan kalimat alami bagian kalimat pertentangan tereduksi ''while + adjective'':', explanation = 'penyingkatan kalimat alami subjek + be (''While [it is] mathematically elegant, [it] consumes...'') sah karena subjek kedua bagian kalimat identik!'
WHERE id = 'e5200001-0000-4000-8000-000000000640';
UPDATE exercises
SET explanation = 'Inilah rahasia pembeda skor penulisan esai akademik25 vs. 29–30: kohesi referensial menggantikan penghubung hafalan.'
WHERE id = 'e5200001-0000-4000-8000-000000000647';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Pilih sisipan penyingkatan kalimat alami konsesi yang tepat sesudah adverbia ''rarely'':', explanation = '''Rarely, if ever,'' adalah pasangan kata alami penyingkatan kalimat alami baku untuk menekankan kelangkaan kejadian.'
WHERE id = 'e5200001-0000-4000-8000-000000000650';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Susun kalimat tanpa cacat penyingkatan kata bantu alami berbeda tuntutan:'
WHERE id = 'e5200001-0000-4000-8000-000000000652';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Susun kalimat penyingkatan kalimat alami konsesi tereduksi berikut:', explanation = 'penyingkatan kalimat alami ''Though [they were] initially skeptical, rural cooperatives...'' ringkas dan bebas dari *subjek pembuka yang tidak cocok dengan kalimat utama*.'
WHERE id = 'e5200001-0000-4000-8000-000000000656';

COMMIT;
