import type { LessonIntroDeck } from './lessonIntroCards'


export const LESSON_INTRO_DECKS_N4_N3: Record<string, LessonIntroDeck> = {
  // =========================================================================
  // JLPT N4 — UNIT 1: Permohonan Sangat Sopan di Kantor (GP-JA-N4-001)
  // =========================================================================
  'n4-u1-kosakata': {
    headline: 'Kenali Kosakata Kantor & Layanan',
    subtitle: 'Sebelum meminta bantuan secara sopan di kantor Jepang, kuasai Kanji inti (会・社・仕・事) dan kosakata dokumen serta layanan yang muncul dalam latihan.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '会社 (会・社)',
        reading: 'kaisha (kai / sha)',
        meaning: 'Perusahaan (Kanji 会 bertemu + 社 masyarakat)',
        mnemonic: 'Latih urutan goresan 会 (6 goresan) dan 社 (7 goresan) untuk kata wajib dunia kerja: 会社 dan 会議.',
        speakText: 'かいしゃ',
        speakMode: 'example',
      },
      {
        symbol: '仕事 (仕・事)',
        reading: 'shigoto (shi / ji)',
        meaning: 'Pekerjaan / urusan (Kanji 仕 melayani + 事 urusan)',
        mnemonic: '仕 mempunyai radikal orang 亻 di kiri; pada 事, garis vertikal berkait di tengah ditulis paling terakhir.',
        speakText: 'しごと',
        speakMode: 'example',
      },
      {
        symbol: '資料 (しりょう)',
        reading: 'shiryou',
        meaning: 'Dokumen / materi rapat',
        mnemonic: 'Dipakai untuk berkas presentasi, salinan rapat, atau bahan kerja: 会議の前にこの資料をコピーします.',
        speakText: 'しりょう',
        speakMode: 'example',
      },
      {
        symbol: '説明・質問',
        reading: 'setsumei / shitsumon',
        meaning: 'Penjelasan / Pertanyaan',
        mnemonic: '説明してもらう (minta dijelaskan) dan 質問してもいいですか (bolehkah bertanya?).',
        speakText: 'せつめい、しつもん',
        speakMode: 'example',
      },
      {
        symbol: '受付・報告書',
        reading: 'uketsuke / houkokusho',
        meaning: 'Meja resepsionis / Laporan kerja',
        mnemonic: 'Tamu menulis nama di 受付; karyawan menyerahkan 報告書 (laporan) kepada manajer.',
        speakText: 'うけつけ、ほうこくしょ',
        speakMode: 'example',
      },
      {
        symbol: '確認・お伺い',
        reading: 'kakunin / o-ukagai',
        meaning: 'Konfirmasi / Menanyakan dengan sangat hormat',
        mnemonic: '確認のお願い dan お名前をお伺いしてもよろしいでしょうか (bolehkah saya menanyakan nama Anda kembali?).',
        speakText: 'かくにん、おうかがい',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Jangan tertukar 資料 (shiryou = materi/bahan rapat) dengan 書類 (shorui = dokumen resmi/formulir administrasi) atau 報告書 (houkokusho = laporan kerja).',
  },
  'n4-u1-pola-utama': {
    headline: 'Minta Tolong Halus (～ていただけませんか)',
    subtitle:
      'Pola ini jauh lebih sopan daripada ～てください, cocok saat berbicara dengan atasan, klien, atau staf layanan.',
    items: [
      {
        symbol: '説明していただけませんか',
        reading: 'setsumei shite itadakemasen ka',
        meaning: 'Bersediakah Anda menjelaskannya?',
        mnemonic: 'Rumus: Kata Kerja bentuk-て + いただけませんか (bentuk negatif sopan agar terdengar halus).',
        speakText: '説明していただけませんか',
      },
      {
        symbol: '見ていただけませんか',
        reading: 'mite itadakemasen ka',
        meaning: 'Bersediakah Anda melihat/memeriksanya?',
        mnemonic: 'Dari 見ます diubah menjadi 見て sebelum disambung いただけませんか.',
        speakText: '見ていただけませんか',
      },
      {
        symbol: '待っていただけませんか',
        reading: 'matte itadakemasen ka',
        meaning: 'Bersediakah Anda menunggu sebentar?',
        mnemonic: 'Perhatikan perubahan bentuk-て: 待ちます (machimasu) berubah menjadi 待って (matte).',
        speakText: '待っていただけませんか',
      },
      {
        symbol: '話していただけませんか',
        reading: 'hanashite itadakemasen ka',
        meaning: 'Bersediakah Anda berbicara (lebih pelan)?',
        mnemonic: 'Tambahkan もう少しゆっくり di depan untuk meminta lawan bicara memperlambat tempo.',
        speakText: 'もう少しゆっくり話していただけませんか',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan pakai bentuk ます sebelum いただけませんか (salah: 見ますいただけませんか). Selalu ubah kata kerja ke bentuk-て terlebih dahulu.',
  },
  'n4-u1-dengar-baca': {
    headline: 'Pahami Permohonan Sopan di Kantor',
    subtitle:
      'Perhatikan ungkapan pembuka sopan dan inti permintaan yang muncul dalam percakapan nyata di kantor dan resepsionis.',
    items: [
      {
        symbol: '教えていただけませんか',
        reading: 'oshiete itadakemasen ka',
        meaning: 'Bersediakah Anda memberi tahu saya?',
        mnemonic: 'Cocok saat menanyakan cara baca kanji, prosedur kerja, atau alamat.',
        speakText: '教えていただけませんか',
      },
      {
        symbol: '恐れ入りますが',
        reading: 'osoreirimasu ga',
        meaning: 'Mohon maaf mengganggu (sangat formal)',
        mnemonic: 'Pembuka ekstra sopan dari staf layanan atau resepsionis sebelum meminta tamu mengisi data.',
        speakText: '恐れ入りますが',
      },
      {
        symbol: 'ご記入いただけませんか',
        reading: 'go-kinyuu itadakemasen ka',
        meaning: 'Bersediakah Anda menuliskannya/mengisinya?',
        mnemonic: 'Versi sangat sopan dari 書いていただけませんか saat mengisi formulir nama atau perusahaan.',
        speakText: 'ご記入いただけませんか',
      },
      {
        symbol: '温度を上げていただけませんか',
        reading: 'ondo o agete itadakemasen ka',
        meaning: 'Bersediakah Anda menaikkan suhunya?',
        mnemonic: 'Dipakai saat meminta penyesuaian suhu AC di ruang rapat dengan sopan.',
        speakText: 'エアコンの温度を上げていただけませんか',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan すみませんが (sopan standar ke rekan/atasan) dengan 恐れ入りますが (sangat formal ke tamu/klien).',
  },
  'n4-u1-bicara-rakit': {
    headline: 'Ucapkan Permintaan Bantuan Santun',
    subtitle:
      'Gabungkan pembuka sopan, objek dengan partikel を, dan penutup ～ていただけませんか agar kalimatmu terdengar natural.',
    items: [
      {
        symbol: 'チェックしていただけませんか',
        reading: 'chekku shite itadakemasen ka',
        meaning: 'Bersediakah Anda mengeceknya?',
        mnemonic: 'Gunakan saat meminta senior atau atasan meninjau dokumen sebelum dikirim.',
        speakText: 'この資料をチェックしていただけませんか',
        speakMode: 'example',
      },
      {
        symbol: '写真を撮っていただけませんか',
        reading: 'shashin o totte itadakemasen ka',
        meaning: 'Bersediakah Anda mengambilkan foto?',
        mnemonic: '撮ります (torimasu) berubah menjadi 撮って (totte), berguna saat meminta bantuan orang asing.',
        speakText: 'すみませんが、写真を撮っていただけませんか',
        speakMode: 'example',
      },
      {
        symbol: '使い方を教えていただけませんか',
        reading: 'tsukaikata o oshiete itadakemasen ka',
        meaning: 'Bersediakah Anda mengajarkan cara pakainya?',
        mnemonic: 'Pola [Kata Kerja stem + 方 (kata)] berarti "cara melakukan sesuatu".',
        speakText: 'この機械の使い方を教えていただけませんか',
        speakMode: 'example',
      },
      {
        symbol: '貸していただけませんか',
        reading: 'kashite itadakemasen ka',
        meaning: 'Bersediakah Anda meminjamkannya?',
        mnemonic: 'Pakai 貸す (meminjamkan) karena lawan bicara yang memberi pinjaman kepada kita.',
        speakText: 'ペンを貸していただけませんか',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan tertukar 貸して (kashite = tolong pinjamkan ke saya) dengan 借りて (karite = meminjam). Untuk meminta pinjaman selalu pakai 貸していただけませんか.',
  },

  // =========================================================================
  // JLPT N4 — UNIT 2: Keadaan Hasil Aksi Disengaja (GP-JA-N4-002)
  // =========================================================================
  'n4-u2-kosakata': {
    headline: 'Kenali Benda Ruang & Persiapan',
    subtitle: 'Pelajari kosakata ruangan, penyimpanan, papan pengumuman, dan perlengkapan kantor yang dipakai saat melaporkan hasil penataan ruang.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '倉庫・引き出し',
        reading: 'souko / hikidashi',
        meaning: 'Gudang penyimpanan / Laci meja',
        mnemonic: '倉庫 menyimpan stok dan alat berat; 引き出し menyimpan kunci atau berkas kecil di resepsionis.',
        speakText: 'そうこ、ひきだし',
        speakMode: 'example',
      },
      {
        symbol: '貼る (壁に貼ってあります)',
        reading: 'haru (hatte arimasu)',
        meaning: 'Menempelkan (poster/jadwal sudah tertempel)',
        mnemonic: '壁に安全ルールのポスターが貼ってあります (Poster aturan keselamatan sudah tertempel di dinding).',
        speakText: 'かべにはってあります',
        speakMode: 'example',
      },
      {
        symbol: '会議室の準備',
        reading: 'kaigishitsu no junbi',
        meaning: 'Persiapan ruang rapat',
        mnemonic: '会議室の準備はもうしてあります (Persiapan ruang rapat sudah beres).',
        speakText: 'かいぎしつのじゅんび',
        speakMode: 'example',
      },
      {
        symbol: '掲示板・ホワイトボード',
        reading: 'keijiban / howaitoboodo',
        meaning: 'Papan pengumuman / Papan tulis putih',
        mnemonic: 'Jadwal shift ditempel di 掲示板, sedangkan agenda harian ditulis di ホワイトボード.',
        speakText: 'けいじばん、ほわいとぼーど',
        speakMode: 'example',
      },
      {
        symbol: 'テーブル・並べてあります',
        reading: 'teeburu / narabete arimasu',
        meaning: 'Meja / Sudah ditata rapi sejajar',
        mnemonic: 'Dari kata kerja transitif 並べる: テーブルの上に飲み物や名札が並べてあります.',
        speakText: 'テーブルにならべてあります',
        speakMode: 'example',
      },
      {
        symbol: '冷蔵庫・入れてあります',
        reading: 'reizouko / irete arimasu',
        meaning: 'Kulkas / Sudah dimasukkan (disimpan di dalam)',
        mnemonic: '冷蔵庫の中に冷たいお茶が入れてあります (Teh dingin sudah disiapkan di dalam kulkas).',
        speakText: 'れいぞうこにいれてあります',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Perhatikan partikel tempat saat benda ditaruh atau ditempel: gunakan に (contoh: 壁に貼ってあります = tertempel di dinding), bukan で.',
  },
  'n4-u2-pola-utama': {
    headline: 'Laporkan Hasil Persiapan (～てあります)',
    subtitle:
      'Gunakan ～てあります dengan kata kerja transitif untuk menyatakan kondisi yang sengaja disiapkan seseorang dan hasilnya masih ada.',
    items: [
      {
        symbol: '書いてあります',
        reading: 'kaite arimasu',
        meaning: 'Tertulis (sengaja ditulis)',
        mnemonic: 'Objek memakai partikel が: 名前が書いてあります (nama sudah tertulis di sana).',
        speakText: 'この箱に持ち主の名前が書いてあります',
        speakMode: 'example',
      },
      {
        symbol: '入れてあります',
        reading: 'irete arimasu',
        meaning: 'Sudah dimasukkan / disimpan di dalam',
        mnemonic: 'Menunjukkan seseorang sengaja menaruh benda itu di tempat aman.',
        speakText: '引き出しの中に入れてあります',
        speakMode: 'example',
      },
      {
        symbol: '並べてあります',
        reading: 'narabete arimasu',
        meaning: 'Sudah ditata rapi',
        mnemonic: 'Dari 並べる (menata), sering dipakai untuk kursi atau dokumen rapat.',
        speakText: '資料が並べてあります',
        speakMode: 'example',
      },
      {
        symbol: '予約してあります',
        reading: 'yoyaku shite arimasu',
        meaning: 'Sudah dipesan / direservasi',
        mnemonic: 'Memberi rasa tenang kepada lawan bicara bahwa persiapan sudah beres.',
        speakText: 'ホテルはもう予約してあります',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan tertukar ～てあります (kata kerja transitif, ada kesengajaan manusia, pakai が) dengan ～ています (keadaan alami/intransitif, contoh: ドアが開いています).',
  },
  'n4-u2-dengar-baca': {
    headline: 'Pahami Kondisi Ruang & Pesanan',
    subtitle:
      'Kenali frasa laporan kesiapan fasilitas kantor, hotel dinas, hingga jamuan tamu dalam percakapan kerja.',
    items: [
      {
        symbol: 'エアコンがつけてあります',
        reading: 'eakon ga tsukete arimasu',
        meaning: 'AC sudah dinyalakan (sengaja)',
        mnemonic: 'Menunjukkan ruang rapat sudah didinginkan sebelum peserta masuk.',
        speakText: 'エアコンもつけてあります',
        speakMode: 'example',
      },
      {
        symbol: '全員分',
        reading: 'zen-inbun',
        meaning: 'Porsi/jumlah untuk semua orang',
        mnemonic: 'Kata praktis di kantor saat memastikan dokumen atau minuman cukup untuk seluruh peserta.',
        speakText: '全員分',
      },
      {
        symbol: '出張',
        reading: 'shucchou',
        meaning: 'Perjalanan dinas',
        mnemonic: 'Sering muncul bersama reservasi hotel atau tiket kereta kerja.',
        speakText: '出張',
      },
      {
        symbol: '作ってあります',
        reading: 'tsukutte arimasu',
        meaning: 'Sudah dibuatkan (siap disajikan)',
        mnemonic: 'Contoh: お客様用のコーヒーはポットに作ってあります (kopi untuk tamu sudah dibuat di teko).',
        speakText: 'コーヒーはポットに作ってあります',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Saat memakai ～てあります dengan は sebagai topik (例: ホテルは予約してあります), partikel が boleh digantikan は untuk penekanan topik.',
  },
  'n4-u2-bicara-rakit': {
    headline: 'Sampaikan Hasil Penataan Ruangan',
    subtitle:
      'Ucapkan dan susun kalimat pelaporan barang yang sudah diletakkan, dihias, atau dibeli sebelumnya.',
    items: [
      {
        symbol: '花が飾ってあります',
        reading: 'hana ga kazatte arimasu',
        meaning: 'Bunga sudah terpajang/dihias',
        mnemonic: '飾る (kazaru = menghias) berubah menjadi 飾って (kazatte).',
        speakText: '玄関の前にきれいな花が飾ってあります',
        speakMode: 'example',
      },
      {
        symbol: '切符はもう買ってあります',
        reading: 'kippu wa mou katte arimasu',
        meaning: 'Tiketnya sudah dibeli sebelumnya',
        mnemonic: 'Kata もう (sudah) mempertegas bahwa persiapan selesai jauh sebelum berangkat.',
        speakText: '電車の切符は昨日もう買ってあります',
        speakMode: 'example',
      },
      {
        symbol: '地図が置いてあります',
        reading: 'chizu ga oite arimasu',
        meaning: 'Peta sudah diletakkan (tersedia)',
        mnemonic: '置く (oku = meletakkan) berubah menjadi 置いて (oite).',
        speakText: '受付に建物の地図が置いてあります',
        speakMode: 'example',
      },
      {
        symbol: '玄関',
        reading: 'genkan',
        meaning: 'Pintu masuk utama / beranda',
        mnemonic: 'Area depan rumah, kantor, atau gedung tempat melepas sepatu atau menyambut tamu.',
        speakText: '玄関',
      },
    ],
    contrastiveTip:
      'Ingat partikel objek pada ～てあります: benda yang diletakkan memakai が atau は, BUKAN を (salah: 地図を置いてあります).',
  },

  // =========================================================================
  // JLPT N4 — UNIT 3: Bentuk Keharusan & Aturan Kerja (GP-JA-N4-003)
  // =========================================================================
  'n4-u3-kosakata': {
    headline: 'Kenali Aturan Keselamatan & Tenggat',
    subtitle: 'Kuasai Kanji inti 安全 (安・全) serta istilah aturan keselamatan pabrik, tenggat waktu, asuransi kesehatan, dan tata tertib kerja.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '安全 (安・全)',
        reading: 'anzen (an / zen)',
        meaning: 'Keselamatan / aman & menyeluruh',
        mnemonic: '安 menggabungkan atap 宀 dan 女; 全 memakai atap 人 di atas 王. Keduanya membentuk 安全ルール.',
        speakText: 'あんぜん',
        speakMode: 'example',
      },
      {
        symbol: '遅刻・必ず',
        reading: 'chikoku / kanarazu',
        meaning: 'Terlambat / Pasti tanpa kecuali',
        mnemonic: '遅刻するときは、必ず開始前に上司へ連絡してください (Jika terlambat, wajib melapor sebelum jam mulai).',
        speakText: 'ちこく、かならず',
        speakMode: 'example',
      },
      {
        symbol: '健康保険証',
        reading: 'kenkou hokenshou',
        meaning: 'Kartu asuransi kesehatan',
        mnemonic: 'Dokumen wajib saat ke rumah sakit: 病院へ行くときは、健康保険証を忘れないでください.',
        speakText: 'けんこうほけんしょう',
        speakMode: 'example',
      },
      {
        symbol: '作業・機械の状態',
        reading: 'sagyou / kikai no joutai',
        meaning: 'Pekerjaan / Kondisi mesin',
        mnemonic: '作業の前に、機械の状態を確認します (Sebelum bekerja, memeriksa kondisi mesin).',
        speakText: 'さぎょう、きかいのじょうたい',
        speakMode: 'example',
      },
      {
        symbol: 'ヘルメットを着用する',
        reading: 'herumetto o chakuyou suru',
        meaning: 'Mengenakan helm keselamatan (istilah resmi)',
        mnemonic: 'Dipakai baik dengan かぶります maupun istilah resmi proyek 着用しなければなりません.',
        speakText: 'へるめっとをちゃくようする',
        speakMode: 'example',
      },
      {
        symbol: '締め切り・提出期限',
        reading: 'shimekiri / teishutsu kigen',
        meaning: 'Batas waktu / Tenggat pengumpulan dokumen',
        mnemonic: '提出期限 atau 締め切り menyatakan batas waktu akhir penyerahan laporan (までに提出).',
        speakText: 'しめきり、ていしゅつきげん',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Bedakan 必ず (kanarazu = pasti/wajib dipenuhi) dengan 絶対に (zettai ni = mutlak, sering dipakai pada larangan keras).',
  },
  'n4-u3-pola-utama': {
    headline: 'Nyatakan Kewajiban (～なければなりません)',
    subtitle:
      'Pola ini berarti "harus / wajib". Kuncinya adalah mengubah kata kerja ke bentuk ない terlebih dahulu.',
    items: [
      {
        symbol: '飲まなければなりません',
        reading: 'nomanakereba narimasen',
        meaning: 'Harus minum',
        mnemonic: 'Rumus: 飲まない (nomanai) -> buang い -> tambah ければなりません.',
        speakText: '食後にこの薬を飲まなければなりません',
        speakMode: 'example',
      },
      {
        symbol: '行かなければなりません',
        reading: 'ikanakereba narimasen',
        meaning: 'Harus pergi',
        mnemonic: 'Dari 行かない (ikanai) berubah menjadi 行かなければなりません.',
        speakText: '市役所へ行かなければなりません',
        speakMode: 'example',
      },
      {
        symbol: '出さなければなりません',
        reading: 'dasanakereba narimasen',
        meaning: 'Harus mengumpulkan / membuang (sampah)',
        mnemonic: 'Dipakai untuk batas waktu pengumpulan laporan atau jadwal buang sampah.',
        speakText: '朝八時までに出さなければなりません',
        speakMode: 'example',
      },
      {
        symbol: 'つけなければなりません',
        reading: 'tsukenakereba narimasen',
        meaning: 'Harus mengenakan (masker/sarung tangan)',
        mnemonic: 'Kata kerja Grup 2 (つける): cukup ganti る menjadi なければなりません.',
        speakText: '手袋とマスクをつけなければなりません',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan lupa membuang huruf い di akhir bentuk ない! Salah: 飲まないければなりません. Benar: 飲まなければなりません.',
  },
  'n4-u3-dengar-baca': {
    headline: 'Pahami Prosedur & Aturan Pabrik',
    subtitle:
      'Latih menangkap detail waktu, tempat, dan perlengkapan wajib dalam pengumuman pabrik serta kehidupan di Jepang.',
    items: [
      {
        symbol: '作業中',
        reading: 'sagyouchuu',
        meaning: 'Selama jam kerja / sedang bekerja',
        mnemonic: 'Akhiran 中 (chuu) setelah kata benda aktivitas berarti "sedang berlangsung".',
        speakText: '作業中',
      },
      {
        symbol: '市役所',
        reading: 'shiyakusho',
        meaning: 'Kantor balai kota',
        mnemonic: 'Tempat mengurus kartu penduduk, asuransi, dan pajak saat tinggal di Jepang.',
        speakText: '市役所',
      },
      {
        symbol: '先に失礼します',
        reading: 'saki ni shitsurei shimasu',
        meaning: 'Permisi, saya pulang duluan',
        mnemonic: 'Etika wajib di kantor Jepang saat meninggalkan tempat kerja lebih awal dari rekan lain.',
        speakText: '先に失礼します',
      },
      {
        symbol: 'プラスチックごみ',
        reading: 'purasuchikku gomi',
        meaning: 'Sampah plastik',
        mnemonic: 'Di Jepang, jenis sampah harus dipilah dan dibuang tepat pada hari yang ditentukan.',
        speakText: 'プラスチックごみ',
      },
    ],
    contrastiveTip:
      'Bedakan ～なければなりません (wajib dilakukan) dengan ～なくてもいいです (tidak perlu / tidak wajib dilakukan).',
  },
  'n4-u3-bicara-rakit': {
    headline: 'Sampaikan Kewajiban & Tenggat Tim',
    subtitle:
      'Rangkai kalimat keharusan untuk perlengkapan kerja, mematikan listrik, hingga jadwal bangun pagi.',
    items: [
      {
        symbol: '作業靴を履かなければなりません',
        reading: 'sagyougutsu o hakanakereba narimasen',
        meaning: 'Harus memakai sepatu kerja',
        mnemonic: 'Untuk sepatu dan celana, kata kerja "memakai" selalu 履く (haku -> hakanai).',
        speakText: 'ここでは専用の作業靴を履かなければなりません',
        speakMode: 'example',
      },
      {
        symbol: '電源を切らなければなりません',
        reading: 'dengen o kiranakereba narimasen',
        meaning: 'Harus mematikan daya/listrik',
        mnemonic: '切る (kiru) termasuk Grup 1 (Godan), sehingga bentuk ない nya 切らない (kiranai).',
        speakText: '帰る前に、パソコンの電源を全部切らなければなりません',
        speakMode: 'example',
      },
      {
        symbol: '起きなければなりません',
        reading: 'okinakereba narimasen',
        meaning: 'Harus bangun (tidur)',
        mnemonic: '起きる (okiru) termasuk Grup 2 (Ichidan), bentuk ない nya 起きない (okinai).',
        speakText: '明日の朝は五時に起きなければなりません',
        speakMode: 'example',
      },
      {
        symbol: '専用',
        reading: 'sen-you',
        meaning: 'Khusus untuk / khusus pakai',
        mnemonic: 'Contoh: 専用の作業靴 (sepatu kerja khusus), 社員専用 (khusus karyawan).',
        speakText: '専用',
      },
    ],
    contrastiveTip:
      'Hati-hati pada 切る (kiru = memotong/mematikan daya) dan 起きる (okiru = bangun). 切る adalah Grup 1 (切らない), sedangkan 起きる Grup 2 (起きない).',
  },

  // =========================================================================
  // JLPT N4 — UNIT 4: Bentuk Potensial: Kemampuan & Fasilitas (GP-JA-N4-004)
  // =========================================================================
  'n4-u4-kosakata': {
    headline: 'Kenali Kosakata Keahlian & Layanan',
    subtitle: 'Kuasai kosakata keahlian kerja, komputer, kendaraan, pembayaran kartu, dan fasilitas gratis sebelum melatih bentuk potensial.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '操作・使えます',
        reading: 'sousa / tsukaemasu',
        meaning: 'Pengoperasian / Bisa digunakan',
        mnemonic: 'パソコンの操作ができます dan エクセルも使えます untuk wawancara maupun fasilitas Wi-Fi gratis (無料).',
        speakText: 'そうさ、つかえます',
        speakMode: 'example',
      },
      {
        symbol: '無料・高速ワイファイ',
        reading: 'muryou / kousoku waifai',
        meaning: 'Gratis / Wi-Fi atau internet berkecepatan tinggi',
        mnemonic: '無料 (tanpa biaya) >< 有料 (berbayar): 無料で高速のインターネットが使えます.',
        speakText: 'むりょう、こうそく',
        speakMode: 'example',
      },
      {
        symbol: '話せます・乗れます',
        reading: 'hanasemasu / noremasu',
        meaning: 'Bisa berbicara / Bisa naik (kereta)',
        mnemonic: 'Kata kerja Grup 1 vokal -i naik ke -e: 話します -> 話せます; 乗ります -> 乗れます.',
        speakText: 'はなせます、のれます',
        speakMode: 'example',
      },
      {
        symbol: '車の免許',
        reading: 'kuruma no menkyo',
        meaning: 'SIM / surat izin mengemudi mobil',
        mnemonic: '日本で車の免許を取りました (Sudah memperoleh SIM di Jepang).',
        speakText: 'くるまのめんきょ',
        speakMode: 'example',
      },
      {
        symbol: '支払い (クレジットカード)',
        reading: 'shiharai (kurejitto kaado)',
        meaning: 'Pembayaran (kartu kredit)',
        mnemonic: 'このお店ではクレジットカードで支払いができます.',
        speakText: 'しはらい',
        speakMode: 'example',
      },
      {
        symbol: '現金・引き出せます',
        reading: 'genkin / hikidasemasu',
        meaning: 'Uang tunai / Bisa menarik uang (di ATM/konbini)',
        mnemonic: '引き出す berubah ke potensial 引き出せます: コンビニで現金が引き出せます.',
        speakText: 'げんきん、ひきだせます',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Pada bentuk potensial (話せます, 使えます, 引き出せます), partikel objek baku JLPT N4 adalah が (contoh: 現金が引き出せます), bukan を.',
  },
  'n4-u4-pola-utama': {
    headline: 'Sebutkan Kemampuan (～られる / ～える)',
    subtitle:
      'Pelajari cara mengubah kata kerja Grup 1, 2, dan 3 menjadi bentuk "bisa" (potensial) untuk menyatakan kemampuan atau izin fasilitas.',
    items: [
      {
        symbol: '払えません',
        reading: 'haraemasen',
        meaning: 'Tidak bisa membayar',
        mnemonic: 'Grup 1: ubah vokal i ke e (払います haraimasu -> 払えます haraemasu).',
        speakText: 'ここでは現金で払えません',
        speakMode: 'example',
      },
      {
        symbol: '食べられます',
        reading: 'taberaremasu',
        meaning: 'Bisa makan',
        mnemonic: 'Grup 2: ganti ます dengan られます (食べます -> 食べられます).',
        speakText: '食べられます',
      },
      {
        symbol: '運転できます',
        reading: 'unten dekimasu',
        meaning: 'Bisa menyetir',
        mnemonic: 'Grup 3: する selalu berubah menjadi できる (運転する -> 運転できる).',
        speakText: '運転できます',
      },
      {
        symbol: '入れます',
        reading: 'hairemasu',
        meaning: 'Bisa masuk',
        mnemonic: '入る (hairu) adalah Grup 1, sehingga bentuk potensialnya 入れる (haireru / hairemasu).',
        speakText: '大浴場は夜の十一時まで入れます',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan keliru pada します (shimasu): bentuk potensialnya bukan しられます, melainkan できます (dekimasu).',
  },
  'n4-u4-dengar-baca': {
    headline: 'Pahami Informasi Fasilitas & Bahasa',
    subtitle:
      'Kenali pengumuman jam operasional pemandian umum, ATM, hingga syarat berkendara di musim salju.',
    items: [
      {
        symbol: '大浴場',
        reading: 'daiyokujou',
        meaning: 'Pemandian umum besar (di hotel/onsen)',
        mnemonic: 'Fasilitas khas hotel di Jepang yang punya jam buka tertentu.',
        speakText: '大浴場',
      },
      {
        symbol: '免許',
        reading: 'menkyo',
        meaning: 'SIM / surat izin mengemudi',
        mnemonic: 'Lengkapnya 運転免許証 (unten menkyoshou). Sering dipakai bersama 持っています.',
        speakText: '免許',
      },
      {
        symbol: 'お金がおろせます',
        reading: 'okane ga orosemasu',
        meaning: 'Bisa menarik uang tunai',
        mnemonic: 'おろす (orosu = menarik uang di ATM) berubah menjadi おろせます.',
        speakText: '二十四時間いつでもお金がおろせます',
        speakMode: 'example',
      },
      {
        symbol: '現金',
        reading: 'genkin',
        meaning: 'Uang tunai',
        mnemonic: 'Penting saat bertransaksi di toko Jepang yang kadang hanya menerima tunai atau kartu.',
        speakText: '現金',
      },
    ],
    contrastiveTip:
      'Perhatikan konteks: ～えます/～られます bisa berarti kemampuan pribadi ("saya bisa") atau kemungkinan fasilitas ("di sini tersedia/bisa").',
  },
  'n4-u4-bicara-rakit': {
    headline: 'Ceritakan Keahlian & Izin Kemampuan',
    subtitle: 'Susun kalimat untuk menceritakan keahlian memasak, menanyakan pembayaran kartu IC, dan menjelaskan kendala waktu.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '料理が作れます',
        reading: 'ryouri ga tsukuremasu',
        meaning: 'Bisa memasak masakan',
        mnemonic: '作ります (tsukurimasu) berubah menjadi 作れます (tsukuremasu).',
        speakText: 'りょうりがつくれます',
        speakMode: 'example',
      },
      {
        symbol: 'ICカードが使えますか',
        reading: 'ai-shii kaado ga tsukaemasu ka',
        meaning: 'Apakah kartu IC bisa dipakai?',
        mnemonic: 'Pertanyaan praktis di toko, bus, atau mesin penjual otomatis di Jepang.',
        speakText: 'ICカードがつかえますか',
        speakMode: 'example',
      },
      {
        symbol: '休めません',
        reading: 'yasumemasen',
        meaning: 'Tidak bisa beristirahat / libur',
        mnemonic: '休みます (yasumimasu) berubah menjadi 休めます -> negatif 休めません.',
        speakText: 'やすめません',
        speakMode: 'example',
      },
      {
        symbol: '忙しすぎて',
        reading: 'isogashisugite',
        meaning: 'Karena terlalu sibuk',
        mnemonic: 'Kata sifat-い (buang い) + すぎる berarti "terlalu...".',
        speakText: 'いそがしすぎて',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Untuk objek langsung kata kerja potensial (seperti 料理が作れます, 日本語が話せます), standar baku JLPT N4 memakai partikel が; partikel を kadang muncul dalam percakapan lisan saat menekankan aksi (misalnya mencari tempat parkir di kota).',
  },

  // =========================================================================
  // JLPT N4 — UNIT 5: Memberi & Menerima Bantuan (GP-JA-N4-005)
  // =========================================================================
  'n4-u5-kosakata': {
    headline: 'Kenali Kosakata Kerja Sama Tim',
    subtitle: 'Pelajari kosakata bantuan tim, pindahan, perbaikan alat, dan mengantar turis sebelum mempraktikkan sudut pandang あげる・くれる・もらう.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '同僚・先輩',
        reading: 'douryou / senpai',
        meaning: 'Rekan kerja sekantor / Senior',
        mnemonic: '同僚 (rekan setingkat) dan 先輩 (senior) sering menjadi subjek kalimat bantuan (~てくれました).',
        speakText: 'どうりょう、せんぱい',
        speakMode: 'example',
      },
      {
        symbol: '引っ越し・運ぶ',
        reading: 'hikkoshi / hakobu',
        meaning: 'Pindahan rumah / Mengangkut barang',
        mnemonic: '引っ越しのとき、荷物を運んでくれました (Saat pindahan, membantu membawakan barang).',
        speakText: 'ひっこし、はこぶ',
        speakMode: 'example',
      },
      {
        symbol: '助けてくれます・助かりました',
        reading: 'tasukete kuremasu / tasukarimashita',
        meaning: 'Menolong saya / Saya sangat terbantu',
        mnemonic: '困ったとき、いつも同僚が助けてくれます (Saat kesulitan, rekan kerja selalu menolong saya).',
        speakText: 'たすけてくれます、たすかりました',
        speakMode: 'example',
      },
      {
        symbol: '修理する',
        reading: 'shuuri suru',
        meaning: 'Memperbaiki (mesin/komputer)',
        mnemonic: '先輩がパソコンのエラーを修理してくれました.',
        speakText: 'しゅうりする',
        speakMode: 'example',
      },
      {
        symbol: '道に迷う・観光客',
        reading: 'michi ni mayou / kankoukyaku',
        meaning: 'Tersesat di jalan / Wisatawan',
        mnemonic: '道に迷っていた観光客 (turis yang sedang kebingungan/tersesat mencari jalan).',
        speakText: 'みちにまよう、かんこうきゃく',
        speakMode: 'example',
      },
      {
        symbol: '案内してあげる・手伝う',
        reading: 'annai shite ageru / tetsudau',
        meaning: 'Mengantar memandu jalan / Membantu tugas',
        mnemonic: '駅まで案内してあげました dan いつも手伝ってくれて本当にありがとう.',
        speakText: 'あんないしてあげる、てつだう',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Bedakan 手伝う (tetsudau = ikut membantu tugas/kerjaan) dengan 助ける (tasukeru = menolong dari kesulitan/bahaya) dan 助かる (tasukaru = merasa sangat terbantu).',
  },
  'n4-u5-pola-utama': {
    headline: 'Bedakan Memberi & Menerima (あげる・くれる)',
    subtitle:
      'Tiga pola ini ditentukan oleh arah bantuan dan siapa yang menjadi subjek kalimat. Pahami sudut pandangnya agar tidak terbalik.',
    items: [
      {
        symbol: '案内してあげました',
        reading: 'annai shite agemashita',
        meaning: 'Saya memandukan (untuk orang lain)',
        mnemonic: '～てあげる: Saya (atau pihak saya) melakukan kebaikan UNTUK orang lain.',
        speakText: '駅まで案内してあげました',
        speakMode: 'example',
      },
      {
        symbol: '運んでくれました',
        reading: 'hakonde kuremashita',
        meaning: '(Dia) membawakan untuk saya',
        mnemonic: '～てくれる: Orang lain (subjek は/が) berbuat baik KEPADA saya.',
        speakText: '先輩が荷物を運んでくれました',
        speakMode: 'example',
      },
      {
        symbol: '直してもらいました',
        reading: 'naoshite moraimashita',
        meaning: 'Saya dibetulkan / diperbaiki oleh...',
        mnemonic: '～てもらう: Saya sebagai subjek MENERIMA bantuan dari orang lain (pakai partikel に).',
        speakText: '日本人の友達に日本語を直してもらいました',
        speakMode: 'example',
      },
      {
        symbol: '教えてもらいました',
        reading: 'oshiete moraimashita',
        meaning: 'Saya diajari oleh...',
        mnemonic: 'Subjeknya "saya", sedangkan pemberi bantuan ditandai partikel に (鈴木さんに).',
        speakText: '鈴木さんに教えてもらいました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan pernah memakai ～てあげます langsung di depan atasan (terkesan menggurui). Dan ingat: pemberi bantuan pada ～てもらう memakai に, sedangkan pada ～てくれる memakai が/は.',
  },
  'n4-u5-dengar-baca': {
    headline: 'Pahami Cerita Saling Membantu Rekan',
    subtitle:
      'Perhatikan siapa yang membantu dan siapa yang dibantu dalam cerita keseharian di asrama maupun tempat kerja.',
    items: [
      {
        symbol: 'おかゆを作ってくれました',
        reading: 'okayu o tsukutte kuremashita',
        meaning: 'Membuatkan bubur untuk saya',
        mnemonic: 'おかゆ (bubur nasi) adalah makanan khas saat sedang masuk angin di Jepang.',
        speakText: 'ルームメイトがおかゆを作ってくれました',
        speakMode: 'example',
      },
      {
        symbol: '入力方法',
        reading: 'nyuuryoku houhou',
        meaning: 'Cara menginput data',
        mnemonic: 'Sering muncul di kantor saat belajar memasukkan jadwal shift ke sistem.',
        speakText: 'シフトの入力方法',
        speakMode: 'example',
      },
      {
        symbol: '新入社員',
        reading: 'shinnyuu shain',
        meaning: 'Karyawan baru',
        mnemonic: 'Gabungan 新入 (baru masuk) + 社員 (karyawan perusahaan).',
        speakText: '新入社員',
      },
      {
        symbol: '説明してあげました',
        reading: 'setsumei shite agemashita',
        meaning: 'Saya jelaskan untuknya',
        mnemonic: 'Wajar dipakai saat berbicara tentang membantu junior atau rekan yang sedang kebingungan.',
        speakText: 'コピー機の使い方を説明してあげました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Periksa partikel pemberi aksi: jika kalimat menyebut "Aさんが...", pasangannya ～てくれました; jika menyebut "Aさんに...", pasangannya ～てもらいました.',
  },
  'n4-u5-bicara-rakit': {
    headline: 'Ungkapkan Bantuan & Terima Kasih',
    subtitle:
      'Susun dan ucapkan kalimat terima kasih serta cerita bantuan dengan memilih あげる, くれる, atau もらう secara tepat.',
    items: [
      {
        symbol: '翻訳してもらいました',
        reading: 'hon-yaku shite moraimashita',
        meaning: 'Saya minta diterjemahkan oleh...',
        mnemonic: '翻訳 (hon-yaku) adalah penerjemahan teks tertulis, berbeda dengan 通訳 (lisan).',
        speakText: '先輩にこの書類を翻訳してもらいました',
        speakMode: 'example',
      },
      {
        symbol: '送ってくれました',
        reading: 'okutte kuremashita',
        meaning: '(Ibu) mengirimkan kepada saya',
        mnemonic: 'Subjeknya 母が (Ibu) yang berbuat baik untuk saya, jadi wajib pakai くれました.',
        speakText: '母がインドネシアの食べ物を送ってくれました',
        speakMode: 'example',
      },
      {
        symbol: '写真を撮ってあげました',
        reading: 'shashin o totte agemashita',
        meaning: 'Saya memotretkan untuk (wisatawan)',
        mnemonic: 'Subjeknya 私は (saya) membantu pihak luar, jadi gunakan あげました.',
        speakText: '私は観光客の写真を撮ってあげました',
        speakMode: 'example',
      },
      {
        symbol: '観光客',
        reading: 'kankoukyaku',
        meaning: 'Wisatawan / turis',
        mnemonic: 'Gabungan 観光 (wisata) + 客 (tamu/pengunjung).',
        speakText: '観光客',
      },
    ],
    contrastiveTip:
      'Jika subjek kalimat adalah "orang lain" dan penerimanya "saya", JANGAN pakai あげました. Selalu pakai くれました.',
  },

  // =========================================================================
  // JLPT N4 — UNIT 6: Saran Sebaiknya: Kesehatan & Harian (GP-JA-N4-006)
  // =========================================================================
  'n4-u6-kosakata': {
    headline: 'Kenali Gejala Sakit & Klinik',
    subtitle: 'Kuasai Kanji rumah sakit (病・院), nama gejala penyakit, aturan minum obat, dan saran pemulihan dasar.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '病院 (病・院)',
        reading: 'byouin (byou / in)',
        meaning: 'Rumah sakit / klinik (Kanji 病 sakit + 院 gedung)',
        mnemonic: '体調が悪いので、病院へ行きます. Latih goresan 病 dan 院 agar siap di soal menulis!',
        speakText: 'びょういん',
        speakMode: 'example',
      },
      {
        symbol: '熱・せき・のどが痛い',
        reading: 'netsu / seki / nodo ga itai',
        meaning: 'Demam / Batuk / Sakit tenggorokan',
        mnemonic: 'Tiga gejala flu tersering: 熱がある (demam), せきが止まらない (batuk tak berhenti), のどが痛い (tenggorokan sakit).',
        speakText: 'ねつ、せき、のどがいたい',
        speakMode: 'example',
      },
      {
        symbol: 'お腹が痛い・食べすぎました',
        reading: 'onaka ga itai / tabesugimashita',
        meaning: 'Sakit perut / Makan terlalu banyak',
        mnemonic: 'Kata kerja stem (食べ) + すぎる berarti berlebihan; bentuk lampau: 食べすぎました.',
        speakText: 'おなかがいたい、たべすぎました',
        speakMode: 'example',
      },
      {
        symbol: '一日に三回 (食後)',
        reading: 'ichinichi ni sankai',
        meaning: 'Tiga kali sehari (aturan minum obat)',
        mnemonic: 'この薬は一日に三回、食事のあとで飲んでください (Minum obat 3x sehari setelah makan).',
        speakText: 'いちにちにさんかい',
        speakMode: 'example',
      },
      {
        symbol: '温かい水・冷たい飲み物',
        reading: 'atatakai mizu / tsumetai nomimono',
        meaning: 'Air hangat / Minuman dingin',
        mnemonic: 'Saat sakit disarankan minum 温かい水 dan menghindari 冷たい飲み物 (飲まないほうがいい).',
        speakText: 'あたたかいみず、つめたいのみもの',
        speakMode: 'example',
      },
      {
        symbol: '診察を受ける',
        reading: 'shinsatsu o ukeru',
        meaning: 'Menjalani pemeriksaan dokter',
        mnemonic: 'Saat demam tinggi: 無理をしないで早めに診察を受けたほうがいいですよ.',
        speakText: 'しんさつをうける',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Bedakan 食べすぎました (makan berlebihan sampai tidak sehat) dengan たくさん食べました (makan dalam porsi banyak secara netral).',
  },
  'n4-u6-pola-utama': {
    headline: 'Beri Saran Bijak (～たほうがいい)',
    subtitle:
      'Pola ini berarti "sebaiknya...". Gunakan bentuk-た untuk saran positif dan bentuk-ない untuk saran larangan.',
    items: [
      {
        symbol: '飲んだほうがいいですよ',
        reading: 'nonda hou ga ii desu yo',
        meaning: 'Sebaiknya segera minum (obat)',
        mnemonic: 'Rumus positif: Kata Kerja bentuk-た + ほうがいいです (tambahkan よ agar terdengar peduli).',
        speakText: 'すぐにこの薬を飲んだほうがいいですよ',
        speakMode: 'example',
      },
      {
        symbol: '寝たほうがいいですよ',
        reading: 'neta hou ga ii desu yo',
        meaning: 'Sebaiknya tidur yang cukup',
        mnemonic: '寝る (neru) adalah Grup 2, sehingga bentuk-た nya 寝た (neta).',
        speakText: 'よく寝たほうがいいですよ',
        speakMode: 'example',
      },
      {
        symbol: '行かないほうがいいです',
        reading: 'ikanai hou ga ii desu',
        meaning: 'Sebaiknya tidak pergi',
        mnemonic: 'Rumus negatif: Kata Kerja bentuk-ない + ほうがいいです (BUKAN bentuk lampau なかった).',
        speakText: '無理して行かないほうがいいです',
        speakMode: 'example',
      },
      {
        symbol: '飲まないほうがいいですよ',
        reading: 'nomanai hou ga ii desu yo',
        meaning: 'Sebaiknya tidak minum',
        mnemonic: 'Contoh: 夜遅くコーヒーを飲まないほうがいいですよ (sebaiknya jangan minum kopi larut malam).',
        speakText: '夜遅くコーヒーを飲まないほうがいいですよ',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Untuk saran positif, SELALU pakai bentuk-た (飲んだほうがいい), bukan bentuk kamus. Sedangkan untuk saran negatif, pakai bentuk-ない (飲まないほうがいい).',
  },
  'n4-u6-dengar-baca': {
    headline: 'Pahami Nasihat Dokter & Apotek',
    subtitle: 'Tangkap saran medis, istirahat mata, persiapan musim dingin, dan pilihan transportasi dalam percakapan sehari-hari.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '激しい運動',
        reading: 'hageshii undou',
        meaning: 'Olahraga berat',
        mnemonic: 'Dokter sering melarang 激しい運動 selama beberapa hari saat pasien baru pulih.',
        speakText: 'はげしいうんどう',
        speakMode: 'example',
      },
      {
        symbol: '目を休める (休めたほうがいい)',
        reading: 'me o yasumeru (yasumeta hou ga ii)',
        meaning: 'Mengistirahatkan mata',
        mnemonic: 'Hati-hati: 休める di sini kata kerja transitif ("mengistirahatkan mata"), bukan bentuk potensial dari 休む!',
        speakText: 'めをやすめたほうがいいです',
        speakMode: 'example',
      },
      {
        symbol: '急に寒くなります・買っておいたほうがいい',
        reading: 'kyuu ni samuku narimasu / katte oita hou ga ii',
        meaning: 'Mendadak dingin / Sebaiknya beli dulu',
        mnemonic: 'Gabungan ～ておく (persiapan awal) + ～たほうがいい untuk menyarankan beli mantel lebih awal.',
        speakText: 'きゅうにさむくなります',
        speakMode: 'example',
      },
      {
        symbol: '道路が混みます',
        reading: 'douro ga komimasu',
        meaning: 'Jalanan macet / padat',
        mnemonic: '混む (komu) artinya padat/macet; karena sore jalanan macet, disarankan naik kereta.',
        speakText: 'どうろがこみます',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Pola ～たほうがいい bernada cukup tegas (seperti nasihat dokter atau teman akrab). Hindari memakainya ke atasan agar tidak terkesan memerintah.',
  },
  'n4-u6-bicara-rakit': {
    headline: 'Sampaikan Saran Pemulihan & Obat',
    subtitle:
      'Susun alasan singkat lalu berikan saran menggunakan ～たほうがいいですよ atau ～ないほうがいいですよ.',
    items: [
      {
        symbol: '傘を持って行ったほうがいい',
        reading: 'kasa o motte itta hou ga ii',
        meaning: 'Sebaiknya membawa pergi payung',
        mnemonic: '持って行く (motte iku = membawa pergi) berubah menjadi bentuk-た: 持って行った.',
        speakText: '外は雨ですから、傘を持って行ったほうがいいですよ',
        speakMode: 'example',
      },
      {
        symbol: 'メモに書いたほうがいい',
        reading: 'memo ni kaita hou ga ii',
        meaning: 'Sebaiknya dicatat di memo',
        mnemonic: '書く (kaku) -> 書いた (kaita). Tips jitu agar tidak lupa instruksi kerja.',
        speakText: '大事なことはメモに書いたほうがいいです',
        speakMode: 'example',
      },
      {
        symbol: '大事なこと',
        reading: 'daiji na koto',
        meaning: 'Hal yang penting',
        mnemonic: '大事 (daiji) adalah kata sifat-な, sehingga sebelum kata benda memakai な.',
        speakText: '大事なこと',
      },
      {
        symbol: '夜遅く',
        reading: 'yoru osoku',
        meaning: 'Larut malam',
        mnemonic: '遅い (osoi) diubah menjadi kata keterangan 遅く (osoku) untuk menerangkan waktu.',
        speakText: '夜遅く',
      },
    ],
    contrastiveTip:
      'Bedakan 持って行く (membawa pergi dari sini) dengan 持って来る (membawa datang ke sini). Saat keluar rumah saat hujan, pakai 持って行ったほうがいい.',
  },

  // =========================================================================
  // JLPT N4 — UNIT 7: Menyatakan Alasan Halus & Izin Sopan (GP-JA-N4-007)
  // =========================================================================
  'n4-u7-kosakata': {
    headline: 'Kenali Kosakata Izin & Transportasi',
    subtitle: 'Kuasai Kanji kereta (電・車), istilah keterlambatan transportasi, dan ungkapan izin sakit atau pulang lebih awal.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '電車 (電・車)',
        reading: 'densha (den / sha)',
        meaning: 'Kereta listrik (Kanji 電 listrik + 車 kendaraan)',
        mnemonic: '電 memakai unsur hujan 雨 di atas; 車 berbentuk kereta dilihat dari atas. Latih urutannya di soal pertama!',
        speakText: 'でんしゃ',
        speakMode: 'example',
      },
      {
        symbol: '熱がある・具合が悪い',
        reading: 'netsu ga aru / guai ga warui',
        meaning: 'Demam / Badan kurang enak atau sakit',
        mnemonic: 'Dua alasan paling sopan untuk izin kerja: 朝から熱があるので dan 具合が悪いので.',
        speakText: 'ねつがある、ぐあいがわるい',
        speakMode: 'example',
      },
      {
        symbol: '遅延・遅れました',
        reading: 'chien / okuremashita',
        meaning: 'Keterlambatan jadwal / Datang terlambat',
        mnemonic: '電車の遅延 (keterlambatan kereta) dan 道が混んでいたのでバスが遅れました (bus terlambat karena macet).',
        speakText: 'ちえん、おくれました',
        speakMode: 'example',
      },
      {
        symbol: '運休・台風',
        reading: 'unkyuu / taifuu',
        meaning: 'Penghentian operasi kereta / Topan',
        mnemonic: '台風が近づいているので、午後の特急電車は運休になります.',
        speakText: 'うんきゅう、たいふう',
        speakMode: 'example',
      },
      {
        symbol: '早退・急用',
        reading: 'soutai / kyuuyou',
        meaning: 'Pulang lebih awal / Urusan mendadak',
        mnemonic: '本日は急用ができましたので、早退させていただきます / させていただけないでしょうか.',
        speakText: 'そうたい、きゅうよう',
        speakMode: 'example',
      },
      {
        symbol: '家族の用事・休ませていただけますか',
        reading: 'kazoku no youji / yasumasete itadakemasu ka',
        meaning: 'Urusan keluarga / Bolehkah saya izin libur?',
        mnemonic: 'Ungkapan izin cuti paling sopan di kantor Jepang: 休ませていただけますか / 休みをいただきたいです.',
        speakText: 'かぞくのようじ、やすませていただけますか',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Dalam bahasa Jepang, "demam" memakai 熱がある, bukan 熱い; dan kebalikan 遅刻 (terlambat datang) adalah 早退 (izin pulang lebih awal).',
  },
  'n4-u7-pola-utama': {
    headline: 'Jelaskan Alasan Halus dengan ～ので',
    subtitle:
      'Pola ～ので menyatakan sebab-akibat secara objektif dan lembut, sangat disukai dalam bahasa formal dan saat meminta izin.',
    items: [
      {
        symbol: '試験があるので',
        reading: 'shiken ga aru node',
        meaning: 'Karena ada ujian',
        mnemonic: 'Kata kerja bentuk biasa (kamus/ない/た) langsung disambung ので.',
        speakText: '明日は試験があるので、今夜は勉強しなければなりません',
        speakMode: 'example',
      },
      {
        symbol: '初めてなので',
        reading: 'hajimete na node',
        meaning: 'Karena ini pertama kalinya',
        mnemonic: 'PENTING: Kata benda dan kata sifat-な wajib ditambah な sebelum ので!',
        speakText: '初めてなので、どうぞよろしくお願いします',
        speakMode: 'example',
      },
      {
        symbol: '食べなかったので',
        reading: 'tabenakatta node',
        meaning: 'Karena tidak makan (tadi)',
        mnemonic: 'Bentuk lampau negatif (～なかった) langsung disambung ので tanpa な.',
        speakText: '朝ご飯を食べなかったので、今とてもお腹が空いています',
        speakMode: 'example',
      },
      {
        symbol: '混み合っておりますので',
        reading: 'komiatte orimasu node',
        meaning: 'Karena saat ini sedang sangat ramai',
        mnemonic: 'Bentuk ます juga boleh dipakai sebelum ので untuk kesan ekstra sopan kepada pelanggan.',
        speakText: 'ただいま大変混み合っておりますので、三十分ほどお待ちください',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan pernah menulis 初めてので atau 雨ので! Kata benda dan kata sifat-な WAJIB memakai な sebelum ので (初めてなので, 雨なので).',
  },
  'n4-u7-dengar-baca': {
    headline: 'Pahami Pengumuman & Alasan Sopan',
    subtitle:
      'Perhatikan bagaimana ～ので digunakan dalam pengumuman toko, laporan kerusakan IT, dan layanan pelanggan.',
    items: [
      {
        symbol: '棚卸し作業',
        reading: 'tanaoroshi sagyou',
        meaning: 'Pekerjaan inventarisasi / cek stok',
        mnemonic: 'Istilah yang sering muncul di pemberitahuan tutup toko lebih awal di Jepang.',
        speakText: '本日は棚卸し作業があるので、午後六時に閉店いたします',
        speakMode: 'example',
      },
      {
        symbol: '動かなくなった',
        reading: 'ugokanaku natta',
        meaning: 'Menjadi tidak berfungsi / macet',
        mnemonic: '動かない (tidak bergerak) -> 動かなくなる (menjadi berhenti bekerja).',
        speakText: 'パソコンが急に動かなくなりました',
        speakMode: 'example',
      },
      {
        symbol: 'IT担当の方',
        reading: 'ai-tii tantou no kata',
        meaning: 'Petugas penanggung jawab IT',
        mnemonic: '担当 (tantou = penanggung jawab), 方 (kata) adalah sebutan sopan untuk orang.',
        speakText: 'IT担当の方を呼んでいただけませんか',
        speakMode: 'example',
      },
      {
        symbol: '閉店いたします',
        reading: 'heiten itashimasu',
        meaning: 'Kami menutup toko (sangat sopan)',
        mnemonic: '閉店 (heiten = tutup toko) + いたします (bentuk rendah hati dari します).',
        speakText: '午後六時に閉店いたします',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan ～から (alasan subjektif/kasual, sering diikuti perintah) dengan ～ので (alasan objektif/halus, ideal untuk pengumuman dan izin sopan).',
  },
  'n4-u7-bicara-rakit': {
    headline: 'Ajukan Izin & Alasan Keterlambatan',
    subtitle:
      'Rangkai alasan yang sopan menggunakan ～ので sebelum menyampaikan permintaan atau kondisi dirimu.',
    items: [
      {
        symbol: 'お腹が空いています',
        reading: 'onaka ga suite imasu',
        meaning: 'Perut sedang lapar',
        mnemonic: '空く (suku = kosong) dalam bentuk ～ています menyatakan keadaan sedang lapar.',
        speakText: '今とてもお腹が空いています',
        speakMode: 'example',
      },
      {
        symbol: '聞こえにくいので',
        reading: 'kikoenikui node',
        meaning: 'Karena agak sulit terdengar',
        mnemonic: 'Kata kerja stem + にくい berarti "sulit untuk di-...". Cara halus meminta lawan bicara mengeraskan suara.',
        speakText: '少し聞こえにくいので、もう少し大きく話してください',
        speakMode: 'example',
      },
      {
        symbol: '大きく話してください',
        reading: 'ookiku hanashite kudasai',
        meaning: 'Tolong bicara lebih keras',
        mnemonic: '大きい (besar) diubah menjadi 大きく (dengan keras/besar) untuk menerangkan kata kerja.',
        speakText: 'もう少し大きく話してください',
        speakMode: 'example',
      },
      {
        symbol: 'どうぞよろしくお願いします',
        reading: 'douzo yoroshiku onegai shimasu',
        meaning: 'Mohon bimbingan dan kerja samanya',
        mnemonic: 'Sangat natural digabung dengan 初めてなので saat baru mulai bekerja di tempat baru.',
        speakText: '初めてなので、どうぞよろしくお願いします',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Saat meminta orang berbicara lebih keras, pakai 大きく話す (bukan 強く話す), dan awali dengan alasan halus 少し聞こえにくいので.',
  },

  // =========================================================================
  // JLPT N4 — UNIT 8: Syarat & Pengandaian (～たら) (GP-JA-N4-008)
  // =========================================================================
  'n4-u8-kosakata': {
    headline: 'Kenali Kosakata Cuaca & Liburan',
    subtitle: 'Pelajari kosakata hujan reda, libur panjang, tiba di tujuan, dan perintah prosedur kerja sebelum merangkai syarat ～たら.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '天気がよかったら・雨がやんだら',
        reading: 'tenki ga yokattara / ame ga yandara',
        meaning: 'Kalau cuaca cerah / Kalau hujan reda',
        mnemonic: 'いい menjadi よかったら (bukan いいたら); やむ menjadi やんだら (hujan berhenti).',
        speakText: 'てんきがよかったら、あめがやんだら',
        speakMode: 'example',
      },
      {
        symbol: '掃除が終わったら・報告する',
        reading: 'souji ga owattara / houkoku suru',
        meaning: 'Setelah bersih-bersih selesai / Melapor',
        mnemonic: '機械の掃除が終わったら、スイッチを切って報告してください (Matikan sakelar lalu lapor).',
        speakText: 'そうじがおわったらほうこくしてください',
        speakMode: 'example',
      },
      {
        symbol: '着いたら・到着する',
        reading: 'tsuitara / touchaku suru',
        meaning: 'Setelah sampai / Tiba di tujuan',
        mnemonic: '駅に着いたら telepon keluarga; 空港に到着したら segera beri kabar.',
        speakText: 'えきについたら、とうちゃくする',
        speakMode: 'example',
      },
      {
        symbol: '連休・温泉',
        reading: 'renkyuu / onsen',
        meaning: 'Libur panjang beruntun / Pemandian air panas',
        mnemonic: '今度の連休に京都へ; 時間があったら温泉へ行きたいです.',
        speakText: 'れんきゅう、おんせん',
        speakMode: 'example',
      },
      {
        symbol: '時間があったら',
        reading: 'jikan ga attara',
        meaning: 'Kalau ada waktu luang',
        mnemonic: 'ある (ada) bentuk-た nya あった + ら = あったら.',
        speakText: 'じかんがあったら',
        speakMode: 'example',
      },
      {
        symbol: 'もし～たら (室内)',
        reading: 'moshi ... tara (shitsunai)',
        meaning: 'Seandainya / Jika ... (dalam ruangan)',
        mnemonic: 'もし雨が降ったら、バーベキューは室内に変更しましょう (Pindah ke dalam ruangan bila hujan).',
        speakText: 'もしあめがふったらしつないにへんこうしましょう',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Perhatikan bentuk tidak beraturan dari いい (baik): bentuk syaratnya adalah よかったら (BUKAN いいたら).',
  },
  'n4-u8-pola-utama': {
    headline: 'Buat Kalimat Syarat dengan ～たら',
    subtitle:
      'Pola ～たら adalah bentuk pengandaian paling serbaguna di bahasa Jepang: cukup ubah ke bentuk lampau (～た) lalu tambahkan ら.',
    items: [
      {
        symbol: '家に着いたら',
        reading: 'ie ni tsuitara',
        meaning: 'Kalau / setelah sampai di rumah',
        mnemonic: '着く (tsuku = tiba) -> 着いた (tsuita) + ら = 着いたら.',
        speakText: '家に着いたら、メッセージを送ってくださいね',
        speakMode: 'example',
      },
      {
        symbol: '合格したら',
        reading: 'goukaku shitara',
        meaning: 'Kalau lulus (ujian)',
        mnemonic: '合格する -> 合格した + ら. Bisa diikuti keinginan (～たい) atau rencana.',
        speakText: 'N4に合格したら、次は特定技能試験に挑戦したいです',
        speakMode: 'example',
      },
      {
        symbol: '五時になったら',
        reading: 'goji ni nattara',
        meaning: 'Kalau sudah pukul lima',
        mnemonic: 'なる (menjadi) -> なった + ら. Menyatakan titik waktu dimulainya aksi berikutnya.',
        speakText: '五時になったら、帰ってもいいですよ',
        speakMode: 'example',
      },
      {
        symbol: '間違いがあったら',
        reading: 'machigai ga attara',
        meaning: 'Jika ada kesalahan',
        mnemonic: 'Frasa andalan saat menyerahkan laporan atau latihan agar dikoreksi.',
        speakText: '間違いがあったら、すぐ教えてください',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Kelebihan ～たら dibanding ～と: klausa belakang ～たら BEBAS diisi ajakan (～ませんか), perintah (～てください), maupun keinginan (～たい).',
  },
  'n4-u8-dengar-baca': {
    headline: 'Pahami Prosedur & Prakiraan Cuaca',
    subtitle:
      'Tangkap instruksi darurat mesin, target karier di Jepang, dan petunjuk arah stasiun yang memakai ～たら.',
    items: [
      {
        symbol: '赤いランプがついたら',
        reading: 'akai ranpu ga tsuitara',
        meaning: 'Jika lampu merah menyala',
        mnemonic: 'つく (tsuku = menyala) -> ついた + ら. Sering muncul di SOP keselamatan pabrik.',
        speakText: 'もし赤いランプがついたら、すぐに機械を止めてください',
        speakMode: 'example',
      },
      {
        symbol: '責任者',
        reading: 'sekininsha',
        meaning: 'Penanggung jawab / supervisor',
        mnemonic: 'Orang yang wajib segera dipanggil saat terjadi kendala di tempat kerja.',
        speakText: '責任者を呼んでください',
        speakMode: 'example',
      },
      {
        symbol: '特定技能試験',
        reading: 'tokutei ginou shiken',
        meaning: 'Ujian keterampilan khusus (SSW)',
        mnemonic: 'Jalur resmi bekerja di Jepang untuk bidang seperti 介護 (perawatan lansia).',
        speakText: '介護の特定技能試験に挑戦したいです',
        speakMode: 'example',
      },
      {
        symbol: '東口を出たら',
        reading: 'higashiguchi o detara',
        meaning: 'Setelah keluar dari pintu timur',
        mnemonic: '出る (keluar) memakai partikel を untuk titik keluar (東口を出る).',
        speakText: '東口を出たら、すぐ右へ曲がってください',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Kata もし di awal kalimat (もし～たら) berfungsi sebagai penanda pengandaian ("seandainya/kalau") dan opsional, sedangkan ～たら di tengah kalimat adalah bagian wajibnya.',
  },
  'n4-u8-bicara-rakit': {
    headline: 'Rangkai Rencana Jika & Setelah',
    subtitle:
      'Ucapkan rencana masa depan, izin pulang sesuai jam, dan permohonan koreksi secara lancar.',
    items: [
      {
        symbol: '帰ったら',
        reading: 'kaettara',
        meaning: 'Setelah pulang / kembali',
        mnemonic: '帰る (kaeru) adalah Grup 1, jadi bentuk-た nya 帰った -> 帰ったら.',
        speakText: 'インドネシアへ帰ったら、日本料理の店を開きたいです',
        speakMode: 'example',
      },
      {
        symbol: '店を開きたい',
        reading: 'mise o hirakitai',
        meaning: 'Ingin membuka toko/restoran',
        mnemonic: '開く (hiraku = membuka usaha/acara) + たい (ingin).',
        speakText: '日本料理の店を開きたいです',
        speakMode: 'example',
      },
      {
        symbol: '帰ってもいいですよ',
        reading: 'kaette mo ii desu yo',
        meaning: 'Boleh pulang kok',
        mnemonic: 'Pola izin ～てもいいです yang sering dipasangkan setelah syarat waktu (五時になったら).',
        speakText: '五時になったら、帰ってもいいですよ',
        speakMode: 'example',
      },
      {
        symbol: 'すぐ教えてください',
        reading: 'sugu oshiete kudasai',
        meaning: 'Tolong segera beri tahu saya',
        mnemonic: 'すぐ (sugu = segera) menunjukkan respons cepat saat ada masalah atau kesalahan.',
        speakText: '間違いがあったら、すぐ教えてください',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Hati-hati mengubah 帰る (pulang): meskipun berakhiran る, 帰る adalah Grup 1 (Godan), jadi bentuknya 帰ったら (BUKAN 帰たら).',
  },

  // =========================================================================
  // JLPT N4 — UNIT 9: Persiapan Sebelumnya (～ておく) (GP-JA-N4-009)
  // =========================================================================
  'n4-u9-kosakata': {
    headline: 'Kenali Kosakata Persiapan & Rapat',
    subtitle: 'Kuasai Kanji 旅・予 (旅行・予約) beserta kata kerja antisipasi sebelum belajar pola ～ておく.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: '旅行・予約 (旅・予)',
        reading: 'ryokou (ryo) / yoyaku (yo)',
        meaning: 'Perjalanan / Memesan lebih dahulu (reservasi)',
        mnemonic: 'Latih goresan Kanji 旅 (perjalanan) dan 予 (sebelumnya). 出張の前に新幹線とホテルを予約しておきます.',
        speakText: 'りょこう、よやく',
        speakMode: 'example',
      },
      {
        symbol: '予習・コピーしておく',
        reading: 'yoshuu / kopii shite oku',
        meaning: 'Belajar materi sebelum kelas / Fotokopi dulu',
        mnemonic: '明日の授業のために新しい単語を予習しておきます dan 会議の前に資料をコピーしておきます.',
        speakText: 'よしゅう、こぴーしておく',
        speakMode: 'example',
      },
      {
        symbol: '乗り換え時間・出発前',
        reading: 'norikae jikan / shuppatsu mae',
        meaning: 'Waktu transit kereta / Sebelum berangkat',
        mnemonic: '明日の出発前に、電車の乗り換え時間を調べておきました.',
        speakText: 'のりかえじかん、しゅっぱつまえ',
        speakMode: 'example',
      },
      {
        symbol: '用意する (冷たいお茶)',
        reading: 'youi suru (tsumetai ocha)',
        meaning: 'Menyiapkan barang konkret (misalnya teh dingin)',
        mnemonic: 'お客様が来る前に、冷たいお茶を用意しておきますね.',
        speakText: 'よういする、つめたいおちゃ',
        speakMode: 'example',
      },
      {
        symbol: '充電する',
        reading: 'juuden suru',
        meaning: 'Mengisi daya baterai / mengecas',
        mnemonic: '今夜寝る前に、スマホを充電しておきます.',
        speakText: 'じゅうでんする',
        speakMode: 'example',
      },
      {
        symbol: '点検する (動作を点検)',
        reading: 'tenken suru',
        meaning: 'Memeriksa kondisi teknis alat',
        mnemonic: 'プレゼンの前に、プロジェクターの動作を点検しておきます.',
        speakText: 'てんけんする',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Bedakan 用意する (menyiapkan benda konkret seperti teh/dokumen) dengan 準備する (persiapan menyeluruh seperti rencana, tas, atau jadwal).',
  },
  'n4-u9-pola-utama': {
    headline: 'Nyatakan Persiapan Awal (～ておく)',
    subtitle:
      'Tambahkan おく setelah bentuk-て untuk menyatakan tindakan yang dilakukan LEBIH AWAL sebagai persiapan untuk tujuan nanti.',
    items: [
      {
        symbol: '調べておきました',
        reading: 'shirabete okimashita',
        meaning: 'Sudah saya cek terlebih dahulu',
        mnemonic: '～ておきました (lampau) menegaskan persiapan sudah tuntas dilakukan sebelumnya.',
        speakText: '乗り換え時間を調べておきました',
        speakMode: 'example',
      },
      {
        symbol: '片付けておいてください',
        reading: 'katazukete oite kudasai',
        meaning: 'Tolong bereskan dulu (agar siap dipakai)',
        mnemonic: '片付ける (merapikan) + ておいてください untuk instruksi merapikan meja setelah dipakai.',
        speakText: '使い終わったら、この机を片付けておいてください',
        speakMode: 'example',
      },
      {
        symbol: 'そのままにしておいて',
        reading: 'sono mama ni shite oite',
        meaning: 'Biarkan saja seperti itu dulu',
        mnemonic: 'Fungsi kedua ～ておく: membiarkan suatu kondisi tetap seperti semula karena masih akan dipakai.',
        speakText: '机の上にそのままにしておいてください',
        speakMode: 'example',
      },
      {
        symbol: '買っておきました',
        reading: 'katte okimashita',
        meaning: 'Sudah saya beli duluan',
        mnemonic: 'Dipakai saat membeli oleh-oleh atau tiket jauh-jauh hari sebelum hari-H.',
        speakText: 'お土産をもう買っておきました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan ～てあります (fokus pada KEADAAN hasil sekarang: 置いてあります = tergeletak di sana) dengan ～ておきます (fokus pada AKSI persiapan oleh pelaku: 置いておきます = saya taruh dulu untuk nanti).',
  },
  'n4-u9-dengar-baca': {
    headline: 'Pahami Daftar Persiapan Acara',
    subtitle:
      'Kenali penggunaan ～ておく saat menyiapkan ruang rapat, membiarkan dokumen tetap di meja, dan rencana kepulangan.',
    items: [
      {
        symbol: 'きれいにしておいてくれますか',
        reading: 'kirei ni shite oite kuremasu ka',
        meaning: 'Maukah kamu membersihkan dulu?',
        mnemonic: 'Gabungan きれいにする (membersihkan) + ～ておく + ～てくれますか (permintaan halus ke rekan).',
        speakText: 'ホワイトボードをきれいにしておいてくれますか',
        speakMode: 'example',
      },
      {
        symbol: 'まだ使いますから',
        reading: 'mada tsukaimasu kara',
        meaning: 'Karena masih akan dipakai',
        mnemonic: 'Alasan umum saat meminta orang lain tidak membereskan dokumen (そのままにしておいて).',
        speakText: 'その資料はまだ使いますから、そのままにしておいてください',
        speakMode: 'example',
      },
      {
        symbol: '帰国する',
        reading: 'kikoku suru',
        meaning: 'Pulang ke negara asal',
        mnemonic: 'Gabungan 帰 (kembali) + 国 (negara). Sangat sering muncul dalam percakapan pekerja asing di Jepang.',
        speakText: '来週帰国します',
        speakMode: 'example',
      },
      {
        symbol: 'お土産',
        reading: 'omiyage',
        meaning: 'Oleh-oleh / buah tangan',
        mnemonic: 'Tradisi penting di Jepang saat bepergian atau pulang kampung untuk dibagikan ke rekan/teman.',
        speakText: '友達へのお土産をもう買っておきました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Dalam percakapan kasual, ～ておく sering disingkat menjadi ～とく (contoh: 買っておく -> 買っとく), namun di JLPT N4 selalu kuasai bentuk penuh ～ておく.',
  },
  'n4-u9-bicara-rakit': {
    headline: 'Sampaikan Hal yang Sudah Disiapkan',
    subtitle:
      'Rangkai kalimat persiapan sebelum bepergian, sebelum lupa, dan sebelum keluar rumah dengan ～ておく.',
    items: [
      {
        symbol: 'メモに書いておきます',
        reading: 'memo ni kaite okimasu',
        meaning: 'Saya catat dulu di memo (agar tidak lupa)',
        mnemonic: 'Sering diawali 忘れないように (supaya tidak lupa).',
        speakText: '忘れないように、メモに書いておきます',
        speakMode: 'example',
      },
      {
        symbol: '窓を全部閉めておきました',
        reading: 'mado o zenbu shimete okimashita',
        meaning: 'Saya sudah menutup semua jendela dulu',
        mnemonic: '閉める (menutup) + ておきました untuk persiapan keamanan sebelum bepergian.',
        speakText: '出かける前に、窓を全部閉めておきました',
        speakMode: 'example',
      },
      {
        symbol: '今夜のうちに',
        reading: 'kon-ya no uchi ni',
        meaning: 'Mumpung masih malam ini / sebelum malam berakhir',
        mnemonic: 'Batas waktu persiapan agar besok pagi tidak terburu-buru.',
        speakText: '今夜のうちに、パスポートと航空券を用意しておいてください',
        speakMode: 'example',
      },
      {
        symbol: '航空券',
        reading: 'koukuuken',
        meaning: 'Tiket pesawat',
        mnemonic: 'Gabungan 航空 (penerbangan) + 券 (tiket/kupon).',
        speakText: 'パスポートと航空券',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Ingat partikel objek pada ～ておく tetap memakai を (窓を閉めておきました), karena fokusnya pada tindakan pelaku, bukan keadaan benda.',
  },

  // =========================================================================
  // JLPT N4 — UNIT 10: Kenjougo Dasar & Kesiapan JLPT N4 (GP-JA-N4-010)
  // =========================================================================
  'n4-u10-kosakata': {
    headline: 'Kenali Etika Bisnis & Sambut Tamu',
    subtitle: 'Pelajari kata kerja rendah hati (Kenjougo) beserta kosakata kartu nama, penanggung jawab, dan layanan tamu untuk wawancara serta dunia kerja.',
    kanaLinkScript: 'kanji',
    items: [
      {
        symbol: 'まいります・呼んでまいります',
        reading: 'mairimasu / yonde mairimasu',
        meaning: 'Datang atau pergi (Kenjougo dari 来ます・行きます)',
        mnemonic: 'インドネシアからまいりました serta ucapan resepsionis ただいま担当の者を呼んでまいります.',
        speakText: 'まいります',
        speakMode: 'example',
      },
      {
        symbol: '申します',
        reading: 'moushimasu',
        meaning: 'Bernama / berkata (Kenjougo dari 言います)',
        mnemonic: 'Perkenalan diri resmi: はじめまして、営業部のリナと申します.',
        speakText: 'もうします',
        speakMode: 'example',
      },
      {
        symbol: '伺います (お伺いします)',
        reading: 'ukagaimasu',
        meaning: 'Bertanya / mendengar / berkunjung (Kenjougo)',
        mnemonic: 'Di resepsionis: ご予約のお名前を伺ってもよろしいでしょうか.',
        speakText: 'うかがいます',
        speakMode: 'example',
      },
      {
        symbol: 'かしこまりました・対応いたします',
        reading: 'kashikomarimashita / taiou itashimasu',
        meaning: 'Baik, saya mengerti / Segera saya tangani',
        mnemonic: 'かしこまりました。すぐに対応いたします (Respons profesional saat menerima instruksi atau keluhan).',
        speakText: 'かしこまりました、すぐに対応いたします',
        speakMode: 'example',
      },
      {
        symbol: '名刺・担当者',
        reading: 'meishi / tantousha',
        meaning: 'Kartu nama / Staf penanggung jawab',
        mnemonic: '名刺を交換しました (bertukar kartu nama) dan ただいま担当者がまいります (PIC segera datang).',
        speakText: 'めいし、たんとうしゃ',
        speakMode: 'example',
      },
      {
        symbol: 'ご案内いたします',
        reading: 'go-annai itashimasu',
        meaning: 'Saya akan memandu / mengantarkan Anda',
        mnemonic: 'Ingat: 案内 memakai ご (bukan お!): 会議室までご案内いたします.',
        speakText: 'ごあんないいたします',
        speakMode: 'example',
      },
    ],
    contrastiveTip: 'Kenjougo (bahasa rendah hati) HANYA dipakai untuk tindakan DIRI SENDIRI atau pihak perusahaan sendiri, JANGAN pernah dipakai untuk tindakan atasan atau tamu! Serta ingat: 案内 memakai ご (ご案内いたします).',
  },
  'n4-u10-pola-utama': {
    headline: 'Gunakan Ungkapan Merendah (お〜する)',
    subtitle:
      'Selain kata kerja khusus, kamu bisa merendahkan tindakanmu terhadap tamu/atasan dengan pola お + stem + します/いたします dan ご + kata benda + いたします.',
    items: [
      {
        symbol: '確認いたします',
        reading: 'kakunin itashimasu',
        meaning: 'Saya akan mengeceknya (sangat sopan)',
        mnemonic: 'いたす adalah Kenjougo dari する. Tambahkan di belakang kata benda aksi seperti 確認 atau 対応.',
        speakText: 'ただいまスケジュールを確認いたします',
        speakMode: 'example',
      },
      {
        symbol: 'お運びいたします',
        reading: 'ohakobi itashimasu',
        meaning: 'Biar saya bawakan (untuk Anda)',
        mnemonic: 'Rumus: お + Kata Kerja stem (運び) + いたします. Dipakai saat menawarkan bantuan ke tamu.',
        speakText: 'お部屋までお荷物をお運びいたします',
        speakMode: 'example',
      },
      {
        symbol: 'ご連絡いたします',
        reading: 'go-renraku itashimasu',
        meaning: 'Kami akan menghubungi Anda',
        mnemonic: 'Untuk kata benda serapan kanji (連絡, 案内, 説明), pakai awalan ご + いたします.',
        speakText: 'こちらからご連絡いたします',
        speakMode: 'example',
      },
      {
        symbol: '席を外しております',
        reading: 'seki o hazushite orimasu',
        meaning: 'Sedang tidak ada di tempat duduknya',
        mnemonic: 'おります adalah Kenjougo dari います, dipakai saat menjelaskan kondisi rekan sekantor kepada tamu luar.',
        speakText: '山田は席を外しております',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Saat berbicara dengan tamu dari luar perusahaan, rekan atau atasan di perusahaan sendiri dianggap "pihak dalam" (uchi), jadi sebut tanpa さん (山田は) dan gunakan Kenjougo.',
  },
  'n4-u10-dengar-baca': {
    headline: 'Pahami Dialog Layanan & Resepsionis',
    subtitle:
      'Pahami alur percakapan resepsionis, permintaan maaf formal, dan kalimat penutup wawancara kerja di Jepang.',
    items: [
      {
        symbol: '申し訳ございません',
        reading: 'moushiwake gozaimasen',
        meaning: 'Mohon maaf yang sebesar-besarnya',
        mnemonic: 'Permintaan maaf tingkat bisnis, jauh lebih formal daripada すみません.',
        speakText: '申し訳ございません、山田は席を外しております',
        speakMode: 'example',
      },
      {
        symbol: '戻りましたら',
        reading: 'modorimashitara',
        meaning: 'Begitu beliau kembali',
        mnemonic: 'Gabungan bentuk sopan 戻りました + ら untuk menyampaikan tindak lanjut kepada tamu.',
        speakText: '戻りましたら、こちらからご連絡いたします',
        speakMode: 'example',
      },
      {
        symbol: 'お忙しい中',
        reading: 'oisogashii naka',
        meaning: 'Di tengah kesibukan Anda',
        mnemonic: 'Kalimat apresiasi wajib saat membuka atau menutup wawancara dan rapat bisnis.',
        speakText: '本日はお忙しい中、お時間をいただきありがとうございます',
        speakMode: 'example',
      },
      {
        symbol: '精一杯頑張ります',
        reading: 'seiippai ganbarimasu',
        meaning: 'Saya akan berusaha sekuat tenaga',
        mnemonic: 'Ungkapan tekad yang sangat disukai pewawancara kerja di Jepang.',
        speakText: '精一杯頑張ります',
      },
    ],
    contrastiveTip:
      'Bedakan いただいております / ありがとうございます: untuk berterima kasih atas waktu tamu, gunakan お時間をいただきありがとうございます.',
  },
  'n4-u10-bicara-rakit': {
    headline: 'Layani Tamu dengan Bahasa Hormat',
    subtitle:
      'Rangkai dan ucapkan kalimat layanan tamu seperti mengirim dokumen, menerima hadiah, dan memanggilkan taksi.',
    items: [
      {
        symbol: 'お送りいたします',
        reading: 'ookuri itashimasu',
        meaning: 'Saya akan mengirimkannya (kepada Anda)',
        mnemonic: '送る (mengirim) -> お + 送り + いたします.',
        speakText: '本日中に資料をメールでお送りいたします',
        speakMode: 'example',
      },
      {
        symbol: '頂戴いたします',
        reading: 'choudai itashimasu',
        meaning: 'Saya terima dengan penuh hormat',
        mnemonic: 'Versi sangat sopan dari もらいます saat menerima kartu nama, dokumen, atau pemberian tamu.',
        speakText: '頂戴いたします。ありがとうございます',
        speakMode: 'example',
      },
      {
        symbol: 'お呼びいたします',
        reading: 'oyobi itashimasu',
        meaning: 'Saya akan memanggilkan (taksi)',
        mnemonic: '呼ぶ (memanggil) -> お + 呼び + いたします.',
        speakText: '私がタクシーをお呼びいたします',
        speakMode: 'example',
      },
      {
        symbol: '本日中に',
        reading: 'honjitsuchuu ni',
        meaning: 'Dalam hari ini juga (paling lambat hari ini)',
        mnemonic: '本日 adalah bentuk formal dari 今日. Sangat sering dipakai dalam email bisnis Jepang.',
        speakText: '本日中に',
      },
    ],
    contrastiveTip:
      'Jangan menggabungkan お + stem + になります (Sonkeigo/meninggikan lawan bicara) untuk aksi dirimu sendiri! Untuk aksimu sendiri, selalu pakai お + stem + します / いたします.',
  },

  // =========================================================================
  // JLPT N3 — UNIT 1: Membiasakan Diri (～ようにする) (GP-JA-N3-001)
  // =========================================================================
  'n3-u1-kosakata': {
    headline: 'Kenali Kosakata Kebiasaan Sehat & Target Belajar',
    subtitle:
      'Kuasai kosakata penetapan target, pemeriksaan kesehatan, dan pengendalian pola makan sebelum masuk ke pola ～ようにする.',
    items: [
      {
        symbol: '目標を立てる',
        reading: 'mokuhyou o tateru',
        meaning: 'Menetapkan target / tujuan',
        mnemonic: 'Kolokasi wajib JLPT N3: kata kerja untuk "membuat target" adalah 立てる (tateru), bukan 作る.',
        speakText: '毎日新しい漢字を十個覚える目標を立てました',
        speakMode: 'example',
      },
      {
        symbol: '健康診断',
        reading: 'kenkou shindan',
        meaning: 'Pemeriksaan kesehatan rutin (medical check-up)',
        mnemonic: 'Agenda tahunan wajib bagi karyawan dan mahasiswa di Jepang.',
        speakText: '健康診断の結果を見ました',
        speakMode: 'example',
      },
      {
        symbol: '控える',
        reading: 'hikaeru',
        meaning: 'Mengurangi / menahan diri dari (gula, kopi, dan sebagainya)',
        mnemonic: 'Contoh: 甘い飲み物を控える (mengurangi minuman manis).',
        speakText: '甘い飲み物を控えて水を多く飲みます',
        speakMode: 'example',
      },
      {
        symbol: '通勤',
        reading: 'tsuukin',
        meaning: 'Perjalanan pergi-pulang kerja',
        mnemonic: 'Kebalikan dari 通学 (tsuugaku = pergi-pulang sekolah/kampus).',
        speakText: '通勤の電車の中',
        speakMode: 'example',
      },
      {
        symbol: '運動',
        reading: 'undou',
        meaning: 'Olahraga / aktivitas fisik',
        mnemonic: 'Gabungan 運 (menggerakkan) + 動 (bergerak); kata kerja memakai ～する.',
        speakText: '毎日三十分運動を続けています',
        speakMode: 'example',
      },
      {
        symbol: 'バランス',
        reading: 'baransu',
        meaning: 'Keseimbangan (gizi, hidup)',
        mnemonic: 'Sering muncul dalam frasa 栄養のバランス (keseimbangan gizi).',
        speakText: '栄養のバランスを考えて食事を作ります',
        speakMode: 'example',
      },
      {
        symbol: '復習',
        reading: 'fukushuu',
        meaning: 'Mengulang kembali pelajaran',
        mnemonic: 'Pasangan dari 予習 (yoshuu = mempersiapkan materi sebelum kelas).',
        speakText: '寝る前にその日の授業を復習します',
        speakMode: 'example',
      },
      {
        symbol: '習慣',
        reading: 'shuukan',
        meaning: 'Kebiasaan / rutinitas',
        mnemonic: 'Kolokasi N3: 習慣がつく (terbentuk kebiasaan) atau 習慣にする.',
        speakText: '毎朝同じ時間に起きる習慣がつきました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Gunakan 控える (hikaeru) untuk "mengurangi/membatasi" konsumsi demi kesehatan, bukan 止める yang berarti berhenti total.',
  },
  'n3-u1-pola-utama': {
    headline: 'Kuasai Pola ～ようにする & ～ようにしている',
    subtitle:
      'Gunakan ～ようにする untuk menyatakan usaha sadar membiasakan diri, dan ～ようにしている untuk kebiasaan yang sedang rutin dijalani.',
    items: [
      {
        symbol: '聞くようにしています',
        reading: 'kiku you ni shite imasu',
        meaning: 'Saya membiasakan diri mendengarkan',
        mnemonic: 'Rumus: Kata Kerja bentuk kamus + ようにしている (rutinitas aktif yang terus dijaga).',
        speakText: '通勤の電車の中では、必ず日本のニュースを聞くようにしています',
        speakMode: 'example',
      },
      {
        symbol: '確認するようにしています',
        reading: 'kakunin suru you ni shite imasu',
        meaning: 'Saya selalu berusaha mengecek',
        mnemonic: 'Menunjukkan usaha konsisten yang dilakukan berulang kali setiap hari.',
        speakText: '必ずカロリーと塩分を確認するようにしています',
        speakMode: 'example',
      },
      {
        symbol: '質問するようにしてください',
        reading: 'shitsumon suru you ni shite kudasai',
        meaning: 'Usahakan / biasakanlah untuk bertanya',
        mnemonic: 'Bentuk instruksi ～ようにしてください terdengar lebih halus dan mendidik daripada ～てください.',
        speakText: '早めに質問するようにしてください',
        speakMode: 'example',
      },
      {
        symbol: '忘れないようにしてください',
        reading: 'wasurenai you ni shite kudasai',
        meaning: 'Usahakan agar jangan sampai lupa',
        mnemonic: 'Rumus negatif: Kata Kerja bentuk-ない + ようにする (berusaha agar tidak terjadi).',
        speakText: '社員証を忘れないようにしてください',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan ～ことにする (keputusan satu kali yang tegas) dengan ～ようにする (usaha bertahap atau pembiasaan rutin agar terbiasa melakukannya).',
  },
  'n3-u1-dengar-baca': {
    headline: 'Simak & Baca Gaya Hidup di Jepang',
    subtitle:
      'Tangkap detail kebiasaan ramah lingkungan, pengecekan nutrisi bento konbini, dan etika bertanya di tempat kerja.',
    items: [
      {
        symbol: '塩分',
        reading: 'enbun',
        meaning: 'Kadar garam',
        mnemonic: 'Sering dicek bersama カロリー (kalori) di label kemasan makanan Jepang.',
        speakText: 'カロリーと塩分を確認します',
        speakMode: 'example',
      },
      {
        symbol: 'ゴミを減らす',
        reading: 'gomi o herasu',
        meaning: 'Mengurangi sampah',
        mnemonic: '減らす (herasu = mengurangi, transitif) vs 減る (heru = berkurang, intransitif).',
        speakText: 'ゴミを減らすために、マイボトルを持っていくようにしています',
        speakMode: 'example',
      },
      {
        symbol: 'そのままにしないで',
        reading: 'sono mama ni shinaide',
        meaning: 'Jangan dibiarkan begitu saja',
        mnemonic: 'Peringatan penting di kantor Jepang: jika tidak paham, jangan didiamkan tanpa bertanya.',
        speakText: 'わからないことがあったら、そのままにしないでください',
        speakMode: 'example',
      },
      {
        symbol: '早めに',
        reading: 'hayame ni',
        meaning: 'Lebih awal / sedini mungkin',
        mnemonic: 'Akhiran ～め pada kata sifat-い memberi nuansa "agak lebih..." (早い -> 早め).',
        speakText: '早めに質問するようにしてください',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan tertukar ～ようになる (perubahan kemampuan/keadaan yang terjadi secara alami) dengan ～ようにする (usaha sadar dari diri sendiri).',
  },
  'n3-u1-bicara-rakit': {
    headline: 'Latih Merangkai Kalimat Kebiasaan Harian',
    subtitle:
      'Ucapkan target minum air, kebiasaan memakai bahasa Jepang di kantor, dan pengingat penting dengan lancar.',
    items: [
      {
        symbol: '水を二リットル飲むようにしています',
        reading: 'mizu o ni-rittoru nomu you ni shite imasu',
        meaning: 'Saya membiasakan diri minum dua liter air',
        mnemonic: 'Gabungkan frekuensi (毎日) + jumlah + kata kerja kamus + ようにしています.',
        speakText: '毎日水を二リットル飲むようにしています',
        speakMode: 'example',
      },
      {
        symbol: '社員証',
        reading: 'shainshou',
        meaning: 'Kartu identitas karyawan (ID card)',
        mnemonic: 'Wajib dibawa setiap hari kerja untuk masuk gedung kantor.',
        speakText: '社員証を忘れないようにしてください',
        speakMode: 'example',
      },
      {
        symbol: '職場で日本語を使うようにしています',
        reading: 'shokuba de nihongo o tsukau you ni shite imasu',
        meaning: 'Saya berusaha memakai bahasa Jepang di tempat kerja',
        mnemonic: '職場 (shokuba) adalah tempat kerja secara umum (kantor, pabrik, toko, rumah sakit).',
        speakText: '今月から職場で日本語を使うようにしています',
        speakMode: 'example',
      },
      {
        symbol: '今月から',
        reading: 'kongetsu kara',
        meaning: 'Mulai bulan ini',
        mnemonic: 'Penanda titik awal memulai kebiasaan baru.',
        speakText: '今月から',
      },
    ],
    contrastiveTip:
      'Untuk kebiasaan yang sedang berlangsung saat ini, pakai ～ようにしています (bukan ～ようにします yang artinya "mulai sekarang saya akan berusaha").',
  },

  // =========================================================================
  // JLPT N3 — UNIT 2: Keputusan Resmi (～ことになる) (GP-JA-N3-002)
  // =========================================================================
  'n3-u2-kosakata': {
    headline: 'Kenali Kosakata Kantor, Penugasan & Pengumuman',
    subtitle:
      'Pelajari istilah kantor pusat, pelatihan internal, dan penugasan tim yang sering diumumkan menggunakan ～ことになる.',
    items: [
      {
        symbol: '本社',
        reading: 'honsha',
        meaning: 'Kantor pusat',
        mnemonic: 'Kebalikan dari 支社 (shisha = kantor cabang).',
        speakText: '四月から東京の本社で新しいプロジェクトを担当します',
        speakMode: 'example',
      },
      {
        symbol: '担当する',
        reading: 'tantou suru',
        meaning: 'Bertanggung jawab atas / menangani',
        mnemonic: 'Dipakai untuk proyek, klien, atau divisi yang menjadi tanggung jawabmu.',
        speakText: '新しいプロジェクトを担当します',
        speakMode: 'example',
      },
      {
        symbol: '社内研修',
        reading: 'shanai kenshuu',
        meaning: 'Pelatihan internal perusahaan',
        mnemonic: '社内 (di dalam perusahaan) + 研修 (pelatihan/training).',
        speakText: '今週の金曜日は社内研修があります',
        speakMode: 'example',
      },
      {
        symbol: '業務を終了する',
        reading: 'gyoumu o shuuryou suru',
        meaning: 'Mengakhiri jam operasional / tugas kerja',
        mnemonic: '業務 (gyoumu) adalah istilah formal untuk pekerjaan/tugas bisnis.',
        speakText: '通常より一時間早く業務を終了します',
        speakMode: 'example',
      },
      {
        symbol: '転勤',
        reading: 'tenkin',
        meaning: 'Mutasi / pindah tugas ke cabang lain',
        mnemonic: 'Berbeda dengan 転職 (tenshoku = pindah ke perusahaan lain).',
        speakText: '来月から大阪支社へ転勤することになりました',
        speakMode: 'example',
      },
      {
        symbol: '打ち合わせ',
        reading: 'uchiawase',
        meaning: 'Rapat koordinasi / briefing',
        mnemonic: 'Lebih spesifik untuk menyamakan detail teknis dibanding 会議 (rapat umum).',
        speakText: '今日の午後は大切な打ち合わせがあります',
        speakMode: 'example',
      },
      {
        symbol: '連絡',
        reading: 'renraku',
        meaning: 'Menghubungi / menyampaikan kabar',
        mnemonic: 'Digunakan dalam berbagai pengumuman resmi di kantor maupun kampus.',
        speakText: '変更になったので全員に連絡してください',
        speakMode: 'example',
      },
      {
        symbol: '延期',
        reading: 'enki',
        meaning: 'Penundaan jadwal',
        mnemonic: 'Bedakan dengan 中止 (chuushi = dibatalkan total).',
        speakText: '屋外イベントは来週へ延期されました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 仕事 (shigoto = pekerjaan secara umum) dengan 業務 (gyoumu = tugas resmi perusahaan/operasional kantor).',
  },
  'n3-u2-pola-utama': {
    headline: 'Kuasai Pola ～ことになる & ～ことになっている',
    subtitle:
      'Pola ～ことになる menyatakan keputusan dari luar diri kita (perusahaan/keadaan), sedangkan ～ことになっている menyatakan aturan atau jadwal tetap.',
    items: [
      {
        symbol: '任されることになりました',
        reading: 'makasareru koto ni narimashita',
        meaning: 'Diputuskan saya dipercaya memegang...',
        mnemonic: '任される (dipercayakan) + ことになりました menekankan bahwa itu keputusan manajemen.',
        speakText: '来週から新しいチームのリーダーを任されることになりました',
        speakMode: 'example',
      },
      {
        symbol: '申請することになっています',
        reading: 'shinsei suru koto ni natte imasu',
        meaning: 'Aturannya adalah mengajukan permohonan...',
        mnemonic: '～ことになっている sangat umum untuk SOP, peraturan kantor, dan jadwal resmi.',
        speakText: '一週間前までにシステムから申請することになっています',
        speakMode: 'example',
      },
      {
        symbol: '変更することになりました',
        reading: 'henkou suru koto ni narimashita',
        meaning: 'Diputuskan untuk diubah (jadwalnya)',
        mnemonic: 'Dipakai saat mengumumkan perubahan jadwal rapat atau kunjungan klien.',
        speakText: '明日の訪問は来週の水曜日に変更することになりました',
        speakMode: 'example',
      },
      {
        symbol: '記入することになっています',
        reading: 'kinyuu suru koto ni natte imasu',
        meaning: 'Sesuai aturan harus menuliskan/mengisi...',
        mnemonic: 'Menjelaskan prosedur keamanan kantor secara objektif dan sopan.',
        speakText: '入室の際は受付で名前を記入することになっています',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan ～ことにした (keputusan pribadi saya sendiri) dengan ～ことになった (keputusan organisasi, keadaan, atau kesepakatan bersama yang disampaikan secara rendah hati).',
  },
  'n3-u2-dengar-baca': {
    headline: 'Simak & Baca Prosedur & Perubahan Jadwal',
    subtitle:
      'Kenali kosakata cuti berbayar, jadwal kunjungan klien, dan prosedur keamanan gedung di tempat kerja Jepang.',
    items: [
      {
        symbol: '有給休暇',
        reading: 'yuukyuu kyuuka',
        meaning: 'Cuti tahunan berbayar',
        mnemonic: 'Sering disingkat 有給 (yuukyuu). Di Jepang biasanya diajukan jauh hari sebelumnya.',
        speakText: '有給休暇を取る場合は、一週間前までに申請することになっています',
        speakMode: 'example',
      },
      {
        symbol: '先方の都合により',
        reading: 'senpou no tsugou ni yori',
        meaning: 'Dikarenakan kondisi/jadwal pihak lawan (klien)',
        mnemonic: '先方 (senpou) adalah sebutan bisnis sopan untuk pihak mitra atau klien.',
        speakText: '先方の都合により、訪問は変更することになりました',
        speakMode: 'example',
      },
      {
        symbol: '入室の際',
        reading: 'nyuushitsu no sai',
        meaning: 'Pada saat memasuki ruangan',
        mnemonic: '際 (sai) adalah bentuk formal dari 時 (toki = saat/ketika).',
        speakText: 'セキュリティのため、入室の際は受付で名前を記入することになっています',
        speakMode: 'example',
      },
      {
        symbol: '急な話ですが',
        reading: 'kyuu na hanashi desu ga',
        meaning: 'Memang ini kabar mendadak, tetapi...',
        mnemonic: 'Pembuka sopan sebelum menyampaikan pengumuman mutasi atau perubahan mendadak.',
        speakText: '急な話ですが、リーダーを任されることになりました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Di bahasa Jepang, bahkan keputusan pribadi seperti pernikahan sering diumumkan memakai ～ことになりました (結婚することになりました) agar terdengar rendah hati dan halus.',
  },
  'n3-u2-bicara-rakit': {
    headline: 'Latih Pengumuman Kerja & Kabar Resmi',
    subtitle:
      'Susun dan ucapkan pengumuman pernikahan, jadwal rapat tetap, serta penunjukan penanggung jawab klien.',
    items: [
      {
        symbol: '結婚することになりました',
        reading: 'kekkon suru koto ni narimashita',
        meaning: 'Sudah diputuskan kami akan menikah',
        mnemonic: 'Nuansa sopan dan natural saat mengabari rekan kantor tentang rencana pernikahan.',
        speakText: '来月結婚することになりました',
        speakMode: 'example',
      },
      {
        symbol: '二時から始まることになっています',
        reading: 'niji kara hajimaru koto ni natte imasu',
        meaning: 'Sesuai jadwal dimulai pukul dua',
        mnemonic: 'Menyatakan agenda yang sudah ditetapkan dalam jadwal resmi.',
        speakText: '会議は二時から始まることになっています',
        speakMode: 'example',
      },
      {
        symbol: '担当することになりました',
        reading: 'tantou suru koto ni narimashita',
        meaning: 'Saya ditugaskan untuk menangani...',
        mnemonic: 'Perkenalan profesional saat mengambil alih penanganan klien baru.',
        speakText: '私がこちらのお客様を担当することになりました',
        speakMode: 'example',
      },
      {
        symbol: 'こちらのお客様',
        reading: 'kochira no okyakusama',
        meaning: 'Pelanggan/klien ini (sangat sopan)',
        mnemonic: 'こちら jauh lebih sopan daripada この saat merujuk kepada tamu atau klien.',
        speakText: 'こちらのお客様',
      },
    ],
    contrastiveTip:
      'Jangan tertukar ～ことになりました (baru saja diputuskan) dengan ～ことになっています (aturan atau jadwal yang sudah berlaku tetap).',
  },

  // =========================================================================
  // JLPT N3 — UNIT 3: Berkat Dukungan (～おかげで) (GP-JA-N3-003)
  // =========================================================================
  'n3-u3-kosakata': {
    headline: 'Kenali Kosakata Pencapaian, Bantuan & Kerja Tim',
    subtitle:
      'Hafalkan kosakata tenggat waktu, penyelesaian dokumen, dan bantuan tetangga sebelum mempelajari pola ～おかげで.',
    items: [
      {
        symbol: '同僚',
        reading: 'douryou',
        meaning: 'Rekan kerja (setara/sekantor)',
        mnemonic: 'Berbeda dengan 先輩 (senior) dan 上司 (atasan).',
        speakText: '同僚に手伝ってもらいました',
        speakMode: 'example',
      },
      {
        symbol: '期限',
        reading: 'kigen',
        meaning: 'Tenggat waktu / batas akhir (deadline)',
        mnemonic: 'Contoh: 期限より二日早く (dua hari lebih cepat dari tenggat waktu).',
        speakText: '期限より二日早く資料を完成させることができました',
        speakMode: 'example',
      },
      {
        symbol: '完成させる',
        reading: 'kansei saseru',
        meaning: 'Menyelesaikan hingga tuntas (proyek/dokumen)',
        mnemonic: 'Dipakai untuk hasil karya, laporan, atau proyek besar yang rampung.',
        speakText: '資料を完成させることができました',
        speakMode: 'example',
      },
      {
        symbol: 'ゴミの分別',
        reading: 'gomi no bunbetsu',
        meaning: 'Pemilahan sampah',
        mnemonic: 'Hal pertama yang biasanya diajarkan tetangga saat baru pindah ke apartemen di Jepang.',
        speakText: '隣の方にゴミの分別を親切に教えていただきました',
        speakMode: 'example',
      },
      {
        symbol: '合格',
        reading: 'goukaku',
        meaning: 'Lulus (ujian / seleksi)',
        mnemonic: 'Partikel tujuannya memakai に: 試験に合格する.',
        speakText: '無事に試験に合格しました',
        speakMode: 'example',
      },
      {
        symbol: '指導',
        reading: 'shidou',
        meaning: 'Bimbingan / arahan',
        mnemonic: 'Dipakai untuk bimbingan senior di kantor, guru, atau pelatih.',
        speakText: '先輩の丁寧な指導のおかげで慣れました',
        speakMode: 'example',
      },
      {
        symbol: '回復',
        reading: 'kaifuku',
        meaning: 'Pemulihan (kesehatan / kondisi)',
        mnemonic: 'Dipakai untuk kesehatan (体調が回復する) maupun cuaca/ekonomi.',
        speakText: 'しっかり休んだので体調がすっかり回復しました',
        speakMode: 'example',
      },
      {
        symbol: '協力',
        reading: 'kyouryoku',
        meaning: 'Kerja sama',
        mnemonic: 'Gabungan 協 (bersama) + 力 (tenaga).',
        speakText: 'チーム全員の協力があって成功しました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 終わる (selesai secara umum) dengan 完成する (rampung/selesai dibuat secara utuh, seperti laporan atau produk).',
  },
  'n3-u3-pola-utama': {
    headline: 'Kuasai Pola ～おかげで & ～おかげだ',
    subtitle:
      'Gunakan ～おかげで ("berkat...") untuk menyatakan sebab dari suatu hasil yang POSITIF disertai rasa syukur.',
    items: [
      {
        symbol: 'ご協力のおかげで',
        reading: 'go-kyouryoku no okage de',
        meaning: 'Berkat kerja sama Anda sekalian',
        mnemonic: 'Kata Benda + の + おかげで. Ungkapan wajib saat menutup acara atau proyek kantor.',
        speakText: '皆さんのご協力のおかげで、歓迎会を無事に終えることができました',
        speakMode: 'example',
      },
      {
        symbol: '家を出たおかげで',
        reading: 'ie o deta okage de',
        meaning: 'Berkat berangkat dari rumah (lebih awal)',
        mnemonic: 'Kata Kerja bentuk biasa (biasanya lampau ～た) langsung disambung おかげで.',
        speakText: '十五分早く家を出たおかげで、間に合いました',
        speakMode: 'example',
      },
      {
        symbol: '近いおかげで',
        reading: 'chikai okage de',
        meaning: 'Berkat dekat (dengan stasiun)',
        mnemonic: 'Kata Sifat-い langsung disambung おかげで (近いおかげで).',
        speakText: '駅から近いおかげで、通勤がとても楽です',
        speakMode: 'example',
      },
      {
        symbol: 'おかげさまで',
        reading: 'okagesama de',
        meaning: 'Berkat doa dan dukungan Anda / syukurlah',
        mnemonic: 'Ungkapan mandiri penuh rasa syukur saat mengabarkan berita baik seperti lulus ujian.',
        speakText: 'おかげさまで、試験に合格しました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Perhatikan sambungan: Kata Benda + のおかげで, Kata Sifat-な + なおかげで, Kata Sifat-い / Kata Kerja biasa + おかげで. Dan selalu untuk hasil POSITIF!',
  },
  'n3-u3-dengar-baca': {
    headline: 'Simak & Baca Apresiasi & Rasa Syukur',
    subtitle:
      'Tangkap contoh hasil positif dari berangkat lebih awal, memakai aplikasi kamus, hingga bantuan petugas stasiun.',
    items: [
      {
        symbol: '電車の遅延',
        reading: 'densha no chien',
        meaning: 'Keterlambatan kereta',
        mnemonic: '遅延 (chien) adalah istilah resmi yang muncul di papan informasi dan pengumuman stasiun.',
        speakText: '電車の遅延があっても間に合いました',
        speakMode: 'example',
      },
      {
        symbol: '無事に終える',
        reading: 'buji ni oeru',
        meaning: 'Menyelesaikan dengan selamat dan lancar',
        mnemonic: '無事に (buji ni = tanpa hambatan/selamat) sering muncul dalam laporan selesainya acara.',
        speakText: '歓迎会を無事に終えることができました',
        speakMode: 'example',
      },
      {
        symbol: '駅の係員',
        reading: 'eki no kakariin',
        meaning: 'Petugas stasiun',
        mnemonic: '係員 (kakariin) merujuk pada staf bertugas di stasiun, loket, atau gedung acara.',
        speakText: '駅の係員の方がすぐ調べてくださったおかげで、財布が見つかりました',
        speakMode: 'example',
      },
      {
        symbol: '調べてくださった',
        reading: 'shirabete kudasatta',
        meaning: 'Berkenan memeriksa/mencarikan (sangat sopan)',
        mnemonic: 'くださった adalah bentuk hormat (Sonkeigo) dari くれた untuk menghargai bantuan orang lain.',
        speakText: 'すぐ調べてくださったおかげで',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan pakai ～おかげで untuk hasil negatif (misalnya telat karena hujan), kecuali dalam sindiran tajam. Untuk penyebab masalah, gunakan ～せいで di Unit 4.',
  },
  'n3-u3-bicara-rakit': {
    headline: 'Latih Mengucapkan Terima Kasih dengan ～おかげで',
    subtitle:
      'Rangkai kalimat apresiasi atas kelulusan ujian, bantuan rekan kerja, dan kemudahan lokasi tempat tinggal.',
    items: [
      {
        symbol: '手伝ってくれたおかげで',
        reading: 'tetsudatte kureta okage de',
        meaning: 'Berkat bantuan (yang kamu/dia berikan)',
        mnemonic: 'Kombinasi emas: [Nama]さんが～てくれたおかげで untuk memuji kontribusi rekan.',
        speakText: '田中さんが手伝ってくれたおかげで、間に合いました',
        speakMode: 'example',
      },
      {
        symbol: '間に合いました',
        reading: 'maniaimashita',
        meaning: 'Sempat / tepat waktu',
        mnemonic: '間に合う (maniau) berarti berhasil mengejar jadwal, kereta, atau tenggat waktu.',
        speakText: '間に合いました',
      },
      {
        symbol: '通勤がとても楽です',
        reading: 'tsuukin ga totemo raku desu',
        meaning: 'Perjalanan ke kantor sangat nyaman/ringan',
        mnemonic: '楽 (raku = mudah/nyaman tanpa lelah) adalah kata sifat-な.',
        speakText: '駅から近いおかげで、通勤がとても楽です',
        speakMode: 'example',
      },
      {
        symbol: '試験に合格しました',
        reading: 'shiken ni goukaku shimashita',
        meaning: 'Saya lulus ujian',
        mnemonic: 'Perhatikan partikel untuk 合格する selalu に (試験に合格する), bukan を.',
        speakText: 'おかげさまで、試験に合格しました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jika ingin meletakkan "berkat..." di akhir kalimat sebagai predikat, ubah で menjadi だ/です (例: 合格できたのは先生のおかげです).',
  },

  // =========================================================================
  // JLPT N3 — UNIT 4: Akibat & Kendala (～せいで) (GP-JA-N3-004)
  // =========================================================================
  'n3-u4-kosakata': {
    headline: 'Kenali Kosakata Kendala Transportasi & Cuaca',
    subtitle:
      'Pelajari kosakata gangguan jaringan, kebisingan konstruksi, dan masalah teknis sebelum melatih pola ～せいで.',
    items: [
      {
        symbol: '障害が発生する',
        reading: 'shougai ga hassei suru',
        meaning: 'Terjadi gangguan (sistem/jaringan)',
        mnemonic: 'Istilah IT dan perkantoran saat jaringan internet atau server mengalami error.',
        speakText: '社内のネットワークに障害が発生しました',
        speakMode: 'example',
      },
      {
        symbol: '工事の騒音',
        reading: 'kouji no souon',
        meaning: 'Suara bising proyek konstruksi',
        mnemonic: '騒音 (souon) artinya polusi suara atau kebisingan yang mengganggu tidur/kerja.',
        speakText: '夜中に外で工事の騒音がひどかったです',
        speakMode: 'example',
      },
      {
        symbol: '通信が不安定',
        reading: 'tsuushin ga fuantei',
        meaning: 'Koneksi/komunikasi tidak stabil',
        mnemonic: '不安定 (tidak stabil) adalah kata sifat-な, kebalikan dari 安定 (stabil).',
        speakText: '通信が不安定だったせいで、添付ファイルが止まってしまいました',
        speakMode: 'example',
      },
      {
        symbol: 'システムの不具合',
        reading: 'shisutemu no fuguai',
        meaning: 'Malfungsi / bug pada sistem',
        mnemonic: '不具合 (fuguai) adalah kata sopan dan teknis untuk kerusakan atau error.',
        speakText: 'システムの不具合のせいで、画面が開けなくなってしまいました',
        speakMode: 'example',
      },
      {
        symbol: '遅延',
        reading: 'chien',
        meaning: 'Keterlambatan (kereta / jadwal)',
        mnemonic: 'Istilah resmi yang muncul di papan informasi stasiun Jepang.',
        speakText: '電車が三十分遅延しています',
        speakMode: 'example',
      },
      {
        symbol: '欠航',
        reading: 'kekkou',
        meaning: 'Pembatalan penerbangan / pelayaran',
        mnemonic: 'Khusus untuk pesawat atau kapal; untuk kereta disebut 運休 (unkyuu).',
        speakText: '大雪で飛行機が欠航になりました',
        speakMode: 'example',
      },
      {
        symbol: '寝不足',
        reading: 'nebusoku',
        meaning: 'Kurang tidur',
        mnemonic: 'Gabungan 寝 (tidur) + 不足 (kekurangan).',
        speakText: '昨日は二時間しか寝られずひどい寝不足です',
        speakMode: 'example',
      },
      {
        symbol: '渋滞',
        reading: 'juutai',
        meaning: 'Kemacetan lalu lintas',
        mnemonic: 'Kolokasi wajib: 道路が渋滞する atau 渋滞に巻き込まれる.',
        speakText: '高速道路の渋滞のせいで遅れました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 障害 (gangguan sistem/layanan berskala luas) dengan 不具合 (malfungsi/ketidakberesan teknis pada fitur atau perangkat).',
  },
  'n3-u4-pola-utama': {
    headline: 'Kuasai Pola ～せいで & ～せいか',
    subtitle:
      'Kebalikan dari ～おかげで, pola ～せいで ("gara-gara / akibat...") dipakai khusus untuk penyebab hasil NEGATIF, dan ～せいか berarti "mungkin karena...".',
    items: [
      {
        symbol: '遅れたせいで',
        reading: 'okureta sei de',
        meaning: 'Gara-gara terlambat',
        mnemonic: 'Kata Kerja bentuk biasa + せいで. Contoh: 電車が遅れたせいで、遅刻しました.',
        speakText: '電車が遅れたせいで、遅刻してしまいました',
        speakMode: 'example',
      },
      {
        symbol: '運動不足のせいで',
        reading: 'undou busoku no sei de',
        meaning: 'Akibat kurang olahraga',
        mnemonic: 'Kata Benda + の + せいで (sama persis dengan aturan sambungan おかげで).',
        speakText: '運動不足のせいで、体重が増えました',
        speakMode: 'example',
      },
      {
        symbol: '不安定だったせいで',
        reading: 'fuantei datta sei de',
        meaning: 'Akibat sebelumnya tidak stabil',
        mnemonic: 'Kata Sifat-な bentuk lampau (だった) langsung disambung せいで.',
        speakText: '通信が不安定だったせいで、途中で止まってしまいました',
        speakMode: 'example',
      },
      {
        symbol: '疲れていたせいか',
        reading: 'tsukarete ita sei ka',
        meaning: 'Mungkin karena kelelahan...',
        mnemonic: 'Tambahkan か (せいか) jika kamu tidak 100% yakin dan hanya menduga penyebabnya.',
        speakText: '疲れていたせいか、すぐ眠ってしまいました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Hati-hati nuansa sosial: hindari memakai あなたのせいで ("gara-gara kamu!") di tempat kerja karena terdengar menyalahkan secara keras. Gunakan untuk faktor eksternal atau refleksi diri.',
  },
  'n3-u4-dengar-baca': {
    headline: 'Simak & Baca Masalah Sehari-hari di Jepang',
    subtitle:
      'Perhatikan penyebab dan akibat negatif dalam cerita sakit tenggorokan, kenaikan harga, dan kendala wawancara daring.',
    items: [
      {
        symbol: 'つけたまま寝てしまった',
        reading: 'tsuketa mama nete shimatta',
        meaning: 'Ketiduran dalam kondisi (AC) tetap menyala',
        mnemonic: '～たまま berarti "dibiarkan dalam kondisi tersebut" (AC tidak dimatikan).',
        speakText: 'エアコンをつけたまま寝てしまったせいで、喉が痛いです',
        speakMode: 'example',
      },
      {
        symbol: '物価が上がった',
        reading: 'bukka ga agatta',
        meaning: 'Harga barang kebutuhan naik (inflasi)',
        mnemonic: '物価 (bukka = harga komoditas/biaya hidup) sering muncul di berita N3.',
        speakText: '最近物価が上がったせいで、毎月の食費が増えました',
        speakMode: 'example',
      },
      {
        symbol: '食費',
        reading: 'shokuhi',
        meaning: 'Biaya makan bulanan',
        mnemonic: 'Akhiran 費 (hi = biaya): 食費 (biaya makan), 交通費 (biaya transportasi).',
        speakText: '毎月の食費',
        speakMode: 'example',
      },
      {
        symbol: 'オンライン面接',
        reading: 'onrain mensetsu',
        meaning: 'Wawancara kerja daring (online)',
        mnemonic: '面接 (mensetsu = wawancara), sering menjadi konteks kendala teknis jaringan.',
        speakText: 'オンライン面接の画面が開けなくなってしまいました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bentuk ～せいで sangat sering dipasangkan dengan ～てしまいました di akhir kalimat untuk menegaskan rasa menyesal atau kecewa.',
  },
  'n3-u4-bicara-rakit': {
    headline: 'Latih Melaporkan Kendala dengan ～せいで',
    subtitle:
      'Susun kalimat laporan keterlambatan, kenaikan berat badan, dan dugaan penyebab rasa kantuk secara tepat.',
    items: [
      {
        symbol: '遅刻してしまいました',
        reading: 'chikoku shite shimaimashita',
        meaning: 'Saya jadi terlambat (menyesal)',
        mnemonic: 'Gabungkan alasan (電車が遅れたせいで) + akibat menyesal (遅刻してしまいました).',
        speakText: '電車が遅れたせいで、遅刻してしまいました',
        speakMode: 'example',
      },
      {
        symbol: '体重が増えました',
        reading: 'taijuu ga fuemashita',
        meaning: 'Berat badan bertambah',
        mnemonic: '増える (fueru = bertambah, intransitif) memakai partikel が.',
        speakText: '運動不足のせいで、体重が増えました',
        speakMode: 'example',
      },
      {
        symbol: 'すぐ眠ってしまいました',
        reading: 'sugu nemutte shimaimashita',
        meaning: 'Langsung tertidur pulas tanpa sadar',
        mnemonic: '眠る (nemuru = tertidur) -> bentuk-て 眠って.',
        speakText: '疲れていたせいか、すぐ眠ってしまいました',
        speakMode: 'example',
      },
      {
        symbol: '運動不足',
        reading: 'undou busoku',
        meaning: 'Kurang olahraga',
        mnemonic: 'Akhiran 不足 (busoku = kekurangan): 睡眠不足 (kurang tidur), 運動不足 (kurang olahraga).',
        speakText: '運動不足',
      },
    ],
    contrastiveTip:
      'Jangan tertukar ～せいで (penyebab sudah pasti) dengan ～せいか (dugaan penyebab yang belum pasti, artinya "entah karena / mungkin karena").',
  },

  // =========================================================================
  // JLPT N3 — UNIT 5: Sikap & Perbandingan (～に対して) (GP-JA-N3-005)
  // =========================================================================
  'n3-u5-kosakata': {
    headline: 'Kenali Kosakata Layanan Pelanggan & Sikap',
    subtitle:
      'Kuasai kosakata kualitas produk, masukan pelanggan, dan sikap profesional sebelum mempelajari pola ～に対して.',
    items: [
      {
        symbol: '心がける',
        reading: 'kokorogakeru',
        meaning: 'Selalu memperhatikan / menanamkan dalam pikiran',
        mnemonic: 'Sering dipakai dalam pedoman pelayanan: 笑顔でご案内するよう心がけてください.',
        speakText: 'わかりやすく笑顔でご案内するよう心がけてください',
        speakMode: 'example',
      },
      {
        symbol: '商品の品質',
        reading: 'shouhin no hinshitsu',
        meaning: 'Kualitas produk',
        mnemonic: '品質 (hinshitsu = mutu/kualitas), kata kunci dunia bisnis dan manufaktur Jepang.',
        speakText: '商品の品質には満足という声が多いです',
        speakMode: 'example',
      },
      {
        symbol: '改善策',
        reading: 'kaizensaku',
        meaning: 'Langkah / rencana perbaikan',
        mnemonic: '改善 (kaizen = perbaikan berkelanjutan) + 策 (saku = strategi/langkah).',
        speakText: '社内で改善策を話し合う予定です',
        speakMode: 'example',
      },
      {
        symbol: 'ご意見',
        reading: 'go-iken',
        meaning: 'Pendapat / masukan (sopan)',
        mnemonic: 'Tambahkan ご untuk menghormati masukan dari pelanggan atau atasan.',
        speakText: 'お客様からのご意見に対して話し合います',
        speakMode: 'example',
      },
      {
        symbol: '対応',
        reading: 'taiou',
        meaning: 'Penanganan / respons',
        mnemonic: 'Sering muncul bersama ～に対して dalam dunia layanan pelanggan.',
        speakText: 'お客様の質問に丁寧に対応します',
        speakMode: 'example',
      },
      {
        symbol: '態度',
        reading: 'taido',
        meaning: 'Sikap / perilaku',
        mnemonic: 'Kolokasi N3: 態度がいい/悪い atau 丁寧な態度.',
        speakText: '店員の態度がとても丁寧でした',
        speakMode: 'example',
      },
      {
        symbol: '比較',
        reading: 'hikaku',
        meaning: 'Perbandingan',
        mnemonic: 'Dipakai saat menimbang dua pilihan atau harga (価格を比較する).',
        speakText: '二つのプランを比較してから決めます',
        speakMode: 'example',
      },
      {
        symbol: '苦情',
        reading: 'kujou',
        meaning: 'Keluhan / komplain pelanggan',
        mnemonic: 'Bedakan dengan kata pinjaman クレーム; 苦情 adalah kosakata resmi N3.',
        speakText: 'お客様からの苦情にすぐ対応しました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Perhatikan: 意見 (iken) memakai awalan hormat ご (ご意見), bukan お.',
  },
  'n3-u5-pola-utama': {
    headline: 'Kuasai Pola ～に対して & ～に対する',
    subtitle:
      'Pola ～に対して punya 2 fungsi penting di JLPT N3: menyatakan sasaran sikap ("terhadap...") dan perbandingan kontras ("sedangkan / sebaliknya...").',
    items: [
      {
        symbol: 'ミスに対して',
        reading: 'misu ni taishite',
        meaning: 'Terhadap kesalahan',
        mnemonic: 'Fungsi 1 (Sikap): Kata Benda + に対して (sikap/tindakan yang diarahkan kepada objek).',
        speakText: '部長は新人のミスに対して原因を一緒に考えてくれます',
        speakMode: 'example',
      },
      {
        symbol: '企画に対するご支援',
        reading: 'kikaku ni taisuru go-shien',
        meaning: 'Dukungan terhadap proyek/rencana',
        mnemonic: 'Jika langsung menerangkan KATA BENDA di belakangnya, ubah に対して menjadi に対する.',
        speakText: '弊社の企画に対するご支援、ありがとうございます',
        speakMode: 'example',
      },
      {
        symbol: '便利なのに対して',
        reading: 'benri na no ni taishite',
        meaning: 'Sedangkan (di sisi lain) ... nyaman',
        mnemonic: 'Fungsi 2 (Kontras): [Kalimat A bentuk biasa + の] + に対して + [Kalimat B berlawanan].',
        speakText: '都心は交通が便利なのに対して、郊外は自然が豊かです',
        speakMode: 'example',
      },
      {
        symbol: '多いのに対して',
        reading: 'ooi no ni taishite',
        meaning: 'Sedangkan ... banyak (berbanding terbalik)',
        mnemonic: 'Membandingkan dua hal kontras seperti divisi sales yang sering di luar vs divisi IT di kantor.',
        speakText: '営業部は外出が多いのに対して、開発部は社内で作業をしています',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan keliru memilih に対して vs に対する: jika di belakangnya kata kerja (考える, 話す, 持つ), pakai に対して; jika di belakangnya kata benda (ご支援, 意見, 態度), pakai に対する.',
  },
  'n3-u5-dengar-baca': {
    headline: 'Simak & Baca Perbandingan & Tanggapan Bisnis',
    subtitle:
      'Kenali kontras gaya kerja antardivisi, perbedaan pusat kota vs pinggiran, dan cara atasan menanggapi kesalahan staf baru.',
    items: [
      {
        symbol: '都心と郊外',
        reading: 'toshin to kougai',
        meaning: 'Pusat kota dan daerah pinggiran',
        mnemonic: 'Pasangan kata kontras favorit soal perbandingan JLPT N3.',
        speakText: '都心は交通が便利で、郊外は家賃が安いです',
        speakMode: 'example',
      },
      {
        symbol: '厳しく叱る',
        reading: 'kibishiku shikaru',
        meaning: 'Memarahi dengan keras',
        mnemonic: '叱る (shikaru = menegur/memarahi demi kebaikan, biasanya oleh atasan/orang tua).',
        speakText: '厳しく叱るのではなく、原因を一緒に考えてくれます',
        speakMode: 'example',
      },
      {
        symbol: '営業部と開発部',
        reading: 'eigyoubu to kaihatsubu',
        meaning: 'Divisi penjualan (sales) dan divisi pengembangan',
        mnemonic: 'Kosakata struktur organisasi perusahaan yang wajib dikenal untuk kerja di Jepang.',
        speakText: '営業部は外出が多いのに対して、開発部は社内でパソコン作業をしています',
        speakMode: 'example',
      },
      {
        symbol: '自然が豊か',
        reading: 'shizen ga yutaka',
        meaning: 'Kaya akan alam / alamnya asri',
        mnemonic: '豊か (yutaka = kaya/melimpah) adalah kata sifat-な.',
        speakText: '郊外は家賃が安くて自然が豊かです',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Pada fungsi perbandingan, jangan lupa menyelipkan の sebelum に対して jika di depannya klausa (例: 外出が多いのに対して, 都会がにぎやかなのに対して).',
  },
  'n3-u5-bicara-rakit': {
    headline: 'Latih Mengungkapkan Sikap Profesional',
    subtitle:
      'Ucapkan apresiasi bisnis dengan に対する, perbandingan kota vs desa, serta komitmen tanggung jawab terhadap pekerjaan.',
    items: [
      {
        symbol: '弊社',
        reading: 'heisha',
        meaning: 'Perusahaan kami (bahasa bisnis rendah hati)',
        mnemonic: 'Dipakai saat berbicara kepada klien atau mitra luar untuk menyebut perusahaan sendiri.',
        speakText: '弊社の企画に対するご支援、ありがとうございます',
        speakMode: 'example',
      },
      {
        symbol: '仕事に対して責任を持つ',
        reading: 'shigoto ni taishite sekinin o motsu',
        meaning: 'Memiliki tanggung jawab terhadap pekerjaan',
        mnemonic: 'Kalimat kuat untuk wawancara kerja dan evaluasi kinerja di Jepang.',
        speakText: '自分の仕事に対して責任を持っています',
        speakMode: 'example',
      },
      {
        symbol: 'にぎやかなのに対して',
        reading: 'nigiyaka na no ni taishite',
        meaning: 'Sedangkan (kota) ramai, sebaliknya...',
        mnemonic: 'Kata sifat-な sebelum のに対して wajib memakai な (にぎやかなのに対して).',
        speakText: '都会がにぎやかなのに対して、その村は静かです',
        speakMode: 'example',
      },
      {
        symbol: 'ご支援',
        reading: 'go-shien',
        meaning: 'Dukungan / bantuan (formal)',
        mnemonic: 'Lebih formal daripada 応援 (dukungan semangat), dipakai untuk dukungan bisnis atau proyek.',
        speakText: 'ご支援、ありがとうございます',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan に対して (sikap/tindakan terarah ke suatu objek, atau kontras dua hal) dengan について ("mengenai/tentang" topik pembicaraan).',
  },

  // =========================================================================
  // JLPT N3 — UNIT 6: Mumpung & Selagi (～うちに) (GP-JA-N3-006)
  // =========================================================================
  'n3-u6-kosakata': {
    headline: 'Kenali Kosakata Waktu, Kesempatan & Perubahan',
    subtitle:
      'Pelajari kosakata memanfaatkan waktu luang, kunjungan daerah, dan menguasai etika bisnis sebelum mempelajari pola ～うちに.',
    items: [
      {
        symbol: '済ませる',
        reading: 'sumaseru',
        meaning: 'Menyelesaikan / membereskan (urusan)',
        mnemonic: 'Contoh: 買い物を済ませる (membereskan belanjaan sebelum toko ramai).',
        speakText: '空いている昼間のうちに買い物を済ませたほうがいいですよ',
        speakMode: 'example',
      },
      {
        symbol: '訪れる',
        reading: 'otozureru',
        meaning: 'Mengunjungi (tempat/daerah)',
        mnemonic: 'Lebih halus dan bernuansa sastra/resmi daripada 行く.',
        speakText: 'できるだけ多くの地方を訪れておきたいと思っています',
        speakMode: 'example',
      },
      {
        symbol: '身につける',
        reading: 'mi ni tsukeru',
        meaning: 'Menguasai / menyerap (keahlian, etika)',
        mnemonic: 'Idiom wajib N3: secara harfiah "menempelkan ke tubuh", artinya keahlian benar-benar dikuasai.',
        speakText: '敬語やビジネスマナーをしっかり身につけておきたいですね',
        speakMode: 'example',
      },
      {
        symbol: '時間が経つ',
        reading: 'jikan ga tatsu',
        meaning: 'Waktu berlalu',
        mnemonic: '経つ (tatsu = berlalu) selalu dipakai untuk jalannya waktu.',
        speakText: '時間が経つと落ちにくくなります',
        speakMode: 'example',
      },
      {
        symbol: '締め切り',
        reading: 'shimekiri',
        meaning: 'Batas akhir / tenggat waktu',
        mnemonic: 'Dari 締め切る (menutup pendaftaran/pengumpulan).',
        speakText: 'レポートの締め切りが近づいています',
        speakMode: 'example',
      },
      {
        symbol: '機会',
        reading: 'kikai',
        meaning: 'Kesempatan / peluang',
        mnemonic: 'Memakai kanji 機会 (peluang), jangan tertukar dengan 機械 (mesin).',
        speakText: '留学する機会があればぜひ行きたいです',
        speakMode: 'example',
      },
      {
        symbol: '暗くなる',
        reading: 'kuraku naru',
        meaning: 'Menjadi gelap',
        mnemonic: 'Bentuk perubahan kata sifat-I: 暗い -> 暗く + なる.',
        speakText: '外が暗くならないうちに帰りましょう',
        speakMode: 'example',
      },
      {
        symbol: '記憶',
        reading: 'kioku',
        meaning: 'Ingatan / memori',
        mnemonic: 'Sering dipakai dengan kata sifat 新しい: 記憶が新しいうちに.',
        speakText: '記憶が新しいうちにメモを取ります',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 間に (aida ni = rentang waktu biasa) dengan うちに (uchi ni = mumpung kondisi masih bagus sebelum berubah menjadi terlambat).',
  },
  'n3-u6-pola-utama': {
    headline: 'Kuasai Pola ～うちに (Mumpung & Tanpa Disadari)',
    subtitle:
      'Pola ～うちに memiliki dua makna utama: "mumpung/selagi belum berubah" dan "tanpa disadari saat sedang melakukan sesuatu".',
    items: [
      {
        symbol: '温かいうちに',
        reading: 'atatakai uchi ni',
        meaning: 'Mumpung masih hangat',
        mnemonic: 'Kata Sifat-い langsung disambung うちに (sebelum makanan menjadi dingin).',
        speakText: '温かいうちに食べましょう',
        speakMode: 'example',
      },
      {
        symbol: '降らないうちに',
        reading: 'furanai uchi ni',
        meaning: 'Mumpung belum turun (salju/hujan)',
        mnemonic: 'Bentuk-ない + うちに sangat sering dipakai untuk arti "sebelum ... terjadi".',
        speakText: '雪が降らないうちに帰ったほうがいいです',
        speakMode: 'example',
      },
      {
        symbol: '見ているうちに',
        reading: 'mite iru uchi ni',
        meaning: 'Sambil terus menonton, lama-lama...',
        mnemonic: 'Fungsi 2: ～ている + うちに diikuti perubahan alami tanpa disengaja (わかるようになった).',
        speakText: '日本のドラマを毎日見ているうちに、自然な会話表現がわかるようになりました',
        speakMode: 'example',
      },
      {
        symbol: '昼間のうちに',
        reading: 'hiruma no uchi ni',
        meaning: 'Selagi masih siang hari',
        mnemonic: 'Kata Benda + の + うちに. Contoh lain: 今のうちに (mumpung sekarang).',
        speakText: '空いている昼間のうちに買い物を済ませましょう',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Perhatikan sambungannya: Kata Benda + のうちに, Kata Sifat-な + なうちに, Kata Sifat-い / Kata Kerja (kamus, ている, ない) + うちに.',
  },
  'n3-u6-dengar-baca': {
    headline: 'Simak & Baca Cara Memanfaatkan Momen',
    subtitle:
      'Tangkap contoh praktis mencuci noda sebelum dingin, ketiduran di kereta, dan target belajar selama tinggal di Jepang.',
    items: [
      {
        symbol: '冷めないうちに',
        reading: 'samenai uchi ni',
        meaning: 'Selagi belum dingin',
        mnemonic: '冷める (sameru = menjadi dingin untuk makanan/minuman) + ないうちに.',
        speakText: '油汚れは冷めないうちに洗ってしまいます',
        speakMode: 'example',
      },
      {
        symbol: '乗り過ごしてしまいました',
        reading: 'norisugoshite shimaimashita',
        meaning: 'Kebablasan melewati stasiun tujuan',
        mnemonic: '乗り過ごす (norisugosu) adalah kejadian klasik saat ketiduran di kereta Jepang.',
        speakText: '本を読んでいるうちに眠くなって、降りる駅を乗り過ごしてしまいました',
        speakMode: 'example',
      },
      {
        symbol: '油汚れ',
        reading: 'abura yogore',
        meaning: 'Noda minyak',
        mnemonic: '油 (minyak) + 汚れ (kotoran/noda). Lebih mudah dibersihkan sebelum dingin.',
        speakText: '油汚れは時間が経つと落ちにくくなります',
        speakMode: 'example',
      },
      {
        symbol: '日本にいるうちに',
        reading: 'nihon ni iru uchi ni',
        meaning: 'Mumpung masih berada di Jepang',
        mnemonic: 'Ungkapan yang memotivasi untuk memaksimalkan pengalaman selama masa tinggal di Jepang.',
        speakText: '日本にいるうちに、敬語をしっかり身につけておきたいですね',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Pada makna "tanpa disadari" (～ているうちに), klausa belakangnya harus berupa perubahan non-kehendak (眠くなった, わかった, 暗くなった), bukan aksi sengaja.',
  },
  'n3-u6-bicara-rakit': {
    headline: 'Latih Menyusun Kalimat Kesempatan & Perubahan',
    subtitle:
      'Ucapkan ajakan makan selagi hangat, saran pulang sebelum salju turun, dan pengalaman rasa gugup yang mencair saat mengobrol.',
    items: [
      {
        symbol: '緊張がほぐれました',
        reading: 'kinchou ga hoguremashita',
        meaning: 'Rasa tegang/gugupnya mencair',
        mnemonic: 'ほぐれる (hogureru = mengendur/mencair) adalah kolokasi alami untuk 緊張 (ketegangan).',
        speakText: '話しているうちに緊張がほぐれました',
        speakMode: 'example',
      },
      {
        symbol: '話しているうちに',
        reading: 'hanashite iru uchi ni',
        meaning: 'Sambil mengobrol, tanpa terasa...',
        mnemonic: 'Menjelaskan perubahan suasana hati yang terjadi secara alami selama percakapan.',
        speakText: '話しているうちに',
      },
      {
        symbol: '食べましょう',
        reading: 'tabemashou',
        meaning: 'Ayo kita makan',
        mnemonic: 'Sangat natural dipasangkan dengan 温かいうちに (mumpung masih hangat).',
        speakText: '温かいうちに食べましょう',
        speakMode: 'example',
      },
      {
        symbol: '帰ったほうがいいです',
        reading: 'kaetta hou ga ii desu',
        meaning: 'Sebaiknya pulang',
        mnemonic: 'Dipasangkan dengan 雪が降らないうちに untuk mengingatkan sebelum cuaca memburuk.',
        speakText: '雪が降らないうちに帰ったほうがいいです',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Ingat: ～ないうちに (sebelum ...) selalu memakai bentuk negatif ない, tetapi artinya dalam bahasa Indonesia justru positif "sebelum terjadi" (降らないうちに = sebelum turun salju).',
  },

  // =========================================================================
  // JLPT N3 — UNIT 7: Dugaan Logis (～はずだ) (GP-JA-N3-007)
  // =========================================================================
  'n3-u7-kosakata': {
    headline: 'Kenali Kosakata Verifikasi, Jadwal & Pengiriman',
    subtitle:
      'Pelajari kosakata pengiriman ekspres, stok barang, dan hari libur toko sebelum mempelajari pola dugaan logis ～はずだ.',
    items: [
      {
        symbol: '速達',
        reading: 'sokutatsu',
        meaning: 'Pengiriman kilat / ekspres (pos)',
        mnemonic: 'Layanan pos Jepang agar dokumen sampai lebih cepat ke pihak penerima (先方).',
        speakText: '昨日の夕方に速達で送りました',
        speakMode: 'example',
      },
      {
        symbol: '問い合わせる',
        reading: 'toiawaseru',
        meaning: 'Menghubungi untuk menanyakan / konfirmasi',
        mnemonic: 'Dipakai saat menelepon toko atau kantor untuk mengecek ketersediaan stok atau status.',
        speakText: 'さっき電話で問い合わせたばかりです',
        speakMode: 'example',
      },
      {
        symbol: '在庫',
        reading: 'zaiko',
        meaning: 'Stok / persediaan barang',
        mnemonic: '在庫がある (stok tersedia) vs 在庫切れ (stok habis).',
        speakText: 'まだ在庫があるはずです',
        speakMode: 'example',
      },
      {
        symbol: '定休日',
        reading: 'teikyuubi',
        meaning: 'Hari libur rutin (toko/restoran)',
        mnemonic: 'Setiap toko di Jepang biasanya mencantumkan 定休日 tetap, misalnya setiap Selasa.',
        speakText: '火曜日が定休日です',
        speakMode: 'example',
      },
      {
        symbol: '到着する',
        reading: 'touchaku suru',
        meaning: 'Tiba / sampai di tujuan',
        mnemonic: 'Lawan kata dari 出発する (shuppatsu suru = berangkat).',
        speakText: '荷物は本日午後に到着する予定です',
        speakMode: 'example',
      },
      {
        symbol: '確認',
        reading: 'kakunin',
        meaning: 'Pengecekan / konfirmasi ulang',
        mnemonic: 'Kata paling sering dipakai di kantor dan korespondensi bisnis.',
        speakText: '添付ファイルに間違いがないか確認します',
        speakMode: 'example',
      },
      {
        symbol: '時刻表',
        reading: 'jikokuhyou',
        meaning: 'Jadwal keberangkatan (kereta / bus)',
        mnemonic: '時刻 (waktu tepat) + 表 (tabel/daftar jadwal).',
        speakText: '電車の時刻表によると五分後に来ます',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 届く (todoku = barang sampai/diterima, intransitif) dengan 届ける (todokeru = mengantarkan barang, transitif).',
  },
  'n3-u7-pola-utama': {
    headline: 'Kuasai Pola ～はずだ & ～はずがない',
    subtitle:
      'Gunakan ～はずだ ("seharusnya / pasti berdasarkan bukti logis") dan ～はずがない ("tidak mungkin...") saat menyimpulkan dari fakta yang jelas.',
    items: [
      {
        symbol: '在庫があるはずです',
        reading: 'zaiko ga aru hazu desu',
        meaning: 'Seharusnya stoknya masih ada',
        mnemonic: 'Kata Kerja bentuk biasa + はずです. Keyakinan tinggi karena baru saja dicek lewat telepon.',
        speakText: 'さっき電話で問い合わせたばかりなので、まだ在庫があるはずです',
        speakMode: 'example',
      },
      {
        symbol: '満席になるはずです',
        reading: 'manseki ni naru hazu desu',
        meaning: 'Seharusnya / pasti akan penuh (kursi)',
        mnemonic: '満席 (manseki = kursi penuh). Dugaan logis karena pendaftar melebihi 200 orang.',
        speakText: '事前申し込みが二百人を超えていたので、会場は満席になるはずです',
        speakMode: 'example',
      },
      {
        symbol: '閉まっているはずがありません',
        reading: 'shimatte iru hazu ga arimasen',
        meaning: 'Tidak mungkin sedang tutup',
        mnemonic: '～はずがない / ～はずがありません menyangkal keras berdasarkan bukti (hari ini bukan hari libur).',
        speakText: '今日の水曜日に閉まっているはずがありませんよ',
        speakMode: 'example',
      },
      {
        symbol: '入れたはずなのに',
        reading: 'ireta hazu na noni',
        meaning: 'Padahal seharusnya sudah saya masukkan...',
        mnemonic: '～はずなのに dipakai saat kenyataan bertolak belakang dengan ingatan atau perhitungan kita.',
        speakText: '確かにかばんのポケットに入れたはずなのに、見つかりません',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan ～はずだ (dugaan logis berdasarkan bukti/jadwal) dengan ～べきだ (kewajiban moral/saran keras). Jangan pakai ～はずだ untuk menebak tanpa dasar!',
  },
  'n3-u7-dengar-baca': {
    headline: 'Simak & Baca Dugaan vs Kenyataan Berbeda',
    subtitle:
      'Latih membedakan kesimpulan logis (～はずだ), sangkalan tegas (～はずがない), dan kekecewaan tak terduga (～はずなのに).',
    items: [
      {
        symbol: '確かに',
        reading: 'tashika ni',
        meaning: 'Memang benar / seingat saya pasti...',
        mnemonic: 'Sering mengawali kalimat ～はずなのに saat merasa yakin sudah menyimpan sesuatu.',
        speakText: '確かにかばんのポケットに入れたはずです',
        speakMode: 'example',
      },
      {
        symbol: '事前申し込み',
        reading: 'jizen moushikomi',
        meaning: 'Pendaftaran di muka / pra-registrasi',
        mnemonic: '事前 (sebelumnya) + 申し込み (pendaftaran). Istilah umum untuk seminar dan acara di Jepang.',
        speakText: '事前申し込みが二百人を超えていました',
        speakMode: 'example',
      },
      {
        symbol: '予約カレンダーを確認したところ',
        reading: 'yoyaku karendaa o kakunin shita tokoro',
        meaning: 'Ketika saya cek kalender reservasi, ternyata...',
        mnemonic: '～たところ menjelaskan hasil temuan setelah melakukan pengecekan.',
        speakText: '予約カレンダーを確認したところ、誰も使っていませんでした',
        speakMode: 'example',
      },
      {
        symbol: 'どこを探しても見つかりません',
        reading: 'doko o sagashite mo mitsukarimasen',
        meaning: 'Dicari ke mana pun tidak ketemu',
        mnemonic: 'Kata tanya + ても + negatif berarti "meskipun ... pun tidak".',
        speakText: 'どこを探しても見つかりません',
      },
    ],
    contrastiveTip:
      'Perhatikan sambungan ～はずだ untuk Kata Benda dan Kata Sifat-な: wajib pakai の / な (例: 明日が休みの はずだ, 便利なはずだ).',
  },
  'n3-u7-bicara-rakit': {
    headline: 'Latih Menyampaikan Pernyataan Logis & Verifikasi',
    subtitle:
      'Ucapkan perkiraan tiba kereta, keyakinan akurasi data, dan keheranan saat file yang sudah disimpan hilang.',
    items: [
      {
        symbol: '五分後に着くはずです',
        reading: 'gofungo ni tsuku hazu desu',
        meaning: 'Seharusnya tiba lima menit lagi',
        mnemonic: 'Dugaan logis berdasarkan jadwal kereta (時刻表) yang sangat tepat waktu di Jepang.',
        speakText: '次の電車は五分後に着くはずです',
        speakMode: 'example',
      },
      {
        symbol: '間違いがあるはずがありません',
        reading: 'machigai ga aru hazu ga arimasen',
        meaning: 'Tidak mungkin ada kesalahan',
        mnemonic: 'Keyakinan penuh karena data sudah diverifikasi berkali-kali.',
        speakText: 'このデータに間違いがあるはずがありません',
        speakMode: 'example',
      },
      {
        symbol: '保存したはずなのに',
        reading: 'hozon shita hazu na noni',
        meaning: 'Padahal seharusnya sudah saya simpan...',
        mnemonic: '保存する (hozon suru = menyimpan file di komputer).',
        speakText: '保存したはずなのに、ファイルが消えています',
        speakMode: 'example',
      },
      {
        symbol: 'ファイルが消えています',
        reading: 'fairu ga kiete imasu',
        meaning: 'Filenya hilang / terhapus',
        mnemonic: '消える (kieru = menghilang/padam, intransitif) + ている untuk kondisi hasil sekarang.',
        speakText: 'ファイルが消えています',
      },
    ],
    contrastiveTip:
      'Jangan pakai ～はずがありません untuk kejadian yang sekadar tidak kamu inginkan; pola ini hanya untuk hal yang secara logika MUSTAHIL terjadi.',
  },

  // =========================================================================
  // JLPT N3 — UNIT 8: Bentuk Pasif (～られる) (GP-JA-N3-008)
  // =========================================================================
  'n3-u8-kosakata': {
    headline: 'Kenali Kosakata Berita, Evaluasi & Pengalaman',
    subtitle:
      'Pelajari kosakata bangunan bersejarah, pengumuman rapat, dan kejadian tak menyenangkan sebelum masuk ke kalimat pasif.',
    items: [
      {
        symbol: '建てられる',
        reading: 'taterareru',
        meaning: 'Dibangun (gedung/kastil)',
        mnemonic: 'Bentuk pasif dari 建てる (membangun), sangat sering muncul di berita dan teks wisata.',
        speakText: 'このお城はおよそ四百年前に建てられました',
        speakMode: 'example',
      },
      {
        symbol: '親しまれている',
        reading: 'shitashimarete iru',
        meaning: 'Dicintai / akrab di hati (masyarakat)',
        mnemonic: '親しむ (akrab) dalam bentuk pasif ～られている menyatakan kondisi yang dicintai banyak orang.',
        speakText: '今でも多くの観光客に親しまれています',
        speakMode: 'example',
      },
      {
        symbol: 'びしょ濡れ',
        reading: 'bishonure',
        meaning: 'Basah kuyup',
        mnemonic: 'Sering muncul bersama pasif penderitaan 雨に降られる (kehujanan).',
        speakText: '急に雨に降られて、新しい靴がびしょ濡れになってしまいました',
        speakMode: 'example',
      },
      {
        symbol: '承認される',
        reading: 'shounin sareru',
        meaning: 'Disetujui (secara resmi)',
        mnemonic: '承認する (menyetujui proposal/anggaran) -> pasif 承認される.',
        speakText: '企画案が役員会議で承認されました',
        speakMode: 'example',
      },
      {
        symbol: '評価',
        reading: 'hyouka',
        meaning: 'Penilaian / evaluasi / apresiasi',
        mnemonic: 'Pasifnya: 上司に高く評価される (dinilai tinggi oleh atasan).',
        speakText: '丁寧な仕事ぶりが上司に高く評価されました',
        speakMode: 'example',
      },
      {
        symbol: '開催',
        reading: 'kaisai',
        meaning: 'Penyelenggaraan (acara / rapat / lomba)',
        mnemonic: 'Bentuk pasif formal berita: 東京で開催される.',
        speakText: '来月、国際会議が東京で開催されます',
        speakMode: 'example',
      },
      {
        symbol: '製造',
        reading: 'seizou',
        meaning: 'Pembuatan / produksi (pabrik)',
        mnemonic: 'Khusus produk industri/makanan pabrik (日本の工場で製造されている).',
        speakText: 'この自動車は日本の工場で製造されています',
        speakMode: 'example',
      },
      {
        symbol: '設計・踏まれる',
        reading: 'sekkei / fumareru',
        meaning: 'Perancangan (arsitektur) / terinjak',
        mnemonic: '設計 (merancang bangunan) memakai によって; 踏まれる adalah pasif 踏む (menginjak).',
        speakText: '満員電車の中で足を踏まれてしまいました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Untuk kata kerja する (Grup 3), bentuk pasifnya selalu される (contoh: 発表する -> 発表される, 承認する -> 承認される).',
  },
  'n3-u8-pola-utama': {
    headline: 'Kuasai Pola Pasif Langsung & Pasif Penderitaan',
    subtitle:
      'Bahasa Jepang mengenal pasif langsung (seperti berita/evaluasi) dan pasif penderitaan/meiwaku ketika kamu dirugikan oleh aksi pihak lain atau cuaca.',
    items: [
      {
        symbol: '盗まれてしまいました',
        reading: 'nusumarete shimaimashita',
        meaning: 'Dicuri (saya mengalami kerugian dicuri)',
        mnemonic: 'Grup 1: ubah vokal u ke a + れる (盗む nusumu -> 盗まれる nusumareru).',
        speakText: '自転車が誰かに盗まれてしまいました',
        speakMode: 'example',
      },
      {
        symbol: '雨に降られました',
        reading: 'ame ni furaremashita',
        meaning: 'Saya kehujanan (merasa terganggu)',
        mnemonic: 'Pasif penderitaan bisa memakai kata kerja intransitif (降る -> 降られる) dengan pelaku berpartikel に.',
        speakText: '帰る途中で雨に降られました',
        speakMode: 'example',
      },
      {
        symbol: '椅子を蹴られて',
        reading: 'isu o kerarete',
        meaning: 'Kursi saya ditendang (sehingga terganggu)',
        mnemonic: 'Pasif pemilik: [Pelaku]に + [Milik saya]を + Pasif. Contoh: 後ろの人に椅子を蹴られた.',
        speakText: '後ろの人に何度も椅子を蹴られて集中できませんでした',
        speakMode: 'example',
      },
      {
        symbol: '正式に発表されました',
        reading: 'seishiki ni happyou saremashita',
        meaning: 'Diumumkan secara resmi',
        mnemonic: 'Pasif berita/resmi: objek aturan menjadi subjek は/が dan tidak perlu menyebut siapa pelakunya.',
        speakText: '新しい勤務ルールは正式に発表されました',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan tertukar bentuk pasif dan potensial pada kata kerja Grup 2 (keduanya memakai ～られる)! Bedakan lewat partikel pelaku に (pasif: 先生に褒められた) vs objek が (potensial).',
  },
  'n3-u8-dengar-baca': {
    headline: 'Simak & Baca Berita & Kalimat Pasif',
    subtitle:
      'Tangkap inti informasi dalam pengumuman kebijakan perusahaan, persetujuan rapat direksi, dan keluhan di bioskop.',
    items: [
      {
        symbol: '全社ミーティング',
        reading: 'zensha miitingu',
        meaning: 'Rapat seluruh perusahaan',
        mnemonic: '全社 (seluruh perusahaan) + ミーティング (meeting).',
        speakText: '昨日の全社ミーティングで正式に発表されました',
        speakMode: 'example',
      },
      {
        symbol: '企画案',
        reading: 'kikakuan',
        meaning: 'Draf proposal / rancangan proyek',
        mnemonic: '企画 (perencanaan/proyek) + 案 (draf/usulan).',
        speakText: '先月提出した企画案が役員会議で承認されました',
        speakMode: 'example',
      },
      {
        symbol: '実行に移される',
        reading: 'jikkou ni utsusareru',
        meaning: 'Mulai dilaksanakan / dieksekusi',
        mnemonic: 'Idiom bisnis N3: 実行に移す (melaksanakan rencana) dalam bentuk pasif.',
        speakText: '来月から実行に移されます',
        speakMode: 'example',
      },
      {
        symbol: '集中できませんでした',
        reading: 'shuuchuu dekimasen deshita',
        meaning: 'Tidak bisa berkonsentrasi',
        mnemonic: '集中する (berkonsentrasi) sering menjadi akibat dari pasif penderitaan.',
        speakText: '何度も椅子を蹴られて集中できませんでした',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Pada pasif yang menjelaskan karya cipta atau penemuan besar (buku, gedung, teori), penanda pelakunya memakai によって, bukan sekadar に.',
  },
  'n3-u8-bicara-rakit': {
    headline: 'Latih Cerita Pengalaman Kalimat Pasif',
    subtitle:
      'Ucapkan dan rangkai kalimat saat diminta tolong senior, kehujanan di jalan pulang, dan jadwal rapat tahunan.',
    items: [
      {
        symbol: '仕事を頼まれました',
        reading: 'shigoto o tanomaremashita',
        meaning: 'Saya diminta mengerjakan tugas (oleh senior)',
        mnemonic: '頼む (meminta tolong) -> 頼まれる (dimintai tolong). Pemberi tugas ditandai に.',
        speakText: '先輩に仕事を頼まれました',
        speakMode: 'example',
      },
      {
        symbol: '帰る途中で',
        reading: 'kaeru tochuu de',
        meaning: 'Di tengah perjalanan pulang',
        mnemonic: '途中 (tochuu = di tengah jalan/proses) sangat sering muncul dengan kejadian tak terduga.',
        speakText: '帰る途中で雨に降られました',
        speakMode: 'example',
      },
      {
        symbol: '毎年三月に開催されます',
        reading: 'maitoshi sangatsu ni kaisai saremasu',
        meaning: 'Diselenggarakan setiap bulan Maret',
        mnemonic: '開催する (menyelenggarakan acara/rapat besar) -> pasif 開催される.',
        speakText: '年次会議は毎年三月に開催されます',
        speakMode: 'example',
      },
      {
        symbol: '年次会議',
        reading: 'nenji kaigi',
        meaning: 'Rapat tahunan',
        mnemonic: '年次 (nenji = tahunan) + 会議 (rapat).',
        speakText: '年次会議',
      },
    ],
    contrastiveTip:
      'Saat ingin menceritakan pengalaman dirugikan atau mendapat permintaan secara netral dari sudut pandang dirimu sebagai subjek ("Saya..."), bentuk pasif jauh lebih natural dalam bahasa Jepang daripada kalimat aktif.',
  },

  // =========================================================================
  // JLPT N3 — UNIT 9: Baru Saja (～たばかり) (GP-JA-N3-009)
  // =========================================================================
  'n3-u9-kosakata': {
    headline: 'Kenali Kosakata Pindah, Masuk Kerja & Adaptasi',
    subtitle:
      'Pelajari kosakata pindahan apartemen, penempatan divisi baru, dan istilah kerja sebelum melatih pola ～たばかり.',
    items: [
      {
        symbol: '段ボール',
        reading: 'danbooru',
        meaning: 'Kardus (pindahan)',
        mnemonic: 'Benda identik saat baru pindah rumah (引っ越し) di Jepang.',
        speakText: '部屋にはまだ開けていない段ボールがたくさん残っています',
        speakMode: 'example',
      },
      {
        symbol: '配属される',
        reading: 'haizoku sareru',
        meaning: 'Ditempatkan (di suatu divisi/cabang)',
        mnemonic: 'Tahap setelah masa orientasi karyawan baru di perusahaan Jepang.',
        speakText: '配属されて間もないので、手続きを覚えるのに苦労しています',
        speakMode: 'example',
      },
      {
        symbol: '専門用語',
        reading: 'senmon yougo',
        meaning: 'Istilah teknis / kosakata khusus bidang',
        mnemonic: '専門 (spesialisasi) + 用語 (istilah). Tantangan utama pekerja baru di Jepang.',
        speakText: '社内の専門用語',
        speakMode: 'example',
      },
      {
        symbol: '苦労する',
        reading: 'kurou suru',
        meaning: 'Mengalami kesulitan / bersusah payah',
        mnemonic: 'Dipakai untuk proses adaptasi di lingkungan atau pekerjaan baru.',
        speakText: '手続きの流れを覚えるのに苦労しています',
        speakMode: 'example',
      },
      {
        symbol: '入社',
        reading: 'nyuusha',
        meaning: 'Masuk bekerja di perusahaan',
        mnemonic: 'Masuk perusahaan (入社), berpasangan dengan 退職 (taishoku = resign).',
        speakText: '今年の四月にこの会社へ入社しました',
        speakMode: 'example',
      },
      {
        symbol: '引っ越し',
        reading: 'hikkoshi',
        meaning: 'Pindah rumah / apartemen',
        mnemonic: 'Kata bendanya 引っ越し, kata kerjanya 引っ越す atau 引っ越しする.',
        speakText: '先週末に新しいアパートへ引っ越ししました',
        speakMode: 'example',
      },
      {
        symbol: '慣れる',
        reading: 'nareru',
        meaning: 'Terbiasa (dengan lingkungan / pekerjaan)',
        mnemonic: 'Memakai partikel に: 新しい生活に慣れる.',
        speakText: '新しい生活にまだ十分慣れていません',
        speakMode: 'example',
      },
      {
        symbol: '卒業',
        reading: 'sotsugyou',
        meaning: 'Lulus dari sekolah / universitas',
        mnemonic: 'Memakai partikel を: 大学を卒業する.',
        speakText: '先月大学を卒業して今は研修を受けています',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 引っ越す (pindah rumah secara umum) dengan 引っ越してくる (pindah datang ke tempat tinggal yang sekarang ini).',
  },
  'n3-u9-pola-utama': {
    headline: 'Kuasai Pola ～たばかり & ～たばかりの',
    subtitle:
      'Gunakan ～たばかり ("baru saja...") untuk menekankan perasaan pembicara bahwa waktu berlalu masih sangat singkat — entah 5 menit lalu atau bulan lalu.',
    items: [
      {
        symbol: '飲んだばかりなんです',
        reading: 'nonda bakari nan desu',
        meaning: 'Saya baru saja minum (kopi)',
        mnemonic: 'Rumus: Kata Kerja bentuk-た + ばかりだ. Cocok untuk menolak tawaran minum secara sopan.',
        speakText: 'すみません、さっき食堂でコーヒーを飲んだばかりなんです',
        speakMode: 'example',
      },
      {
        symbol: '取ったばかりなので',
        reading: 'totta bakari na node',
        meaning: 'Karena baru saja mendapatkan (SIM)',
        mnemonic: 'PERHATIKAN: ばかり berperilaku seperti Kata Sifat-な, jadi sebelum ので wajib memakai な!',
        speakText: '先月運転免許を取ったばかりなので、まだ高速道路を走るのは怖いです',
        speakMode: 'example',
      },
      {
        symbol: '買ったばかりのスマホ',
        reading: 'katta bakari no sumaho',
        meaning: 'Ponsel yang baru saja dibeli',
        mnemonic: 'Jika menerangkan KATA BENDA di belakangnya, sambungkan dengan の (～たばかりの + KB).',
        speakText: '先週買ったばかりのスマホを落としてしまいました',
        speakMode: 'example',
      },
      {
        symbol: '始まったばかりですが',
        reading: 'hajimatta bakari desu ga',
        meaning: 'Meskipun baru saja dimulai...',
        mnemonic: 'Bisa dipakai untuk proyek yang baru berjalan beberapa hari atau minggu.',
        speakText: 'このプロジェクトはまだ始まったばかりですが、雰囲気はとてもいいです',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan ～たばかり (subjektif: boleh untuk bulan lalu atau tahun lalu asal terasa "masih baru") dengan ～たところだ (objektif: benar-benar baru detik/menit ini selesai).',
  },
  'n3-u9-dengar-baca': {
    headline: 'Simak & Baca Pengalaman Awal di Jepang',
    subtitle:
      'Tangkap cerita baru dapat SIM, layar ponsel retak padahal baru beli, dan suasana tim di awal proyek baru.',
    items: [
      {
        symbol: '高速道路',
        reading: 'kousoku douro',
        meaning: 'Jalan tol / jalan bebas hambatan',
        mnemonic: '高速 (kecepatan tinggi) + 道路 (jalan raya).',
        speakText: 'まだ高速道路を走るのは怖いです',
        speakMode: 'example',
      },
      {
        symbol: '画面にひびが入る',
        reading: 'gamen ni hibi ga hairu',
        meaning: 'Layar menjadi retak',
        mnemonic: 'Idiom alami: "retak" memakai kata kerja 入る (ひびが入る).',
        speakText: 'スマホを落として、画面にひびが入ってしまいました',
        speakMode: 'example',
      },
      {
        symbol: '雰囲気',
        reading: 'fun-iki',
        meaning: 'Suasana / atmosfer (lingkungan kerja/tim)',
        mnemonic: 'Perhatikan bacaannya yang sering keliru: dibaca fun-iki, BUKAN fuin-ki.',
        speakText: 'チームの雰囲気はとてもいいです',
        speakMode: 'example',
      },
      {
        symbol: 'たった今',
        reading: 'tatta ima',
        meaning: 'Baru saja barusan ini (detik ini)',
        mnemonic: 'Penguat waktu yang sangat cocok dipasangkan dengan ～たばかり.',
        speakText: '会議はたった今終わったばかりです',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Ingat cara menyambung ～たばかり ke kata lain: di depan ので/のに pakai な (取ったばかりなので), sedangkan di depan kata benda pakai の (買ったばかりのスマホ).',
  },
  'n3-u9-bicara-rakit': {
    headline: 'Latih Menceritakan Kisah Awal Baru',
    subtitle:
      'Rangkai dan ucapkan kalimat tentang baru pindah lingkungan, rapat yang barusan selesai, dan baru mulai belajar bahasa Jepang.',
    items: [
      {
        symbol: '引っ越したばかりなので',
        reading: 'hikkoshita bakari na node',
        meaning: 'Karena baru saja pindah rumah',
        mnemonic: 'Alasan sopan saat belum hafal jalan atau toko di lingkungan sekitar (近所).',
        speakText: '引っ越したばかりなので、近所のことがわかりません',
        speakMode: 'example',
      },
      {
        symbol: '近所',
        reading: 'kinjo',
        meaning: 'Lingkungan sekitar rumah / tetangga dekat',
        mnemonic: 'Contoh: 近所のスーパー (supermarket di sekitar rumah).',
        speakText: '近所のことがわかりません',
        speakMode: 'example',
      },
      {
        symbol: 'たった今終わったばかりです',
        reading: 'tatta ima owatta bakari desu',
        meaning: 'Benar-benar baru saja selesai barusan',
        mnemonic: 'Berguna saat melaporkan status rapat atau tugas yang baru tuntas.',
        speakText: '会議はたった今終わったばかりです',
        speakMode: 'example',
      },
      {
        symbol: '勉強を始めたばかりです',
        reading: 'benkyou o hajimeta bakari desu',
        meaning: 'Baru saja mulai belajar',
        mnemonic: 'Meski 去年 (tahun lalu), tetap sah memakai ～たばかり jika pembicara merasa dirinya masih pemula.',
        speakText: '去年日本語の勉強を始めたばかりです',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan pernah menggunakan bentuk kamus atau bentuk-て sebelum ばかり untuk arti "baru saja". Selalu wajib bentuk lampau-た (終わったばかり, 始めたばかり).',
  },

  // =========================================================================
  // JLPT N3 — UNIT 10: Ragam & Penyebab (～によって) (GP-JA-N3-010)
  // =========================================================================
  'n3-u10-kosakata': {
    headline: 'Kenali Kosakata Budaya, Metode & Kesiapan N3',
    subtitle:
      'Pelajari kosakata penginapan tradisional, bahan musiman, dan produktivitas kerja sebelum menuntaskan pola serbaguna ～によって.',
    items: [
      {
        symbol: '旬の食材',
        reading: 'shun no shokuzai',
        meaning: 'Bahan makanan musiman terbaik',
        mnemonic: '旬 (shun) adalah puncak musim panen bahan makanan yang paling segar dan lezat di Jepang.',
        speakText: '季節ごとに旬の食材を使った特別な料理が用意されています',
        speakMode: 'example',
      },
      {
        symbol: '自治体',
        reading: 'jichitai',
        meaning: 'Pemerintah daerah (kota/distrik)',
        mnemonic: 'Di Jepang, aturan pemilahan sampah berbeda-beda tergantung 自治体 tempat tinggalmu.',
        speakText: '日本では自治体によってゴミの分別ルールが異なります',
        speakMode: 'example',
      },
      {
        symbol: 'テレワークの導入',
        reading: 'terewaaku no dounyuu',
        meaning: 'Penerapan kerja jarak jauh (remote work)',
        mnemonic: '導入 (dounyuu = pengenalan/implementasi sistem atau kebijakan baru).',
        speakText: 'テレワークの導入によって、生産性が向上しました',
        speakMode: 'example',
      },
      {
        symbol: '生産性が向上する',
        reading: 'seisansei ga koujou suru',
        meaning: 'Produktivitas meningkat',
        mnemonic: '向上 (koujou = peningkatan mutu/kemampuan), kata kunci artikel bisnis N3.',
        speakText: '生産性が向上しました',
        speakMode: 'example',
      },
      {
        symbol: 'マナー',
        reading: 'manaa',
        meaning: 'Tata krama / etika',
        mnemonic: 'Sering muncul dalam topik perbedaan budaya: 食事のマナー.',
        speakText: '国が変われば食事のマナーも異なります',
        speakMode: 'example',
      },
      {
        symbol: '方法',
        reading: 'houhou',
        meaning: 'Metode / cara melakukan sesuatu',
        mnemonic: 'Lebih umum dan netral dibanding 手段 (shudan = sarana/upaya).',
        speakText: '効率的な仕事の方法を探しています',
        speakMode: 'example',
      },
      {
        symbol: '地域',
        reading: 'chiiki',
        meaning: 'Wilayah / kawasan / daerah',
        mnemonic: 'Sering menjadi pasangan langsung pola ～によって (地域によって違う).',
        speakText: '日本は地域によって方言が違います',
        speakMode: 'example',
      },
      {
        symbol: '形式',
        reading: 'keishiki',
        meaning: 'Format / bentuk susunan',
        mnemonic: 'Dipakai untuk format ujian (試験の形式) atau dokumen resmi.',
        speakText: '試験の形式に合わせて練習します',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Bedakan 違う (chigau = berbeda, umum/lisan) dengan 異なる (kotonaru = berbeda, lebih formal dan sering dipakai di teks berita/aturan bersama ～によって).',
  },
  'n3-u10-pola-utama': {
    headline: 'Kuasai Pola ～によって & ～による',
    subtitle:
      'Pola ～によって adalah salah satu tata bahasa tersering di JLPT N3: bisa berarti "tergantung pada...", "melalui cara/metode...", atau "disebabkan oleh...".',
    items: [
      {
        symbol: '季節や曜日によって',
        reading: 'kisetsu ya youbi ni yotte',
        meaning: 'Tergantung pada musim dan hari',
        mnemonic: 'Makna 1 (Keragaman): Kata Benda + によって + 変わる / 違う / 異なる.',
        speakText: 'このホテルの宿泊料金は、季節や曜日によって大きく変わります',
        speakMode: 'example',
      },
      {
        symbol: '話し合いによって',
        reading: 'hanashiai ni yotte',
        meaning: 'Melalui diskusi / musyawarah',
        mnemonic: 'Makna 2 (Cara/Metode): menjelaskan sarana atau proses hingga tercapainya solusi.',
        speakText: '話し合いによって問題が解決しました',
        speakMode: 'example',
      },
      {
        symbol: '導入によって',
        reading: 'dounyuu ni yotte',
        meaning: 'Berkat / disebabkan oleh penerapan...',
        mnemonic: 'Makna 3 (Penyebab/Faktor pemicu): sering muncul di berita ekonomi dan laporan kerja.',
        speakText: 'テレワークの導入によって、社員の通勤時間が減りました',
        speakMode: 'example',
      },
      {
        symbol: '投票による決定',
        reading: 'touhyou ni yoru kettei',
        meaning: 'Keputusan melalui pemungutan suara',
        mnemonic: 'Jika langsung menerangkan KATA BENDA di belakangnya, ubah によって menjadi による.',
        speakText: '審査員の評価と一般の方々による投票で決定されます',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Ingat variasi bentuknya: によって (sebelum kata kerja/predikat), による (sebelum kata benda), dan によっては ("tergantung kasusnya, ada kalanya...").',
  },
  'n3-u10-dengar-baca': {
    headline: 'Simak & Baca Budaya & Fakta Resmi',
    subtitle:
      'Latih membedakan nuansa によって (perbedaan aturan daerah, hasil voting juri, dan dampak kebijakan kerja) dalam teks formal.',
    items: [
      {
        symbol: '宿泊料金',
        reading: 'shukuhaku ryoukin',
        meaning: 'Tarif menginap (hotel/ryokan)',
        mnemonic: '宿泊 (menginap) + 料金 (biaya/tarif). Di Jepang tarif naik saat akhir pekan dan musim liburan.',
        speakText: '宿泊料金は季節や曜日によって大きく変わります',
        speakMode: 'example',
      },
      {
        symbol: '最優秀作品',
        reading: 'saiyuushuu sakuhin',
        meaning: 'Karya terbaik / pemenang utama',
        mnemonic: '最 (paling) + 優秀 (unggul) + 作品 (karya).',
        speakText: '最優秀作品は投票で決定されます',
        speakMode: 'example',
      },
      {
        symbol: '審査員の評価',
        reading: 'shinsain no hyouka',
        meaning: 'Penilaian dari dewan juri',
        mnemonic: '評価 (hyouka = evaluasi/penilaian), juga dipakai untuk penilaian kinerja karyawan.',
        speakText: '審査員の評価と投票で決定されます',
        speakMode: 'example',
      },
      {
        symbol: '異なる',
        reading: 'kotonaru',
        meaning: 'Berbeda (formal/tertulis)',
        mnemonic: 'Pasangan klasik dari ～によって dalam pengumuman resmi dan soal bacaan N3.',
        speakText: '自治体によってゴミの分別ルールが異なります',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Jangan tertukar によって ("tergantung / melalui / oleh") dengan によると ("menurut sumber informasi...", yang selalu diikuti ～そうだ atau ～という).',
  },
  'n3-u10-bicara-rakit': {
    headline: 'Latih Analisis & Ungkapan Siap N3',
    subtitle:
      'Ucapkan dan rangkai tiga penggunaan utama ～によって: perbedaan sudut pandang, penyelesaian masalah, dan kemungkinan perubahan rencana.',
    items: [
      {
        symbol: '人によって考え方が違います',
        reading: 'hito ni yotte kangaekata ga chigaimasu',
        meaning: 'Cara berpikir berbeda-beda tergantung orangnya',
        mnemonic: 'Kalimat super berguna saat berdiskusi agar menghargai perbedaan pendapat.',
        speakText: '人によって考え方が違います',
      },
      {
        symbol: '問題が解決しました',
        reading: 'mondai ga kaiketsu shimashita',
        meaning: 'Masalahnya telah terselesaikan',
        mnemonic: '解決する (kaiketsu suru = terselesaikan/menyelesaikan masalah).',
        speakText: '話し合いによって問題が解決しました',
        speakMode: 'example',
      },
      {
        symbol: '場合によっては',
        reading: 'baai ni yotte wa',
        meaning: 'Tergantung situasinya, bisa jadi...',
        mnemonic: 'Frasa tetap N3 yang sangat sering diucapkan di kantor saat jadwal masih fleksibel.',
        speakText: '場合によっては予定が変わることもあります',
        speakMode: 'example',
      },
      {
        symbol: '変わることもあります',
        reading: 'kawaru koto mo arimasu',
        meaning: 'Ada kalanya juga berubah',
        mnemonic: 'Pola ～こともある ("kadang-kadang / ada kemungkinan") adalah pasangan alami dari 場合によっては.',
        speakText: '予定が変わることもあります',
        speakMode: 'example',
      },
    ],
    contrastiveTip:
      'Tambahkan は pada ～によっては (contoh: 場合によっては, 人によっては) ketika ingin menyatakan "untuk kasus tertentu saja, ada kemungkinan terjadi...".',
  },
}

export { NODE_PREVIEWS_N4_N3, type LevelNodePreviewInfo } from './nodePreviewsRegistry'
