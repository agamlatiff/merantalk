-- Polish English (en-us) C2 Units 6-10 & Readiness Exam (Unit 99)
-- Fixes awkward machine-replaced Indonesian terminology (kata penghubung->kata depan,
-- pola saran formal, to+kata kerja, urutan balik), doubled words, typos, and lowercase starts.

BEGIN;

UPDATE exercises
SET prompt = 'Pilih ungkapan baku klasik (*formulaic*) untuk beralih tegas dari alasan masa lalu ke kewajiban saat ini:'
WHERE id = 'e5200001-0000-4000-8000-000000000833';
UPDATE exercises
SET prompt = 'Pilih bentuk baku murni tanpa ''-s'' untuk merangkum hal rahasia secara singkat:'
WHERE id = 'e5200001-0000-4000-8000-000000000834';
UPDATE exercises
SET explanation = '''Come what may,'' (= whatever happens) diawali verba bentuk dasar murni ''Come''.'
WHERE id = 'e5200001-0000-4000-8000-000000000836';
UPDATE exercises
SET prompt = 'Pilih sisipan alternatif baku untuk merinci kata benda tunggal ''Every algorithmic model'':', explanation = 'Rujukan tunggal (''Every algorithmic model'') berpasangan dengan ungkapan alternatif baku ''be it... or...''.'
WHERE id = 'e5200001-0000-4000-8000-000000000841';
UPDATE exercises
SET prompt = 'Susun kalimat alternatif baku jamak dengan ''be they'':'
WHERE id = 'e5200001-0000-4000-8000-000000000844';
UPDATE exercises
SET explanation = 'Bagian kalimat ''Heaven forbid that + Subject'' mengambil bentuk pasif baku tanpa infleksi ''be compromised''.'
WHERE id = 'e5200001-0000-4000-8000-000000000846';
UPDATE exercises
SET explanation = 'Kata kerja -ing tunggal ''losing all seed phrases'' diikuti verba tunggal ''forfeits''.'
WHERE id = 'e5200001-0000-4000-8000-000000000852';
UPDATE exercises
SET prompt = 'Evaluasi Unit 6 — Pilih sisipan alternatif baku untuk kata benda jamak ''Regional lenders'':', explanation = 'Karena rujukannya jamak (''Regional lenders''), bentuk alternatif baku yang selaras adalah ''be they... or...''.'
WHERE id = 'e5200001-0000-4000-8000-000000000857';
UPDATE exercises
SET prompt = 'Evaluasi Unit 6 — Pilih bentuk ungkapan baku klasik yang tepat untuk beralih dari kendala masa lalu:'
WHERE id = 'e5200001-0000-4000-8000-000000000858';
UPDATE exercises
SET explanation = 'Frasa perangkum di akhir kalimat ''—a fateful decision that precipitated...'' mengikat fakta sejarah dengan penilaian dampaknya.'
WHERE id = 'e5200001-0000-4000-8000-000000000867';
UPDATE exercises
SET prompt = 'Lengkapi struktur aposisi + kata depan relatif untuk menggambarkan batas kritis suhu terumbu karang:', explanation = 'Kata depan ''above'' membutuhkan objek kata ganti relatif ''which'' (bukan *''above that''* atau kalimat lepas *''above it''*).'
WHERE id = 'e5200001-0000-4000-8000-000000000874';
UPDATE exercises
SET prompt = 'Susun kalimat dengan frasa perangkum di akhir kalimat + bagian kalimat kata depan ''without which'':'
WHERE id = 'e5200001-0000-4000-8000-000000000880';
UPDATE exercises
SET prompt = 'Evaluasi Unit 7 — Pilih kombinasi rangkuman + kata depan relatif untuk batas kedalaman penyelaman:', explanation = 'Pasangan kata alami ''at [a pressure regime]'' berubah menjadi kalimat penjelas berpola kata depan + ''which'' (''at which + S + V'').'
WHERE id = 'e5200001-0000-4000-8000-000000000894';
UPDATE exercises
SET explanation = 'Karena diikuti kalimat lengkap (''senior reviewers enforce...''), dibutuhkan kata sambung pembatas ''insofar as'', bukan kata depan.'
WHERE id = 'e5200001-0000-4000-8000-000000000897';
UPDATE exercises
SET prompt = 'Pilih kata depan konsesi C2 unik yang sah diletakkan SETELAH frasa kata bendanya (*postpositional*):'
WHERE id = 'e5200001-0000-4000-8000-000000000898';
UPDATE exercises
SET prompt = 'Pilih penulisan kata depan konsesi di awal klausul hukum (tanpa ''of''!):'
WHERE id = 'e5200001-0000-4000-8000-000000000902';
UPDATE exercises
SET explanation = '''[Noun Phrase] notwithstanding,'' menempatkan kata depan sesudah objeknya untuk penekanan gaya C2.'
WHERE id = 'e5200001-0000-4000-8000-000000000904';
UPDATE exercises
SET prompt = 'Pilih kata depan khas hukum dan kebijakan Amerika yang bermakna ''Tanpa adanya...'':', explanation = '''Absent + Noun Phrase,'' berfungsi sebagai kata depan formal setara ''In the absence of / Without''.'
WHERE id = 'e5200001-0000-4000-8000-000000000905';
UPDATE exercises
SET explanation = '''Save for + Noun Phrase'' adalah kata depan pengecualian formal yang berarti ''except for''.'
WHERE id = 'e5200001-0000-4000-8000-000000000906';
UPDATE exercises
SET prompt = 'Ucapkan kalimat kebijakan Amerika berawalan kata depan ''Absent'' berikut dengan tegas:'
WHERE id = 'e5200001-0000-4000-8000-000000000909';
UPDATE exercises
SET prompt = 'Susun kalimat analisis fiskal dengan kata depan ''Absent'' di awal:'
WHERE id = 'e5200001-0000-4000-8000-000000000912';
UPDATE exercises
SET explanation = 'Perpaduan ''[NP] notwithstanding, on balance, [kalimat utama]'' menutup esai akademik dengan sangat matang.'
WHERE id = 'e5200001-0000-4000-8000-000000000916';
UPDATE exercises
SET explanation = 'Menggabungkan tiga permata Unit 8 sekaligus: ''de jure'', kata depan ''absent'', dan ''de facto''!'
WHERE id = 'e5200001-0000-4000-8000-000000000917';
UPDATE exercises
SET prompt = 'Evaluasi Unit 8 — Pilih kata depan konsesi yang sah ditempatkan tepat sesudah frasa kata bendanya:'
WHERE id = 'e5200001-0000-4000-8000-000000000921';
UPDATE exercises
SET prompt = 'Evaluasi Unit 8 — Pilih kata depan formal khas AS yang bermakna ''Tanpa adanya'':'
WHERE id = 'e5200001-0000-4000-8000-000000000922';
UPDATE exercises
SET explanation = '''Vis-à-vis'' langsung diikuti objek kata benda tanpa tambahan kata depan ''of''.'
WHERE id = 'e5200001-0000-4000-8000-000000000924';
UPDATE exercises
SET prompt = 'Evaluasi Unit 8 — Pilih kata depan pengecualian formal (''kecuali untuk'') pada kalimat sejarah berikut:'
WHERE id = 'e5200001-0000-4000-8000-000000000926';
UPDATE exercises
SET explanation = 'Pasangan kata alami ''insert a narrow statutory carve-out for [entity]''.'
WHERE id = 'e5200001-0000-4000-8000-000000000928';
UPDATE exercises
SET prompt = 'Perhatikan bahwa ''to'' pada ''boil down to'' adalah kata depan! Pilih bentuk kata kerja sesudahnya:'
WHERE id = 'e5200001-0000-4000-8000-000000000929';
UPDATE exercises
SET content = '{"options":["lived up to","fallen back to","come down on","done away with"],"translation":"Sangat sedikit perusahaan rintisan fusi nuklir yang terbukti mampu memenuhi jadwal komersialisasi akhir dekade mereka yang berani.","sentence_template":"Few fusion startups have [blank] their bold decade-end commercialization timelines."}'::jsonb
WHERE id = 'e5200001-0000-4000-8000-000000000934';
UPDATE exercises
SET prompt = 'Pilih kelanjutan kata kerja -ing yang tepat sesudah kata depan ''to'' pada ''face up to'':', explanation = '''Face up to'' berakhir dengan kata depan ''to'', sehingga wajib diikuti kata kerja -ing ''losing''.'
WHERE id = 'e5200001-0000-4000-8000-000000000937';
UPDATE exercises
SET explanation = 'Menggabungkan pengandaian formal Unit 1 (''Should cloud inference time out,'') dengan idiom Unit 9 (''fall back on'').'
WHERE id = 'e5200001-0000-4000-8000-000000000940';
UPDATE exercises
SET explanation = 'Kata ''to'' pada ''get around to'' adalah kata depan, sehingga wajib diikuti kata kerja -ing ''pruning''.'
WHERE id = 'e5200001-0000-4000-8000-000000000945';
UPDATE exercises
SET prompt = 'Evaluasi Unit 9 — Pilih bentuk kata kerja -ing sesudah kata depan ''to'' pada ''come down to'':'
WHERE id = 'e5200001-0000-4000-8000-000000000953';
UPDATE exercises
SET explanation = 'Perhatikan perpaduan ''lived up to'', inversi negatif ''nor did developers ever'', dan ''get around to building''!'
WHERE id = 'e5200001-0000-4000-8000-000000000959';
UPDATE exercises
SET prompt = 'Pilih pasangan antitesis proporsional dengan pengulangan kata depan ''about'' yang sejajar:'
WHERE id = 'e5200001-0000-4000-8000-000000000961';
UPDATE exercises
SET prompt = 'Susun kalimat antitesis penekanan berpola "What..." berikut:'
WHERE id = 'e5200001-0000-4000-8000-000000000964';
UPDATE exercises
SET explanation = 'Bentuk "have/has + V3" ''has stood the test of time'' merayakan ketangguhan desain jangka panjang.'
WHERE id = 'e5200001-0000-4000-8000-000000000966';
UPDATE exercises
SET prompt = 'Susun kalimat antitesis proporsional ''less... than'' dengan kata depan ''in'':'
WHERE id = 'e5200001-0000-4000-8000-000000000968';
UPDATE exercises
SET prompt = 'Pilih pasangan paralel ''to + V1'' untuk kalimat pembuka berbasis anafora (''To delay X is...''):', explanation = 'Subjek ''To defer X today'' menuntut pelengkap ''to + V1'' sejajar (''is to guarantee Y tomorrow'')!'
WHERE id = 'e5200001-0000-4000-8000-000000000974';
UPDATE exercises
SET content = '{"options":[{"id":"opt_1","text":"Kemahiran C2 sejati bukan menjejalkan pembalikan urutan kata kuno di setiap kalimat, melainkan memakai struktur presisi tepat saat struktur itu mempertajam logika, memperjelas lingkup, dan mengangkat irama"},{"id":"opt_2","text":"Pembelajar disarankan hanya menggunakan kalimat pendek lima kata tanpa kata sambung"},{"id":"opt_3","text":"Struktur pembalikan urutan kata wajib muncul di setiap kalimat pertama hingga kalimat terakhir esai"},{"id":"opt_4","text":"Semakin panjang dan rumit setiap kalimat, semakin tinggi skor otomatis yang diperoleh"}],"audio_text":"True C2 mastery isn''t stuffing every sentence with archaic inversions—it''s deploying precision structures only where they sharpen logic, clarify scope, and elevate cadence!"}'::jsonb
WHERE id = 'e5200001-0000-4000-8000-000000000983';
UPDATE exercises
SET explanation = 'Memadukan ''comes down to'' + rangkaian tiga unsur kata kerja -ing berirama menanjak (''speaking clearly, reasoning rigorously, and bridging cultures with humility'')!'
WHERE id = 'e5200001-0000-4000-8000-000000000984';
UPDATE exercises
SET explanation = 'Kata depan ''on'' sesudah ''less'' diulang secara simetris sesudah ''than'' (''less on X than on Y'').'
WHERE id = 'e5200001-0000-4000-8000-000000000985';
UPDATE exercises
SET explanation = 'Kombinasi antitesis ''to + V1'' + irama tiga serangkai sifat menanjak menciptakan penutup pidato kelas dunia.'
WHERE id = 'e5200001-0000-4000-8000-000000000987';
UPDATE exercises
SET prompt = 'Evaluasi Unit 10 — Susun kalimat kesetaraan ''to + V1'' berbasis anafora (''To neglect X is to invite Y''):'
WHERE id = 'e5200001-0000-4000-8000-000000000988';
UPDATE exercises
SET explanation = 'Menyimak rangkaian ungkapan C2: ''be that as it may'' + kata depan ''absent'' + penutup prinsipil ''so be it''.'
WHERE id = 'e5200001-0000-4000-8000-000000000999';
UPDATE exercises
SET explanation = 'Pola ''[Frasa benda] notwithstanding,'' di awal dipadukan kata depan ''absent [Frasa benda]'' tanpa ''of''.'
WHERE id = 'e5200001-0000-4000-8000-000000001003';

COMMIT;
