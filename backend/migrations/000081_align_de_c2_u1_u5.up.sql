-- Migration 000081: Deep alignment & bug fixes for German C2 Stage 1 (Units 1-5)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence descriptions for C2 Units 1-5 (fixing 0024 Konjunktiv jargon)
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 20 lessons (0083..0102)
--   3. Unique contextual listening prompts across all 25 listening_choice exercises in U1-U5
--   4. Clean fill_blank prompts, pure-German sentence_template (fixing U5 L4 #7 idiom verb 'bildeten ... das Zünglein an der Waage' + U2 L2 #1 accurate 3.Sg hint), and full Indonesian translations across all 90 fill_blank items
--   5. Deduplicated tokens in 3 sentence_builder items (U2 L3 #4 'wir', U3 L2 #6 'die', U3 L3 #4 'die')
BEGIN;

-- 1. Goal-based Unit headers (C2 Units 1-5)
UPDATE units
SET title = 'Nuansa Nada, Ironi & Pragmatik',
    description = 'Kosakata presisi tinggi untuk menangkap sindiran halus, understatement, dan ketajaman sosial C2. Pelajari penataan unsur panjang di luar kurung kalimat demi ritme esai dan pidato yang jernih.'
WHERE id = 'd5000001-0000-4000-8000-000000000023';
UPDATE units
SET title = 'Filsafat, Budaya & Sikap Kritis',
    description = 'Kosakata literer setara esais Jerman untuk membahas makna hidup, seni, dan perubahan zaman. Pelajari ragam kutipan akademik berkelas sastra serta pengungkapan keraguan secara tersirat.'
WHERE id = 'd5000001-0000-4000-8000-000000000024';
UPDATE units
SET title = 'Retorika Eksekutif, Direksi & Diplomasi',
    description = 'Kosakata tingkat C-Suite (Vorstand), komunikasi krisis, dan diplomasi pemangku kepentingan. Pelajari kalimat konsesi bernuansa retoris tinggi dan syarat formal dalam debat eksekutif.'
WHERE id = 'd5000001-0000-4000-8000-000000000025';
UPDATE units
SET title = 'Hukum Kontrak, Regulasi & Tata Kelola',
    description = 'Kosakata hukum bisnis, kekayaan intelektual, dan perjanjian formal berbahasa Jerman. Pelajari ungkapan verba-nomina resmi tingkat C2 untuk kontrak, pengadilan, dan karya ilmiah.'
WHERE id = 'd5000001-0000-4000-8000-000000000026';
UPDATE units
SET title = 'Idiom Eksekutif, Negosiasi & Gaya Ringkas',
    description = 'Idiom tajam bernuansa tinggi yang dipakai pimpinan, diplomat, dan komentator politik Jerman. Pelajari konstruksi partisip lepas dan absolut di awal kalimat untuk kompresi gaya esai dan sastra.'
WHERE id = 'd5000001-0000-4000-8000-000000000027';

-- 2. Goal-based Lesson titles & matching short_title (C2 Units 1-5)
UPDATE lessons SET title = 'Tangkap Ironi, Makna Ganda & Understatement', short_title = 'Tangkap Ironi, Makna Ganda & Understatement' WHERE id = 'd5100001-0000-4000-8000-000000000083';
UPDATE lessons SET title = 'Tempatkan Unsur Panjang di Luar Kurung', short_title = 'Tempatkan Unsur Panjang di Luar Kurung' WHERE id = 'd5100001-0000-4000-8000-000000000084';
UPDATE lessons SET title = 'Kupas Nada Kritis dalam Diskusi C2', short_title = 'Kupas Nada Kritis dalam Diskusi C2' WHERE id = 'd5100001-0000-4000-8000-000000000085';
UPDATE lessons SET title = 'Siap Kuasai Pragmatik & Ritme C2', short_title = 'Siap Kuasai Pragmatik & Ritme C2' WHERE id = 'd5100001-0000-4000-8000-000000000086';
UPDATE lessons SET title = 'Esai Filsafat, Budaya & Semangat Zaman', short_title = 'Esai Filsafat, Budaya & Semangat Zaman' WHERE id = 'd5100001-0000-4000-8000-000000000087';
UPDATE lessons SET title = 'Bedakan Kutipan Ilmiah & Jarak Skeptis', short_title = 'Bedakan Kutipan Ilmiah & Jarak Skeptis' WHERE id = 'd5100001-0000-4000-8000-000000000088';
UPDATE lessons SET title = 'Kupas Kritik Budaya dalam Forum C2', short_title = 'Kupas Kritik Budaya dalam Forum C2' WHERE id = 'd5100001-0000-4000-8000-000000000089';
UPDATE lessons SET title = 'Siap Analisis Esai & Skeptisisme C2', short_title = 'Siap Analisis Esai & Skeptisisme C2' WHERE id = 'd5100001-0000-4000-8000-000000000090';
UPDATE lessons SET title = 'Istilah Direksi, Pengawasan & Krisis', short_title = 'Istilah Direksi, Pengawasan & Krisis' WHERE id = 'd5100001-0000-4000-8000-000000000091';
UPDATE lessons SET title = 'Rumuskan Konsesi & Syarat Tegas Eksekutif', short_title = 'Rumuskan Konsesi & Syarat Tegas Eksekutif' WHERE id = 'd5100001-0000-4000-8000-000000000092';
UPDATE lessons SET title = 'Pimpin Sidang Direksi & Negosiasi Krisis', short_title = 'Pimpin Sidang Direksi & Negosiasi Krisis' WHERE id = 'd5100001-0000-4000-8000-000000000093';
UPDATE lessons SET title = 'Siap Kuasai Retorika Eksekutif C2', short_title = 'Siap Kuasai Retorika Eksekutif C2' WHERE id = 'd5100001-0000-4000-8000-000000000094';
UPDATE lessons SET title = 'Hukum Kontrak, Liabilitas & Hak Cipta', short_title = 'Hukum Kontrak, Liabilitas & Hak Cipta' WHERE id = 'd5100001-0000-4000-8000-000000000095';
UPDATE lessons SET title = 'Padukan Verba-Nomina Resmi ala Hukum', short_title = 'Padukan Verba-Nomina Resmi ala Hukum' WHERE id = 'd5100001-0000-4000-8000-000000000096';
UPDATE lessons SET title = 'Telaah Sengketa & Klausul Perjanjian C2', short_title = 'Telaah Sengketa & Klausul Perjanjian C2' WHERE id = 'd5100001-0000-4000-8000-000000000097';
UPDATE lessons SET title = 'Siap Pahami Hukum Kontrak & Regulasi', short_title = 'Siap Pahami Hukum Kontrak & Regulasi' WHERE id = 'd5100001-0000-4000-8000-000000000098';
UPDATE lessons SET title = 'Idiom Negosiasi, Standar Ganda & Politik', short_title = 'Idiom Negosiasi, Standar Ganda & Politik' WHERE id = 'd5100001-0000-4000-8000-000000000099';
UPDATE lessons SET title = 'Padatkan Kalimat Pakai Klausa Partisip', short_title = 'Padatkan Kalimat Pakai Klausa Partisip' WHERE id = 'd5100001-0000-4000-8000-000000000100';
UPDATE lessons SET title = 'Negosiasi C2 dengan Idiom Eksekutif', short_title = 'Negosiasi C2 dengan Idiom Eksekutif' WHERE id = 'd5100001-0000-4000-8000-000000000101';
UPDATE lessons SET title = 'Siap Negosiasi & Gaya Kalimat Ringkas', short_title = 'Siap Negosiasi & Gaya Kalimat Ringkas' WHERE id = 'd5100001-0000-4000-8000-000000000102';

-- 3. Unique contextual listening prompts (C2 U1-U5)
UPDATE exercises SET prompt = 'Dengarkan catatan pragmatis tentang syarat bagi pendengar untuk memahami ironi halus berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000677';
UPDATE exercises SET prompt = 'Dengarkan ulasan jalannya debat publik yang membandingkan suasananya dengan kekhawatiran awal berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000685';
UPDATE exercises SET prompt = 'Dengarkan resensi sastra yang menyoroti kekuatan gaya bahasa buku berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000689';
UPDATE exercises SET prompt = 'Dengarkan komentar pengamat politik tentang makna di balik bahasa diplomatis pembicara berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000694';
UPDATE exercises SET prompt = 'Dengarkan penilaian komentator mengenai sikap meremehkan krisis saat ini berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000700';
UPDATE exercises SET prompt = 'Dengarkan refleksi estetika tentang hubungan kesadaran kefanaan dan kedalaman karya seni berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000709';
UPDATE exercises SET prompt = 'Dengarkan sanggahan seorang pembahas terhadap argumen tentang semangat zaman berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000717';
UPDATE exercises SET prompt = 'Dengarkan peringatan pembicara tentang perbedaan kedewasaan berpikir kritis dan sekadar beropini berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000721';
UPDATE exercises SET prompt = 'Dengarkan komentar kritis terhadap pandangan bahwa perkembangan budaya saat ini sudah final berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000726';
UPDATE exercises SET prompt = 'Dengarkan catatan kritikus budaya tentang ketepatan tema sekaligus keterbatasan analisis sebuah karya berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000732';
UPDATE exercises SET prompt = 'Dengarkan pernyataan pakar tata kelola mengenai peran komunikasi krisis terhadap reputasi perusahaan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000741';
UPDATE exercises SET prompt = 'Dengarkan tekad manajemen eksekutif dalam menghadapi berbagai rintangan strategis berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000749';
UPDATE exercises SET prompt = 'Dengarkan skenario kesiapsiagaan likuiditas direksi menghadapi perlambatan ekonomi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000753';
UPDATE exercises SET prompt = 'Dengarkan laporan rapat pemegang saham tentang sikap direktur utama di tengah gejolak pasar berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000758';
UPDATE exercises SET prompt = 'Dengarkan kesimpulan diskusi tata kelola tentang kejelasan koordinasi antarunit berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000764';
UPDATE exercises SET prompt = 'Dengarkan penjelasan hukum perdata tentang batas pengecualian tanggung jawab saat terjadi kelalaian berat berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000773';
UPDATE exercises SET prompt = 'Dengarkan komentar mengenai rancangan undang-undang baru yang merespons perkembangan AI berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000781';
UPDATE exercises SET prompt = 'Dengarkan ringkasan perdebatan panel hukum mengenai aturan tanggung jawab hukum berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000785';
UPDATE exercises SET prompt = 'Dengarkan peringatan kepatuhan mengenai pembocoran rancangan teknis rahasia perusahaan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000790';
UPDATE exercises SET prompt = 'Dengarkan keterangan mengenai akibat berlakunya undang-undang baru terhadap aturan peralihan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000796';
UPDATE exercises SET prompt = 'Dengarkan analisis dampak persaingan harga yang ketat terhadap usaha keluarga kecil berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000805';
UPDATE exercises SET prompt = 'Dengarkan kutipan pidato menteri yang mendorong pemungutan suara cepat atas reformasi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000813';
UPDATE exercises SET prompt = 'Dengarkan proyeksi bisnis jangka panjang mengenai integrasi keberlanjutan dalam strategi perusahaan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000817';
UPDATE exercises SET prompt = 'Dengarkan laporan kesepakatan konsorsium yang mengamankan jaminan negara di tengah risiko politik berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000822';
UPDATE exercises SET prompt = 'Dengarkan pengakuan jujur seorang negosiator tentang evaluasi dampak kompromi sejak dini berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000828';

-- 4. Fill-blank clean prompts, pure-German sentence_template & full Indonesian translations (all 90 in U1-U5)
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''puncak gagasan tajam / punchline'' sesudah ''eine treffsichere'':',
    content = '{"options": ["Pointe", "Unterton", "Doppelbödigkeit", "Untertreibung"], "translation": "Esai itu memukau lewat puncak gagasan tajam tepat sasaran yang merangkum seluruh argumen dalam kalimat penutup.", "sentence_template": "Der Essay glänzt durch eine treffsichere [blank], die das gesamte Argument im Schlusssatz auf den Punkt bringt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000673';
UPDATE exercises
SET prompt = 'Pilih nomina maskulin untuk ''nada tersirat'' yang cocok sesudah ''ein deutlich kritischer'':',
    content = '{"options": ["Pointe", "Ironie", "Untertreibung", "Unterton"], "translation": "Dalam pernyataan yang tampak objektif itu turut tersirat nada kritis yang jelas.", "sentence_template": "In seiner scheinbar sachlichen Stellungnahme schwang ein deutlich kritischer [blank] mit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000674';
UPDATE exercises
SET prompt = 'Pilih istilah retorika yang berarti ''pernyataan meremehkan secara sengaja'' (understatement):',
    content = '{"options": ["Doppelbödigkeit", "Unterton", "Untertreibung", "Pointe"], "translation": "Mengatakan krisis keuangan hanyalah ''cekungan kecil'' merupakan pernyataan meremehkan yang teramat klasik.", "sentence_template": "Zu sagen, die Finanzkrise sei ''eine kleine Delle'' gewesen, ist eine geradezu klassische [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000675';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''makna ganda yang tersirat berlapis'':',
    content = '{"options": ["Untertreibung", "Pointe", "Unterton", "Doppelbödigkeit"], "translation": "Justru kelapisan makna ganda kebahasaan itulah yang memberi novel tersebut ketegangan sastra antara humor dan melankoli.", "sentence_template": "Gerade die sprachliche [blank] verleiht dem Roman seine literarische Spannung zwischen Humor und Melancholie."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000676';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin yang melengkapi kolokasi editorial ''mit beißender ...'' (''dengan sindiran tajam''):',
    content = '{"options": ["Pointe", "Untertreibung", "Unterton", "Ironie"], "translation": "Dengan ironi yang tajam menusuk, kolumnis itu mengomentari respons krisis kementerian yang terlambat.", "sentence_template": "Mit beißender [blank] kommentierte der Kolumnist die verspätete Krisenreaktion des Ministeriums."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000680';
UPDATE exercises
SET prompt = 'Lengkapi bagian luar kurung kalimat (Nachfeld) dengan unsur perbandingan ''lebih ... daripada yang semula diperkirakan'':',
    content = '{"options": ["als ursprünglich erwartet", "ursprünglich erwartet als", "wie ursprünglich erwartet", "erwartet ursprünglich als"], "translation": "Ceramah tersebut memicu jauh lebih banyak kontroversi daripada yang semula diperkirakan.", "sentence_template": "Der Vortrag hat weit mehr Kontroversen ausgelöst [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000681';
UPDATE exercises
SET prompt = 'Tempatkan frasa preposisional panjang (''tentang konsekuensi jangka panjang ...'') di belakang ''diskutiert'' demi kejelasan ritme:',
    content = '{"options": ["die langfristigen Folgen der neuen Medienregulierung", "über die langfristigen Folgen diskutiert", "über die langfristigen Folgen der neuen Medienregulierung", "dass über die langfristigen Folgen diskutiert"], "translation": "Kami di komite telah berdiskusi berjam-jam tentang konsekuensi jangka panjang regulasi media yang baru.", "sentence_template": "Wir haben im Ausschuss stundenlang diskutiert [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000682';
UPDATE exercises
SET prompt = 'Tentukan unsur tata bahasa Jerman yang TIDAK lazim dipindahkan ke belakang kurung kalimat (Nachfeld):',
    content = '{"options": ["objek Akkusativ pendek tanpa perluasan (''das Buch'')", "anak kalimat (Nebensatz) atau konstruksi infinitif dengan ''zu''", "frasa preposisional panjang yang ingin ditonjolkan", "klausa perbandingan dengan ''als'' atau ''wie''"], "translation": "Dalam bahasa Jerman baku, objek singkat tanpa perluasan (misalnya ''das Buch'') tetap berada di bagian tengah kalimat (Mittelfeld), bukan di Nachfeld.", "sentence_template": "Dalam bahasa Jerman baku, elemen yang TIDAK lazim diletakkan di Nachfeld (Ausklammerung) adalah [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000683';
UPDATE exercises
SET prompt = 'Lengkapi frasa objek preposisional panjang sesudah ''gerechnet'' (''rechnen mit + Dativ'') pada akhir kalimat:',
    content = '{"options": ["einer derart schnellen Verschiebung der politischen Mehrheiten", "mit einer derart schnellen Verschiebung der politischen Mehrheiten", "dass mit einer schnellen Verschiebung", "mit der schnell"], "translation": "Kala itu tak seorang pun memperhitungkan pergeseran mayoritas politik yang sedemikian cepat.", "sentence_template": "Niemand hätte damals gerechnet [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000684';
UPDATE exercises
SET prompt = 'Pilih frasa preposisional pasif agen (''oleh serangan tajam ...'') yang diletakkan di belakang verba akhir anak kalimat:',
    content = '{"options": ["scharfe Angriffe in den sozialen Medien", "weil die scharfen Angriffe in den Medien", "von den scharfen Angriffen in den sozialen Medien", "den scharfen Angriffen in den sozialen Medien"], "translation": "Patut dicatat bahwa dia tidak membiarkan dirinya gentar oleh serangan tajam di media sosial.", "sentence_template": "Es ist bemerkenswert, dass sie sich nicht einschüchtern ließ [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000688';
UPDATE exercises
SET prompt = 'Pilih frasa maskulin yang tepat untuk menggambarkan ''nada ironis tersirat'' dalam tuturan diplomatis:',
    content = '{"options": ["eine sachliche Pointe", "eine reine Zustimmung", "ein offenes Lob", "ein ironischer Unterton"], "translation": "\"Setiap kali ia menyebut ''keputusan yang menarik'', di dalamnya jelas tersirat nada ironis yang tak terbantahkan.\"", "sentence_template": "Wenn er von einer \"interessanten Entscheidung\" spricht, schwingt darin unverkennbar [blank] mit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000690';
UPDATE exercises
SET prompt = 'Lengkapi bagian luar kurung kalimat untuk memperkuat seruan retoris (''di hadapan ketidakadilan yang nyata ...''):',
    content = '{"options": ["im eigenen Umfeld offensichtlicher", "offensichtliche Ungerechtigkeiten im eigenen Umfeld", "angesichts offensichtlicher Ungerechtigkeiten im eigenen Umfeld", "dass offensichtliche Ungerechtigkeiten"], "translation": "\"Orang tidak boleh berdiam diri di hadapan ketidakadilan yang nyata di lingkungannya sendiri.\"", "sentence_template": "Man darf nicht schweigen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000691';
UPDATE exercises
SET prompt = 'Pilih unsur perbandingan yang mengikuti bentuk komparatif ''flüssiger'' (''lebih mengalir daripada ...''):',
    content = '{"options": ["denn viele Fachaufsätze", "als viele Fachaufsätze", "wie viele Fachaufsätze", "viele Fachaufsätze als"], "translation": "\"Artikel itu terbaca lebih mengalir daripada banyak makalah ilmiah, meskipun membahas tema yang amat kompleks.\"", "sentence_template": "Der Artikel liest sich flüssiger [blank], obwohl er ein hochkomplexes Thema behandelt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000695';
UPDATE exercises
SET prompt = 'Lengkapi posisi sesudah ''hinterlassen'' dengan klausa perbandingan (''daripada yang sempat diduga semua pihak''):',
    content = '{"options": ["dass alle Beteiligten zunächst geahnt hatten", "ob alle Beteiligten zunächst geahnt hatten", "als alle Beteiligten zunächst geahnt hatten", "wie alle Beteiligten zunächst geahnt hatten"], "translation": "Reformasi tersebut meninggalkan jejak yang lebih mendalam daripada yang semula diduga semua pihak terkait.", "sentence_template": "Die Reform hat tiefgreifendere Spuren hinterlassen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000697';
UPDATE exercises
SET prompt = 'Pilih nomina yang melengkapi subjek kalimat (''... dari komentarnya terletak pada''):',
    content = '{"options": ["Untertreibung", "Unterton", "Doppelbödigkeit", "Pointe"], "translation": "Puncak gagasan tajam komentarnya terletak pada fakta bahwa ia membantah para pengkritik dengan kutipan mereka sendiri.", "sentence_template": "Die [blank] seines Kommentars bestand darin, dass er die Kritiker mit ihren eigenen Zitaten widerlegte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000698';
UPDATE exercises
SET prompt = 'Lengkapi verba ''erinnern'' (''mengingatkan pada'') dengan frasa panjang ''an + Akkusativ'' di akhir kalimat:',
    content = '{"options": ["die historische Verantwortung der europäischen Demokratien", "über die historische Verantwortung", "mit der historischen Verantwortung", "an die historische Verantwortung der europäischen Demokratien"], "translation": "Pembicara perempuan itu mengingatkan dengan penuh penekanan akan tanggung jawab historis demokrasi-demokrasi Eropa.", "sentence_template": "Die Rednerin erinnerte eindringlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000699';
UPDATE exercises
SET prompt = 'Pilih kata benda yang bermakna ''makna ganda tersirat'' untuk membuka evaluasi adegan tersebut:',
    content = '{"options": ["Unterton", "Pointe", "Untertreibung", "Doppelbödigkeit"], "translation": "Makna ganda adegan itu baru benar-benar dapat ditangkap pada pembacaan kedua.", "sentence_template": "Die [blank] der Szene wird erst beim zweiten Lesen wirklich fassbar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000703';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan ''sich abfinden'' (''berdamai / menerima pasrah'') dengan frasa panjang ''mit + Dativ'' di belakang:',
    content = '{"options": ["mit dem Verlust der redaktionellen Unabhängigkeit", "über den Verlust der Unabhängigkeit", "den Verlust der redaktionellen Unabhängigkeit", "für den Verlust der Unabhängigkeit"], "translation": "Dia tidak pernah menerima dengan pasrah hilangnya independensi redaksional.", "sentence_template": "Er hat sich niemals abgefunden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000704';
UPDATE exercises
SET prompt = 'Pilih istilah filsafat Jerman untuk ''kedewasaan berpikir secara mandiri'' sesudah ''hin zur'':',
    content = '{"options": ["Vergänglichkeit", "Mündigkeit", "Entfremdung", "Schnelllebigkeit"], "translation": "Immanuel Kant mendefinisikan Pencerahan sebagai keluarnya manusia dari ketidakdewasaan akibat salahnya sendiri menuju kemandirian berpikir.", "sentence_template": "Immanuel Kant definierte Aufklärung als den Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit hin zur [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000705';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''ritme kehidupan serba cepat'' dalam kritikan terhadap era digital:',
    content = '{"options": ["Schnelllebigkeit", "Vergänglichkeit", "Entfremdung", "Mündigkeit"], "translation": "Ritme serba cepat digital dalam keseharian kita nyaris tak menyisakan ruang lagi bagi kontemplasi yang tenang.", "sentence_template": "Die digitale [blank] unseres Alltags lässt kaum noch Raum für ruhige Kontemplation."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000706';
UPDATE exercises
SET prompt = 'Pilih istilah sosiologis untuk ''keterasingan / alienasi'' manusia dari kerja dan komunitasnya:',
    content = '{"options": ["Vergänglichkeit", "Entfremdung", "Mündigkeit", "Zeitgeist"], "translation": "Banyak sosiolog mengamati meningkatnya keterasingan manusia dari pekerjaan dan komunitas mereka sendiri.", "sentence_template": "Viele Soziologen beobachten eine wachsende [blank] der Menschen von ihrer eigenen Arbeit und Gemeinschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000707';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin Akkusativ (''den jeweiligen ...'') yang berarti ''semangat atau kecenderungan zaman'':',
    content = '{"options": ["Mündigkeit", "Zeitgeist", "Entfremdung", "Vergänglichkeit"], "translation": "Arsitektur, mode, dan sastra selalu mencerminkan semangat zaman masing-masing epoknya.", "sentence_template": "Architektur, Mode und Literatur spiegeln stets den jeweiligen [blank] ihrer Epoche wider."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000708';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''kefanaan / sifat sementara manusia'' dalam pembahasan era Barok:',
    content = '{"options": ["Vergänglichkeit", "Zeitgeist", "Mündigkeit", "Schnelllebigkeit"], "translation": "Zaman Barok sangat dipengaruhi oleh kesadaran akan kefanaan manusia.", "sentence_template": "Das Barockzeitalter war tief geprägt vom Bewusstsein der menschlichen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000712';
UPDATE exercises
SET prompt = 'Pilih bentuk kutipan ilmiah orang ke-3 tunggal dari kata kerja ''bringen'' yang berbeda tegas dari bentuk langsung:',
    content = '{"options": ["bringt", "würde bringen", "brachte", "bringe"], "translation": "Penulis tersebut memaparkan bahwa modernitas sekaligus membawa kebebasan dan keterasingan bagi manusia.", "sentence_template": "Der Autor legt dar, die Moderne [blank] den Menschen zugleich Freiheit und Entfremdung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000713';
UPDATE exercises
SET prompt = 'Pilih bentuk modal ragu-ragu untuk menyiratkan jarak skeptis terhadap klaim mutlak si kritikus:',
    content = '{"options": ["könne", "konnte", "könnte", "kann"], "translation": "Kritikus itu mengklaim bahwa teknologi konon dapat memecahkan seluruh persoalan makna seorang diri.", "sentence_template": "Der Kritiker behauptet, die Technik [blank] allein alle Sinnfragen lösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000714';
UPDATE exercises
SET prompt = 'Pilih bentuk kutipan ilmiah orang ke-3 tunggal dari verba ''gehen'' dalam ungkapan ''es geht jemandem um ...'':',
    content = '{"options": ["geht", "ging", "ginge", "gehe"], "translation": "Filsuf itu menulis bahwa baginya bukan soal nostalgia semata, melainkan kemandirian berpikir.", "sentence_template": "Der Philosoph schreibt, es [blank] ihm nicht um bloße Nostalgie, sondern um Mündigkeit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000715';
UPDATE exercises
SET prompt = 'Pilih kata bantu pasif lampau yang menandai laporan netral (''dilaporkan telah dibantah''):',
    content = '{"options": ["wäre", "ist", "sei", "war"], "translation": "Sejarawan tersebut merujuk pada fakta bahwa tafsir ini konon telah dibantah sejak abad ke-19.", "sentence_template": "Der Historiker verweist darauf, diese Deutung [blank] schon im 19. Jahrhundert widerlegt worden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000716';
UPDATE exercises
SET prompt = 'Pilih bentuk pengandaian sintetis berkelas sastra dari kata kerja ''kennen'' tanpa memakai ''würde'':',
    content = '{"options": ["kennte", "kennt", "kenne", "kannte"], "translation": "Seandainya masyarakat hanya mengenal efisiensi semata, niscaya inti kemanusiaannya akan hilang.", "sentence_template": "Wenn die Gesellschaft nur noch Effizienz [blank], ginge ihr menschlicher Kern verloren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000720';
UPDATE exercises
SET prompt = 'Pilih bentuk kutipan ilmiah orang ke-3 tunggal dari ''erzeugen'' dalam laporan pengamatan sosiologis:',
    content = '{"options": ["erzeugt", "erzeugte", "erzeugen", "erzeuge"], "translation": "\"Sosiolog itu mencatat bahwa keterhubungan konstan menghasilkan bentuk-bentuk baru keterasingan.\"", "sentence_template": "Die Soziologin konstatiert, die ständige Erreichbarkeit [blank] neue Formen der Entfremdung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000722';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin Akkusativ (''gegen den ...'') untuk ''semangat zaman'' dalam kritik terhadap klaim muluk komentator:',
    content = '{"options": ["Vergänglichkeit", "Mündigkeit", "Zeitgeist", "Schnelllebigkeit"], "translation": "\"Komentator itu berlagak telah menemukan penawar terhadap semangat zaman yang kehilangan arah.\"", "sentence_template": "Der Kommentator gibt vor, das Rezept gegen den [blank] der Orientierungslosigkeit gefunden zu haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000723';
UPDATE exercises
SET prompt = 'Pilih bentuk kutipan/retoris dari modal ''mögen'' untuk membuka sanggahan halus (''orang mungkin berkeberatan ...''):',
    content = '{"options": ["mag", "möge", "möchte", "mochte"], "translation": "\"Seseorang barangkali menyanggah bahwa cara pandang ini terlalu pesimistis.\"", "sentence_template": "Man [blank] einwenden, diese Sichtweise sei zu pessimistisch."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000727';
UPDATE exercises
SET prompt = 'Pilih bentuk kutipan ilmiah orang ke-3 tunggal dari verba kuat ''halten'' (tanpa umlaut!):',
    content = '{"options": ["hielt", "hielte", "hält", "halte"], "translation": "Filsuf perempuan itu menjelaskan bahwa ia menilai percepatan hidup sehari-hari berisiko bagi demokrasi.", "sentence_template": "Die Philosophin erläutert, sie [blank] die Beschleunigung des Alltags für demokratisch riskant."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000729';
UPDATE exercises
SET prompt = 'Pilih bentuk pengandaian sintetis pembuka kalimat (inversi tanpa ''wenn'') dari ''verfügen über'':',
    content = '{"options": ["Verfüge", "Würde verfügen", "Verfügt", "Verfügte"], "translation": "Seandainya manusia tidak memiliki bahasa, niscaya pemikiran abstrak akan tetap tertutup baginya.", "sentence_template": "[blank] der Mensch nicht über Sprache, bliebe ihm abstraktes Denken verschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000730';
UPDATE exercises
SET prompt = 'Pilih istilah Jerman untuk ''ritme serba cepat'' dalam analisis dunia kerja modern:',
    content = '{"options": ["Mündigkeit", "Vergänglichkeit", "Zeitgeist", "Schnelllebigkeit"], "translation": "Ritme serba cepat dunia kerja modern yang kian meningkat sering menyulitkan ikatan sosial yang mendalam.", "sentence_template": "Die zunehmende [blank] moderner Arbeitswelten erschwert oft tiefgehende soziale Bindungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000731';
UPDATE exercises
SET prompt = 'Pilih bentuk kata bantu pengandaian lampau untuk menandai keraguan tajam terhadap sesumbar pembicara (''katanya telah memecahkan''):',
    content = '{"options": ["habe", "hatte", "hat", "hätte"], "translation": "Pembicara itu sesumbar mengklaim bahwa teorinya konon telah memecahkan seluruh teka-teki sejarah kebudayaan.", "sentence_template": "Der Redner behauptete vollmundig, seine Theorie [blank] sämtliche Rätsel der Kulturgeschichte gelöst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000735';
UPDATE exercises
SET prompt = 'Pilih kata benda kunci filsafat Pencerahan yang bermakna ''kemampuan menilai secara mandiri'':',
    content = '{"options": ["Vergänglichkeit", "Entfremdung", "Mündigkeit", "Schnelllebigkeit"], "translation": "Dalam filsafat, kedewasaan berpikir melambangkan kemampuan memberi penilaian secara merdeka tanpa arahan pihak lain.", "sentence_template": "In der Philosophie steht [blank] für die Fähigkeit, unabhängig von fremder Leitung zu urteilen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000736';
UPDATE exercises
SET prompt = 'Pilih istilah korporat Jerman untuk ''dewan direksi eksekutif'' yang menjalankan operasional AG:',
    content = '{"options": ["Aufsichtsrat", "Tragweite", "Federführung", "Vorstand"], "translation": "Dewan direksi sebuah perseroan terbatas terbuka (AG) Jerman memimpin kegiatan operasional secara bertanggung jawab penuh.", "sentence_template": "Der [blank] einer deutschen Aktiengesellschaft leitet das operative Geschäft eigenverantwortlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000737';
UPDATE exercises
SET prompt = 'Pilih istilah untuk ''dewan komisaris pengawas'' dalam sistem tata kelola dua lapis Jerman:',
    content = '{"options": ["Krisenkommunikation", "Federführung", "Vorstand", "Aufsichtsrat"], "translation": "Dalam tata kelola perusahaan dua tingkat, dewan komisaris mengawasi keputusan strategis dewan direksi.", "sentence_template": "In der dualen Unternehmensverfassung überwacht der [blank] die strategischen Entscheidungen des Vorstands."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000738';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin dalam kolokasi ''die ... übernehmen'' (''memegang kendali koordinasi utama''):',
    content = '{"options": ["Krisenkommunikation", "Aufsichtsrat", "Tragweite", "Federführung"], "translation": "Kementerian Ekonomi mengambil alih koordinasi utama dalam penyelarasan paket infrastruktur baru.", "sentence_template": "Das Wirtschaftsministerium übernimmt die [blank] bei der Koordinierung des neuen Infrastrukturpakets."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000739';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''cakupan dampak jangka panjang'' sesudah ''Die volle'':',
    content = '{"options": ["Federführung", "Tragweite", "Vorstand", "Krisenkommunikation"], "translation": "Cakupan dampak penuh dari keputusan geopolitik ini baru akan terlihat dalam dekade-dekade mendatang.", "sentence_template": "Die volle [blank] dieser geopolitischen Entscheidung wird sich erst in den kommenden Jahrzehnten zeigen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000740';
UPDATE exercises
SET prompt = 'Pilih istilah untuk ''dewan direksi'' yang mendampingi ''Aufsichtsrat'' dalam rapat luar biasa:',
    content = '{"options": ["Federführung", "Krisenkommunikation", "Vorstand", "Tragweite"], "translation": "Pada rapat luar biasa tersebut, dewan direksi dan dewan komisaris berunding mengenai penataan ulang arah strategis.", "sentence_template": "Bei der außerordentlichen Sitzung berieten [blank] und Aufsichtsrat über die strategische Neuausrichtung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000744';
UPDATE exercises
SET prompt = 'Lengkapi pola konsesif generalisasi ''... auch immer'' (''bagaimanapun jalannya perundingan ...''):',
    content = '{"options": ["Ob", "Falls", "Sofern", "Wie"], "translation": "Bagaimanapun jalannya negosiasi tersebut, kami tetap terbuka untuk berdialog.", "sentence_template": "[blank] die Verhandlungen auch immer verlaufen, wir bleiben gesprächsbereit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000745';
UPDATE exercises
SET prompt = 'Pilih kata kerja pembuka klausa konsesif berpola ''... + Subjek + noch so + Adjektiv + sein'' (''betapapun besarnya''):',
    content = '{"options": ["Darf", "Soll", "Kann", "Mag"], "translation": "Betapapun besarnya tekanan pasar saat ini, dewan direksi tetap berpegang teguh pada prinsip-prinsipnya.", "sentence_template": "[blank] der Druck der Märkte noch so groß sein, der Vorstand hält an seinen Prinzipien fest."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000746';
UPDATE exercises
SET prompt = 'Pilih penghubung syarat formal (''dengan syarat / asalkan'') yang meletakkan verba di akhir anak kalimat:',
    content = '{"options": ["wenngleich", "obschon", "wie auch immer", "sofern"], "translation": "Kami mendukung penggabungan usaha tersebut asalkan seluruh lapangan kerja di lokasi pabrik tetap dipertahankan.", "sentence_template": "Wir unterstützen die Fusion, [blank] alle Arbeitsplätze am Standort erhalten bleiben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000747';
UPDATE exercises
SET prompt = 'Pilih penghubung syarat pengecualian (''kecuali jika'') yang diikuti susunan kalimat induk (posisi verb ke-2):',
    content = '{"options": ["sofern", "mag auch", "es sei denn,", "wenngleich"], "translation": "Kontrak diperpanjang secara otomatis, kecuali jika diakhiri sesuai tenggat waktu yang berlaku.", "sentence_template": "Der Vertrag verlängert sich automatisch, [blank] er wird fristgerecht gekündigt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000748';
UPDATE exercises
SET prompt = 'Lengkapi pembuka skenario darurat formal yang bermakna ''sekiranya / bila sampai terjadi bahwa'':',
    content = '{"options": ["Es sei denn, dass", "Mag auch", "Für den Fall, dass", "Wie auch immer"], "translation": "Sekiranya negosiasi mengalami kebuntuan, rencana darurat telah tersedia dan siap dijalankan.", "sentence_template": "[blank] die Verhandlungen scheitern, liegt bereits ein Notfallplan bereit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000752';
UPDATE exercises
SET prompt = 'Pilih kata pembuka klausa konsesif di depan adjektiva (''... umstritten ... auch sein mag''):',
    content = '{"options": ["Wenn", "Ob", "Wie", "So"], "translation": "\"Betapapun kontroversialnya langkah ini pada awalnya, cakupan dampaknya jangka panjang tetap membenarkannya.\"", "sentence_template": "[blank] umstritten die Maßnahme anfangs auch sein mag, ihre langfristige Tragweite rechtfertigt sie."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000754';
UPDATE exercises
SET prompt = 'Pilih kata sambung syarat formal (''asalkan'') untuk menetapkan prasyarat tercapainya kesepakatan diplomatik:',
    content = '{"options": ["sofern", "es sei denn", "obschon", "wie auch immer"], "translation": "\"Kompromi hanya dimungkinkan asalkan kedua delegasi melihat kepentingan inti masing-masing tetap terjaga.\"", "sentence_template": "Ein Kompromiss ist nur möglich, [blank] beide Delegationen ihre Kerninteressen gewahrt sehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000755';
UPDATE exercises
SET prompt = 'Pilih frasa syarat pengecualian (''kecuali jika'') yang diikuti klausa berstruktur V2 (''die Gegenseite bricht ...''):',
    content = '{"options": ["obgleich", "wie auch immer", "es sei denn,", "sofern"], "translation": "\"Kami tidak akan membatalkan aliansi ini, kecuali jika pihak lawan melanggar kesepakatan-kesepakatan pokok.\"", "sentence_template": "Wir werden das Bündnis nicht aufkündigen, [blank] die Gegenseite bricht zentrale Vereinbarungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000759';
UPDATE exercises
SET prompt = 'Pilih kata pembuka depan kata sifat ''hart'' untuk menyatakan ''betapapun kerasnya kritik'':',
    content = '{"options": ["Falls", "Weil", "Ob", "So"], "translation": "Betapapun kerasnya kritik di dewan komisaris, dewan direksi wajib memberikan pertanggungjawaban terbuka.", "sentence_template": "[blank] hart die Kritik im Aufsichtsrat auch ausfallen mag, der Vorstand muss Rede und Antwort stehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000761';
UPDATE exercises
SET prompt = 'Pilih penghubung pengecualian (''kecuali jika'') sebelum klausa utama (''die Hauptversammlung fasst ...''):',
    content = '{"options": ["sofern", "vorausgesetzt", "wenngleich", "es sei denn,"], "translation": "Ketetapan tersebut tetap mengikat, kecuali jika rapat umum pemegang saham mengambil keputusan berlawanan dengan mayoritas dua pertiga.", "sentence_template": "Der Beschluss bleibt bindend, [blank] die Hauptversammlung fasst mit Zweidrittelmehrheit einen gegenteiligen Entschluss."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000762';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''jangkauan dampak'' sesudah ''die volle'':',
    content = '{"options": ["Federführung", "Vorstand", "Tragweite", "Krisenkommunikation"], "translation": "Belum ada pihak terkait yang pada awalnya menangkap sepenuhnya jangkauan dampak putusan tersebut bagi seluruh sektor industri.", "sentence_template": "Kein Beteiligter hatte anfangs die volle [blank] dieses Urteils für die gesamte Branche erfasst."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000763';
UPDATE exercises
SET prompt = 'Pilih kata tanya konsesif depan kata benda jamak ''Argumente'' (''argumen apa pun yang diajukan''):',
    content = '{"options": ["Falls", "Sofern", "Welche", "Ob"], "translation": "Argumen apa pun yang diajukan pihak lawan, posisi hukumnya tetap jelas tidak meragukan.", "sentence_template": "[blank] Argumente die Gegenseite auch immer vorbringt, die Rechtslage bleibt eindeutig."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000767';
UPDATE exercises
SET prompt = 'Pilih kata sambung syarat dengan verba di posisi akhir anak kalimat (''asalkan kemajuan terukur telah tersedia''):',
    content = '{"options": ["obschon", "es sei denn", "sofern", "wie auch immer"], "translation": "Tim perunding hanya akan memperpanjang mandat asalkan hingga akhir bulan sudah ada kemajuan yang dapat dipertanggungjawabkan.", "sentence_template": "Die Verhandlungsgruppe wird das Mandat nur verlängern, [blank] bis Monatsende belastbare Fortschritte vorliegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000768';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''dasar hukum yang sah'' sesudah ''eine eindeutige'':',
    content = '{"options": ["Klausel", "Verschwiegenheitspflicht", "Rechtsgrundlage", "Haftung"], "translation": "Tanpa landasan hukum yang tegas, instansi pemerintah tidak boleh meneruskan data pribadi kepada pihak ketiga.", "sentence_template": "Ohne eine eindeutige [blank] darf die Behörde keine personenbezogenen Daten an Dritte weitergeben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000769';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk ''kewajiban menjaga kerahasiaan'' (NDA) dalam perjanjian kerja sama:',
    content = '{"options": ["Rechtsgrundlage", "Urheberrecht", "Verschwiegenheitspflicht", "Haftung"], "translation": "Di dalam perjanjian kerja sama, kedua mitra menyepakati kewajiban kerahasiaan yang ketat atas data bisnis rahasia.", "sentence_template": "Im Kooperationsvertrag haben beide Partner eine strenge [blank] für vertrauliche Geschäftsdaten vereinbart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000770';
UPDATE exercises
SET prompt = 'Pilih istilah hukum untuk ''klausul / ketentuan khusus'' dalam sebuah kontrak:',
    content = '{"options": ["Klausel", "Rechtsgrundlage", "Urheberrecht", "Haftung"], "translation": "Satu klausul yang tidak jelas di dalam kontrak saja kelak dapat memicu sengketa hukum yang mahal.", "sentence_template": "Eine einzelne unklare [blank] im Vertrag kann später kostspielige Rechtsstreitigkeiten auslösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000771';
UPDATE exercises
SET prompt = 'Pilih nomina netral (''Das ...'') yang melindungi karya tulis, musik, kode perangkat lunak, dan karya ilmiah:',
    content = '{"options": ["Rechtsgrundlage", "Verschwiegenheitspflicht", "Haftung", "Urheberrecht"], "translation": "Hak cipta melindungi karya ciptaan intelektual seperti teks, musik, kode perangkat lunak, dan karya ilmiah.", "sentence_template": "Das [blank] schützt geistige Schöpfungen wie Texte, Musik, Softwarecode und wissenschaftliche Werke."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000772';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''tanggung jawab hukum / liabilitas'' sesudah ''die finanzielle'':',
    content = '{"options": ["Klausel", "Urheberrecht", "Haftung", "Rechtsgrundlage"], "translation": "Siapa yang menanggung liabilitas finansial terhadap pemberi tugas apabila terjadi kerugian?", "sentence_template": "Wer übernimmt im Schadensfall die finanzielle [blank] gegenüber dem Auftraggeber?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000776';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan resmi pengadilan ''etwas ... stellen'' yang berarti ''menyangkal keras / membantah'':',
    content = '{"options": ["in Abrede", "zur Debatte", "in Aussicht", "in Rechnung"], "translation": "Tergugat membantah keras seluruh tuduhan yang diarahkan kepadanya.", "sentence_template": "Der Beklagte stellte sämtliche Vorwürfe entschieden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000777';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan resmi Dativ ''den Bedenken ... tragen'' yang berarti ''memperhitungkan / mengakomodasi keberatan'':',
    content = '{"options": ["Abrede", "Abhilfe", "Rechnung", "Folge"], "translation": "Rancangan undang-undang baru tersebut mengakomodasi kekhawatiran para pegiat perlindungan data.", "sentence_template": "Der neue Gesetzentwurf trägt den Bedenken der Datenschützer [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000778';
UPDATE exercises
SET prompt = 'Pilih frasa resmi sebelum ''erwachsen'' yang menyatakan putusan pengadilan telah berkekuatan hukum tetap:',
    content = '{"options": ["in Abrede", "in Anspruch", "in Rechtskraft", "in Betracht"], "translation": "Putusan pengadilan tersebut telah berkekuatan hukum tetap setelah tenggat pengajuan banding berakhir.", "sentence_template": "Das Gerichtsurteil ist nach Ablauf der Frist [blank] erwachsen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000779';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi hukum ''Rechtsschutz ...'' (''menempuh atau menggunakan perlindungan hukum''):',
    content = '{"options": ["in Abrede stellen", "Rechnung tragen", "Folge leisten", "in Anspruch nehmen"], "translation": "Pemegang lisensi dapat menempuh perlindungan hukum di pengadilan apabila terjadi sengketa.", "sentence_template": "Der Lizenznehmer kann im Streitfall gerichtlichen Rechtsschutz [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000780';
UPDATE exercises
SET prompt = 'Lengkapi antonim resmi dari ''in Kraft treten'' yang berarti aturan lama tidak berlaku lagi:',
    content = '{"options": ["in Abrede", "zur Debatte", "in Mitleidenschaft", "außer Kraft"], "translation": "Seiring mulai berlakunya aturan baru, peraturan lama dinyatakan tidak berlaku lagi.", "sentence_template": "Mit dem Inkrafttreten der Neuregelung tritt die alte Verordnung [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000784';
UPDATE exercises
SET prompt = 'Pilih istilah hukum feminin yang tepat untuk ''klausul'' kontrak yang dapat merugikan pelanggan:',
    content = '{"options": ["Klausel", "Verschwiegenheitspflicht", "Rechtsgrundlage", "Haftung"], "translation": "\"Klausul ini merugikan pelanggan secara tidak patut sehingga tidak sah secara hukum.\"", "sentence_template": "Diese [blank] benachteiligt den Kunden unangemessen und ist daher rechtlich unwirksam."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000786';
UPDATE exercises
SET prompt = 'Pilih nomina netral sesudah ''Ein modernes'' untuk hukum yang melindungi kreator sekaligus riset ilmiah:',
    content = '{"options": ["Urheberrecht", "Klausel", "Haftung", "Rechtsgrundlage"], "translation": "\"Hukum hak cipta yang modern harus mengakomodasi kepentingan para kreator sekaligus dunia ilmu pengetahuan.\"", "sentence_template": "Ein modernes [blank] muss sowohl den Interessen der Kreativen als auch der Wissenschaft Rechnung tragen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000787';
UPDATE exercises
SET prompt = 'Pilih istilah feminin dalam frasa ''etwas in Zweifel ziehen'' (''mempertanyakan keabsahan landasan hukum''):',
    content = '{"options": ["Haftung", "Verschwiegenheitspflicht", "Klausel", "Rechtsgrundlage"], "translation": "\"Pihak pembela mempertanyakan keabsahan landasan hukum dari keseluruhan tindakan tersebut.\"", "sentence_template": "Die Verteidigung zog die [blank] der gesamten Maßnahme in Zweifel."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000791';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan resmi ''kategorisch ... stellen'' (''menyangkal secara mutlak keterlibatan''):',
    content = '{"options": ["Rechnung", "zur Verfügung", "außer Kraft", "in Abrede"], "translation": "Korporasi tersebut menyangkal secara mutlak keterlibatan apa pun dalam persekongkolan harga.", "sentence_template": "Der Konzern stellte jede Beteiligung an den Preisabsprachen kategorisch [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000793';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan formal ''dem Schutz ... in vollem Umfang ... tragen'' (''mengakomodasi penuh''):',
    content = '{"options": ["Folge", "Abhilfe", "Abrede", "Rechnung"], "translation": "Putusan tersebut sepenuhnya mengakomodasi perlindungan terhadap kekayaan intelektual.", "sentence_template": "Das Urteil trägt dem Schutz des geistigen Eigentums in vollem Umfang [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000794';
UPDATE exercises
SET prompt = 'Pilih nomina feminin untuk ''liabilitas / tanggung jawab hukum tak terbatas'':',
    content = '{"options": ["Klausel", "Urheberrecht", "Haftung", "Rechtsgrundlage"], "translation": "Liabilitas tak terbatas akan mengancam kelangsungan hidup banyak pemasok skala menengah.", "sentence_template": "Eine unbegrenzte [blank] würde viele mittelständische Zulieferer existenziell gefährden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000795';
UPDATE exercises
SET prompt = 'Pilih kata benda yang dirujuk oleh frasa ''die riskante ... streichen zu lassen'':',
    content = '{"options": ["Klausel", "Rechtsgrundlage", "Verschwiegenheitspflicht", "Haftung"], "translation": "Penasihat hukum menasihati kami agar meminta klausul yang berisiko itu dicoret sebelum penandatanganan.", "sentence_template": "Der Rechtsbeistand riet uns, die riskante [blank] vor der Unterzeichnung streichen zu lassen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000799';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan resmi ''einen Rechtsstreit ... bringen'' (''menuntaskan sengketa melalui perdamaian''):',
    content = '{"options": ["zum Abschluss", "außer Kraft", "in Zweifel", "in Abrede"], "translation": "Otoritas tersebut akhirnya menuntaskan sengketa hukum bertahun-tahun itu melalui kesepakatan damai.", "sentence_template": "Die Behörde brachte den jahrelangen Rechtsstreit schließlich durch einen Vergleich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000800';
UPDATE exercises
SET prompt = 'Pilih idiom politik-eksekutif yang berarti ''penentu akhir keseimbangan suara/keputusan'':',
    content = '{"options": ["das Zünglein an der Waage", "die Abrede", "der Kürzere", "die Rechnung"], "translation": "Dalam pemungutan suara yang menentukan itu, fraksi kecil tersebut berpeluang menjadi penentu akhir keseimbangan.", "sentence_template": "In der entscheidenden Abstimmung könnte die kleine Fraktion [blank] sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000801';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan idiomatik sebelum ''zu messen'' untuk tuduhan ''menerapkan standar ganda'':',
    content = '{"options": ["mit zweierlei Maß", "in Abrede", "den Kürzeren", "an der Waage"], "translation": "Para pengkritik menuding komite tersebut menerapkan standar ganda dalam pemberian kontrak pengadaan.", "sentence_template": "Kritiker werfen dem Gremium vor, bei der Vergabe der Aufträge [blank] zu messen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000802';
UPDATE exercises
SET prompt = 'Pilih frasa infinitif berpartikel ''zu'' yang bermakna ''berada di pihak yang kalah/dirugikan'':',
    content = '{"options": ["in Abrede zu stellen", "mit zweierlei Maß zu messen", "den Kürzeren zu ziehen", "Rechnung zu tragen"], "translation": "Tanpa posisi tawar yang solid, negara-negara anggota yang lebih kecil berisiko berada di pihak yang dirugikan.", "sentence_template": "Ohne eine geschlossene Verhandlungsposition drohen kleinere Mitgliedstaaten [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000803';
UPDATE exercises
SET prompt = 'Pilih idiom berlawanan dengan ''memperlakukan semua pihak setara'' (''menerapkan standar ganda''):',
    content = '{"options": ["den Kürzeren ziehen", "Rechnung tragen", "mit zweierlei Maß messen", "in Abrede stellen"], "translation": "Seorang mediator yang kredibel tidak boleh pernah menerapkan standar ganda, melainkan harus memperlakukan seluruh pihak secara adil.", "sentence_template": "Ein glaubwürdiger Mediator darf niemals [blank], sondern muss alle Parteien gleich behandeln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000804';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan formal dengan verba depan ''stellt ...'' untuk ''menyangkal / membantah arti strategis'':',
    content = '{"options": ["in Abrede", "mit zweierlei Maß", "den Kürzeren", "an der Waage"], "translation": "Tak seorang analis yang serius pun menyangkal makna strategis kawasan tersebut.", "sentence_template": "Kein ernstzunehmender Analyst stellt die strategische Bedeutung dieser Region [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000808';
UPDATE exercises
SET prompt = 'Pilih frasa Partizip II pasif yang sesubjek dengan ''der Konzern'' (''karena dikejutkan oleh tuntutan pihak lawan''):',
    content = '{"options": ["Von den Forderungen der Gegenseite überrumpelnd", "Überrumpelt von den Forderungen, zog der Konzern sich", "Nachdem von den Forderungen überrumpelt", "Von den Forderungen der Gegenseite überrumpelt"], "translation": "Dikejutkan oleh tuntutan pihak lawan, korporasi itu secara mengejutkan menarik diri dari perundingan.", "sentence_template": "[blank], zog sich der Konzern überraschend aus den Gesprächen zurück."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000809';
UPDATE exercises
SET prompt = 'Pilih frasa Partizip I aktif simultan tanpa akhiran deklinasi (''sambil menguasai penuh angka-angka utama di kepala''):',
    content = '{"options": ["Im Kopf behaltende die wichtigsten Zahlen", "Die wichtigsten Zahlen souverän im Kopf behalten", "Die wichtigsten Zahlen souverän im Kopf behaltend", "Als die wichtigsten Zahlen behaltend"], "translation": "Sambil terus menguasai angka-angka paling penting di luar kepala dengan penuh wibawa, ketua tim perunding memasuki ruang konferensi.", "sentence_template": "[blank], betrat die Verhandlungsführerin den Konferenzsaal."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000810';
UPDATE exercises
SET prompt = 'Pilih konstruksi absolut (objek Akkusativ + Partizip II) yang memadatkan makna ''setelah semua risiko ditimbang cermat'':',
    content = '{"options": ["Alle Risiken sorgfältig abgewogen", "Abgewogen alle Risiken sorgfältig", "Nachdem alle Risiken abgewogen", "Alle Risiken sorgfältig abwägend"], "translation": "Setelah seluruh risiko ditimbang secara cermat, dewan komisaris akhirnya menyetujui rancangan tersebut.", "sentence_template": "[blank], stimmte der Aufsichtsrat dem Entwurf schließlich zu."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000811';
UPDATE exercises
SET prompt = 'Pilih frasa partisip singkat bermakna syarat (''apabila diterapkan dengan tepat''):',
    content = '{"options": ["Richtig umgesetzt", "Umgesetzt richtig", "Richtig umzusetzen", "Richtig umsetzend"], "translation": "Apabila diterapkan secara tepat, aliansi baru tersebut menjanjikan efek sinergi yang signifikan.", "sentence_template": "[blank], verspricht die neue Allianz erhebliche Synergieeffekte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000812';
UPDATE exercises
SET prompt = 'Pilih frasa Partizip II bernuansa konsesif yang sepadan dengan ''meskipun dikritik tajam'':',
    content = '{"options": ["Heftig kritisiert", "Kritisierend heftig", "Heftig kritisierend", "Zu kritisieren"], "translation": "Meskipun dikritik tajam, diplomat itu tidak sedetik pun kehilangan ketenangannya.", "sentence_template": "[blank], verlor der Diplomat keinen Augenblick seine Gelassenheit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000816';
UPDATE exercises
SET prompt = 'Pilih frasa pembuka ringkas berbasis Partizip II untuk ''jika ditinjau secara keseluruhan'':',
    content = '{"options": ["Alles in allem betrachtet", "Betrachtend alles in allem", "Alles in allem zu betrachten", "Alles in allem betrachtend"], "translation": "\"Jika ditinjau secara keseluruhan, kontrak tersebut menawarkan dasar perundingan yang solid bagi kedua pihak.\"", "sentence_template": "[blank], bietet der Vertrag beiden Seiten eine solide Verhandlungsgrundlage."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000818';
UPDATE exercises
SET prompt = 'Lengkapi idiom bersama ''ziehen'' yang bermakna ''kalah / dirugikan'' dalam persaingan tender:',
    content = '{"options": ["das Zünglein", "die Rechnung", "den Kürzeren", "die Abrede"], "translation": "\"Dalam persaingan langsung melawan korporasi besar, perusahaan rintisan kerap berada di pihak yang dirugikan pada tender publik.\"", "sentence_template": "Im direkten Vergleich mit Großkonzernen ziehen Start-ups bei öffentlichen Ausschreibungen oft [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000819';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan ''zum ... werden'' untuk aktor yang menjadi penentu keseimbangan suara mayoritas:',
    content = '{"options": ["zweierlei Maß", "Inkrafttreten", "Kürzeren", "Zünglein an der Waage"], "translation": "\"Dalam tarik-menarik sengit memperebutkan suara mayoritas, seorang anggota parlemen independen menjadi penentu akhir keseimbangan.\"", "sentence_template": "In dem zähen Ringen um die Mehrheit wurde eine unabhängige Abgeordnete zum [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000823';
UPDATE exercises
SET prompt = 'Pilih frasa Partizip II yang sepadan dengan ''karena berfokus sungguh-sungguh pada satu solusi'':',
    content = '{"options": ["Auf eine Lösung bedenkend", "Auf eine Lösung bedacht", "Zu bedenken auf eine Lösung", "Bedenkend auf eine Lösung"], "translation": "Dengan bertekad mencari solusi, kedua delegasi kembali ke meja perundingan keesokan paginya.", "sentence_template": "[blank], kehrten beide Delegationen am nächsten Morgen an den Verhandlungstisch zurück."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000825';
UPDATE exercises
SET prompt = 'Pilih frasa partisip kondisional pasif (''apabila dimoderasi secara bijak''):',
    content = '{"options": ["Klug zu moderieren", "Moderierend klug", "Klug moderiert", "Klug moderierend"], "translation": "Apabila dimoderasi secara bijak, konflik tersebut masih dapat diselesaikan sebelum jadwal persidangan.", "sentence_template": "[blank], lässt sich der Konflikt noch vor dem Gerichtstermin beilegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000826';
UPDATE exercises
SET prompt = 'Lengkapi idiom di depan ''zu messen'' untuk tuduhan ''menerapkan standar ganda'' dalam pembagian subsidi:',
    content = '{"options": ["mit zweierlei Maß", "an der Waage", "den Kürzeren", "in Abrede"], "translation": "Pihak oposisi menuding pemerintah menerapkan standar ganda dalam penyaluran subsidi.", "sentence_template": "Die Opposition warf der Regierung vor, bei der Subventionsvergabe [blank] zu messen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000827';
UPDATE exercises
SET prompt = 'Pilih idiom politik untuk ''penentu akhir keseimbangan suara'' yang membentuk objek langsung bagi ''bildeten'':',
    content = '{"options": ["die Abrede", "das Zünglein an der Waage", "den Kürzeren", "zweierlei Maß"], "translation": "Mengingat selisih suara yang tipis, para pemilih lewat pos pada akhirnya menjadi penentu keseimbangan.", "sentence_template": "Angesichts des knappen Ergebnisses bildeten die Briefwähler schließlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000831';
UPDATE exercises
SET prompt = 'Pilih ungkapan partisip lepas berpasangan dengan ''bila ditinjau secara objektif'':',
    content = '{"options": ["Objektiv betrachtend", "Objektiv betrachtet", "Objektiv zu betrachten", "Betrachtend objektiv"], "translation": "Bila ditinjau secara objektif, keunggulan struktural kerja sama itu jelas jauh melampaui risikonya.", "sentence_template": "[blank], überwiegen die strukturellen Vorteile der Kooperation deutlich gegenüber den Risiken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000832';

-- 5. Deduplicate tokens in 3 sentence_builder exercises
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["wahr.", "mehr", "Fänden wir", "Ruhe,", "klarer", "wir", "nähmen", "die", "Welt"], "target_translation": "Seandainya kita memiliki lebih banyak ketenangan, kita akan melihat dunia lebih jernih."}'::jsonb,
    correct_answer = '["Fänden wir", "mehr", "Ruhe,", "nähmen", "wir", "die", "Welt", "klarer", "wahr."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000724';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["besonnen", "schwierig", "So", "mag,", "auch", "sein", "die Lage", "muss", "die Krisenkommunikation", "bleiben."], "target_translation": "Betapapun sulitnya situasinya, komunikasi krisis harus tetap tenang."}'::jsonb,
    correct_answer = '["So", "schwierig", "die Lage", "auch", "sein", "mag,", "die Krisenkommunikation", "muss", "besonnen", "bleiben."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000750';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["Wer", "auch immer", "tragen.", "die Verantwortung", "für das", "muss", "übernimmt,", "die Federführung", "Ergebnis"], "target_translation": "Siapa pun yang memegang koordinasi utama harus bertanggung jawab atas hasilnya."}'::jsonb,
    correct_answer = '["Wer", "auch immer", "die Federführung", "übernimmt,", "muss", "die Verantwortung", "für das", "Ergebnis", "tragen."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000756';
UPDATE exercises
SET content = '{"romaji": "Hochdeutsch (B2–C2)", "tokens": ["in der", "erwies", "an der Waage.", "Zünglein", "Koalition", "das", "als", "sich", "Partei", "Die", "kleine"], "target_translation": "Partai kecil itu terbukti menjadi penentu akhir keseimbangan dalam koalisi."}'::jsonb,
    correct_answer = '["Die", "kleine", "Partei", "erwies", "sich", "in der", "Koalition", "als", "das", "Zünglein", "an der Waage."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000806';

COMMIT;
