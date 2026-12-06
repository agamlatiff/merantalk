-- Migration 000078: Deep alignment & bug fixes for German B2 Stage 2 (Units 6-10 + Unit 99)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for Units 6-10 + Unit 99
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 21 lessons
--   3. Contextual listening prompts eliminating U6 L3 duplicate_exercise_in_lesson
--   4. Clean fill_blank prompts, pure-German sentence_template, full Indonesian translations, and U10 L2 #6 target_translation fix
BEGIN;

-- 1. Goal-based Unit headers (Units 6-10 + Unit 99)
UPDATE units
SET title = 'Ungkapan Resmi & Dugaan Modal Kerja',
    description = 'Kolokasi kata kerja dan nomina resmi yang sering diuji dalam Goethe B2 serta dunia kerja. Pelajari cara menyatakan tingkat keyakinan, dugaan logis, maupun klaim pihak lain dengan tepat.'
WHERE id = 'd5000001-0000-4000-8000-000000000006';

UPDATE units
SET title = 'Idiom Kerja & Alur Sebab-Akibat',
    description = 'Idiom khas Jerman yang sering muncul dalam rapat bisnis, berita, dan diskusi profesional. Pelajari cara merangkai alasan, akibat langsung, dan tujuan antarkalimat secara padu.'
WHERE id = 'd5000001-0000-4000-8000-000000000007';

UPDATE units
SET title = 'Sains, Energi & Ungkapan Administrasi',
    description = 'Kosakata bacaan populer tentang transisi energi (Energiewende), iklim, dan riset ilmiah di Jerman. Pelajari pasangan kata kerja dan nomina baku ala laporan kebijakan dan jurnalistik.'
WHERE id = 'd5000001-0000-4000-8000-000000000008';

UPDATE units
SET title = 'Ekonomi, Sosial & Korelasi Bertingkat',
    description = 'Kosakata artikel berita ekonomi, pasar tenaga kerja, dan pendidikan Jerman. Pelajari cara menyatakan hubungan korelasi bertingkat dan perbandingan setara maupun tidak setara.'
WHERE id = 'd5000001-0000-4000-8000-000000000009';

UPDATE units
SET title = 'Argumen Esai & Syarat Formal Bisnis',
    description = 'Kata penghubung argumen terstruktur untuk esai forum dan diskusi ujian Goethe B2. Pelajari pengandaian formal tanpa kata sambung serta perbandingan imajiner dalam surat resmi.'
WHERE id = 'd5000001-0000-4000-8000-000000000010';

UPDATE units
SET title = 'Simulasi Kesiapan Sertifikasi Goethe B2',
    description = 'Evaluasi menyeluruh 4 pilar (Lesen, Hören, Schreiben, Sprechen) untuk mengukur kesiapan sertifikasi Goethe-Zertifikat B2.'
WHERE id = 'd5000001-0000-4000-8000-000000000011';

