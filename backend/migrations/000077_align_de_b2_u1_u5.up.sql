-- Migration 000077: Deep alignment & bug fixes for German B2 Stage 1 (Units 1-5)
-- Scope:
--   1. Goal-based, jargon-free unit titles & <= 2-sentence unit descriptions for Units 1-5
--   2. Goal-based lesson titles & matching short_title (<= 48 chars, <= 7 words) across 20 lessons
--   3. Contextual listening prompts eliminating U2 L3 duplicate_exercise_in_lesson
--   4. Clean fill_blank prompts, pure-German sentence_template (fixing U4 L4 #1 Preisliste gender), full Indonesian translations, and unique sentence_builder token chunks
BEGIN;

-- 1. Goal-based Unit headers (Units 1-5)
UPDATE units
SET title = 'Media Digital, Privasi & Bahasa Berita',
    description = 'Kosakata kritis membahas digitalisasi, perlindungan data, dan kredibilitas media di Jerman. Pelajari cara memadatkan anak kalimat menjadi frasa resmi ala berita dan laporan bisnis.'
WHERE id = 'd5000001-0000-4000-8000-000000000001';

UPDATE units
SET title = 'Relokasi, Blue Card & Evaluasi Proyek',
    description = 'Kosakata imigrasi Jerman, penyetaraan ijazah, pajak, dan hak pekerja. Pelajari cara mengevaluasi skenario masa lalu, saran retrospektif, dan penyesalan secara akurat.'
WHERE id = 'd5000001-0000-4000-8000-000000000002';

UPDATE units
SET title = 'Teknologi, Produk & Ringkas Keterangan',
    description = 'Kosakata tim teknik, inovasi industri, dan pengelolaan proyek di Jerman. Pelajari cara meringkas penjelasan kata benda menjadi kata sifat partisip khas bacaan resmi.'
WHERE id = 'd5000001-0000-4000-8000-000000000003';

UPDATE units
SET title = 'Negosiasi, Klien & Laporan Status',
    description = 'Kosakata menyusun penawaran bisnis, kesepakatan tertulis, dan penanganan keluhan klien. Pelajari cara membedakan pasif proses yang sedang berjalan dari hasil akhir yang sudah rampung.'
WHERE id = 'd5000001-0000-4000-8000-000000000004';

UPDATE units
SET title = 'Kepemimpinan, Mentoring & Umpan Balik',
    description = 'Kosakata penilaian kinerja tahunan, umpan balik konstruktif, dan pembinaan tim. Pelajari variasi ungkapan berorientasi tindakan dan kemungkinan tanpa selalu mengulang kata kerja pasif.'
WHERE id = 'd5000001-0000-4000-8000-000000000005';

-- 2. Goal-based Lesson titles & matching short_title (Units 1-5, <= 48 chars & <= 7 words)
UPDATE lessons SET title = 'Bahasa Media, Privasi & Sumber Data', short_title = 'Bahasa Media, Privasi & Sumber Data' WHERE id = 'd5100001-0000-4000-8000-000000000001';
UPDATE lessons SET title = 'Padatkan Klausa ke Gaya Berita Resmi', short_title = 'Padatkan Klausa ke Gaya Berita Resmi' WHERE id = 'd5100001-0000-4000-8000-000000000002';
UPDATE lessons SET title = 'Debat Literasi Media & Perlindungan Data', short_title = 'Debat Literasi Media & Perlindungan Data' WHERE id = 'd5100001-0000-4000-8000-000000000003';
UPDATE lessons SET title = 'Siap Bahas Media & Gaya Resmi', short_title = 'Siap Bahas Media & Gaya Resmi' WHERE id = 'd5100001-0000-4000-8000-000000000004';
UPDATE lessons SET title = 'Kelola Blue Card, Visa & Kontrak', short_title = 'Kelola Blue Card, Visa & Kontrak' WHERE id = 'd5100001-0000-4000-8000-000000000005';
UPDATE lessons SET title = 'Evaluasi Keputusan & Skenario Lampau', short_title = 'Evaluasi Keputusan & Skenario Lampau' WHERE id = 'd5100001-0000-4000-8000-000000000006';
UPDATE lessons SET title = 'Konsultasi Imigrasi & Evaluasi Kerja', short_title = 'Konsultasi Imigrasi & Evaluasi Kerja' WHERE id = 'd5100001-0000-4000-8000-000000000007';
UPDATE lessons SET title = 'Siap Urus Relokasi & Evaluasi Lampau', short_title = 'Siap Urus Relokasi & Evaluasi Lampau' WHERE id = 'd5100001-0000-4000-8000-000000000008';
UPDATE lessons SET title = 'Kuasai Istilah Proyek & Inovasi Teknis', short_title = 'Kuasai Istilah Proyek & Inovasi Teknis' WHERE id = 'd5100001-0000-4000-8000-000000000009';
UPDATE lessons SET title = 'Ringkas Sifat Benda dengan Partisip', short_title = 'Ringkas Sifat Benda dengan Partisip' WHERE id = 'd5100001-0000-4000-8000-000000000010';
UPDATE lessons SET title = 'Pimpin Rapat Sprint & Laporan Teknis', short_title = 'Pimpin Rapat Sprint & Laporan Teknis' WHERE id = 'd5100001-0000-4000-8000-000000000011';
UPDATE lessons SET title = 'Siap Kelola Proyek & Teks Teknis', short_title = 'Siap Kelola Proyek & Teks Teknis' WHERE id = 'd5100001-0000-4000-8000-000000000012';
UPDATE lessons SET title = 'Susun Penawaran, Pesanan & Kesepakatan', short_title = 'Susun Penawaran, Pesanan & Kesepakatan' WHERE id = 'd5100001-0000-4000-8000-000000000013';
UPDATE lessons SET title = 'Bedakan Proses Kerja & Status Selesai', short_title = 'Bedakan Proses Kerja & Status Selesai' WHERE id = 'd5100001-0000-4000-8000-000000000014';
UPDATE lessons SET title = 'Negosiasi Kontrak & Tangani Klien', short_title = 'Negosiasi Kontrak & Tangani Klien' WHERE id = 'd5100001-0000-4000-8000-000000000015';
UPDATE lessons SET title = 'Siap Negosiasi Bisnis & Lapor Status', short_title = 'Siap Negosiasi Bisnis & Lapor Status' WHERE id = 'd5100001-0000-4000-8000-000000000016';
UPDATE lessons SET title = 'Evaluasi Kinerja, Mentoring & Apresiasi', short_title = 'Evaluasi Kinerja, Mentoring & Apresiasi' WHERE id = 'd5100001-0000-4000-8000-000000000017';
UPDATE lessons SET title = 'Variasikan Makna Pasif Secara Elegan', short_title = 'Variasikan Makna Pasif Secara Elegan' WHERE id = 'd5100001-0000-4000-8000-000000000018';
UPDATE lessons SET title = 'Beri Masukan Konstruktif & Bina Tim', short_title = 'Beri Masukan Konstruktif & Bina Tim' WHERE id = 'd5100001-0000-4000-8000-000000000019';
UPDATE lessons SET title = 'Siap Evaluasi Kinerja & Mentoring B2', short_title = 'Siap Evaluasi Kinerja & Mentoring B2' WHERE id = 'd5100001-0000-4000-8000-000000000020';

-- 3. Unique contextual listening prompts (U1-U5, resolving duplicate_exercise_in_lesson)
UPDATE exercises SET prompt = 'Dengarkan pernyataan mengenai verifikasi berita di media berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000005';
UPDATE exercises SET prompt = 'Dengarkan laporan singkat tentang dampak berita palsu berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000013';
UPDATE exercises SET prompt = 'Dengarkan pembukaan diskusi podcast seputar literasi digital remaja berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000017';
UPDATE exercises SET prompt = 'Dengarkan informasi kebijakan privasi bagi perusahaan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000022';
UPDATE exercises SET prompt = 'Dengarkan pandangan mengenai sikap masyarakat Jerman terhadap perlindungan data berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000028';
UPDATE exercises SET prompt = 'Dengarkan keterangan mengenai izin tinggal permanen pemegang Blue Card EU berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000037';
UPDATE exercises SET prompt = 'Dengarkan evaluasi proses pengajuan dokumen terlegalisasi berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000045';
UPDATE exercises SET prompt = 'Dengarkan refleksi soal waktu mencari apartemen sebelum pindah berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000049';
UPDATE exercises SET prompt = 'Dengarkan pertanyaan sopan pemohon di kantor imigrasi mengenai kelengkapan berkas berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000054';
UPDATE exercises SET prompt = 'Dengarkan skenario pengandaian tentang penyetaraan ijazah berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000060';
UPDATE exercises SET prompt = 'Dengarkan prosedur dokumentasi kebutuhan klien berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000069';
UPDATE exercises SET prompt = 'Dengarkan penjelasan sifat wajib tonggak proyek dalam notulen berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000077';
UPDATE exercises SET prompt = 'Dengarkan laporan penundaan pengiriman modul akibat kendala antarmuka berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000081';
UPDATE exercises SET prompt = 'Dengarkan usulan prioritas fitur dalam rapat tim produk berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000086';
UPDATE exercises SET prompt = 'Dengarkan laporan pencapaian standar keamanan setelah pembaruan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000092';
UPDATE exercises SET prompt = 'Dengarkan kaidah dokumentasi kesepakatan lisan bisnis berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000101';
UPDATE exercises SET prompt = 'Dengarkan pemberitahuan proses pengemasan dan kesiapan kirim barang berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000109';
UPDATE exercises SET prompt = 'Dengarkan tanggapan empatik perusahaan atas keluhan klien berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000113';
UPDATE exercises SET prompt = 'Dengarkan usulan termin pembayaran dalam negosiasi kontrak berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000118';
UPDATE exercises SET prompt = 'Dengarkan kronologi persetujuan kontrak setelah penyesuaian penawaran berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000124';
UPDATE exercises SET prompt = 'Dengarkan pandangan tentang dampak apresiasi terhadap motivasi tim berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000133';
UPDATE exercises SET prompt = 'Dengarkan penjelasan manfaat mentoring rutin bagi karyawan baru berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000141';
UPDATE exercises SET prompt = 'Dengarkan prinsip penyampaian kritik objektif dalam budaya tim berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000145';
UPDATE exercises SET prompt = 'Dengarkan pertanyaan manajer mengenai rencana pelatihan karyawan berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000150';
UPDATE exercises SET prompt = 'Dengarkan penilaian kejelasan dan keterterapan target kinerja tim berikut, lalu pilih transkrip yang tepat:' WHERE id = 'd5200001-0000-4000-8000-000000000156';

-- 4. Fill-blank clean prompts, pure-German sentence_template & full Indonesian translations
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''perlindungan data pribadi'' dalam layanan digital Jerman:',
    content = '{"options": ["die Quelle", "die Glaubwürdigkeit", "die Informationsflut", "der Datenschutz"], "translation": "Di Jerman, perlindungan data pribadi memainkan peran sentral dalam layanan digital karena adanya regulasi DSGVO.", "sentence_template": "In Deutschland spielt [blank] bei digitalen Diensten wegen der DSGVO eine zentrale Rolle."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000001';
UPDATE exercises
SET prompt = 'Pilih istilah yang tepat untuk ''kredibilitas'' suatu sumber sebelum membagikan artikel:',
    content = '{"options": ["Informationsflut", "Datenschutz", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Sebelum membagikan sebuah artikel, seseorang sebaiknya selalu memeriksa kredibilitas sumbernya secara kritis.", "sentence_template": "Vor dem Teilen eines Artikels sollte man stets die [blank] der Quelle kritisch prüfen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000002';
UPDATE exercises
SET prompt = 'Lengkapi kalimat tentang ''banjir informasi'' di media sosial dengan kata benda yang tepat:',
    content = '{"options": ["Digitalisierung", "Quelle", "Glaubwürdigkeit", "Informationsflut"], "translation": "Di tengah banjir informasi harian di media sosial, sulit untuk menyaring hal-hal yang penting.", "sentence_template": "Angesichts der täglichen [blank] in sozialen Netzwerken fällt es schwer, Wesentliches zu filtern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000003';
UPDATE exercises
SET prompt = 'Pilih kata benda untuk proses ''digitalisasi'' layanan pemerintahan Jerman:',
    content = '{"options": ["Quelle", "Digitalisierung", "Glaubwürdigkeit", "Informationsflut"], "translation": "Digitalisasi administrasi publik berjalan lambat di banyak kota di Jerman.", "sentence_template": "Die [blank] der öffentlichen Verwaltung schreitet in vielen deutschen Städten langsam voran."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000004';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''sumber referensi'' data dalam laporan:',
    content = '{"options": ["Quelle", "Informationsflut", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Sumber referensi mana yang Anda gunakan untuk statistik ini di dalam laporan?", "sentence_template": "Welche [blank] haben Sie für diese Statistik im Bericht herangezogen?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000008';
UPDATE exercises
SET prompt = 'Ubah klausa ''Nachdem das Gesetz verabschiedet wurde'' ke frasa nomina gaya berita resmi:',
    content = '{"options": ["Während der Verabschiedung", "Wegen der Verabschiedung", "Vor der Verabschiedung", "Nach der Verabschiedung"], "translation": "Setelah undang-undang tersebut disahkan, peraturan baru mulai berlaku.", "sentence_template": "[blank] des Gesetzes traten neue Regeln in Kraft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000009';
UPDATE exercises
SET prompt = 'Padatkan anak kalimat alasan ''Weil die Daten unsicher gespeichert waren'' menjadi frasa resmi:',
    content = '{"options": ["Bei der unsicheren Speicherung", "Ohne die unsichere Speicherung", "Trotz der unsicheren Speicherung", "Wegen der unsicheren Speicherung"], "translation": "Karena penyimpanan data yang tidak aman tersebut, terjadilah sebuah insiden.", "sentence_template": "[blank] der Daten kam es zu einem Vorfall."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000010';
UPDATE exercises
SET prompt = 'Ubah klausa konsesif ''Obwohl viele Nutzer protestierten'' menjadi frasa nomina padat:',
    content = '{"options": ["Wegen der Proteste", "Nach den Protesten", "Durch die Proteste", "Trotz der Proteste"], "translation": "Meskipun banyak pengguna memprotes, kebijakan tersebut tetap berlaku.", "sentence_template": "[blank] vieler Nutzer blieb die Richtlinie bestehen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000011';
UPDATE exercises
SET prompt = 'Padatkan klausa tujuan ''Um die Privatsphäre zu schützen'' menjadi frasa resmi di awal kalimat:',
    content = '{"options": ["Beim Schutz", "Nach dem Schutz", "Vom Schutz", "Zum Schutz"], "translation": "Untuk melindungi privasi, banyak orang menggunakan aplikasi pesan terenkripsi.", "sentence_template": "[blank] der Privatsphäre nutzen viele verschlüsselte Messenger."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000012';
UPDATE exercises
SET prompt = 'Ubah frasa nomina ''Bei steigender Mediennutzung'' kembali menjadi anak kalimat utuh:',
    content = '{"options": ["Obwohl die Mediennutzung steigt", "Nachdem die Mediennutzung stieg", "Damit die Mediennutzung steigt", "Wenn die Mediennutzung steigt"], "translation": "Ketika penggunaan media meningkat, durasi konsentrasi sering kali menurun.", "sentence_template": "[blank], sinkt oft die Konzentrationsdauer."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000016';
UPDATE exercises
SET prompt = 'Lengkapi ungkapan bersikap kritis dalam diskusi B2 dengan partikel verba terpisah yang tepat:',
    content = '{"options": ["entgegen", "gegenüber", "dazwischen", "hinterher"], "translation": "Saya bersikap kritis terhadap pengawasan secara menyeluruh.", "sentence_template": "Ich stehe der vollständigen Überwachung kritisch [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000018';
UPDATE exercises
SET prompt = 'Pilih kata hubung pasangan yang tepat setelah ''Einerseits'' saat menanggapi argumen:',
    content = '{"options": ["trotzdem", "außerdem", "deshalb", "andererseits"], "translation": "Di satu sisi digitalisasi menghemat waktu, di sisi lain muncul risiko keamanan baru.", "sentence_template": "Einerseits spart Digitalisierung Zeit, [blank] entstehen neue Sicherheitsrisiken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000019';
UPDATE exercises
SET prompt = 'Pilih penanda penutup presentasi B2 yang berarti ''secara ringkas / sebagai kesimpulan'':',
    content = '{"options": ["Anfänglich", "Zusammenfassend", "Eigentlich", "Stattdessen"], "translation": "Sebagai kesimpulan dapat dikatakan bahwa perlindungan data dan inovasi dapat berjalan seiring.", "sentence_template": "[blank] lässt sich sagen, dass Datenschutz und Innovation vereinbar sind."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000023';
UPDATE exercises
SET prompt = 'Ubah klausa waktu ''Während die Daten analysiert werden'' menjadi frasa nomina gaya berita:',
    content = '{"options": ["Nach der Analyse", "Während der Analyse", "Trotz der Analyse", "Vor der Analyse"], "translation": "Selama analisis data berlangsung, sistem tidak boleh dimatikan.", "sentence_template": "[blank] der Daten darf das System nicht abgeschaltet werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000025';
UPDATE exercises
SET prompt = 'Lengkapi kalimat bacaan resmi mengenai ''kredibilitas'' sebuah berita:',
    content = '{"options": ["Informationsflut", "Verabschiedung", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Kredibilitas suatu berita sering kali baru dapat dinilai setelah membandingkan beberapa media independen.", "sentence_template": "Die [blank] einer Nachricht lässt sich oft erst durch den Vergleich mehrerer unabhängiger Medien beurteilen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000026';
UPDATE exercises
SET prompt = 'Pilih padanan nominal resmi untuk klausa sebab ''Weil das Passwort zu schwach war'':',
    content = '{"options": ["Trotz des zu schwachen Passworts", "Nach dem zu schwachen Passwort", "Für das zu schwache Passwort", "Aufgrund des zu schwachen Passworts"], "translation": "Karena kata sandi yang terlalu lemah tersebut, akun itu berhasil diretas.", "sentence_template": "[blank] wurde das Konto gehackt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000027';
UPDATE exercises
SET prompt = 'Ubah frasa nomina ''Nach der Veröffentlichung des Berichts'' kembali menjadi anak kalimat waktu:',
    content = '{"options": ["Während der Bericht veröffentlicht wird", "Bevor der Bericht veröffentlicht wurde", "Obwohl der Bericht veröffentlicht wurde", "Nachdem der Bericht veröffentlicht worden war"], "translation": "Setelah laporan tersebut diterbitkan, pihak instansi langsung bereaksi.", "sentence_template": "[blank], reagierte die Behörde sofort."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000031';
UPDATE exercises
SET prompt = 'Lengkapi kalimat tentang proses ''digitalisasi'' arsip pemerintah dengan kata benda yang tepat:',
    content = '{"options": ["Informationsflut", "Quelle", "Glaubwürdigkeit", "Digitalisierung"], "translation": "Dalam kerangka digitalisasi, berkas-berkas dialihkan secara bertahap ke sistem elektronik.", "sentence_template": "Im Rahmen der [blank] werden Akten schrittweise in elektronische Systeme überführt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000032';
UPDATE exercises
SET prompt = 'Pilih istilah izin tinggal khusus bagi tenaga ahli non-UE berkualifikasi tinggi di Jerman:',
    content = '{"options": ["Blaue Karte EU", "Kündigungsfrist", "Anerkennung", "Ausländerbehörde"], "translation": "Bagi tenaga ahli berkualifikasi tinggi dari negara non-UE, Blaue Karte EU merupakan jalur cepat menuju Jerman.", "sentence_template": "Für hochqualifizierte Fachkräfte aus Nicht-EU-Staaten ist die [blank] ein schneller Weg nach Deutschland."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000033';
UPDATE exercises
SET prompt = 'Pilih nama lembaga resmi di Jerman tempat mengurus perpanjangan visa (''kantor imigrasi''):',
    content = '{"options": ["Ausländerbehörde", "Anerkennung", "Blaue Karte EU", "Arbeitserlaubnis"], "translation": "Sebelum masa berlaku visa Anda habis, Anda harus membuat janji temu tepat waktu di kantor imigrasi.", "sentence_template": "Vor dem Ablauf Ihres Visums müssen Sie rechtzeitig einen Termin bei der [blank] vereinbaren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000034';
UPDATE exercises
SET prompt = 'Lengkapi istilah yang berarti ''pengakuan / penyetaraan'' resmi ijazah luar negeri di Jerman:',
    content = '{"options": ["Ausländerbehörde", "Aufenthaltstitel", "Arbeitserlaubnis", "Anerkennung"], "translation": "Tanpa penyetaraan resmi ijazah perguruan tinggi, seseorang tidak dapat bekerja di profesi yang teregulasi.", "sentence_template": "Ohne die offizielle [blank] des Hochschulabschlusses kann man in reglementierten Berufen nicht arbeiten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000035';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin yang tepat untuk ''izin tinggal resmi'':',
    content = '{"options": ["Anerkennung", "Arbeitserlaubnis", "Ausländerbehörde", "Aufenthaltstitel"], "translation": "Izin tinggal berjangka saya telah diperpanjang selama tiga tahun.", "sentence_template": "Mein befristeter [blank] wurde um drei Jahre verlängert."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000036';
UPDATE exercises
SET prompt = 'Lengkapi kalimat kontrak kerja mengenai syarat ''izin kerja'' di Jerman:',
    content = '{"options": ["Arbeitserlaubnis", "Blaue Karte EU", "Ausländerbehörde", "Anerkennung"], "translation": "Dalam kontrak kerja, seseorang sebaiknya memperhatikan gaji, jatah cuti, dan izin kerja secara saksama.", "sentence_template": "Im Arbeitsvertrag sollte man besonders auf das Gehalt, den Urlaub und die [blank] achten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000040';
UPDATE exercises
SET prompt = 'Lengkapi pengandaian masa lalu untuk verba ''bekommen'' (''akan sudah mendapatkan''):',
    content = '{"options": ["hätte", "würde", "hatte", "wäre"], "translation": "Seandainya saya memesan janji temu lebih awal, saya pasti sudah mendapatkan visanya tepat waktu.", "sentence_template": "Wenn ich früher einen Termin gebucht hätte, [blank] ich das Visum rechtzeitig bekommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000041';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu pengandaian lampau yang tepat untuk verba perpindahan ''ankommen'':',
    content = '{"options": ["hätten", "würden", "waren", "wären"], "translation": "Seandainya kita berangkat lebih tepat waktu, kita tidak akan tiba terlambat di kantor instansi.", "sentence_template": "Wenn wir pünktlicher losgefahren wären, [blank] wir nicht zu spät bei der Behörde angekommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000042';
UPDATE exercises
SET prompt = 'Lengkapi penyesalan masa lalu dengan kata kerja modal (''seharusnya membaca lebih teliti''):',
    content = '{"options": ["hätte", "würde", "konnte", "wäre"], "translation": "Saya seharusnya membaca kontrak itu lebih teliti sebelum menandatanganinya.", "sentence_template": "Ich [blank] den Vertrag vor der Unterschrift gründlicher lesen sollen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000043';
UPDATE exercises
SET prompt = 'Pilih kata bantu pengandaian masa lalu untuk kata kerja ''ausfüllen'':',
    content = '{"options": ["wäre", "hätte", "würde", "hatte"], "translation": "Tanpa bantuanmu, saya tidak akan pernah selesai mengisi seluruh formulir itu sendirian.", "sentence_template": "Ohne deine Hilfe [blank] ich die ganzen Formulare niemals allein ausgefüllt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000044';
UPDATE exercises
SET prompt = 'Pilih kata bantu pengandaian masa lalu yang sesuai untuk verba pindah tempat ''umziehen'':',
    content = '{"options": ["würde", "war", "hätte", "wäre"], "translation": "Seandainya dia menerima tawaran kerja di München itu, tahun lalu dia pasti sudah pindah ke Bayern.", "sentence_template": "Wenn sie das Jobangebot in München angenommen hätte, [blank] sie letztes Jahr nach Bayern umgezogen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000048';
UPDATE exercises
SET prompt = 'Lengkapi kalimat evaluasi proyek berikut dalam bentuk pengandaian masa lalu:',
    content = '{"options": ["hätten", "hatten", "würden", "wären"], "translation": "Seandainya kita mengenali risiko itu lebih awal, kita pasti sudah menghemat banyak waktu.", "sentence_template": "Wenn wir das Risiko früher erkannt hätten, [blank] wir viel Zeit gespart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000050';
UPDATE exercises
SET prompt = 'Pilih urutan kata kerja di ujung kalimat penyesalan pasif-kausatif (''seharusnya meminta dibuatkan''):',
    content = '{"options": ["lassen müssen", "müssen lassen", "lassen gemusst", "gelassen müssen"], "translation": "Anda seharusnya meminta terjemahan itu dibuat oleh penerjemah tersumpah.", "sentence_template": "Sie hätten die Übersetzung von einem vereidigten Übersetzer anfertigen [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000051';
UPDATE exercises
SET prompt = 'Lengkapi saran retrospektif berikut dengan bentuk pengandaian masa lalu yang tepat:',
    content = '{"options": ["wäre", "hatte", "hätte", "würde"], "translation": "Seandainya berada di posisimu, saya dulu pasti sudah bernegosiasi ulang sekali lagi.", "sentence_template": "An deiner Stelle [blank] ich noch einmal nachverhandelt."}'::jsonb,
    explanation = '''An deiner Stelle hätte ich ...'' = seandainya berada di posisimu, saya dulu pasti sudah ...'
WHERE id = 'd5200001-0000-4000-8000-000000000055';
UPDATE exercises
SET prompt = 'Lengkapi pengandaian pasif masa lalu berikut dengan kata bantu yang tepat:',
    content = '{"options": ["würde", "hätte", "wäre", "ist"], "translation": "Seandainya perusahaan tempat saya bekerja langsung menandatangani formulir itu, permohonan tidak akan tertunda.", "sentence_template": "Wenn mein Arbeitgeber das Formular sofort unterschrieben hätte, [blank] der Antrag nicht verzögert worden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000057';
UPDATE exercises
SET prompt = 'Pilih bentuk deklinasi kepemilikan (Genitiv) yang tepat untuk frasa ''Blaue Karte EU'':',
    content = '{"options": ["Blauen Karte EU", "Arbeitserlaubnis", "Anerkennung", "Ausländerbehörde"], "translation": "Untuk pengajuan Blaue Karte EU diperlukan ijazah perguruan tinggi yang diakui serta batas gaji minimum.", "sentence_template": "Für die Beantragung der [blank] ist ein anerkanntes Hochschulstudium sowie ein Mindestgehalt erforderlich."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000058';
UPDATE exercises
SET prompt = 'Pilih bentuk pengandaian masa lalu yang sesuai untuk subjek akrab ''du'':',
    content = '{"options": ["würdest", "wärest", "hättest", "hattest"], "translation": "Kamu seharusnya tidak membatalkan janji temu di kantor imigrasi itu.", "sentence_template": "Du [blank] den Termin bei der Ausländerbehörde nicht absagen dürfen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000059';
UPDATE exercises
SET prompt = 'Lengkapi kalimat pengalaman imigrasi berikut dengan nama kantor resmi yang tepat:',
    content = '{"options": ["Ausländerbehörde", "Arbeitserlaubnis", "Anerkennung", "Blauen Karte EU"], "translation": "Di kantor imigrasi, saya harus menunjukkan paspor, kontrak kerja, dan surat keterangan domisili.", "sentence_template": "Bei der [blank] musste ich meinen Reisepass, den Arbeitsvertrag und die Meldebestätigung vorlegen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000063';
UPDATE exercises
SET prompt = 'Lengkapi kalimat penyesalan tentang peluang bernegosiasi di masa lalu berikut:',
    content = '{"options": ["würde", "konnte", "hätte", "wäre"], "translation": "Dia menyesalinya, karena waktu itu dia sebenarnya bisa bernegosiasi lebih baik dalam bahasa Jerman.", "sentence_template": "Er bereut es, denn er [blank] damals besser auf Deutsch verhandeln können."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000064';
UPDATE exercises
SET prompt = 'Pilih istilah teknis Jerman yang tepat untuk ''antarmuka'' penghubung dua sistem:',
    content = '{"options": ["Schnittstelle", "Fehlerbehebung", "Machbarkeit", "Anforderung"], "translation": "Antarmuka baru tersebut menghubungkan sistem kasir kami secara langsung dengan manajemen gudang.", "sentence_template": "Die neue [blank] verbindet unser Kassensystem direkt mit der Lagerverwaltung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000065';
UPDATE exercises
SET prompt = 'Lengkapi kalimat evaluasi awal proyek dengan kata benda yang berarti ''kelayakan'' teknis dan ekonomi:',
    content = '{"options": ["Anforderung", "Machbarkeit", "Fehlerbehebung", "Schnittstelle"], "translation": "Sebelum melakukan pengembangan, kami memeriksa kelayakan teknis dan ekonomis dari ide tersebut.", "sentence_template": "Bevor wir entwickeln, prüfen wir die technische und wirtschaftliche [blank] der Idee."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000066';
UPDATE exercises
SET prompt = 'Pilih kata benda maskulin untuk ''tonggak capaian utama'' jadwal proyek:',
    content = '{"options": ["Meilenstein", "Fehlerbehebung", "Anforderung", "Schnittstelle"], "translation": "Dengan berakhirnya fase pengujian, kami telah mencapai tonggak capaian terpenting kuartal ini.", "sentence_template": "Mit dem Abschluss der Testphase haben wir den wichtigsten [blank] des Quartals erreicht."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000067';
UPDATE exercises
SET prompt = 'Pilih istilah yang berarti ''perbaikan kendala / kesalahan'' menjelang rilis produk:',
    content = '{"options": ["Machbarkeit", "Anforderung", "Schnittstelle", "Fehlerbehebung"], "translation": "Minggu ini tim berfokus penuh pada perbaikan kendala menjelang peluncuran produk.", "sentence_template": "Das Team konzentriert sich diese Woche vollständig auf die [blank] vor dem Produktstart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000068';
UPDATE exercises
SET prompt = 'Lengkapi pertanyaan spesifikasi klien dengan bentuk jamak untuk ''persyaratan'':',
    content = '{"options": ["Anforderungen", "Schnittstellen", "Fehlerbehebungen", "Meilensteine"], "translation": "Persyaratan apa saja yang diajukan pemberi kerja terhadap keamanan data perangkat lunak baru ini?", "sentence_template": "Welche [blank] stellt der Auftraggeber an die Datensicherheit der neuen Software?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000072';
UPDATE exercises
SET prompt = 'Bentuk kata sifat partisip bermakna aktif (''yang berkembang pesat'') dari ''wachsen'':',
    content = '{"options": ["gewachsene", "wachsend", "wachsen", "wachsende"], "translation": "Teknologi yang berkembang pesat mengubah seluruh sektor industri.", "sentence_template": "Die schnell [blank] Technologie verändert ganze Branchen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000073';
UPDATE exercises
SET prompt = 'Pilih kata sifat partisip bermakna sudah selesai (''yang dirilis kemarin'') dari ''veröffentlichen'':',
    content = '{"options": ["veröffentlichende", "veröffentlicht", "veröffentlichen", "veröffentlichte"], "translation": "Pembaruan yang dirilis kemarin mengatasi beberapa celah keamanan.", "sentence_template": "Das gestern [blank] Update behebt mehrere Sicherheitslücken."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000074';
UPDATE exercises
SET prompt = 'Lengkapi iklan lowongan kerja dengan partisip bermakna aktif untuk objek maskulin (''yang bekerja mandiri''):',
    content = '{"options": ["arbeitenden", "arbeitender", "arbeitende", "gearbeiteten"], "translation": "Kami mencari seorang pemimpin proyek yang bekerja secara mandiri.", "sentence_template": "Wir suchen einen selbstständig [blank] Projektleiter."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000075';
UPDATE exercises
SET prompt = 'Lengkapi subjek jamak setelah ''alle'' dengan bentuk partisip pasif yang benar (''yang telah diserahkan''):',
    content = '{"options": ["eingereichten", "eingereichte", "einreichenden", "eingereichter"], "translation": "Semua usulan yang telah diserahkan tepat waktu akan dibahas besok.", "sentence_template": "Alle rechtzeitig [blank] Vorschläge werden morgen besprochen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000076';
UPDATE exercises
SET prompt = 'Bedakan makna pasif vs aktif untuk kata sifat di depan maskulin tunggal (''pelanggan yang puas''):',
    content = '{"options": ["zufriedengestellte", "zufriedenstellend", "zufriedenstellender", "zufriedengestellter"], "translation": "Pelanggan yang puas akan merekomendasikan produk tersebut kepada orang lain.", "sentence_template": "Ein [blank] Kunde empfiehlt das Produkt weiter."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000080';
UPDATE exercises
SET prompt = 'Lengkapi pertanyaan rapat tim teknis mengenai jadwal ''tonggak proyek'':',
    content = '{"options": ["Schnittstelle", "Meilenstein", "Machbarkeit", "Fehlerbehebung"], "translation": "Dapatkah kita menepati tonggak proyek yang direncanakan meskipun ada kendala sistem ini?", "sentence_template": "Können wir den geplanten [blank] trotz des Bugs einhalten?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000082';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''perbaikan kendala'' yang sedang berlangsung:',
    content = '{"options": ["Fehlerbehebung", "Anforderung", "Machbarkeit", "Meilenstein"], "translation": "Perbaikan kendala yang sedang berlangsung saat ini tidak menghambat tim lain.", "sentence_template": "Die laufende [blank] blockiert derzeit keine anderen Teams."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000083';
UPDATE exercises
SET prompt = 'Pilih kata sifat yang berarti ''layak / dapat diwujudkan secara teknis'':',
    content = '{"options": ["behoben", "angefordert", "machbar", "geschnitten"], "translation": "Menurut pandangan saya, solusi yang diusulkan tersebut layak dilaksanakan secara teknis.", "sentence_template": "Aus meiner Sicht ist die vorgeschlagene Lösung technisch [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000087';
UPDATE exercises
SET prompt = 'Bentuk kata sifat partisip aktif dari ''voranschreiten'' (''yang melaju pesat''):',
    content = '{"options": ["vorangeschrittene", "voranschreitend", "vorangeschritten", "voranschreitende"], "translation": "Otomatisasi yang melaju pesat menghadirkan tantangan baru bagi berbagai perusahaan.", "sentence_template": "Die rasch [blank] Automatisierung stellt Unternehmen vor neue Herausforderungen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000089';
UPDATE exercises
SET prompt = 'Bentuk kata sifat partisip pasif dari ''vorstellen'' (''yang dipresentasikan''):',
    content = '{"options": ["vorgestellt", "vorstellen", "vorstellende", "vorgestellte"], "translation": "Rancangan yang dipresentasikan pada rapat terakhir tersebut telah disetujui oleh pimpinan perusahaan.", "sentence_template": "Der im letzten Meeting [blank] Entwurf wurde von der Geschäftsleitung genehmigt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000090';
UPDATE exercises
SET prompt = 'Lengkapi kalimat teknis mengenai ''antarmuka'' penghubung dua basis data:',
    content = '{"options": ["Machbarkeit", "Anforderung", "Fehlerbehebung", "Schnittstelle"], "translation": "Tanpa antarmuka yang stabil, kedua basis data tersebut tidak dapat disinkronkan.", "sentence_template": "Ohne eine stabile [blank] können die beiden Datenbanken nicht synchronisiert werden."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000091';
UPDATE exercises
SET prompt = 'Bentuk kata sifat partisip aktif dari ''sinken'' (''yang terus menurun'') sesudah ''mit'':',
    content = '{"options": ["gesunkenen", "sinkende", "gesunkene", "sinkenden"], "translation": "Kami membutuhkan solusi dengan biaya yang terus menurun.", "sentence_template": "Wir benötigen eine Lösung mit [blank] Kosten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000095';
UPDATE exercises
SET prompt = 'Pilih istilah yang tepat untuk ''perbaikan kendala'' prototipe dalam kalimat berikut:',
    content = '{"options": ["Meilenstein", "Schnittstelle", "Anforderung", "Fehlerbehebung"], "translation": "Perbaikan kendala pada prototipe tersebut ternyata memakan lebih banyak usaha daripada perkiraan.", "sentence_template": "Die [blank] des Prototyps erwies sich als aufwendiger als erwartet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000096';
UPDATE exercises
SET prompt = 'Pilih kata benda feminin yang tepat untuk ''negosiasi'' bisnis:',
    content = '{"options": ["Lieferzeit", "Vereinbarung", "Auftrag", "Verhandlung"], "translation": "Setelah negosiasi intensif, kedua belah pihak menyepakati potongan harga sebesar sepuluh persen.", "sentence_template": "Nach intensiver [blank] einigten sich beide Seiten auf einen Rabatt von zehn Prozent."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000097';
UPDATE exercises
SET prompt = 'Lengkapi kalimat surat pengantar bisnis dengan istilah untuk ''penawaran resmi'':',
    content = '{"options": ["Auftrag", "Lieferzeit", "Angebot", "Vereinbarung"], "translation": "Terima kasih atas minat Anda; terlampir Anda menerima penawaran resmi tidak mengikat dari kami.", "sentence_template": "Vielen Dank für Ihr Interesse; anbei erhalten Sie unser unverbindliches [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000098';
UPDATE exercises
SET prompt = 'Pilih istilah untuk ''waktu pengiriman'' barang saat permintaan tinggi:',
    content = '{"options": ["Verhandlung", "Angebot", "Lieferzeit", "Vereinbarung"], "translation": "Karena tingginya permintaan, waktu pengiriman saat ini diperpanjang menjadi tiga minggu.", "sentence_template": "Wegen hoher Nachfrage verlängert sich die [blank] derzeit auf drei Wochen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000099';
UPDATE exercises
SET prompt = 'Lengkapi konfirmasi penerimaan klien dengan kata benda maskulin untuk ''pesanan / mandat proyek'':',
    content = '{"options": ["Angebot", "Verhandlung", "Auftrag", "Lieferzeit"], "translation": "Kami sangat senang atas pesanan Anda dan segera memulai pelaksanaannya.", "sentence_template": "Wir freuen uns sehr über Ihren [blank] und beginnen umgehend mit der Umsetzung."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000100';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''kesepakatan'' tenggat pembayaran:',
    content = '{"options": ["Vereinbarung", "Verhandlung", "Angebot", "Lieferzeit"], "translation": "Sesuai kesepakatan kita, pembayaran dilakukan dalam waktu tiga puluh hari setelah faktur diterima.", "sentence_template": "Gemäß unserer [blank] erfolgt die Zahlung innerhalb von dreißig Tagen nach Rechnungseingang."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000104';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu pasif untuk proses yang SEDANG diperiksa saat ini (''gerade''):',
    content = '{"options": ["wurde", "war", "ist", "wird"], "translation": "Kontrak tersebut saat ini sedang diperiksa oleh departemen hukum kami.", "sentence_template": "Der Vertrag [blank] gerade von unserer Rechtsabteilung geprüft."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000105';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu yang menekankan HASIL akhir yang sudah berlaku (''bereits''):',
    content = '{"options": ["wird", "hat", "wurde", "ist"], "translation": "Kontrak tersebut sudah berada dalam status tertandatangani oleh kedua belah pihak.", "sentence_template": "Der Vertrag [blank] bereits von beiden Parteien unterschrieben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000106';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu pasif yang menyoroti PROSES rutin yang berulang setiap sore:',
    content = '{"options": ["werden", "haben", "sind", "waren"], "translation": "Ruang-ruang kantor dikunci setiap malam pada pukul delapan belas.", "sentence_template": "Die Büros [blank] jeden Abend um achtzehn Uhr abgeschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000107';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu untuk menyatakan KEADAAN gedung setelah jam operasional:',
    content = '{"options": ["wird", "war", "ist", "hat"], "translation": "Mulai pukul sembilan belas gedung berada dalam keadaan tertutup sepenuhnya.", "sentence_template": "Ab neunzehn Uhr [blank] das Gebäude vollständig geschlossen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000108';
UPDATE exercises
SET prompt = 'Pilih bentuk lampau untuk menyatakan KEADAAN berkas yang sudah siap saat kami tiba:',
    content = '{"options": ["wurden", "waren", "sind", "hatten"], "translation": "Ketika kami tiba di ruang konferensi, semua berkas sudah berada dalam keadaan siap.", "sentence_template": "Als wir im Konferenzraum ankamen, [blank] alle Unterlagen schon vorbereitet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000112';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu pasif untuk menyatakan pengiriman sedang diproses secara prioritas:',
    content = '{"options": ["ist", "hat", "war", "wird"], "translation": "Kami sangat menyesalkan keterlambatan ini; pengiriman Anda sudah sedang diproses secara prioritas.", "sentence_template": "Die Verzögerung tut uns sehr leid; Ihre Sendung [blank] bereits priorisiert bearbeitet."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000114';
UPDATE exercises
SET prompt = 'Lengkapi tawaran negosiasi yang santun dengan modal pengandaian (''dapat memberi kelonggaran''):',
    content = '{"options": ["würden", "sind", "könnten", "müssten"], "translation": "Untuk jumlah pembelian yang lebih besar, kami dapat memberikan kelonggaran harga kepada Anda.", "sentence_template": "Bei einer größeren Abnahmemenge [blank] wir Ihnen preislich entgegenkommen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000115';
UPDATE exercises
SET prompt = 'Lengkapi konfirmasi akhir rapat negosiasi dengan kata benda untuk ''kesepakatan'':',
    content = '{"options": ["Vereinbarung", "Lieferzeit", "Verhandlung", "Angebot"], "translation": "Kalau begitu saya catat bahwa kesepakatan ini mulai berlaku sejak tanggal satu Mei.", "sentence_template": "Dann halte ich fest, dass die [blank] ab dem ersten Mai gilt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000119';
UPDATE exercises
SET prompt = 'Pilih bentuk yang tepat untuk menyatakan proses penyusunan daftar harga yang sedang berlangsung:',
    content = '{"options": ["ist", "war", "hat", "wird"], "translation": "Daftar harga baru tersebut saat ini sedang disusun.", "sentence_template": "Die neue Preisliste [blank] momentan erstellt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000121';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu untuk status keluhan yang sudah selesai sejak kemarin (''seit gestern''):',
    content = '{"options": ["wurde", "wird", "ist", "hat"], "translation": "Keluhan tersebut sudah terselesaikan sepenuhnya sejak kemarin.", "sentence_template": "Die Reklamation [blank] seit gestern vollständig geklärt."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000122';
UPDATE exercises
SET prompt = 'Pilih istilah yang berarti ''waktu pengiriman'' yang terpaksa diperpanjang akibat kendala pasokan:',
    content = '{"options": ["Lieferzeit", "Vereinbarung", "Verhandlung", "Auftrag"], "translation": "Akibat hambatan pasokan, kami sayangnya harus memperpanjang waktu pengiriman selama lima hari kerja.", "sentence_template": "Aufgrund von Lieferengpässen müssen wir die [blank] leider um fünf Werktage verlängern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000123';
UPDATE exercises
SET prompt = 'Pilih kata benda netral yang sesuai setelah ''das geänderte'' (''penawaran yang direvisi''):',
    content = '{"options": ["Verhandlung", "Lieferzeit", "Auftrag", "Angebot"], "translation": "Apakah penawaran yang sudah diubah tersebut telah dikirimkan ke departemen pembelian?", "sentence_template": "Ist das geänderte [blank] bereits an die Einkaufsabteilung geschickt worden?"}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000127';
UPDATE exercises
SET prompt = 'Pilih pelengkap pasif proses yang masih berlangsung saat aktivitas lain disiapkan:',
    content = '{"options": ["geprüft werden", "geprüft waren", "prüfen werden", "geprüft sind"], "translation": "Sementara kontrak-kontraknya masih sedang diperiksa, tim sudah mempersiapkan serah terimanya.", "sentence_template": "Während die Verträge noch [blank], bereitet das Team bereits die Übergabe vor."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000128';
UPDATE exercises
SET prompt = 'Pilih istilah resmi Jerman untuk ''sesi evaluasi kinerja tahunan'' karyawan:',
    content = '{"options": ["Rückmeldung", "Kritikfähigkeit", "Mitarbeitergespräch", "Führungskraft"], "translation": "Dalam sesi evaluasi tahunan karyawan, kami membahas target yang tercapai dan rencana pengembangan.", "sentence_template": "Im jährlichen [blank] besprechen wir erreichte Ziele und Entwicklungswünsche."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000129';
UPDATE exercises
SET prompt = 'Lengkapi kalimat kepemimpinan dengan kata benda yang berarti ''pimpinan / manajer'':',
    content = '{"options": ["Rückmeldung", "Kritikfähigkeit", "Führungskraft", "Anerkennung"], "translation": "Pimpinan yang baik menumbuhkan kepercayaan dalam tim dan mendelegasikan tanggung jawab secara jelas.", "sentence_template": "Eine gute [blank] fördert das Vertrauen im Team und delegiert Verantwortung klar."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000130';
UPDATE exercises
SET prompt = 'Pilih padanan kata benda baku Jerman untuk ''umpan balik'':',
    content = '{"options": ["Rückmeldung", "Anerkennung", "Mitarbeitergespräch", "Führungskraft"], "translation": "Umpan balik yang konstruktif membantu karyawan mengembangkan kekuatan mereka secara terarah.", "sentence_template": "Konstruktive [blank] hilft Mitarbeitenden, ihre Stärken gezielt weiterzuentwickeln."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000131';
UPDATE exercises
SET prompt = 'Pilih istilah yang tepat untuk ''keterbukaan menerima kritik'' dalam budaya kerja tim:',
    content = '{"options": ["Führungskraft", "Mitarbeitergespräch", "Rückmeldung", "Kritikfähigkeit"], "translation": "Untuk budaya tim yang terbuka, keterbukaan saling menerima kritik sama pentingnya dengan kompetensi bidang.", "sentence_template": "Für eine offene Teamkultur ist gegenseitige [blank] genauso wichtig wie fachliche Kompetenz."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000132';
UPDATE exercises
SET prompt = 'Lengkapi kalimat motivasi karier dengan kata benda untuk ''apresiasi / pengakuan kinerja'':',
    content = '{"options": ["Kritikfähigkeit", "Führungskraft", "Mitarbeitergespräch", "Anerkennung"], "translation": "Apresiasi terhadap kinerjanya memotivasi dirinya untuk memimpin proyek besar berikutnya.", "sentence_template": "Die [blank] ihrer Leistung motivierte sie, das nächste Großprojekt zu leiten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000136';
UPDATE exercises
SET prompt = 'Gunakan pola alternatif ''sich lassen + Infinitiv'' untuk menggantikan makna ''dapat diselesaikan'':',
    content = '{"options": ["hat zu", "wird sich", "ist zu", "lässt sich"], "translation": "Konflik ini dapat diselesaikan dengan mudah melalui pembicaraan yang terbuka.", "sentence_template": "Dieser Konflikt [blank] durch ein offenes Gespräch leicht lösen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000137';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu pada pola ''sein + zu + Infinitiv'' untuk menyatakan keharusan jamak:',
    content = '{"options": ["haben", "sind", "lassen", "werden"], "translation": "Target-target yang telah disepakati tersebut harus dicapai paling lambat akhir kuartal.", "sentence_template": "Die vereinbarten Ziele [blank] bis Ende des Quartals zu erreichen."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000138';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-bar'' yang bermakna ''dapat diukur'' sebagai alternatif pasif:',
    content = '{"options": ["messbar", "zu messen", "messend", "gemessen"], "translation": "Kemajuan tim tersebut dapat diukur dengan jelas.", "sentence_template": "Die Fortschritte des Teams sind deutlich [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000139';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-lich'' yang bermakna pasif ''mudah dipahami'':',
    content = '{"options": ["verstanden", "verstehend", "verstehbar", "verständlich"], "translation": "Argumentasi Anda mudah dipahami oleh semua pihak yang terlibat.", "sentence_template": "Ihre Argumentation ist für alle Beteiligten gut [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000140';
UPDATE exercises
SET prompt = 'Ubah makna ''Dieser Zeitplan kann nicht eingehalten werden'' memakai kata sifat berakhiran ''-bar'':',
    content = '{"options": ["realisierend", "zu realisieren", "realisierbar", "realisiert"], "translation": "Jadwal waktu ini sayangnya tidak dapat diwujudkan.", "sentence_template": "Dieser Zeitplan ist leider nicht [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000144';
UPDATE exercises
SET prompt = 'Pilih bentuk tunggal dari konstruksi alternatif ''sich lassen'' dalam sesi mentoring:',
    content = '{"options": ["lassen", "wird", "ist", "lässt"], "translation": "Berdasarkan umpan balikmu, alur kerja dapat ditingkatkan secara signifikan.", "sentence_template": "Auf Basis deines Feedbacks [blank] sich der Arbeitsablauf deutlich verbessern."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000146';
UPDATE exercises
SET prompt = 'Pilih kata kerja bantu pada frasa pujian resmi ''sein + zu + Infinitiv'' (''patut ditonjolkan''):',
    content = '{"options": ["ist", "wird", "hat", "lässt"], "translation": "Yang secara khusus patut diapresiasi adalah sikap tenang Anda saat menghadapi klien yang sulit.", "sentence_template": "Besonders positiv [blank] Ihr souveräner Umgang mit schwierigen Kunden hervorzuheben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000147';
UPDATE exercises
SET prompt = 'Pilih kata sifat berakhiran ''-bar'' yang bermakna ''dapat dikenali / terlihat jelas'':',
    content = '{"options": ["erkennend", "erkannt", "erkennbar", "zu erkennen"], "translation": "Saya menghargai umpan balik yang terbuka karena hanya dengan begitu titik lemah dapat dikenali.", "sentence_template": "Ich schätze offenes Feedback, weil nur so Schwachstellen [blank] sind."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000151';
UPDATE exercises
SET prompt = 'Ubah makna ''Das Problem kann schnell behoben werden'' menggunakan konstruksi ''sich lassen'':',
    content = '{"options": ["wird sich", "ist zu", "lässt sich", "hat sich"], "translation": "Masalah tersebut dapat segera diatasi.", "sentence_template": "Das Problem [blank] schnell beheben."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000153';
UPDATE exercises
SET prompt = 'Ubah makna ''Die Datenschutzregeln müssen strikt beachtet werden'' menggunakan ''sein + zu + Infinitiv'':',
    content = '{"options": ["lassen", "werden", "haben", "sind"], "translation": "Aturan perlindungan data wajib dipatuhi secara ketat.", "sentence_template": "Die Datenschutzregeln [blank] strikt zu beachten."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000154';
UPDATE exercises
SET prompt = 'Pilih kata benda yang tepat untuk ''pimpinan tim'' dalam kalimat kepemimpinan berikut:',
    content = '{"options": ["Anerkennung", "Kritikfähigkeit", "Rückmeldung", "Führungskraft"], "translation": "Pimpinan yang berempati mengenali beban berlebih dalam tim sebelum konflik membesar.", "sentence_template": "Eine empathische [blank] erkennt Überlastung im Team, bevor Konflikte eskalieren."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000155';
UPDATE exercises
SET prompt = 'Lengkapi kalimat tentang perencanaan karier dengan kata benda netral untuk ''sesi evaluasi kinerja'':',
    content = '{"options": ["Führungskraft", "Anerkennung", "Rückmeldung", "Mitarbeitergespräch"], "translation": "Dalam sesi evaluasi karyawan, disepakati tonggak capaian yang jelas untuk pengembangan karier saya.", "sentence_template": "Im [blank] wurden klare Meilensteine für meine berufliche Weiterentwicklung vereinbart."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000159';
UPDATE exercises
SET prompt = 'Lengkapi kalimat berikut dengan kata sifat berakhiran ''-bar'' yang bermakna ''dapat dipahami alurnya'':',
    content = '{"options": ["durchschaut", "durchschauend", "durchschauen", "durchschaubar"], "translation": "Beberapa proses yang kompleks hampir tidak dapat dipahami alurnya tanpa masa pengenalan kerja.", "sentence_template": "Einige komplexe Prozesse sind ohne Einarbeitung kaum [blank]."}'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000160';

-- 5. Remove duplicate token strings in U1 L2 #6 & U2 L4 #5 sentence_builder
UPDATE exercises
SET content = '{"romaji": "/baɪ̯ deːɐ̯ ˈaɪ̯nfyːʁʊŋ deːɐ̯ ˈnɔɪ̯ən ɛp mʊs deːɐ̯ ˈdaːtn̩ʃʊts bəˈaxtət ˈveːɐ̯dn̩/", "tokens": ["wird", "Bei der Einführung", "der neuen App", "muss", "der Datenschutz", "beachtet werden."], "target_translation": "Saat memperkenalkan aplikasi baru, perlindungan data harus diperhatikan."}'::jsonb,
    correct_answer = '["Bei der Einführung", "der neuen App", "muss", "der Datenschutz", "beachtet werden."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000014';
UPDATE exercises
SET content = '{"romaji": "/ˈhɛtn̩ viːɐ̯ diː ˈklaʊ̯zl̩ ɡəˈleːzn̩ ˈhɛtn̩ viːɐ̯ deːn fɛɐ̯ˈtʁaːk nɪçt ʊntɐˈʃʁiːbn̩/", "tokens": ["hatten", "Hätten wir", "die Klausel gelesen,", "hätten wir", "den Vertrag", "nicht unterschrieben."], "target_translation": "Seandainya kita membaca klausul itu, kita tidak akan menandatangani kontrak tersebut."}'::jsonb,
    correct_answer = '["Hätten wir", "die Klausel gelesen,", "hätten wir", "den Vertrag", "nicht unterschrieben."]'::jsonb
WHERE id = 'd5200001-0000-4000-8000-000000000061';

COMMIT;
