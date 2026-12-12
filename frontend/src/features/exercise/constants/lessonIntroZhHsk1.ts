import type { LessonIntroDeck } from './lessonIntroUtils'

/**
 * Curated Mandarin (zh) HSK 1 pre-quiz LessonIntroDecks (180 teaching lessons across Units 0-29).
 * Generated in strict sync with migrations 000118-000120.
 */
export const LESSON_INTRO_DECKS_ZH_HSK1: Record<string, LessonIntroDeck> = {
  "zh-hsk1-u0-empat-nada": {
    "headline": "Mengenal Empat Nada Dasar Mandarin",
    "subtitle": "Pahami kontur 4+1 nada Pinyin, vokal a, dan 2 goresan Hanzi pertama sebelum berlatih.",
    "items": [
      {
        "symbol": "妈",
        "reading": "mā (ā • 55)",
        "meaning": "ibu (Nada 1 datar tinggi)",
        "mnemonic": "Tahan tinggi rata seperti menahan suara 'aaa—'.",
        "speakText": "妈"
      },
      {
        "symbol": "茶",
        "reading": "chá (á • 35)",
        "meaning": "teh (Nada 2 naik tajam)",
        "mnemonic": "Suara naik menanjak seperti bertanya 'ha?!'.",
        "speakText": "茶"
      },
      {
        "symbol": "马",
        "reading": "mǎ (ǎ • 214)",
        "meaning": "kuda (Nada 3 turun-naik)",
        "mnemonic": "Turun rendah ke tenggorokan lalu memantul naik.",
        "speakText": "马"
      },
      {
        "symbol": "骂",
        "reading": "mà (à • 51)",
        "meaning": "memarahi (Nada 4 jatuh tegas)",
        "mnemonic": "Sentakkan cepat ke bawah seperti perintah tegas 'Stop!'.",
        "speakText": "骂"
      },
      {
        "symbol": "吗",
        "reading": "ma (nada netral)",
        "meaning": "partikel tanya (Nada Netral polos)",
        "mnemonic": "Tanpa tanda nada di atas vokal: singkat dan ringan (māma).",
        "speakText": "吗"
      },
      {
        "symbol": "一 / 二",
        "reading": "yī • èr",
        "meaning": "satu (1 goresan) & dua (2 goresan)",
        "mnemonic": "Goresan mendatar (héng) selalu ditarik rapi dari kiri ke kanan, atas ke bawah.",
        "speakText": "一"
      }
    ],
    "zeroBeginnerGuide": {
      "title": "Baru Belajar Mandarin dari Nol? Pahami 3 Prinsip Pinyin & Goresan Ini",
      "cards": [
        {
          "badge": "1 • 4+1 Nada Mengubah Arti",
          "heading": "Sama Ejaan, Beda Nada = Beda Arti Total",
          "description": "Huruf Latin 'ma' punya 4 nada utama (ā datar, á naik, ǎ turun-naik, à jatuh) plus Nada Netral polos tanpa tanda nada.",
          "example": "mā (ibu) · má (rami) · mǎ (kuda) · mà (memarahi)"
        },
        {
          "badge": "2 • Huruf Pinyin Bukan Inggris",
          "heading": "Kuasai Bunyi Pinyin A–Z Sebelum Kalimat",
          "description": "Unit 0 melatihmu membedakan konsonan berhembus (p/t/k/q/c/ch), lidah gulung (zh/ch/sh/r), dan vokal bulat ü terlebih dahulu.",
          "example": "b vs p · j/q/x · zh/ch/sh vs z/c/s"
        },
        {
          "badge": "3 • 14 Goresan Hanzi Pertama",
          "heading": "Tulis Aksara Sederhana (PRC) dengan Urutan Baku",
          "description": "Di tiap pelajaran Unit 0 kamu langsung berlatih menulis 14 Hanzi paling dasar (一, 二, 三, 人, 十, 大, 口, 日, 山, 水, 女, 月, 火, 好).",
          "example": "Kiri → Kanan · Atas → Bawah · Tutup kotak terakhir"
        }
      ]
    }
  },
  "zh-hsk1-u0-sandhi-nada": {
    "headline": "Membedakan Perubahan Nada saat Berbicara",
    "subtitle": "Kuasai aturan sandhi 3+3, perubahan 不 (bù) & 一 (yī), serta goresan 三 dan 人.",
    "items": [
      {
        "symbol": "你好",
        "reading": "nǐ hǎo (dibaca ní hǎo)",
        "meaning": "halo (sandhi 3+3 → 2+3)",
        "mnemonic": "Dua Nada 3 bertemu memicu suku kata pertama naik menjadi Nada 2.",
        "speakText": "你好"
      },
      {
        "symbol": "很好",
        "reading": "hěn hǎo (dibaca hén hǎo)",
        "meaning": "sangat baik (sandhi 3+3 → 2+3)",
        "mnemonic": "Pinyin tetap tertulis 3+3, tapi lidah membacanya hén hǎo.",
        "speakText": "很好"
      },
      {
        "symbol": "不是",
        "reading": "bú shì",
        "meaning": "bukan (bù → bú sebelum Nada 4)",
        "mnemonic": "不 selalu naik menjadi Nada 2 setiap kali bertemu Nada 4.",
        "speakText": "不是"
      },
      {
        "symbol": "不客气",
        "reading": "bú kèqi",
        "meaning": "sama-sama (bù → bú)",
        "mnemonic": "Balasan sopan dengan pola sandhi bú di depan kè (Nada 4).",
        "speakText": "不客气"
      },
      {
        "symbol": "一个 / 一天",
        "reading": "yí ge • yì tiān",
        "meaning": "yī → yí (depan N4) / yì (depan N1-3)",
        "mnemonic": "Angka satu yī naik ke yí sebelum Nada 4, turun ke yì sebelum Nada 1–3.",
        "speakText": "一个"
      },
      {
        "symbol": "三 / 人",
        "reading": "sān • rén",
        "meaning": "tiga (3 goresan) & orang (2 goresan)",
        "mnemonic": "Panjangkan garis ketiga pada 三, dan tarik kaki kiri 人 lebih dulu.",
        "speakText": "三"
      }
    ]
  },
  "zh-hsk1-u0-konsonan-bpmf": {
    "headline": "Melafalkan Konsonan Bibir & Lidah Depan",
    "subtitle": "Bedakan pasangan tanpa angin vs berhembus kuat (b/p, d/t), n vs l, vokal e, serta 十 dan 大.",
    "items": [
      {
        "symbol": "爸爸",
        "reading": "bàba",
        "meaning": "ayah (b lembut tanpa angin)",
        "mnemonic": "Mirip 'p' ringan pada 'apa' tanpa meniupkan tisu.",
        "speakText": "爸爸"
      },
      {
        "symbol": "朋友",
        "reading": "péngyou",
        "meaning": "teman (p berhembus angin kuat)",
        "mnemonic": "Hembuskan napas kuat keluar mulut saat menyebut 'p'.",
        "speakText": "朋友"
      },
      {
        "symbol": "大",
        "reading": "dà",
        "meaning": "besar (d tanpa angin · 3 goresan)",
        "mnemonic": "Lidah menyentuh gusi atas tanpa letupan udara keras.",
        "speakText": "大"
      },
      {
        "symbol": "他",
        "reading": "tā",
        "meaning": "dia laki-laki (t berhembus kuat)",
        "mnemonic": "Pasangan berangin dari huruf d (dà vs tā).",
        "speakText": "他"
      },
      {
        "symbol": "牛奶",
        "reading": "niúnǎi",
        "meaning": "susu sapi (n sengau hidung vs l)",
        "mnemonic": "Alirkan udara lewat hidung untuk n, buka samping lidah untuk l.",
        "speakText": "牛奶"
      },
      {
        "symbol": "喝 / 十",
        "reading": "hē • shí",
        "meaning": "minum (vokal -e dalam) & sepuluh (2 goresan)",
        "mnemonic": "Vokal tunggal 'e' berbunyi 'eu' tenggorokan; huruf 十 mendatar dulu.",
        "speakText": "喝"
      }
    ]
  },
  "zh-hsk1-u0-konsonan-jqx": {
    "headline": "Konsonan Datar j/q/x & g/k/h",
    "subtitle": "Latih bunyi bibir datar j/q/x, letupan tenggorokan g/k, serta urutan kotak 口 dan 日.",
    "items": [
      {
        "symbol": "请问",
        "reading": "qǐngwèn",
        "meaning": "permisi tanya (q = ch tipis berangin)",
        "mnemonic": "Bibir melebar tersenyum + angin ringan (bukan bunyi 'k'!).",
        "speakText": "请问"
      },
      {
        "symbol": "谢谢",
        "reading": "xièxie",
        "meaning": "terima kasih (x = sy tipis datar)",
        "mnemonic": "Desis lembut dengan permukaan lidah rata.",
        "speakText": "谢谢"
      },
      {
        "symbol": "叫",
        "reading": "jiào",
        "meaning": "bernama (j = c tipis tanpa angin)",
        "mnemonic": "Posisi lidah sama dengan q/x namun tanpa tiupan angin.",
        "speakText": "叫"
      },
      {
        "symbol": "高兴",
        "reading": "gāoxìng",
        "meaning": "senang (g pangkal lidah tanpa angin)",
        "mnemonic": "G lembut tanpa hentakan, disusul desis x bernada 4.",
        "speakText": "高兴"
      },
      {
        "symbol": "看",
        "reading": "kàn",
        "meaning": "melihat / membaca (k berhembus kuat)",
        "mnemonic": "Pasangan berangin dari konsonan g.",
        "speakText": "看"
      },
      {
        "symbol": "口 / 日",
        "reading": "kǒu • rì",
        "meaning": "mulut (3 goresan) & hari (4 goresan)",
        "mnemonic": "Pintu bawah kotak selalu ditutup paling akhir!",
        "speakText": "口"
      }
    ]
  },
  "zh-hsk1-u0-lidah-gulung": {
    "headline": "Lidah Gulung zh/ch/sh/r & Datar z/c/s",
    "subtitle": "Bedakan bunyi lidah melengkung vs datar, vokal dengung -i, serta simetri aksara 山 dan 水.",
    "items": [
      {
        "symbol": "中国",
        "reading": "Zhōngguó",
        "meaning": "Tiongkok (zh lidah menggulung ke atas)",
        "mnemonic": "Tekuk ujung lidah menyentuh langit-langit atas.",
        "speakText": "中国"
      },
      {
        "symbol": "吃",
        "reading": "chī",
        "meaning": "makan (ch gulung + vokal -i dengung)",
        "mnemonic": "Jangan baca 'chi' terbuka! Pertahankan lidah tergulung.",
        "speakText": "吃"
      },
      {
        "symbol": "老师",
        "reading": "lǎoshī",
        "meaning": "guru (sh gulung + -i dengung)",
        "mnemonic": "Bunyi 'sy' tebal dengan lidah tergulung ke belakang.",
        "speakText": "老师"
      },
      {
        "symbol": "热",
        "reading": "rè",
        "meaning": "panas (r tanpa getaran!)",
        "mnemonic": "Berbeda total dari 'r' Indonesia — tidak boleh bergetar.",
        "speakText": "热"
      },
      {
        "symbol": "再见",
        "reading": "zàijiàn",
        "meaning": "sampai jumpa (z lidah datar di gigi)",
        "mnemonic": "Ujung lidah rata di belakang gigi atas untuk z/c/s.",
        "speakText": "再见"
      },
      {
        "symbol": "菜 / 山 / 水",
        "reading": "cài • shān • shuǐ",
        "meaning": "c = ts berangin • gunung & air",
        "mnemonic": "c dibaca 'ts' bertiup; pada 山 dan 水 gambar garis tengah lebih dulu.",
        "speakText": "菜"
      }
    ]
  },
  "zh-hsk1-u0-vokal-yu": {
    "headline": "Vokal Khusus ü & Ejaan ju/qu/xu",
    "subtitle": "Pahami bibir bulat ü, penghapusan titik setelah j/q/x/y, akhiran -n/-ng, serta 女 dan 月.",
    "items": [
      {
        "symbol": "女",
        "reading": "nǚ",
        "meaning": "perempuan (vokal ü bertitik · 3 goresan)",
        "mnemonic": "Lidah mengucap 'i', bibir membulat monyong seperti 'u'.",
        "speakText": "女"
      },
      {
        "symbol": "绿茶",
        "reading": "lǜchá",
        "meaning": "teh hijau (n & l tetap menulis titik ü)",
        "mnemonic": "Titik dua dipertahankan agar lǜ (hijau) beda dari lù (jalan).",
        "speakText": "绿茶"
      },
      {
        "symbol": "去",
        "reading": "qù",
        "meaning": "pergi (ditulis qu, tetap dibaca qǜ)",
        "mnemonic": "Sesudah j, q, x, y — dua titik ü dihapus penulisannya.",
        "speakText": "去"
      },
      {
        "symbol": "学习",
        "reading": "xuéxí",
        "meaning": "belajar (x + üe ditulis xué)",
        "mnemonic": "Tetap awali mulut bulat ü lalu luncurkan ke é.",
        "speakText": "学习"
      },
      {
        "symbol": "月 / 二",
        "reading": "yuè • èr",
        "meaning": "bulan (4 goresan) & dua (akhir -er)",
        "mnemonic": "y + üe menjadi yue; vokal èr mengangkat ujung lidah.",
        "speakText": "月"
      },
      {
        "symbol": "朋友",
        "reading": "péngyou",
        "meaning": "teman (akhiran sengau belakang -ng)",
        "mnemonic": "Bedakan sengau pangkal -ng vs sengau depan -n (hěn).",
        "speakText": "朋友"
      }
    ]
  },
  "zh-hsk1-u1-kosakata": {
    "headline": "Mengenal Kosakata Perkenalan diri",
    "subtitle": "Kuasai kosakata & pola kalimat perkenalan diri sebelum mulai kuis.",
    "items": [
      {
        "symbol": "你好",
        "reading": "nǐ hǎo",
        "meaning": "halo",
        "mnemonic": "Salam paling universal ke siapa saja.",
        "speakText": "你好"
      },
      {
        "symbol": "您好",
        "reading": "nín hǎo",
        "meaning": "halo (hormat)",
        "mnemonic": "Tambahan radikal 心 di bawah 你 menunjukkan rasa hormat.",
        "speakText": "您好"
      },
      {
        "symbol": "我",
        "reading": "wǒ",
        "meaning": "saya / aku",
        "mnemonic": "Kata ganti orang pertama tunggal.",
        "speakText": "我"
      },
      {
        "symbol": "你",
        "reading": "nǐ",
        "meaning": "kamu",
        "mnemonic": "Kata ganti orang kedua tunggal.",
        "speakText": "你"
      },
      {
        "symbol": "叫",
        "reading": "jiào",
        "meaning": "bernama / dipanggil",
        "mnemonic": "Memakai radikal mulut 口 di sisi kiri.",
        "speakText": "叫"
      },
      {
        "symbol": "人",
        "reading": "rén",
        "meaning": "Hanzi dasar: orang (2 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 2 tarikan.",
        "speakText": "人"
      }
    ]
  },
  "zh-hsk1-u1-pola-kalimat": {
    "headline": "Merangkai Kalimat Perkenalan diri",
    "subtitle": "Kuasai kosakata & pola kalimat perkenalan diri sebelum mulai kuis.",
    "items": [
      {
        "symbol": "我",
        "reading": "wǒ",
        "meaning": "saya / aku",
        "mnemonic": "Kata ganti orang pertama tunggal.",
        "speakText": "我"
      },
      {
        "symbol": "你",
        "reading": "nǐ",
        "meaning": "kamu",
        "mnemonic": "Kata ganti orang kedua tunggal.",
        "speakText": "你"
      },
      {
        "symbol": "叫",
        "reading": "jiào",
        "meaning": "bernama / dipanggil",
        "mnemonic": "Memakai radikal mulut 口 di sisi kiri.",
        "speakText": "叫"
      },
      {
        "symbol": "什么",
        "reading": "shénme",
        "meaning": "apa",
        "mnemonic": "Kata tanya umum untuk menanyakan sesuatu.",
        "speakText": "什么"
      },
      {
        "symbol": "名字",
        "reading": "míngzi",
        "meaning": "nama",
        "mnemonic": "Dipakai bersama 叫什么名字.",
        "speakText": "名字"
      },
      {
        "symbol": "口",
        "reading": "kǒu",
        "meaning": "Hanzi dasar: mulut (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "口"
      }
    ]
  },
  "zh-hsk1-u1-kontras": {
    "headline": "Membedakan Nuansa Perkenalan diri",
    "subtitle": "Kuasai kosakata & pola kalimat perkenalan diri sebelum mulai kuis.",
    "items": [
      {
        "symbol": "叫",
        "reading": "jiào",
        "meaning": "bernama / dipanggil",
        "mnemonic": "Memakai radikal mulut 口 di sisi kiri.",
        "speakText": "叫"
      },
      {
        "symbol": "什么",
        "reading": "shénme",
        "meaning": "apa",
        "mnemonic": "Kata tanya umum untuk menanyakan sesuatu.",
        "speakText": "什么"
      },
      {
        "symbol": "名字",
        "reading": "míngzi",
        "meaning": "nama",
        "mnemonic": "Dipakai bersama 叫什么名字.",
        "speakText": "名字"
      },
      {
        "symbol": "请问",
        "reading": "qǐngwèn",
        "meaning": "permisi tanya",
        "mnemonic": "Selalu letakkan di depan pertanyaan ke orang asing.",
        "speakText": "请问"
      },
      {
        "symbol": "谢谢",
        "reading": "xièxie",
        "meaning": "terima kasih",
        "mnemonic": "Suku kata kedua dibaca netral ringan.",
        "speakText": "谢谢"
      },
      {
        "symbol": "大",
        "reading": "dà",
        "meaning": "Hanzi dasar: besar (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "大"
      }
    ]
  },
  "zh-hsk1-u1-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Perkenalan diri",
    "subtitle": "Kuasai kosakata & pola kalimat perkenalan diri sebelum mulai kuis.",
    "items": [
      {
        "symbol": "什么",
        "reading": "shénme",
        "meaning": "apa",
        "mnemonic": "Kata tanya umum untuk menanyakan sesuatu.",
        "speakText": "什么"
      },
      {
        "symbol": "名字",
        "reading": "míngzi",
        "meaning": "nama",
        "mnemonic": "Dipakai bersama 叫什么名字.",
        "speakText": "名字"
      },
      {
        "symbol": "请问",
        "reading": "qǐngwèn",
        "meaning": "permisi tanya",
        "mnemonic": "Selalu letakkan di depan pertanyaan ke orang asing.",
        "speakText": "请问"
      },
      {
        "symbol": "谢谢",
        "reading": "xièxie",
        "meaning": "terima kasih",
        "mnemonic": "Suku kata kedua dibaca netral ringan.",
        "speakText": "谢谢"
      },
      {
        "symbol": "再见",
        "reading": "zàijiàn",
        "meaning": "sampai jumpa",
        "mnemonic": "Secara harfiah berarti 'bertemu lagi'.",
        "speakText": "再见"
      },
      {
        "symbol": "你好",
        "reading": "nǐ hǎo",
        "meaning": "halo",
        "mnemonic": "Salam paling universal ke siapa saja.",
        "speakText": "你好"
      }
    ]
  },
  "zh-hsk1-u1-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Perkenalan diri",
    "subtitle": "Kuasai kosakata & pola kalimat perkenalan diri sebelum mulai kuis.",
    "items": [
      {
        "symbol": "您好",
        "reading": "nín hǎo",
        "meaning": "halo (hormat)",
        "mnemonic": "Tambahan radikal 心 di bawah 你 menunjukkan rasa hormat.",
        "speakText": "您好"
      },
      {
        "symbol": "我",
        "reading": "wǒ",
        "meaning": "saya / aku",
        "mnemonic": "Kata ganti orang pertama tunggal.",
        "speakText": "我"
      },
      {
        "symbol": "你",
        "reading": "nǐ",
        "meaning": "kamu",
        "mnemonic": "Kata ganti orang kedua tunggal.",
        "speakText": "你"
      },
      {
        "symbol": "叫",
        "reading": "jiào",
        "meaning": "bernama / dipanggil",
        "mnemonic": "Memakai radikal mulut 口 di sisi kiri.",
        "speakText": "叫"
      },
      {
        "symbol": "什么",
        "reading": "shénme",
        "meaning": "apa",
        "mnemonic": "Kata tanya umum untuk menanyakan sesuatu.",
        "speakText": "什么"
      }
    ]
  },
  "zh-hsk1-u1-praktik-4-pilar": {
    "headline": "Menerapkan Perkenalan diri Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat perkenalan diri sebelum mulai kuis.",
    "items": [
      {
        "symbol": "你好",
        "reading": "nǐ hǎo",
        "meaning": "halo",
        "mnemonic": "Salam paling universal ke siapa saja.",
        "speakText": "你好"
      },
      {
        "symbol": "您好",
        "reading": "nín hǎo",
        "meaning": "halo (hormat)",
        "mnemonic": "Tambahan radikal 心 di bawah 你 menunjukkan rasa hormat.",
        "speakText": "您好"
      },
      {
        "symbol": "我",
        "reading": "wǒ",
        "meaning": "saya / aku",
        "mnemonic": "Kata ganti orang pertama tunggal.",
        "speakText": "我"
      },
      {
        "symbol": "你",
        "reading": "nǐ",
        "meaning": "kamu",
        "mnemonic": "Kata ganti orang kedua tunggal.",
        "speakText": "你"
      },
      {
        "symbol": "叫",
        "reading": "jiào",
        "meaning": "bernama / dipanggil",
        "mnemonic": "Memakai radikal mulut 口 di sisi kiri.",
        "speakText": "叫"
      },
      {
        "symbol": "什么",
        "reading": "shénme",
        "meaning": "apa",
        "mnemonic": "Kata tanya umum untuk menanyakan sesuatu.",
        "speakText": "什么"
      }
    ]
  },
  "zh-hsk1-u2-kosakata": {
    "headline": "Mengenal Kosakata Identitas & kebangsaan",
    "subtitle": "Kuasai kosakata & pola kalimat identitas & kebangsaan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "是",
        "reading": "shì",
        "meaning": "adalah",
        "mnemonic": "Menghubungkan subjek dan identitas kata benda.",
        "speakText": "是"
      },
      {
        "symbol": "不",
        "reading": "bù",
        "meaning": "tidak / bukan",
        "mnemonic": "Menjadi bú di depan Nada 4 seperti 是.",
        "speakText": "不"
      },
      {
        "symbol": "中国",
        "reading": "Zhōngguó",
        "meaning": "Tiongkok",
        "mnemonic": "Gabungan 中 (tengah) + 国 (negara).",
        "speakText": "中国"
      },
      {
        "symbol": "印尼",
        "reading": "Yìnní",
        "meaning": "Indonesia",
        "mnemonic": "Singkatan harian resmi untuk Yìndùníxīyà.",
        "speakText": "印尼"
      },
      {
        "symbol": "美国",
        "reading": "Měiguó",
        "meaning": "Amerika Serikat",
        "mnemonic": "Secara harfiah 'negara yang indah'.",
        "speakText": "美国"
      },
      {
        "symbol": "中",
        "reading": "zhōng",
        "meaning": "Hanzi dasar: tengah (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "中"
      }
    ]
  },
  "zh-hsk1-u2-pola-kalimat": {
    "headline": "Merangkai Kalimat Identitas & kebangsaan",
    "subtitle": "Kuasai kosakata & pola kalimat identitas & kebangsaan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "中国",
        "reading": "Zhōngguó",
        "meaning": "Tiongkok",
        "mnemonic": "Gabungan 中 (tengah) + 国 (negara).",
        "speakText": "中国"
      },
      {
        "symbol": "印尼",
        "reading": "Yìnní",
        "meaning": "Indonesia",
        "mnemonic": "Singkatan harian resmi untuk Yìndùníxīyà.",
        "speakText": "印尼"
      },
      {
        "symbol": "美国",
        "reading": "Měiguó",
        "meaning": "Amerika Serikat",
        "mnemonic": "Secara harfiah 'negara yang indah'.",
        "speakText": "美国"
      },
      {
        "symbol": "老师",
        "reading": "lǎoshī",
        "meaning": "guru / pengajar",
        "mnemonic": "Sapaan penuh hormat di sekolah maupun universitas.",
        "speakText": "老师"
      },
      {
        "symbol": "学生",
        "reading": "xuésheng",
        "meaning": "pelajar / mahasiswa",
        "mnemonic": "Gabungan 学 (belajar) + 生 (murid).",
        "speakText": "学生"
      },
      {
        "symbol": "女",
        "reading": "nǚ",
        "meaning": "Hanzi dasar: perempuan (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "女"
      }
    ]
  },
  "zh-hsk1-u2-kontras": {
    "headline": "Membedakan Nuansa Identitas & kebangsaan",
    "subtitle": "Kuasai kosakata & pola kalimat identitas & kebangsaan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "美国",
        "reading": "Měiguó",
        "meaning": "Amerika Serikat",
        "mnemonic": "Secara harfiah 'negara yang indah'.",
        "speakText": "美国"
      },
      {
        "symbol": "老师",
        "reading": "lǎoshī",
        "meaning": "guru / pengajar",
        "mnemonic": "Sapaan penuh hormat di sekolah maupun universitas.",
        "speakText": "老师"
      },
      {
        "symbol": "学生",
        "reading": "xuésheng",
        "meaning": "pelajar / mahasiswa",
        "mnemonic": "Gabungan 学 (belajar) + 生 (murid).",
        "speakText": "学生"
      },
      {
        "symbol": "医生",
        "reading": "yīshēng",
        "meaning": "dokter",
        "mnemonic": "Profesi medis di rumah sakit.",
        "speakText": "医生"
      },
      {
        "symbol": "他",
        "reading": "tā",
        "meaning": "dia (laki-laki)",
        "mnemonic": "Pakai radikal 亻 (orang).",
        "speakText": "他"
      },
      {
        "symbol": "子",
        "reading": "zǐ",
        "meaning": "Hanzi dasar: anak (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "子"
      }
    ]
  },
  "zh-hsk1-u2-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Identitas & kebangsaan",
    "subtitle": "Kuasai kosakata & pola kalimat identitas & kebangsaan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "老师",
        "reading": "lǎoshī",
        "meaning": "guru / pengajar",
        "mnemonic": "Sapaan penuh hormat di sekolah maupun universitas.",
        "speakText": "老师"
      },
      {
        "symbol": "学生",
        "reading": "xuésheng",
        "meaning": "pelajar / mahasiswa",
        "mnemonic": "Gabungan 学 (belajar) + 生 (murid).",
        "speakText": "学生"
      },
      {
        "symbol": "医生",
        "reading": "yīshēng",
        "meaning": "dokter",
        "mnemonic": "Profesi medis di rumah sakit.",
        "speakText": "医生"
      },
      {
        "symbol": "他",
        "reading": "tā",
        "meaning": "dia (laki-laki)",
        "mnemonic": "Pakai radikal 亻 (orang).",
        "speakText": "他"
      },
      {
        "symbol": "她",
        "reading": "tā",
        "meaning": "dia (perempuan)",
        "mnemonic": "Diucapkan sama persis dengan 他, memakai radikal 女.",
        "speakText": "她"
      },
      {
        "symbol": "是",
        "reading": "shì",
        "meaning": "adalah",
        "mnemonic": "Menghubungkan subjek dan identitas kata benda.",
        "speakText": "是"
      }
    ]
  },
  "zh-hsk1-u2-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Identitas & kebangsaan",
    "subtitle": "Kuasai kosakata & pola kalimat identitas & kebangsaan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "不",
        "reading": "bù",
        "meaning": "tidak / bukan",
        "mnemonic": "Menjadi bú di depan Nada 4 seperti 是.",
        "speakText": "不"
      },
      {
        "symbol": "中国",
        "reading": "Zhōngguó",
        "meaning": "Tiongkok",
        "mnemonic": "Gabungan 中 (tengah) + 国 (negara).",
        "speakText": "中国"
      },
      {
        "symbol": "印尼",
        "reading": "Yìnní",
        "meaning": "Indonesia",
        "mnemonic": "Singkatan harian resmi untuk Yìndùníxīyà.",
        "speakText": "印尼"
      },
      {
        "symbol": "美国",
        "reading": "Měiguó",
        "meaning": "Amerika Serikat",
        "mnemonic": "Secara harfiah 'negara yang indah'.",
        "speakText": "美国"
      },
      {
        "symbol": "老师",
        "reading": "lǎoshī",
        "meaning": "guru / pengajar",
        "mnemonic": "Sapaan penuh hormat di sekolah maupun universitas.",
        "speakText": "老师"
      }
    ]
  },
  "zh-hsk1-u2-praktik-4-pilar": {
    "headline": "Menerapkan Identitas & kebangsaan Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat identitas & kebangsaan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "是",
        "reading": "shì",
        "meaning": "adalah",
        "mnemonic": "Menghubungkan subjek dan identitas kata benda.",
        "speakText": "是"
      },
      {
        "symbol": "不",
        "reading": "bù",
        "meaning": "tidak / bukan",
        "mnemonic": "Menjadi bú di depan Nada 4 seperti 是.",
        "speakText": "不"
      },
      {
        "symbol": "中国",
        "reading": "Zhōngguó",
        "meaning": "Tiongkok",
        "mnemonic": "Gabungan 中 (tengah) + 国 (negara).",
        "speakText": "中国"
      },
      {
        "symbol": "印尼",
        "reading": "Yìnní",
        "meaning": "Indonesia",
        "mnemonic": "Singkatan harian resmi untuk Yìndùníxīyà.",
        "speakText": "印尼"
      },
      {
        "symbol": "美国",
        "reading": "Měiguó",
        "meaning": "Amerika Serikat",
        "mnemonic": "Secara harfiah 'negara yang indah'.",
        "speakText": "美国"
      },
      {
        "symbol": "老师",
        "reading": "lǎoshī",
        "meaning": "guru / pengajar",
        "mnemonic": "Sapaan penuh hormat di sekolah maupun universitas.",
        "speakText": "老师"
      }
    ]
  },
  "zh-hsk1-u3-kosakata": {
    "headline": "Mengenal Kosakata Dialog akrab & kelompok",
    "subtitle": "Kuasai kosakata & pola kalimat dialog akrab & kelompok sebelum mulai kuis.",
    "items": [
      {
        "symbol": "吗",
        "reading": "ma (netral)",
        "meaning": "apakah (tanya Ya/Tidak)",
        "mnemonic": "Tempelkan di ujung kalimat berita apa pun.",
        "speakText": "吗"
      },
      {
        "symbol": "呢",
        "reading": "ne (netral)",
        "meaning": "bagaimana dengan...?",
        "mnemonic": "Membantu bertanya balik secara ringkas.",
        "speakText": "呢"
      },
      {
        "symbol": "我们",
        "reading": "wǒmen",
        "meaning": "kami / kita",
        "mnemonic": "Tambahan 们 menandakan jamak manusia.",
        "speakText": "我们"
      },
      {
        "symbol": "你们",
        "reading": "nǐmen",
        "meaning": "kalian",
        "mnemonic": "Merujuk dua orang atau lebih di hadapan kita.",
        "speakText": "你们"
      },
      {
        "symbol": "他们",
        "reading": "tāmen",
        "meaning": "mereka",
        "mnemonic": "Dipakai untuk kelompok campuran maupun laki-laki.",
        "speakText": "他们"
      },
      {
        "symbol": "上",
        "reading": "shàng",
        "meaning": "Hanzi dasar: atas (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "上"
      }
    ]
  },
  "zh-hsk1-u3-pola-kalimat": {
    "headline": "Merangkai Kalimat Dialog akrab & kelompok",
    "subtitle": "Kuasai kosakata & pola kalimat dialog akrab & kelompok sebelum mulai kuis.",
    "items": [
      {
        "symbol": "我们",
        "reading": "wǒmen",
        "meaning": "kami / kita",
        "mnemonic": "Tambahan 们 menandakan jamak manusia.",
        "speakText": "我们"
      },
      {
        "symbol": "你们",
        "reading": "nǐmen",
        "meaning": "kalian",
        "mnemonic": "Merujuk dua orang atau lebih di hadapan kita.",
        "speakText": "你们"
      },
      {
        "symbol": "他们",
        "reading": "tāmen",
        "meaning": "mereka",
        "mnemonic": "Dipakai untuk kelompok campuran maupun laki-laki.",
        "speakText": "他们"
      },
      {
        "symbol": "都",
        "reading": "dōu",
        "meaning": "semuanya",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "都"
      },
      {
        "symbol": "也",
        "reading": "yě",
        "meaning": "juga",
        "mnemonic": "Diletakkan sebelum kata kerja dan sebelum 都.",
        "speakText": "也"
      },
      {
        "symbol": "下",
        "reading": "xià",
        "meaning": "Hanzi dasar: bawah (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "下"
      }
    ]
  },
  "zh-hsk1-u3-kontras": {
    "headline": "Membedakan Nuansa Dialog akrab & kelompok",
    "subtitle": "Kuasai kosakata & pola kalimat dialog akrab & kelompok sebelum mulai kuis.",
    "items": [
      {
        "symbol": "他们",
        "reading": "tāmen",
        "meaning": "mereka",
        "mnemonic": "Dipakai untuk kelompok campuran maupun laki-laki.",
        "speakText": "他们"
      },
      {
        "symbol": "都",
        "reading": "dōu",
        "meaning": "semuanya",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "都"
      },
      {
        "symbol": "也",
        "reading": "yě",
        "meaning": "juga",
        "mnemonic": "Diletakkan sebelum kata kerja dan sebelum 都.",
        "speakText": "也"
      },
      {
        "symbol": "朋友",
        "reading": "péngyou",
        "meaning": "teman",
        "mnemonic": "Kata dasar interaksi sosial.",
        "speakText": "朋友"
      },
      {
        "symbol": "同学",
        "reading": "tóngxué",
        "meaning": "teman sekelas",
        "mnemonic": "Gabungan 同 (sama) + 学 (belajar).",
        "speakText": "同学"
      },
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "Hanzi dasar: air (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "水"
      }
    ]
  },
  "zh-hsk1-u3-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Dialog akrab & kelompok",
    "subtitle": "Kuasai kosakata & pola kalimat dialog akrab & kelompok sebelum mulai kuis.",
    "items": [
      {
        "symbol": "都",
        "reading": "dōu",
        "meaning": "semuanya",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "都"
      },
      {
        "symbol": "也",
        "reading": "yě",
        "meaning": "juga",
        "mnemonic": "Diletakkan sebelum kata kerja dan sebelum 都.",
        "speakText": "也"
      },
      {
        "symbol": "朋友",
        "reading": "péngyou",
        "meaning": "teman",
        "mnemonic": "Kata dasar interaksi sosial.",
        "speakText": "朋友"
      },
      {
        "symbol": "同学",
        "reading": "tóngxué",
        "meaning": "teman sekelas",
        "mnemonic": "Gabungan 同 (sama) + 学 (belajar).",
        "speakText": "同学"
      },
      {
        "symbol": "认识",
        "reading": "rènshi",
        "meaning": "kenal / mengenal",
        "mnemonic": "Sering dipakai dalam '认识你很高兴'.",
        "speakText": "认识"
      },
      {
        "symbol": "吗",
        "reading": "ma (netral)",
        "meaning": "apakah (tanya Ya/Tidak)",
        "mnemonic": "Tempelkan di ujung kalimat berita apa pun.",
        "speakText": "吗"
      }
    ]
  },
  "zh-hsk1-u3-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Dialog akrab & kelompok",
    "subtitle": "Kuasai kosakata & pola kalimat dialog akrab & kelompok sebelum mulai kuis.",
    "items": [
      {
        "symbol": "呢",
        "reading": "ne (netral)",
        "meaning": "bagaimana dengan...?",
        "mnemonic": "Membantu bertanya balik secara ringkas.",
        "speakText": "呢"
      },
      {
        "symbol": "我们",
        "reading": "wǒmen",
        "meaning": "kami / kita",
        "mnemonic": "Tambahan 们 menandakan jamak manusia.",
        "speakText": "我们"
      },
      {
        "symbol": "你们",
        "reading": "nǐmen",
        "meaning": "kalian",
        "mnemonic": "Merujuk dua orang atau lebih di hadapan kita.",
        "speakText": "你们"
      },
      {
        "symbol": "他们",
        "reading": "tāmen",
        "meaning": "mereka",
        "mnemonic": "Dipakai untuk kelompok campuran maupun laki-laki.",
        "speakText": "他们"
      },
      {
        "symbol": "都",
        "reading": "dōu",
        "meaning": "semuanya",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "都"
      }
    ]
  },
  "zh-hsk1-u3-praktik-4-pilar": {
    "headline": "Menerapkan Dialog akrab & kelompok Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat dialog akrab & kelompok sebelum mulai kuis.",
    "items": [
      {
        "symbol": "吗",
        "reading": "ma (netral)",
        "meaning": "apakah (tanya Ya/Tidak)",
        "mnemonic": "Tempelkan di ujung kalimat berita apa pun.",
        "speakText": "吗"
      },
      {
        "symbol": "呢",
        "reading": "ne (netral)",
        "meaning": "bagaimana dengan...?",
        "mnemonic": "Membantu bertanya balik secara ringkas.",
        "speakText": "呢"
      },
      {
        "symbol": "我们",
        "reading": "wǒmen",
        "meaning": "kami / kita",
        "mnemonic": "Tambahan 们 menandakan jamak manusia.",
        "speakText": "我们"
      },
      {
        "symbol": "你们",
        "reading": "nǐmen",
        "meaning": "kalian",
        "mnemonic": "Merujuk dua orang atau lebih di hadapan kita.",
        "speakText": "你们"
      },
      {
        "symbol": "他们",
        "reading": "tāmen",
        "meaning": "mereka",
        "mnemonic": "Dipakai untuk kelompok campuran maupun laki-laki.",
        "speakText": "他们"
      },
      {
        "symbol": "都",
        "reading": "dōu",
        "meaning": "semuanya",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "都"
      }
    ]
  },
  "zh-hsk1-u4-kosakata": {
    "headline": "Mengenal Kosakata Siapa & asal-usul",
    "subtitle": "Kuasai kosakata & pola kalimat siapa & asal-usul sebelum mulai kuis.",
    "items": [
      {
        "symbol": "谁",
        "reading": "shéi",
        "meaning": "siapa",
        "mnemonic": "Menanyakan identitas seseorang.",
        "speakText": "谁"
      },
      {
        "symbol": "哪",
        "reading": "nǎ",
        "meaning": "mana",
        "mnemonic": "Memakai radikal mulut 口 dan Nada 3.",
        "speakText": "哪"
      },
      {
        "symbol": "那",
        "reading": "nà",
        "meaning": "itu",
        "mnemonic": "Jangan tertukar dengan 哪 — 那 tidak memakai kotak 口.",
        "speakText": "那"
      },
      {
        "symbol": "这",
        "reading": "zhè",
        "meaning": "ini",
        "mnemonic": "Menunjuk benda atau orang di dekat kita.",
        "speakText": "这"
      },
      {
        "symbol": "汉语",
        "reading": "Hànyǔ",
        "meaning": "bahasa Mandarin",
        "mnemonic": "Bahasa lisan resmi suku Han / Mandarin.",
        "speakText": "汉语"
      },
      {
        "symbol": "火",
        "reading": "huǒ",
        "meaning": "Hanzi dasar: api (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "火"
      }
    ]
  },
  "zh-hsk1-u4-pola-kalimat": {
    "headline": "Merangkai Kalimat Siapa & asal-usul",
    "subtitle": "Kuasai kosakata & pola kalimat siapa & asal-usul sebelum mulai kuis.",
    "items": [
      {
        "symbol": "那",
        "reading": "nà",
        "meaning": "itu",
        "mnemonic": "Jangan tertukar dengan 哪 — 那 tidak memakai kotak 口.",
        "speakText": "那"
      },
      {
        "symbol": "这",
        "reading": "zhè",
        "meaning": "ini",
        "mnemonic": "Menunjuk benda atau orang di dekat kita.",
        "speakText": "这"
      },
      {
        "symbol": "汉语",
        "reading": "Hànyǔ",
        "meaning": "bahasa Mandarin",
        "mnemonic": "Bahasa lisan resmi suku Han / Mandarin.",
        "speakText": "汉语"
      },
      {
        "symbol": "先生",
        "reading": "xiānsheng",
        "meaning": "Tuan / Bapak / suami",
        "mnemonic": "Sapaan sopan untuk pria dewasa.",
        "speakText": "先生"
      },
      {
        "symbol": "小姐",
        "reading": "xiǎojie",
        "meaning": "Nona / Mbak",
        "mnemonic": "Sapaan sopan untuk wanita muda atau marga + 小姐.",
        "speakText": "小姐"
      },
      {
        "symbol": "木",
        "reading": "mù",
        "meaning": "Hanzi dasar: kayu (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "木"
      }
    ]
  },
  "zh-hsk1-u4-kontras": {
    "headline": "Membedakan Nuansa Siapa & asal-usul",
    "subtitle": "Kuasai kosakata & pola kalimat siapa & asal-usul sebelum mulai kuis.",
    "items": [
      {
        "symbol": "汉语",
        "reading": "Hànyǔ",
        "meaning": "bahasa Mandarin",
        "mnemonic": "Bahasa lisan resmi suku Han / Mandarin.",
        "speakText": "汉语"
      },
      {
        "symbol": "先生",
        "reading": "xiānsheng",
        "meaning": "Tuan / Bapak / suami",
        "mnemonic": "Sapaan sopan untuk pria dewasa.",
        "speakText": "先生"
      },
      {
        "symbol": "小姐",
        "reading": "xiǎojie",
        "meaning": "Nona / Mbak",
        "mnemonic": "Sapaan sopan untuk wanita muda atau marga + 小姐.",
        "speakText": "小姐"
      },
      {
        "symbol": "说话",
        "reading": "shuōhuà",
        "meaning": "berbicara",
        "mnemonic": "Mengungkapkan kata secara lisan.",
        "speakText": "说话"
      },
      {
        "symbol": "高兴",
        "reading": "gāoxìng",
        "meaning": "senang / gembira",
        "mnemonic": "Ungkapan perasaan senang bertemu orang baru.",
        "speakText": "高兴"
      },
      {
        "symbol": "田",
        "reading": "tián",
        "meaning": "Hanzi dasar: sawah (5 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 5 tarikan.",
        "speakText": "田"
      }
    ]
  },
  "zh-hsk1-u4-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Siapa & asal-usul",
    "subtitle": "Kuasai kosakata & pola kalimat siapa & asal-usul sebelum mulai kuis.",
    "items": [
      {
        "symbol": "先生",
        "reading": "xiānsheng",
        "meaning": "Tuan / Bapak / suami",
        "mnemonic": "Sapaan sopan untuk pria dewasa.",
        "speakText": "先生"
      },
      {
        "symbol": "小姐",
        "reading": "xiǎojie",
        "meaning": "Nona / Mbak",
        "mnemonic": "Sapaan sopan untuk wanita muda atau marga + 小姐.",
        "speakText": "小姐"
      },
      {
        "symbol": "说话",
        "reading": "shuōhuà",
        "meaning": "berbicara",
        "mnemonic": "Mengungkapkan kata secara lisan.",
        "speakText": "说话"
      },
      {
        "symbol": "高兴",
        "reading": "gāoxìng",
        "meaning": "senang / gembira",
        "mnemonic": "Ungkapan perasaan senang bertemu orang baru.",
        "speakText": "高兴"
      },
      {
        "symbol": "大家",
        "reading": "dàjiā",
        "meaning": "semuanya / hadirin",
        "mnemonic": "Menyapa sekelompok orang sekaligus.",
        "speakText": "大家"
      },
      {
        "symbol": "谁",
        "reading": "shéi",
        "meaning": "siapa",
        "mnemonic": "Menanyakan identitas seseorang.",
        "speakText": "谁"
      }
    ]
  },
  "zh-hsk1-u4-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Siapa & asal-usul",
    "subtitle": "Kuasai kosakata & pola kalimat siapa & asal-usul sebelum mulai kuis.",
    "items": [
      {
        "symbol": "哪",
        "reading": "nǎ",
        "meaning": "mana",
        "mnemonic": "Memakai radikal mulut 口 dan Nada 3.",
        "speakText": "哪"
      },
      {
        "symbol": "那",
        "reading": "nà",
        "meaning": "itu",
        "mnemonic": "Jangan tertukar dengan 哪 — 那 tidak memakai kotak 口.",
        "speakText": "那"
      },
      {
        "symbol": "这",
        "reading": "zhè",
        "meaning": "ini",
        "mnemonic": "Menunjuk benda atau orang di dekat kita.",
        "speakText": "这"
      },
      {
        "symbol": "汉语",
        "reading": "Hànyǔ",
        "meaning": "bahasa Mandarin",
        "mnemonic": "Bahasa lisan resmi suku Han / Mandarin.",
        "speakText": "汉语"
      },
      {
        "symbol": "先生",
        "reading": "xiānsheng",
        "meaning": "Tuan / Bapak / suami",
        "mnemonic": "Sapaan sopan untuk pria dewasa.",
        "speakText": "先生"
      }
    ]
  },
  "zh-hsk1-u4-praktik-4-pilar": {
    "headline": "Menerapkan Siapa & asal-usul Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat siapa & asal-usul sebelum mulai kuis.",
    "items": [
      {
        "symbol": "谁",
        "reading": "shéi",
        "meaning": "siapa",
        "mnemonic": "Menanyakan identitas seseorang.",
        "speakText": "谁"
      },
      {
        "symbol": "哪",
        "reading": "nǎ",
        "meaning": "mana",
        "mnemonic": "Memakai radikal mulut 口 dan Nada 3.",
        "speakText": "哪"
      },
      {
        "symbol": "那",
        "reading": "nà",
        "meaning": "itu",
        "mnemonic": "Jangan tertukar dengan 哪 — 那 tidak memakai kotak 口.",
        "speakText": "那"
      },
      {
        "symbol": "这",
        "reading": "zhè",
        "meaning": "ini",
        "mnemonic": "Menunjuk benda atau orang di dekat kita.",
        "speakText": "这"
      },
      {
        "symbol": "汉语",
        "reading": "Hànyǔ",
        "meaning": "bahasa Mandarin",
        "mnemonic": "Bahasa lisan resmi suku Han / Mandarin.",
        "speakText": "汉语"
      },
      {
        "symbol": "先生",
        "reading": "xiānsheng",
        "meaning": "Tuan / Bapak / suami",
        "mnemonic": "Sapaan sopan untuk pria dewasa.",
        "speakText": "先生"
      }
    ]
  },
  "zh-hsk1-u5-kosakata": {
    "headline": "Mengenal Kosakata Barang pribadi & milik siapa",
    "subtitle": "Kuasai kosakata & pola kalimat barang pribadi & milik siapa sebelum mulai kuis.",
    "items": [
      {
        "symbol": "的",
        "reading": "de (netral)",
        "meaning": "penghubung milik / sifat",
        "mnemonic": "Pemilik selalu ditaruh di depan kata benda.",
        "speakText": "的"
      },
      {
        "symbol": "书",
        "reading": "shū",
        "meaning": "buku",
        "mnemonic": "Bentuk sederhana dari aksara klasik 书.",
        "speakText": "书"
      },
      {
        "symbol": "手机",
        "reading": "shǒujī",
        "meaning": "ponsel / HP",
        "mnemonic": "Gabungan 手 (tangan) + 机 (mesin).",
        "speakText": "手机"
      },
      {
        "symbol": "杯子",
        "reading": "bēizi",
        "meaning": "gelas / cangkir",
        "mnemonic": "Pakai radikal kayu 木 di sisi kiri.",
        "speakText": "杯子"
      },
      {
        "symbol": "电脑",
        "reading": "diànnǎo",
        "meaning": "komputer / laptop",
        "mnemonic": "Secara harfiah 'otak listrik' (电 + 脑).",
        "speakText": "电脑"
      }
    ]
  },
  "zh-hsk1-u5-pola-kalimat": {
    "headline": "Merangkai Kalimat Barang pribadi & milik siapa",
    "subtitle": "Kuasai kosakata & pola kalimat barang pribadi & milik siapa sebelum mulai kuis.",
    "items": [
      {
        "symbol": "手机",
        "reading": "shǒujī",
        "meaning": "ponsel / HP",
        "mnemonic": "Gabungan 手 (tangan) + 机 (mesin).",
        "speakText": "手机"
      },
      {
        "symbol": "杯子",
        "reading": "bēizi",
        "meaning": "gelas / cangkir",
        "mnemonic": "Pakai radikal kayu 木 di sisi kiri.",
        "speakText": "杯子"
      },
      {
        "symbol": "电脑",
        "reading": "diànnǎo",
        "meaning": "komputer / laptop",
        "mnemonic": "Secara harfiah 'otak listrik' (电 + 脑).",
        "speakText": "电脑"
      },
      {
        "symbol": "桌子",
        "reading": "zhuōzi",
        "meaning": "meja",
        "mnemonic": "Memakai akhiran -子 bernada netral.",
        "speakText": "桌子"
      },
      {
        "symbol": "椅子",
        "reading": "yǐzi",
        "meaning": "kursi",
        "mnemonic": "Pasangan alami dari kata 桌子.",
        "speakText": "椅子"
      },
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "Hanzi dasar: pintu (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "门"
      }
    ]
  },
  "zh-hsk1-u5-kontras": {
    "headline": "Membedakan Nuansa Barang pribadi & milik siapa",
    "subtitle": "Kuasai kosakata & pola kalimat barang pribadi & milik siapa sebelum mulai kuis.",
    "items": [
      {
        "symbol": "电脑",
        "reading": "diànnǎo",
        "meaning": "komputer / laptop",
        "mnemonic": "Secara harfiah 'otak listrik' (电 + 脑).",
        "speakText": "电脑"
      },
      {
        "symbol": "桌子",
        "reading": "zhuōzi",
        "meaning": "meja",
        "mnemonic": "Memakai akhiran -子 bernada netral.",
        "speakText": "桌子"
      },
      {
        "symbol": "椅子",
        "reading": "yǐzi",
        "meaning": "kursi",
        "mnemonic": "Pasangan alami dari kata 桌子.",
        "speakText": "椅子"
      },
      {
        "symbol": "东西",
        "reading": "dōngxi",
        "meaning": "barang / benda",
        "mnemonic": "Gabungan Timur-Barat yang berarti barang fisik.",
        "speakText": "东西"
      },
      {
        "symbol": "书包",
        "reading": "shūbāo",
        "meaning": "tas sekolah",
        "mnemonic": "Gabungan 书 (buku) + 包 (tas).",
        "speakText": "书包"
      },
      {
        "symbol": "车",
        "reading": "chē",
        "meaning": "Hanzi dasar: kendaraan (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "车"
      }
    ]
  },
  "zh-hsk1-u5-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Barang pribadi & milik siapa",
    "subtitle": "Kuasai kosakata & pola kalimat barang pribadi & milik siapa sebelum mulai kuis.",
    "items": [
      {
        "symbol": "桌子",
        "reading": "zhuōzi",
        "meaning": "meja",
        "mnemonic": "Memakai akhiran -子 bernada netral.",
        "speakText": "桌子"
      },
      {
        "symbol": "椅子",
        "reading": "yǐzi",
        "meaning": "kursi",
        "mnemonic": "Pasangan alami dari kata 桌子.",
        "speakText": "椅子"
      },
      {
        "symbol": "东西",
        "reading": "dōngxi",
        "meaning": "barang / benda",
        "mnemonic": "Gabungan Timur-Barat yang berarti barang fisik.",
        "speakText": "东西"
      },
      {
        "symbol": "书包",
        "reading": "shūbāo",
        "meaning": "tas sekolah",
        "mnemonic": "Gabungan 书 (buku) + 包 (tas).",
        "speakText": "书包"
      },
      {
        "symbol": "衣服",
        "reading": "yīfu",
        "meaning": "pakaian / baju",
        "mnemonic": "Benda sandang harian.",
        "speakText": "衣服"
      },
      {
        "symbol": "的",
        "reading": "de (netral)",
        "meaning": "penghubung milik / sifat",
        "mnemonic": "Pemilik selalu ditaruh di depan kata benda.",
        "speakText": "的"
      }
    ]
  },
  "zh-hsk1-u5-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Barang pribadi & milik",
    "subtitle": "Kuasai kosakata & pola kalimat barang pribadi & milik siapa sebelum mulai kuis.",
    "items": [
      {
        "symbol": "书",
        "reading": "shū",
        "meaning": "buku",
        "mnemonic": "Bentuk sederhana dari aksara klasik 书.",
        "speakText": "书"
      },
      {
        "symbol": "手机",
        "reading": "shǒujī",
        "meaning": "ponsel / HP",
        "mnemonic": "Gabungan 手 (tangan) + 机 (mesin).",
        "speakText": "手机"
      },
      {
        "symbol": "杯子",
        "reading": "bēizi",
        "meaning": "gelas / cangkir",
        "mnemonic": "Pakai radikal kayu 木 di sisi kiri.",
        "speakText": "杯子"
      },
      {
        "symbol": "电脑",
        "reading": "diànnǎo",
        "meaning": "komputer / laptop",
        "mnemonic": "Secara harfiah 'otak listrik' (电 + 脑).",
        "speakText": "电脑"
      },
      {
        "symbol": "桌子",
        "reading": "zhuōzi",
        "meaning": "meja",
        "mnemonic": "Memakai akhiran -子 bernada netral.",
        "speakText": "桌子"
      }
    ]
  },
  "zh-hsk1-u5-praktik-4-pilar": {
    "headline": "Menerapkan Barang pribadi & milik siapa Sehar",
    "subtitle": "Kuasai kosakata & pola kalimat barang pribadi & milik siapa sebelum mulai kuis.",
    "items": [
      {
        "symbol": "的",
        "reading": "de (netral)",
        "meaning": "penghubung milik / sifat",
        "mnemonic": "Pemilik selalu ditaruh di depan kata benda.",
        "speakText": "的"
      },
      {
        "symbol": "书",
        "reading": "shū",
        "meaning": "buku",
        "mnemonic": "Bentuk sederhana dari aksara klasik 书.",
        "speakText": "书"
      },
      {
        "symbol": "手机",
        "reading": "shǒujī",
        "meaning": "ponsel / HP",
        "mnemonic": "Gabungan 手 (tangan) + 机 (mesin).",
        "speakText": "手机"
      },
      {
        "symbol": "杯子",
        "reading": "bēizi",
        "meaning": "gelas / cangkir",
        "mnemonic": "Pakai radikal kayu 木 di sisi kiri.",
        "speakText": "杯子"
      },
      {
        "symbol": "电脑",
        "reading": "diànnǎo",
        "meaning": "komputer / laptop",
        "mnemonic": "Secara harfiah 'otak listrik' (电 + 脑).",
        "speakText": "电脑"
      },
      {
        "symbol": "桌子",
        "reading": "zhuōzi",
        "meaning": "meja",
        "mnemonic": "Memakai akhiran -子 bernada netral.",
        "speakText": "桌子"
      }
    ]
  },
  "zh-hsk1-u6-kosakata": {
    "headline": "Mengenal Kosakata Angka, satuan & umur",
    "subtitle": "Kuasai kosakata & pola kalimat angka, satuan & umur sebelum mulai kuis.",
    "items": [
      {
        "symbol": "两",
        "reading": "liǎng",
        "meaning": "dua (untuk jumlah benda)",
        "mnemonic": "Wajib dipakai sebelum kata satuan seperti 两个.",
        "speakText": "两"
      },
      {
        "symbol": "个",
        "reading": "gè / ge",
        "meaning": "kata satuan umum",
        "mnemonic": "Satuan paling sering di Mandarin untuk orang & benda umum.",
        "speakText": "个"
      },
      {
        "symbol": "本",
        "reading": "běn",
        "meaning": "satuan buku / majalah",
        "mnemonic": "Khusus dipakai saat menghitung buku & kamus.",
        "speakText": "本"
      },
      {
        "symbol": "几",
        "reading": "jǐ",
        "meaning": "berapa (perkiraan <10)",
        "mnemonic": "Dipakai di 几岁 atau 几点.",
        "speakText": "几"
      },
      {
        "symbol": "多少",
        "reading": "duōshao",
        "meaning": "berapa banyak (>10)",
        "mnemonic": "Tidak perlu diikuti kata satuan 个 jika bebas.",
        "speakText": "多少"
      },
      {
        "symbol": "二",
        "reading": "èr",
        "meaning": "Hanzi dasar: dua (2 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 2 tarikan.",
        "speakText": "二"
      }
    ]
  },
  "zh-hsk1-u6-pola-kalimat": {
    "headline": "Merangkai Kalimat Angka, satuan & umur",
    "subtitle": "Kuasai kosakata & pola kalimat angka, satuan & umur sebelum mulai kuis.",
    "items": [
      {
        "symbol": "本",
        "reading": "běn",
        "meaning": "satuan buku / majalah",
        "mnemonic": "Khusus dipakai saat menghitung buku & kamus.",
        "speakText": "本"
      },
      {
        "symbol": "几",
        "reading": "jǐ",
        "meaning": "berapa (perkiraan <10)",
        "mnemonic": "Dipakai di 几岁 atau 几点.",
        "speakText": "几"
      },
      {
        "symbol": "多少",
        "reading": "duōshao",
        "meaning": "berapa banyak (>10)",
        "mnemonic": "Tidak perlu diikuti kata satuan 个 jika bebas.",
        "speakText": "多少"
      },
      {
        "symbol": "岁",
        "reading": "suì",
        "meaning": "tahun (usia)",
        "mnemonic": "Selalu ditempel setelah angka usia.",
        "speakText": "岁"
      },
      {
        "symbol": "零",
        "reading": "líng",
        "meaning": "nol (0)",
        "mnemonic": "Sering dipakai di nomor HP dan jam lewat.",
        "speakText": "零"
      },
      {
        "symbol": "四",
        "reading": "sì",
        "meaning": "Hanzi dasar: empat (5 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 5 tarikan.",
        "speakText": "四"
      }
    ]
  },
  "zh-hsk1-u6-kontras": {
    "headline": "Membedakan Nuansa Angka, satuan & umur",
    "subtitle": "Kuasai kosakata & pola kalimat angka, satuan & umur sebelum mulai kuis.",
    "items": [
      {
        "symbol": "多少",
        "reading": "duōshao",
        "meaning": "berapa banyak (>10)",
        "mnemonic": "Tidak perlu diikuti kata satuan 个 jika bebas.",
        "speakText": "多少"
      },
      {
        "symbol": "岁",
        "reading": "suì",
        "meaning": "tahun (usia)",
        "mnemonic": "Selalu ditempel setelah angka usia.",
        "speakText": "岁"
      },
      {
        "symbol": "零",
        "reading": "líng",
        "meaning": "nol (0)",
        "mnemonic": "Sering dipakai di nomor HP dan jam lewat.",
        "speakText": "零"
      },
      {
        "symbol": "百",
        "reading": "bǎi",
        "meaning": "ratus (100)",
        "mnemonic": "Membentuk angka ratusan seperti 一百.",
        "speakText": "百"
      },
      {
        "symbol": "今年",
        "reading": "jīnnián",
        "meaning": "tahun ini",
        "mnemonic": "Dipakai bersama menanyakan usia.",
        "speakText": "今年"
      },
      {
        "symbol": "五",
        "reading": "wǔ",
        "meaning": "Hanzi dasar: lima (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "五"
      }
    ]
  },
  "zh-hsk1-u6-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Angka, satuan & umur",
    "subtitle": "Kuasai kosakata & pola kalimat angka, satuan & umur sebelum mulai kuis.",
    "items": [
      {
        "symbol": "岁",
        "reading": "suì",
        "meaning": "tahun (usia)",
        "mnemonic": "Selalu ditempel setelah angka usia.",
        "speakText": "岁"
      },
      {
        "symbol": "零",
        "reading": "líng",
        "meaning": "nol (0)",
        "mnemonic": "Sering dipakai di nomor HP dan jam lewat.",
        "speakText": "零"
      },
      {
        "symbol": "百",
        "reading": "bǎi",
        "meaning": "ratus (100)",
        "mnemonic": "Membentuk angka ratusan seperti 一百.",
        "speakText": "百"
      },
      {
        "symbol": "今年",
        "reading": "jīnnián",
        "meaning": "tahun ini",
        "mnemonic": "Dipakai bersama menanyakan usia.",
        "speakText": "今年"
      },
      {
        "symbol": "多大",
        "reading": "duō dà",
        "meaning": "berapa umur (sopan)",
        "mnemonic": "Menanyakan usia remaja atau dewasa.",
        "speakText": "多大"
      },
      {
        "symbol": "两",
        "reading": "liǎng",
        "meaning": "dua (untuk jumlah benda)",
        "mnemonic": "Wajib dipakai sebelum kata satuan seperti 两个.",
        "speakText": "两"
      }
    ]
  },
  "zh-hsk1-u6-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Angka, satuan & umur",
    "subtitle": "Kuasai kosakata & pola kalimat angka, satuan & umur sebelum mulai kuis.",
    "items": [
      {
        "symbol": "个",
        "reading": "gè / ge",
        "meaning": "kata satuan umum",
        "mnemonic": "Satuan paling sering di Mandarin untuk orang & benda umum.",
        "speakText": "个"
      },
      {
        "symbol": "本",
        "reading": "běn",
        "meaning": "satuan buku / majalah",
        "mnemonic": "Khusus dipakai saat menghitung buku & kamus.",
        "speakText": "本"
      },
      {
        "symbol": "几",
        "reading": "jǐ",
        "meaning": "berapa (perkiraan <10)",
        "mnemonic": "Dipakai di 几岁 atau 几点.",
        "speakText": "几"
      },
      {
        "symbol": "多少",
        "reading": "duōshao",
        "meaning": "berapa banyak (>10)",
        "mnemonic": "Tidak perlu diikuti kata satuan 个 jika bebas.",
        "speakText": "多少"
      },
      {
        "symbol": "岁",
        "reading": "suì",
        "meaning": "tahun (usia)",
        "mnemonic": "Selalu ditempel setelah angka usia.",
        "speakText": "岁"
      }
    ]
  },
  "zh-hsk1-u6-praktik-4-pilar": {
    "headline": "Menerapkan Angka, satuan & umur Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat angka, satuan & umur sebelum mulai kuis.",
    "items": [
      {
        "symbol": "两",
        "reading": "liǎng",
        "meaning": "dua (untuk jumlah benda)",
        "mnemonic": "Wajib dipakai sebelum kata satuan seperti 两个.",
        "speakText": "两"
      },
      {
        "symbol": "个",
        "reading": "gè / ge",
        "meaning": "kata satuan umum",
        "mnemonic": "Satuan paling sering di Mandarin untuk orang & benda umum.",
        "speakText": "个"
      },
      {
        "symbol": "本",
        "reading": "běn",
        "meaning": "satuan buku / majalah",
        "mnemonic": "Khusus dipakai saat menghitung buku & kamus.",
        "speakText": "本"
      },
      {
        "symbol": "几",
        "reading": "jǐ",
        "meaning": "berapa (perkiraan <10)",
        "mnemonic": "Dipakai di 几岁 atau 几点.",
        "speakText": "几"
      },
      {
        "symbol": "多少",
        "reading": "duōshao",
        "meaning": "berapa banyak (>10)",
        "mnemonic": "Tidak perlu diikuti kata satuan 个 jika bebas.",
        "speakText": "多少"
      },
      {
        "symbol": "岁",
        "reading": "suì",
        "meaning": "tahun (usia)",
        "mnemonic": "Selalu ditempel setelah angka usia.",
        "speakText": "岁"
      }
    ]
  },
  "zh-hsk1-u7-kosakata": {
    "headline": "Mengenal Kosakata Deskripsi & kesan",
    "subtitle": "Kuasai kosakata & pola kalimat deskripsi & kesan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "很",
        "reading": "hěn",
        "meaning": "sangat (jembatan kata sifat)",
        "mnemonic": "Wajib dipasang sebelum kata sifat di kalimat positif netral.",
        "speakText": "很"
      },
      {
        "symbol": "大",
        "reading": "dà",
        "meaning": "besar",
        "mnemonic": "Lawan kata dari 小.",
        "speakText": "大"
      },
      {
        "symbol": "小",
        "reading": "xiǎo",
        "meaning": "kecil",
        "mnemonic": "Juga bisa dipakai sebagai panggilan akrab ke anak.",
        "speakText": "小"
      },
      {
        "symbol": "太",
        "reading": "tài",
        "meaning": "terlalu / amat",
        "mnemonic": "Sering berpasangan dengan 了 di akhir: 太...了!",
        "speakText": "太"
      },
      {
        "symbol": "漂亮",
        "reading": "piàoliang",
        "meaning": "cantik / indah / rapi",
        "mnemonic": "Untuk benda, pakaian, pemandangan, maupun orang.",
        "speakText": "漂亮"
      },
      {
        "symbol": "八",
        "reading": "bā",
        "meaning": "Hanzi dasar: delapan (2 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 2 tarikan.",
        "speakText": "八"
      }
    ]
  },
  "zh-hsk1-u7-pola-kalimat": {
    "headline": "Merangkai Kalimat Deskripsi & kesan",
    "subtitle": "Kuasai kosakata & pola kalimat deskripsi & kesan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "小",
        "reading": "xiǎo",
        "meaning": "kecil",
        "mnemonic": "Juga bisa dipakai sebagai panggilan akrab ke anak.",
        "speakText": "小"
      },
      {
        "symbol": "太",
        "reading": "tài",
        "meaning": "terlalu / amat",
        "mnemonic": "Sering berpasangan dengan 了 di akhir: 太...了!",
        "speakText": "太"
      },
      {
        "symbol": "漂亮",
        "reading": "piàoliang",
        "meaning": "cantik / indah / rapi",
        "mnemonic": "Untuk benda, pakaian, pemandangan, maupun orang.",
        "speakText": "漂亮"
      },
      {
        "symbol": "忙",
        "reading": "máng",
        "meaning": "sibuk",
        "mnemonic": "Kata sifat harian saat membahas kerja atau kuliah.",
        "speakText": "忙"
      },
      {
        "symbol": "贵",
        "reading": "guì",
        "meaning": "mahal / mulia",
        "mnemonic": "Mendeskripsikan harga barang.",
        "speakText": "贵"
      },
      {
        "symbol": "九",
        "reading": "jiǔ",
        "meaning": "Hanzi dasar: sembilan (2 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 2 tarikan.",
        "speakText": "九"
      }
    ]
  },
  "zh-hsk1-u7-kontras": {
    "headline": "Membedakan Nuansa Deskripsi & kesan",
    "subtitle": "Kuasai kosakata & pola kalimat deskripsi & kesan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "漂亮",
        "reading": "piàoliang",
        "meaning": "cantik / indah / rapi",
        "mnemonic": "Untuk benda, pakaian, pemandangan, maupun orang.",
        "speakText": "漂亮"
      },
      {
        "symbol": "忙",
        "reading": "máng",
        "meaning": "sibuk",
        "mnemonic": "Kata sifat harian saat membahas kerja atau kuliah.",
        "speakText": "忙"
      },
      {
        "symbol": "贵",
        "reading": "guì",
        "meaning": "mahal / mulia",
        "mnemonic": "Mendeskripsikan harga barang.",
        "speakText": "贵"
      },
      {
        "symbol": "好吃",
        "reading": "hǎochī",
        "meaning": "enak / lezat (makanan)",
        "mnemonic": "Gabungan 好 + 吃.",
        "speakText": "好吃"
      },
      {
        "symbol": "好喝",
        "reading": "hǎohē",
        "meaning": "enak (minuman)",
        "mnemonic": "Khusus minuman memakai 喝, bukan 吃.",
        "speakText": "好喝"
      },
      {
        "symbol": "不",
        "reading": "bù",
        "meaning": "Hanzi dasar: tidak (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "不"
      }
    ]
  },
  "zh-hsk1-u7-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Deskripsi & kesan",
    "subtitle": "Kuasai kosakata & pola kalimat deskripsi & kesan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "忙",
        "reading": "máng",
        "meaning": "sibuk",
        "mnemonic": "Kata sifat harian saat membahas kerja atau kuliah.",
        "speakText": "忙"
      },
      {
        "symbol": "贵",
        "reading": "guì",
        "meaning": "mahal / mulia",
        "mnemonic": "Mendeskripsikan harga barang.",
        "speakText": "贵"
      },
      {
        "symbol": "好吃",
        "reading": "hǎochī",
        "meaning": "enak / lezat (makanan)",
        "mnemonic": "Gabungan 好 + 吃.",
        "speakText": "好吃"
      },
      {
        "symbol": "好喝",
        "reading": "hǎohē",
        "meaning": "enak (minuman)",
        "mnemonic": "Khusus minuman memakai 喝, bukan 吃.",
        "speakText": "好喝"
      },
      {
        "symbol": "真",
        "reading": "zhēn",
        "meaning": "sungguh / benar-benar",
        "mnemonic": "Penguat rasa kagum sebelum kata sifat.",
        "speakText": "真"
      },
      {
        "symbol": "很",
        "reading": "hěn",
        "meaning": "sangat (jembatan kata sifat)",
        "mnemonic": "Wajib dipasang sebelum kata sifat di kalimat positif netral.",
        "speakText": "很"
      }
    ]
  },
  "zh-hsk1-u7-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Deskripsi & kesan",
    "subtitle": "Kuasai kosakata & pola kalimat deskripsi & kesan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "大",
        "reading": "dà",
        "meaning": "besar",
        "mnemonic": "Lawan kata dari 小.",
        "speakText": "大"
      },
      {
        "symbol": "小",
        "reading": "xiǎo",
        "meaning": "kecil",
        "mnemonic": "Juga bisa dipakai sebagai panggilan akrab ke anak.",
        "speakText": "小"
      },
      {
        "symbol": "太",
        "reading": "tài",
        "meaning": "terlalu / amat",
        "mnemonic": "Sering berpasangan dengan 了 di akhir: 太...了!",
        "speakText": "太"
      },
      {
        "symbol": "漂亮",
        "reading": "piàoliang",
        "meaning": "cantik / indah / rapi",
        "mnemonic": "Untuk benda, pakaian, pemandangan, maupun orang.",
        "speakText": "漂亮"
      },
      {
        "symbol": "忙",
        "reading": "máng",
        "meaning": "sibuk",
        "mnemonic": "Kata sifat harian saat membahas kerja atau kuliah.",
        "speakText": "忙"
      }
    ]
  },
  "zh-hsk1-u7-praktik-4-pilar": {
    "headline": "Menerapkan Deskripsi & kesan Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat deskripsi & kesan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "很",
        "reading": "hěn",
        "meaning": "sangat (jembatan kata sifat)",
        "mnemonic": "Wajib dipasang sebelum kata sifat di kalimat positif netral.",
        "speakText": "很"
      },
      {
        "symbol": "大",
        "reading": "dà",
        "meaning": "besar",
        "mnemonic": "Lawan kata dari 小.",
        "speakText": "大"
      },
      {
        "symbol": "小",
        "reading": "xiǎo",
        "meaning": "kecil",
        "mnemonic": "Juga bisa dipakai sebagai panggilan akrab ke anak.",
        "speakText": "小"
      },
      {
        "symbol": "太",
        "reading": "tài",
        "meaning": "terlalu / amat",
        "mnemonic": "Sering berpasangan dengan 了 di akhir: 太...了!",
        "speakText": "太"
      },
      {
        "symbol": "漂亮",
        "reading": "piàoliang",
        "meaning": "cantik / indah / rapi",
        "mnemonic": "Untuk benda, pakaian, pemandangan, maupun orang.",
        "speakText": "漂亮"
      },
      {
        "symbol": "忙",
        "reading": "máng",
        "meaning": "sibuk",
        "mnemonic": "Kata sifat harian saat membahas kerja atau kuliah.",
        "speakText": "忙"
      }
    ]
  },
  "zh-hsk1-u8-kosakata": {
    "headline": "Mengenal Kosakata Keluarga & kepemilikan",
    "subtitle": "Kuasai kosakata & pola kalimat keluarga & kepemilikan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "家",
        "reading": "jiā",
        "meaning": "rumah / keluarga",
        "mnemonic": "Atap 宀 menaungi keluarga di bawahnya.",
        "speakText": "家"
      },
      {
        "symbol": "有",
        "reading": "yǒu",
        "meaning": "mempunyai / ada",
        "mnemonic": "Bentuk negatifnya wajib memakai 没有.",
        "speakText": "有"
      },
      {
        "symbol": "没有",
        "reading": "méiyǒu",
        "meaning": "tidak punya / tidak ada",
        "mnemonic": "Satu-satunya penyangkalan resmi untuk 有.",
        "speakText": "没有"
      },
      {
        "symbol": "爸爸",
        "reading": "bàba",
        "meaning": "ayah",
        "mnemonic": "Kata ganti akrab untuk ayah.",
        "speakText": "爸爸"
      },
      {
        "symbol": "妈妈",
        "reading": "māma",
        "meaning": "ibu",
        "mnemonic": "Memakai radikal perempuan 女 di kiri.",
        "speakText": "妈妈"
      },
      {
        "symbol": "万",
        "reading": "wàn",
        "meaning": "Hanzi dasar: sepuluh ribu (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "万"
      }
    ]
  },
  "zh-hsk1-u8-pola-kalimat": {
    "headline": "Merangkai Kalimat Keluarga & kepemilikan",
    "subtitle": "Kuasai kosakata & pola kalimat keluarga & kepemilikan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "没有",
        "reading": "méiyǒu",
        "meaning": "tidak punya / tidak ada",
        "mnemonic": "Satu-satunya penyangkalan resmi untuk 有.",
        "speakText": "没有"
      },
      {
        "symbol": "爸爸",
        "reading": "bàba",
        "meaning": "ayah",
        "mnemonic": "Kata ganti akrab untuk ayah.",
        "speakText": "爸爸"
      },
      {
        "symbol": "妈妈",
        "reading": "māma",
        "meaning": "ibu",
        "mnemonic": "Memakai radikal perempuan 女 di kiri.",
        "speakText": "妈妈"
      },
      {
        "symbol": "哥哥",
        "reading": "gēge",
        "meaning": "kakak laki-laki",
        "mnemonic": "Sapaan saudara laki-laki lebih tua.",
        "speakText": "哥哥"
      },
      {
        "symbol": "姐姐",
        "reading": "jiějie",
        "meaning": "kakak perempuan",
        "mnemonic": "Sapaan saudara perempuan lebih tua.",
        "speakText": "姐姐"
      },
      {
        "symbol": "方",
        "reading": "fāng",
        "meaning": "Hanzi dasar: arah (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "方"
      }
    ]
  },
  "zh-hsk1-u8-kontras": {
    "headline": "Membedakan Nuansa Keluarga & kepemilikan",
    "subtitle": "Kuasai kosakata & pola kalimat keluarga & kepemilikan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "妈妈",
        "reading": "māma",
        "meaning": "ibu",
        "mnemonic": "Memakai radikal perempuan 女 di kiri.",
        "speakText": "妈妈"
      },
      {
        "symbol": "哥哥",
        "reading": "gēge",
        "meaning": "kakak laki-laki",
        "mnemonic": "Sapaan saudara laki-laki lebih tua.",
        "speakText": "哥哥"
      },
      {
        "symbol": "姐姐",
        "reading": "jiějie",
        "meaning": "kakak perempuan",
        "mnemonic": "Sapaan saudara perempuan lebih tua.",
        "speakText": "姐姐"
      },
      {
        "symbol": "弟弟",
        "reading": "dìdi",
        "meaning": "adik laki-laki",
        "mnemonic": "Saudara laki-laki yang lebih muda.",
        "speakText": "弟弟"
      },
      {
        "symbol": "妹妹",
        "reading": "mèimei",
        "meaning": "adik perempuan",
        "mnemonic": "Saudara perempuan lebih muda.",
        "speakText": "妹妹"
      },
      {
        "symbol": "右",
        "reading": "yòu",
        "meaning": "Hanzi dasar: kanan (5 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 5 tarikan.",
        "speakText": "右"
      }
    ]
  },
  "zh-hsk1-u8-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Keluarga & kepemilikan",
    "subtitle": "Kuasai kosakata & pola kalimat keluarga & kepemilikan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "哥哥",
        "reading": "gēge",
        "meaning": "kakak laki-laki",
        "mnemonic": "Sapaan saudara laki-laki lebih tua.",
        "speakText": "哥哥"
      },
      {
        "symbol": "姐姐",
        "reading": "jiějie",
        "meaning": "kakak perempuan",
        "mnemonic": "Sapaan saudara perempuan lebih tua.",
        "speakText": "姐姐"
      },
      {
        "symbol": "弟弟",
        "reading": "dìdi",
        "meaning": "adik laki-laki",
        "mnemonic": "Saudara laki-laki yang lebih muda.",
        "speakText": "弟弟"
      },
      {
        "symbol": "妹妹",
        "reading": "mèimei",
        "meaning": "adik perempuan",
        "mnemonic": "Saudara perempuan lebih muda.",
        "speakText": "妹妹"
      },
      {
        "symbol": "女儿",
        "reading": "nǚér",
        "meaning": "anak perempuan",
        "mnemonic": "Pasangan dengan 儿子 (anak laki-laki).",
        "speakText": "女儿"
      },
      {
        "symbol": "家",
        "reading": "jiā",
        "meaning": "rumah / keluarga",
        "mnemonic": "Atap 宀 menaungi keluarga di bawahnya.",
        "speakText": "家"
      }
    ]
  },
  "zh-hsk1-u8-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Keluarga & kepemilikan",
    "subtitle": "Kuasai kosakata & pola kalimat keluarga & kepemilikan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "有",
        "reading": "yǒu",
        "meaning": "mempunyai / ada",
        "mnemonic": "Bentuk negatifnya wajib memakai 没有.",
        "speakText": "有"
      },
      {
        "symbol": "没有",
        "reading": "méiyǒu",
        "meaning": "tidak punya / tidak ada",
        "mnemonic": "Satu-satunya penyangkalan resmi untuk 有.",
        "speakText": "没有"
      },
      {
        "symbol": "爸爸",
        "reading": "bàba",
        "meaning": "ayah",
        "mnemonic": "Kata ganti akrab untuk ayah.",
        "speakText": "爸爸"
      },
      {
        "symbol": "妈妈",
        "reading": "māma",
        "meaning": "ibu",
        "mnemonic": "Memakai radikal perempuan 女 di kiri.",
        "speakText": "妈妈"
      },
      {
        "symbol": "哥哥",
        "reading": "gēge",
        "meaning": "kakak laki-laki",
        "mnemonic": "Sapaan saudara laki-laki lebih tua.",
        "speakText": "哥哥"
      }
    ]
  },
  "zh-hsk1-u8-praktik-4-pilar": {
    "headline": "Menerapkan Keluarga & kepemilikan Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat keluarga & kepemilikan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "家",
        "reading": "jiā",
        "meaning": "rumah / keluarga",
        "mnemonic": "Atap 宀 menaungi keluarga di bawahnya.",
        "speakText": "家"
      },
      {
        "symbol": "有",
        "reading": "yǒu",
        "meaning": "mempunyai / ada",
        "mnemonic": "Bentuk negatifnya wajib memakai 没有.",
        "speakText": "有"
      },
      {
        "symbol": "没有",
        "reading": "méiyǒu",
        "meaning": "tidak punya / tidak ada",
        "mnemonic": "Satu-satunya penyangkalan resmi untuk 有.",
        "speakText": "没有"
      },
      {
        "symbol": "爸爸",
        "reading": "bàba",
        "meaning": "ayah",
        "mnemonic": "Kata ganti akrab untuk ayah.",
        "speakText": "爸爸"
      },
      {
        "symbol": "妈妈",
        "reading": "māma",
        "meaning": "ibu",
        "mnemonic": "Memakai radikal perempuan 女 di kiri.",
        "speakText": "妈妈"
      },
      {
        "symbol": "哥哥",
        "reading": "gēge",
        "meaning": "kakak laki-laki",
        "mnemonic": "Sapaan saudara laki-laki lebih tua.",
        "speakText": "哥哥"
      }
    ]
  },
  "zh-hsk1-u9-kosakata": {
    "headline": "Mengenal Kosakata Jam, hari & tanggal",
    "subtitle": "Kuasai kosakata & pola kalimat jam, hari & tanggal sebelum mulai kuis.",
    "items": [
      {
        "symbol": "现在",
        "reading": "xiànzài",
        "meaning": "sekarang",
        "mnemonic": "Membuka pertanyaan waktu saat ini.",
        "speakText": "现在"
      },
      {
        "symbol": "点",
        "reading": "diǎn",
        "meaning": "jam / pukul",
        "mnemonic": "Empat titik api di bawah menjadi penanda jam.",
        "speakText": "点"
      },
      {
        "symbol": "分",
        "reading": "fēn",
        "meaning": "menit",
        "mnemonic": "Mengikuti angka menit tepat setelah jam.",
        "speakText": "分"
      },
      {
        "symbol": "半",
        "reading": "bàn",
        "meaning": "setengah (30 menit)",
        "mnemonic": "Taruh setelah 点: 五点半.",
        "speakText": "半"
      },
      {
        "symbol": "今天",
        "reading": "jīntiān",
        "meaning": "hari ini",
        "mnemonic": "Gabungan 今 (kini) + 天 (hari).",
        "speakText": "今天"
      },
      {
        "symbol": "月",
        "reading": "yuè",
        "meaning": "Hanzi dasar: bulan (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "月"
      }
    ]
  },
  "zh-hsk1-u9-pola-kalimat": {
    "headline": "Merangkai Kalimat Jam, hari & tanggal",
    "subtitle": "Kuasai kosakata & pola kalimat jam, hari & tanggal sebelum mulai kuis.",
    "items": [
      {
        "symbol": "分",
        "reading": "fēn",
        "meaning": "menit",
        "mnemonic": "Mengikuti angka menit tepat setelah jam.",
        "speakText": "分"
      },
      {
        "symbol": "半",
        "reading": "bàn",
        "meaning": "setengah (30 menit)",
        "mnemonic": "Taruh setelah 点: 五点半.",
        "speakText": "半"
      },
      {
        "symbol": "今天",
        "reading": "jīntiān",
        "meaning": "hari ini",
        "mnemonic": "Gabungan 今 (kini) + 天 (hari).",
        "speakText": "今天"
      },
      {
        "symbol": "明天",
        "reading": "míngtiān",
        "meaning": "besok",
        "mnemonic": "Gabungan 明 (日+月 = terang) + 天.",
        "speakText": "明天"
      },
      {
        "symbol": "昨天",
        "reading": "zuótiān",
        "meaning": "kemarin",
        "mnemonic": "Memakai radikal 日 (matahari/hari).",
        "speakText": "昨天"
      },
      {
        "symbol": "日",
        "reading": "rì",
        "meaning": "Hanzi dasar: hari (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "日"
      }
    ]
  },
  "zh-hsk1-u9-kontras": {
    "headline": "Membedakan Nuansa Jam, hari & tanggal",
    "subtitle": "Kuasai kosakata & pola kalimat jam, hari & tanggal sebelum mulai kuis.",
    "items": [
      {
        "symbol": "今天",
        "reading": "jīntiān",
        "meaning": "hari ini",
        "mnemonic": "Gabungan 今 (kini) + 天 (hari).",
        "speakText": "今天"
      },
      {
        "symbol": "明天",
        "reading": "míngtiān",
        "meaning": "besok",
        "mnemonic": "Gabungan 明 (日+月 = terang) + 天.",
        "speakText": "明天"
      },
      {
        "symbol": "昨天",
        "reading": "zuótiān",
        "meaning": "kemarin",
        "mnemonic": "Memakai radikal 日 (matahari/hari).",
        "speakText": "昨天"
      },
      {
        "symbol": "星期",
        "reading": "xīngqī",
        "meaning": "pekan / hari dalam minggu",
        "mnemonic": "Tambahkan angka 1–6 atau 天/日.",
        "speakText": "星期"
      },
      {
        "symbol": "号",
        "reading": "hào",
        "meaning": "tanggal (lisan)",
        "mnemonic": "Di tulisan resmi kalender sering memakai 日 (rì).",
        "speakText": "号"
      },
      {
        "symbol": "一",
        "reading": "yī",
        "meaning": "Hanzi dasar: satu (1 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 1 tarikan.",
        "speakText": "一"
      }
    ]
  },
  "zh-hsk1-u9-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Jam, hari & tanggal",
    "subtitle": "Kuasai kosakata & pola kalimat jam, hari & tanggal sebelum mulai kuis.",
    "items": [
      {
        "symbol": "明天",
        "reading": "míngtiān",
        "meaning": "besok",
        "mnemonic": "Gabungan 明 (日+月 = terang) + 天.",
        "speakText": "明天"
      },
      {
        "symbol": "昨天",
        "reading": "zuótiān",
        "meaning": "kemarin",
        "mnemonic": "Memakai radikal 日 (matahari/hari).",
        "speakText": "昨天"
      },
      {
        "symbol": "星期",
        "reading": "xīngqī",
        "meaning": "pekan / hari dalam minggu",
        "mnemonic": "Tambahkan angka 1–6 atau 天/日.",
        "speakText": "星期"
      },
      {
        "symbol": "号",
        "reading": "hào",
        "meaning": "tanggal (lisan)",
        "mnemonic": "Di tulisan resmi kalender sering memakai 日 (rì).",
        "speakText": "号"
      },
      {
        "symbol": "年",
        "reading": "nián",
        "meaning": "tahun",
        "mnemonic": "Urutan tahun selalu paling depan di penanggalan.",
        "speakText": "年"
      },
      {
        "symbol": "现在",
        "reading": "xiànzài",
        "meaning": "sekarang",
        "mnemonic": "Membuka pertanyaan waktu saat ini.",
        "speakText": "现在"
      }
    ]
  },
  "zh-hsk1-u9-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Jam, hari & tanggal",
    "subtitle": "Kuasai kosakata & pola kalimat jam, hari & tanggal sebelum mulai kuis.",
    "items": [
      {
        "symbol": "点",
        "reading": "diǎn",
        "meaning": "jam / pukul",
        "mnemonic": "Empat titik api di bawah menjadi penanda jam.",
        "speakText": "点"
      },
      {
        "symbol": "分",
        "reading": "fēn",
        "meaning": "menit",
        "mnemonic": "Mengikuti angka menit tepat setelah jam.",
        "speakText": "分"
      },
      {
        "symbol": "半",
        "reading": "bàn",
        "meaning": "setengah (30 menit)",
        "mnemonic": "Taruh setelah 点: 五点半.",
        "speakText": "半"
      },
      {
        "symbol": "今天",
        "reading": "jīntiān",
        "meaning": "hari ini",
        "mnemonic": "Gabungan 今 (kini) + 天 (hari).",
        "speakText": "今天"
      },
      {
        "symbol": "明天",
        "reading": "míngtiān",
        "meaning": "besok",
        "mnemonic": "Gabungan 明 (日+月 = terang) + 天.",
        "speakText": "明天"
      }
    ]
  },
  "zh-hsk1-u9-praktik-4-pilar": {
    "headline": "Menerapkan Jam, hari & tanggal Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat jam, hari & tanggal sebelum mulai kuis.",
    "items": [
      {
        "symbol": "现在",
        "reading": "xiànzài",
        "meaning": "sekarang",
        "mnemonic": "Membuka pertanyaan waktu saat ini.",
        "speakText": "现在"
      },
      {
        "symbol": "点",
        "reading": "diǎn",
        "meaning": "jam / pukul",
        "mnemonic": "Empat titik api di bawah menjadi penanda jam.",
        "speakText": "点"
      },
      {
        "symbol": "分",
        "reading": "fēn",
        "meaning": "menit",
        "mnemonic": "Mengikuti angka menit tepat setelah jam.",
        "speakText": "分"
      },
      {
        "symbol": "半",
        "reading": "bàn",
        "meaning": "setengah (30 menit)",
        "mnemonic": "Taruh setelah 点: 五点半.",
        "speakText": "半"
      },
      {
        "symbol": "今天",
        "reading": "jīntiān",
        "meaning": "hari ini",
        "mnemonic": "Gabungan 今 (kini) + 天 (hari).",
        "speakText": "今天"
      },
      {
        "symbol": "明天",
        "reading": "míngtiān",
        "meaning": "besok",
        "mnemonic": "Gabungan 明 (日+月 = terang) + 天.",
        "speakText": "明天"
      }
    ]
  },
  "zh-hsk1-u10-kosakata": {
    "headline": "Mengenal Kosakata Jadwal & rutinitas",
    "subtitle": "Kuasai kosakata & pola kalimat jadwal & rutinitas sebelum mulai kuis.",
    "items": [
      {
        "symbol": "上午",
        "reading": "shàngwǔ",
        "meaning": "pagi menjelang siang",
        "mnemonic": "Dari jam 09.00 hingga 12.00 siang.",
        "speakText": "上午"
      },
      {
        "symbol": "中午",
        "reading": "zhōngwǔ",
        "meaning": "tengah hari / siang",
        "mnemonic": "Sekitar pukul 11.30–13.30 makan siang.",
        "speakText": "中午"
      },
      {
        "symbol": "下午",
        "reading": "xiàwǔ",
        "meaning": "sore / siang",
        "mnemonic": "Dari jam 13.00 hingga 17.30 sore.",
        "speakText": "下午"
      },
      {
        "symbol": "晚上",
        "reading": "wǎnshang",
        "meaning": "malam hari",
        "mnemonic": "Waktu setelah matahari terbenam.",
        "speakText": "晚上"
      },
      {
        "symbol": "时候",
        "reading": "shíhou",
        "meaning": "saat / waktu",
        "mnemonic": "Dalam 什么时候 artinya 'kapan?'.",
        "speakText": "时候"
      },
      {
        "symbol": "七",
        "reading": "qī",
        "meaning": "Hanzi dasar: tujuh (2 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 2 tarikan.",
        "speakText": "七"
      }
    ]
  },
  "zh-hsk1-u10-pola-kalimat": {
    "headline": "Merangkai Kalimat Jadwal & rutinitas",
    "subtitle": "Kuasai kosakata & pola kalimat jadwal & rutinitas sebelum mulai kuis.",
    "items": [
      {
        "symbol": "下午",
        "reading": "xiàwǔ",
        "meaning": "sore / siang",
        "mnemonic": "Dari jam 13.00 hingga 17.30 sore.",
        "speakText": "下午"
      },
      {
        "symbol": "晚上",
        "reading": "wǎnshang",
        "meaning": "malam hari",
        "mnemonic": "Waktu setelah matahari terbenam.",
        "speakText": "晚上"
      },
      {
        "symbol": "时候",
        "reading": "shíhou",
        "meaning": "saat / waktu",
        "mnemonic": "Dalam 什么时候 artinya 'kapan?'.",
        "speakText": "时候"
      },
      {
        "symbol": "每天",
        "reading": "měitiān",
        "meaning": "setiap hari",
        "mnemonic": "每 berarti 'setiap'.",
        "speakText": "每天"
      },
      {
        "symbol": "起床",
        "reading": "qǐchuáng",
        "meaning": "bangun dari tempat tidur",
        "mnemonic": "Kata kerja pisah untuk bangun tidur.",
        "speakText": "起床"
      },
      {
        "symbol": "三",
        "reading": "sān",
        "meaning": "Hanzi dasar: tiga (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "三"
      }
    ]
  },
  "zh-hsk1-u10-kontras": {
    "headline": "Membedakan Nuansa Jadwal & rutinitas",
    "subtitle": "Kuasai kosakata & pola kalimat jadwal & rutinitas sebelum mulai kuis.",
    "items": [
      {
        "symbol": "时候",
        "reading": "shíhou",
        "meaning": "saat / waktu",
        "mnemonic": "Dalam 什么时候 artinya 'kapan?'.",
        "speakText": "时候"
      },
      {
        "symbol": "每天",
        "reading": "měitiān",
        "meaning": "setiap hari",
        "mnemonic": "每 berarti 'setiap'.",
        "speakText": "每天"
      },
      {
        "symbol": "起床",
        "reading": "qǐchuáng",
        "meaning": "bangun dari tempat tidur",
        "mnemonic": "Kata kerja pisah untuk bangun tidur.",
        "speakText": "起床"
      },
      {
        "symbol": "睡觉",
        "reading": "shuìjiào",
        "meaning": "tidur",
        "mnemonic": "Pakai radikal 目 (mata) di depan 睡.",
        "speakText": "睡觉"
      },
      {
        "symbol": "上课",
        "reading": "shàngkè",
        "meaning": "masuk kelas / mulai belajar",
        "mnemonic": "Lawan katanya adalah 下课 (kelas selesai).",
        "speakText": "上课"
      },
      {
        "symbol": "好",
        "reading": "hǎo",
        "meaning": "Hanzi dasar: baik (6 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 6 tarikan.",
        "speakText": "好"
      }
    ]
  },
  "zh-hsk1-u10-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Jadwal & rutinitas",
    "subtitle": "Kuasai kosakata & pola kalimat jadwal & rutinitas sebelum mulai kuis.",
    "items": [
      {
        "symbol": "每天",
        "reading": "měitiān",
        "meaning": "setiap hari",
        "mnemonic": "每 berarti 'setiap'.",
        "speakText": "每天"
      },
      {
        "symbol": "起床",
        "reading": "qǐchuáng",
        "meaning": "bangun dari tempat tidur",
        "mnemonic": "Kata kerja pisah untuk bangun tidur.",
        "speakText": "起床"
      },
      {
        "symbol": "睡觉",
        "reading": "shuìjiào",
        "meaning": "tidur",
        "mnemonic": "Pakai radikal 目 (mata) di depan 睡.",
        "speakText": "睡觉"
      },
      {
        "symbol": "上课",
        "reading": "shàngkè",
        "meaning": "masuk kelas / mulai belajar",
        "mnemonic": "Lawan katanya adalah 下课 (kelas selesai).",
        "speakText": "上课"
      },
      {
        "symbol": "休息",
        "reading": "xiūxi",
        "meaning": "beristirahat",
        "mnemonic": "Istirahat sejenak saat lelah bekerja.",
        "speakText": "休息"
      },
      {
        "symbol": "上午",
        "reading": "shàngwǔ",
        "meaning": "pagi menjelang siang",
        "mnemonic": "Dari jam 09.00 hingga 12.00 siang.",
        "speakText": "上午"
      }
    ]
  },
  "zh-hsk1-u10-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Jadwal & rutinitas",
    "subtitle": "Kuasai kosakata & pola kalimat jadwal & rutinitas sebelum mulai kuis.",
    "items": [
      {
        "symbol": "中午",
        "reading": "zhōngwǔ",
        "meaning": "tengah hari / siang",
        "mnemonic": "Sekitar pukul 11.30–13.30 makan siang.",
        "speakText": "中午"
      },
      {
        "symbol": "下午",
        "reading": "xiàwǔ",
        "meaning": "sore / siang",
        "mnemonic": "Dari jam 13.00 hingga 17.30 sore.",
        "speakText": "下午"
      },
      {
        "symbol": "晚上",
        "reading": "wǎnshang",
        "meaning": "malam hari",
        "mnemonic": "Waktu setelah matahari terbenam.",
        "speakText": "晚上"
      },
      {
        "symbol": "时候",
        "reading": "shíhou",
        "meaning": "saat / waktu",
        "mnemonic": "Dalam 什么时候 artinya 'kapan?'.",
        "speakText": "时候"
      },
      {
        "symbol": "每天",
        "reading": "měitiān",
        "meaning": "setiap hari",
        "mnemonic": "每 berarti 'setiap'.",
        "speakText": "每天"
      }
    ]
  },
  "zh-hsk1-u10-praktik-4-pilar": {
    "headline": "Menerapkan Jadwal & rutinitas Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat jadwal & rutinitas sebelum mulai kuis.",
    "items": [
      {
        "symbol": "上午",
        "reading": "shàngwǔ",
        "meaning": "pagi menjelang siang",
        "mnemonic": "Dari jam 09.00 hingga 12.00 siang.",
        "speakText": "上午"
      },
      {
        "symbol": "中午",
        "reading": "zhōngwǔ",
        "meaning": "tengah hari / siang",
        "mnemonic": "Sekitar pukul 11.30–13.30 makan siang.",
        "speakText": "中午"
      },
      {
        "symbol": "下午",
        "reading": "xiàwǔ",
        "meaning": "sore / siang",
        "mnemonic": "Dari jam 13.00 hingga 17.30 sore.",
        "speakText": "下午"
      },
      {
        "symbol": "晚上",
        "reading": "wǎnshang",
        "meaning": "malam hari",
        "mnemonic": "Waktu setelah matahari terbenam.",
        "speakText": "晚上"
      },
      {
        "symbol": "时候",
        "reading": "shíhou",
        "meaning": "saat / waktu",
        "mnemonic": "Dalam 什么时候 artinya 'kapan?'.",
        "speakText": "时候"
      },
      {
        "symbol": "每天",
        "reading": "měitiān",
        "meaning": "setiap hari",
        "mnemonic": "每 berarti 'setiap'.",
        "speakText": "每天"
      }
    ]
  },
  "zh-hsk1-u11-kosakata": {
    "headline": "Mengenal Kosakata Lokasi & arah ruangan",
    "subtitle": "Kuasai kosakata & pola kalimat lokasi & arah ruangan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "在",
        "reading": "zài",
        "meaning": "di / berada di",
        "mnemonic": "Menandai letak orang atau panggung tempat aksi.",
        "speakText": "在"
      },
      {
        "symbol": "哪儿",
        "reading": "nǎr",
        "meaning": "di mana (lisan Utara)",
        "mnemonic": "Di daerah Selatan sering diucapkan 哪里 (nǎlǐ).",
        "speakText": "哪儿"
      },
      {
        "symbol": "这儿",
        "reading": "zhèr",
        "meaning": "di sini",
        "mnemonic": "Penunjuk posisi dekat.",
        "speakText": "这儿"
      },
      {
        "symbol": "那儿",
        "reading": "nàr",
        "meaning": "di sana",
        "mnemonic": "Penunjuk posisi jauh.",
        "speakText": "那儿"
      },
      {
        "symbol": "上面",
        "reading": "shàngmiàn",
        "meaning": "bagian atas",
        "mnemonic": "Taruh di belakang nama benda: 桌子上面.",
        "speakText": "上面"
      },
      {
        "symbol": "上",
        "reading": "shàng",
        "meaning": "Hanzi dasar: atas (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "上"
      }
    ]
  },
  "zh-hsk1-u11-pola-kalimat": {
    "headline": "Merangkai Kalimat Lokasi & arah ruangan",
    "subtitle": "Kuasai kosakata & pola kalimat lokasi & arah ruangan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "这儿",
        "reading": "zhèr",
        "meaning": "di sini",
        "mnemonic": "Penunjuk posisi dekat.",
        "speakText": "这儿"
      },
      {
        "symbol": "那儿",
        "reading": "nàr",
        "meaning": "di sana",
        "mnemonic": "Penunjuk posisi jauh.",
        "speakText": "那儿"
      },
      {
        "symbol": "上面",
        "reading": "shàngmiàn",
        "meaning": "bagian atas",
        "mnemonic": "Taruh di belakang nama benda: 桌子上面.",
        "speakText": "上面"
      },
      {
        "symbol": "下面",
        "reading": "xiàmiàn",
        "meaning": "bagian bawah",
        "mnemonic": "Taruh di belakang benda: 桌子下面.",
        "speakText": "下面"
      },
      {
        "symbol": "里面",
        "reading": "lǐmiàn",
        "meaning": "di dalam",
        "mnemonic": "Menunjukkan posisi di dalam ruangan atau wadah.",
        "speakText": "里面"
      },
      {
        "symbol": "下",
        "reading": "xià",
        "meaning": "Hanzi dasar: bawah (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "下"
      }
    ]
  },
  "zh-hsk1-u11-kontras": {
    "headline": "Membedakan Nuansa Lokasi & arah ruangan",
    "subtitle": "Kuasai kosakata & pola kalimat lokasi & arah ruangan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "上面",
        "reading": "shàngmiàn",
        "meaning": "bagian atas",
        "mnemonic": "Taruh di belakang nama benda: 桌子上面.",
        "speakText": "上面"
      },
      {
        "symbol": "下面",
        "reading": "xiàmiàn",
        "meaning": "bagian bawah",
        "mnemonic": "Taruh di belakang benda: 桌子下面.",
        "speakText": "下面"
      },
      {
        "symbol": "里面",
        "reading": "lǐmiàn",
        "meaning": "di dalam",
        "mnemonic": "Menunjukkan posisi di dalam ruangan atau wadah.",
        "speakText": "里面"
      },
      {
        "symbol": "前面",
        "reading": "qiánmiàn",
        "meaning": "di depan",
        "mnemonic": "Menunjuk sisi depan gedung atau barisan.",
        "speakText": "前面"
      },
      {
        "symbol": "后面",
        "reading": "hòumiàn",
        "meaning": "di belakang",
        "mnemonic": "Lawan dari 前面.",
        "speakText": "后面"
      },
      {
        "symbol": "中",
        "reading": "zhōng",
        "meaning": "Hanzi dasar: tengah (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "中"
      }
    ]
  },
  "zh-hsk1-u11-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Lokasi & arah ruangan",
    "subtitle": "Kuasai kosakata & pola kalimat lokasi & arah ruangan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "下面",
        "reading": "xiàmiàn",
        "meaning": "bagian bawah",
        "mnemonic": "Taruh di belakang benda: 桌子下面.",
        "speakText": "下面"
      },
      {
        "symbol": "里面",
        "reading": "lǐmiàn",
        "meaning": "di dalam",
        "mnemonic": "Menunjukkan posisi di dalam ruangan atau wadah.",
        "speakText": "里面"
      },
      {
        "symbol": "前面",
        "reading": "qiánmiàn",
        "meaning": "di depan",
        "mnemonic": "Menunjuk sisi depan gedung atau barisan.",
        "speakText": "前面"
      },
      {
        "symbol": "后面",
        "reading": "hòumiàn",
        "meaning": "di belakang",
        "mnemonic": "Lawan dari 前面.",
        "speakText": "后面"
      },
      {
        "symbol": "工作",
        "reading": "gōngzuò",
        "meaning": "bekerja / pekerjaan",
        "mnemonic": "Bisa menjadi kata kerja maupun kata benda.",
        "speakText": "工作"
      },
      {
        "symbol": "在",
        "reading": "zài",
        "meaning": "di / berada di",
        "mnemonic": "Menandai letak orang atau panggung tempat aksi.",
        "speakText": "在"
      }
    ]
  },
  "zh-hsk1-u11-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Lokasi & arah ruangan",
    "subtitle": "Kuasai kosakata & pola kalimat lokasi & arah ruangan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "哪儿",
        "reading": "nǎr",
        "meaning": "di mana (lisan Utara)",
        "mnemonic": "Di daerah Selatan sering diucapkan 哪里 (nǎlǐ).",
        "speakText": "哪儿"
      },
      {
        "symbol": "这儿",
        "reading": "zhèr",
        "meaning": "di sini",
        "mnemonic": "Penunjuk posisi dekat.",
        "speakText": "这儿"
      },
      {
        "symbol": "那儿",
        "reading": "nàr",
        "meaning": "di sana",
        "mnemonic": "Penunjuk posisi jauh.",
        "speakText": "那儿"
      },
      {
        "symbol": "上面",
        "reading": "shàngmiàn",
        "meaning": "bagian atas",
        "mnemonic": "Taruh di belakang nama benda: 桌子上面.",
        "speakText": "上面"
      },
      {
        "symbol": "下面",
        "reading": "xiàmiàn",
        "meaning": "bagian bawah",
        "mnemonic": "Taruh di belakang benda: 桌子下面.",
        "speakText": "下面"
      }
    ]
  },
  "zh-hsk1-u11-praktik-4-pilar": {
    "headline": "Menerapkan Lokasi & arah ruangan Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat lokasi & arah ruangan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "在",
        "reading": "zài",
        "meaning": "di / berada di",
        "mnemonic": "Menandai letak orang atau panggung tempat aksi.",
        "speakText": "在"
      },
      {
        "symbol": "哪儿",
        "reading": "nǎr",
        "meaning": "di mana (lisan Utara)",
        "mnemonic": "Di daerah Selatan sering diucapkan 哪里 (nǎlǐ).",
        "speakText": "哪儿"
      },
      {
        "symbol": "这儿",
        "reading": "zhèr",
        "meaning": "di sini",
        "mnemonic": "Penunjuk posisi dekat.",
        "speakText": "这儿"
      },
      {
        "symbol": "那儿",
        "reading": "nàr",
        "meaning": "di sana",
        "mnemonic": "Penunjuk posisi jauh.",
        "speakText": "那儿"
      },
      {
        "symbol": "上面",
        "reading": "shàngmiàn",
        "meaning": "bagian atas",
        "mnemonic": "Taruh di belakang nama benda: 桌子上面.",
        "speakText": "上面"
      },
      {
        "symbol": "下面",
        "reading": "xiàmiàn",
        "meaning": "bagian bawah",
        "mnemonic": "Taruh di belakang benda: 桌子下面.",
        "speakText": "下面"
      }
    ]
  },
  "zh-hsk1-u12-kosakata": {
    "headline": "Mengenal Kosakata Makan, minum & kafe",
    "subtitle": "Kuasai kosakata & pola kalimat makan, minum & kafe sebelum mulai kuis.",
    "items": [
      {
        "symbol": "吃",
        "reading": "chī",
        "meaning": "makan",
        "mnemonic": "Pakai radikal mulut 口 di sisi kiri.",
        "speakText": "吃"
      },
      {
        "symbol": "喝",
        "reading": "hē",
        "meaning": "minum",
        "mnemonic": "Khusus benda cair.",
        "speakText": "喝"
      },
      {
        "symbol": "想",
        "reading": "xiǎng",
        "meaning": "ingin / berpikir",
        "mnemonic": "Untuk pesanan sopan sebelum kata kerja.",
        "speakText": "想"
      },
      {
        "symbol": "喜欢",
        "reading": "xǐhuan",
        "meaning": "suka / menggemari",
        "mnemonic": "Mengungkapkan selera atau kesukaan.",
        "speakText": "喜欢"
      },
      {
        "symbol": "茶",
        "reading": "chá",
        "meaning": "teh",
        "mnemonic": "Minuman klasik Tiongkok.",
        "speakText": "茶"
      },
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "Hanzi dasar: air (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "水"
      }
    ]
  },
  "zh-hsk1-u12-pola-kalimat": {
    "headline": "Merangkai Kalimat Makan, minum & kafe",
    "subtitle": "Kuasai kosakata & pola kalimat makan, minum & kafe sebelum mulai kuis.",
    "items": [
      {
        "symbol": "想",
        "reading": "xiǎng",
        "meaning": "ingin / berpikir",
        "mnemonic": "Untuk pesanan sopan sebelum kata kerja.",
        "speakText": "想"
      },
      {
        "symbol": "喜欢",
        "reading": "xǐhuan",
        "meaning": "suka / menggemari",
        "mnemonic": "Mengungkapkan selera atau kesukaan.",
        "speakText": "喜欢"
      },
      {
        "symbol": "茶",
        "reading": "chá",
        "meaning": "teh",
        "mnemonic": "Minuman klasik Tiongkok.",
        "speakText": "茶"
      },
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "air",
        "mnemonic": "Air minum mineral atau matang.",
        "speakText": "水"
      },
      {
        "symbol": "米饭",
        "reading": "mǐfàn",
        "meaning": "nasi putih",
        "mnemonic": "Hidangan pokok sehari-hari.",
        "speakText": "米饭"
      },
      {
        "symbol": "口",
        "reading": "kǒu",
        "meaning": "Hanzi dasar: mulut (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "口"
      }
    ]
  },
  "zh-hsk1-u12-kontras": {
    "headline": "Membedakan Nuansa Makan, minum & kafe",
    "subtitle": "Kuasai kosakata & pola kalimat makan, minum & kafe sebelum mulai kuis.",
    "items": [
      {
        "symbol": "茶",
        "reading": "chá",
        "meaning": "teh",
        "mnemonic": "Minuman klasik Tiongkok.",
        "speakText": "茶"
      },
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "air",
        "mnemonic": "Air minum mineral atau matang.",
        "speakText": "水"
      },
      {
        "symbol": "米饭",
        "reading": "mǐfàn",
        "meaning": "nasi putih",
        "mnemonic": "Hidangan pokok sehari-hari.",
        "speakText": "米饭"
      },
      {
        "symbol": "菜",
        "reading": "cài",
        "meaning": "sayur / masakan / menu",
        "mnemonic": "Bisa berarti sayuran maupun hidangan lauk.",
        "speakText": "菜"
      },
      {
        "symbol": "水果",
        "reading": "shuǐguǒ",
        "meaning": "buah-buahan",
        "mnemonic": "Gabungan 水 (berair) + 果 (buah).",
        "speakText": "水果"
      },
      {
        "symbol": "火",
        "reading": "huǒ",
        "meaning": "Hanzi dasar: api (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "火"
      }
    ]
  },
  "zh-hsk1-u12-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Makan, minum & kafe",
    "subtitle": "Kuasai kosakata & pola kalimat makan, minum & kafe sebelum mulai kuis.",
    "items": [
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "air",
        "mnemonic": "Air minum mineral atau matang.",
        "speakText": "水"
      },
      {
        "symbol": "米饭",
        "reading": "mǐfàn",
        "meaning": "nasi putih",
        "mnemonic": "Hidangan pokok sehari-hari.",
        "speakText": "米饭"
      },
      {
        "symbol": "菜",
        "reading": "cài",
        "meaning": "sayur / masakan / menu",
        "mnemonic": "Bisa berarti sayuran maupun hidangan lauk.",
        "speakText": "菜"
      },
      {
        "symbol": "水果",
        "reading": "shuǐguǒ",
        "meaning": "buah-buahan",
        "mnemonic": "Gabungan 水 (berair) + 果 (buah).",
        "speakText": "水果"
      },
      {
        "symbol": "一点儿",
        "reading": "yìdiǎnr",
        "meaning": "sedikit",
        "mnemonic": "Melembutkan permintaan agar tidak terkesan kaku.",
        "speakText": "一点儿"
      },
      {
        "symbol": "吃",
        "reading": "chī",
        "meaning": "makan",
        "mnemonic": "Pakai radikal mulut 口 di sisi kiri.",
        "speakText": "吃"
      }
    ]
  },
  "zh-hsk1-u12-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Makan, minum & kafe",
    "subtitle": "Kuasai kosakata & pola kalimat makan, minum & kafe sebelum mulai kuis.",
    "items": [
      {
        "symbol": "喝",
        "reading": "hē",
        "meaning": "minum",
        "mnemonic": "Khusus benda cair.",
        "speakText": "喝"
      },
      {
        "symbol": "想",
        "reading": "xiǎng",
        "meaning": "ingin / berpikir",
        "mnemonic": "Untuk pesanan sopan sebelum kata kerja.",
        "speakText": "想"
      },
      {
        "symbol": "喜欢",
        "reading": "xǐhuan",
        "meaning": "suka / menggemari",
        "mnemonic": "Mengungkapkan selera atau kesukaan.",
        "speakText": "喜欢"
      },
      {
        "symbol": "茶",
        "reading": "chá",
        "meaning": "teh",
        "mnemonic": "Minuman klasik Tiongkok.",
        "speakText": "茶"
      },
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "air",
        "mnemonic": "Air minum mineral atau matang.",
        "speakText": "水"
      }
    ]
  },
  "zh-hsk1-u12-praktik-4-pilar": {
    "headline": "Menerapkan Makan, minum & kafe Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat makan, minum & kafe sebelum mulai kuis.",
    "items": [
      {
        "symbol": "吃",
        "reading": "chī",
        "meaning": "makan",
        "mnemonic": "Pakai radikal mulut 口 di sisi kiri.",
        "speakText": "吃"
      },
      {
        "symbol": "喝",
        "reading": "hē",
        "meaning": "minum",
        "mnemonic": "Khusus benda cair.",
        "speakText": "喝"
      },
      {
        "symbol": "想",
        "reading": "xiǎng",
        "meaning": "ingin / berpikir",
        "mnemonic": "Untuk pesanan sopan sebelum kata kerja.",
        "speakText": "想"
      },
      {
        "symbol": "喜欢",
        "reading": "xǐhuan",
        "meaning": "suka / menggemari",
        "mnemonic": "Mengungkapkan selera atau kesukaan.",
        "speakText": "喜欢"
      },
      {
        "symbol": "茶",
        "reading": "chá",
        "meaning": "teh",
        "mnemonic": "Minuman klasik Tiongkok.",
        "speakText": "茶"
      },
      {
        "symbol": "水",
        "reading": "shuǐ",
        "meaning": "air",
        "mnemonic": "Air minum mineral atau matang.",
        "speakText": "水"
      }
    ]
  },
  "zh-hsk1-u13-kosakata": {
    "headline": "Mengenal Kosakata Belanja & uang",
    "subtitle": "Kuasai kosakata & pola kalimat belanja & uang sebelum mulai kuis.",
    "items": [
      {
        "symbol": "买",
        "reading": "mǎi",
        "meaning": "membeli",
        "mnemonic": "Berbeda tipis dengan 卖 (mài = menjual).",
        "speakText": "买"
      },
      {
        "symbol": "钱",
        "reading": "qián",
        "meaning": "uang",
        "mnemonic": "Pakai radikal logam 钅 di sebelah kiri.",
        "speakText": "钱"
      },
      {
        "symbol": "块",
        "reading": "kuài",
        "meaning": "Yuan (lisan)",
        "mnemonic": "Satuan mata uang Tiongkok sehari-hari.",
        "speakText": "块"
      },
      {
        "symbol": "商店",
        "reading": "shāngdiàn",
        "meaning": "toko / kedai",
        "mnemonic": "Tempat berbelanja harian.",
        "speakText": "商店"
      },
      {
        "symbol": "要",
        "reading": "yào",
        "meaning": "mau / butuh",
        "mnemonic": "Dipakai di kasir saat memastikan pesanan.",
        "speakText": "要"
      },
      {
        "symbol": "万",
        "reading": "wàn",
        "meaning": "Hanzi dasar: sepuluh ribu (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "万"
      }
    ]
  },
  "zh-hsk1-u13-pola-kalimat": {
    "headline": "Merangkai Kalimat Belanja & uang",
    "subtitle": "Kuasai kosakata & pola kalimat belanja & uang sebelum mulai kuis.",
    "items": [
      {
        "symbol": "块",
        "reading": "kuài",
        "meaning": "Yuan (lisan)",
        "mnemonic": "Satuan mata uang Tiongkok sehari-hari.",
        "speakText": "块"
      },
      {
        "symbol": "商店",
        "reading": "shāngdiàn",
        "meaning": "toko / kedai",
        "mnemonic": "Tempat berbelanja harian.",
        "speakText": "商店"
      },
      {
        "symbol": "要",
        "reading": "yào",
        "meaning": "mau / butuh",
        "mnemonic": "Dipakai di kasir saat memastikan pesanan.",
        "speakText": "要"
      },
      {
        "symbol": "一共",
        "reading": "yígòng",
        "meaning": "total semuanya",
        "mnemonic": "Menjumlahkan total belanjaan.",
        "speakText": "一共"
      },
      {
        "symbol": "给",
        "reading": "gěi",
        "meaning": "memberi / untuk",
        "mnemonic": "Menyerahkan uang atau barang.",
        "speakText": "给"
      },
      {
        "symbol": "五",
        "reading": "wǔ",
        "meaning": "Hanzi dasar: lima (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "五"
      }
    ]
  },
  "zh-hsk1-u13-kontras": {
    "headline": "Membedakan Nuansa Belanja & uang",
    "subtitle": "Kuasai kosakata & pola kalimat belanja & uang sebelum mulai kuis.",
    "items": [
      {
        "symbol": "要",
        "reading": "yào",
        "meaning": "mau / butuh",
        "mnemonic": "Dipakai di kasir saat memastikan pesanan.",
        "speakText": "要"
      },
      {
        "symbol": "一共",
        "reading": "yígòng",
        "meaning": "total semuanya",
        "mnemonic": "Menjumlahkan total belanjaan.",
        "speakText": "一共"
      },
      {
        "symbol": "给",
        "reading": "gěi",
        "meaning": "memberi / untuk",
        "mnemonic": "Menyerahkan uang atau barang.",
        "speakText": "给"
      },
      {
        "symbol": "苹果",
        "reading": "píngguǒ",
        "meaning": "buah apel",
        "mnemonic": "Buah paling populer di HSK 1.",
        "speakText": "苹果"
      },
      {
        "symbol": "便宜",
        "reading": "piányi",
        "meaning": "murah",
        "mnemonic": "Perhatikan lafalnya adalah piányi (bukan biànyi).",
        "speakText": "便宜"
      },
      {
        "symbol": "十",
        "reading": "shí",
        "meaning": "Hanzi dasar: sepuluh (2 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 2 tarikan.",
        "speakText": "十"
      }
    ]
  },
  "zh-hsk1-u13-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Belanja & uang",
    "subtitle": "Kuasai kosakata & pola kalimat belanja & uang sebelum mulai kuis.",
    "items": [
      {
        "symbol": "一共",
        "reading": "yígòng",
        "meaning": "total semuanya",
        "mnemonic": "Menjumlahkan total belanjaan.",
        "speakText": "一共"
      },
      {
        "symbol": "给",
        "reading": "gěi",
        "meaning": "memberi / untuk",
        "mnemonic": "Menyerahkan uang atau barang.",
        "speakText": "给"
      },
      {
        "symbol": "苹果",
        "reading": "píngguǒ",
        "meaning": "buah apel",
        "mnemonic": "Buah paling populer di HSK 1.",
        "speakText": "苹果"
      },
      {
        "symbol": "便宜",
        "reading": "piányi",
        "meaning": "murah",
        "mnemonic": "Perhatikan lafalnya adalah piányi (bukan biànyi).",
        "speakText": "便宜"
      },
      {
        "symbol": "零钱",
        "reading": "língqián",
        "meaning": "uang receh / kembalian",
        "mnemonic": "Uang pecahan kecil untuk transaksi.",
        "speakText": "零钱"
      },
      {
        "symbol": "买",
        "reading": "mǎi",
        "meaning": "membeli",
        "mnemonic": "Berbeda tipis dengan 卖 (mài = menjual).",
        "speakText": "买"
      }
    ]
  },
  "zh-hsk1-u13-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Belanja & uang",
    "subtitle": "Kuasai kosakata & pola kalimat belanja & uang sebelum mulai kuis.",
    "items": [
      {
        "symbol": "钱",
        "reading": "qián",
        "meaning": "uang",
        "mnemonic": "Pakai radikal logam 钅 di sebelah kiri.",
        "speakText": "钱"
      },
      {
        "symbol": "块",
        "reading": "kuài",
        "meaning": "Yuan (lisan)",
        "mnemonic": "Satuan mata uang Tiongkok sehari-hari.",
        "speakText": "块"
      },
      {
        "symbol": "商店",
        "reading": "shāngdiàn",
        "meaning": "toko / kedai",
        "mnemonic": "Tempat berbelanja harian.",
        "speakText": "商店"
      },
      {
        "symbol": "要",
        "reading": "yào",
        "meaning": "mau / butuh",
        "mnemonic": "Dipakai di kasir saat memastikan pesanan.",
        "speakText": "要"
      },
      {
        "symbol": "一共",
        "reading": "yígòng",
        "meaning": "total semuanya",
        "mnemonic": "Menjumlahkan total belanjaan.",
        "speakText": "一共"
      }
    ]
  },
  "zh-hsk1-u13-praktik-4-pilar": {
    "headline": "Menerapkan Belanja & uang Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat belanja & uang sebelum mulai kuis.",
    "items": [
      {
        "symbol": "买",
        "reading": "mǎi",
        "meaning": "membeli",
        "mnemonic": "Berbeda tipis dengan 卖 (mài = menjual).",
        "speakText": "买"
      },
      {
        "symbol": "钱",
        "reading": "qián",
        "meaning": "uang",
        "mnemonic": "Pakai radikal logam 钅 di sebelah kiri.",
        "speakText": "钱"
      },
      {
        "symbol": "块",
        "reading": "kuài",
        "meaning": "Yuan (lisan)",
        "mnemonic": "Satuan mata uang Tiongkok sehari-hari.",
        "speakText": "块"
      },
      {
        "symbol": "商店",
        "reading": "shāngdiàn",
        "meaning": "toko / kedai",
        "mnemonic": "Tempat berbelanja harian.",
        "speakText": "商店"
      },
      {
        "symbol": "要",
        "reading": "yào",
        "meaning": "mau / butuh",
        "mnemonic": "Dipakai di kasir saat memastikan pesanan.",
        "speakText": "要"
      },
      {
        "symbol": "一共",
        "reading": "yígòng",
        "meaning": "total semuanya",
        "mnemonic": "Menjumlahkan total belanjaan.",
        "speakText": "一共"
      }
    ]
  },
  "zh-hsk1-u14-kosakata": {
    "headline": "Mengenal Kosakata Transportasi & rute",
    "subtitle": "Kuasai kosakata & pola kalimat transportasi & rute sebelum mulai kuis.",
    "items": [
      {
        "symbol": "去",
        "reading": "qù",
        "meaning": "pergi ke",
        "mnemonic": "Menjauh dari posisi pembicara sekarang.",
        "speakText": "去"
      },
      {
        "symbol": "来",
        "reading": "lái",
        "meaning": "datang ke",
        "mnemonic": "Mendekat ke posisi pembicara.",
        "speakText": "来"
      },
      {
        "symbol": "回",
        "reading": "huí",
        "meaning": "pulang / kembali",
        "mnemonic": "Kembali ke tempat asal atau rumah.",
        "speakText": "回"
      },
      {
        "symbol": "坐",
        "reading": "zuò",
        "meaning": "duduk / naik (kendaraan)",
        "mnemonic": "Dipakai untuk naik bus, kereta, pesawat, dan taksi.",
        "speakText": "坐"
      },
      {
        "symbol": "出租车",
        "reading": "chūzūchē",
        "meaning": "taksi",
        "mnemonic": "Kendaraan sewa di kota.",
        "speakText": "出租车"
      },
      {
        "symbol": "车",
        "reading": "chē",
        "meaning": "Hanzi dasar: kendaraan (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "车"
      }
    ]
  },
  "zh-hsk1-u14-pola-kalimat": {
    "headline": "Merangkai Kalimat Transportasi & rute",
    "subtitle": "Kuasai kosakata & pola kalimat transportasi & rute sebelum mulai kuis.",
    "items": [
      {
        "symbol": "回",
        "reading": "huí",
        "meaning": "pulang / kembali",
        "mnemonic": "Kembali ke tempat asal atau rumah.",
        "speakText": "回"
      },
      {
        "symbol": "坐",
        "reading": "zuò",
        "meaning": "duduk / naik (kendaraan)",
        "mnemonic": "Dipakai untuk naik bus, kereta, pesawat, dan taksi.",
        "speakText": "坐"
      },
      {
        "symbol": "出租车",
        "reading": "chūzūchē",
        "meaning": "taksi",
        "mnemonic": "Kendaraan sewa di kota.",
        "speakText": "出租车"
      },
      {
        "symbol": "火车站",
        "reading": "huǒchēzhàn",
        "meaning": "stasiun kereta api",
        "mnemonic": "Gabungan 火 (api) + 车 (kereta) + 站 (stasiun).",
        "speakText": "火车站"
      },
      {
        "symbol": "飞机",
        "reading": "fēijī",
        "meaning": "pesawat terbang",
        "mnemonic": "Gabungan 飞 (terbang) + 机 (mesin).",
        "speakText": "飞机"
      },
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "Hanzi dasar: pintu (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "门"
      }
    ]
  },
  "zh-hsk1-u14-kontras": {
    "headline": "Membedakan Nuansa Transportasi & rute",
    "subtitle": "Kuasai kosakata & pola kalimat transportasi & rute sebelum mulai kuis.",
    "items": [
      {
        "symbol": "出租车",
        "reading": "chūzūchē",
        "meaning": "taksi",
        "mnemonic": "Kendaraan sewa di kota.",
        "speakText": "出租车"
      },
      {
        "symbol": "火车站",
        "reading": "huǒchēzhàn",
        "meaning": "stasiun kereta api",
        "mnemonic": "Gabungan 火 (api) + 车 (kereta) + 站 (stasiun).",
        "speakText": "火车站"
      },
      {
        "symbol": "飞机",
        "reading": "fēijī",
        "meaning": "pesawat terbang",
        "mnemonic": "Gabungan 飞 (terbang) + 机 (mesin).",
        "speakText": "飞机"
      },
      {
        "symbol": "学校",
        "reading": "xuéxiào",
        "meaning": "sekolah / kampus",
        "mnemonic": "Tempat belajar formal.",
        "speakText": "学校"
      },
      {
        "symbol": "医院",
        "reading": "yīyuàn",
        "meaning": "rumah sakit",
        "mnemonic": "Fasilitas layanan kesehatan.",
        "speakText": "医院"
      },
      {
        "symbol": "马",
        "reading": "mǎ",
        "meaning": "Hanzi dasar: kuda (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "马"
      }
    ]
  },
  "zh-hsk1-u14-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Transportasi & rute",
    "subtitle": "Kuasai kosakata & pola kalimat transportasi & rute sebelum mulai kuis.",
    "items": [
      {
        "symbol": "火车站",
        "reading": "huǒchēzhàn",
        "meaning": "stasiun kereta api",
        "mnemonic": "Gabungan 火 (api) + 车 (kereta) + 站 (stasiun).",
        "speakText": "火车站"
      },
      {
        "symbol": "飞机",
        "reading": "fēijī",
        "meaning": "pesawat terbang",
        "mnemonic": "Gabungan 飞 (terbang) + 机 (mesin).",
        "speakText": "飞机"
      },
      {
        "symbol": "学校",
        "reading": "xuéxiào",
        "meaning": "sekolah / kampus",
        "mnemonic": "Tempat belajar formal.",
        "speakText": "学校"
      },
      {
        "symbol": "医院",
        "reading": "yīyuàn",
        "meaning": "rumah sakit",
        "mnemonic": "Fasilitas layanan kesehatan.",
        "speakText": "医院"
      },
      {
        "symbol": "饭店",
        "reading": "fàndiàn",
        "meaning": "restoran / hotel",
        "mnemonic": "Tempat makan besar atau penginapan.",
        "speakText": "饭店"
      },
      {
        "symbol": "去",
        "reading": "qù",
        "meaning": "pergi ke",
        "mnemonic": "Menjauh dari posisi pembicara sekarang.",
        "speakText": "去"
      }
    ]
  },
  "zh-hsk1-u14-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Transportasi & rute",
    "subtitle": "Kuasai kosakata & pola kalimat transportasi & rute sebelum mulai kuis.",
    "items": [
      {
        "symbol": "来",
        "reading": "lái",
        "meaning": "datang ke",
        "mnemonic": "Mendekat ke posisi pembicara.",
        "speakText": "来"
      },
      {
        "symbol": "回",
        "reading": "huí",
        "meaning": "pulang / kembali",
        "mnemonic": "Kembali ke tempat asal atau rumah.",
        "speakText": "回"
      },
      {
        "symbol": "坐",
        "reading": "zuò",
        "meaning": "duduk / naik (kendaraan)",
        "mnemonic": "Dipakai untuk naik bus, kereta, pesawat, dan taksi.",
        "speakText": "坐"
      },
      {
        "symbol": "出租车",
        "reading": "chūzūchē",
        "meaning": "taksi",
        "mnemonic": "Kendaraan sewa di kota.",
        "speakText": "出租车"
      },
      {
        "symbol": "火车站",
        "reading": "huǒchēzhàn",
        "meaning": "stasiun kereta api",
        "mnemonic": "Gabungan 火 (api) + 车 (kereta) + 站 (stasiun).",
        "speakText": "火车站"
      }
    ]
  },
  "zh-hsk1-u14-praktik-4-pilar": {
    "headline": "Menerapkan Transportasi & rute Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat transportasi & rute sebelum mulai kuis.",
    "items": [
      {
        "symbol": "去",
        "reading": "qù",
        "meaning": "pergi ke",
        "mnemonic": "Menjauh dari posisi pembicara sekarang.",
        "speakText": "去"
      },
      {
        "symbol": "来",
        "reading": "lái",
        "meaning": "datang ke",
        "mnemonic": "Mendekat ke posisi pembicara.",
        "speakText": "来"
      },
      {
        "symbol": "回",
        "reading": "huí",
        "meaning": "pulang / kembali",
        "mnemonic": "Kembali ke tempat asal atau rumah.",
        "speakText": "回"
      },
      {
        "symbol": "坐",
        "reading": "zuò",
        "meaning": "duduk / naik (kendaraan)",
        "mnemonic": "Dipakai untuk naik bus, kereta, pesawat, dan taksi.",
        "speakText": "坐"
      },
      {
        "symbol": "出租车",
        "reading": "chūzūchē",
        "meaning": "taksi",
        "mnemonic": "Kendaraan sewa di kota.",
        "speakText": "出租车"
      },
      {
        "symbol": "火车站",
        "reading": "huǒchēzhàn",
        "meaning": "stasiun kereta api",
        "mnemonic": "Gabungan 火 (api) + 车 (kereta) + 站 (stasiun).",
        "speakText": "火车站"
      }
    ]
  },
  "zh-hsk1-u15-kosakata": {
    "headline": "Mengenal Kosakata Skill & kemungkinan",
    "subtitle": "Kuasai kosakata & pola kalimat skill & kemungkinan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "会",
        "reading": "huì",
        "meaning": "bisa (hasil belajar)",
        "mnemonic": "Dipakai untuk bahasa, menyetir, menulis, memasak.",
        "speakText": "会"
      },
      {
        "symbol": "能",
        "reading": "néng",
        "meaning": "bisa / sanggup / boleh",
        "mnemonic": "Merujuk kemampuan fisik, jadwal, atau izin.",
        "speakText": "能"
      },
      {
        "symbol": "写",
        "reading": "xiě",
        "meaning": "menulis",
        "mnemonic": "Menulis aksara, surat, atau catatan.",
        "speakText": "写"
      },
      {
        "symbol": "读",
        "reading": "dú",
        "meaning": "membaca nyaring",
        "mnemonic": "Membaca teks pelajaran atau aksara.",
        "speakText": "读"
      },
      {
        "symbol": "汉字",
        "reading": "Hànzì",
        "meaning": "aksara Hanzi",
        "mnemonic": "Tulisan karakter Mandarin.",
        "speakText": "汉字"
      },
      {
        "symbol": "书",
        "reading": "shū",
        "meaning": "Hanzi dasar: buku (4 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 4 tarikan.",
        "speakText": "书"
      }
    ]
  },
  "zh-hsk1-u15-pola-kalimat": {
    "headline": "Merangkai Kalimat Skill & kemungkinan",
    "subtitle": "Kuasai kosakata & pola kalimat skill & kemungkinan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "写",
        "reading": "xiě",
        "meaning": "menulis",
        "mnemonic": "Menulis aksara, surat, atau catatan.",
        "speakText": "写"
      },
      {
        "symbol": "读",
        "reading": "dú",
        "meaning": "membaca nyaring",
        "mnemonic": "Membaca teks pelajaran atau aksara.",
        "speakText": "读"
      },
      {
        "symbol": "汉字",
        "reading": "Hànzì",
        "meaning": "aksara Hanzi",
        "mnemonic": "Tulisan karakter Mandarin.",
        "speakText": "汉字"
      },
      {
        "symbol": "听",
        "reading": "tīng",
        "meaning": "mendengarkan",
        "mnemonic": "Menyimak audio maupun percakapan.",
        "speakText": "听"
      },
      {
        "symbol": "说",
        "reading": "shuō",
        "meaning": "berkata / berbicara",
        "mnemonic": "Berbicara suatu bahasa atau menyampaikan pesan.",
        "speakText": "说"
      },
      {
        "symbol": "大",
        "reading": "dà",
        "meaning": "Hanzi dasar: besar (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "大"
      }
    ]
  },
  "zh-hsk1-u15-kontras": {
    "headline": "Membedakan Nuansa Skill & kemungkinan",
    "subtitle": "Kuasai kosakata & pola kalimat skill & kemungkinan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "汉字",
        "reading": "Hànzì",
        "meaning": "aksara Hanzi",
        "mnemonic": "Tulisan karakter Mandarin.",
        "speakText": "汉字"
      },
      {
        "symbol": "听",
        "reading": "tīng",
        "meaning": "mendengarkan",
        "mnemonic": "Menyimak audio maupun percakapan.",
        "speakText": "听"
      },
      {
        "symbol": "说",
        "reading": "shuō",
        "meaning": "berkata / berbicara",
        "mnemonic": "Berbicara suatu bahasa atau menyampaikan pesan.",
        "speakText": "说"
      },
      {
        "symbol": "做",
        "reading": "zuò",
        "meaning": "melakukan / memasak",
        "mnemonic": "Kata kerja serba guna: 做饭, 做作业.",
        "speakText": "做"
      },
      {
        "symbol": "帮",
        "reading": "bāng",
        "meaning": "membantu",
        "mnemonic": "Meminta atau menawarkan bantuan.",
        "speakText": "帮"
      },
      {
        "symbol": "小",
        "reading": "xiǎo",
        "meaning": "Hanzi dasar: kecil (3 goresan)",
        "mnemonic": "Ikuti urutan goresan standar Tiongkok (PRC) berjumlah 3 tarikan.",
        "speakText": "小"
      }
    ]
  },
  "zh-hsk1-u15-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Skill & kemungkinan",
    "subtitle": "Kuasai kosakata & pola kalimat skill & kemungkinan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "听",
        "reading": "tīng",
        "meaning": "mendengarkan",
        "mnemonic": "Menyimak audio maupun percakapan.",
        "speakText": "听"
      },
      {
        "symbol": "说",
        "reading": "shuō",
        "meaning": "berkata / berbicara",
        "mnemonic": "Berbicara suatu bahasa atau menyampaikan pesan.",
        "speakText": "说"
      },
      {
        "symbol": "做",
        "reading": "zuò",
        "meaning": "melakukan / memasak",
        "mnemonic": "Kata kerja serba guna: 做饭, 做作业.",
        "speakText": "做"
      },
      {
        "symbol": "帮",
        "reading": "bāng",
        "meaning": "membantu",
        "mnemonic": "Meminta atau menawarkan bantuan.",
        "speakText": "帮"
      },
      {
        "symbol": "没关系",
        "reading": "méi guānxi",
        "meaning": "tidak apa-apa",
        "mnemonic": "Balasan santun saat seseorang meminta maaf.",
        "speakText": "没关系"
      },
      {
        "symbol": "会",
        "reading": "huì",
        "meaning": "bisa (hasil belajar)",
        "mnemonic": "Dipakai untuk bahasa, menyetir, menulis, memasak.",
        "speakText": "会"
      }
    ]
  },
  "zh-hsk1-u15-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Skill & kemungkinan",
    "subtitle": "Kuasai kosakata & pola kalimat skill & kemungkinan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "能",
        "reading": "néng",
        "meaning": "bisa / sanggup / boleh",
        "mnemonic": "Merujuk kemampuan fisik, jadwal, atau izin.",
        "speakText": "能"
      },
      {
        "symbol": "写",
        "reading": "xiě",
        "meaning": "menulis",
        "mnemonic": "Menulis aksara, surat, atau catatan.",
        "speakText": "写"
      },
      {
        "symbol": "读",
        "reading": "dú",
        "meaning": "membaca nyaring",
        "mnemonic": "Membaca teks pelajaran atau aksara.",
        "speakText": "读"
      },
      {
        "symbol": "汉字",
        "reading": "Hànzì",
        "meaning": "aksara Hanzi",
        "mnemonic": "Tulisan karakter Mandarin.",
        "speakText": "汉字"
      },
      {
        "symbol": "听",
        "reading": "tīng",
        "meaning": "mendengarkan",
        "mnemonic": "Menyimak audio maupun percakapan.",
        "speakText": "听"
      }
    ]
  },
  "zh-hsk1-u15-praktik-4-pilar": {
    "headline": "Menerapkan Skill & kemungkinan Sehari-hari",
    "subtitle": "Kuasai kosakata & pola kalimat skill & kemungkinan sebelum mulai kuis.",
    "items": [
      {
        "symbol": "会",
        "reading": "huì",
        "meaning": "bisa (hasil belajar)",
        "mnemonic": "Dipakai untuk bahasa, menyetir, menulis, memasak.",
        "speakText": "会"
      },
      {
        "symbol": "能",
        "reading": "néng",
        "meaning": "bisa / sanggup / boleh",
        "mnemonic": "Merujuk kemampuan fisik, jadwal, atau izin.",
        "speakText": "能"
      },
      {
        "symbol": "写",
        "reading": "xiě",
        "meaning": "menulis",
        "mnemonic": "Menulis aksara, surat, atau catatan.",
        "speakText": "写"
      },
      {
        "symbol": "读",
        "reading": "dú",
        "meaning": "membaca nyaring",
        "mnemonic": "Membaca teks pelajaran atau aksara.",
        "speakText": "读"
      },
      {
        "symbol": "汉字",
        "reading": "Hànzì",
        "meaning": "aksara Hanzi",
        "mnemonic": "Tulisan karakter Mandarin.",
        "speakText": "汉字"
      },
      {
        "symbol": "听",
        "reading": "tīng",
        "meaning": "mendengarkan",
        "mnemonic": "Menyimak audio maupun percakapan.",
        "speakText": "听"
      }
    ]
  },
  "zh-hsk1-u16-kosakata": {
    "headline": "Mengenal Kosakata Aktivitas tuntas & masa lalu",
    "subtitle": "Pahami kosakata & konteks aktivitas tuntas & masa lalu sebelum berlatih.",
    "items": [
      {
        "symbol": "了",
        "reading": "le (netral)",
        "meaning": "penanda selesai / situasi baru",
        "mnemonic": "Muncul setelah kata kerja selesai atau di akhir perubahan baru.",
        "speakText": "了"
      },
      {
        "symbol": "已经",
        "reading": "yǐjīng",
        "meaning": "sudah / telah",
        "mnemonic": "Sering berpasangan dengan 了 di akhir kalimat.",
        "speakText": "已经"
      },
      {
        "symbol": "还没",
        "reading": "hái méi",
        "meaning": "belum",
        "mnemonic": "Selalu dipakai untuk menyangkal hal yang belum terjadi.",
        "speakText": "还没"
      },
      {
        "symbol": "看完",
        "reading": "kànwán",
        "meaning": "selesai membaca / menonton",
        "mnemonic": "完 di belakang kata kerja berarti tuntas.",
        "speakText": "看完"
      },
      {
        "symbol": "早上",
        "reading": "zǎoshang",
        "meaning": "pagi hari",
        "mnemonic": "Sekitar pukul 06.00–09.00.",
        "speakText": "早上"
      }
    ]
  },
  "zh-hsk1-u16-pola-kalimat": {
    "headline": "Merangkai Kalimat Aktivitas tuntas & masa lalu",
    "subtitle": "Pahami kosakata & konteks aktivitas tuntas & masa lalu sebelum berlatih.",
    "items": [
      {
        "symbol": "还没",
        "reading": "hái méi",
        "meaning": "belum",
        "mnemonic": "Selalu dipakai untuk menyangkal hal yang belum terjadi.",
        "speakText": "还没"
      },
      {
        "symbol": "看完",
        "reading": "kànwán",
        "meaning": "selesai membaca / menonton",
        "mnemonic": "完 di belakang kata kerja berarti tuntas.",
        "speakText": "看完"
      },
      {
        "symbol": "早上",
        "reading": "zǎoshang",
        "meaning": "pagi hari",
        "mnemonic": "Sekitar pukul 06.00–09.00.",
        "speakText": "早上"
      },
      {
        "symbol": "早饭",
        "reading": "zǎofàn",
        "meaning": "sarapan pagi",
        "mnemonic": "Gabungan 早 (pagi) + 饭 (makanan).",
        "speakText": "早饭"
      },
      {
        "symbol": "电影",
        "reading": "diànyǐng",
        "meaning": "film bioskop",
        "mnemonic": "Gabungan 电 (listrik) + 影 (bayangan).",
        "speakText": "电影"
      }
    ]
  },
  "zh-hsk1-u16-kontras": {
    "headline": "Membedakan Nuansa Aktivitas tuntas & masa lalu",
    "subtitle": "Pahami kosakata & konteks aktivitas tuntas & masa lalu sebelum berlatih.",
    "items": [
      {
        "symbol": "早上",
        "reading": "zǎoshang",
        "meaning": "pagi hari",
        "mnemonic": "Sekitar pukul 06.00–09.00.",
        "speakText": "早上"
      },
      {
        "symbol": "早饭",
        "reading": "zǎofàn",
        "meaning": "sarapan pagi",
        "mnemonic": "Gabungan 早 (pagi) + 饭 (makanan).",
        "speakText": "早饭"
      },
      {
        "symbol": "电影",
        "reading": "diànyǐng",
        "meaning": "film bioskop",
        "mnemonic": "Gabungan 电 (listrik) + 影 (bayangan).",
        "speakText": "电影"
      },
      {
        "symbol": "认识",
        "reading": "rènshi",
        "meaning": "kenal",
        "mnemonic": "Sudah saling mengenal sebelumnya.",
        "speakText": "认识"
      },
      {
        "symbol": "开始",
        "reading": "kāishǐ",
        "meaning": "mulai / memulai",
        "mnemonic": "Memulai pelajaran, rapat, atau perjalanan.",
        "speakText": "开始"
      }
    ]
  },
  "zh-hsk1-u16-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Aktivitas tuntas & masa lalu",
    "subtitle": "Pahami kosakata & konteks aktivitas tuntas & masa lalu sebelum berlatih.",
    "items": [
      {
        "symbol": "早饭",
        "reading": "zǎofàn",
        "meaning": "sarapan pagi",
        "mnemonic": "Gabungan 早 (pagi) + 饭 (makanan).",
        "speakText": "早饭"
      },
      {
        "symbol": "电影",
        "reading": "diànyǐng",
        "meaning": "film bioskop",
        "mnemonic": "Gabungan 电 (listrik) + 影 (bayangan).",
        "speakText": "电影"
      },
      {
        "symbol": "认识",
        "reading": "rènshi",
        "meaning": "kenal",
        "mnemonic": "Sudah saling mengenal sebelumnya.",
        "speakText": "认识"
      },
      {
        "symbol": "开始",
        "reading": "kāishǐ",
        "meaning": "mulai / memulai",
        "mnemonic": "Memulai pelajaran, rapat, atau perjalanan.",
        "speakText": "开始"
      },
      {
        "symbol": "知道",
        "reading": "zhīdào",
        "meaning": "tahu / mengetahui",
        "mnemonic": "Jangan tambahkan 了 bila sifatnya keadaan umum.",
        "speakText": "知道"
      },
      {
        "symbol": "了",
        "reading": "le (netral)",
        "meaning": "penanda selesai / situasi baru",
        "mnemonic": "Muncul setelah kata kerja selesai atau di akhir perubahan baru.",
        "speakText": "了"
      }
    ]
  },
  "zh-hsk1-u16-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Aktivitas tuntas & masa",
    "subtitle": "Pahami kosakata & konteks aktivitas tuntas & masa lalu sebelum berlatih.",
    "items": [
      {
        "symbol": "已经",
        "reading": "yǐjīng",
        "meaning": "sudah / telah",
        "mnemonic": "Sering berpasangan dengan 了 di akhir kalimat.",
        "speakText": "已经"
      },
      {
        "symbol": "还没",
        "reading": "hái méi",
        "meaning": "belum",
        "mnemonic": "Selalu dipakai untuk menyangkal hal yang belum terjadi.",
        "speakText": "还没"
      },
      {
        "symbol": "看完",
        "reading": "kànwán",
        "meaning": "selesai membaca / menonton",
        "mnemonic": "完 di belakang kata kerja berarti tuntas.",
        "speakText": "看完"
      },
      {
        "symbol": "早上",
        "reading": "zǎoshang",
        "meaning": "pagi hari",
        "mnemonic": "Sekitar pukul 06.00–09.00.",
        "speakText": "早上"
      },
      {
        "symbol": "早饭",
        "reading": "zǎofàn",
        "meaning": "sarapan pagi",
        "mnemonic": "Gabungan 早 (pagi) + 饭 (makanan).",
        "speakText": "早饭"
      }
    ]
  },
  "zh-hsk1-u16-praktik-4-pilar": {
    "headline": "Menerapkan Aktivitas tuntas & masa lalu Sehar",
    "subtitle": "Pahami kosakata & konteks aktivitas tuntas & masa lalu sebelum berlatih.",
    "items": [
      {
        "symbol": "了",
        "reading": "le (netral)",
        "meaning": "penanda selesai / situasi baru",
        "mnemonic": "Muncul setelah kata kerja selesai atau di akhir perubahan baru.",
        "speakText": "了"
      },
      {
        "symbol": "已经",
        "reading": "yǐjīng",
        "meaning": "sudah / telah",
        "mnemonic": "Sering berpasangan dengan 了 di akhir kalimat.",
        "speakText": "已经"
      },
      {
        "symbol": "还没",
        "reading": "hái méi",
        "meaning": "belum",
        "mnemonic": "Selalu dipakai untuk menyangkal hal yang belum terjadi.",
        "speakText": "还没"
      },
      {
        "symbol": "看完",
        "reading": "kànwán",
        "meaning": "selesai membaca / menonton",
        "mnemonic": "完 di belakang kata kerja berarti tuntas.",
        "speakText": "看完"
      },
      {
        "symbol": "早上",
        "reading": "zǎoshang",
        "meaning": "pagi hari",
        "mnemonic": "Sekitar pukul 06.00–09.00.",
        "speakText": "早上"
      },
      {
        "symbol": "早饭",
        "reading": "zǎofàn",
        "meaning": "sarapan pagi",
        "mnemonic": "Gabungan 早 (pagi) + 饭 (makanan).",
        "speakText": "早饭"
      }
    ]
  },
  "zh-hsk1-u17-kosakata": {
    "headline": "Mengenal Kosakata Aktivitas saat ini",
    "subtitle": "Pahami kosakata & konteks aktivitas saat ini sebelum berlatih.",
    "items": [
      {
        "symbol": "正在",
        "reading": "zhèngzài",
        "meaning": "sedang (berlangsung)",
        "mnemonic": "Penanda aktivitas yang sedang berjalan sekarang.",
        "speakText": "正在"
      },
      {
        "symbol": "上班",
        "reading": "shàngbān",
        "meaning": "berangkat/masuk kerja",
        "mnemonic": "Lawan katanya 下班 (pulang kerja).",
        "speakText": "上班"
      },
      {
        "symbol": "下班",
        "reading": "xiàbān",
        "meaning": "selesai/pulang kerja",
        "mnemonic": "Selesai jam kerja kantor.",
        "speakText": "下班"
      },
      {
        "symbol": "喂",
        "reading": "wéi",
        "meaning": "halo (saat mengangkat telepon)",
        "mnemonic": "Hanya diucapkan ketika menjawab atau mengawali telepon.",
        "speakText": "喂"
      },
      {
        "symbol": "打电话",
        "reading": "dǎ diànhuà",
        "meaning": "menelepon",
        "mnemonic": "Memanggil lewat telepon.",
        "speakText": "打电话"
      }
    ]
  },
  "zh-hsk1-u17-pola-kalimat": {
    "headline": "Merangkai Kalimat Aktivitas saat ini",
    "subtitle": "Pahami kosakata & konteks aktivitas saat ini sebelum berlatih.",
    "items": [
      {
        "symbol": "下班",
        "reading": "xiàbān",
        "meaning": "selesai/pulang kerja",
        "mnemonic": "Selesai jam kerja kantor.",
        "speakText": "下班"
      },
      {
        "symbol": "喂",
        "reading": "wéi",
        "meaning": "halo (saat mengangkat telepon)",
        "mnemonic": "Hanya diucapkan ketika menjawab atau mengawali telepon.",
        "speakText": "喂"
      },
      {
        "symbol": "打电话",
        "reading": "dǎ diànhuà",
        "meaning": "menelepon",
        "mnemonic": "Memanggil lewat telepon.",
        "speakText": "打电话"
      },
      {
        "symbol": "看电视",
        "reading": "kàn diànshì",
        "meaning": "menonton televisi",
        "mnemonic": "Aktivitas santai di ruang keluarga.",
        "speakText": "看电视"
      },
      {
        "symbol": "准备",
        "reading": "zhǔnbèi",
        "meaning": "bersiap / mempersiapkan",
        "mnemonic": "Menyiapkan acara, makan malam, atau ujian.",
        "speakText": "准备"
      }
    ]
  },
  "zh-hsk1-u17-kontras": {
    "headline": "Membedakan Nuansa Aktivitas saat ini",
    "subtitle": "Pahami kosakata & konteks aktivitas saat ini sebelum berlatih.",
    "items": [
      {
        "symbol": "打电话",
        "reading": "dǎ diànhuà",
        "meaning": "menelepon",
        "mnemonic": "Memanggil lewat telepon.",
        "speakText": "打电话"
      },
      {
        "symbol": "看电视",
        "reading": "kàn diànshì",
        "meaning": "menonton televisi",
        "mnemonic": "Aktivitas santai di ruang keluarga.",
        "speakText": "看电视"
      },
      {
        "symbol": "准备",
        "reading": "zhǔnbèi",
        "meaning": "bersiap / mempersiapkan",
        "mnemonic": "Menyiapkan acara, makan malam, atau ujian.",
        "speakText": "准备"
      },
      {
        "symbol": "等",
        "reading": "děng",
        "meaning": "menunggu",
        "mnemonic": "Menunggu teman, bus, atau pesan.",
        "speakText": "等"
      },
      {
        "symbol": "写字",
        "reading": "xiězì",
        "meaning": "menulis aksara",
        "mnemonic": "Kegiatan menulis di buku atau papan.",
        "speakText": "写字"
      }
    ]
  },
  "zh-hsk1-u17-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Aktivitas saat ini",
    "subtitle": "Pahami kosakata & konteks aktivitas saat ini sebelum berlatih.",
    "items": [
      {
        "symbol": "看电视",
        "reading": "kàn diànshì",
        "meaning": "menonton televisi",
        "mnemonic": "Aktivitas santai di ruang keluarga.",
        "speakText": "看电视"
      },
      {
        "symbol": "准备",
        "reading": "zhǔnbèi",
        "meaning": "bersiap / mempersiapkan",
        "mnemonic": "Menyiapkan acara, makan malam, atau ujian.",
        "speakText": "准备"
      },
      {
        "symbol": "等",
        "reading": "děng",
        "meaning": "menunggu",
        "mnemonic": "Menunggu teman, bus, atau pesan.",
        "speakText": "等"
      },
      {
        "symbol": "写字",
        "reading": "xiězì",
        "meaning": "menulis aksara",
        "mnemonic": "Kegiatan menulis di buku atau papan.",
        "speakText": "写字"
      },
      {
        "symbol": "穿",
        "reading": "chuān",
        "meaning": "memakai (baju/sepatu)",
        "mnemonic": "Mengenakan pakaian atau jaket.",
        "speakText": "穿"
      },
      {
        "symbol": "正在",
        "reading": "zhèngzài",
        "meaning": "sedang (berlangsung)",
        "mnemonic": "Penanda aktivitas yang sedang berjalan sekarang.",
        "speakText": "正在"
      }
    ]
  },
  "zh-hsk1-u17-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Aktivitas saat ini",
    "subtitle": "Pahami kosakata & konteks aktivitas saat ini sebelum berlatih.",
    "items": [
      {
        "symbol": "上班",
        "reading": "shàngbān",
        "meaning": "berangkat/masuk kerja",
        "mnemonic": "Lawan katanya 下班 (pulang kerja).",
        "speakText": "上班"
      },
      {
        "symbol": "下班",
        "reading": "xiàbān",
        "meaning": "selesai/pulang kerja",
        "mnemonic": "Selesai jam kerja kantor.",
        "speakText": "下班"
      },
      {
        "symbol": "喂",
        "reading": "wéi",
        "meaning": "halo (saat mengangkat telepon)",
        "mnemonic": "Hanya diucapkan ketika menjawab atau mengawali telepon.",
        "speakText": "喂"
      },
      {
        "symbol": "打电话",
        "reading": "dǎ diànhuà",
        "meaning": "menelepon",
        "mnemonic": "Memanggil lewat telepon.",
        "speakText": "打电话"
      },
      {
        "symbol": "看电视",
        "reading": "kàn diànshì",
        "meaning": "menonton televisi",
        "mnemonic": "Aktivitas santai di ruang keluarga.",
        "speakText": "看电视"
      }
    ]
  },
  "zh-hsk1-u17-praktik-4-pilar": {
    "headline": "Menerapkan Aktivitas saat ini Sehari-hari",
    "subtitle": "Pahami kosakata & konteks aktivitas saat ini sebelum berlatih.",
    "items": [
      {
        "symbol": "正在",
        "reading": "zhèngzài",
        "meaning": "sedang (berlangsung)",
        "mnemonic": "Penanda aktivitas yang sedang berjalan sekarang.",
        "speakText": "正在"
      },
      {
        "symbol": "上班",
        "reading": "shàngbān",
        "meaning": "berangkat/masuk kerja",
        "mnemonic": "Lawan katanya 下班 (pulang kerja).",
        "speakText": "上班"
      },
      {
        "symbol": "下班",
        "reading": "xiàbān",
        "meaning": "selesai/pulang kerja",
        "mnemonic": "Selesai jam kerja kantor.",
        "speakText": "下班"
      },
      {
        "symbol": "喂",
        "reading": "wéi",
        "meaning": "halo (saat mengangkat telepon)",
        "mnemonic": "Hanya diucapkan ketika menjawab atau mengawali telepon.",
        "speakText": "喂"
      },
      {
        "symbol": "打电话",
        "reading": "dǎ diànhuà",
        "meaning": "menelepon",
        "mnemonic": "Memanggil lewat telepon.",
        "speakText": "打电话"
      },
      {
        "symbol": "看电视",
        "reading": "kàn diànshì",
        "meaning": "menonton televisi",
        "mnemonic": "Aktivitas santai di ruang keluarga.",
        "speakText": "看电视"
      }
    ]
  },
  "zh-hsk1-u18-kosakata": {
    "headline": "Mengenal Kosakata Tamu & keramahan",
    "subtitle": "Pahami kosakata & konteks tamu & keramahan sebelum berlatih.",
    "items": [
      {
        "symbol": "请进",
        "reading": "qǐng jìn",
        "meaning": "silakan masuk",
        "mnemonic": "Sambutan hangat di depan pintu.",
        "speakText": "请进"
      },
      {
        "symbol": "请坐",
        "reading": "qǐng zuò",
        "meaning": "silakan duduk",
        "mnemonic": "Menawarkan kursi kepada tamu.",
        "speakText": "请坐"
      },
      {
        "symbol": "欢迎",
        "reading": "huānyíng",
        "meaning": "selamat datang / menyambut",
        "mnemonic": "Ucapan ramah untuk tamu baru.",
        "speakText": "欢迎"
      },
      {
        "symbol": "吧",
        "reading": "ba (netral)",
        "meaning": "yuk / ya (nada ramah)",
        "mnemonic": "Melunakkan ajakan atau persetujuan.",
        "speakText": "吧"
      },
      {
        "symbol": "开",
        "reading": "kāi",
        "meaning": "membuka / menyalakan",
        "mnemonic": "Dipakai untuk pintu (开门), lampu, dan menyetir (开车).",
        "speakText": "开"
      }
    ]
  },
  "zh-hsk1-u18-pola-kalimat": {
    "headline": "Merangkai Kalimat Tamu & keramahan",
    "subtitle": "Pahami kosakata & konteks tamu & keramahan sebelum berlatih.",
    "items": [
      {
        "symbol": "欢迎",
        "reading": "huānyíng",
        "meaning": "selamat datang / menyambut",
        "mnemonic": "Ucapan ramah untuk tamu baru.",
        "speakText": "欢迎"
      },
      {
        "symbol": "吧",
        "reading": "ba (netral)",
        "meaning": "yuk / ya (nada ramah)",
        "mnemonic": "Melunakkan ajakan atau persetujuan.",
        "speakText": "吧"
      },
      {
        "symbol": "开",
        "reading": "kāi",
        "meaning": "membuka / menyalakan",
        "mnemonic": "Dipakai untuk pintu (开门), lampu, dan menyetir (开车).",
        "speakText": "开"
      },
      {
        "symbol": "关",
        "reading": "guān",
        "meaning": "menutup / mematikan",
        "mnemonic": "Lawan dari 开 untuk pintu, AC, lampu.",
        "speakText": "关"
      },
      {
        "symbol": "等一下",
        "reading": "děng yíxià",
        "meaning": "tunggu sebentar",
        "mnemonic": "Minta waktu sejenak kepada teman.",
        "speakText": "等一下"
      }
    ]
  },
  "zh-hsk1-u18-kontras": {
    "headline": "Membedakan Nuansa Tamu & keramahan",
    "subtitle": "Pahami kosakata & konteks tamu & keramahan sebelum berlatih.",
    "items": [
      {
        "symbol": "开",
        "reading": "kāi",
        "meaning": "membuka / menyalakan",
        "mnemonic": "Dipakai untuk pintu (开门), lampu, dan menyetir (开车).",
        "speakText": "开"
      },
      {
        "symbol": "关",
        "reading": "guān",
        "meaning": "menutup / mematikan",
        "mnemonic": "Lawan dari 开 untuk pintu, AC, lampu.",
        "speakText": "关"
      },
      {
        "symbol": "等一下",
        "reading": "děng yíxià",
        "meaning": "tunggu sebentar",
        "mnemonic": "Minta waktu sejenak kepada teman.",
        "speakText": "等一下"
      },
      {
        "symbol": "麻烦",
        "reading": "máfan",
        "meaning": "merepotkan / tolong",
        "mnemonic": "Pembuka sopan saat meminta bantuan.",
        "speakText": "麻烦"
      },
      {
        "symbol": "别",
        "reading": "bié",
        "meaning": "jangan",
        "mnemonic": "Larangan akrab pengganti 不要.",
        "speakText": "别"
      }
    ]
  },
  "zh-hsk1-u18-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Tamu & keramahan",
    "subtitle": "Pahami kosakata & konteks tamu & keramahan sebelum berlatih.",
    "items": [
      {
        "symbol": "关",
        "reading": "guān",
        "meaning": "menutup / mematikan",
        "mnemonic": "Lawan dari 开 untuk pintu, AC, lampu.",
        "speakText": "关"
      },
      {
        "symbol": "等一下",
        "reading": "děng yíxià",
        "meaning": "tunggu sebentar",
        "mnemonic": "Minta waktu sejenak kepada teman.",
        "speakText": "等一下"
      },
      {
        "symbol": "麻烦",
        "reading": "máfan",
        "meaning": "merepotkan / tolong",
        "mnemonic": "Pembuka sopan saat meminta bantuan.",
        "speakText": "麻烦"
      },
      {
        "symbol": "别",
        "reading": "bié",
        "meaning": "jangan",
        "mnemonic": "Larangan akrab pengganti 不要.",
        "speakText": "别"
      },
      {
        "symbol": "忘记",
        "reading": "wàngjì",
        "meaning": "lupa",
        "mnemonic": "Kelupaan membawa barang atau janji.",
        "speakText": "忘记"
      },
      {
        "symbol": "请进",
        "reading": "qǐng jìn",
        "meaning": "silakan masuk",
        "mnemonic": "Sambutan hangat di depan pintu.",
        "speakText": "请进"
      }
    ]
  },
  "zh-hsk1-u18-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Tamu & keramahan",
    "subtitle": "Pahami kosakata & konteks tamu & keramahan sebelum berlatih.",
    "items": [
      {
        "symbol": "请坐",
        "reading": "qǐng zuò",
        "meaning": "silakan duduk",
        "mnemonic": "Menawarkan kursi kepada tamu.",
        "speakText": "请坐"
      },
      {
        "symbol": "欢迎",
        "reading": "huānyíng",
        "meaning": "selamat datang / menyambut",
        "mnemonic": "Ucapan ramah untuk tamu baru.",
        "speakText": "欢迎"
      },
      {
        "symbol": "吧",
        "reading": "ba (netral)",
        "meaning": "yuk / ya (nada ramah)",
        "mnemonic": "Melunakkan ajakan atau persetujuan.",
        "speakText": "吧"
      },
      {
        "symbol": "开",
        "reading": "kāi",
        "meaning": "membuka / menyalakan",
        "mnemonic": "Dipakai untuk pintu (开门), lampu, dan menyetir (开车).",
        "speakText": "开"
      },
      {
        "symbol": "关",
        "reading": "guān",
        "meaning": "menutup / mematikan",
        "mnemonic": "Lawan dari 开 untuk pintu, AC, lampu.",
        "speakText": "关"
      }
    ]
  },
  "zh-hsk1-u18-praktik-4-pilar": {
    "headline": "Menerapkan Tamu & keramahan Sehari-hari",
    "subtitle": "Pahami kosakata & konteks tamu & keramahan sebelum berlatih.",
    "items": [
      {
        "symbol": "请进",
        "reading": "qǐng jìn",
        "meaning": "silakan masuk",
        "mnemonic": "Sambutan hangat di depan pintu.",
        "speakText": "请进"
      },
      {
        "symbol": "请坐",
        "reading": "qǐng zuò",
        "meaning": "silakan duduk",
        "mnemonic": "Menawarkan kursi kepada tamu.",
        "speakText": "请坐"
      },
      {
        "symbol": "欢迎",
        "reading": "huānyíng",
        "meaning": "selamat datang / menyambut",
        "mnemonic": "Ucapan ramah untuk tamu baru.",
        "speakText": "欢迎"
      },
      {
        "symbol": "吧",
        "reading": "ba (netral)",
        "meaning": "yuk / ya (nada ramah)",
        "mnemonic": "Melunakkan ajakan atau persetujuan.",
        "speakText": "吧"
      },
      {
        "symbol": "开",
        "reading": "kāi",
        "meaning": "membuka / menyalakan",
        "mnemonic": "Dipakai untuk pintu (开门), lampu, dan menyetir (开车).",
        "speakText": "开"
      },
      {
        "symbol": "关",
        "reading": "guān",
        "meaning": "menutup / mematikan",
        "mnemonic": "Lawan dari 开 untuk pintu, AC, lampu.",
        "speakText": "关"
      }
    ]
  },
  "zh-hsk1-u19-kosakata": {
    "headline": "Mengenal Kosakata Cuaca & musim",
    "subtitle": "Pahami kosakata & konteks cuaca & musim sebelum berlatih.",
    "items": [
      {
        "symbol": "天气",
        "reading": "tiānqì",
        "meaning": "cuaca",
        "mnemonic": "Topik pembuka obrolan paling aman.",
        "speakText": "天气"
      },
      {
        "symbol": "怎么样",
        "reading": "zěnmeyàng",
        "meaning": "bagaimana (keadaan/pendapat)",
        "mnemonic": "Ditanyakan di akhir topik kalimat.",
        "speakText": "怎么样"
      },
      {
        "symbol": "热",
        "reading": "rè",
        "meaning": "panas",
        "mnemonic": "Empat titik api di bawah penanda rasa hangat/panas.",
        "speakText": "热"
      },
      {
        "symbol": "冷",
        "reading": "lěng",
        "meaning": "dingin",
        "mnemonic": "Dua titik es 冫 di sisi kiri penanda dingin.",
        "speakText": "冷"
      },
      {
        "symbol": "凉快",
        "reading": "liángkuai",
        "meaning": "sejuk / adem",
        "mnemonic": "Cuaca nyaman tidak panas maupun dingin.",
        "speakText": "凉快"
      }
    ]
  },
  "zh-hsk1-u19-pola-kalimat": {
    "headline": "Merangkai Kalimat Cuaca & musim",
    "subtitle": "Pahami kosakata & konteks cuaca & musim sebelum berlatih.",
    "items": [
      {
        "symbol": "热",
        "reading": "rè",
        "meaning": "panas",
        "mnemonic": "Empat titik api di bawah penanda rasa hangat/panas.",
        "speakText": "热"
      },
      {
        "symbol": "冷",
        "reading": "lěng",
        "meaning": "dingin",
        "mnemonic": "Dua titik es 冫 di sisi kiri penanda dingin.",
        "speakText": "冷"
      },
      {
        "symbol": "凉快",
        "reading": "liángkuai",
        "meaning": "sejuk / adem",
        "mnemonic": "Cuaca nyaman tidak panas maupun dingin.",
        "speakText": "凉快"
      },
      {
        "symbol": "下雨",
        "reading": "xiàyǔ",
        "meaning": "turun hujan",
        "mnemonic": "Gabungan 下 (turun) + 雨 (hujan).",
        "speakText": "下雨"
      },
      {
        "symbol": "下雪",
        "reading": "xiàxuě",
        "meaning": "turun salju",
        "mnemonic": "Terjadi saat musim dingin di kota Utara Tiongkok.",
        "speakText": "下雪"
      }
    ]
  },
  "zh-hsk1-u19-kontras": {
    "headline": "Membedakan Nuansa Cuaca & musim",
    "subtitle": "Pahami kosakata & konteks cuaca & musim sebelum berlatih.",
    "items": [
      {
        "symbol": "凉快",
        "reading": "liángkuai",
        "meaning": "sejuk / adem",
        "mnemonic": "Cuaca nyaman tidak panas maupun dingin.",
        "speakText": "凉快"
      },
      {
        "symbol": "下雨",
        "reading": "xiàyǔ",
        "meaning": "turun hujan",
        "mnemonic": "Gabungan 下 (turun) + 雨 (hujan).",
        "speakText": "下雨"
      },
      {
        "symbol": "下雪",
        "reading": "xiàxuě",
        "meaning": "turun salju",
        "mnemonic": "Terjadi saat musim dingin di kota Utara Tiongkok.",
        "speakText": "下雪"
      },
      {
        "symbol": "晴天",
        "reading": "qíngtiān",
        "meaning": "hari cerah",
        "mnemonic": "Cuaca berawan cerah bersinar matahari.",
        "speakText": "晴天"
      },
      {
        "symbol": "冬天",
        "reading": "dōngtiān",
        "meaning": "musim dingin",
        "mnemonic": "Salah satu dari 4 musim.",
        "speakText": "冬天"
      }
    ]
  },
  "zh-hsk1-u19-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Cuaca & musim",
    "subtitle": "Pahami kosakata & konteks cuaca & musim sebelum berlatih.",
    "items": [
      {
        "symbol": "下雨",
        "reading": "xiàyǔ",
        "meaning": "turun hujan",
        "mnemonic": "Gabungan 下 (turun) + 雨 (hujan).",
        "speakText": "下雨"
      },
      {
        "symbol": "下雪",
        "reading": "xiàxuě",
        "meaning": "turun salju",
        "mnemonic": "Terjadi saat musim dingin di kota Utara Tiongkok.",
        "speakText": "下雪"
      },
      {
        "symbol": "晴天",
        "reading": "qíngtiān",
        "meaning": "hari cerah",
        "mnemonic": "Cuaca berawan cerah bersinar matahari.",
        "speakText": "晴天"
      },
      {
        "symbol": "冬天",
        "reading": "dōngtiān",
        "meaning": "musim dingin",
        "mnemonic": "Salah satu dari 4 musim.",
        "speakText": "冬天"
      },
      {
        "symbol": "夏天",
        "reading": "xiàtiān",
        "meaning": "musim panas",
        "mnemonic": "Musim hangat identik dengan buah semangka dan pantai.",
        "speakText": "夏天"
      },
      {
        "symbol": "天气",
        "reading": "tiānqì",
        "meaning": "cuaca",
        "mnemonic": "Topik pembuka obrolan paling aman.",
        "speakText": "天气"
      }
    ]
  },
  "zh-hsk1-u19-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Cuaca & musim",
    "subtitle": "Pahami kosakata & konteks cuaca & musim sebelum berlatih.",
    "items": [
      {
        "symbol": "怎么样",
        "reading": "zěnmeyàng",
        "meaning": "bagaimana (keadaan/pendapat)",
        "mnemonic": "Ditanyakan di akhir topik kalimat.",
        "speakText": "怎么样"
      },
      {
        "symbol": "热",
        "reading": "rè",
        "meaning": "panas",
        "mnemonic": "Empat titik api di bawah penanda rasa hangat/panas.",
        "speakText": "热"
      },
      {
        "symbol": "冷",
        "reading": "lěng",
        "meaning": "dingin",
        "mnemonic": "Dua titik es 冫 di sisi kiri penanda dingin.",
        "speakText": "冷"
      },
      {
        "symbol": "凉快",
        "reading": "liángkuai",
        "meaning": "sejuk / adem",
        "mnemonic": "Cuaca nyaman tidak panas maupun dingin.",
        "speakText": "凉快"
      },
      {
        "symbol": "下雨",
        "reading": "xiàyǔ",
        "meaning": "turun hujan",
        "mnemonic": "Gabungan 下 (turun) + 雨 (hujan).",
        "speakText": "下雨"
      }
    ]
  },
  "zh-hsk1-u19-praktik-4-pilar": {
    "headline": "Menerapkan Cuaca & musim Sehari-hari",
    "subtitle": "Pahami kosakata & konteks cuaca & musim sebelum berlatih.",
    "items": [
      {
        "symbol": "天气",
        "reading": "tiānqì",
        "meaning": "cuaca",
        "mnemonic": "Topik pembuka obrolan paling aman.",
        "speakText": "天气"
      },
      {
        "symbol": "怎么样",
        "reading": "zěnmeyàng",
        "meaning": "bagaimana (keadaan/pendapat)",
        "mnemonic": "Ditanyakan di akhir topik kalimat.",
        "speakText": "怎么样"
      },
      {
        "symbol": "热",
        "reading": "rè",
        "meaning": "panas",
        "mnemonic": "Empat titik api di bawah penanda rasa hangat/panas.",
        "speakText": "热"
      },
      {
        "symbol": "冷",
        "reading": "lěng",
        "meaning": "dingin",
        "mnemonic": "Dua titik es 冫 di sisi kiri penanda dingin.",
        "speakText": "冷"
      },
      {
        "symbol": "凉快",
        "reading": "liángkuai",
        "meaning": "sejuk / adem",
        "mnemonic": "Cuaca nyaman tidak panas maupun dingin.",
        "speakText": "凉快"
      },
      {
        "symbol": "下雨",
        "reading": "xiàyǔ",
        "meaning": "turun hujan",
        "mnemonic": "Gabungan 下 (turun) + 雨 (hujan).",
        "speakText": "下雨"
      }
    ]
  },
  "zh-hsk1-u20-kosakata": {
    "headline": "Mengenal Kosakata Kesehatan & alasan izin",
    "subtitle": "Pahami kosakata & konteks kesehatan & alasan izin sebelum berlatih.",
    "items": [
      {
        "symbol": "为什么",
        "reading": "wèishénme",
        "meaning": "mengapa / kenapa",
        "mnemonic": "Menanyakan sebab kejadian atau keputusan.",
        "speakText": "为什么"
      },
      {
        "symbol": "因为",
        "reading": "yīnwèi",
        "meaning": "karena",
        "mnemonic": "Selalu dipasangkan dengan 所以.",
        "speakText": "因为"
      },
      {
        "symbol": "所以",
        "reading": "suǒyǐ",
        "meaning": "maka / jadi / oleh karena itu",
        "mnemonic": "Menunjukkan hasil akibat dari 因为.",
        "speakText": "所以"
      },
      {
        "symbol": "生病",
        "reading": "shēngbìng",
        "meaning": "jatuh sakit",
        "mnemonic": "Kata umum saat badan kurang sehat.",
        "speakText": "生病"
      },
      {
        "symbol": "感冒",
        "reading": "gǎnmào",
        "meaning": "masuk angin / pilek flu",
        "mnemonic": "Penyakit ringan yang paling umum.",
        "speakText": "感冒"
      }
    ]
  },
  "zh-hsk1-u20-pola-kalimat": {
    "headline": "Merangkai Kalimat Kesehatan & alasan izin",
    "subtitle": "Pahami kosakata & konteks kesehatan & alasan izin sebelum berlatih.",
    "items": [
      {
        "symbol": "所以",
        "reading": "suǒyǐ",
        "meaning": "maka / jadi / oleh karena itu",
        "mnemonic": "Menunjukkan hasil akibat dari 因为.",
        "speakText": "所以"
      },
      {
        "symbol": "生病",
        "reading": "shēngbìng",
        "meaning": "jatuh sakit",
        "mnemonic": "Kata umum saat badan kurang sehat.",
        "speakText": "生病"
      },
      {
        "symbol": "感冒",
        "reading": "gǎnmào",
        "meaning": "masuk angin / pilek flu",
        "mnemonic": "Penyakit ringan yang paling umum.",
        "speakText": "感冒"
      },
      {
        "symbol": "舒服",
        "reading": "shūfu",
        "meaning": "nyaman / enak badan",
        "mnemonic": "Bentuk negatif 不舒服 artinya tidak enak badan.",
        "speakText": "舒服"
      },
      {
        "symbol": "吃药",
        "reading": "chī yào",
        "meaning": "minum obat",
        "mnemonic": "Mandarin menggunakan kata kerja 吃 ('makan obat').",
        "speakText": "吃药"
      }
    ]
  },
  "zh-hsk1-u20-kontras": {
    "headline": "Membedakan Nuansa Kesehatan & alasan izin",
    "subtitle": "Pahami kosakata & konteks kesehatan & alasan izin sebelum berlatih.",
    "items": [
      {
        "symbol": "感冒",
        "reading": "gǎnmào",
        "meaning": "masuk angin / pilek flu",
        "mnemonic": "Penyakit ringan yang paling umum.",
        "speakText": "感冒"
      },
      {
        "symbol": "舒服",
        "reading": "shūfu",
        "meaning": "nyaman / enak badan",
        "mnemonic": "Bentuk negatif 不舒服 artinya tidak enak badan.",
        "speakText": "舒服"
      },
      {
        "symbol": "吃药",
        "reading": "chī yào",
        "meaning": "minum obat",
        "mnemonic": "Mandarin menggunakan kata kerja 吃 ('makan obat').",
        "speakText": "吃药"
      },
      {
        "symbol": "累",
        "reading": "lèi",
        "meaning": "lelah / capek",
        "mnemonic": "Kata sifat kelelahan fisik atau pikiran.",
        "speakText": "累"
      },
      {
        "symbol": "身体",
        "reading": "shēntǐ",
        "meaning": "kesehatan / tubuh",
        "mnemonic": "Sering dipakai dalam salam: 身体健康!",
        "speakText": "身体"
      }
    ]
  },
  "zh-hsk1-u20-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Kesehatan & alasan izin",
    "subtitle": "Pahami kosakata & konteks kesehatan & alasan izin sebelum berlatih.",
    "items": [
      {
        "symbol": "舒服",
        "reading": "shūfu",
        "meaning": "nyaman / enak badan",
        "mnemonic": "Bentuk negatif 不舒服 artinya tidak enak badan.",
        "speakText": "舒服"
      },
      {
        "symbol": "吃药",
        "reading": "chī yào",
        "meaning": "minum obat",
        "mnemonic": "Mandarin menggunakan kata kerja 吃 ('makan obat').",
        "speakText": "吃药"
      },
      {
        "symbol": "累",
        "reading": "lèi",
        "meaning": "lelah / capek",
        "mnemonic": "Kata sifat kelelahan fisik atau pikiran.",
        "speakText": "累"
      },
      {
        "symbol": "身体",
        "reading": "shēntǐ",
        "meaning": "kesehatan / tubuh",
        "mnemonic": "Sering dipakai dalam salam: 身体健康!",
        "speakText": "身体"
      },
      {
        "symbol": "对不起",
        "reading": "duìbuqǐ",
        "meaning": "mohon maaf",
        "mnemonic": "Permintaan maaf atas kesalahan atau izin.",
        "speakText": "对不起"
      },
      {
        "symbol": "为什么",
        "reading": "wèishénme",
        "meaning": "mengapa / kenapa",
        "mnemonic": "Menanyakan sebab kejadian atau keputusan.",
        "speakText": "为什么"
      }
    ]
  },
  "zh-hsk1-u20-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Kesehatan & alasan izin",
    "subtitle": "Pahami kosakata & konteks kesehatan & alasan izin sebelum berlatih.",
    "items": [
      {
        "symbol": "因为",
        "reading": "yīnwèi",
        "meaning": "karena",
        "mnemonic": "Selalu dipasangkan dengan 所以.",
        "speakText": "因为"
      },
      {
        "symbol": "所以",
        "reading": "suǒyǐ",
        "meaning": "maka / jadi / oleh karena itu",
        "mnemonic": "Menunjukkan hasil akibat dari 因为.",
        "speakText": "所以"
      },
      {
        "symbol": "生病",
        "reading": "shēngbìng",
        "meaning": "jatuh sakit",
        "mnemonic": "Kata umum saat badan kurang sehat.",
        "speakText": "生病"
      },
      {
        "symbol": "感冒",
        "reading": "gǎnmào",
        "meaning": "masuk angin / pilek flu",
        "mnemonic": "Penyakit ringan yang paling umum.",
        "speakText": "感冒"
      },
      {
        "symbol": "舒服",
        "reading": "shūfu",
        "meaning": "nyaman / enak badan",
        "mnemonic": "Bentuk negatif 不舒服 artinya tidak enak badan.",
        "speakText": "舒服"
      }
    ]
  },
  "zh-hsk1-u20-praktik-4-pilar": {
    "headline": "Menerapkan Kesehatan & alasan izin Sehari-hari",
    "subtitle": "Pahami kosakata & konteks kesehatan & alasan izin sebelum berlatih.",
    "items": [
      {
        "symbol": "为什么",
        "reading": "wèishénme",
        "meaning": "mengapa / kenapa",
        "mnemonic": "Menanyakan sebab kejadian atau keputusan.",
        "speakText": "为什么"
      },
      {
        "symbol": "因为",
        "reading": "yīnwèi",
        "meaning": "karena",
        "mnemonic": "Selalu dipasangkan dengan 所以.",
        "speakText": "因为"
      },
      {
        "symbol": "所以",
        "reading": "suǒyǐ",
        "meaning": "maka / jadi / oleh karena itu",
        "mnemonic": "Menunjukkan hasil akibat dari 因为.",
        "speakText": "所以"
      },
      {
        "symbol": "生病",
        "reading": "shēngbìng",
        "meaning": "jatuh sakit",
        "mnemonic": "Kata umum saat badan kurang sehat.",
        "speakText": "生病"
      },
      {
        "symbol": "感冒",
        "reading": "gǎnmào",
        "meaning": "masuk angin / pilek flu",
        "mnemonic": "Penyakit ringan yang paling umum.",
        "speakText": "感冒"
      },
      {
        "symbol": "舒服",
        "reading": "shūfu",
        "meaning": "nyaman / enak badan",
        "mnemonic": "Bentuk negatif 不舒服 artinya tidak enak badan.",
        "speakText": "舒服"
      }
    ]
  },
  "zh-hsk1-u21-kosakata": {
    "headline": "Mengenal Kosakata Kerja & kolaborasi tim",
    "subtitle": "Pahami kosakata & konteks kerja & kolaborasi tim sebelum berlatih.",
    "items": [
      {
        "symbol": "公司",
        "reading": "gōngsī",
        "meaning": "perusahaan / kantor",
        "mnemonic": "Tempat kerja profesional.",
        "speakText": "公司"
      },
      {
        "symbol": "同事",
        "reading": "tóngshì",
        "meaning": "rekan kerja",
        "mnemonic": "Gabungan 同 (sama) + 事 (urusan).",
        "speakText": "同事"
      },
      {
        "symbol": "一起",
        "reading": "yìqǐ",
        "meaning": "bersama-sama",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "一起"
      },
      {
        "symbol": "开会",
        "reading": "kāihuì",
        "meaning": "mengadakan rapat",
        "mnemonic": "Pertemuan kerja tim atau klien.",
        "speakText": "开会"
      },
      {
        "symbol": "邮件",
        "reading": "yóujiàn",
        "meaning": "email / surat elektronik",
        "mnemonic": "Pesan kerja tertulis.",
        "speakText": "邮件"
      }
    ]
  },
  "zh-hsk1-u21-pola-kalimat": {
    "headline": "Merangkai Kalimat Kerja & kolaborasi tim",
    "subtitle": "Pahami kosakata & konteks kerja & kolaborasi tim sebelum berlatih.",
    "items": [
      {
        "symbol": "一起",
        "reading": "yìqǐ",
        "meaning": "bersama-sama",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "一起"
      },
      {
        "symbol": "开会",
        "reading": "kāihuì",
        "meaning": "mengadakan rapat",
        "mnemonic": "Pertemuan kerja tim atau klien.",
        "speakText": "开会"
      },
      {
        "symbol": "邮件",
        "reading": "yóujiàn",
        "meaning": "email / surat elektronik",
        "mnemonic": "Pesan kerja tertulis.",
        "speakText": "邮件"
      },
      {
        "symbol": "问题",
        "reading": "wèntí",
        "meaning": "pertanyaan / masalah",
        "mnemonic": "Dipakai saat diskusi kelas maupun kantor.",
        "speakText": "问题"
      },
      {
        "symbol": "回答",
        "reading": "huídá",
        "meaning": "menjawab",
        "mnemonic": "Merespons pertanyaan dari pengajar atau klien.",
        "speakText": "回答"
      }
    ]
  },
  "zh-hsk1-u21-kontras": {
    "headline": "Membedakan Nuansa Kerja & kolaborasi tim",
    "subtitle": "Pahami kosakata & konteks kerja & kolaborasi tim sebelum berlatih.",
    "items": [
      {
        "symbol": "邮件",
        "reading": "yóujiàn",
        "meaning": "email / surat elektronik",
        "mnemonic": "Pesan kerja tertulis.",
        "speakText": "邮件"
      },
      {
        "symbol": "问题",
        "reading": "wèntí",
        "meaning": "pertanyaan / masalah",
        "mnemonic": "Dipakai saat diskusi kelas maupun kantor.",
        "speakText": "问题"
      },
      {
        "symbol": "回答",
        "reading": "huídá",
        "meaning": "menjawab",
        "mnemonic": "Merespons pertanyaan dari pengajar atau klien.",
        "speakText": "回答"
      },
      {
        "symbol": "找",
        "reading": "zhǎo",
        "meaning": "mencari / menemui",
        "mnemonic": "Dipakai di kantor untuk mencari orang atau barang.",
        "speakText": "找"
      },
      {
        "symbol": "完成",
        "reading": "wánchéng",
        "meaning": "menyelesaikan (tugas/proyek)",
        "mnemonic": "Menuntaskan laporan atau pekerjaan.",
        "speakText": "完成"
      }
    ]
  },
  "zh-hsk1-u21-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Kerja & kolaborasi tim",
    "subtitle": "Pahami kosakata & konteks kerja & kolaborasi tim sebelum berlatih.",
    "items": [
      {
        "symbol": "问题",
        "reading": "wèntí",
        "meaning": "pertanyaan / masalah",
        "mnemonic": "Dipakai saat diskusi kelas maupun kantor.",
        "speakText": "问题"
      },
      {
        "symbol": "回答",
        "reading": "huídá",
        "meaning": "menjawab",
        "mnemonic": "Merespons pertanyaan dari pengajar atau klien.",
        "speakText": "回答"
      },
      {
        "symbol": "找",
        "reading": "zhǎo",
        "meaning": "mencari / menemui",
        "mnemonic": "Dipakai di kantor untuk mencari orang atau barang.",
        "speakText": "找"
      },
      {
        "symbol": "完成",
        "reading": "wánchéng",
        "meaning": "menyelesaikan (tugas/proyek)",
        "mnemonic": "Menuntaskan laporan atau pekerjaan.",
        "speakText": "完成"
      },
      {
        "symbol": "非常",
        "reading": "fēicháng",
        "meaning": "sangat / luar biasa",
        "mnemonic": "Lebih kuat daripada 很.",
        "speakText": "非常"
      },
      {
        "symbol": "公司",
        "reading": "gōngsī",
        "meaning": "perusahaan / kantor",
        "mnemonic": "Tempat kerja profesional.",
        "speakText": "公司"
      }
    ]
  },
  "zh-hsk1-u21-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Kerja & kolaborasi tim",
    "subtitle": "Pahami kosakata & konteks kerja & kolaborasi tim sebelum berlatih.",
    "items": [
      {
        "symbol": "同事",
        "reading": "tóngshì",
        "meaning": "rekan kerja",
        "mnemonic": "Gabungan 同 (sama) + 事 (urusan).",
        "speakText": "同事"
      },
      {
        "symbol": "一起",
        "reading": "yìqǐ",
        "meaning": "bersama-sama",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "一起"
      },
      {
        "symbol": "开会",
        "reading": "kāihuì",
        "meaning": "mengadakan rapat",
        "mnemonic": "Pertemuan kerja tim atau klien.",
        "speakText": "开会"
      },
      {
        "symbol": "邮件",
        "reading": "yóujiàn",
        "meaning": "email / surat elektronik",
        "mnemonic": "Pesan kerja tertulis.",
        "speakText": "邮件"
      },
      {
        "symbol": "问题",
        "reading": "wèntí",
        "meaning": "pertanyaan / masalah",
        "mnemonic": "Dipakai saat diskusi kelas maupun kantor.",
        "speakText": "问题"
      }
    ]
  },
  "zh-hsk1-u21-praktik-4-pilar": {
    "headline": "Menerapkan Kerja & kolaborasi tim Sehari-hari",
    "subtitle": "Pahami kosakata & konteks kerja & kolaborasi tim sebelum berlatih.",
    "items": [
      {
        "symbol": "公司",
        "reading": "gōngsī",
        "meaning": "perusahaan / kantor",
        "mnemonic": "Tempat kerja profesional.",
        "speakText": "公司"
      },
      {
        "symbol": "同事",
        "reading": "tóngshì",
        "meaning": "rekan kerja",
        "mnemonic": "Gabungan 同 (sama) + 事 (urusan).",
        "speakText": "同事"
      },
      {
        "symbol": "一起",
        "reading": "yìqǐ",
        "meaning": "bersama-sama",
        "mnemonic": "Selalu diletakkan sebelum kata kerja.",
        "speakText": "一起"
      },
      {
        "symbol": "开会",
        "reading": "kāihuì",
        "meaning": "mengadakan rapat",
        "mnemonic": "Pertemuan kerja tim atau klien.",
        "speakText": "开会"
      },
      {
        "symbol": "邮件",
        "reading": "yóujiàn",
        "meaning": "email / surat elektronik",
        "mnemonic": "Pesan kerja tertulis.",
        "speakText": "邮件"
      },
      {
        "symbol": "问题",
        "reading": "wèntí",
        "meaning": "pertanyaan / masalah",
        "mnemonic": "Dipakai saat diskusi kelas maupun kantor.",
        "speakText": "问题"
      }
    ]
  },
  "zh-hsk1-u22-kosakata": {
    "headline": "Mengenal Kosakata Hobi & waktu luang",
    "subtitle": "Pahami kosakata & konteks hobi & waktu luang sebelum berlatih.",
    "items": [
      {
        "symbol": "常常",
        "reading": "chángcháng",
        "meaning": "sering",
        "mnemonic": "Kata keterangan frekuensi rutin.",
        "speakText": "常常"
      },
      {
        "symbol": "最",
        "reading": "zuì",
        "meaning": "paling",
        "mnemonic": "Menyatakan tingkatan tertinggi sebelum suka/sifat.",
        "speakText": "最"
      },
      {
        "symbol": "音乐",
        "reading": "yīnyuè",
        "meaning": "musik",
        "mnemonic": "Lagu maupun instrumental.",
        "speakText": "音乐"
      },
      {
        "symbol": "唱歌",
        "reading": "chànggē",
        "meaning": "bernyanyi",
        "mnemonic": "Aktivitas karaoke atau menyanyi lagu.",
        "speakText": "唱歌"
      },
      {
        "symbol": "踢足球",
        "reading": "tī zúqiú",
        "meaning": "bermain sepak bola",
        "mnemonic": "Khusus kaki memakai kata kerja 踢.",
        "speakText": "踢足球"
      }
    ]
  },
  "zh-hsk1-u22-pola-kalimat": {
    "headline": "Merangkai Kalimat Hobi & waktu luang",
    "subtitle": "Pahami kosakata & konteks hobi & waktu luang sebelum berlatih.",
    "items": [
      {
        "symbol": "音乐",
        "reading": "yīnyuè",
        "meaning": "musik",
        "mnemonic": "Lagu maupun instrumental.",
        "speakText": "音乐"
      },
      {
        "symbol": "唱歌",
        "reading": "chànggē",
        "meaning": "bernyanyi",
        "mnemonic": "Aktivitas karaoke atau menyanyi lagu.",
        "speakText": "唱歌"
      },
      {
        "symbol": "踢足球",
        "reading": "tī zúqiú",
        "meaning": "bermain sepak bola",
        "mnemonic": "Khusus kaki memakai kata kerja 踢.",
        "speakText": "踢足球"
      },
      {
        "symbol": "打篮球",
        "reading": "dǎ lánqiú",
        "meaning": "bermain basket",
        "mnemonic": "Olahraga tangan memakai kata kerja 打.",
        "speakText": "打篮球"
      },
      {
        "symbol": "跑步",
        "reading": "pǎobù",
        "meaning": "berlari / jogging",
        "mnemonic": "Olahraga lari pagi atau sore.",
        "speakText": "跑步"
      }
    ]
  },
  "zh-hsk1-u22-kontras": {
    "headline": "Membedakan Nuansa Hobi & waktu luang",
    "subtitle": "Pahami kosakata & konteks hobi & waktu luang sebelum berlatih.",
    "items": [
      {
        "symbol": "踢足球",
        "reading": "tī zúqiú",
        "meaning": "bermain sepak bola",
        "mnemonic": "Khusus kaki memakai kata kerja 踢.",
        "speakText": "踢足球"
      },
      {
        "symbol": "打篮球",
        "reading": "dǎ lánqiú",
        "meaning": "bermain basket",
        "mnemonic": "Olahraga tangan memakai kata kerja 打.",
        "speakText": "打篮球"
      },
      {
        "symbol": "跑步",
        "reading": "pǎobù",
        "meaning": "berlari / jogging",
        "mnemonic": "Olahraga lari pagi atau sore.",
        "speakText": "跑步"
      },
      {
        "symbol": "游泳",
        "reading": "yóuyǒng",
        "meaning": "berenang",
        "mnemonic": "Memakai radikal air 氵 di kedua karakternya.",
        "speakText": "游泳"
      },
      {
        "symbol": "公园",
        "reading": "gōngyuán",
        "meaning": "taman kota",
        "mnemonic": "Ruang publik hijau untuk jalan santai.",
        "speakText": "公园"
      }
    ]
  },
  "zh-hsk1-u22-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Hobi & waktu luang",
    "subtitle": "Pahami kosakata & konteks hobi & waktu luang sebelum berlatih.",
    "items": [
      {
        "symbol": "打篮球",
        "reading": "dǎ lánqiú",
        "meaning": "bermain basket",
        "mnemonic": "Olahraga tangan memakai kata kerja 打.",
        "speakText": "打篮球"
      },
      {
        "symbol": "跑步",
        "reading": "pǎobù",
        "meaning": "berlari / jogging",
        "mnemonic": "Olahraga lari pagi atau sore.",
        "speakText": "跑步"
      },
      {
        "symbol": "游泳",
        "reading": "yóuyǒng",
        "meaning": "berenang",
        "mnemonic": "Memakai radikal air 氵 di kedua karakternya.",
        "speakText": "游泳"
      },
      {
        "symbol": "公园",
        "reading": "gōngyuán",
        "meaning": "taman kota",
        "mnemonic": "Ruang publik hijau untuk jalan santai.",
        "speakText": "公园"
      },
      {
        "symbol": "快乐",
        "reading": "kuàilè",
        "meaning": "bahagia / gembira",
        "mnemonic": "Dipakai dalam ucapan selamat: 生日快乐!.",
        "speakText": "快乐"
      },
      {
        "symbol": "常常",
        "reading": "chángcháng",
        "meaning": "sering",
        "mnemonic": "Kata keterangan frekuensi rutin.",
        "speakText": "常常"
      }
    ]
  },
  "zh-hsk1-u22-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Hobi & waktu luang",
    "subtitle": "Pahami kosakata & konteks hobi & waktu luang sebelum berlatih.",
    "items": [
      {
        "symbol": "最",
        "reading": "zuì",
        "meaning": "paling",
        "mnemonic": "Menyatakan tingkatan tertinggi sebelum suka/sifat.",
        "speakText": "最"
      },
      {
        "symbol": "音乐",
        "reading": "yīnyuè",
        "meaning": "musik",
        "mnemonic": "Lagu maupun instrumental.",
        "speakText": "音乐"
      },
      {
        "symbol": "唱歌",
        "reading": "chànggē",
        "meaning": "bernyanyi",
        "mnemonic": "Aktivitas karaoke atau menyanyi lagu.",
        "speakText": "唱歌"
      },
      {
        "symbol": "踢足球",
        "reading": "tī zúqiú",
        "meaning": "bermain sepak bola",
        "mnemonic": "Khusus kaki memakai kata kerja 踢.",
        "speakText": "踢足球"
      },
      {
        "symbol": "打篮球",
        "reading": "dǎ lánqiú",
        "meaning": "bermain basket",
        "mnemonic": "Olahraga tangan memakai kata kerja 打.",
        "speakText": "打篮球"
      }
    ]
  },
  "zh-hsk1-u22-praktik-4-pilar": {
    "headline": "Menerapkan Hobi & waktu luang Sehari-hari",
    "subtitle": "Pahami kosakata & konteks hobi & waktu luang sebelum berlatih.",
    "items": [
      {
        "symbol": "常常",
        "reading": "chángcháng",
        "meaning": "sering",
        "mnemonic": "Kata keterangan frekuensi rutin.",
        "speakText": "常常"
      },
      {
        "symbol": "最",
        "reading": "zuì",
        "meaning": "paling",
        "mnemonic": "Menyatakan tingkatan tertinggi sebelum suka/sifat.",
        "speakText": "最"
      },
      {
        "symbol": "音乐",
        "reading": "yīnyuè",
        "meaning": "musik",
        "mnemonic": "Lagu maupun instrumental.",
        "speakText": "音乐"
      },
      {
        "symbol": "唱歌",
        "reading": "chànggē",
        "meaning": "bernyanyi",
        "mnemonic": "Aktivitas karaoke atau menyanyi lagu.",
        "speakText": "唱歌"
      },
      {
        "symbol": "踢足球",
        "reading": "tī zúqiú",
        "meaning": "bermain sepak bola",
        "mnemonic": "Khusus kaki memakai kata kerja 踢.",
        "speakText": "踢足球"
      },
      {
        "symbol": "打篮球",
        "reading": "dǎ lánqiú",
        "meaning": "bermain basket",
        "mnemonic": "Olahraga tangan memakai kata kerja 打.",
        "speakText": "打篮球"
      }
    ]
  },
  "zh-hsk1-u23-kosakata": {
    "headline": "Mengenal Kosakata Navigasi & penunjuk arah",
    "subtitle": "Pahami kosakata & konteks navigasi & penunjuk arah sebelum berlatih.",
    "items": [
      {
        "symbol": "怎么",
        "reading": "zěnme",
        "meaning": "bagaimana (cara)",
        "mnemonic": "Ditaruh sebelum kata kerja untuk tanya cara.",
        "speakText": "怎么"
      },
      {
        "symbol": "走",
        "reading": "zǒu",
        "meaning": "berjalan / berangkat",
        "mnemonic": "Berjalan kaki atau mulai jalan.",
        "speakText": "走"
      },
      {
        "symbol": "往左",
        "reading": "wǎng zuǒ",
        "meaning": "ke arah kiri",
        "mnemonic": "往 berarti 'menuju ke arah'.",
        "speakText": "往左"
      },
      {
        "symbol": "往右",
        "reading": "wǎng yòu",
        "meaning": "ke arah kanan",
        "mnemonic": "Lawan dari 往左.",
        "speakText": "往右"
      },
      {
        "symbol": "一直",
        "reading": "yìzhí",
        "meaning": "lurus terus / selalu",
        "mnemonic": "Arah jalan lurus tanpa berbelok.",
        "speakText": "一直"
      }
    ]
  },
  "zh-hsk1-u23-pola-kalimat": {
    "headline": "Merangkai Kalimat Navigasi & penunjuk arah",
    "subtitle": "Pahami kosakata & konteks navigasi & penunjuk arah sebelum berlatih.",
    "items": [
      {
        "symbol": "往左",
        "reading": "wǎng zuǒ",
        "meaning": "ke arah kiri",
        "mnemonic": "往 berarti 'menuju ke arah'.",
        "speakText": "往左"
      },
      {
        "symbol": "往右",
        "reading": "wǎng yòu",
        "meaning": "ke arah kanan",
        "mnemonic": "Lawan dari 往左.",
        "speakText": "往右"
      },
      {
        "symbol": "一直",
        "reading": "yìzhí",
        "meaning": "lurus terus / selalu",
        "mnemonic": "Arah jalan lurus tanpa berbelok.",
        "speakText": "一直"
      },
      {
        "symbol": "远",
        "reading": "yuǎn",
        "meaning": "jauh",
        "mnemonic": "Jarak jauh antara dua lokasi.",
        "speakText": "远"
      },
      {
        "symbol": "近",
        "reading": "jìn",
        "meaning": "dekat",
        "mnemonic": "Jarak dekat, mudah dijangkau jalan kaki.",
        "speakText": "近"
      }
    ]
  },
  "zh-hsk1-u23-kontras": {
    "headline": "Membedakan Nuansa Navigasi & penunjuk arah",
    "subtitle": "Pahami kosakata & konteks navigasi & penunjuk arah sebelum berlatih.",
    "items": [
      {
        "symbol": "一直",
        "reading": "yìzhí",
        "meaning": "lurus terus / selalu",
        "mnemonic": "Arah jalan lurus tanpa berbelok.",
        "speakText": "一直"
      },
      {
        "symbol": "远",
        "reading": "yuǎn",
        "meaning": "jauh",
        "mnemonic": "Jarak jauh antara dua lokasi.",
        "speakText": "远"
      },
      {
        "symbol": "近",
        "reading": "jìn",
        "meaning": "dekat",
        "mnemonic": "Jarak dekat, mudah dijangkau jalan kaki.",
        "speakText": "近"
      },
      {
        "symbol": "旁边",
        "reading": "pángbiān",
        "meaning": "di samping / sebelah",
        "mnemonic": "Menunjukkan gedung di samping target.",
        "speakText": "旁边"
      },
      {
        "symbol": "银行",
        "reading": "yínháng",
        "meaning": "bank",
        "mnemonic": "Perhatikan 行 di sini dibaca háng (bukan xíng!).",
        "speakText": "银行"
      }
    ]
  },
  "zh-hsk1-u23-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Navigasi & penunjuk arah",
    "subtitle": "Pahami kosakata & konteks navigasi & penunjuk arah sebelum berlatih.",
    "items": [
      {
        "symbol": "远",
        "reading": "yuǎn",
        "meaning": "jauh",
        "mnemonic": "Jarak jauh antara dua lokasi.",
        "speakText": "远"
      },
      {
        "symbol": "近",
        "reading": "jìn",
        "meaning": "dekat",
        "mnemonic": "Jarak dekat, mudah dijangkau jalan kaki.",
        "speakText": "近"
      },
      {
        "symbol": "旁边",
        "reading": "pángbiān",
        "meaning": "di samping / sebelah",
        "mnemonic": "Menunjukkan gedung di samping target.",
        "speakText": "旁边"
      },
      {
        "symbol": "银行",
        "reading": "yínháng",
        "meaning": "bank",
        "mnemonic": "Perhatikan 行 di sini dibaca háng (bukan xíng!).",
        "speakText": "银行"
      },
      {
        "symbol": "地图",
        "reading": "dìtú",
        "meaning": "peta",
        "mnemonic": "Bisa merujuk peta cetak maupun peta di ponsel.",
        "speakText": "地图"
      },
      {
        "symbol": "怎么",
        "reading": "zěnme",
        "meaning": "bagaimana (cara)",
        "mnemonic": "Ditaruh sebelum kata kerja untuk tanya cara.",
        "speakText": "怎么"
      }
    ]
  },
  "zh-hsk1-u23-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Navigasi & penunjuk arah",
    "subtitle": "Pahami kosakata & konteks navigasi & penunjuk arah sebelum berlatih.",
    "items": [
      {
        "symbol": "走",
        "reading": "zǒu",
        "meaning": "berjalan / berangkat",
        "mnemonic": "Berjalan kaki atau mulai jalan.",
        "speakText": "走"
      },
      {
        "symbol": "往左",
        "reading": "wǎng zuǒ",
        "meaning": "ke arah kiri",
        "mnemonic": "往 berarti 'menuju ke arah'.",
        "speakText": "往左"
      },
      {
        "symbol": "往右",
        "reading": "wǎng yòu",
        "meaning": "ke arah kanan",
        "mnemonic": "Lawan dari 往左.",
        "speakText": "往右"
      },
      {
        "symbol": "一直",
        "reading": "yìzhí",
        "meaning": "lurus terus / selalu",
        "mnemonic": "Arah jalan lurus tanpa berbelok.",
        "speakText": "一直"
      },
      {
        "symbol": "远",
        "reading": "yuǎn",
        "meaning": "jauh",
        "mnemonic": "Jarak jauh antara dua lokasi.",
        "speakText": "远"
      }
    ]
  },
  "zh-hsk1-u23-praktik-4-pilar": {
    "headline": "Menerapkan Navigasi & penunjuk arah Sehari-hari",
    "subtitle": "Pahami kosakata & konteks navigasi & penunjuk arah sebelum berlatih.",
    "items": [
      {
        "symbol": "怎么",
        "reading": "zěnme",
        "meaning": "bagaimana (cara)",
        "mnemonic": "Ditaruh sebelum kata kerja untuk tanya cara.",
        "speakText": "怎么"
      },
      {
        "symbol": "走",
        "reading": "zǒu",
        "meaning": "berjalan / berangkat",
        "mnemonic": "Berjalan kaki atau mulai jalan.",
        "speakText": "走"
      },
      {
        "symbol": "往左",
        "reading": "wǎng zuǒ",
        "meaning": "ke arah kiri",
        "mnemonic": "往 berarti 'menuju ke arah'.",
        "speakText": "往左"
      },
      {
        "symbol": "往右",
        "reading": "wǎng yòu",
        "meaning": "ke arah kanan",
        "mnemonic": "Lawan dari 往左.",
        "speakText": "往右"
      },
      {
        "symbol": "一直",
        "reading": "yìzhí",
        "meaning": "lurus terus / selalu",
        "mnemonic": "Arah jalan lurus tanpa berbelok.",
        "speakText": "一直"
      },
      {
        "symbol": "远",
        "reading": "yuǎn",
        "meaning": "jauh",
        "mnemonic": "Jarak jauh antara dua lokasi.",
        "speakText": "远"
      }
    ]
  },
  "zh-hsk1-u24-kosakata": {
    "headline": "Mengenal Kosakata Tempat tinggal & kamar",
    "subtitle": "Pahami kosakata & konteks tempat tinggal & kamar sebelum berlatih.",
    "items": [
      {
        "symbol": "房间",
        "reading": "fángjiān",
        "meaning": "kamar / ruangan",
        "mnemonic": "Unit ruangan di rumah atau hotel.",
        "speakText": "房间"
      },
      {
        "symbol": "客厅",
        "reading": "kètīng",
        "meaning": "ruang tamu / ruang keluarga",
        "mnemonic": "Tempat menerima tamu dan menonton TV.",
        "speakText": "客厅"
      },
      {
        "symbol": "厨房",
        "reading": "chúfáng",
        "meaning": "dapur",
        "mnemonic": "Tempat memasak makanan.",
        "speakText": "厨房"
      },
      {
        "symbol": "床",
        "reading": "chuáng",
        "meaning": "tempat tidur / ranjang",
        "mnemonic": "Memakai kata satuan 张 untuk benda berbidang datar.",
        "speakText": "床"
      },
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "pintu",
        "mnemonic": "Piktogram dua daun pintu yang berhadapan.",
        "speakText": "门"
      }
    ]
  },
  "zh-hsk1-u24-pola-kalimat": {
    "headline": "Merangkai Kalimat Tempat tinggal & kamar",
    "subtitle": "Pahami kosakata & konteks tempat tinggal & kamar sebelum berlatih.",
    "items": [
      {
        "symbol": "厨房",
        "reading": "chúfáng",
        "meaning": "dapur",
        "mnemonic": "Tempat memasak makanan.",
        "speakText": "厨房"
      },
      {
        "symbol": "床",
        "reading": "chuáng",
        "meaning": "tempat tidur / ranjang",
        "mnemonic": "Memakai kata satuan 张 untuk benda berbidang datar.",
        "speakText": "床"
      },
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "pintu",
        "mnemonic": "Piktogram dua daun pintu yang berhadapan.",
        "speakText": "门"
      },
      {
        "symbol": "窗户",
        "reading": "chuānghu",
        "meaning": "jendela",
        "mnemonic": "Memungkinkan udara segar dan cahaya masuk.",
        "speakText": "窗户"
      },
      {
        "symbol": "干净",
        "reading": "gānjìng",
        "meaning": "bersih",
        "mnemonic": "Lingkungan rapi tanpa debu.",
        "speakText": "干净"
      }
    ]
  },
  "zh-hsk1-u24-kontras": {
    "headline": "Membedakan Nuansa Tempat tinggal & kamar",
    "subtitle": "Pahami kosakata & konteks tempat tinggal & kamar sebelum berlatih.",
    "items": [
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "pintu",
        "mnemonic": "Piktogram dua daun pintu yang berhadapan.",
        "speakText": "门"
      },
      {
        "symbol": "窗户",
        "reading": "chuānghu",
        "meaning": "jendela",
        "mnemonic": "Memungkinkan udara segar dan cahaya masuk.",
        "speakText": "窗户"
      },
      {
        "symbol": "干净",
        "reading": "gānjìng",
        "meaning": "bersih",
        "mnemonic": "Lingkungan rapi tanpa debu.",
        "speakText": "干净"
      },
      {
        "symbol": "安静",
        "reading": "ānjìng",
        "meaning": "tenang / sunyi",
        "mnemonic": "Cocok untuk belajar atau tidur nyenyak.",
        "speakText": "安静"
      },
      {
        "symbol": "空调",
        "reading": "kōngtiáo",
        "meaning": "AC (pendingin ruangan)",
        "mnemonic": "Gabungan 空 (udara) + 调 (pengatur).",
        "speakText": "空调"
      }
    ]
  },
  "zh-hsk1-u24-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Tempat tinggal & kamar",
    "subtitle": "Pahami kosakata & konteks tempat tinggal & kamar sebelum berlatih.",
    "items": [
      {
        "symbol": "窗户",
        "reading": "chuānghu",
        "meaning": "jendela",
        "mnemonic": "Memungkinkan udara segar dan cahaya masuk.",
        "speakText": "窗户"
      },
      {
        "symbol": "干净",
        "reading": "gānjìng",
        "meaning": "bersih",
        "mnemonic": "Lingkungan rapi tanpa debu.",
        "speakText": "干净"
      },
      {
        "symbol": "安静",
        "reading": "ānjìng",
        "meaning": "tenang / sunyi",
        "mnemonic": "Cocok untuk belajar atau tidur nyenyak.",
        "speakText": "安静"
      },
      {
        "symbol": "空调",
        "reading": "kōngtiáo",
        "meaning": "AC (pendingin ruangan)",
        "mnemonic": "Gabungan 空 (udara) + 调 (pengatur).",
        "speakText": "空调"
      },
      {
        "symbol": "电视",
        "reading": "diànshì",
        "meaning": "televisi",
        "mnemonic": "Perangkat tontonan ruang tamu.",
        "speakText": "电视"
      },
      {
        "symbol": "房间",
        "reading": "fángjiān",
        "meaning": "kamar / ruangan",
        "mnemonic": "Unit ruangan di rumah atau hotel.",
        "speakText": "房间"
      }
    ]
  },
  "zh-hsk1-u24-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Tempat tinggal & kamar",
    "subtitle": "Pahami kosakata & konteks tempat tinggal & kamar sebelum berlatih.",
    "items": [
      {
        "symbol": "客厅",
        "reading": "kètīng",
        "meaning": "ruang tamu / ruang keluarga",
        "mnemonic": "Tempat menerima tamu dan menonton TV.",
        "speakText": "客厅"
      },
      {
        "symbol": "厨房",
        "reading": "chúfáng",
        "meaning": "dapur",
        "mnemonic": "Tempat memasak makanan.",
        "speakText": "厨房"
      },
      {
        "symbol": "床",
        "reading": "chuáng",
        "meaning": "tempat tidur / ranjang",
        "mnemonic": "Memakai kata satuan 张 untuk benda berbidang datar.",
        "speakText": "床"
      },
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "pintu",
        "mnemonic": "Piktogram dua daun pintu yang berhadapan.",
        "speakText": "门"
      },
      {
        "symbol": "窗户",
        "reading": "chuānghu",
        "meaning": "jendela",
        "mnemonic": "Memungkinkan udara segar dan cahaya masuk.",
        "speakText": "窗户"
      }
    ]
  },
  "zh-hsk1-u24-praktik-4-pilar": {
    "headline": "Menerapkan Tempat tinggal & kamar Sehari-hari",
    "subtitle": "Pahami kosakata & konteks tempat tinggal & kamar sebelum berlatih.",
    "items": [
      {
        "symbol": "房间",
        "reading": "fángjiān",
        "meaning": "kamar / ruangan",
        "mnemonic": "Unit ruangan di rumah atau hotel.",
        "speakText": "房间"
      },
      {
        "symbol": "客厅",
        "reading": "kètīng",
        "meaning": "ruang tamu / ruang keluarga",
        "mnemonic": "Tempat menerima tamu dan menonton TV.",
        "speakText": "客厅"
      },
      {
        "symbol": "厨房",
        "reading": "chúfáng",
        "meaning": "dapur",
        "mnemonic": "Tempat memasak makanan.",
        "speakText": "厨房"
      },
      {
        "symbol": "床",
        "reading": "chuáng",
        "meaning": "tempat tidur / ranjang",
        "mnemonic": "Memakai kata satuan 张 untuk benda berbidang datar.",
        "speakText": "床"
      },
      {
        "symbol": "门",
        "reading": "mén",
        "meaning": "pintu",
        "mnemonic": "Piktogram dua daun pintu yang berhadapan.",
        "speakText": "门"
      },
      {
        "symbol": "窗户",
        "reading": "chuānghu",
        "meaning": "jendela",
        "mnemonic": "Memungkinkan udara segar dan cahaya masuk.",
        "speakText": "窗户"
      }
    ]
  },
  "zh-hsk1-u25-kosakata": {
    "headline": "Mengenal Kosakata Rencana masa depan",
    "subtitle": "Pahami kosakata & konteks rencana masa depan sebelum berlatih.",
    "items": [
      {
        "symbol": "打算",
        "reading": "dǎsuàn",
        "meaning": "berencana / niat",
        "mnemonic": "Kata kerja untuk rencana ke depan.",
        "speakText": "打算"
      },
      {
        "symbol": "下个月",
        "reading": "xià ge yuè",
        "meaning": "bulan depan",
        "mnemonic": "Lawan dari 上个月 (bulan lalu).",
        "speakText": "下个月"
      },
      {
        "symbol": "明年",
        "reading": "míngnián",
        "meaning": "tahun depan",
        "mnemonic": "Tahun setelah tahun ini.",
        "speakText": "明年"
      },
      {
        "symbol": "旅游",
        "reading": "lǚyóu",
        "meaning": "berwisata / jalan-jalan",
        "mnemonic": "Kegiatan melancong antar kota/negara.",
        "speakText": "旅游"
      },
      {
        "symbol": "希望",
        "reading": "xīwàng",
        "meaning": "berharap / harapan",
        "mnemonic": "Menyampaikan doa atau target positif.",
        "speakText": "希望"
      }
    ]
  },
  "zh-hsk1-u25-pola-kalimat": {
    "headline": "Merangkai Kalimat Rencana masa depan",
    "subtitle": "Pahami kosakata & konteks rencana masa depan sebelum berlatih.",
    "items": [
      {
        "symbol": "明年",
        "reading": "míngnián",
        "meaning": "tahun depan",
        "mnemonic": "Tahun setelah tahun ini.",
        "speakText": "明年"
      },
      {
        "symbol": "旅游",
        "reading": "lǚyóu",
        "meaning": "berwisata / jalan-jalan",
        "mnemonic": "Kegiatan melancong antar kota/negara.",
        "speakText": "旅游"
      },
      {
        "symbol": "希望",
        "reading": "xīwàng",
        "meaning": "berharap / harapan",
        "mnemonic": "Menyampaikan doa atau target positif.",
        "speakText": "希望"
      },
      {
        "symbol": "留学",
        "reading": "liúxué",
        "meaning": "kuliah di luar negeri",
        "mnemonic": "Target banyak pemelajar Mandarin!",
        "speakText": "留学"
      },
      {
        "symbol": "考试",
        "reading": "kǎoshì",
        "meaning": "ujian / tes",
        "mnemonic": "Evaluasi sekolah atau sertifikasi resmi.",
        "speakText": "考试"
      }
    ]
  },
  "zh-hsk1-u25-kontras": {
    "headline": "Membedakan Nuansa Rencana masa depan",
    "subtitle": "Pahami kosakata & konteks rencana masa depan sebelum berlatih.",
    "items": [
      {
        "symbol": "希望",
        "reading": "xīwàng",
        "meaning": "berharap / harapan",
        "mnemonic": "Menyampaikan doa atau target positif.",
        "speakText": "希望"
      },
      {
        "symbol": "留学",
        "reading": "liúxué",
        "meaning": "kuliah di luar negeri",
        "mnemonic": "Target banyak pemelajar Mandarin!",
        "speakText": "留学"
      },
      {
        "symbol": "考试",
        "reading": "kǎoshì",
        "meaning": "ujian / tes",
        "mnemonic": "Evaluasi sekolah atau sertifikasi resmi.",
        "speakText": "考试"
      },
      {
        "symbol": "复习",
        "reading": "fùxí",
        "meaning": "mengulang pelajaran",
        "mnemonic": "Belajar kembali materi sebelum ujian.",
        "speakText": "复习"
      },
      {
        "symbol": "周末",
        "reading": "zhōumò",
        "meaning": "akhir pekan (Sabtu–Minggu)",
        "mnemonic": "Hari libur mingguan.",
        "speakText": "周末"
      }
    ]
  },
  "zh-hsk1-u25-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Rencana masa depan",
    "subtitle": "Pahami kosakata & konteks rencana masa depan sebelum berlatih.",
    "items": [
      {
        "symbol": "留学",
        "reading": "liúxué",
        "meaning": "kuliah di luar negeri",
        "mnemonic": "Target banyak pemelajar Mandarin!",
        "speakText": "留学"
      },
      {
        "symbol": "考试",
        "reading": "kǎoshì",
        "meaning": "ujian / tes",
        "mnemonic": "Evaluasi sekolah atau sertifikasi resmi.",
        "speakText": "考试"
      },
      {
        "symbol": "复习",
        "reading": "fùxí",
        "meaning": "mengulang pelajaran",
        "mnemonic": "Belajar kembali materi sebelum ujian.",
        "speakText": "复习"
      },
      {
        "symbol": "周末",
        "reading": "zhōumò",
        "meaning": "akhir pekan (Sabtu–Minggu)",
        "mnemonic": "Hari libur mingguan.",
        "speakText": "周末"
      },
      {
        "symbol": "有空",
        "reading": "yǒukòng",
        "meaning": "ada waktu luang",
        "mnemonic": "Lawan kata dari 没空 (tidak sempat).",
        "speakText": "有空"
      },
      {
        "symbol": "打算",
        "reading": "dǎsuàn",
        "meaning": "berencana / niat",
        "mnemonic": "Kata kerja untuk rencana ke depan.",
        "speakText": "打算"
      }
    ]
  },
  "zh-hsk1-u25-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Rencana masa depan",
    "subtitle": "Pahami kosakata & konteks rencana masa depan sebelum berlatih.",
    "items": [
      {
        "symbol": "下个月",
        "reading": "xià ge yuè",
        "meaning": "bulan depan",
        "mnemonic": "Lawan dari 上个月 (bulan lalu).",
        "speakText": "下个月"
      },
      {
        "symbol": "明年",
        "reading": "míngnián",
        "meaning": "tahun depan",
        "mnemonic": "Tahun setelah tahun ini.",
        "speakText": "明年"
      },
      {
        "symbol": "旅游",
        "reading": "lǚyóu",
        "meaning": "berwisata / jalan-jalan",
        "mnemonic": "Kegiatan melancong antar kota/negara.",
        "speakText": "旅游"
      },
      {
        "symbol": "希望",
        "reading": "xīwàng",
        "meaning": "berharap / harapan",
        "mnemonic": "Menyampaikan doa atau target positif.",
        "speakText": "希望"
      },
      {
        "symbol": "留学",
        "reading": "liúxué",
        "meaning": "kuliah di luar negeri",
        "mnemonic": "Target banyak pemelajar Mandarin!",
        "speakText": "留学"
      }
    ]
  },
  "zh-hsk1-u25-praktik-4-pilar": {
    "headline": "Menerapkan Rencana masa depan Sehari-hari",
    "subtitle": "Pahami kosakata & konteks rencana masa depan sebelum berlatih.",
    "items": [
      {
        "symbol": "打算",
        "reading": "dǎsuàn",
        "meaning": "berencana / niat",
        "mnemonic": "Kata kerja untuk rencana ke depan.",
        "speakText": "打算"
      },
      {
        "symbol": "下个月",
        "reading": "xià ge yuè",
        "meaning": "bulan depan",
        "mnemonic": "Lawan dari 上个月 (bulan lalu).",
        "speakText": "下个月"
      },
      {
        "symbol": "明年",
        "reading": "míngnián",
        "meaning": "tahun depan",
        "mnemonic": "Tahun setelah tahun ini.",
        "speakText": "明年"
      },
      {
        "symbol": "旅游",
        "reading": "lǚyóu",
        "meaning": "berwisata / jalan-jalan",
        "mnemonic": "Kegiatan melancong antar kota/negara.",
        "speakText": "旅游"
      },
      {
        "symbol": "希望",
        "reading": "xīwàng",
        "meaning": "berharap / harapan",
        "mnemonic": "Menyampaikan doa atau target positif.",
        "speakText": "希望"
      },
      {
        "symbol": "留学",
        "reading": "liúxué",
        "meaning": "kuliah di luar negeri",
        "mnemonic": "Target banyak pemelajar Mandarin!",
        "speakText": "留学"
      }
    ]
  },
  "zh-hsk1-u26-kosakata": {
    "headline": "Mengenal Kosakata Pilihan & keputusan",
    "subtitle": "Pahami kosakata & konteks pilihan & keputusan sebelum berlatih.",
    "items": [
      {
        "symbol": "还是",
        "reading": "háishi",
        "meaning": "atau (dalam pertanyaan)",
        "mnemonic": "Khusus menawarkan pilihan di kalimat tanya.",
        "speakText": "还是"
      },
      {
        "symbol": "或者",
        "reading": "huòzhě",
        "meaning": "atau (dalam pernyataan)",
        "mnemonic": "Dipakai untuk opsi di kalimat berita biasa.",
        "speakText": "或者"
      },
      {
        "symbol": "面条",
        "reading": "miàntiáo",
        "meaning": "mi / mie",
        "mnemonic": "Menu santapan populer selain nasi.",
        "speakText": "面条"
      },
      {
        "symbol": "包子",
        "reading": "bāozi",
        "meaning": "bakpao kukus isi",
        "mnemonic": "Menu sarapan khas Tiongkok.",
        "speakText": "包子"
      },
      {
        "symbol": "鸡蛋",
        "reading": "jīdàn",
        "meaning": "telur ayam",
        "mnemonic": "Bahan makanan pokok harian.",
        "speakText": "鸡蛋"
      }
    ]
  },
  "zh-hsk1-u26-pola-kalimat": {
    "headline": "Merangkai Kalimat Pilihan & keputusan",
    "subtitle": "Pahami kosakata & konteks pilihan & keputusan sebelum berlatih.",
    "items": [
      {
        "symbol": "面条",
        "reading": "miàntiáo",
        "meaning": "mi / mie",
        "mnemonic": "Menu santapan populer selain nasi.",
        "speakText": "面条"
      },
      {
        "symbol": "包子",
        "reading": "bāozi",
        "meaning": "bakpao kukus isi",
        "mnemonic": "Menu sarapan khas Tiongkok.",
        "speakText": "包子"
      },
      {
        "symbol": "鸡蛋",
        "reading": "jīdàn",
        "meaning": "telur ayam",
        "mnemonic": "Bahan makanan pokok harian.",
        "speakText": "鸡蛋"
      },
      {
        "symbol": "咖啡",
        "reading": "kāfēi",
        "meaning": "kopi",
        "mnemonic": "Serapan bunyi internasional untuk coffee.",
        "speakText": "咖啡"
      },
      {
        "symbol": "冰水",
        "reading": "bīng shuǐ",
        "meaning": "air es / air dingin",
        "mnemonic": "Minuman dingin dengan es.",
        "speakText": "冰水"
      }
    ]
  },
  "zh-hsk1-u26-kontras": {
    "headline": "Membedakan Nuansa Pilihan & keputusan",
    "subtitle": "Pahami kosakata & konteks pilihan & keputusan sebelum berlatih.",
    "items": [
      {
        "symbol": "鸡蛋",
        "reading": "jīdàn",
        "meaning": "telur ayam",
        "mnemonic": "Bahan makanan pokok harian.",
        "speakText": "鸡蛋"
      },
      {
        "symbol": "咖啡",
        "reading": "kāfēi",
        "meaning": "kopi",
        "mnemonic": "Serapan bunyi internasional untuk coffee.",
        "speakText": "咖啡"
      },
      {
        "symbol": "冰水",
        "reading": "bīng shuǐ",
        "meaning": "air es / air dingin",
        "mnemonic": "Minuman dingin dengan es.",
        "speakText": "冰水"
      },
      {
        "symbol": "外带",
        "reading": "wàidài",
        "meaning": "bungkus / bawa pulang",
        "mnemonic": "Istilah modern memesan makanan take-away.",
        "speakText": "外带"
      },
      {
        "symbol": "选择",
        "reading": "xuǎnzé",
        "meaning": "memilih / pilihan",
        "mnemonic": "Menentukan opsi terbaik.",
        "speakText": "选择"
      }
    ]
  },
  "zh-hsk1-u26-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Pilihan & keputusan",
    "subtitle": "Pahami kosakata & konteks pilihan & keputusan sebelum berlatih.",
    "items": [
      {
        "symbol": "咖啡",
        "reading": "kāfēi",
        "meaning": "kopi",
        "mnemonic": "Serapan bunyi internasional untuk coffee.",
        "speakText": "咖啡"
      },
      {
        "symbol": "冰水",
        "reading": "bīng shuǐ",
        "meaning": "air es / air dingin",
        "mnemonic": "Minuman dingin dengan es.",
        "speakText": "冰水"
      },
      {
        "symbol": "外带",
        "reading": "wàidài",
        "meaning": "bungkus / bawa pulang",
        "mnemonic": "Istilah modern memesan makanan take-away.",
        "speakText": "外带"
      },
      {
        "symbol": "选择",
        "reading": "xuǎnzé",
        "meaning": "memilih / pilihan",
        "mnemonic": "Menentukan opsi terbaik.",
        "speakText": "选择"
      },
      {
        "symbol": "觉得",
        "reading": "juéde",
        "meaning": "merasa / menurut pendapat",
        "mnemonic": "Menyampaikan penilaian pribadi.",
        "speakText": "觉得"
      },
      {
        "symbol": "还是",
        "reading": "háishi",
        "meaning": "atau (dalam pertanyaan)",
        "mnemonic": "Khusus menawarkan pilihan di kalimat tanya.",
        "speakText": "还是"
      }
    ]
  },
  "zh-hsk1-u26-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Pilihan & keputusan",
    "subtitle": "Pahami kosakata & konteks pilihan & keputusan sebelum berlatih.",
    "items": [
      {
        "symbol": "或者",
        "reading": "huòzhě",
        "meaning": "atau (dalam pernyataan)",
        "mnemonic": "Dipakai untuk opsi di kalimat berita biasa.",
        "speakText": "或者"
      },
      {
        "symbol": "面条",
        "reading": "miàntiáo",
        "meaning": "mi / mie",
        "mnemonic": "Menu santapan populer selain nasi.",
        "speakText": "面条"
      },
      {
        "symbol": "包子",
        "reading": "bāozi",
        "meaning": "bakpao kukus isi",
        "mnemonic": "Menu sarapan khas Tiongkok.",
        "speakText": "包子"
      },
      {
        "symbol": "鸡蛋",
        "reading": "jīdàn",
        "meaning": "telur ayam",
        "mnemonic": "Bahan makanan pokok harian.",
        "speakText": "鸡蛋"
      },
      {
        "symbol": "咖啡",
        "reading": "kāfēi",
        "meaning": "kopi",
        "mnemonic": "Serapan bunyi internasional untuk coffee.",
        "speakText": "咖啡"
      }
    ]
  },
  "zh-hsk1-u26-praktik-4-pilar": {
    "headline": "Menerapkan Pilihan & keputusan Sehari-hari",
    "subtitle": "Pahami kosakata & konteks pilihan & keputusan sebelum berlatih.",
    "items": [
      {
        "symbol": "还是",
        "reading": "háishi",
        "meaning": "atau (dalam pertanyaan)",
        "mnemonic": "Khusus menawarkan pilihan di kalimat tanya.",
        "speakText": "还是"
      },
      {
        "symbol": "或者",
        "reading": "huòzhě",
        "meaning": "atau (dalam pernyataan)",
        "mnemonic": "Dipakai untuk opsi di kalimat berita biasa.",
        "speakText": "或者"
      },
      {
        "symbol": "面条",
        "reading": "miàntiáo",
        "meaning": "mi / mie",
        "mnemonic": "Menu santapan populer selain nasi.",
        "speakText": "面条"
      },
      {
        "symbol": "包子",
        "reading": "bāozi",
        "meaning": "bakpao kukus isi",
        "mnemonic": "Menu sarapan khas Tiongkok.",
        "speakText": "包子"
      },
      {
        "symbol": "鸡蛋",
        "reading": "jīdàn",
        "meaning": "telur ayam",
        "mnemonic": "Bahan makanan pokok harian.",
        "speakText": "鸡蛋"
      },
      {
        "symbol": "咖啡",
        "reading": "kāfēi",
        "meaning": "kopi",
        "mnemonic": "Serapan bunyi internasional untuk coffee.",
        "speakText": "咖啡"
      }
    ]
  },
  "zh-hsk1-u27-kosakata": {
    "headline": "Mengenal Kosakata Durasi & rentang waktu",
    "subtitle": "Pahami kosakata & konteks durasi & rentang waktu sebelum berlatih.",
    "items": [
      {
        "symbol": "从",
        "reading": "cóng",
        "meaning": "dari (titik awal)",
        "mnemonic": "Selalu berpasangan dengan 到.",
        "speakText": "从"
      },
      {
        "symbol": "到",
        "reading": "dào",
        "meaning": "sampai / tiba",
        "mnemonic": "Titik akhir waktu maupun tempat.",
        "speakText": "到"
      },
      {
        "symbol": "小时",
        "reading": "xiǎoshí",
        "meaning": "jam (lama durasi)",
        "mnemonic": "Selalu pakai satuan 个 di tengah: 两个小时.",
        "speakText": "小时"
      },
      {
        "symbol": "分钟",
        "reading": "fēnzhōng",
        "meaning": "menit (durasi)",
        "mnemonic": "Menghitung lama menit.",
        "speakText": "分钟"
      },
      {
        "symbol": "图书馆",
        "reading": "túshūguǎn",
        "meaning": "perpustakaan",
        "mnemonic": "Tempat tenang membaca buku kampus.",
        "speakText": "图书馆"
      }
    ]
  },
  "zh-hsk1-u27-pola-kalimat": {
    "headline": "Merangkai Kalimat Durasi & rentang waktu",
    "subtitle": "Pahami kosakata & konteks durasi & rentang waktu sebelum berlatih.",
    "items": [
      {
        "symbol": "小时",
        "reading": "xiǎoshí",
        "meaning": "jam (lama durasi)",
        "mnemonic": "Selalu pakai satuan 个 di tengah: 两个小时.",
        "speakText": "小时"
      },
      {
        "symbol": "分钟",
        "reading": "fēnzhōng",
        "meaning": "menit (durasi)",
        "mnemonic": "Menghitung lama menit.",
        "speakText": "分钟"
      },
      {
        "symbol": "图书馆",
        "reading": "túshūguǎn",
        "meaning": "perpustakaan",
        "mnemonic": "Tempat tenang membaca buku kampus.",
        "speakText": "图书馆"
      },
      {
        "symbol": "超市",
        "reading": "chāoshì",
        "meaning": "supermarket / pasar swalayan",
        "mnemonic": "Singkatan 超级市场 untuk belanja harian.",
        "speakText": "超市"
      },
      {
        "symbol": "学习",
        "reading": "xuéxí",
        "meaning": "belajar",
        "mnemonic": "Kata kerja akademik utama.",
        "speakText": "学习"
      }
    ]
  },
  "zh-hsk1-u27-kontras": {
    "headline": "Membedakan Nuansa Durasi & rentang waktu",
    "subtitle": "Pahami kosakata & konteks durasi & rentang waktu sebelum berlatih.",
    "items": [
      {
        "symbol": "图书馆",
        "reading": "túshūguǎn",
        "meaning": "perpustakaan",
        "mnemonic": "Tempat tenang membaca buku kampus.",
        "speakText": "图书馆"
      },
      {
        "symbol": "超市",
        "reading": "chāoshì",
        "meaning": "supermarket / pasar swalayan",
        "mnemonic": "Singkatan 超级市场 untuk belanja harian.",
        "speakText": "超市"
      },
      {
        "symbol": "学习",
        "reading": "xuéxí",
        "meaning": "belajar",
        "mnemonic": "Kata kerja akademik utama.",
        "speakText": "学习"
      },
      {
        "symbol": "多久",
        "reading": "duōjiǔ",
        "meaning": "berapa lama",
        "mnemonic": "Menanyakan total durasi waktu.",
        "speakText": "多久"
      },
      {
        "symbol": "住",
        "reading": "zhù",
        "meaning": "tinggal / menetap",
        "mnemonic": "Menetap di sebuah alamat atau hotel.",
        "speakText": "住"
      }
    ]
  },
  "zh-hsk1-u27-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Durasi & rentang waktu",
    "subtitle": "Pahami kosakata & konteks durasi & rentang waktu sebelum berlatih.",
    "items": [
      {
        "symbol": "超市",
        "reading": "chāoshì",
        "meaning": "supermarket / pasar swalayan",
        "mnemonic": "Singkatan 超级市场 untuk belanja harian.",
        "speakText": "超市"
      },
      {
        "symbol": "学习",
        "reading": "xuéxí",
        "meaning": "belajar",
        "mnemonic": "Kata kerja akademik utama.",
        "speakText": "学习"
      },
      {
        "symbol": "多久",
        "reading": "duōjiǔ",
        "meaning": "berapa lama",
        "mnemonic": "Menanyakan total durasi waktu.",
        "speakText": "多久"
      },
      {
        "symbol": "住",
        "reading": "zhù",
        "meaning": "tinggal / menetap",
        "mnemonic": "Menetap di sebuah alamat atau hotel.",
        "speakText": "住"
      },
      {
        "symbol": "附近",
        "reading": "fùjìn",
        "meaning": "di sekitar / dekat area",
        "mnemonic": "Lokasi berjarak dekat sekitar suatu tempat.",
        "speakText": "附近"
      },
      {
        "symbol": "从",
        "reading": "cóng",
        "meaning": "dari (titik awal)",
        "mnemonic": "Selalu berpasangan dengan 到.",
        "speakText": "从"
      }
    ]
  },
  "zh-hsk1-u27-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Durasi & rentang waktu",
    "subtitle": "Pahami kosakata & konteks durasi & rentang waktu sebelum berlatih.",
    "items": [
      {
        "symbol": "到",
        "reading": "dào",
        "meaning": "sampai / tiba",
        "mnemonic": "Titik akhir waktu maupun tempat.",
        "speakText": "到"
      },
      {
        "symbol": "小时",
        "reading": "xiǎoshí",
        "meaning": "jam (lama durasi)",
        "mnemonic": "Selalu pakai satuan 个 di tengah: 两个小时.",
        "speakText": "小时"
      },
      {
        "symbol": "分钟",
        "reading": "fēnzhōng",
        "meaning": "menit (durasi)",
        "mnemonic": "Menghitung lama menit.",
        "speakText": "分钟"
      },
      {
        "symbol": "图书馆",
        "reading": "túshūguǎn",
        "meaning": "perpustakaan",
        "mnemonic": "Tempat tenang membaca buku kampus.",
        "speakText": "图书馆"
      },
      {
        "symbol": "超市",
        "reading": "chāoshì",
        "meaning": "supermarket / pasar swalayan",
        "mnemonic": "Singkatan 超级市场 untuk belanja harian.",
        "speakText": "超市"
      }
    ]
  },
  "zh-hsk1-u27-praktik-4-pilar": {
    "headline": "Menerapkan Durasi & rentang waktu Sehari-hari",
    "subtitle": "Pahami kosakata & konteks durasi & rentang waktu sebelum berlatih.",
    "items": [
      {
        "symbol": "从",
        "reading": "cóng",
        "meaning": "dari (titik awal)",
        "mnemonic": "Selalu berpasangan dengan 到.",
        "speakText": "从"
      },
      {
        "symbol": "到",
        "reading": "dào",
        "meaning": "sampai / tiba",
        "mnemonic": "Titik akhir waktu maupun tempat.",
        "speakText": "到"
      },
      {
        "symbol": "小时",
        "reading": "xiǎoshí",
        "meaning": "jam (lama durasi)",
        "mnemonic": "Selalu pakai satuan 个 di tengah: 两个小时.",
        "speakText": "小时"
      },
      {
        "symbol": "分钟",
        "reading": "fēnzhōng",
        "meaning": "menit (durasi)",
        "mnemonic": "Menghitung lama menit.",
        "speakText": "分钟"
      },
      {
        "symbol": "图书馆",
        "reading": "túshūguǎn",
        "meaning": "perpustakaan",
        "mnemonic": "Tempat tenang membaca buku kampus.",
        "speakText": "图书馆"
      },
      {
        "symbol": "超市",
        "reading": "chāoshì",
        "meaning": "supermarket / pasar swalayan",
        "mnemonic": "Singkatan 超级市场 untuk belanja harian.",
        "speakText": "超市"
      }
    ]
  },
  "zh-hsk1-u28-kosakata": {
    "headline": "Mengenal Kosakata Perbandingan dua hal",
    "subtitle": "Pahami kosakata & konteks perbandingan dua hal sebelum berlatih.",
    "items": [
      {
        "symbol": "比",
        "reading": "bǐ",
        "meaning": "dibandingkan dengan",
        "mnemonic": "Rumus perbandingan wajib: A + 比 + B + Sifat.",
        "speakText": "比"
      },
      {
        "symbol": "更",
        "reading": "gèng",
        "meaning": "lebih (lagi)",
        "mnemonic": "Menunjukkan peningkatan di atas perbandingan.",
        "speakText": "更"
      },
      {
        "symbol": "高",
        "reading": "gāo",
        "meaning": "tinggi",
        "mnemonic": "Untuk tinggi badan, bangunan, atau skor.",
        "speakText": "高"
      },
      {
        "symbol": "快",
        "reading": "kuài",
        "meaning": "cepat",
        "mnemonic": "Untuk kecepatan jalan, kereta, atau bicara.",
        "speakText": "快"
      },
      {
        "symbol": "慢",
        "reading": "màn",
        "meaning": "lambat / pelan",
        "mnemonic": "Lawan kata dari 快.",
        "speakText": "慢"
      }
    ]
  },
  "zh-hsk1-u28-pola-kalimat": {
    "headline": "Merangkai Kalimat Perbandingan dua hal",
    "subtitle": "Pahami kosakata & konteks perbandingan dua hal sebelum berlatih.",
    "items": [
      {
        "symbol": "高",
        "reading": "gāo",
        "meaning": "tinggi",
        "mnemonic": "Untuk tinggi badan, bangunan, atau skor.",
        "speakText": "高"
      },
      {
        "symbol": "快",
        "reading": "kuài",
        "meaning": "cepat",
        "mnemonic": "Untuk kecepatan jalan, kereta, atau bicara.",
        "speakText": "快"
      },
      {
        "symbol": "慢",
        "reading": "màn",
        "meaning": "lambat / pelan",
        "mnemonic": "Lawan kata dari 快.",
        "speakText": "慢"
      },
      {
        "symbol": "新",
        "reading": "xīn",
        "meaning": "baru",
        "mnemonic": "Lawan kata dari 旧 (lama).",
        "speakText": "新"
      },
      {
        "symbol": "容易",
        "reading": "róngyì",
        "meaning": "mudah",
        "mnemonic": "Lawan kata dari 难 (sulit).",
        "speakText": "容易"
      }
    ]
  },
  "zh-hsk1-u28-kontras": {
    "headline": "Membedakan Nuansa Perbandingan dua hal",
    "subtitle": "Pahami kosakata & konteks perbandingan dua hal sebelum berlatih.",
    "items": [
      {
        "symbol": "慢",
        "reading": "màn",
        "meaning": "lambat / pelan",
        "mnemonic": "Lawan kata dari 快.",
        "speakText": "慢"
      },
      {
        "symbol": "新",
        "reading": "xīn",
        "meaning": "baru",
        "mnemonic": "Lawan kata dari 旧 (lama).",
        "speakText": "新"
      },
      {
        "symbol": "容易",
        "reading": "róngyì",
        "meaning": "mudah",
        "mnemonic": "Lawan kata dari 难 (sulit).",
        "speakText": "容易"
      },
      {
        "symbol": "难",
        "reading": "nán",
        "meaning": "sulit / susah",
        "mnemonic": "Tantangan dalam pelajaran atau soal.",
        "speakText": "难"
      },
      {
        "symbol": "一样",
        "reading": "yíyàng",
        "meaning": "sama (persis)",
        "mnemonic": "Dalam pola A 跟 B 一样.",
        "speakText": "一样"
      }
    ]
  },
  "zh-hsk1-u28-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Perbandingan dua hal",
    "subtitle": "Pahami kosakata & konteks perbandingan dua hal sebelum berlatih.",
    "items": [
      {
        "symbol": "新",
        "reading": "xīn",
        "meaning": "baru",
        "mnemonic": "Lawan kata dari 旧 (lama).",
        "speakText": "新"
      },
      {
        "symbol": "容易",
        "reading": "róngyì",
        "meaning": "mudah",
        "mnemonic": "Lawan kata dari 难 (sulit).",
        "speakText": "容易"
      },
      {
        "symbol": "难",
        "reading": "nán",
        "meaning": "sulit / susah",
        "mnemonic": "Tantangan dalam pelajaran atau soal.",
        "speakText": "难"
      },
      {
        "symbol": "一样",
        "reading": "yíyàng",
        "meaning": "sama (persis)",
        "mnemonic": "Dalam pola A 跟 B 一样.",
        "speakText": "一样"
      },
      {
        "symbol": "方便",
        "reading": "fāngbiàn",
        "meaning": "praktis / nyaman digunakan",
        "mnemonic": "Sangat sering memuji transportasi atau aplikasi.",
        "speakText": "方便"
      },
      {
        "symbol": "比",
        "reading": "bǐ",
        "meaning": "dibandingkan dengan",
        "mnemonic": "Rumus perbandingan wajib: A + 比 + B + Sifat.",
        "speakText": "比"
      }
    ]
  },
  "zh-hsk1-u28-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Perbandingan dua hal",
    "subtitle": "Pahami kosakata & konteks perbandingan dua hal sebelum berlatih.",
    "items": [
      {
        "symbol": "更",
        "reading": "gèng",
        "meaning": "lebih (lagi)",
        "mnemonic": "Menunjukkan peningkatan di atas perbandingan.",
        "speakText": "更"
      },
      {
        "symbol": "高",
        "reading": "gāo",
        "meaning": "tinggi",
        "mnemonic": "Untuk tinggi badan, bangunan, atau skor.",
        "speakText": "高"
      },
      {
        "symbol": "快",
        "reading": "kuài",
        "meaning": "cepat",
        "mnemonic": "Untuk kecepatan jalan, kereta, atau bicara.",
        "speakText": "快"
      },
      {
        "symbol": "慢",
        "reading": "màn",
        "meaning": "lambat / pelan",
        "mnemonic": "Lawan kata dari 快.",
        "speakText": "慢"
      },
      {
        "symbol": "新",
        "reading": "xīn",
        "meaning": "baru",
        "mnemonic": "Lawan kata dari 旧 (lama).",
        "speakText": "新"
      }
    ]
  },
  "zh-hsk1-u28-praktik-4-pilar": {
    "headline": "Menerapkan Perbandingan dua hal Sehari-hari",
    "subtitle": "Pahami kosakata & konteks perbandingan dua hal sebelum berlatih.",
    "items": [
      {
        "symbol": "比",
        "reading": "bǐ",
        "meaning": "dibandingkan dengan",
        "mnemonic": "Rumus perbandingan wajib: A + 比 + B + Sifat.",
        "speakText": "比"
      },
      {
        "symbol": "更",
        "reading": "gèng",
        "meaning": "lebih (lagi)",
        "mnemonic": "Menunjukkan peningkatan di atas perbandingan.",
        "speakText": "更"
      },
      {
        "symbol": "高",
        "reading": "gāo",
        "meaning": "tinggi",
        "mnemonic": "Untuk tinggi badan, bangunan, atau skor.",
        "speakText": "高"
      },
      {
        "symbol": "快",
        "reading": "kuài",
        "meaning": "cepat",
        "mnemonic": "Untuk kecepatan jalan, kereta, atau bicara.",
        "speakText": "快"
      },
      {
        "symbol": "慢",
        "reading": "màn",
        "meaning": "lambat / pelan",
        "mnemonic": "Lawan kata dari 快.",
        "speakText": "慢"
      },
      {
        "symbol": "新",
        "reading": "xīn",
        "meaning": "baru",
        "mnemonic": "Lawan kata dari 旧 (lama).",
        "speakText": "新"
      }
    ]
  },
  "zh-hsk1-u29-kosakata": {
    "headline": "Mengenal Kosakata Integrasi percakapan & siap",
    "subtitle": "Pahami kosakata & konteks integrasi percakapan & siap tes sebelum berlatih.",
    "items": [
      {
        "symbol": "如果",
        "reading": "rúguǒ",
        "meaning": "jika / kalau",
        "mnemonic": "Selalu buka kondisi lalu hubungkan hasil dengan 就.",
        "speakText": "如果"
      },
      {
        "symbol": "就",
        "reading": "jiù",
        "meaning": "maka / langsung saja",
        "mnemonic": "Selalu muncul tepat setelah subjek klausa kedua.",
        "speakText": "就"
      },
      {
        "symbol": "应该",
        "reading": "yīnggāi",
        "meaning": "seharusnya / sebaiknya",
        "mnemonic": "Memberi nasihat ramah dan sopan.",
        "speakText": "应该"
      },
      {
        "symbol": "但是",
        "reading": "dànshì",
        "meaning": "tetapi / namun",
        "mnemonic": "Menyambung kalimat yang bertentangan secara halus.",
        "speakText": "但是"
      },
      {
        "symbol": "有意思",
        "reading": "yǒuyìsi",
        "meaning": "menarik / seru",
        "mnemonic": "Pujian paling alami terhadap buku, film, atau bahasa.",
        "speakText": "有意思"
      }
    ]
  },
  "zh-hsk1-u29-pola-kalimat": {
    "headline": "Merangkai Kalimat Integrasi percakapan & siap",
    "subtitle": "Pahami kosakata & konteks integrasi percakapan & siap tes sebelum berlatih.",
    "items": [
      {
        "symbol": "应该",
        "reading": "yīnggāi",
        "meaning": "seharusnya / sebaiknya",
        "mnemonic": "Memberi nasihat ramah dan sopan.",
        "speakText": "应该"
      },
      {
        "symbol": "但是",
        "reading": "dànshì",
        "meaning": "tetapi / namun",
        "mnemonic": "Menyambung kalimat yang bertentangan secara halus.",
        "speakText": "但是"
      },
      {
        "symbol": "有意思",
        "reading": "yǒuyìsi",
        "meaning": "menarik / seru",
        "mnemonic": "Pujian paling alami terhadap buku, film, atau bahasa.",
        "speakText": "有意思"
      },
      {
        "symbol": "清楚",
        "reading": "qīngchu",
        "meaning": "jelas (terdengar/terlihat)",
        "mnemonic": "Memastikan pemahaman suara atau tulisan.",
        "speakText": "清楚"
      },
      {
        "symbol": "认识",
        "reading": "rènshi",
        "meaning": "mengenal / memahami",
        "mnemonic": "Melihat perkembangan kosa kata baru.",
        "speakText": "认识"
      }
    ]
  },
  "zh-hsk1-u29-kontras": {
    "headline": "Membedakan Nuansa Integrasi percakapan & siap",
    "subtitle": "Pahami kosakata & konteks integrasi percakapan & siap tes sebelum berlatih.",
    "items": [
      {
        "symbol": "有意思",
        "reading": "yǒuyìsi",
        "meaning": "menarik / seru",
        "mnemonic": "Pujian paling alami terhadap buku, film, atau bahasa.",
        "speakText": "有意思"
      },
      {
        "symbol": "清楚",
        "reading": "qīngchu",
        "meaning": "jelas (terdengar/terlihat)",
        "mnemonic": "Memastikan pemahaman suara atau tulisan.",
        "speakText": "清楚"
      },
      {
        "symbol": "认识",
        "reading": "rènshi",
        "meaning": "mengenal / memahami",
        "mnemonic": "Melihat perkembangan kosa kata baru.",
        "speakText": "认识"
      },
      {
        "symbol": "帮助",
        "reading": "bāngzhù",
        "meaning": "bantuan / membantu",
        "mnemonic": "Ucapan terima kasih formal atas dukungan.",
        "speakText": "帮助"
      },
      {
        "symbol": "加油",
        "reading": "jiāyóu",
        "meaning": "semangat! (teruskan usaha!)",
        "mnemonic": "Semboyan penyemangat khas Tiongkok.",
        "speakText": "加油"
      }
    ]
  },
  "zh-hsk1-u29-kosakata-lanjut": {
    "headline": "Memperkaya Ungkapan Integrasi percakapan & si",
    "subtitle": "Pahami kosakata & konteks integrasi percakapan & siap tes sebelum berlatih.",
    "items": [
      {
        "symbol": "清楚",
        "reading": "qīngchu",
        "meaning": "jelas (terdengar/terlihat)",
        "mnemonic": "Memastikan pemahaman suara atau tulisan.",
        "speakText": "清楚"
      },
      {
        "symbol": "认识",
        "reading": "rènshi",
        "meaning": "mengenal / memahami",
        "mnemonic": "Melihat perkembangan kosa kata baru.",
        "speakText": "认识"
      },
      {
        "symbol": "帮助",
        "reading": "bāngzhù",
        "meaning": "bantuan / membantu",
        "mnemonic": "Ucapan terima kasih formal atas dukungan.",
        "speakText": "帮助"
      },
      {
        "symbol": "加油",
        "reading": "jiāyóu",
        "meaning": "semangat! (teruskan usaha!)",
        "mnemonic": "Semboyan penyemangat khas Tiongkok.",
        "speakText": "加油"
      },
      {
        "symbol": "太棒了",
        "reading": "tài bàng le",
        "meaning": "keren sekali / hebat!",
        "mnemonic": "Ekspresi memuji pencapaian teman.",
        "speakText": "太棒了"
      },
      {
        "symbol": "如果",
        "reading": "rúguǒ",
        "meaning": "jika / kalau",
        "mnemonic": "Selalu buka kondisi lalu hubungkan hasil dengan 就.",
        "speakText": "如果"
      }
    ]
  },
  "zh-hsk1-u29-menyimak-bicara": {
    "headline": "Menyapa & Berbicara Integrasi percakapan & si",
    "subtitle": "Pahami kosakata & konteks integrasi percakapan & siap tes sebelum berlatih.",
    "items": [
      {
        "symbol": "就",
        "reading": "jiù",
        "meaning": "maka / langsung saja",
        "mnemonic": "Selalu muncul tepat setelah subjek klausa kedua.",
        "speakText": "就"
      },
      {
        "symbol": "应该",
        "reading": "yīnggāi",
        "meaning": "seharusnya / sebaiknya",
        "mnemonic": "Memberi nasihat ramah dan sopan.",
        "speakText": "应该"
      },
      {
        "symbol": "但是",
        "reading": "dànshì",
        "meaning": "tetapi / namun",
        "mnemonic": "Menyambung kalimat yang bertentangan secara halus.",
        "speakText": "但是"
      },
      {
        "symbol": "有意思",
        "reading": "yǒuyìsi",
        "meaning": "menarik / seru",
        "mnemonic": "Pujian paling alami terhadap buku, film, atau bahasa.",
        "speakText": "有意思"
      },
      {
        "symbol": "清楚",
        "reading": "qīngchu",
        "meaning": "jelas (terdengar/terlihat)",
        "mnemonic": "Memastikan pemahaman suara atau tulisan.",
        "speakText": "清楚"
      }
    ]
  },
  "zh-hsk1-u29-praktik-4-pilar": {
    "headline": "Menerapkan Integrasi percakapan & siap tes Se",
    "subtitle": "Pahami kosakata & konteks integrasi percakapan & siap tes sebelum berlatih.",
    "items": [
      {
        "symbol": "如果",
        "reading": "rúguǒ",
        "meaning": "jika / kalau",
        "mnemonic": "Selalu buka kondisi lalu hubungkan hasil dengan 就.",
        "speakText": "如果"
      },
      {
        "symbol": "就",
        "reading": "jiù",
        "meaning": "maka / langsung saja",
        "mnemonic": "Selalu muncul tepat setelah subjek klausa kedua.",
        "speakText": "就"
      },
      {
        "symbol": "应该",
        "reading": "yīnggāi",
        "meaning": "seharusnya / sebaiknya",
        "mnemonic": "Memberi nasihat ramah dan sopan.",
        "speakText": "应该"
      },
      {
        "symbol": "但是",
        "reading": "dànshì",
        "meaning": "tetapi / namun",
        "mnemonic": "Menyambung kalimat yang bertentangan secara halus.",
        "speakText": "但是"
      },
      {
        "symbol": "有意思",
        "reading": "yǒuyìsi",
        "meaning": "menarik / seru",
        "mnemonic": "Pujian paling alami terhadap buku, film, atau bahasa.",
        "speakText": "有意思"
      },
      {
        "symbol": "清楚",
        "reading": "qīngchu",
        "meaning": "jelas (terdengar/terlihat)",
        "mnemonic": "Memastikan pemahaman suara atau tulisan.",
        "speakText": "清楚"
      }
    ]
  }
}