-- 2. Goal-based Lesson titles & matching short_title (Units 6-10 + Unit 99, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Kolokasi Resmi Dunia Kerja & Kebijakan', short_title = 'Kolokasi Resmi Dunia Kerja & Kebijakan' WHERE id = 'd5100001-0000-4000-8000-000000000021';
UPDATE lessons SET title = 'Bedakan Dugaan Pasti, Rumor & Klaim', short_title = 'Bedakan Dugaan Pasti, Rumor & Klaim' WHERE id = 'd5100001-0000-4000-8000-000000000022';
UPDATE lessons SET title = 'Debat Kebijakan dengan Kalimat Resmi', short_title = 'Debat Kebijakan dengan Kalimat Resmi' WHERE id = 'd5100001-0000-4000-8000-000000000023';
UPDATE lessons SET title = 'Siap Pakai Kolokasi & Dugaan B2', short_title = 'Siap Pakai Kolokasi & Dugaan B2' WHERE id = 'd5100001-0000-4000-8000-000000000024';
UPDATE lessons SET title = 'Idiom Populer Rapat & Bisnis Jerman', short_title = 'Idiom Populer Rapat & Bisnis Jerman' WHERE id = 'd5100001-0000-4000-8000-000000000025';
UPDATE lessons SET title = 'Hubungkan Alasan, Akibat & Tujuan', short_title = 'Hubungkan Alasan, Akibat & Tujuan' WHERE id = 'd5100001-0000-4000-8000-000000000026';
UPDATE lessons SET title = 'Diskusi Solusi dengan Idiom & Alasan', short_title = 'Diskusi Solusi dengan Idiom & Alasan' WHERE id = 'd5100001-0000-4000-8000-000000000027';
UPDATE lessons SET title = 'Siap Rangkai Idiom & Sebab-Akibat', short_title = 'Siap Rangkai Idiom & Sebab-Akibat' WHERE id = 'd5100001-0000-4000-8000-000000000028';
UPDATE lessons SET title = 'Istilah Transisi Energi, Iklim & Riset', short_title = 'Istilah Transisi Energi, Iklim & Riset' WHERE id = 'd5100001-0000-4000-8000-000000000029';
UPDATE lessons SET title = 'Rangkai Kolokasi Baku Laporan Resmi', short_title = 'Rangkai Kolokasi Baku Laporan Resmi' WHERE id = 'd5100001-0000-4000-8000-000000000030';
UPDATE lessons SET title = 'Bahas Energi Hijau dengan Gaya Resmi', short_title = 'Bahas Energi Hijau dengan Gaya Resmi' WHERE id = 'd5100001-0000-4000-8000-000000000031';
UPDATE lessons SET title = 'Siap Bahas Riset & Ekologi Goethe B2', short_title = 'Siap Bahas Riset & Ekologi Goethe B2' WHERE id = 'd5100001-0000-4000-8000-000000000032';
UPDATE lessons SET title = 'Isu Tenaga Kerja, Ekonomi & Pendidikan', short_title = 'Isu Tenaga Kerja, Ekonomi & Pendidikan' WHERE id = 'd5100001-0000-4000-8000-000000000033';
UPDATE lessons SET title = 'Bandingkan Tren: Semakin ..., Semakin ...', short_title = 'Bandingkan Tren: Semakin ..., Semakin ...' WHERE id = 'd5100001-0000-4000-8000-000000000034';
UPDATE lessons SET title = 'Analisis Tren Ekonomi & Sosial Jerman', short_title = 'Analisis Tren Ekonomi & Sosial Jerman' WHERE id = 'd5100001-0000-4000-8000-000000000035';
UPDATE lessons SET title = 'Siap Analisis Ekonomi & Tren B2', short_title = 'Siap Analisis Ekonomi & Tren B2' WHERE id = 'd5100001-0000-4000-8000-000000000036';
UPDATE lessons SET title = 'Transisi Argumen Esai & Diskusi B2', short_title = 'Transisi Argumen Esai & Diskusi B2' WHERE id = 'd5100001-0000-4000-8000-000000000037';
UPDATE lessons SET title = 'Susun Syarat Formal & Kesan Imajiner', short_title = 'Susun Syarat Formal & Kesan Imajiner' WHERE id = 'd5100001-0000-4000-8000-000000000038';
UPDATE lessons SET title = 'Tulis Esai & Surat Resmi Goethe B2', short_title = 'Tulis Esai & Surat Resmi Goethe B2' WHERE id = 'd5100001-0000-4000-8000-000000000039';
UPDATE lessons SET title = 'Siap Tulis Argumen & Surat Resmi B2', short_title = 'Siap Tulis Argumen & Surat Resmi B2' WHERE id = 'd5100001-0000-4000-8000-000000000040';
UPDATE lessons SET title = 'Simulasi Kesiapan Bahasa Jerman B2', short_title = 'Simulasi Kesiapan Bahasa Jerman B2' WHERE id = 'd5100001-0000-4000-8000-000000000041';

-- 3. Unique contextual listening prompts (U6-U99, resolving U6 L3 duplicate_exercise_in_lesson)
UPDATE exercises SET prompt = 'Dengarkan pernyataan mengenai kritik asosiasi terhadap pemotongan anggaran pendidikan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000165';
UPDATE exercises SET prompt = 'Dengarkan laporan mengenai kesaksian yang meragukan terkait suatu insiden berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000173';
UPDATE exercises SET prompt = 'Dengarkan kutipan laporan media mengenai peraturan yang kabarnya segera berlaku berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000177';
UPDATE exercises SET prompt = 'Dengarkan bantahan logis mengenai penyusunan laporan mingguan rekan kerja berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000182';
UPDATE exercises SET prompt = 'Dengarkan perkiraan mengenai reaksi dewan pekerja terhadap usulan baru berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000188';
UPDATE exercises SET prompt = 'Dengarkan saran kerja sama dalam tim internasional berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000197';
UPDATE exercises SET prompt = 'Dengarkan keterangan mengenai konsekuensi pembengkakan anggaran tim berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000205';
UPDATE exercises SET prompt = 'Dengarkan pernyataan moderator rapat untuk merangkum argumen utama berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000209';
UPDATE exercises SET prompt = 'Dengarkan peringatan tentang perlunya menetapkan tenggat yang jelas berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000214';
UPDATE exercises SET prompt = 'Dengarkan penjelasan tentang dampak penyederhanaan alur layanan bagi pelanggan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000220';
UPDATE exercises SET prompt = 'Dengarkan fakta mengenai porsi energi terbarukan dalam konsumsi listrik Jerman berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000229';
UPDATE exercises SET prompt = 'Dengarkan informasi mengenai pemanfaatan subsidi pemerintah untuk pompa panas berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000237';
UPDATE exercises SET prompt = 'Dengarkan pendapat mengenai aspek sosial dalam debat transisi energi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000241';
UPDATE exercises SET prompt = 'Dengarkan kesimpulan mengenai kolaborasi riset, ekonomi, dan politik berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000246';
UPDATE exercises SET prompt = 'Dengarkan laporan mengenai kontribusi pengembangan energi terbarukan di tingkat daerah berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000252';
UPDATE exercises SET prompt = 'Dengarkan pernyataan tentang ketergantungan ekonomi terhadap tenaga kerja terampil berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000261';
UPDATE exercises SET prompt = 'Dengarkan pengamatan mengenai hubungan biaya hidup dan pencarian tempat tinggal mahasiswa berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000269';
UPDATE exercises SET prompt = 'Dengarkan opini tentang dampak perubahan demografi terhadap kekurangan tenaga ahli berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000273';
UPDATE exercises SET prompt = 'Dengarkan ulasan dua sisi mengenai peluang dan tuntutan digitalisasi dunia kerja berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000278';
UPDATE exercises SET prompt = 'Dengarkan penjelasan tentang hubungan kerja sama sekolah-perusahaan dan masuk kerja pemuda berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000284';
UPDATE exercises SET prompt = 'Dengarkan argumen mengenai pertumbuhan mobil listrik dan kebutuhan stasiun pengisian berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000293';
UPDATE exercises SET prompt = 'Dengarkan kalimat korespondensi bisnis mengenai antisipasi keterlambatan jadwal kirim berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000301';
UPDATE exercises SET prompt = 'Dengarkan pernyataan penyeimbang pro dan kontra dalam penutup argumen Goethe B2 berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000305';
UPDATE exercises SET prompt = 'Dengarkan argumen tambahan mengenai dampak kebijakan terhadap keluarga muda berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000310';
UPDATE exercises SET prompt = 'Dengarkan komentar kritis mengenai kesan yang terlalu optimistis terhadap sebuah reformasi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000316';
UPDATE exercises SET prompt = 'Simulasi Hören Goethe B2 (1/2): Dengarkan pernyataan narasumber tentang kompetensi digital di sekolah dasar berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000331';
UPDATE exercises SET prompt = 'Simulasi Hören Goethe B2 (2/2): Dengarkan berita pasar kerja tentang perekrutan talenta lintas bidang (Quereinsteiger) berikut:' WHERE id = 'd5200001-0000-4000-8000-000000000332';

-- 4. Fill-blank clean prompts, pure-German sentence_template & full Indonesian translations
UPDATE exercises
SET prompt = 'Pilih kolokasi kata kerja-nomina baku yang bermakna ''mempertimbangkan dengan serius'':',
    content = '{"options": ["in Kraft treten", "Stellung nehmen zu", "in Betracht ziehen", "Kritik üben an"], "translation": "Mengingat biaya yang tinggi, sebaiknya kita juga mempertimbangkan alternatif yang lebih terjangkau.", "sentence_template": "Angesichts der hohen Kosten sollten wir auch günstigere Alternativen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000161';
UPDATE exercises
SET prompt = 'Pilih kolokasi resmi yang menyatakan suatu peraturan ''mulai berlaku'':',
    content = '{"options": ["zur Sprache bringen", "Stellung nehmen zu", "in Kraft treten", "in Betracht ziehen"], "translation": "Peraturan perlindungan data yang baru akan mulai berlaku pada tanggal satu Juli.", "sentence_template": "Die neue Datenschutzverordnung wird am ersten Juli [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000162';
UPDATE exercises
SET prompt = 'Pilih ungkapan resmi yang berarti ''mengangkat topik ke dalam pembahasan rapat'':',
    content = '{"options": ["zur Sprache bringen", "in Betracht ziehen", "in Kraft treten", "Kritik üben an"], "translation": "Saya ingin mengangkat poin sensitif ini secara terbuka dalam rapat hari ini.", "sentence_template": "Ich möchte diesen sensiblen Punkt heute im Meeting offen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000163';
UPDATE exercises
SET prompt = 'Pilih kolokasi formal yang tepat untuk ''memberikan tanggapan atau sikap resmi'':',
    content = '{"options": ["in Kraft treten", "in Betracht ziehen", "zur Sprache bringen", "Stellung nehmen"], "translation": "Juru bicara pers tersebut awalnya tidak ingin memberikan tanggapan resmi atas tuduhan itu.", "sentence_template": "Der Pressesprecher wollte zunächst nicht zu den Vorwürfen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000164';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi dengan kata benda dan preposisi yang berpasangan dengan verba ''geübt'' (''mengkritik''):',
    content = '{"options": ["Stellung zu", "Betracht in", "Sprache zur", "Kritik an"], "translation": "Mengapa banyak pakar melontarkan kritik terhadap rancangan peraturan baru tersebut?", "sentence_template": "Warum haben viele Fachleute [blank] dem neuen Entwurf geübt?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000168';
UPDATE exercises
SET prompt = 'Pilih modal kerja subjektif yang menyatakan dugaan logis hampir pasti (~95%):',
    content = '{"options": ["muss", "könnte", "will", "dürfte"], "translation": "Lampu di kantor masih menyala — pimpinan pasti masih berada di sana.", "sentence_template": "Das Licht im Büro brennt noch — die Chefin [blank] noch da sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000169';
UPDATE exercises
SET prompt = 'Pilih bentuk Konjunktiv II yang menyatakan perkiraan cukup kuat (''kemungkinan besar'', ~75%):',
    content = '{"options": ["dürfte", "will", "soll", "muss"], "translation": "Kontrak baru tersebut kemungkinan besar sudah akan selesai besok.", "sentence_template": "Der neue Vertrag [blank] bis morgen fertig sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000170';
UPDATE exercises
SET prompt = 'Pilih modal kerja untuk menyampaikan kabar atau laporan dari pihak lain (''katanya / kabarnya''):',
    content = '{"options": ["soll", "muss", "will", "kann"], "translation": "Perusahaan tersebut kabarnya akan segera membuka lokasi baru di Berlin.", "sentence_template": "Das Unternehmen [blank] demnächst einen neuen Standort in Berlin eröffnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000171';
UPDATE exercises
SET prompt = 'Pilih modal kerja yang menandakan klaim dari subjek sendiri dengan nada skeptis pembicara:',
    content = '{"options": ["muss", "dürfte", "soll", "will"], "translation": "Pelamar itu mengklaim dirinya telah bekerja selama lima tahun di Swiss.", "sentence_template": "Der Bewerber [blank] fünf Jahre in der Schweiz gearbeitet haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000172';
UPDATE exercises
SET prompt = 'Pilih modal kerja subjektif yang menunjukkan kemungkinan terbuka (~50%, ''mungkin saja''):',
    content = '{"options": ["könnte", "soll", "will", "muss"], "translation": "Kesalahan tersebut mungkin saja terjadi pada saat transfer data terakhir.", "sentence_template": "Der Fehler [blank] bei der letzten Datenübertragung entstanden sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000176';
UPDATE exercises
SET prompt = 'Lengkapi kutipan diskusi analisis berikut dengan modal dugaan pasti pada masa lalu:',
    content = '{"options": ["soll", "darf", "will", "muss"], "translation": "\"Itu pasti merupakan sebuah kesalahpahaman — catatan saya tidak bermaksud demikian.\"", "sentence_template": "''Das [blank] ein Missverständnis gewesen sein — so war mein Hinweis nicht gemeint.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000178';
UPDATE exercises
SET prompt = 'Pilih kolokasi formal untuk mengangkat isu kepegawaian dalam rapat:',
    content = '{"options": ["in Kraft treten", "zur Sprache bringen", "Stellung nehmen", "Kritik üben"], "translation": "\"Saya ingin mengangkat situasi kepegawaian ke dalam pembahasan rapat.\"", "sentence_template": "''Ich würde gern noch die personelle Lage [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000179';
UPDATE exercises
SET prompt = 'Pilih modal kerja yang menyatakan kemungkinan terbuka ketika menimbang opsi di rapat:',
    content = '{"options": ["will", "soll", "darf", "könnte"], "translation": "\"Pemindahan lokasi produksi sangat bisa dipertimbangkan sebagai salah satu opsi.\"", "sentence_template": "''Eine Verlagerung der Produktion [blank] durchaus in Betracht gezogen werden.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000183';
UPDATE exercises
SET prompt = 'Pilih modal subjektif yang mengungkapkan kesimpulan logis hampir pasti tentang kejadian lampau:',
    content = '{"options": ["will", "muss", "kann", "soll"], "translation": "Dia benar-benar kelelahan — negosiasi tadi pasti sangat menguras tenaga.", "sentence_template": "Sie ist völlig erschöpft — die Verhandlung [blank] sehr anstrengend gewesen sein."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000185';
UPDATE exercises
SET prompt = 'Pilih modal subjektif untuk melaporkan klaim pembelaan diri seseorang yang diragukan kebenarannya:',
    content = '{"options": ["will", "kann", "muss", "dürfte"], "translation": "Politikus itu mengklaim dirinya tidak mengetahui apa pun mengenai kejanggalan tersebut.", "sentence_template": "Der Politiker [blank] von den Unregelmäßigkeiten nichts gewusst haben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000186';
UPDATE exercises
SET prompt = 'Pilih kolokasi resmi yang menyatakan kapan peraturan perusahaan mulai berlaku:',
    content = '{"options": ["in Betracht ziehen", "zur Sprache bringen", "Stellung nehmen", "in Kraft treten"], "translation": "Kapan kesepakatan kerja perusahaan yang sudah direvisi itu akan mulai berlaku secara resmi?", "sentence_template": "Wann wird die überarbeitete Betriebsvereinbarung offiziell [blank]?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000187';
UPDATE exercises
SET prompt = 'Lengkapi klausa infinitif dengan ''zu'' pada kolokasi resmi ''memberikan tanggapan'':',
    content = '{"options": ["zu Stellung nehmen", "Stellung nehmen", "Stellung zu nehmen", "in Stellung nehmen"], "translation": "Redaksi meminta menteri tersebut untuk memberikan tanggapan resmi atas angka-angka terbaru.", "sentence_template": "Die Redaktion bat den Minister, zu den neuen Zahlen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000191';
UPDATE exercises
SET prompt = 'Pilih modal kerja yang tepat untuk menolak suatu hal sebagai sesuatu yang mustahil secara logis:',
    content = '{"options": ["will", "soll", "kann", "muss"], "translation": "Itu pasti tidak mungkin benar, sebab angka-angka tersebut berasal dari Badan Statistik Federal!", "sentence_template": "Das [blank] nicht wahr sein, denn die Zahlen stammen vom Statistischen Bundesamt!"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000192';
UPDATE exercises
SET prompt = 'Pilih idiom bahasa Jerman yang berarti ''kehilangan alur atau benang merah pembicaraan'':',
    content = '{"options": ["Nägel mit Köpfen gemacht", "über den Tellerrand geschaut", "den roten Faden verloren", "ins kalte Wasser gesprungen"], "translation": "Maaf, saya sempat kehilangan benang merah — tadi kita sedang membicarakan apa ya?", "sentence_template": "Entschuldigung, ich habe kurz [blank] — worüber sprachen wir gerade?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000193';
UPDATE exercises
SET prompt = 'Pilih idiom yang menggambarkan seseorang sedang berada pada asumsi yang keliru:',
    content = '{"options": ["am roten Faden", "über dem Tellerrand", "auf dem Holzweg", "im kalten Wasser"], "translation": "Jika kamu mengira proyek ini selesai tanpa fase pengujian, sayangnya kamu keliru.", "sentence_template": "Wenn du glaubst, das Projekt sei ohne Testphase fertig, bist du leider [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000194';
UPDATE exercises
SET prompt = 'Pilih idiom kerja Jerman yang bermakna ''mengambil tindakan konkret dan tuntas'':',
    content = '{"options": ["auf dem Holzweg sein", "ins kalte Wasser springen", "Nägel mit Köpfen machen", "den roten Faden verlieren"], "translation": "Alih-alih berdiskusi tanpa ujung, hari ini kita seharusnya bertindak tuntas dan menyepakati rencana konkret.", "sentence_template": "Statt endlos zu diskutieren, sollten wir heute endlich [blank] und einen konkreten Plan beschließen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000195';
UPDATE exercises
SET prompt = 'Pilih idiom yang berarti ''langsung terjun menghadapi tantangan baru tanpa persiapan panjang'':',
    content = '{"options": ["auf dem Holzweg sein", "den roten Faden verlieren", "Nägel mit Köpfen machen", "ins kalte Wasser springen"], "translation": "Pada hari pertama di pekerjaan baru, saya harus langsung terjun menangani tantangan dan mengambil alih presentasi klien.", "sentence_template": "Am ersten Tag im neuen Job musste ich direkt [blank] und eine Kundenpräsentation übernehmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000196';
UPDATE exercises
SET prompt = 'Pilih idiom yang tepat untuk menegaskan bahwa dugaan seseorang benar-benar keliru:',
    content = '{"options": ["im kalten Wasser", "ohne roten Faden", "auf dem Holzweg", "über dem Tellerrand"], "translation": "Dengan dugaanmu mengenai penyebab kesalahan itu, kamu benar-benar berada di jalur yang keliru.", "sentence_template": "Mit deiner Vermutung über die Ursache des Fehlers bist du völlig [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000200';
UPDATE exercises
SET prompt = 'Lengkapi pola akibat ''so + kata sifat, ...'' pada anak kalimat berikut:',
    content = '{"options": ["dass", "deshalb", "damit", "sodass"], "translation": "Presentasinya tersusun begitu terstruktur sehingga tidak seorang pun kehilangan benang merah.", "sentence_template": "Der Vortrag war so gut strukturiert, [blank] niemand den roten Faden verlor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000201';
UPDATE exercises
SET prompt = 'Pilih kata sambung anak kalimat (verba di akhir) yang menyatakan akibat langsung:',
    content = '{"options": ["damit", "infolgedessen", "deshalb", "sodass"], "translation": "Kereta api mengalami keterlambatan satu jam sehingga kami melewatkan pembukaan konferensi.", "sentence_template": "Die Bahn hatte eine Stunde Verspätung, [blank] wir den Beginn der Konferenz verpassten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000202';
UPDATE exercises
SET prompt = 'Pilih kata penghubung formal pada posisi pertama (diikuti verba V2 ''musste'') yang bermakna ''akibatnya'':',
    content = '{"options": ["infolgedessen", "weil", "damit", "sodass"], "translation": "Permintaan pasar merosot drastis; akibatnya pabrik harus mengurangi kapasitas produksinya.", "sentence_template": "Die Nachfrage brach ein; [blank] musste das Werk seine Produktion drosseln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000203';
UPDATE exercises
SET prompt = 'Pilih kata sambung tujuan (''agar'') untuk klausa dengan dua subjek yang berbeda:',
    content = '{"options": ["um", "deshalb", "damit", "sodass"], "translation": "Saya mengirimkan salindia kepada Anda terlebih dahulu agar Anda dapat mempersiapkan diri dengan baik.", "sentence_template": "Ich schicke Ihnen die Folien vorab, [blank] Sie sich gut vorbereiten können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000204';
UPDATE exercises
SET prompt = 'Pilih penghubung formal di posisi pertama (diikuti verba ''verzögerte sich'') yang berarti ''oleh karena itu'':',
    content = '{"options": ["daher", "damit", "sodass", "obwohl"], "translation": "Beberapa pemasok gagal memenuhi pengiriman; oleh karena itu seluruh jadwal pembangunan tertunda.", "sentence_template": "Mehrere Lieferanten fielen aus; [blank] verzögerte sich der gesamte Bauplan."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000208';
UPDATE exercises
SET prompt = 'Pilih kata penghubung formal V2 yang tepat (''konsekuensinya'') dalam kutipan presentasi berikut:',
    content = '{"options": ["damit", "weil", "sodass", "folglich"], "translation": "\"Biaya meningkat pesat; konsekuensinya kita harus memeriksa peluang penghematan baru.\"", "sentence_template": "''Die Kosten steigen rasant; [blank] müssen wir neue Einsparpotenziale prüfen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000210';
UPDATE exercises
SET prompt = 'Pilih kata sambung tujuan karena subjek klausa utama dan anak kalimat berbeda (''wir'' vs. ''alle''):',
    content = '{"options": ["deshalb", "infolgedessen", "um", "damit"], "translation": "\"Kita menyelenggarakan pertukaran antardepartemen agar semua orang berpikir lebih luas.\"", "sentence_template": "''Wir organisieren einen Austausch zwischen den Abteilungen, [blank] alle über den Tellerrand schauen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000211';
UPDATE exercises
SET prompt = 'Pilih konjungsi akibat pada kalimat berikut dengan memperhatikan posisi verba ''annahm'' di akhir:',
    content = '{"options": ["deshalb", "sodass", "infolgedessen", "damit"], "translation": "\"Dia berargumentasi dengan sangat meyakinkan sehingga juri menerima usulannya.\"", "sentence_template": "''Er hat sehr überzeugend argumentiert, [blank] die Jury seinen Vorschlag annahm.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000215';
UPDATE exercises
SET prompt = 'Pilih kata penghubung akibat formal pada posisi pertama sebelum verba ''gingen'':',
    content = '{"options": ["damit", "weil", "infolgedessen", "sodass"], "translation": "Sistem mengalami kerusakan mendadak; akibatnya perubahan yang belum disimpan pun hilang.", "sentence_template": "Das System stürzte ab; [blank] gingen die nicht gespeicherten Änderungen verloren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000217';
UPDATE exercises
SET prompt = 'Pilih konjungsi tujuan yang tepat untuk dua subjek berbeda (''Sie'' dan ''das Publikum''):',
    content = '{"options": ["um", "deshalb", "infolgedessen", "damit"], "translation": "Dia menyiapkan contoh-contohnya dengan cermat agar hadirin dapat mengikuti presentasi dengan mudah.", "sentence_template": "Sie bereitete die Beispiele sorgfältig vor, [blank] das Publikum dem Vortrag mühelos folgen konnte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000218';
UPDATE exercises
SET prompt = 'Pilih idiom yang berarti ''berada dalam asumsi yang keliru'':',
    content = '{"options": ["über dem Tellerrand", "auf dem Holzweg", "im kalten Wasser", "mit Nägeln"], "translation": "Siapa pun yang mengira dapat lulus B2 tanpa berlatih berbicara secara rutin, sayangnya keliru besar.", "sentence_template": "Wer denkt, man könne B2 ohne regelmäßiges Sprechen bestehen, ist leider [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000219';
UPDATE exercises
SET prompt = 'Lengkapi pasangan korelasi ''so + kata sifat, ...'' untuk menyatakan akibat langsung:',
    content = '{"options": ["damit", "sodass", "dass", "deshalb"], "translation": "Hujan turun begitu deras sehingga seluruh acara harus dipindahkan ke dalam ruangan.", "sentence_template": "Es regnete so stark, [blank] die gesamte Veranstaltung nach drinnen verlegt werden musste."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000223';
UPDATE exercises
SET prompt = 'Pilih frasa idiom yang berarti ''berpikir terbuka melampaui rutinitas sendiri'':',
    content = '{"options": ["ins kalte Wasser zu fallen", "über den Tellerrand zu schauen", "auf dem Holzweg zu gehen", "den roten Faden zu halten"], "translation": "Siapa yang selalu mengulang rutinitas sendiri sering kali lupa untuk melihat perspektif yang lebih luas.", "sentence_template": "Wer immer nur eigene Routinen wiederholt, vergisst oft, [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000224';
UPDATE exercises
SET prompt = 'Pilih istilah Jerman untuk kebijakan ''transisi menuju energi terbarukan'':',
    content = '{"options": ["Ausstoß", "Klimawandel", "Energiewende", "Forschung"], "translation": "Transisi energi bertujuan mengganti bahan bakar fosil secara bertahap dengan energi angin dan surya.", "sentence_template": "Die [blank] zielt darauf ab, fossile Brennstoffe schrittweise durch Wind- und Solarenergie zu ersetzen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000225';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin yang berarti ''emisi atau pembuangan gas'':',
    content = '{"options": ["Klimawandel", "Energiewende", "Forschung", "Ausstoß"], "translation": "Untuk menurunkan emisi gas rumah kaca, industri berinvestasi pada hidrogen hijau.", "sentence_template": "Um den [blank] von Treibhausgasen zu senken, investiert die Industrie in grünen Wasserstoff."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000226';
UPDATE exercises
SET prompt = 'Pilih istilah yang tepat untuk ''perubahan iklim global'':',
    content = '{"options": ["Ausstoß", "Energiewende", "Forschung", "Klimawandel"], "translation": "Perubahan iklim global semakin sering memicu cuaca ekstrem seperti kekeringan dan hujan deras.", "sentence_template": "Der weltweite [blank] führt zunehmend zu extremen Wetterereignissen wie Dürren und Starkregen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000227';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk ''penelitian atau riset ilmiah'':',
    content = '{"options": ["Ausstoß", "Klimawandel", "Forschung", "Energiewende"], "translation": "Universitas dan lembaga riset mendorong penelitian mengenai penyimpan energi baterai modern secara intensif.", "sentence_template": "Universitäten und Institute treiben die [blank] zu modernen Batteriespeichern intensiv voran."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000228';
UPDATE exercises
SET prompt = 'Pilih bentuk Genitiv jamak tanpa artikel setelah ''Der Ausbau'' untuk ''energi terbarukan'':',
    content = '{"options": ["erneuerbarer Energien", "erneuerbarer Energie", "erneuerbaren Energien", "erneuerbare Energien"], "translation": "Perluasan energi terbarukan sangat menentukan untuk mencapai target iklim hingga tahun 2045.", "sentence_template": "Der Ausbau [blank] ist entscheidend, um die Klimaziele bis 2045 zu erreichen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000232';
UPDATE exercises
SET prompt = 'Pilih frasa pasangan verba ''stellt ...'' untuk menyatakan ''menyediakan bantuan dana'':',
    content = '{"options": ["zur Verfügung", "zum Ausdruck", "in Betrieb", "in Frage"], "translation": "Pemerintah kota menyediakan dana bantuan bagi pemasangan panel surya.", "sentence_template": "Die Stadt stellt Fördermittel für Solaranlagen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000233';
UPDATE exercises
SET prompt = 'Pilih frasa baku pasangan ''stellt'' untuk mengungkapkan makna ''mempertanyakan atau meragukan'':',
    content = '{"options": ["in Betrieb", "unter Beweis", "zur Verfügung", "in Frage"], "translation": "Tidak seorang pun secara serius mempertanyakan urgensi perlindungan iklim.", "sentence_template": "Niemand stellt die Dringlichkeit des Klimaschutzes ernsthaft [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000234';
UPDATE exercises
SET prompt = 'Pilih bentuk pasif Partizip II yang tepat untuk menyatakan fasilitas pembangkit ''mulai dioperasikan'':',
    content = '{"options": ["in Frage gestellt", "in Kauf genommen", "in Betrieb genommen", "zur Verfügung gestellt"], "translation": "Ladang turbin angin baru di Laut Utara tersebut resmi mulai dioperasikan kemarin.", "sentence_template": "Der neue Windpark in der Nordsee wurde gestern [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000235';
UPDATE exercises
SET prompt = 'Pilih kolokasi pasif untuk menyatakan ''menerima risiko atau dampak negatif demi tujuan tertentu'':',
    content = '{"options": ["zur Verfügung gestellt", "in Betrieb genommen", "in Kauf genommen", "in Anspruch genommen"], "translation": "Demi keuntungan cepat, kerusakan lingkungan yang besar sempat diterima sebagai konsekuensi.", "sentence_template": "Für schnellen Profit wurden erhebliche Umweltschäden [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000236';
UPDATE exercises
SET prompt = 'Pilih kata benda pasangan tepat dari kata kerja ''treffen'' dalam gaya bahasa administrasi:',
    content = '{"options": ["Verfügung", "Anspruch", "Beitrag", "Entscheidung"], "translation": "Parlemen harus segera mengambil keputusan tegas mengenai tenggat penghentian batu bara.", "sentence_template": "Das Parlament muss bald eine klare [blank] über die Kohleausstiegsfristen treffen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000240';
UPDATE exercises
SET prompt = 'Pilih kata benda yang berpasangan dengan ''leisten'' untuk bermakna ''memberikan kontribusi'':',
    content = '{"options": ["Anspruch", "Ausstoß", "Beitrag", "Betrieb"], "translation": "\"Setiap individu dapat memberikan kontribusi bagi perlindungan iklim dalam kehidupan sehari-hari.\"", "sentence_template": "''Jeder Einzelne kann im Alltag einen [blank] zum Klimaschutz leisten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000242';
UPDATE exercises
SET prompt = 'Pilih Partizip II yang berpasangan dengan nomina ''Wirkung'' untuk berarti ''mulai menampakkan efek'':',
    content = '{"options": ["genommen", "getreten", "gezeigt", "gestellt"], "translation": "\"Langkah-langkah penurunan emisi tersebut sudah mulai menunjukkan dampak pertamanya.\"", "sentence_template": "''Die Maßnahmen zur Senkung des Ausstoßes haben bereits erste Wirkung [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000243';
UPDATE exercises
SET prompt = 'Pilih frasa preposisional pasangan dari verba ''stehen'' untuk menyatakan dana tersebut ''tersedia'':',
    content = '{"options": ["in Betrieb", "in Kauf", "in Frage", "zur Verfügung"], "translation": "\"Tersedia dana sebesar tiga juta euro untuk proyek penelitian tersebut.\"", "sentence_template": "''Für das Forschungsprojekt stehen drei Millionen Euro [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000247';
UPDATE exercises
SET prompt = 'Pilih kata kerja baku yang berpasangan dengan frasa ''zur Verfügung'' (''menyediakan''):',
    content = '{"options": ["nimmt", "leistet", "tritt", "stellt"], "translation": "Lembaga riset tersebut menyediakan seluruh hasil pengukuran secara terbuka bagi publik.", "sentence_template": "Das Forschungsinstitut [blank] sämtliche Messwerte öffentlich zur Verfügung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000249';
UPDATE exercises
SET prompt = 'Pilih frasa depan dari kolokasi ''in Kauf nehmen'' (''menerima konsekuensi waktu pengerjaan lama''):',
    content = '{"options": ["in Betrieb", "in Kauf", "in Kraft", "in Frage"], "translation": "Dalam perencanaan jalur tersebut, waktu pembangunan yang panjang diterima sebagai konsekuensi.", "sentence_template": "Bei der Planung der Trasse wurden lange Bauzeiten [blank] genommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000250';
UPDATE exercises
SET prompt = 'Lengkapi kalimat tentang sektor transportasi dengan kata benda maskulin untuk ''emisi'':',
    content = '{"options": ["Klimawandel", "Forschung", "Ausstoß", "Energiewende"], "translation": "Emisi karbon dioksida di sektor transportasi sejauh ini baru menurun sangat lambat.", "sentence_template": "Der [blank] von Kohlendioxid im Verkehrssektor sinkt bisher nur sehr langsam."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000251';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin yang cocok dengan ''Eine solide'' untuk ''penelitian'':',
    content = '{"options": ["Klimawandel", "Ausstoß", "Forschung", "Energiewende"], "translation": "Penelitian yang kuat merupakan landasan bagi energi yang terjangkau dan bersih.", "sentence_template": "Eine solide [blank] ist die Grundlage für bezahlbare und saubere Energie."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000255';
UPDATE exercises
SET prompt = 'Lengkapi kolokasi dengan kata kerja ''stellen'' yang berarti ''meragukan / mempertanyakan'':',
    content = '{"options": ["in Kraft", "in Betrieb", "in Frage", "zur Verfügung"], "translation": "Sebaiknya kita tidak sembarangan mempertanyakan hasil studi iklim tersebut.", "sentence_template": "Wir sollten die Ergebnisse der Klimastudie nicht leichtfertig [blank] stellen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000256';
UPDATE exercises
SET prompt = 'Pilih istilah ekonomi Jerman untuk ''kelangkaan tenaga kerja terampil'':',
    content = '{"options": ["Chancengleichheit", "Wirtschaft", "Fachkräftemangel", "Arbeitsmarkt"], "translation": "Di bidang keperawatan dan TI, kelangkaan tenaga ahli menghambat pertumbuhan banyak perusahaan.", "sentence_template": "In der Pflege und im IT-Bereich bremst der [blank] das Wachstum vieler Unternehmen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000257';
UPDATE exercises
SET prompt = 'Pilih frasa yang merujuk pada ''perubahan struktur usia penduduk'' (''perubahan demografi''):',
    content = '{"options": ["demografische Wandel", "Fachkräftemangel", "Arbeitsmarkt", "Chancengleichheit"], "translation": "Perubahan demografi menyebabkan semakin banyak orang pensiun dibanding angkatan muda yang menggantikan.", "sentence_template": "Der [blank] führt dazu, dass immer mehr Menschen in Rente gehen als junge nachrücken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000258';
UPDATE exercises
SET prompt = 'Pilih kata benda untuk konsep ''kesetaraan kesempatan dalam pendidikan'':',
    content = '{"options": ["Wirtschaft", "Fachkräftemangel", "Arbeitsmarkt", "Chancengleichheit"], "translation": "Sistem pendidikan yang baik semestinya menjamin kesetaraan kesempatan tanpa memandang latar belakang sosial.", "sentence_template": "Ein gutes Bildungssystem sollte [blank] unabhängig von der sozialen Herkunft garantieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000259';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat sesudah ''auf dem'' untuk merujuk pada ''pasar tenaga kerja'':',
    content = '{"options": ["Fachkräftemangel", "Wirtschaft", "Chancengleichheit", "Arbeitsmarkt"], "translation": "Berkat model kerja yang fleksibel, situasi di pasar tenaga kerja bagi para orang tua membaik.", "sentence_template": "Dank flexibler Arbeitsmodelle hat sich die Lage auf dem [blank] für Eltern verbessert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000260';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin untuk ''perekonomian'' pada kalimat analisis ekonomi Jerman:',
    content = '{"options": ["Arbeitsmarkt", "Chancengleichheit", "Fachkräftemangel", "Wirtschaft"], "translation": "Bagaimana perekonomian Jerman merespons kenaikan harga energi dan persaingan global?", "sentence_template": "Wie reagiert die deutsche [blank] auf steigende Energiepreise und globale Konkurrenz?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000264';
UPDATE exercises
SET prompt = 'Pilih pasangan kata sambung untuk pola perbandingan bertingkat ''je ..., ...'' (''semakin ..., semakin ...''):',
    content = '{"options": ["als", "ob", "wie", "desto"], "translation": "Semakin dini anak-anak mendapat pembinaan, semakin baik peluang pendidikan mereka.", "sentence_template": "Je früher Kinder gefördert werden, [blank] besser sind ihre Bildungschancen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000265';
UPDATE exercises
SET prompt = 'Perhatikan urutan kata sesudah ''desto'': pilih kombinasi bentuk lebih + kata kerja yang tepat:',
    content = '{"options": ["stärker", "ist stärker", "stärker ist", "sie ist stärker"], "translation": "Semakin terampil pelamar tersebut, semakin banyak ia dicari di pasar tenaga kerja.", "sentence_template": "Je qualifizierter die Bewerberin ist, desto [blank] sie auf dem Arbeitsmarkt gefragt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000266';
UPDATE exercises
SET prompt = 'Pilih padanan baku lain dari ''desto'' dalam pasangan ''je ..., ...'':',
    content = '{"options": ["als", "dass", "wie", "umso"], "translation": "Semakin menua masyarakatnya, semakin mendesak negara ini membutuhkan imigrasi tenaga ahli.", "sentence_template": "Je älter die Gesellschaft wird, [blank] dringender braucht das Land Zuwanderung von Fachkräften."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000267';
UPDATE exercises
SET prompt = 'Sesuai aturan posisi kata kerja langsung sesudah ''desto + kata sifat perbandingan'', pilih bagian yang hilang:',
    content = '{"options": ["sie finden", "zu finden", "finden", "gefunden"], "translation": "Semakin banyak perusahaan menawarkan jam kerja fleksibel, semakin mudah mereka menemukan talenta baru.", "sentence_template": "Je mehr Unternehmen flexible Arbeitszeiten anbieten, desto leichter [blank] sie neue Talente."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000268';
UPDATE exercises
SET prompt = 'Pilih kata pembanding yang berpasangan dengan pola setara ''genauso ...'' (''sama ...-nya seperti''):',
    content = '{"options": ["als", "desto", "umso", "wie"], "translation": "Pendidikan vokasi ganda di Jerman dihormati setara dengan gelar sarjana universitas.", "sentence_template": "Die duale Ausbildung in Deutschland ist genauso angesehen [blank] ein Hochschulstudium."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000272';
UPDATE exercises
SET prompt = 'Pilih pasangan korelasi bertingkat yang tepat untuk kutipan argumen esai Goethe B2:',
    content = '{"options": ["wie", "weil", "als", "desto"], "translation": "\"Semakin baik layanan pengasuhan anak dibangun, semakin besar kemungkinan kedua orang tua bekerja penuh waktu.\"", "sentence_template": "''Je besser die Kinderbetreuung ausgebaut ist, [blank] eher können beide Eltern voll arbeiten.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000274';
UPDATE exercises
SET prompt = 'Pilih kata pembanding tidak setara yang wajib menyusul setelah kata sifat berakhiran ''-er'' (''knapper''):',
    content = '{"options": ["wie", "umso", "als", "desto"], "translation": "\"Di kota-kota besar, ketersediaan hunian jauh lebih terbatas dibandingkan di wilayah pedesaan.\"", "sentence_template": "''In Großstädten ist der Wohnraum deutlich knapper [blank] in ländlichen Regionen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000275';
UPDATE exercises
SET prompt = 'Lengkapi pola ''immer + bentuk lebih'' untuk menggambarkan tren kesenjangan yang terus melebar:',
    content = '{"options": ["weit", "desto weiter", "weiter", "am weitesten"], "translation": "\"Jurang kesenjangan antara kelompok kaya dan miskin terus terbuka semakin lebar.\"", "sentence_template": "''Die Schere zwischen Arm und Reich öffnet sich immer [blank].''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000279';
UPDATE exercises
SET prompt = 'Pilih kata kerja terkonjugasi yang wajib menempati posisi tepat sesudah ''desto größer'' sebelum subjek:',
    content = '{"options": ["wird sein", "ist", "hat", "sein"], "translation": "Semakin transparan proses rekrutmen dirancang, semakin besar kesetaraan kesempatan yang tercipta.", "sentence_template": "Je transparenter das Bewerbungsverfahren gestaltet wird, desto größer [blank] die Chancengleichheit."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000281';
UPDATE exercises
SET prompt = 'Lengkapi kalimat berikut dengan istilah yang berarti ''perubahan komposisi usia penduduk'':',
    content = '{"options": ["Arbeitsmarkt", "Fachkräftemangel", "demografische Wandel", "Chancengleichheit"], "translation": "Perubahan demografi menantang sistem pensiun dan kesehatan dengan beban pembiayaan yang besar.", "sentence_template": "Der [blank] stellt das Renten- und Gesundheitssystem vor große finanzielle Aufgaben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000282';
UPDATE exercises
SET prompt = 'Pilih kata pembanding yang tepat sesudah bentuk lebih ''niedriger'' (''lebih rendah daripada''):',
    content = '{"options": ["wie", "desto", "umso", "als"], "translation": "Tingkat pengangguran pada tahun ini jauh lebih rendah dibandingkan tahun sebelumnya.", "sentence_template": "Die Arbeitslosenquote liegt in diesem Jahr deutlich niedriger [blank] im Vorjahr."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000283';
UPDATE exercises
SET prompt = 'Pilih kata benda yang melengkapi frasa ''Auf dem modernen ...'' (''di pasar tenaga kerja modern''):',
    content = '{"options": ["Arbeitsmarkt", "Wirtschaft", "Chancengleichheit", "Fachkräftemangel"], "translation": "Di pasar tenaga kerja modern, kompetensi digital meraih arti penting yang sangat cepat.", "sentence_template": "Auf dem modernen [blank] gewinnen digitale Kompetenzen rasant an Bedeutung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000287';
UPDATE exercises
SET prompt = 'Lengkapi pernyataan nilai sosial berikut dengan kata benda untuk ''kesetaraan kesempatan'':',
    content = '{"options": ["Fachkräftemangel", "demografischen Wandel", "Arbeitsmarkt", "Chancengleichheit"], "translation": "Semakin konsisten kita mendorong kesetaraan kesempatan, semakin adil pula masyarakat kita.", "sentence_template": "Je konsequenter wir [blank] fördern, desto gerechter wird unsere Gesellschaft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000288';
UPDATE exercises
SET prompt = 'Pilih penghubung formal yang tepat untuk menyatakan konsekuensi langsung (''oleh karenanya''):',
    content = '{"options": ["im Gegensatz zu", "darüber hinaus", "demzufolge", "dennoch"], "translation": "Harga sewa tempat tinggal melonjak tajam; oleh karenanya banyak komuter harus tinggal lebih jauh di luar kota.", "sentence_template": "Die Mieten sind stark gestiegen; [blank] müssen viele Pendler weiter außerhalb wohnen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000289';
UPDATE exercises
SET prompt = 'Pilih kata sambung penanda kontras resmi (''namun demikian'') untuk melanjutkan argumen yang bertolak belakang:',
    content = '{"options": ["demzufolge", "daraus folgt", "darüber hinaus", "dennoch"], "translation": "Proyek itu berbiaya tinggi; namun demikian, dalam jangka panjang tetap membuahkan hasil sepadan.", "sentence_template": "Das Projekt war kostenintensiv; [blank] hat es sich langfristig gelohnt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000290';
UPDATE exercises
SET prompt = 'Pilih ungkapan transisi yang berfungsi menambah poin argumen pendukung (''selain itu / lebih jauh lagi''):',
    content = '{"options": ["dennoch", "darüber hinaus", "im Gegensatz zu", "demzufolge"], "translation": "Aplikasi baru itu menghemat waktu; selain itu, ia mengurangi kesalahan saat memasukkan data.", "sentence_template": "Die neue App spart Zeit; [blank] reduziert sie Fehler bei der Dateneingabe."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000291';
UPDATE exercises
SET prompt = 'Pilih frasa pembuka kalimat yang menyatakan kontras (''berlawanan dengan ...''):',
    content = '{"options": ["Demzufolge", "Dennoch", "Im Gegensatz zu", "Darüber hinaus"], "translation": "Berlawanan dengan studi-studi sebelumnya, survei baru ini turut melibatkan usaha berukuran lebih kecil.", "sentence_template": "[blank] früheren Studien berücksichtigt die neue Umfrage auch kleinere Betriebe."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000292';
UPDATE exercises
SET prompt = 'Pilih frasa penarik kesimpulan logis yang diikuti anak kalimat dengan ''dass'':',
    content = '{"options": ["dennoch", "darüber hinaus", "im Gegensatz zu", "daraus folgt"], "translation": "Jumlah pelamar menurun; dari situ dapat disimpulkan bahwa kita harus merancang lowongan kerja lebih modern.", "sentence_template": "Die Bewerberzahl ist zurückgegangen; [blank], dass wir unsere Stellenanzeigen moderner gestalten müssen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000296';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu di posisi awal untuk membentuk syarat formal tanpa ''wenn'' (''apabila Anda memiliki ...''):',
    content = '{"options": ["Sollten", "Haben", "Würden", "Wenn"], "translation": "Apabila Anda masih memiliki pertanyaan lebih lanjut, kami selalu siap membantu Anda kapan saja.", "sentence_template": "[blank] Sie weitere Fragen haben, stehen wir Ihnen jederzeit zur Verfügung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000297';
UPDATE exercises
SET prompt = 'Pilih kata sambung imajiner yang meletakkan verba ''geforscht hätte'' di akhir (''seolah-olah''):',
    content = '{"options": ["obwohl", "sodass", "als ob", "als wenn"], "translation": "Dia berbicara dengan begitu tenang menguasai topik tersebut, seolah-olah telah meneliti di bidang ini bertahun-tahun.", "sentence_template": "Er spricht so souverän über das Thema, [blank] er jahrelang in diesem Bereich geforscht hätte."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000298';
UPDATE exercises
SET prompt = 'Untuk perbandingan imajiner tanpa ''ob'', pilih bentuk pengandaian lampau tepat setelah ''als'':',
    content = '{"options": ["hatte", "würde", "hätte", "ob"], "translation": "Dia bersikap seolah-olah sama sekali tidak menyadari kesalahan tersebut.", "sentence_template": "Sie tat so, als [blank] sie den Fehler gar nicht bemerkt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000299';
UPDATE exercises
SET prompt = 'Pilih kata kerja pengandaian di awal kalimat untuk menggantikan ''Wenn wir mehr Budget hätten'':',
    content = '{"options": ["Wären", "Hätten", "Wenn", "Haben"], "translation": "Seandainya kita memiliki anggaran lebih besar, kita dapat langsung memperluas proyek tersebut.", "sentence_template": "[blank] wir mehr Budget, könnten wir das Projekt sofort ausweiten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000300';
UPDATE exercises
SET prompt = 'Pilih bentuk pengandaian jamak yang sesuai untuk menyatakan kesan tidak nyata pada masa kini setelah ''als ob'':',
    content = '{"options": ["waren", "seien", "sind", "wären"], "translation": "Banyak orang bersikap seolah-olah sumber daya bumi ini tidak terbatas jumlahnya.", "sentence_template": "Viele verhalten sich, als ob die Ressourcen der Erde unbegrenzt [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000304';
UPDATE exercises
SET prompt = 'Lengkapi kalimat penutup surat resmi Goethe B2 tanpa memakai kata ''wenn'':',
    content = '{"options": ["Würden", "Wären", "Hätten", "Sollten"], "translation": "\"Apabila Anda masih memiliki pertanyaan lebih lanjut, saya dengan senang hati siap melayani Anda.\"", "sentence_template": "''[blank] Sie noch Rückfragen haben, stehe ich Ihnen gerne zur Verfügung.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000306';
UPDATE exercises
SET prompt = 'Lengkapi pola perbandingan imajiner pasif setelah ''als'' dengan verba pengandaian yang tepat:',
    content = '{"options": ["wird", "ob", "hätte", "würde"], "translation": "\"Terkadang terkesan seolah-olah masalah tersebut diabaikan begitu saja.\"", "sentence_template": "''Manchmal wirkt es so, als [blank] das Problem einfach ignoriert.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000307';
UPDATE exercises
SET prompt = 'Pilih penghubung kontras yang tepat untuk menggarisbawahi bahwa manfaat tetap lebih besar meski biaya tinggi:',
    content = '{"options": ["darüber hinaus", "dennoch", "demzufolge", "daraus folgt"], "translation": "\"Biayanya memang tinggi; namun demikian, manfaat bagi masyarakat tetap jauh lebih besar.\"", "sentence_template": "''Die Kosten sind hoch; [blank] überwiegt der gesellschaftliche Nutzen.''"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000311';
UPDATE exercises
SET prompt = 'Pilih bentuk tunggal syarat formal tanpa ''wenn'' yang sesuai dengan subjek ''der Termin'':',
    content = '{"options": ["Sollte", "Hätte", "Würde", "Wenn"], "translation": "Apabila jadwal tersebut tidak sesuai, silakan ajukan usulan jadwal pengganti.", "sentence_template": "[blank] der Termin nicht passen, schlagen Sie bitte einen Ersatztermin vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000313';
UPDATE exercises
SET prompt = 'Pilih verba bantu pengandaian yang langsung menyusul sesudah ''als'' sebelum kata kerja ''gesehen'':',
    content = '{"options": ["hätte", "ob", "wäre", "hatte"], "translation": "Dia memandangi angka-angka tersebut seolah-olah baru pertama kali melihatnya.", "sentence_template": "Er blickte auf die Zahlen, als [blank] er sie zum ersten Mal gesehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000314';
UPDATE exercises
SET prompt = 'Pilih penghubung konsekuensi formal untuk menyatakan dampak bertambahnya jumlah peserta:',
    content = '{"options": ["im Gegensatz zu", "dennoch", "demzufolge", "darüber hinaus"], "translation": "Jumlah peserta bertambah dua kali lipat; oleh karenanya kita membutuhkan aula acara yang lebih besar.", "sentence_template": "Die Teilnehmerzahl hat sich verdoppelt; [blank] benötigen wir einen größeren Veranstaltungssaal."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000315';
UPDATE exercises
SET prompt = 'Pilih penghubung argumen yang menambahkan keunggulan kedua dari hasil riset tersebut:',
    content = '{"options": ["im Gegensatz zu", "daraus folgt", "darüber hinaus", "dennoch"], "translation": "Hasil-hasil tersebut meyakinkan; selain itu, temuannya mudah diterapkan ke bidang-bidang lain.", "sentence_template": "Die Ergebnisse sind überzeugend; [blank] lassen sie sich leicht auf andere Bereiche übertragen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000319';
UPDATE exercises
SET prompt = 'Pilih frasa preposisional pembuka untuk membandingkan versi lama dengan perangkat terbaru:',
    content = '{"options": ["Dennoch", "Demzufolge", "Im Gegensatz zu", "Darüber hinaus"], "translation": "Berlawanan dengan versi sebelumnya, perangkat baru ini mengonsumsi daya listrik jauh lebih hemat.", "sentence_template": "[blank] der vorherigen Version verbraucht das neue Gerät deutlich weniger Strom."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000320';
UPDATE exercises
SET prompt = '[Lesen Teil 1] Padatkan makna ''nachdem das neue Gesetz eingeführt wurde'' ke frasa nominal berita resmi:',
    content = '{"options": ["Während der Einführung", "Nach der Einführung", "Ohne die Einführung", "Trotz der Einführung"], "translation": "Setelah pemberlakuan undang-undang baru tersebut, penyedia layanan wajib melindungi data pengguna secara lebih ketat.", "sentence_template": "[blank] des neuen Gesetzes müssen Anbieter Nutzerdaten strenger schützen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000321';
UPDATE exercises
SET prompt = '[Sprachbausteine] Pilih verba bantu pasif pengandaian lampau sebelum ''... der Engpass vermieden worden'':',
    content = '{"options": ["würde", "ist", "hätte", "wäre"], "translation": "Seandainya kita memberi tahu pemasok lebih awal, hambatan stok tersebut pasti sudah dapat dihindari.", "sentence_template": "Wenn wir den Lieferanten früher informiert hätten, [blank] der Engpass vermieden worden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000322';
UPDATE exercises
SET prompt = '[Lesen Teil 2] Pilih bentuk kata sifat partisip selesai jamak sesudah ''Alle'' (''yang telah masuk''):',
    content = '{"options": ["eingehenden", "eingegangene", "eingegangenen", "eingegangen"], "translation": "Seluruh permohonan yang masuk hingga hari Jumat akan diproses masih dalam bulan ini.", "sentence_template": "Alle bis Freitag [blank] Anträge werden noch in diesem Monat bearbeitet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000323';
UPDATE exercises
SET prompt = '[Sprachbausteine] Pilih kata kerja bantu yang menekankan status hasil kontrak sudah selesai ditandatangani:',
    content = '{"options": ["wird", "wurde", "hat", "ist"], "translation": "Kontrak tersebut sudah selesai ditandatangani dan kini berada di meja direksi.", "sentence_template": "Der Vertrag [blank] bereits unterschrieben und liegt der Geschäftsleitung vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000324';
UPDATE exercises
SET prompt = '[Sprachbausteine] Pilih alternatif pasif jamak yang menyatakan ''dapat diselesaikan'' sebelum ''... lösen'':',
    content = '{"options": ["haben sich", "lassen sich", "sind zu", "werden sich"], "translation": "Konflik yang kompleks di dalam tim jarang dapat diselesaikan tanpa pembicaraan tatap muka secara langsung.", "sentence_template": "Komplexe Konflikte im Team [blank] selten ohne ein persönliches Gespräch lösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000325';
UPDATE exercises
SET prompt = '[Lesen Teil 3] Pilih modal kerja subjektif untuk melaporkan berita dari sumber lain (''kabarnya''):',
    content = '{"options": ["will", "muss", "darf", "soll"], "translation": "Menurut laporan terbaru, jalur kereta baru tersebut kabarnya akan mulai dibuka tahun depan.", "sentence_template": "Laut aktuellen Berichten [blank] die neue Bahnstrecke schon nächstes Jahr eröffnet werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000326';
UPDATE exercises
SET prompt = '[Schreiben Teil 1] Pilih penghubung akibat formal pada posisi pertama sebelum verba ''pendeln'':',
    content = '{"options": ["damit", "sodass", "infolgedessen", "obwohl"], "translation": "Harga sewa hunian di kawasan perkotaan padat naik drastis; akibatnya semakin banyak pekerja yang pulang-pergi dari luar kota.", "sentence_template": "Die Mieten in Ballungsräumen steigen rasant; [blank] pendeln immer mehr Berufstätige."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000327';
UPDATE exercises
SET prompt = '[Sprachbausteine] Lengkapi kolokasi administrasi dengan verba ''stellt'' yang bermakna ''menyediakan dana tambahan'':',
    content = '{"options": ["zur Verfügung", "in Frage", "in Kauf", "in Betrieb"], "translation": "Pemerintah daerah menyediakan anggaran tambahan untuk proyek-proyek iklim di tingkat lokal.", "sentence_template": "Die Gemeinde stellt für lokale Klimaprojekte zusätzliche Mittel [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000328';
UPDATE exercises
SET prompt = '[Sprachbausteine] Lengkapi pola proporsional dengan urutan kata ''kata sifat perbandingan + verba'':',
    content = '{"options": ["ist entspannter", "entspannt ist", "entspannter", "entspannter ist"], "translation": "Semakin awal seseorang memulai persiapan ujian, semakin tenang ia menghadapi hari ujian.", "sentence_template": "Je früher man mit der Prüfungsvorbereitung beginnt, desto [blank] man am Prüfungstag."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000329';
UPDATE exercises
SET prompt = '[Schreiben Teil 2] Lengkapi kalimat syarat formal tanpa ''wenn'' pada korespondensi bisnis:',
    content = '{"options": ["Hätten", "Wären", "Würden", "Sollten"], "translation": "Apabila Anda menyetujui jadwal yang telah diubah tersebut, mohon kesediaannya mengirimkan konfirmasi singkat.", "sentence_template": "[blank] Sie mit dem geänderten Termin einverstanden sein, bitte ich um eine kurze Bestätigung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000330';

-- 5. Fix U10 L2 #6 target_translation ('als ob') and disambiguate U9 L2 #6 tokens
UPDATE exercises
SET prompt = 'Susun kalimat proporsional: ''Semakin baik pendidikannya, semakin tinggi gajinya.''',
    content = '{"romaji": "/jeː ˈbɛsɐ diː ˈaʊ̯sbɪldʊŋ ɪst ˈdɛsto ˈhøːɐ ɪst das ɡəˈhalt/", "tokens": ["desto", "Je", "Ausbildung ist,", "das Gehalt.", "ist", "die", "besser", "höher"], "target_translation": "Semakin baik pendidikannya, semakin tinggi gajinya."}'::jsonb,
    correct_answer = '["Je", "besser", "die", "Ausbildung ist,", "desto", "höher", "ist", "das Gehalt."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000270';
UPDATE exercises
SET prompt = 'Susun kalimat untuk menyatakan kesan: ''Tampaknya seolah-olah kesepakatan itu sudah tercapai.''',
    content = '{"romaji": "/ɛs ziːt zoː aʊ̯s als ɔp ˈaɪ̯nə ˈaɪ̯nɪɡʊŋ bəˈʁaɪ̯ts ɛɐ̯ˈtsiːlt ˈvɔʁdn̩ ˈvɛːʁə/", "tokens": ["Es", "bereits", "wäre.", "eine", "als", "Einigung", "worden", "sieht", "so", "aus,", "ob", "erzielt"], "target_translation": "Tampaknya seolah-olah kesepakatan itu sudah tercapai."}'::jsonb,
    correct_answer = '["Es", "sieht", "so", "aus,", "als", "ob", "eine", "Einigung", "bereits", "erzielt", "worden", "wäre."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000302';

COMMIT;
