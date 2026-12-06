-- Migration 000079: Deep alignment & bug fixes for German C1 Stage 1 (Units 1-5)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for C1 Units 1-5
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 20 lessons (0042..0061)
--   3. Contextual listening prompts eliminating U1 L3 duplicate_exercise_in_lesson
--   4. Clean fill_blank prompts, pure-German sentence_template (fixing U1 L4 #2 misleading 3.Sg hint & #7 zerreissen->zerreißen), and full Indonesian translations
BEGIN;

-- 1. Goal-based Unit headers (C1 Units 1-5)
UPDATE units
SET title = 'Etika Publik, Kebijakan & Kutipan Netral',
    description = 'Kosakata tingkat lanjut untuk mendiskusikan etika AI, demokrasi, dan dilema kebijakan publik. Pelajari cara melaporkan pernyataan narasumber dan hasil riset secara netral tanpa memihak.'
WHERE id = 'd5000001-0000-4000-8000-000000000012';

UPDATE units
SET title = 'Psikologi, Kognisi & Frasa Sifat Padat',
    description = 'Kosakata ekspresif menggambarkan motivasi, bias kognitif, resiliensi, dan perilaku manusia. Pelajari cara memadatkan keterangan kompleks langsung di depan kata benda.'
WHERE id = 'd5000001-0000-4000-8000-000000000013';

UPDATE units
SET title = 'Strategi Korporat & Kewajiban Ringkas',
    description = 'Kosakata manajerial senior untuk analisis pasar, efisiensi operasional, dan tata kelola perusahaan. Pelajari cara menyatakan keharusan atau kemungkinan pasif dalam satu frasa nomina ringkas.'
WHERE id = 'd5000001-0000-4000-8000-000000000014';

UPDATE units
SET title = 'Beasiswa DAAD, Riset & Preposisi Ilmiah',
    description = 'Kosakata berwibawa untuk esai motivasi DAAD, proposal tesis, dan kolokium akademik. Pelajari preposisi tulis ilmiah yang menandai dasar bukti, metode, dan sumber rujukan.'
WHERE id = 'd5000001-0000-4000-8000-000000000015';

UPDATE units
SET title = 'Verba Analitis & Argumen Bertingkat C1',
    description = 'Kata kerja presisi tinggi yang dipakai akademisi, jurnalis, dan konsultan berbahasa Jerman. Pelajari cara merangkai argumen melalui hubungan cara, batasan, konsesi halus, dan alasan kuat.'
WHERE id = 'd5000001-0000-4000-8000-000000000016';

-- 2. Goal-based Lesson titles & matching short_title (C1 Units 1-5, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Wacana Etika Publik, AI & Demokrasi', short_title = 'Wacana Etika Publik, AI & Demokrasi' WHERE id = 'd5100001-0000-4000-8000-000000000042';
UPDATE lessons SET title = 'Laporkan Berita & Riset Secara Netral', short_title = 'Laporkan Berita & Riset Secara Netral' WHERE id = 'd5100001-0000-4000-8000-000000000043';
UPDATE lessons SET title = 'Bahas Kebijakan Publik & Laporan Netral', short_title = 'Bahas Kebijakan Publik & Laporan Netral' WHERE id = 'd5100001-0000-4000-8000-000000000044';
UPDATE lessons SET title = 'Siap Analisis Etika & Laporan Netral', short_title = 'Siap Analisis Etika & Laporan Netral' WHERE id = 'd5100001-0000-4000-8000-000000000045';
UPDATE lessons SET title = 'Istilah Psikologi, Bias & Resiliensi', short_title = 'Istilah Psikologi, Bias & Resiliensi' WHERE id = 'd5100001-0000-4000-8000-000000000046';
UPDATE lessons SET title = 'Padatkan Keterangan Panjang Sebelum Benda', short_title = 'Padatkan Keterangan Panjang Sebelum Benda' WHERE id = 'd5100001-0000-4000-8000-000000000047';
UPDATE lessons SET title = 'Diskusi Psikologi & Frasa Ringkas C1', short_title = 'Diskusi Psikologi & Frasa Ringkas C1' WHERE id = 'd5100001-0000-4000-8000-000000000048';
UPDATE lessons SET title = 'Siap Bahas Psikologi & Frasa Padat', short_title = 'Siap Bahas Psikologi & Frasa Padat' WHERE id = 'd5100001-0000-4000-8000-000000000049';
UPDATE lessons SET title = 'Strategi Korporat, Rantai Nilai & Pasar', short_title = 'Strategi Korporat, Rantai Nilai & Pasar' WHERE id = 'd5100001-0000-4000-8000-000000000050';
UPDATE lessons SET title = 'Nyatakan Wajib & Bisa di Depan Benda', short_title = 'Nyatakan Wajib & Bisa di Depan Benda' WHERE id = 'd5100001-0000-4000-8000-000000000051';
UPDATE lessons SET title = 'Pimpin Rapat Strategi & Restrukturisasi', short_title = 'Pimpin Rapat Strategi & Restrukturisasi' WHERE id = 'd5100001-0000-4000-8000-000000000052';
UPDATE lessons SET title = 'Siap Kelola Strategi Bisnis C1', short_title = 'Siap Kelola Strategi Bisnis C1' WHERE id = 'd5100001-0000-4000-8000-000000000053';
UPDATE lessons SET title = 'Beasiswa DAAD, Riset & Proposal Tesis', short_title = 'Beasiswa DAAD, Riset & Proposal Tesis' WHERE id = 'd5100001-0000-4000-8000-000000000054';
UPDATE lessons SET title = 'Rujuk Data & Fakta ala Karya Ilmiah', short_title = 'Rujuk Data & Fakta ala Karya Ilmiah' WHERE id = 'd5100001-0000-4000-8000-000000000055';
UPDATE lessons SET title = 'Tulis Esai DAAD & Kolokium Tesis', short_title = 'Tulis Esai DAAD & Kolokium Tesis' WHERE id = 'd5100001-0000-4000-8000-000000000056';
UPDATE lessons SET title = 'Siap Susun Proposal Riset & DAAD', short_title = 'Siap Susun Proposal Riset & DAAD' WHERE id = 'd5100001-0000-4000-8000-000000000057';
UPDATE lessons SET title = 'Verba Analitis Esai & Jurnal Ilmiah', short_title = 'Verba Analitis Esai & Jurnal Ilmiah' WHERE id = 'd5100001-0000-4000-8000-000000000058';
UPDATE lessons SET title = 'Rangkai Argumen Cara, Konsesi & Syarat', short_title = 'Rangkai Argumen Cara, Konsesi & Syarat' WHERE id = 'd5100001-0000-4000-8000-000000000059';
UPDATE lessons SET title = 'Kupas Argumen Kritis ala Seminar C1', short_title = 'Kupas Argumen Kritis ala Seminar C1' WHERE id = 'd5100001-0000-4000-8000-000000000060';
UPDATE lessons SET title = 'Siap Susun Diskursus Analitis C1', short_title = 'Siap Susun Diskursus Analitis C1' WHERE id = 'd5100001-0000-4000-8000-000000000061';

-- 3. Unique contextual listening prompts (C1 U1-U5, resolving U1 L3 duplicate_exercise_in_lesson)
UPDATE exercises SET prompt = 'Dengarkan pernyataan mengenai keseimbangan peran negara dan tanggung jawab warga berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000341';
UPDATE exercises SET prompt = 'Dengarkan kutipan laporan studi mengenai media sosial dan polarisasi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000349';
UPDATE exercises SET prompt = 'Dengarkan argumen para pengkritik mengenai usulan regulasi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000353';
UPDATE exercises SET prompt = 'Dengarkan peringatan seorang filsuf dalam esai tamu mengenai etika dan kepentingan pasar berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000358';
UPDATE exercises SET prompt = 'Dengarkan ringkasan laporan resmi mengenai dampak polarisasi terhadap kepercayaan publik berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000364';
UPDATE exercises SET prompt = 'Dengarkan penjelasan psikologis mengenai makna ketahanan mental menghadapi stres berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000373';
UPDATE exercises SET prompt = 'Dengarkan uraian tentang peran pengalaman terlatih dalam mengenali pola berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000381';
UPDATE exercises SET prompt = 'Dengarkan catatan kritis bahwa para ahli sekalipun tidak kebal dari bias kognitif berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000385';
UPDATE exercises SET prompt = 'Dengarkan saran pengambilan keputusan yang lebih objektif melalui sudut pandang lain berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000390';
UPDATE exercises SET prompt = 'Dengarkan paparan mengenai pelatihan berbasis bukti ilmiah untuk meningkatkan ketahanan stres berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000396';
UPDATE exercises SET prompt = 'Dengarkan strategi penetapan harga perusahaan untuk meningkatkan penetrasi pasar domestik berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000405';
UPDATE exercises SET prompt = 'Dengarkan berita korporasi mengenai restrukturisasi yang menunggu persetujuan dewan pengawas berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000413';
UPDATE exercises SET prompt = 'Dengarkan penilaian jajaran direksi terhadap risiko kenaikan biaya energi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000417';
UPDATE exercises SET prompt = 'Dengarkan kesimpulan diskusi mengenai digitalisasi menyeluruh pada rantai nilai bisnis berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000422';
UPDATE exercises SET prompt = 'Dengarkan pernyataan direksi mengenai evaluasi kelayakan ekonomi proyek tiap kuartal berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000428';
UPDATE exercises SET prompt = 'Dengarkan keterangan seorang mahasiswa tentang metode wawancara dalam tesisnya berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000437';
UPDATE exercises SET prompt = 'Dengarkan penjelasan riset tentang pemanfaatan teknik pencitraan modern dalam analisis sel berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000445';
UPDATE exercises SET prompt = 'Dengarkan contoh isi esai motivasi tentang keterkaitan studi master dengan riset sebelumnya berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000449';
UPDATE exercises SET prompt = 'Dengarkan laporan penelitian tentang pertanyaan efektivitas yang masih terbuka akibat kurangnya data jangka panjang berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000454';
UPDATE exercises SET prompt = 'Dengarkan rekomendasi layanan konsultasi studi mengenai beasiswa DAAD berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000460';
UPDATE exercises SET prompt = 'Dengarkan ulasan mengenai bab ketiga buku yang membedah akar struktural krisis berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000469';
UPDATE exercises SET prompt = 'Dengarkan kiat memperkuat kredibilitas argumen dengan membahas sanggahan secara objektif berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000477';
UPDATE exercises SET prompt = 'Dengarkan evaluasi berimbang terhadap artikel diskusi yang belum menyertakan solusi konkret berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000481';
UPDATE exercises SET prompt = 'Dengarkan analisis data empiris yang memperkuat proyeksi para ekonom berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000486';
UPDATE exercises SET prompt = 'Dengarkan kritik metodologis terhadap teori yang terdengar logis namun belum didukung bukti empiris berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000492';

-- 4. Fill-blank clean prompts, pure-German sentence_template, orthography fix & full Indonesian translations
UPDATE exercises
SET prompt = 'Pilih frasa maskulin Akkusativ sesudah ''den'' yang berarti ''kohesi / persatuan sosial'':',
    content = '{"options": ["Polarisierung", "Gemeinwohl", "gesellschaftlichen Zusammenhalt", "Eigenverantwortung"], "translation": "Ketimpangan sosial dalam jangka panjang membahayakan kohesi sosial di dalam masyarakat demokratis.", "sentence_template": "Soziale Ungleichheit gefährdet langfristig den [blank] in einer demokratischen Gesellschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000337';
UPDATE exercises
SET prompt = 'Pilih frasa feminin yang tepat untuk ''kelayakan secara etis'' dalam debat penerapan AI:',
    content = '{"options": ["Polarisierung", "Eigenverantwortung", "ethische Vertretbarkeit", "Gemeinwohl"], "translation": "Dalam penerapan AI di bidang kedokteran, kelayakan etis dari diagnosis otomatis menjadi fokus utama.", "sentence_template": "Beim Einsatz von KI in der Medizin steht die [blank] automatisierter Diagnosen im Mittelpunkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000338';
UPDATE exercises
SET prompt = 'Pilih kata benda netral sesudah ''am'' (an dem) yang bermakna ''kesejahteraan bersama'':',
    content = '{"options": ["Polarisierung", "Eigenverantwortung", "Zusammenhalt", "Gemeinwohl"], "translation": "Keputusan politik semestinya selalu berorientasi pada kesejahteraan bersama dan bukan pada kepentingan golongan.", "sentence_template": "Politische Entscheidungen sollten stets am [blank] und nicht an Partikularinteressen ausgerichtet sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000339';
UPDATE exercises
SET prompt = 'Pilih istilah sosiopolitik Jerman untuk ''polarisasi / keterbelahan opini masyarakat'':',
    content = '{"options": ["Polarisierung", "Vertretbarkeit", "Eigenverantwortung", "Gemeinwohl"], "translation": "Algoritma di media sosial dapat memperparah polarisasi sosial di masyarakat secara signifikan.", "sentence_template": "Algorithmen in sozialen Medien können die gesellschaftliche [blank] erheblich verstärken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000340';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''tanggung jawab mandiri'' di luar aturan wajib:',
    content = '{"options": ["Vertretbarkeit", "Gemeinwohl", "Polarisierung", "Eigenverantwortung"], "translation": "Di samping aturan hukum, banyak ekonom menuntut lebih banyak tanggung jawab mandiri perusahaan dalam perlindungan iklim.", "sentence_template": "Neben gesetzlichen Vorgaben fordern viele Ökonomen mehr [blank] der Unternehmen im Klimaschutz."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000344';
UPDATE exercises
SET prompt = 'Pilih bentuk pelaporan tidak langsung netral dari kata kerja ''sein'' (orang ketiga tunggal):',
    content = '{"options": ["ist", "war", "sei", "wäre"], "translation": "Menteri menyatakan bahwa reformasi tersebut sangat diperlukan demi kesejahteraan bersama.", "sentence_template": "Die Ministerin erklärte, die Reform [blank] für das Gemeinwohl unerlässlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000345';
UPDATE exercises
SET prompt = 'Pilih bentuk pelaporan netral orang ketiga tunggal untuk kata kerja beraturan ''erfüllen'':',
    content = '{"options": ["erfüllt", "erfüllen", "erfülle", "erfüllte"], "translation": "Penilai menekankan bahwa rancangan tersebut memenuhi seluruh standar etis.", "sentence_template": "Der Gutachter betonte, der Entwurf [blank] alle ethischen Standards."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000346';
UPDATE exercises
SET prompt = 'Karena bentuk dasar ''haben'' untuk jamak ''sie'' sama dengan kalimat langsung, pilih bentuk penggantinya:',
    content = '{"options": ["haben", "hätten", "hatten", "habe"], "translation": "Para peneliti melaporkan bahwa mereka tidak menemukan bukti-bukti yang pasti.", "sentence_template": "Die Forscher berichteten, sie [blank] keine eindeutigen Belege gefunden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000347';
UPDATE exercises
SET prompt = 'Pilih bentuk pelaporan netral orang ketiga tunggal dari modal kerja ''wollen'' (''ingin mengusut''):',
    content = '{"options": ["wollen", "wolle", "will", "wollte"], "translation": "Juru bicara menyampaikan bahwa otoritas terkait ingin mengusut insiden tersebut secara menyeluruh.", "sentence_template": "Der Sprecher teilte mit, die Behörde [blank] den Vorfall umfassend aufklären."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000348';
UPDATE exercises
SET prompt = 'Pilih bentuk pelaporan tidak langsung tunggal untuk ''werden'' pada kalimat berita rencana mendatang:',
    content = '{"options": ["werde", "würde", "wurde", "wird"], "translation": "Komisi tersebut mengumumkan bahwa pihaknya akan menyerahkan laporan itu pada musim gugur.", "sentence_template": "Die Kommission kündigte an, sie [blank] den Bericht im Herbst vorlegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000352';
UPDATE exercises
SET prompt = 'Pilih kata kerja pelaporan netral yang tepat untuk mengutip argumen penulis dalam esai C1:',
    content = '{"options": ["seien", "sei", "ist", "wäre"], "translation": "\"Penulis memaparkan bahwa pendidikan merupakan perlindungan paling efektif terhadap polarisasi.\"", "sentence_template": "''Die Autorin führt aus, Bildung [blank] der wirksamste Schutz gegen Polarisierung.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000354';
UPDATE exercises
SET prompt = 'Pilih bentuk pengganti untuk subjek jamak ''strengere Regeln'' dalam laporan argumen tidak langsung:',
    content = '{"options": ["würden", "werde", "werden", "wurden"], "translation": "\"Para pendukung berargumen bahwa aturan yang lebih ketat akan memperkuat kepercayaan warga.\"", "sentence_template": "''Befürworter argumentieren, strengere Regeln [blank] das Vertrauen der Bürger stärken.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000355';
UPDATE exercises
SET prompt = 'Pilih bentuk pelaporan tidak langsung untuk subjek tunggal tak tentu ''man'':',
    content = '{"options": ["haben", "habe", "hat", "hätte"], "translation": "\"Asosiasi tersebut menyatakan bahwa pihaknya telah memenuhi seluruh ketentuan perlindungan data.\"", "sentence_template": "''Der Verband behauptet, man [blank] sämtliche Datenschutzauflagen erfüllt.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000359';
UPDATE exercises
SET prompt = 'Pilih bentuk kata kerja bantu pasif dalam laporan berita tidak langsung (''werde + Partizip II''):',
    content = '{"options": ["werde", "würde", "wird", "sei"], "translation": "Surat kabar melaporkan bahwa rancangan undang-undang itu akan dibahas di Bundestag bulan depan.", "sentence_template": "Die Zeitung meldet, der Gesetzentwurf [blank] im kommenden Monat im Bundestag beraten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000361';
UPDATE exercises
SET prompt = 'Pilih bentuk pengganti yang tepat bagi kata kerja modal ''können'' untuk subjek jamak ''transparente Verfahren'':',
    content = '{"options": ["können", "konnten", "könne", "könnten"], "translation": "Pakar itu menjelaskan bahwa hanya prosedur yang transparanlah yang dapat memulihkan kepercayaan yang hilang.", "sentence_template": "Die Expertin erläuterte, nur transparente Verfahren [blank] verlorenes Vertrauen zurückgewinnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000362';
UPDATE exercises
SET prompt = 'Pilih frasa feminin yang tepat untuk ''kelayakan secara etis'' dalam debat sains:',
    content = '{"options": ["Gemeinwohl", "ethische Vertretbarkeit", "Eigenverantwortung", "Polarisierung"], "translation": "Kelayakan etis dari intervensi genetika diperdebatkan secara intensif di seluruh dunia antara kalangan ilmuwan dan politikus.", "sentence_template": "Die [blank] genetischer Eingriffe wird weltweit intensiv zwischen Wissenschaft und Politik diskutiert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000363';
UPDATE exercises
SET prompt = 'Pilih bentuk pelaporan tidak langsung tunggal untuk modal ''können'' pada subjek tunggal ''eine anhaltende Krise'':',
    content = '{"options": ["kann", "könne", "konnte", "könnte"], "translation": "Sosiolog itu memperingatkan bahwa krisis yang berkepanjangan dapat mengoyak kohesi sosial.", "sentence_template": "Der Soziologe warnte, eine anhaltende Krise [blank] den gesellschaftlichen Zusammenhalt zerreißen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000367';
UPDATE exercises
SET prompt = 'Pilih kata benda netral yang bermakna ''kepentingan umum / kesejahteraan bersama'':',
    content = '{"options": ["Zusammenhalt", "Gemeinwohl", "Polarisierung", "Vertretbarkeit"], "translation": "Perdebatan berpusat pada pertanyaan bagaimana kebebasan individu dan kepentingan umum dapat diselaraskan.", "sentence_template": "Die Debatte kreist um die Frage, wie individuelle Freiheit und [blank] in Einklang gebracht werden können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000368';
UPDATE exercises
SET prompt = 'Pilih istilah psikologi Jerman yang berarti ''bias kognitif'':',
    content = '{"options": ["Belastbarkeit", "Selbstreflexion", "kognitive Verzerrung", "Resilienz"], "translation": "Sebuah bias kognitif sering membuat kita lebih memilih informasi yang membenarkan pendapat kita sendiri.", "sentence_template": "Eine [blank] führt oft dazu, dass wir Informationen bevorzugen, die unsere eigene Meinung bestätigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000369';
UPDATE exercises
SET prompt = 'Pilih istilah psikologi untuk ''ketangguhan mental dalam menghadapi krisis'':',
    content = '{"options": ["Verzerrung", "Selbstreflexion", "Wahrnehmung", "Resilienz"], "translation": "Dalam psikologi, resiliensi dipahami sebagai kemampuan mengatasi krisis tanpa gangguan jangka panjang.", "sentence_template": "Unter [blank] versteht die Psychologie die Fähigkeit, Krisen ohne langfristige Beeinträchtigung zu bewältigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000370';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk kemampuan ''refleksi diri'' terhadap pola pikir sendiri:',
    content = '{"options": ["Resilienz", "Selbstreflexion", "Belastbarkeit", "Wahrnehmung"], "translation": "Refleksi diri yang kritis memungkinkan para pemimpin mempertanyakan pola pikir sendiri tepat waktu.", "sentence_template": "Kritische [blank] ermöglicht es Führungskräften, eigene Denkmuster rechtzeitig zu hinterfragen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000371';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin yang tepat untuk ''persepsi atau cara pandang'' seseorang:',
    content = '{"options": ["Belastbarkeit", "Resilienz", "Verzerrung", "Wahrnehmung"], "translation": "Persepsi kita terhadap suatu situasi sangat dipengaruhi oleh pengalaman serta emosi sebelumnya.", "sentence_template": "Unsere [blank] einer Situation wird stark von früheren Erfahrungen und Emotionen geprägt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000372';
UPDATE exercises
SET prompt = 'Pilih istilah yang melengkapi frasa ''emotionale ...'' (''ketahanan terhadap tekanan kerja''):',
    content = '{"options": ["Selbstreflexion", "Belastbarkeit", "Wahrnehmung", "Verzerrung"], "translation": "Dalam profesi yang menuntut banyak hal, ketahanan emosional sama pentingnya dengan keahlian teknis.", "sentence_template": "In anspruchsvollen Berufen zählt neben Fachwissen vor allem emotionale [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000376';
UPDATE exercises
SET prompt = 'Padatkan klausa relatif pasif ''die gestern in einer Fachzeitschrift veröffentlicht wurde'' menjadi atribut sebelum ''Studie'':',
    content = '{"options": ["veröffentlichende", "veröffentlichten", "veröffentlichte", "veröffentlicht"], "translation": "Studi yang diterbitkan kemarin di sebuah jurnal ilmiah itu memberikan temuan-temuan baru.", "sentence_template": "Die gestern in einer Fachzeitschrift [blank] Studie liefert neue Erkenntnisse."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000377';
UPDATE exercises
SET prompt = 'Padatkan klausa relatif aktif jamak ''die dauerhaft unter hohem Stress leiden'' menjadi kata sifat partisip sebelum ''Menschen'':',
    content = '{"options": ["gelittene", "leidenden", "leidend", "leidende"], "translation": "Orang-orang yang terus-menerus menderita stres tinggi lebih sering mengalami gejala kelelahan berat.", "sentence_template": "Dauerhaft unter hohem Stress [blank] Menschen entwickeln häufiger Erschöpfungssymptome."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000378';
UPDATE exercises
SET prompt = 'Padatkan ''das nur schwer zu durchbrechen ist'' ke bentuk atribut netral setelah ''Ein'':',
    content = '{"options": ["zu durchbrechendes", "zu durchbrochene", "durchbrechendes", "durchbrochenes"], "translation": "Sebuah pola pikir yang sulit ditembus turut membentuk banyak keputusan sehari-hari.", "sentence_template": "Ein nur schwer [blank] Denkmuster prägt viele Alltagsentscheidungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000379';
UPDATE exercises
SET prompt = 'Pilih deklinasi partisip selesai jamak yang tepat setelah ''die ... empirisch'':',
    content = '{"options": ["belegenden", "belegten", "belegter", "belegte"], "translation": "Kami mendiskusikan hasil-hasil penelitian yang terbukti secara empiris oleh para psikolog tersebut.", "sentence_template": "Wir diskutierten über die von den Psychologen empirisch [blank] Ergebnisse."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000380';
UPDATE exercises
SET prompt = 'Uraikan kembali atribut pasif ''der im Experiment beobachtete Effekt'' menjadi anak kalimat relatif yang padan:',
    content = '{"options": ["der im Experiment beobachtet wurde", "den im Experiment beobachtet wurde", "der das Experiment beobachtete", "der im Experiment beobachtet"], "translation": "Efek yang diamati di dalam eksperimen tersebut muncul dengan sangat jelas dan mengejutkan.", "sentence_template": "Der Effekt, [blank], trat überraschend deutlich auf."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000384';
UPDATE exercises
SET prompt = 'Lengkapi kutipan seminar dengan partisip pasif jamak yang berarti ''yang diwawancarai/disurvei dalam studi'':',
    content = '{"options": ["befragenden", "befragte", "befragter", "befragten"], "translation": "\"Para responden yang disurvei dalam studi ini menunjukkan ketangguhan mental yang luar biasa tinggi.\"", "sentence_template": "''Die in der Studie [blank] Probanden zeigten eine erstaunlich hohe Resilienz.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000386';
UPDATE exercises
SET prompt = 'Pilih bentuk partisip aktif netral setelah ''Ein auf Vertrauen'' (''yang bertumpu pada kepercayaan''):',
    content = '{"options": ["beruhendes", "beruhende", "beruhenden", "beruhtes"], "translation": "\"Iklim kerja yang bertumpu pada rasa saling percaya memperkuat ketahanan psikis terhadap tekanan.\"", "sentence_template": "''Ein auf Vertrauen [blank] Arbeitsklima stärkt die psychische Belastbarkeit.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000387';
UPDATE exercises
SET prompt = 'Lengkapi ringkasan temuan berikut dengan partisip pasif jamak dari ''gewinnen'' (''yang diperoleh dari observasi jangka panjang''):',
    content = '{"options": ["gewinnenden", "gewonnen", "gewonnenen", "gewonnene"], "translation": "\"Temuan-temuan yang diperoleh dari pengamatan jangka panjang itu mengubah pendekatan pembinaan selama ini.\"", "sentence_template": "''Die aus der Langzeitbeobachtung [blank] Erkenntnisse verändern bisherige Coaching-Ansätze.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000391';
UPDATE exercises
SET prompt = 'Padatkan makna ''der Faktor, der das Verhalten maßgeblich beeinflusst'' memakai partisip aktif maskulin:',
    content = '{"options": ["beeinflusste", "beeinflussende", "beeinflussender", "beeinflussenden"], "translation": "Faktor yang sangat memengaruhi perilaku tersebut sering kali terabaikan.", "sentence_template": "Der das Verhalten maßgeblich [blank] Faktor wurde oft übersehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000393';
UPDATE exercises
SET prompt = 'Padatkan ''die Methode, die von mehreren Instituten erfolgreich erprobt wurde'' memakai partisip pasif feminin:',
    content = '{"options": ["erprobte", "erprobt", "erprobten", "erprobende"], "translation": "Metode yang telah berhasil diuji coba oleh beberapa lembaga tersebut kini berlaku sebagai standar.", "sentence_template": "Die von mehreren Instituten erfolgreich [blank] Methode gilt nun als Standard."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000394';
UPDATE exercises
SET prompt = 'Pilih istilah yang tepat untuk menggambarkan ''bias kognitif'' seperti confirmation bias:',
    content = '{"options": ["kognitive Verzerrung", "Belastbarkeit", "Selbstreflexion", "Resilienz"], "translation": "Bias konfirmasi adalah sebuah bias kognitif yang tersebar luas dalam pembentukan penilaian manusia.", "sentence_template": "Der Bestätigungsfehler ist eine weit verbreitete [blank] in der menschlichen Urteilsbildung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000395';
UPDATE exercises
SET prompt = 'Pilih bentuk partisip pasif yang bermakna ''yang terganggu oleh kurang tidur'':',
    content = '{"options": ["beeinträchtigte", "beeinträchtigten", "beeinträchtigende", "beeinträchtigt"], "translation": "Kemampuan konsentrasi yang terganggu akibat kurang tidur sering menyebabkan kesalahan karena kurang teliti.", "sentence_template": "Die durch mangelnden Schlaf [blank] Konzentrationsfähigkeit führt häufig zu Flüchtigkeitsfehlern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000399';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''ketangguhan mental / resiliensi'' sesudah krisis:',
    content = '{"options": ["Resilienz", "Wahrnehmung", "Selbstreflexion", "Verzerrung"], "translation": "Setelah krisis, tim tersebut menunjukkan resiliensi yang mengagumkan dan dengan cepat menyesuaikan cara kerjanya.", "sentence_template": "Nach der Krise bewies das Team eine bemerkenswerte [blank] und passte seine Arbeitsweise rasch an."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000400';
UPDATE exercises
SET prompt = 'Pilih istilah bisnis Jerman untuk ''jajaran direksi atau manajemen puncak'':',
    content = '{"options": ["Geschäftsführung", "Marktdurchdringung", "Umstrukturierung", "Wertschöpfungskette"], "translation": "Jajaran direksi telah memutuskan untuk berekspansi ke pasar Asia Tenggara pada tahun buku mendatang.", "sentence_template": "Die [blank] hat beschlossen, im kommenden Geschäftsjahr in den südostasiatischen Markt zu expandieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000401';
UPDATE exercises
SET prompt = 'Pilih istilah untuk keseluruhan ''rantai nilai bisnis'' perusahaan:',
    content = '{"options": ["Marktdurchdringung", "Wirtschaftlichkeit", "Geschäftsführung", "Wertschöpfungskette"], "translation": "Melalui optimalisasi seluruh rantai nilai kami, kami berhasil menekan biaya produksi sebesar lima belas persen.", "sentence_template": "Durch die Optimierung unserer gesamten [blank] konnten wir die Produktionskosten um fünfzehn Prozent senken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000402';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin yang bermakna ''kelayakan dan efisiensi ekonomi'':',
    content = '{"options": ["Umstrukturierung", "Marktdurchdringung", "Geschäftsführung", "Wirtschaftlichkeit"], "translation": "Sebelum setiap investasi besar, tim pengendali keuangan memeriksa kelayakan ekonomi jangka panjang dari proyek tersebut.", "sentence_template": "Vor jeder Großinvestition prüfen Controller die langfristige [blank] des Vorhabens."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000403';
UPDATE exercises
SET prompt = 'Pilih istilah korporat untuk ''restrukturisasi atau penataan ulang organisasi'':',
    content = '{"options": ["Umstrukturierung", "Wirtschaftlichkeit", "Wertschöpfungskette", "Marktdurchdringung"], "translation": "Restrukturisasi terencana pada departemen penjualan itu bertujuan memperpendek jalur pengambilan keputusan.", "sentence_template": "Die geplante [blank] der Vertriebsabteilung soll Entscheidungswege verkürzen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000404';
UPDATE exercises
SET prompt = 'Pilih istilah strategi pasar yang berarti ''tingkat penetrasi pasar'':',
    content = '{"options": ["Umstrukturierung", "Marktdurchdringung", "Wirtschaftlichkeit", "Geschäftsführung"], "translation": "Indikator apa saja yang dipakai dewan direksi untuk mengukur penetrasi pasar di wilayah target baru?", "sentence_template": "Welche Kennzahlen nutzt der Vorstand, um die [blank] in neuen Zielregionen zu messen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000408';
UPDATE exercises
SET prompt = 'Bentuk sifat kewajiban pasif (''yang harus diserahkan'') dari verba terpisah ''einreichen'' di depan ''Bilanz'':',
    content = '{"options": ["eingereichte", "einzureichende", "zu einreichende", "einreichende"], "translation": "Neraca keuangan yang harus diserahkan paling lambat akhir bulan tersebut kini sudah berada di hadapan para auditor.", "sentence_template": "Die bis Monatsende [blank] Bilanz liegt nun den Prüfern vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000409';
UPDATE exercises
SET prompt = 'Nyatakan makna kemungkinan pasif ''tantangan yang hampir tidak dapat diatasi'' menggunakan ''zu + Partizip I'' dari ''bewältigen'':',
    content = '{"options": ["bewältigte", "bewältigende", "zu bewältigte", "zu bewältigende"], "translation": "Tantangan yang hampir tidak dapat diatasi adalah ekspansi serentak ke lima pasar sekaligus.", "sentence_template": "Eine kaum [blank] Herausforderung ist die gleichzeitige Expansion in fünf Märkte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000410';
UPDATE exercises
SET prompt = 'Bentuk frasa ''risiko yang tidak boleh diremehkan'' memakai kata kerja tak terpisah ''unterschätzen'':',
    content = '{"options": ["unterschätzende", "unterschätzte", "zu unterschätzende", "unterzuschätzende"], "translation": "Risiko salah investasi yang tidak boleh diremehkan itu harus dihitung nilainya secara jelas.", "sentence_template": "Das nicht [blank] Risiko einer Fehlinvestition muss klar beziffert werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000411';
UPDATE exercises
SET prompt = 'Perhatikan prefiks terpisah ''umsetzen'' dan kasus Dativ jamak sesudah ''mit den'' (''yang mendesak untuk dilaksanakan''):',
    content = '{"options": ["umgesetzten", "umsetzenden", "zu umsetzenden", "umzusetzenden"], "translation": "Hari ini kami membahas berbagai reformasi yang mendesak untuk segera dilaksanakan.", "sentence_template": "Wir befassen uns heute mit den dringend [blank] Reformen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000412';
UPDATE exercises
SET prompt = 'Uraikan kembali bentuk ringkas ''ein noch abzuschließender Vertrag'' ke anak kalimat relatif yang padan:',
    content = '{"options": ["der noch abgeschlossen werden muss", "der sich selbst abschließt", "der schon abgeschlossen wurde", "den noch abgeschlossen werden muss"], "translation": "Sebuah kontrak yang masih harus disepakati dan ditandatangani harus diperiksa secara hukum terlebih dahulu.", "sentence_template": "Ein Vertrag, [blank], muss zunächst rechtlich geprüft werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000416';
UPDATE exercises
SET prompt = 'Lengkapi kutipan rapat strategi berikut dengan bentuk ''zu + Partizip I'' dari ''erzielen'' (''yang ingin dicapai''):',
    content = '{"options": ["zu erzielte", "zu erzielenden", "erzielten", "erzielenden"], "translation": "\"Penghematan yang harus dicapai dalam jangka pendek tidak boleh membahayakan kualitas produk kita.\"", "sentence_template": "''Die kurzfristig [blank] Einsparungen dürfen unsere Produktqualität nicht gefährden.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000418';
UPDATE exercises
SET prompt = 'Pilih istilah bisnis yang melengkapi frasa ''eine nachhaltige ...'' (''penetrasi pasar yang berkelanjutan''):',
    content = '{"options": ["Umstrukturierung", "Marktdurchdringung", "Wertschöpfungskette", "Geschäftsführung"], "translation": "\"Untuk penetrasi pasar yang berkelanjutan, kita membutuhkan mitra distribusi regional yang kuat.\"", "sentence_template": "''Für eine nachhaltige [blank] benötigen wir starke regionale Vertriebspartner.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000419';
UPDATE exercises
SET prompt = 'Lengkapi rekomendasi dengan bentuk akusatif maskulin dari ''rechtfertigen'' (''usaha/biaya yang hampir tak dapat dibenarkan''):',
    content = '{"options": ["rechtfertigenden", "zu rechtfertigte", "gerechtfertigten", "zu rechtfertigenden"], "translation": "\"Saya menilai biaya dan tenaga yang hampir tidak dapat dibenarkan ini tidak layak secara ekonomi.\"", "sentence_template": "''Ich halte diesen kaum [blank] Aufwand für wirtschaftlich nicht vertretbar.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000423';
UPDATE exercises
SET prompt = 'Bentuk sifat kewajiban pasif dari kata kerja terpisah ''abbauen'' untuk cabang yang harus ditutup/dipangkas:',
    content = '{"options": ["abbauenden", "zu abbauenden", "abgebauten", "abzubauenden"], "translation": "Cabang-cabang yang harus dikurangi jumlahnya hingga akhir tahun saat ini menimbulkan kerugian besar.", "sentence_template": "Die bis Jahresende [blank] Filialen verursachen derzeit hohe Verluste."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000425';
UPDATE exercises
SET prompt = 'Pilih bentuk maskulin Nominativ setelah ''ein'' untuk makna ''keunggulan yang sulit ditiru'' (''kopieren''):',
    content = '{"options": ["zu kopierter", "zu kopierender", "kopierter", "kopierender"], "translation": "Itu adalah keunggulan kompetitif yang sulit ditiru bagi perusahaan kita.", "sentence_template": "Das ist ein schwer [blank] Wettbewerbsvorteil für unser Unternehmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000426';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk keseluruhan ''rantai nilai'' industri otomotif:',
    content = '{"options": ["Marktdurchdringung", "Umstrukturierung", "Wertschöpfungskette", "Geschäftsführung"], "translation": "Akibat terganggunya rantai pasok, seluruh rantai nilai industri otomotif berada di bawah tekanan.", "sentence_template": "Wegen gestörter Lieferketten geriet die gesamte [blank] der Automobilbranche unter Druck."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000427';
UPDATE exercises
SET prompt = 'Bentuk sifat jamak bermakna ''kelompok sasaran yang masih harus digarap'' dari kata kerja ''erschließen'':',
    content = '{"options": ["erschlossenen", "zu erschlossene", "zu erschließenden", "erschließenden"], "translation": "Kelompok sasaran yang masih harus dijajaki tersebut membutuhkan kampanye pemasaran yang disesuaikan.", "sentence_template": "Die erst noch [blank] Zielgruppen erfordern eine angepasste Marketingkampagne."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000431';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''kelayakan / efisiensi ekonomi'' setelah ''Steigerung der'':',
    content = '{"options": ["Wirtschaftlichkeit", "Umstrukturierung", "Wertschöpfungskette", "Geschäftsführung"], "translation": "Tanpa peningkatan kelayakan ekonomi yang terukur, langkah masuk pasar ini tidak sepadan.", "sentence_template": "Ohne eine messbare Steigerung der [blank] lohnt sich der Markteintritt nicht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000432';
UPDATE exercises
SET prompt = 'Pilih istilah akademik untuk ''esai motivasi'' lamaran beasiswa DAAD:',
    content = '{"options": ["Forschungslücke", "Fragestellung", "Lehrstuhl", "Motivationsschreiben"], "translation": "Dalam surat motivasi untuk beasiswa DAAD, Anda sebaiknya menjelaskan motivasi keilmuan Anda secara tepat.", "sentence_template": "Im [blank] für das DAAD-Stipendium sollten Sie Ihre fachliche Motivation präzise begründen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000433';
UPDATE exercises
SET prompt = 'Pilih istilah riset Jerman yang berarti ''kesenjangan penelitian'' dalam literatur:',
    content = '{"options": ["Abschlussarbeit", "Forschungslücke", "Lehrstuhl", "Fragestellung"], "translation": "Tesis master yang meyakinkan pertama-tama mengidentifikasi kesenjangan penelitian yang relevan dalam literatur terdahulu.", "sentence_template": "Eine überzeugende Masterarbeit identifiziert zunächst eine relevante [blank] in der bisherigen Literatur."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000434';
UPDATE exercises
SET prompt = 'Pilih istilah untuk ''rumusan masalah penelitian'' dalam penyusunan tesis:',
    content = '{"options": ["Fragestellung", "Abschlussarbeit", "Motivationsschreiben", "Forschungslücke"], "translation": "Mohon persempit rumusan masalah utama Anda agar tetap dapat dikerjakan dalam lingkup sebuah tesis.", "sentence_template": "Bitte grenzen Sie Ihre zentrale [blank] stärker ein, damit sie im Rahmen einer Thesis bearbeitbar bleibt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000435';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin setelah ''am'' untuk ''departemen riset / kursi guru besar'' universitas:',
    content = '{"options": ["Lehrstuhl", "Fragestellung", "Forschungslücke", "Motivationsschreiben"], "translation": "Dia meneliti sebagai staf peneliti akademik di departemen riset Informatika Terapan.", "sentence_template": "Sie forscht als wissenschaftliche Mitarbeiterin am [blank] für Angewandte Informatik."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000436';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk ''tugas akhir / tesis'' sebelum kata ''müssen Sie ein Exposé einreichen'':',
    content = '{"options": ["Lehrstuhl", "Abschlussarbeit", "Forschungslücke", "Fragestellung"], "translation": "Sebelum mendaftarkan tugas akhir Anda, Anda harus menyerahkan proposal ringkas dua halaman kepada pembimbing.", "sentence_template": "Vor der Anmeldung Ihrer [blank] müssen Sie ein zweiseitiges Exposé bei der Betreuerin einreichen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000440';
UPDATE exercises
SET prompt = 'Pilih preposisi Genitiv di awal kalimat yang berarti ''berdasarkan data pengukuran terkini'':',
    content = '{"options": ["Ungeachtet", "Zufolge", "Anhand", "Mangels"], "translation": "Berdasarkan data pengukuran terkini, tren tersebut dapat dibuktikan secara jelas.", "sentence_template": "[blank] aktueller Messdaten lässt sich der Trend eindeutig belegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000441';
UPDATE exercises
SET prompt = 'Pilih preposisi Genitiv yang tepat untuk menyatakan ''mengingat kenyataan perubahan iklim'':',
    content = '{"options": ["Anhand", "Mittels", "Entsprechend", "Angesichts"], "translation": "Mengingat kenyataan perubahan iklim, tata kota berkelanjutan menjadi semakin mendesak.", "sentence_template": "[blank] des Klimawandels gewinnt nachhaltige Stadtplanung an Dringlichkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000442';
UPDATE exercises
SET prompt = 'Pilih preposisi Genitiv formal yang berarti ''karena ketiadaan / kekurangan'' tanpa artikel di depannya:',
    content = '{"options": ["Mangels", "Anhand", "Aufgrund", "Gemäß"], "translation": "Karena kurangnya pendanaan yang memadai, subproyek tersebut terpaksa ditunda.", "sentence_template": "[blank] ausreichender Finanzierung musste das Teilprojekt verschoben werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000443';
UPDATE exercises
SET prompt = 'Pilih kata depan yang berdiri sesudah nomina Dativ (''Den Ergebnissen ...'') untuk merujuk sumber studi:',
    content = '{"options": ["mittels", "zufolge", "aufgrund", "angesichts"], "translation": "Menurut hasil-hasil studi tersebut, permintaan pasar terus meningkat.", "sentence_template": "Den Ergebnissen der Studie [blank] steigt die Nachfrage weiter."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000444';
UPDATE exercises
SET prompt = 'Pilih preposisi Genitiv pembuka yang bermakna ''ditinjau dari segi / sehubungan dengan'':',
    content = '{"options": ["Mangels", "Hinsichtlich", "Zufolge", "Mittels"], "translation": "Ditinjau dari rumusan masalah Anda, saya menyarankan pembatasan rentang waktu yang lebih sempit.", "sentence_template": "[blank] Ihrer Fragestellung empfehle ich eine engere zeitliche Eingrenzung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000448';
UPDATE exercises
SET prompt = 'Pilih preposisi kausal Genitiv yang tepat untuk membuka keterbatasan ukuran sampel di kolokium tesis:',
    content = '{"options": ["Mittels", "Anhand", "Gemäß", "Aufgrund"], "translation": "\"Karena ukuran sampelnya yang kecil, hasil penelitian ini hanya dapat digeneralisasikan secara terbatas.\"", "sentence_template": "''[blank] der geringen Stichprobengröße sind die Ergebnisse nur eingeschränkt übertragbar.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000450';
UPDATE exercises
SET prompt = 'Lengkapi kutipan sumber berpostposisi Dativ sesudah ''Einem aktuellen Bericht des DAAD'':',
    content = '{"options": ["zufolge", "hinsichtlich", "mangels", "angesichts"], "translation": "\"Menurut sebuah laporan terkini DAAD, minat terhadap program master berbahasa Inggris terus bertumbuh.\"", "sentence_template": "''Einem aktuellen Bericht des DAAD [blank] wächst das Interesse an englischsprachigen Masterprogrammen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000451';
UPDATE exercises
SET prompt = 'Perhatikan kasus Dativ yang diminta oleh preposisi ''Entsprechend'' untuk ''arahan Anda'' (''der Hinweis''):',
    content = '{"options": ["Ihren Hinweis", "Ihr Hinweis", "Ihres Hinweises", "Ihrem Hinweis"], "translation": "\"Sesuai dengan arahan Anda, saya telah merevisi kerangka isi tesis saya.\"", "sentence_template": "''Entsprechend [blank] habe ich die Gliederung meiner Abschlussarbeit überarbeitet.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000455';
UPDATE exercises
SET prompt = 'Pilih preposisi Genitiv yang menandai metode bukti (''berdasarkan analisis literatur sistematis''):',
    content = '{"options": ["Anhand", "Zufolge", "Angesichts", "Mangels"], "translation": "Berdasarkan analisis literatur yang sistematis, teridentifikasi kesenjangan penelitian yang jelas.", "sentence_template": "[blank] einer systematischen Literaturanalyse wurde eine deutliche Forschungslücke identifiziert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000457';
UPDATE exercises
SET prompt = 'Pilih preposisi sebab Genitiv di awal kalimat (''karena kriteria seleksi yang ketat''):',
    content = '{"options": ["Aufgrund", "Zufolge", "Entsprechend", "Mittels"], "translation": "Karena kriteria seleksi yang ketat, hanya sebagian kecil pelamar yang memperoleh beasiswa.", "sentence_template": "[blank] der strengen Auswahlkriterien erhielt nur ein kleiner Teil der Bewerber ein Stipendium."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000458';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''tugas akhir / tesis'' setelah ''Die Betreuung meiner'':',
    content = '{"options": ["Fragestellung", "Motivationsschreiben", "Abschlussarbeit", "Forschungslücke"], "translation": "Pembimbingan tugas akhir saya ditangani oleh seorang profesor dari departemen Kebijakan Ekonomi.", "sentence_template": "Die Betreuung meiner [blank] übernimmt ein Professor vom Lehrstuhl für Wirtschaftspolitik."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000459';
UPDATE exercises
SET prompt = 'Pilih preposisi Genitiv untuk menyatakan instrumen pengumpulan data (''dengan menggunakan kuesioner daring''):',
    content = '{"options": ["mittels", "mangels", "angesichts", "zufolge"], "translation": "Data tersebut dikumpulkan dengan menggunakan kuesioner daring yang terstandar.", "sentence_template": "Die Daten wurden [blank] eines standardisierten Online-Fragebogens erhoben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000463';
UPDATE exercises
SET prompt = 'Pilih istilah Jerman untuk ''surat motivasi / esai lamaran beasiswa'' sesudah ''Im'':',
    content = '{"options": ["Lehrstuhl", "Fragestellung", "Forschungslücke", "Motivationsschreiben"], "translation": "Di dalam surat motivasi, pengalaman pribadi semestinya dikaitkan secara bermakna dengan tujuan akademik.", "sentence_template": "Im [blank] sollten persönliche Erfahrungen sinnvoll mit akademischen Zielen verknüpft werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000464';
UPDATE exercises
SET prompt = 'Pilih kata kerja formal C1 yang berarti ''membahas secara mendalam dari berbagai sudut pandang'':',
    content = '{"options": ["untermauern", "verdeutlichen", "erörtern", "relativieren"], "translation": "Di bagian utama pembahasan esai, sisi baik dan buruk perlu dibahas secara mendalam dan bernuansa.", "sentence_template": "Im Hauptteil der Erörterung gilt es, Vor- und Nachteile differenziert zu [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000465';
UPDATE exercises
SET prompt = 'Pilih verba akademik yang bermakna ''memperkuat tesis dengan bukti empiris'':',
    content = '{"options": ["erörtern", "relativieren", "untermauern", "herausarbeiten"], "translation": "Dia berhasil memperkuat tesis utamanya secara meyakinkan melalui studi-studi empiris terkini.", "sentence_template": "Sie konnte ihre zentrale These durch aktuelle empirische Studien überzeugend [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000466';
UPDATE exercises
SET prompt = 'Pilih verba yang tepat untuk ''memperjelas / mengilustrasikan'' konsep abstrak:',
    content = '{"options": ["verdeutlichen", "erörtern", "untermauern", "relativieren"], "translation": "Perbandingan konkret dari kehidupan sehari-hari membantu memperjelas keterkaitan yang abstrak ini.", "sentence_template": "Ein konkreter Vergleich aus dem Alltag hilft, diesen abstrakten Zusammenhang zu [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000467';
UPDATE exercises
SET prompt = 'Pilih kata kerja ilmiah yang berarti ''merelatifkan atau membatasi klaim absolut'':',
    content = '{"options": ["untermauern", "verdeutlichen", "herausarbeiten", "relativieren"], "translation": "Menghadapi contoh tandingan baru, peneliti itu harus merelatifkan pernyataan sebelumnya secara signifikan.", "sentence_template": "Angesichts neuer Gegenbeispiele musste der Forscher seine frühere Behauptung deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000468';
UPDATE exercises
SET prompt = 'Pilih Partizip II dari verba terpisah yang berarti ''diungkap dan dirumuskan secara tajam'':',
    content = '{"options": ["untermauert", "herausgearbeitet", "relativiert", "erörtert"], "translation": "Di dalam analisis tersebut, persamaan dari kedua model itu semestinya dirumuskan dengan jelas.", "sentence_template": "In der Analyse sollten die Gemeinsamkeiten beider Modelle klar [blank] werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000472';
UPDATE exercises
SET prompt = 'Pilih kata sambung instrumental (''dengan cara ...'') yang meletakkan kata kerja anak kalimat di posisi akhir:',
    content = '{"options": ["wenngleich", "zumal", "insofern als", "indem"], "translation": "Perusahaan menghemat energi dengan cara memodernisasi instalasi yang sudah usang.", "sentence_template": "Unternehmen sparen Energie, [blank] sie veraltete Anlagen modernisieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000473';
UPDATE exercises
SET prompt = 'Pilih penghubung kausal penguat yang bermakna ''apalagi karena / terlebih lagi karena'':',
    content = '{"options": ["zumal", "obgleich", "indem", "wenngleich"], "translation": "Usulan itu meyakinkan, terlebih lagi karena hampir tidak menimbulkan biaya tambahan.", "sentence_template": "Der Vorschlag überzeugt, [blank] er kaum zusätzliche Kosten verursacht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000474';
UPDATE exercises
SET prompt = 'Pilih kata sambung konsesif bergaya formal C1 yang sepadan dengan ''obwohl'' (''meskipun''):',
    content = '{"options": ["zumal", "insofern als", "wenngleich", "indem"], "translation": "Studi tersebut bersifat merintis arah baru, meskipun basis datanya masih relatif sempit.", "sentence_template": "Die Studie ist wegweisend, [blank] ihre Datenbasis noch relativ schmal ist."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000475';
UPDATE exercises
SET prompt = 'Pilih konjungsi pembatas ruang lingkup yang bermakna ''sejauh bahwa'':',
    content = '{"options": ["zumal", "insofern als", "indem", "wenngleich"], "translation": "Kritik itu berdasar sejauh bahwa penerapannya memang masih menyisakan celah.", "sentence_template": "Die Kritik ist berechtigt, [blank] die Umsetzung tatsächlich lückenhaft blieb."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000476';
UPDATE exercises
SET prompt = 'Pilih kata sambung konsesif formal pembuka kalimat (''meskipun''):',
    content = '{"options": ["Indem", "Zumal", "Insofern", "Obgleich"], "translation": "Meskipun mayoritas setuju, keraguan yang cukup besar tetap bertahan.", "sentence_template": "[blank] die Mehrheit zustimmte, blieben erhebliche Zweifel bestehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000480';
UPDATE exercises
SET prompt = 'Lengkapi pasangan pembatas ruang lingkup ''... zutreffen, als ...'' (''hanya sejauh berkaitan dengan''):',
    content = '{"options": ["insofern", "wenngleich", "zumal", "indem"], "translation": "\"Sanggahan ini hanya berlaku sejauh menyangkut dampak jangka pendek.\"", "sentence_template": "''Dieser Einwand trifft nur [blank] zu, als er kurzfristige Effekte betrifft.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000482';
UPDATE exercises
SET prompt = 'Pilih kata sambung penguat alasan yang berarti ''terlebih lagi karena'':',
    content = '{"options": ["indem", "wenngleich", "zumal", "obgleich"], "translation": "\"Kita sebaiknya memperluas proyek percontohan itu, terlebih lagi karena seluruh umpan baliknya positif.\"", "sentence_template": "''Wir sollten das Pilotprojekt ausweiten, [blank] die Rückmeldungen durchweg positiv waren.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000483';
UPDATE exercises
SET prompt = 'Pilih verba yang tepat untuk ''memperjelas lebih lanjut'' melalui sebuah contoh:',
    content = '{"options": ["verdeutlichen", "untermauern", "relativieren", "erörtern"], "translation": "\"Izinkan saya memperjelas poin ini lebih lanjut melalui sebuah contoh.\"", "sentence_template": "''Lassen Sie mich diesen Punkt anhand eines Beispiels näher [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000487';
UPDATE exercises
SET prompt = 'Pilih konjungsi instrumental yang menjelaskan cara meningkatkan efisiensi (''dengan cara ...''):',
    content = '{"options": ["zumal", "wenngleich", "insofern als", "indem"], "translation": "Efisiensi dapat ditingkatkan dengan cara menghapus langkah-langkah perizinan yang tidak perlu.", "sentence_template": "Die Effizienz lässt sich steigern, [blank] unnötige Genehmigungsschritte abgeschafft werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000489';
UPDATE exercises
SET prompt = 'Pilih Partizip II dari verba yang berarti kesimpulan tersebut harus ''direlatifkan / dibatasi'':',
    content = '{"options": ["verdeutlicht", "erörtert", "relativiert", "untermauert"], "translation": "Kesimpulan ini harus dibatasi keberlakuannya karena survei tersebut tidak representatif.", "sentence_template": "Diese Schlussfolgerung muss [blank] werden, da die Umfrage nicht repräsentativ war."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000490';
UPDATE exercises
SET prompt = 'Pilih kata sambung yang menegaskan alasan paling menentukan (''apalagi karena''):',
    content = '{"options": ["zumal", "obgleich", "indem", "wenngleich"], "translation": "Langkah itu tak terhindarkan, apalagi karena seluruh alternatif telah habis dicoba.", "sentence_template": "Der Schritt ist unvermeidlich, [blank] sämtliche Alternativen bereits ausgeschöpft wurden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000491';
UPDATE exercises
SET prompt = 'Pilih Partizip II yang melengkapi kolokasi ''prägnant ...'' (''dirumuskan secara tajam dan padat''):',
    content = '{"options": ["relativiert", "untermauert", "erörtert", "herausgearbeitet"], "translation": "Dalam kesimpulan, hasil-hasil utama penelitian dirumuskan kembali secara padat dan tajam.", "sentence_template": "Im Fazit werden die zentralen Ergebnisse der Untersuchung noch einmal prägnant [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000495';
UPDATE exercises
SET prompt = 'Pilih kata kerja dasar yang berarti ''memperjelas'' keterkaitan yang kompleks:',
    content = '{"options": ["relativieren", "untermauern", "erörtern", "verdeutlichen"], "translation": "Studi kasus praktis sering dapat memperjelas hubungan yang kompleks lebih baik daripada definisi abstrak.", "sentence_template": "Ein praktisches Fallbeispiel kann komplexe Zusammenhänge oft besser [blank] als abstrakte Definitionen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000496';

COMMIT;
