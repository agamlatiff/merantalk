import type { LessonIntroDeck } from './lessonIntroCards'

export const LESSON_INTRO_DECKS_DE_A1_B1: Record<string, LessonIntroDeck> = {
  "de-a1-u0-huruf-bunyi": {
    "headline": "Langkah Pertama: Kenali Huruf Khusus & Bunyi Dasar Jerman",
    "subtitle": "Sebelum mulai menyapa dalam bahasa Jerman, kenali dulu 4 huruf khusus (Ä, Ö, Ü, ß) dan kombinasi bunyi (ei, ie, sch, ch) agar kamu tidak salah baca.",
    "zeroBeginnerGuide": {
      "title": "Baru Belajar Bahasa Jerman dari 0? Pahami 3 Hal Ini Dulu",
      "cards": [
        {
          "badge": "Dasar 1",
          "heading": "4 Huruf Khusus (Ä, Ö, Ü, ß)",
          "description": "Selain A–Z, Jerman punya 3 Umlaut (Ä, Ö, Ü) dan Eszett (ß = 's' tajam). Bunyi vokal Umlaut mengubah arti kata!",
          "example": "Mädchen (ä) • schön (ö) • Tschüss (ü) • Straße (ß)"
        },
        {
          "badge": "Dasar 2",
          "heading": "Trik Cepat Diftong ei vs. ie",
          "description": "Selalu baca sesuai huruf KEDUA: 'ei' dibaca 'ai' (eins = ains), sedangkan 'ie' dibaca 'i' panjang (wie = vi).",
          "example": "heiße (ai) • Wiedersehen (i panjang) • Deutsch (oi)"
        },
        {
          "badge": "Dasar 3",
          "heading": "Huruf A–Z yang Bunyinya Beda",
          "description": "W dibaca 'v' (Wasser), V dibaca 'f' (Vater), J dibaca 'y' (Ja), dan Z dibaca 'ts' (Zeit).",
          "example": "Ja (ya) • Wasser (vaser) • Zeit (tsait)"
        }
      ]
    },
    "items": [
      {
        "symbol": "Ä ä (Mädchen)",
        "reading": "/ɛː/ • MET-khen",
        "meaning": "A-Umlaut — dibaca 'e' terbuka",
        "mnemonic": "Buka mulut sedikit lebih lebar dari 'e' biasa. Jika keyboard tidak punya ä, ketik 'ae'.",
        "speakText": "Mädchen"
      },
      {
        "symbol": "Ö ö (schön)",
        "reading": "/øː/ • syoen",
        "meaning": "O-Umlaut — bibir 'o', lidah 'e'",
        "mnemonic": "Bentuk bibir bulat seperti mau bilang 'o', lalu tahan bibirnya sambil ucapkan 'e'.",
        "speakText": "schön"
      },
      {
        "symbol": "Ü ü (Tschüss)",
        "reading": "/ʏ/ • cyues",
        "meaning": "U-Umlaut — bibir 'u', lidah 'i'",
        "mnemonic": "Bentuk bibir maju seperti bersiul ('u'), lalu ucapkan 'i'. Kunci untuk bilang 'Tschüss!'",
        "speakText": "Tschüss"
      },
      {
        "symbol": "ß (Straße)",
        "reading": "/s/ • SYTRA-se",
        "meaning": "Eszett — selalu dibaca 's' tajam",
        "mnemonic": "Walau bentuknya mirip huruf B, bunyinya selalu 's' tajam setelah vokal panjang atau diftong.",
        "speakText": "Straße"
      },
      {
        "symbol": "ei / ie (eins, wie)",
        "reading": "/aɪ̯/ • /iː/",
        "meaning": "ei = 'ai' • ie = 'i' panjang",
        "mnemonic": "Trik mudah: ikut huruf keduanya! 'ei' berbunyi 'ai' (eins), sedangkan 'ie' berbunyi 'i' panjang (wie).",
        "speakText": "eins, wie"
      },
      {
        "symbol": "sch / ch (Schule, ich)",
        "reading": "/ʃ/ • /ç/",
        "meaning": "sch = 'sy' • ch = desis halus / 'kh'",
        "mnemonic": "Tiga huruf 'sch' selalu menyatu jadi bunyi 'sy' lembut ('Schule' = SYU-le).",
        "speakText": "Schule, ich"
      }
    ],
    "contrastiveTip": "Jangan tertukar: 'ß' bukan huruf B melainkan 's' tajam ('Straße' = SYTRA-se), dan 'W' dibaca 'v' sedangkan 'V' umumnya dibaca 'f' ('Wasser' vs 'Vater')."
  },
  "de-a1-u1-kosakata": {
    "headline": "Selamat Datang! Kenali Sapaan & Perkenalan Dasar Jerman",
    "subtitle": "Ungkapan dasar menyapa, memperkenalkan nama, asal negara, dan berpamitan sopan di Jerman sebelum latihan.",
    "items": [
      {
        "symbol": "Guten Morgen",
        "reading": "/ˈɡuːtn̩ ˈmɔʁɡn̩/",
        "meaning": "Selamat pagi",
        "mnemonic": "Dipakai dari pagi hingga sekitar pukul 11.00. Akhiran '-en' diucapkan ringan: 'GU-tn MOR-gn'.",
        "speakText": "Guten Morgen"
      },
      {
        "symbol": "Guten Tag",
        "reading": "/ˈɡuːtn̩ taːk/",
        "meaning": "Selamat siang",
        "mnemonic": "Sapaan sopan standar Jerman dari siang hingga sore di kantor, toko, maupun kampus.",
        "speakText": "Guten Tag"
      },
      {
        "symbol": "Guten Abend",
        "reading": "/ˈɡuːtn̩ ˈaːbn̩t/",
        "meaning": "Selamat malam",
        "mnemonic": "Sapaan sopan mulai pukul 18.00 ke atas. Huruf 'd' di akhir kata terdengar tipis seperti 't'.",
        "speakText": "Guten Abend"
      },
      {
        "symbol": "Hallo",
        "reading": "/haˈloː/",
        "meaning": "Halo",
        "mnemonic": "Sapaan akrab paling populer di Jerman untuk teman, rekan sebaya, hingga kasir yang santai.",
        "speakText": "Hallo"
      },
      {
        "symbol": "Auf Wiedersehen",
        "reading": "/aʊ̯f ˈviːdɐzeːən/",
        "meaning": "Sampai jumpa lagi (formal)",
        "mnemonic": "Pamitan formal saat bertemu langsung; ingat 'ie' dibaca 'i' panjang ('VI-da-ze-en').",
        "speakText": "Auf Wiedersehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-001",
      "title": "Kata Kerja sein & haben: Identitas & Kepemilikan",
      "formula": "[Subjekt] + bin / bist / ist / sind / seid | habe / hast / hat / haben",
      "formulaReading": "ich bin (/ɪç bɪn/) • du bist • er/sie/es ist • wir/Sie sind",
      "explanation": "Menghubungkan subjek dengan identitas, profesi, kondisi (sein) atau kepemilikan (haben).",
      "examples": [
        {
          "jp": "Ich bin Student und wohne in Berlin.",
          "reading": "/ɪç bɪn ʃtuˈdɛnt ʊnt ˈvoːnə ɪn bɛʁˈliːn/",
          "id": "Saya seorang mahasiswa dan tinggal di Berlin."
        },
        {
          "jp": "Wir haben heute viel Zeit zum Lernen.",
          "reading": "/viːɐ̯ ˈhaːbn̩ ˈhɔɪ̯tə fiːl tsaɪ̯t tsʊm ˈlɛʁnən/",
          "id": "Kami memiliki banyak waktu hari ini untuk belajar."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich Student aus Indonesien.'; bentuk baku Jerman adalah 'Ich bin Student aus Indonesien.' — Kalimat Jerman wajib punya kata kerja ('ich' selalu berpasangan dengan 'bin').",
    "zeroBeginnerGuide": {
      "title": "Baru Belajar Bahasa Jerman dari 0? Pahami 3 Hal Ini Dulu",
      "cards": [
        {
          "badge": "Dasar 1",
          "heading": "4 Huruf Khusus & Bunyi Khas (ä, ö, ü, ß, ei/ie)",
          "description": "Jerman punya 3 vokal umlaut (ä, ö, ü) dan Eszett (ß = ss tajam). Bunyi 'ei' selalu dibaca 'ai' (heiße), sedangkan 'ie' dibaca 'i' panjang (Wiedersehen).",
          "example": "heiße (/haɪ̯sə/) • Tschüss (/tʃʏs/) • Straße"
        },
        {
          "badge": "Dasar 2",
          "heading": "Huruf Kapital Wajib untuk Kata Benda",
          "description": "Semua kata benda Jerman SELALU diawali huruf kapital di mana pun posisinya dalam kalimat, dan memiliki artikel der (mask), die (fem), atau das (netral).",
          "example": "der Morgen • der Tag • der Abend • das Buch"
        },
        {
          "badge": "Dasar 3",
          "heading": "Kalimat Wajib Punya Kata Kerja Posisi 2",
          "description": "Jangan hilangkan 'bin/ist/sind' saat mengenalkan diri. Dalam kalimat berita, kata kerja selalu berada di posisi kedua.",
          "example": "Ich bin Raka • Ich heiße Nadia • Wir haben Zeit"
        }
      ]
    }
  },
  "de-a1-u1-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kata Kerja sein & haben: Identitas & Kepemilikan",
    "subtitle": "Ungkapan dasar menyapa, memperkenalkan nama, asal negara, dan berpamitan sopan di Jerman sebelum latihan.",
    "items": [
      {
        "symbol": "Tschüss",
        "reading": "/tʃʏs/",
        "meaning": "Dadah / Sampai jumpa (santai)",
        "mnemonic": "Pamitan santai sehari-hari! Bulatkan bibir seperti 'u' lalu ucapkan 'i' untuk huruf 'ü'.",
        "speakText": "Tschüss"
      },
      {
        "symbol": "Wie heißen Sie?",
        "reading": "/viː ˈhaɪ̯sn̩ ziː/",
        "meaning": "Siapa nama Anda?",
        "mnemonic": "Bentuk sopan bertanya nama; 'ie' dibaca 'i' panjang, 'ei' dibaca 'ai', dan 'ß' dibaca 's' tajam.",
        "speakText": "Wie heißen Sie?"
      },
      {
        "symbol": "Ich heiße...",
        "reading": "/ɪç ˈhaɪ̯sə/",
        "meaning": "Nama saya...",
        "mnemonic": "Cara paling alami mengenalkan nama sendiri ('ikh HAI-se ...'). Jangan tertukar 'ei' dengan 'ie'!",
        "speakText": "Ich heiße..."
      },
      {
        "symbol": "Freut mich",
        "reading": "/fʁɔɪ̯t mɪç/",
        "meaning": "Senang berkenalan dengan Anda",
        "mnemonic": "Ucapan hangat setelah berkenalan ('froit mikh'); gabungan 'eu' selalu dibaca 'oi'.",
        "speakText": "Freut mich"
      },
      {
        "symbol": "Woher kommen Sie?",
        "reading": "/voˈheːɐ̯ ˈkɔmən ziː/",
        "meaning": "Anda berasal dari mana?",
        "mnemonic": "Ingat: 'W' dibaca 'v' ('vo-HER'). Dipakai untuk menanyakan asal negara atau kota secara sopan.",
        "speakText": "Woher kommen Sie?"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-001",
      "title": "Kata Kerja sein & haben: Identitas & Kepemilikan",
      "formula": "[Subjekt] + bin / bist / ist / sind / seid | habe / hast / hat / haben",
      "formulaReading": "ich bin (/ɪç bɪn/) • du bist • er/sie/es ist • wir/Sie sind",
      "explanation": "Menghubungkan subjek dengan identitas, profesi, kondisi (sein) atau kepemilikan (haben).",
      "examples": [
        {
          "jp": "Ich bin Student und wohne in Berlin.",
          "reading": "/ɪç bɪn ʃtuˈdɛnt ʊnt ˈvoːnə ɪn bɛʁˈliːn/",
          "id": "Saya seorang mahasiswa dan tinggal di Berlin."
        },
        {
          "jp": "Wir haben heute viel Zeit zum Lernen.",
          "reading": "/viːɐ̯ ˈhaːbn̩ ˈhɔɪ̯tə fiːl tsaɪ̯t tsʊm ˈlɛʁnən/",
          "id": "Kami memiliki banyak waktu hari ini untuk belajar."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich Student aus Indonesien.'; bentuk baku Jerman adalah 'Ich bin Student aus Indonesien.' — Kalimat Jerman wajib punya kata kerja ('ich' selalu berpasangan dengan 'bin')."
  },
  "de-a1-u1-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Sapaan & Perkenalan Harian",
    "subtitle": "Ungkapan dasar menyapa, memperkenalkan nama, asal negara, dan berpamitan sopan di Jerman sebelum latihan.",
    "items": [
      {
        "symbol": "Entschuldigung",
        "reading": "/ɛntˈʃʊldɪɡʊŋ/",
        "meaning": "Permisi / Mohon maaf",
        "mnemonic": "Permisi atau maaf sopan saat menyela atau tak sengaja menyenggol; 'sch' dibaca 'sy'.",
        "speakText": "Entschuldigung"
      },
      {
        "symbol": "Vielen Dank",
        "reading": "/ˈfiːlən daŋk/",
        "meaning": "Terima kasih banyak",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Cocok dipakai untuk konteks apresiasi dalam percakapan sehari-hari di Jerman.",
        "speakText": "Vielen Dank"
      },
      {
        "symbol": "Bitte sehr",
        "reading": "/ˈbɪtə zeːɐ̯/",
        "meaning": "Sama-sama / Silakan",
        "mnemonic": "Cocok dipakai untuk konteks balasan sopan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Bitte sehr"
      },
      {
        "symbol": "der Vorname",
        "reading": "/deːɐ̯ ˈfoːɐ̯naːmə/",
        "meaning": "Nama depan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Vornamen dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Vorname"
      },
      {
        "symbol": "der Nachname",
        "reading": "/deːɐ̯ ˈnaːxnaːmə/",
        "meaning": "Nama belakang / marga",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Nachnamen dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Nachname"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-001",
      "title": "Kata Kerja sein & haben: Identitas & Kepemilikan",
      "formula": "[Subjekt] + bin / bist / ist / sind / seid | habe / hast / hat / haben",
      "formulaReading": "ich bin (/ɪç bɪn/) • du bist • er/sie/es ist • wir/Sie sind",
      "explanation": "Menghubungkan subjek dengan identitas, profesi, kondisi (sein) atau kepemilikan (haben).",
      "examples": [
        {
          "jp": "Ich bin Student und wohne in Berlin.",
          "reading": "/ɪç bɪn ʃtuˈdɛnt ʊnt ˈvoːnə ɪn bɛʁˈliːn/",
          "id": "Saya seorang mahasiswa dan tinggal di Berlin."
        },
        {
          "jp": "Wir haben heute viel Zeit zum Lernen.",
          "reading": "/viːɐ̯ ˈhaːbn̩ ˈhɔɪ̯tə fiːl tsaɪ̯t tsʊm ˈlɛʁnən/",
          "id": "Kami memiliki banyak waktu hari ini untuk belajar."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich Student aus Indonesien.'; bentuk baku Jerman adalah 'Ich bin Student aus Indonesien.' — Kalimat Jerman wajib punya kata kerja ('ich' selalu berpasangan dengan 'bin')."
  },
  "de-a1-u2-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Waktu, Hari & Jadwal Harian",
    "subtitle": "Kosakata jam, hari dalam seminggu, bulan, dan ungkapan waktu untuk rutinitas di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellung) sebelum latihan.",
    "items": [
      {
        "symbol": "die Uhrzeit",
        "reading": "/diː ˈuːɐ̯tsaɪ̯t/",
        "meaning": "Jam / waktu",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Uhrzeit"
      },
      {
        "symbol": "der Termin",
        "reading": "/deːɐ̯ tɛʁˈmiːn/",
        "meaning": "Janji temu / jadwal",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Termine dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Termin"
      },
      {
        "symbol": "der Montag",
        "reading": "/deːɐ̯ ˈmoːntaːk/",
        "meaning": "Hari Senin",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks awal pekan dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Montag"
      },
      {
        "symbol": "das Wochenende",
        "reading": "/das ˈvɔxn̩ʔɛndə/",
        "meaning": "Akhir pekan",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Huruf 'w' diucapkan seperti 'v' halus.",
        "speakText": "das Wochenende"
      },
      {
        "symbol": "heute",
        "reading": "/ˈhɔɪ̯tə/",
        "meaning": "Hari ini",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Cocok dipakai untuk konteks keterangan waktu dalam percakapan sehari-hari di Jerman.",
        "speakText": "heute"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-002",
      "title": "Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellung)",
      "formula": "[Posisi 1: Subjekt / Waktu] + [Posisi 2: Verb Terkonjugasi] + [Pelengkap]",
      "formulaReading": "Heute arbeite ich im Büro (/ˈhɔɪ̯tə ˈaʁbaɪ̯tə ɪç ɪm byˈʁoː/)",
      "explanation": "Dalam kalimat berita bahasa Jerman, kata kerja terkonjugasi selalu berdiri di posisi kedua.",
      "examples": [
        {
          "jp": "Morgen fahre ich mit dem Zug nach Hamburg.",
          "reading": "/ˈmɔʁɡn̩ ˈfaːʁə ɪç mɪt deːm tsuːk naːx ˈhambʊʁk/",
          "id": "Besok saya pergi ke Hamburg naik kereta."
        },
        {
          "jp": "Am Montag beginnt unser Deutschkurs.",
          "reading": "/am ˈmoːntaːk bəˈɡɪnt ˈʊnzɐ ˈdɔɪ̯tʃkʊʁs/",
          "id": "Pada hari Senin kursus bahasa Jerman kami dimulai."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Heute ich gehe zur Universität.'; bentuk baku Jerman adalah 'Heute gehe ich zur Universität.' — Karena 'Heute' mengisi Posisi 1, kata kerja 'gehe' wajib di Posisi 2 sebelum subjek 'ich'."
  },
  "de-a1-u2-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellun)",
    "subtitle": "Kosakata jam, hari dalam seminggu, bulan, dan ungkapan waktu untuk rutinitas di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellung) sebelum latihan.",
    "items": [
      {
        "symbol": "morgen",
        "reading": "/ˈmɔʁɡn̩/",
        "meaning": "Besok",
        "mnemonic": "Cocok dipakai untuk konteks keesokan hari dalam percakapan sehari-hari di Jerman.",
        "speakText": "morgen"
      },
      {
        "symbol": "gestern",
        "reading": "/ˈɡɛstɐn/",
        "meaning": "Kemarin",
        "mnemonic": "Cocok dipakai untuk konteks hari sebelumnya dalam percakapan sehari-hari di Jerman.",
        "speakText": "gestern"
      },
      {
        "symbol": "pünktlich",
        "reading": "/ˈpʏŋktlɪç/",
        "meaning": "Tepat waktu",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks budaya kerja Jerman dalam percakapan sehari-hari di Jerman.",
        "speakText": "pünktlich"
      },
      {
        "symbol": "früh",
        "reading": "/fʁyː/",
        "meaning": "Awal / pagi-pagi",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks lawan spät dalam percakapan sehari-hari di Jerman.",
        "speakText": "früh"
      },
      {
        "symbol": "spät",
        "reading": "/ʃpɛːt/",
        "meaning": "Terlambat / larut",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks lawan früh dalam percakapan sehari-hari di Jerman.",
        "speakText": "spät"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-002",
      "title": "Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellung)",
      "formula": "[Posisi 1: Subjekt / Waktu] + [Posisi 2: Verb Terkonjugasi] + [Pelengkap]",
      "formulaReading": "Heute arbeite ich im Büro (/ˈhɔɪ̯tə ˈaʁbaɪ̯tə ɪç ɪm byˈʁoː/)",
      "explanation": "Dalam kalimat berita bahasa Jerman, kata kerja terkonjugasi selalu berdiri di posisi kedua.",
      "examples": [
        {
          "jp": "Morgen fahre ich mit dem Zug nach Hamburg.",
          "reading": "/ˈmɔʁɡn̩ ˈfaːʁə ɪç mɪt deːm tsuːk naːx ˈhambʊʁk/",
          "id": "Besok saya pergi ke Hamburg naik kereta."
        },
        {
          "jp": "Am Montag beginnt unser Deutschkurs.",
          "reading": "/am ˈmoːntaːk bəˈɡɪnt ˈʊnzɐ ˈdɔɪ̯tʃkʊʁs/",
          "id": "Pada hari Senin kursus bahasa Jerman kami dimulai."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Heute ich gehe zur Universität.'; bentuk baku Jerman adalah 'Heute gehe ich zur Universität.' — Karena 'Heute' mengisi Posisi 1, kata kerja 'gehe' wajib di Posisi 2 sebelum subjek 'ich'."
  },
  "de-a1-u2-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Waktu, Hari & Jadwal Harian",
    "subtitle": "Kosakata jam, hari dalam seminggu, bulan, dan ungkapan waktu untuk rutinitas di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellung) sebelum latihan.",
    "items": [
      {
        "symbol": "die Woche",
        "reading": "/diː ˈvɔxə/",
        "meaning": "Minggu / pekan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Woche"
      },
      {
        "symbol": "der Monat",
        "reading": "/deːɐ̯ ˈmoːnat/",
        "meaning": "Bulan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Monate dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Monat"
      },
      {
        "symbol": "das Jahr",
        "reading": "/das jaːɐ̯/",
        "meaning": "Tahun",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks Pl. Jahre dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Jahr"
      },
      {
        "symbol": "jeden Tag",
        "reading": "/ˈjeːdn̩ taːk/",
        "meaning": "Setiap hari",
        "mnemonic": "Cocok dipakai untuk konteks rutinitas dalam percakapan sehari-hari di Jerman.",
        "speakText": "jeden Tag"
      },
      {
        "symbol": "manchmal",
        "reading": "/ˈmançmaːl/",
        "meaning": "Kadang-kadang",
        "mnemonic": "Cocok dipakai untuk konteks frekuensi dalam percakapan sehari-hari di Jerman.",
        "speakText": "manchmal"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-002",
      "title": "Aturan Posisi Kata Kerja V2 (Verb-Zweit-Stellung)",
      "formula": "[Posisi 1: Subjekt / Waktu] + [Posisi 2: Verb Terkonjugasi] + [Pelengkap]",
      "formulaReading": "Heute arbeite ich im Büro (/ˈhɔɪ̯tə ˈaʁbaɪ̯tə ɪç ɪm byˈʁoː/)",
      "explanation": "Dalam kalimat berita bahasa Jerman, kata kerja terkonjugasi selalu berdiri di posisi kedua.",
      "examples": [
        {
          "jp": "Morgen fahre ich mit dem Zug nach Hamburg.",
          "reading": "/ˈmɔʁɡn̩ ˈfaːʁə ɪç mɪt deːm tsuːk naːx ˈhambʊʁk/",
          "id": "Besok saya pergi ke Hamburg naik kereta."
        },
        {
          "jp": "Am Montag beginnt unser Deutschkurs.",
          "reading": "/am ˈmoːntaːk bəˈɡɪnt ˈʊnzɐ ˈdɔɪ̯tʃkʊʁs/",
          "id": "Pada hari Senin kursus bahasa Jerman kami dimulai."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Heute ich gehe zur Universität.'; bentuk baku Jerman adalah 'Heute gehe ich zur Universität.' — Karena 'Heute' mengisi Posisi 1, kata kerja 'gehe' wajib di Posisi 2 sebelum subjek 'ich'."
  },
  "de-a1-u3-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kafe, Restoran & Belanja",
    "subtitle": "Kosakata memesan makanan, minuman, menanyakan harga Euro, dan berbelanja di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Artikel Gender Nominativ: der, die, das & ein/eine sebelum latihan.",
    "items": [
      {
        "symbol": "die Speisekarte",
        "reading": "/diː ˈʃpaɪ̯zəˌkaʁtə/",
        "meaning": "Daftar menu",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Speisekarte"
      },
      {
        "symbol": "die Rechnung",
        "reading": "/diː ˈʁɛçnʊŋ/",
        "meaning": "Tagihan / bon",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Rechnung"
      },
      {
        "symbol": "der Kaffee",
        "reading": "/deːɐ̯ ˈkafe/",
        "meaning": "Kopi",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks minuman dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Kaffee"
      },
      {
        "symbol": "das Wasser",
        "reading": "/das ˈvasɐ/",
        "meaning": "Air mineral",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Huruf 'w' diucapkan seperti 'v' halus.",
        "speakText": "das Wasser"
      },
      {
        "symbol": "das Brot",
        "reading": "/das bʁoːt/",
        "meaning": "Roti",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks roti khas Jerman dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Brot"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-003",
      "title": "Artikel Gender Nominativ: der, die, das & ein/eine",
      "formula": "Maskulin: der / ein • Feminin: die / eine • Netral: das / ein • Plural: die",
      "formulaReading": "der Tisch (/deːɐ̯ tɪʃ/) • die Lampe • das Buch • die Bücher",
      "explanation": "Setiap kata benda Jerman memiliki gender gramatikal dan selalu ditulis dengan huruf kapital.",
      "examples": [
        {
          "jp": "Der Bahnhof ist gleich um die Ecke.",
          "reading": "/deːɐ̯ ˈbaːnhoːf ɪst ɡlaɪ̯ç ʊm diː ˈɛkə/",
          "id": "Stasiun kereta berada tepat di belokan depan."
        },
        {
          "jp": "Das ist eine sehr gute Universität.",
          "reading": "/das ɪst ˈaɪ̯nə zeːɐ̯ ˈɡuːtə univɛʁziˈtɛːt/",
          "id": "Itu adalah universitas yang sangat bagus."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Wohnung ist sehr hell.'; bentuk baku Jerman adalah 'Die Wohnung ist sehr hell.' — Semua kata benda berakhiran '-ung' (seperti Wohnung, Zeitung, Prüfung) selalu bergender feminin ('die')."
  },
  "de-a1-u3-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Artikel Gender Nominativ: der, die, das & ein/e",
    "subtitle": "Kosakata memesan makanan, minuman, menanyakan harga Euro, dan berbelanja di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Artikel Gender Nominativ: der, die, das & ein/eine sebelum latihan.",
    "items": [
      {
        "symbol": "das Brötchen",
        "reading": "/das ˈbʁøːtçən/",
        "meaning": "Roti bun kecil",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "das Brötchen"
      },
      {
        "symbol": "die Bäckerei",
        "reading": "/diː bɛkəˈʁaɪ̯/",
        "meaning": "Toko roti",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Bäckerei"
      },
      {
        "symbol": "der Supermarkt",
        "reading": "/deːɐ̯ ˈzuːpɐmaʁkt/",
        "meaning": "Supermarket",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks belanja dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Supermarkt"
      },
      {
        "symbol": "die Kasse",
        "reading": "/diː ˈkasə/",
        "meaning": "Kasir",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Kasse"
      },
      {
        "symbol": "bar bezahlen",
        "reading": "/baːɐ̯ bəˈtsaːlən/",
        "meaning": "Membayar tunai",
        "mnemonic": "Frasa praktis level A1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "bar bezahlen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-003",
      "title": "Artikel Gender Nominativ: der, die, das & ein/eine",
      "formula": "Maskulin: der / ein • Feminin: die / eine • Netral: das / ein • Plural: die",
      "formulaReading": "der Tisch (/deːɐ̯ tɪʃ/) • die Lampe • das Buch • die Bücher",
      "explanation": "Setiap kata benda Jerman memiliki gender gramatikal dan selalu ditulis dengan huruf kapital.",
      "examples": [
        {
          "jp": "Der Bahnhof ist gleich um die Ecke.",
          "reading": "/deːɐ̯ ˈbaːnhoːf ɪst ɡlaɪ̯ç ʊm diː ˈɛkə/",
          "id": "Stasiun kereta berada tepat di belokan depan."
        },
        {
          "jp": "Das ist eine sehr gute Universität.",
          "reading": "/das ɪst ˈaɪ̯nə zeːɐ̯ ˈɡuːtə univɛʁziˈtɛːt/",
          "id": "Itu adalah universitas yang sangat bagus."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Wohnung ist sehr hell.'; bentuk baku Jerman adalah 'Die Wohnung ist sehr hell.' — Semua kata benda berakhiran '-ung' (seperti Wohnung, Zeitung, Prüfung) selalu bergender feminin ('die')."
  },
  "de-a1-u3-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Kafe, Restoran & Belanja",
    "subtitle": "Kosakata memesan makanan, minuman, menanyakan harga Euro, dan berbelanja di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Artikel Gender Nominativ: der, die, das & ein/eine sebelum latihan.",
    "items": [
      {
        "symbol": "mit Karte zahlen",
        "reading": "/mɪt ˈkaʁtə ˈtsaːlən/",
        "meaning": "Membayar dengan kartu",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Frasa praktis level A1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "mit Karte zahlen"
      },
      {
        "symbol": "Was kostet das?",
        "reading": "/vas ˈkɔstət das/",
        "meaning": "Berapa harganya?",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Cocok dipakai untuk konteks tanya harga dalam percakapan sehari-hari di Jerman.",
        "speakText": "Was kostet das?"
      },
      {
        "symbol": "günstig",
        "reading": "/ˈɡʏnstɪç/",
        "meaning": "Terjangkau / murah",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks harga terjangkau dalam percakapan sehari-hari di Jerman.",
        "speakText": "günstig"
      },
      {
        "symbol": "teuer",
        "reading": "/ˈtɔɪ̯ɐ/",
        "meaning": "Mahal",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Cocok dipakai untuk konteks harga tinggi dalam percakapan sehari-hari di Jerman.",
        "speakText": "teuer"
      },
      {
        "symbol": "lecker",
        "reading": "/ˈlɛkɐ/",
        "meaning": "Enak / lezat",
        "mnemonic": "Cocok dipakai untuk konteks rasa makanan dalam percakapan sehari-hari di Jerman.",
        "speakText": "lecker"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-003",
      "title": "Artikel Gender Nominativ: der, die, das & ein/eine",
      "formula": "Maskulin: der / ein • Feminin: die / eine • Netral: das / ein • Plural: die",
      "formulaReading": "der Tisch (/deːɐ̯ tɪʃ/) • die Lampe • das Buch • die Bücher",
      "explanation": "Setiap kata benda Jerman memiliki gender gramatikal dan selalu ditulis dengan huruf kapital.",
      "examples": [
        {
          "jp": "Der Bahnhof ist gleich um die Ecke.",
          "reading": "/deːɐ̯ ˈbaːnhoːf ɪst ɡlaɪ̯ç ʊm diː ˈɛkə/",
          "id": "Stasiun kereta berada tepat di belokan depan."
        },
        {
          "jp": "Das ist eine sehr gute Universität.",
          "reading": "/das ɪst ˈaɪ̯nə zeːɐ̯ ˈɡuːtə univɛʁziˈtɛːt/",
          "id": "Itu adalah universitas yang sangat bagus."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Wohnung ist sehr hell.'; bentuk baku Jerman adalah 'Die Wohnung ist sehr hell.' — Semua kata benda berakhiran '-ung' (seperti Wohnung, Zeitung, Prüfung) selalu bergender feminin ('die')."
  },
  "de-a1-u4-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kantor, Meja Kerja & Perangkat",
    "subtitle": "Kosakata benda kantor, ruangan kerja, dan komunikasi pemula di lingkungan kerja Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjugasi Kata Kerja Reguler & Vokal Berubah (Präsens) sebelum latihan.",
    "items": [
      {
        "symbol": "das Büro",
        "reading": "/das byˈʁoː/",
        "meaning": "Kantor",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "das Büro"
      },
      {
        "symbol": "der Schreibtisch",
        "reading": "/deːɐ̯ ˈʃʁaɪ̯ptɪʃ/",
        "meaning": "Meja tulis / meja kerja",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Schreibtisch"
      },
      {
        "symbol": "der Computer",
        "reading": "/deːɐ̯ kɔmˈpjuːtɐ/",
        "meaning": "Komputer",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks perangkat dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Computer"
      },
      {
        "symbol": "die E-Mail",
        "reading": "/diː ˈiːmeːl/",
        "meaning": "Surel / email",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die E-Mail"
      },
      {
        "symbol": "das Telefon",
        "reading": "/das teleˈfoːn/",
        "meaning": "Telepon",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks komunikasi dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Telefon"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-004",
      "title": "Konjugasi Kata Kerja Reguler & Vokal Berubah (Präsens)",
      "formula": "Stamm + -e (ich), -st (du), -t (er/sie/es/ihr), -en (wir/sie/Sie)",
      "formulaReading": "ich wohne • du wohnst • er spricht (/eːɐ̯ ʃpʁɪçt/) • wir sprechen",
      "explanation": "Mengubah akhiran kata kerja sesuai subjek pada waktu sekarang (Präsens) untuk rutinitas dan fakta.",
      "examples": [
        {
          "jp": "Sie spricht fließend Deutsch und Englisch.",
          "reading": "/ziː ʃpʁɪçt ˈfliːsn̩t dɔɪ̯tʃ ʊnt ˈɛŋlɪʃ/",
          "id": "Dia berbicara bahasa Jerman dan Inggris dengan lancar."
        },
        {
          "jp": "Wir arbeiten von Montag bis Freitag.",
          "reading": "/viːɐ̯ ˈaʁbaɪ̯tn̩ fɔn ˈmoːntaːk bɪs ˈfʁaɪ̯taːk/",
          "id": "Kami bekerja dari Senin sampai Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er sprecht sehr gut Deutsch.'; bentuk baku Jerman adalah 'Er spricht sehr gut Deutsch.' — Kata kerja 'sprechen' mengalami perubahan vokal e → i pada orang kedua/ketiga tunggal ('du sprichst', 'er spricht')."
  },
  "de-a1-u4-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Konjugasi Kata Kerja Reguler & Vokal Berubah (P)",
    "subtitle": "Kosakata benda kantor, ruangan kerja, dan komunikasi pemula di lingkungan kerja Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjugasi Kata Kerja Reguler & Vokal Berubah (Präsens) sebelum latihan.",
    "items": [
      {
        "symbol": "der Kollege",
        "reading": "/deːɐ̯ kɔˈleːɡə/",
        "meaning": "Rekan kerja (pria)",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Kollegen dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Kollege"
      },
      {
        "symbol": "die Kollegin",
        "reading": "/diː kɔˈleːɡɪn/",
        "meaning": "Rekan kerja (wanita)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Kollegin"
      },
      {
        "symbol": "der Chef",
        "reading": "/deːɐ̯ ʃɛf/",
        "meaning": "Atasan / bos",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Chef"
      },
      {
        "symbol": "die Pause",
        "reading": "/diː ˈpaʊ̯zə/",
        "meaning": "Waktu istirahat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Pause"
      },
      {
        "symbol": "der Kalender",
        "reading": "/deːɐ̯ kaˈlɛndɐ/",
        "meaning": "Kalender",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks jadwal dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Kalender"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-004",
      "title": "Konjugasi Kata Kerja Reguler & Vokal Berubah (Präsens)",
      "formula": "Stamm + -e (ich), -st (du), -t (er/sie/es/ihr), -en (wir/sie/Sie)",
      "formulaReading": "ich wohne • du wohnst • er spricht (/eːɐ̯ ʃpʁɪçt/) • wir sprechen",
      "explanation": "Mengubah akhiran kata kerja sesuai subjek pada waktu sekarang (Präsens) untuk rutinitas dan fakta.",
      "examples": [
        {
          "jp": "Sie spricht fließend Deutsch und Englisch.",
          "reading": "/ziː ʃpʁɪçt ˈfliːsn̩t dɔɪ̯tʃ ʊnt ˈɛŋlɪʃ/",
          "id": "Dia berbicara bahasa Jerman dan Inggris dengan lancar."
        },
        {
          "jp": "Wir arbeiten von Montag bis Freitag.",
          "reading": "/viːɐ̯ ˈaʁbaɪ̯tn̩ fɔn ˈmoːntaːk bɪs ˈfʁaɪ̯taːk/",
          "id": "Kami bekerja dari Senin sampai Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er sprecht sehr gut Deutsch.'; bentuk baku Jerman adalah 'Er spricht sehr gut Deutsch.' — Kata kerja 'sprechen' mengalami perubahan vokal e → i pada orang kedua/ketiga tunggal ('du sprichst', 'er spricht')."
  },
  "de-a1-u4-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Kantor, Meja Kerja & Perangkat",
    "subtitle": "Kosakata benda kantor, ruangan kerja, dan komunikasi pemula di lingkungan kerja Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjugasi Kata Kerja Reguler & Vokal Berubah (Präsens) sebelum latihan.",
    "items": [
      {
        "symbol": "das Dokument",
        "reading": "/das dokuˈmɛnt/",
        "meaning": "Dokumen",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks Pl. Dokumente dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Dokument"
      },
      {
        "symbol": "der Drucker",
        "reading": "/deːɐ̯ ˈdʁʊkɐ/",
        "meaning": "Printer",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks mesin cetak dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Drucker"
      },
      {
        "symbol": "das Passwort",
        "reading": "/das ˈpasvɔʁt/",
        "meaning": "Kata sandi",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks keamanan dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Passwort"
      },
      {
        "symbol": "arbeiten",
        "reading": "/ˈaʁbaɪ̯tn̩/",
        "meaning": "Bekerja",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks hat gearbeitet dalam percakapan sehari-hari di Jerman.",
        "speakText": "arbeiten"
      },
      {
        "symbol": "schicken",
        "reading": "/ˈʃɪkn̩/",
        "meaning": "Mengirim",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks mengirim berkas dalam percakapan sehari-hari di Jerman.",
        "speakText": "schicken"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-004",
      "title": "Konjugasi Kata Kerja Reguler & Vokal Berubah (Präsens)",
      "formula": "Stamm + -e (ich), -st (du), -t (er/sie/es/ihr), -en (wir/sie/Sie)",
      "formulaReading": "ich wohne • du wohnst • er spricht (/eːɐ̯ ʃpʁɪçt/) • wir sprechen",
      "explanation": "Mengubah akhiran kata kerja sesuai subjek pada waktu sekarang (Präsens) untuk rutinitas dan fakta.",
      "examples": [
        {
          "jp": "Sie spricht fließend Deutsch und Englisch.",
          "reading": "/ziː ʃpʁɪçt ˈfliːsn̩t dɔɪ̯tʃ ʊnt ˈɛŋlɪʃ/",
          "id": "Dia berbicara bahasa Jerman dan Inggris dengan lancar."
        },
        {
          "jp": "Wir arbeiten von Montag bis Freitag.",
          "reading": "/viːɐ̯ ˈaʁbaɪ̯tn̩ fɔn ˈmoːntaːk bɪs ˈfʁaɪ̯taːk/",
          "id": "Kami bekerja dari Senin sampai Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er sprecht sehr gut Deutsch.'; bentuk baku Jerman adalah 'Er spricht sehr gut Deutsch.' — Kata kerja 'sprechen' mengalami perubahan vokal e → i pada orang kedua/ketiga tunggal ('du sprichst', 'er spricht')."
  },
  "de-a1-u5-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Profesi & Bidang Pekerjaan",
    "subtitle": "Nama profesi populer di Jerman beserta bentuk maskulin dan feminin (-in). Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Akkusativ: Objek Langsung (den / einen) sebelum latihan.",
    "items": [
      {
        "symbol": "der Beruf",
        "reading": "/deːɐ̯ bəˈʁuːf/",
        "meaning": "Profesi / pekerjaan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Berufe dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Beruf"
      },
      {
        "symbol": "der Ingenieur",
        "reading": "/deːɐ̯ ɪnʒeˈni̯øːɐ̯/",
        "meaning": "Insinyur",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "der Ingenieur"
      },
      {
        "symbol": "der Arzt",
        "reading": "/deːɐ̯ aːɐ̯tst/",
        "meaning": "Dokter",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks f. Ärztin dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Arzt"
      },
      {
        "symbol": "die Krankenschwester",
        "reading": "/diː ˈkʁaŋkn̩ˌʃvɛstɐ/",
        "meaning": "Perawat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Krankenschwester"
      },
      {
        "symbol": "der Programmierer",
        "reading": "/deːɐ̯ pʁoɡʁaˈmiːʁɐ/",
        "meaning": "Pemrogram / developer",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "der Programmierer"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-005",
      "title": "Kasus Akkusativ: Objek Langsung (den / einen)",
      "formula": "Maskulin berubah: der → den, ein → einen | Feminin/Netral/Plural tetap",
      "formulaReading": "Ich suche den Ausgang (/ɪç ˈzuːxə deːn ˈaʊ̯sɡaŋ/)",
      "explanation": "Menandai objek langsung (penerima aksi) dalam kalimat; hanya artikel maskulin yang berubah bentuk.",
      "examples": [
        {
          "jp": "Ich brauche einen neuen Laptop für das Studium.",
          "reading": "/ɪç ˈbʁaʊ̯xə ˈaɪ̯nən ˈnɔɪ̯ən ˈlɛptɔp fyːɐ̯ das ˈʃtuːdi̯ʊm/",
          "id": "Saya membutuhkan laptop baru untuk kuliah."
        },
        {
          "jp": "Haben Sie den Vertrag schon gelesen?",
          "reading": "/ˈhaːbn̩ ziː deːn fɛɐ̯ˈtʁaːk ʃoːn ɡəˈleːzn̩/",
          "id": "Apakah Anda sudah membaca kontrak tersebut?"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich möchte ein Kaffee, bitte.'; bentuk baku Jerman adalah 'Ich möchte einen Kaffee, bitte.' — 'der Kaffee' bergender maskulin; sebagai objek langsung dari 'möchte', 'ein' wajib menjadi 'einen'."
  },
  "de-a1-u5-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kasus Akkusativ: Objek Langsung (den / einen)",
    "subtitle": "Nama profesi populer di Jerman beserta bentuk maskulin dan feminin (-in). Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Akkusativ: Objek Langsung (den / einen) sebelum latihan.",
    "items": [
      {
        "symbol": "der Lehrer",
        "reading": "/deːɐ̯ ˈleːʁɐ/",
        "meaning": "Guru",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks f. Lehrerin dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Lehrer"
      },
      {
        "symbol": "der Student",
        "reading": "/deːɐ̯ ʃtuˈdɛnt/",
        "meaning": "Mahasiswa",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks f. Studentin dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Student"
      },
      {
        "symbol": "der Koch",
        "reading": "/deːɐ̯ kɔx/",
        "meaning": "Koki",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks f. Köchin dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Koch"
      },
      {
        "symbol": "der Architekt",
        "reading": "/deːɐ̯ aʁçiˈtɛkt/",
        "meaning": "Arsitek",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks f. Architektin dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Architekt"
      },
      {
        "symbol": "die Firma",
        "reading": "/diː ˈfɪʁma/",
        "meaning": "Perusahaan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Firma"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-005",
      "title": "Kasus Akkusativ: Objek Langsung (den / einen)",
      "formula": "Maskulin berubah: der → den, ein → einen | Feminin/Netral/Plural tetap",
      "formulaReading": "Ich suche den Ausgang (/ɪç ˈzuːxə deːn ˈaʊ̯sɡaŋ/)",
      "explanation": "Menandai objek langsung (penerima aksi) dalam kalimat; hanya artikel maskulin yang berubah bentuk.",
      "examples": [
        {
          "jp": "Ich brauche einen neuen Laptop für das Studium.",
          "reading": "/ɪç ˈbʁaʊ̯xə ˈaɪ̯nən ˈnɔɪ̯ən ˈlɛptɔp fyːɐ̯ das ˈʃtuːdi̯ʊm/",
          "id": "Saya membutuhkan laptop baru untuk kuliah."
        },
        {
          "jp": "Haben Sie den Vertrag schon gelesen?",
          "reading": "/ˈhaːbn̩ ziː deːn fɛɐ̯ˈtʁaːk ʃoːn ɡəˈleːzn̩/",
          "id": "Apakah Anda sudah membaca kontrak tersebut?"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich möchte ein Kaffee, bitte.'; bentuk baku Jerman adalah 'Ich möchte einen Kaffee, bitte.' — 'der Kaffee' bergender maskulin; sebagai objek langsung dari 'möchte', 'ein' wajib menjadi 'einen'."
  },
  "de-a1-u5-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Profesi & Bidang Pekerjaan",
    "subtitle": "Nama profesi populer di Jerman beserta bentuk maskulin dan feminin (-in). Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Akkusativ: Objek Langsung (den / einen) sebelum latihan.",
    "items": [
      {
        "symbol": "die Ausbildung",
        "reading": "/diː ˈaʊ̯sbɪldʊŋ/",
        "meaning": "Pelatihan vokasi kerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Ausbildung"
      },
      {
        "symbol": "das Praktikum",
        "reading": "/das ˈpʁaktikʊm/",
        "meaning": "Program magang",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks Pl. Praktika dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Praktikum"
      },
      {
        "symbol": "die Arbeitszeit",
        "reading": "/diː ˈaʁbaɪ̯tstsaɪ̯t/",
        "meaning": "Jam kerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Arbeitszeit"
      },
      {
        "symbol": "Vollzeit",
        "reading": "/ˈfɔltsaɪ̯t/",
        "meaning": "Penuh waktu (full-time)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "Vollzeit"
      },
      {
        "symbol": "Teilzeit",
        "reading": "/ˈtaɪ̯ltsaɪ̯t/",
        "meaning": "Paruh waktu (part-time)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "Teilzeit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-005",
      "title": "Kasus Akkusativ: Objek Langsung (den / einen)",
      "formula": "Maskulin berubah: der → den, ein → einen | Feminin/Netral/Plural tetap",
      "formulaReading": "Ich suche den Ausgang (/ɪç ˈzuːxə deːn ˈaʊ̯sɡaŋ/)",
      "explanation": "Menandai objek langsung (penerima aksi) dalam kalimat; hanya artikel maskulin yang berubah bentuk.",
      "examples": [
        {
          "jp": "Ich brauche einen neuen Laptop für das Studium.",
          "reading": "/ɪç ˈbʁaʊ̯xə ˈaɪ̯nən ˈnɔɪ̯ən ˈlɛptɔp fyːɐ̯ das ˈʃtuːdi̯ʊm/",
          "id": "Saya membutuhkan laptop baru untuk kuliah."
        },
        {
          "jp": "Haben Sie den Vertrag schon gelesen?",
          "reading": "/ˈhaːbn̩ ziː deːn fɛɐ̯ˈtʁaːk ʃoːn ɡəˈleːzn̩/",
          "id": "Apakah Anda sudah membaca kontrak tersebut?"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich möchte ein Kaffee, bitte.'; bentuk baku Jerman adalah 'Ich möchte einen Kaffee, bitte.' — 'der Kaffee' bergender maskulin; sebagai objek langsung dari 'möchte', 'ein' wajib menjadi 'einen'."
  },
  "de-a1-u6-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kelas, Kampus & Alat Belajar",
    "subtitle": "Kosakata ruang kuliah, instruksi pengajar, dan perlengkapan belajar pemula. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Negasi nicht vs. kein: Menyangkal Kalimat & Benda sebelum latihan.",
    "items": [
      {
        "symbol": "die Universität",
        "reading": "/diː univɛʁziˈtɛːt/",
        "meaning": "Universitas",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Universität"
      },
      {
        "symbol": "der Kurs",
        "reading": "/deːɐ̯ kʊʁs/",
        "meaning": "Kursus / kelas",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks Pl. Kurse dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Kurs"
      },
      {
        "symbol": "das Buch",
        "reading": "/das buːx/",
        "meaning": "Buku",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks Pl. Bücher dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Buch"
      },
      {
        "symbol": "das Heft",
        "reading": "/das hɛft/",
        "meaning": "Buku catatan",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks Pl. Hefte dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Heft"
      },
      {
        "symbol": "der Stift",
        "reading": "/deːɐ̯ ʃtɪft/",
        "meaning": "Pena / alat tulis",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Stift"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-006",
      "title": "Negasi nicht vs. kein: Menyangkal Kalimat & Benda",
      "formula": "kein/keine + [Kata Benda tanpa artikel / ein] | nicht + [Verb / Adjektiv / der-die-das]",
      "formulaReading": "Ich habe keine Zeit (/ˈkaɪ̯nə tsaɪ̯t/) • Das stimmt nicht (/nɪçt/)",
      "explanation": "Memilih antara 'kein' untuk menyangkal kata benda tak tentu dan 'nicht' untuk kata kerja, sifat, atau benda spesifik.",
      "examples": [
        {
          "jp": "Leider habe ich heute keine Zeit.",
          "reading": "/ˈlaɪ̯dɐ ˈhaːbə ɪç ˈhɔɪ̯tə ˈkaɪ̯nə tsaɪ̯t/",
          "id": "Sayangnya hari ini saya tidak punya waktu."
        },
        {
          "jp": "Der Zug fährt heute nicht pünktlich.",
          "reading": "/deːɐ̯ tsuːk fɛːɐ̯t ˈhɔɪ̯tə nɪçt ˈpʏŋktlɪç/",
          "id": "Kereta hari ini tidak berangkat tepat waktu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe nicht Geld dabei.'; bentuk baku Jerman adalah 'Ich habe kein Geld dabei.' — 'Geld' adalah kata benda tanpa artikel tertentu, sehingga penyangkalannya wajib menggunakan 'kein'."
  },
  "de-a1-u6-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Negasi nicht vs. kein: Menyangkal Kalimat & Ben",
    "subtitle": "Kosakata ruang kuliah, instruksi pengajar, dan perlengkapan belajar pemula. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Negasi nicht vs. kein: Menyangkal Kalimat & Benda sebelum latihan.",
    "items": [
      {
        "symbol": "das Wörterbuch",
        "reading": "/das ˈvœʁtɐbuːx/",
        "meaning": "Kamus",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "das Wörterbuch"
      },
      {
        "symbol": "die Hausaufgabe",
        "reading": "/diː ˈhaʊ̯sʔaʊ̯fˌɡaːbə/",
        "meaning": "Pekerjaan rumah (PR)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Hausaufgabe"
      },
      {
        "symbol": "die Frage",
        "reading": "/diː ˈfʁaːɡə/",
        "meaning": "Pertanyaan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Frage"
      },
      {
        "symbol": "die Antwort",
        "reading": "/diː ˈantvɔʁt/",
        "meaning": "Jawaban",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Antwort"
      },
      {
        "symbol": "die Prüfung",
        "reading": "/diː ˈpʁyːfʊŋ/",
        "meaning": "Ujian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Prüfung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-006",
      "title": "Negasi nicht vs. kein: Menyangkal Kalimat & Benda",
      "formula": "kein/keine + [Kata Benda tanpa artikel / ein] | nicht + [Verb / Adjektiv / der-die-das]",
      "formulaReading": "Ich habe keine Zeit (/ˈkaɪ̯nə tsaɪ̯t/) • Das stimmt nicht (/nɪçt/)",
      "explanation": "Memilih antara 'kein' untuk menyangkal kata benda tak tentu dan 'nicht' untuk kata kerja, sifat, atau benda spesifik.",
      "examples": [
        {
          "jp": "Leider habe ich heute keine Zeit.",
          "reading": "/ˈlaɪ̯dɐ ˈhaːbə ɪç ˈhɔɪ̯tə ˈkaɪ̯nə tsaɪ̯t/",
          "id": "Sayangnya hari ini saya tidak punya waktu."
        },
        {
          "jp": "Der Zug fährt heute nicht pünktlich.",
          "reading": "/deːɐ̯ tsuːk fɛːɐ̯t ˈhɔɪ̯tə nɪçt ˈpʏŋktlɪç/",
          "id": "Kereta hari ini tidak berangkat tepat waktu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe nicht Geld dabei.'; bentuk baku Jerman adalah 'Ich habe kein Geld dabei.' — 'Geld' adalah kata benda tanpa artikel tertentu, sehingga penyangkalannya wajib menggunakan 'kein'."
  },
  "de-a1-u6-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Kelas, Kampus & Alat Belajar",
    "subtitle": "Kosakata ruang kuliah, instruksi pengajar, dan perlengkapan belajar pemula. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Negasi nicht vs. kein: Menyangkal Kalimat & Benda sebelum latihan.",
    "items": [
      {
        "symbol": "lernen",
        "reading": "/ˈlɛʁnən/",
        "meaning": "Belajar",
        "mnemonic": "Cocok dipakai untuk konteks hat gelernt dalam percakapan sehari-hari di Jerman.",
        "speakText": "lernen"
      },
      {
        "symbol": "lesen",
        "reading": "/ˈleːzn̩/",
        "meaning": "Membaca",
        "mnemonic": "Cocok dipakai untuk konteks er liest dalam percakapan sehari-hari di Jerman.",
        "speakText": "lesen"
      },
      {
        "symbol": "schreiben",
        "reading": "/ˈʃʁaɪ̯bn̩/",
        "meaning": "Menulis",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks hat geschrieben dalam percakapan sehari-hari di Jerman.",
        "speakText": "schreiben"
      },
      {
        "symbol": "verstehen",
        "reading": "/fɛɐ̯ˈʃteːən/",
        "meaning": "Mengerti / memahami",
        "mnemonic": "Cocok dipakai untuk konteks hat verstanden dalam percakapan sehari-hari di Jerman.",
        "speakText": "verstehen"
      },
      {
        "symbol": "wiederholen",
        "reading": "/viːdɐˈhoːlən/",
        "meaning": "Mengulangi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "wiederholen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-006",
      "title": "Negasi nicht vs. kein: Menyangkal Kalimat & Benda",
      "formula": "kein/keine + [Kata Benda tanpa artikel / ein] | nicht + [Verb / Adjektiv / der-die-das]",
      "formulaReading": "Ich habe keine Zeit (/ˈkaɪ̯nə tsaɪ̯t/) • Das stimmt nicht (/nɪçt/)",
      "explanation": "Memilih antara 'kein' untuk menyangkal kata benda tak tentu dan 'nicht' untuk kata kerja, sifat, atau benda spesifik.",
      "examples": [
        {
          "jp": "Leider habe ich heute keine Zeit.",
          "reading": "/ˈlaɪ̯dɐ ˈhaːbə ɪç ˈhɔɪ̯tə ˈkaɪ̯nə tsaɪ̯t/",
          "id": "Sayangnya hari ini saya tidak punya waktu."
        },
        {
          "jp": "Der Zug fährt heute nicht pünktlich.",
          "reading": "/deːɐ̯ tsuːk fɛːɐ̯t ˈhɔɪ̯tə nɪçt ˈpʏŋktlɪç/",
          "id": "Kereta hari ini tidak berangkat tepat waktu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe nicht Geld dabei.'; bentuk baku Jerman adalah 'Ich habe kein Geld dabei.' — 'Geld' adalah kata benda tanpa artikel tertentu, sehingga penyangkalannya wajib menggunakan 'kein'."
  },
  "de-a1-u7-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Verba Terpisah Aktivitas Harian",
    "subtitle": "Kata kerja terpisah (trennbare Verben) paling sering dipakai dari bangun tidur hingga malam. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja Modal Dasar: können, müssen, möchten, wollen sebelum latihan.",
    "items": [
      {
        "symbol": "aufstehen",
        "reading": "/ˈaʊ̯fʃteːən/",
        "meaning": "Bangun tidur",
        "mnemonic": "Cocok dipakai untuk konteks ich stehe ... auf dalam percakapan sehari-hari di Jerman.",
        "speakText": "aufstehen"
      },
      {
        "symbol": "anfangen",
        "reading": "/ˈanfaŋən/",
        "meaning": "Mulai / memulai",
        "mnemonic": "Cocok dipakai untuk konteks es fängt ... an dalam percakapan sehari-hari di Jerman.",
        "speakText": "anfangen"
      },
      {
        "symbol": "aufhören",
        "reading": "/ˈaʊ̯fhøːʁən/",
        "meaning": "Berhenti / selesai",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "aufhören"
      },
      {
        "symbol": "einkaufen",
        "reading": "/ˈaɪ̯nkaʊ̯fn̩/",
        "meaning": "Berbelanja",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks ich kaufe ... ein dalam percakapan sehari-hari di Jerman.",
        "speakText": "einkaufen"
      },
      {
        "symbol": "abfahren",
        "reading": "/ˈapfaːʁən/",
        "meaning": "Berangkat (kendaraan)",
        "mnemonic": "Cocok dipakai untuk konteks der Zug fährt ab dalam percakapan sehari-hari di Jerman.",
        "speakText": "abfahren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-007",
      "title": "Kata Kerja Modal Dasar: können, müssen, möchten, wollen",
      "formula": "[Subjekt] + [Modal Verb di Posisi 2] + ... + [Infinitiv di Akhir Kalimat]",
      "formulaReading": "Ich muss morgen früh aufstehen (/ɪç mʊs ˈmɔʁɡn̩ fʁyː ˈaʊ̯fʃteːən/)",
      "explanation": "Membentuk struktur kurung kalimat (Satzklammer) dengan kata kerja modal di posisi 2 dan kata kerja dasar di ujung kalimat.",
      "examples": [
        {
          "jp": "Können Sie das bitte noch einmal wiederholen?",
          "reading": "/ˈkœnən ziː das ˈbɪtə nɔx ˈaɪ̯nmaːl viːdɐˈhoːlən/",
          "id": "Bisakah Anda mengulangi hal itu sekali lagi?"
        },
        {
          "jp": "Ich muss bis Freitag den Bericht abgeben.",
          "reading": "/ɪç mʊs bɪs ˈfʁaɪ̯taːk deːn bəˈʁɪçt ˈapɡeːbn̩/",
          "id": "Saya harus mengumpulkan laporan itu paling lambat hari Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich kann sprechen ein bisschen Deutsch.'; bentuk baku Jerman adalah 'Ich kann ein bisschen Deutsch sprechen.' — Dengan kata kerja modal 'kann', kata kerja dasar 'sprechen' wajib pindah ke posisi paling akhir kalimat."
  },
  "de-a1-u7-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kata Kerja Modal Dasar: können, müssen, möchten",
    "subtitle": "Kata kerja terpisah (trennbare Verben) paling sering dipakai dari bangun tidur hingga malam. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja Modal Dasar: können, müssen, möchten, wollen sebelum latihan.",
    "items": [
      {
        "symbol": "ankommen",
        "reading": "/ˈankɔmən/",
        "meaning": "Tiba / sampai",
        "mnemonic": "Cocok dipakai untuk konteks wir kommen an dalam percakapan sehari-hari di Jerman.",
        "speakText": "ankommen"
      },
      {
        "symbol": "umsteigen",
        "reading": "/ˈʊmʃtaɪ̯ɡn̩/",
        "meaning": "Transit / pindah kendaraan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks transit kereta dalam percakapan sehari-hari di Jerman.",
        "speakText": "umsteigen"
      },
      {
        "symbol": "anrufen",
        "reading": "/ˈanʁuːfn̩/",
        "meaning": "Menelepon",
        "mnemonic": "Cocok dipakai untuk konteks + Akkusativ dalam percakapan sehari-hari di Jerman.",
        "speakText": "anrufen"
      },
      {
        "symbol": "einladen",
        "reading": "/ˈaɪ̯nlaːdn̩/",
        "meaning": "Mengundang",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks er lädt ... ein dalam percakapan sehari-hari di Jerman.",
        "speakText": "einladen"
      },
      {
        "symbol": "mitbringen",
        "reading": "/ˈmɪtbʁɪŋən/",
        "meaning": "Membawa serta",
        "mnemonic": "Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "mitbringen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-007",
      "title": "Kata Kerja Modal Dasar: können, müssen, möchten, wollen",
      "formula": "[Subjekt] + [Modal Verb di Posisi 2] + ... + [Infinitiv di Akhir Kalimat]",
      "formulaReading": "Ich muss morgen früh aufstehen (/ɪç mʊs ˈmɔʁɡn̩ fʁyː ˈaʊ̯fʃteːən/)",
      "explanation": "Membentuk struktur kurung kalimat (Satzklammer) dengan kata kerja modal di posisi 2 dan kata kerja dasar di ujung kalimat.",
      "examples": [
        {
          "jp": "Können Sie das bitte noch einmal wiederholen?",
          "reading": "/ˈkœnən ziː das ˈbɪtə nɔx ˈaɪ̯nmaːl viːdɐˈhoːlən/",
          "id": "Bisakah Anda mengulangi hal itu sekali lagi?"
        },
        {
          "jp": "Ich muss bis Freitag den Bericht abgeben.",
          "reading": "/ɪç mʊs bɪs ˈfʁaɪ̯taːk deːn bəˈʁɪçt ˈapɡeːbn̩/",
          "id": "Saya harus mengumpulkan laporan itu paling lambat hari Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich kann sprechen ein bisschen Deutsch.'; bentuk baku Jerman adalah 'Ich kann ein bisschen Deutsch sprechen.' — Dengan kata kerja modal 'kann', kata kerja dasar 'sprechen' wajib pindah ke posisi paling akhir kalimat."
  },
  "de-a1-u7-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Verba Terpisah Aktivitas Harian",
    "subtitle": "Kata kerja terpisah (trennbare Verben) paling sering dipakai dari bangun tidur hingga malam. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja Modal Dasar: können, müssen, möchten, wollen sebelum latihan.",
    "items": [
      {
        "symbol": "mitkommen",
        "reading": "/ˈmɪtkɔmən/",
        "meaning": "Ikut bersama",
        "mnemonic": "Cocok dipakai untuk konteks ikut pergi dalam percakapan sehari-hari di Jerman.",
        "speakText": "mitkommen"
      },
      {
        "symbol": "aufräumen",
        "reading": "/ˈaʊ̯fʁɔɪ̯mən/",
        "meaning": "Membereskan / merapikan",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "aufräumen"
      },
      {
        "symbol": "fernsehen",
        "reading": "/ˈfɛʁnzeːən/",
        "meaning": "Menonton TV",
        "mnemonic": "Cocok dipakai untuk konteks er sieht fern dalam percakapan sehari-hari di Jerman.",
        "speakText": "fernsehen"
      },
      {
        "symbol": "ausfüllen",
        "reading": "/ˈaʊ̯sfʏlən/",
        "meaning": "Mengisi (formulir)",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "ausfüllen"
      },
      {
        "symbol": "zurückkommen",
        "reading": "/tsuˈʁʏkkɔmən/",
        "meaning": "Kembali / pulang",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "zurückkommen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-007",
      "title": "Kata Kerja Modal Dasar: können, müssen, möchten, wollen",
      "formula": "[Subjekt] + [Modal Verb di Posisi 2] + ... + [Infinitiv di Akhir Kalimat]",
      "formulaReading": "Ich muss morgen früh aufstehen (/ɪç mʊs ˈmɔʁɡn̩ fʁyː ˈaʊ̯fʃteːən/)",
      "explanation": "Membentuk struktur kurung kalimat (Satzklammer) dengan kata kerja modal di posisi 2 dan kata kerja dasar di ujung kalimat.",
      "examples": [
        {
          "jp": "Können Sie das bitte noch einmal wiederholen?",
          "reading": "/ˈkœnən ziː das ˈbɪtə nɔx ˈaɪ̯nmaːl viːdɐˈhoːlən/",
          "id": "Bisakah Anda mengulangi hal itu sekali lagi?"
        },
        {
          "jp": "Ich muss bis Freitag den Bericht abgeben.",
          "reading": "/ɪç mʊs bɪs ˈfʁaɪ̯taːk deːn bəˈʁɪçt ˈapɡeːbn̩/",
          "id": "Saya harus mengumpulkan laporan itu paling lambat hari Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich kann sprechen ein bisschen Deutsch.'; bentuk baku Jerman adalah 'Ich kann ein bisschen Deutsch sprechen.' — Dengan kata kerja modal 'kann', kata kerja dasar 'sprechen' wajib pindah ke posisi paling akhir kalimat."
  },
  "de-a1-u8-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Ungkapan & Respons Alami",
    "subtitle": "Frasa pendek siap pakai agar percakapan sehari-hari di Jerman mengalir lancar. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja Terpisah (Trennbare Verben: anfangen, einkaufen) sebelum latihan.",
    "items": [
      {
        "symbol": "Kein Problem!",
        "reading": "/kaɪ̯n pʁoˈbleːm/",
        "meaning": "Tidak masalah!",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks respons santai dalam percakapan sehari-hari di Jerman.",
        "speakText": "Kein Problem!"
      },
      {
        "symbol": "Alles klar",
        "reading": "/ˈaləs klaːɐ̯/",
        "meaning": "Baik, paham / beres",
        "mnemonic": "Cocok dipakai untuk konteks konfirmasi dalam percakapan sehari-hari di Jerman.",
        "speakText": "Alles klar"
      },
      {
        "symbol": "Genau!",
        "reading": "/ɡəˈnaʊ̯/",
        "meaning": "Tepat sekali!",
        "mnemonic": "Cocok dipakai untuk konteks menyetujui dalam percakapan sehari-hari di Jerman.",
        "speakText": "Genau!"
      },
      {
        "symbol": "Wie bitte?",
        "reading": "/viː ˈbɪtə/",
        "meaning": "Maaf, bisa diulangi?",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Cocok dipakai untuk konteks kurang jelas dalam percakapan sehari-hari di Jerman.",
        "speakText": "Wie bitte?"
      },
      {
        "symbol": "Langsamer, bitte",
        "reading": "/ˈlaŋzaːmɐ ˈbɪtə/",
        "meaning": "Tolong lebih pelan",
        "mnemonic": "Cocok dipakai untuk konteks minta pelan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Langsamer, bitte"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-008",
      "title": "Kata Kerja Terpisah (Trennbare Verben: anfangen, einkaufen)",
      "formula": "[Subjekt] + [Stamm Verb di Posisi 2] + ... + [Präfix di Akhir Kalimat]",
      "formulaReading": "Der Kurs fängt um neun Uhr an (/fɛŋt ... an/)",
      "explanation": "Memisahkan awalan bertekanan (ab-, an-, auf-, aus-, ein-, mit-, vor-, zurück-) ke ujung akhir kalimat berita.",
      "examples": [
        {
          "jp": "Ich stehe jeden Morgen um sechs Uhr auf.",
          "reading": "/ɪç ˈʃteːə ˈjeːdn̩ ˈmɔʁɡn̩ ʊm zɛks uːɐ̯ aʊ̯f/",
          "id": "Saya bangun setiap pagi pukul enam."
        },
        {
          "jp": "Der Zug kommt pünktlich auf Gleis vier an.",
          "reading": "/deːɐ̯ tsuːk kɔmt ˈpʏŋktlɪç aʊ̯f ɡlaɪ̯s fiːɐ̯ an/",
          "id": "Kereta tiba tepat waktu di peron empat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Film anfängt um zwanzig Uhr.'; bentuk baku Jerman adalah 'Der Film fängt um zwanzig Uhr an.' — Awalan 'an-' pada 'anfangen' wajib dipisahkan ke akhir kalimat saat tidak ada kata kerja modal."
  },
  "de-a1-u8-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kata Kerja Terpisah (Trennbare Verben: anfangen)",
    "subtitle": "Frasa pendek siap pakai agar percakapan sehari-hari di Jerman mengalir lancar. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja Terpisah (Trennbare Verben: anfangen, einkaufen) sebelum latihan.",
    "items": [
      {
        "symbol": "Ich weiß nicht",
        "reading": "/ɪç vaɪ̯s nɪçt/",
        "meaning": "Saya tidak tahu",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Frasa praktis level A1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "Ich weiß nicht"
      },
      {
        "symbol": "Das stimmt",
        "reading": "/das ʃtɪmt/",
        "meaning": "Itu benar",
        "mnemonic": "Cocok dipakai untuk konteks membenarkan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Das stimmt"
      },
      {
        "symbol": "Tut mir leid",
        "reading": "/tuːt miːɐ̯ laɪ̯t/",
        "meaning": "Maafkan saya",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks minta maaf dalam percakapan sehari-hari di Jerman.",
        "speakText": "Tut mir leid"
      },
      {
        "symbol": "Moment bitte",
        "reading": "/moˈmɛnt ˈbɪtə/",
        "meaning": "Sebentar ya",
        "mnemonic": "Cocok dipakai untuk konteks menunggu dalam percakapan sehari-hari di Jerman.",
        "speakText": "Moment bitte"
      },
      {
        "symbol": "Gute Idee!",
        "reading": "/ˈɡuːtə iˈdeː/",
        "meaning": "Ide bagus!",
        "mnemonic": "Cocok dipakai untuk konteks antusias dalam percakapan sehari-hari di Jerman.",
        "speakText": "Gute Idee!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-008",
      "title": "Kata Kerja Terpisah (Trennbare Verben: anfangen, einkaufen)",
      "formula": "[Subjekt] + [Stamm Verb di Posisi 2] + ... + [Präfix di Akhir Kalimat]",
      "formulaReading": "Der Kurs fängt um neun Uhr an (/fɛŋt ... an/)",
      "explanation": "Memisahkan awalan bertekanan (ab-, an-, auf-, aus-, ein-, mit-, vor-, zurück-) ke ujung akhir kalimat berita.",
      "examples": [
        {
          "jp": "Ich stehe jeden Morgen um sechs Uhr auf.",
          "reading": "/ɪç ˈʃteːə ˈjeːdn̩ ˈmɔʁɡn̩ ʊm zɛks uːɐ̯ aʊ̯f/",
          "id": "Saya bangun setiap pagi pukul enam."
        },
        {
          "jp": "Der Zug kommt pünktlich auf Gleis vier an.",
          "reading": "/deːɐ̯ tsuːk kɔmt ˈpʏŋktlɪç aʊ̯f ɡlaɪ̯s fiːɐ̯ an/",
          "id": "Kereta tiba tepat waktu di peron empat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Film anfängt um zwanzig Uhr.'; bentuk baku Jerman adalah 'Der Film fängt um zwanzig Uhr an.' — Awalan 'an-' pada 'anfangen' wajib dipisahkan ke akhir kalimat saat tidak ada kata kerja modal."
  },
  "de-a1-u8-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Ungkapan & Respons Alami",
    "subtitle": "Frasa pendek siap pakai agar percakapan sehari-hari di Jerman mengalir lancar. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja Terpisah (Trennbare Verben: anfangen, einkaufen) sebelum latihan.",
    "items": [
      {
        "symbol": "Bis bald!",
        "reading": "/bɪs balt/",
        "meaning": "Sampai jumpa segera!",
        "mnemonic": "Cocok dipakai untuk konteks pamitan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Bis bald!"
      },
      {
        "symbol": "Schönes Wochenende!",
        "reading": "/ˈʃøːnəs ˈvɔxn̩ʔɛndə/",
        "meaning": "Selamat berakhir pekan!",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Cocok dipakai untuk konteks Jumat sore dalam percakapan sehari-hari di Jerman.",
        "speakText": "Schönes Wochenende!"
      },
      {
        "symbol": "Guten Appetit!",
        "reading": "/ˈɡuːtn̩ apeˈtiːt/",
        "meaning": "Selamat makan!",
        "mnemonic": "Cocok dipakai untuk konteks sebelum makan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Guten Appetit!"
      },
      {
        "symbol": "Gesundheit!",
        "reading": "/ɡəˈzʊnthaɪ̯t/",
        "meaning": "Semoga sehat selalu! (saat bersin)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "Gesundheit!"
      },
      {
        "symbol": "Viel Erfolg!",
        "reading": "/fiːl ɛɐ̯ˈfɔlk/",
        "meaning": "Semoga sukses!",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Cocok dipakai untuk konteks doa ujian/kerja dalam percakapan sehari-hari di Jerman.",
        "speakText": "Viel Erfolg!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-008",
      "title": "Kata Kerja Terpisah (Trennbare Verben: anfangen, einkaufen)",
      "formula": "[Subjekt] + [Stamm Verb di Posisi 2] + ... + [Präfix di Akhir Kalimat]",
      "formulaReading": "Der Kurs fängt um neun Uhr an (/fɛŋt ... an/)",
      "explanation": "Memisahkan awalan bertekanan (ab-, an-, auf-, aus-, ein-, mit-, vor-, zurück-) ke ujung akhir kalimat berita.",
      "examples": [
        {
          "jp": "Ich stehe jeden Morgen um sechs Uhr auf.",
          "reading": "/ɪç ˈʃteːə ˈjeːdn̩ ˈmɔʁɡn̩ ʊm zɛks uːɐ̯ aʊ̯f/",
          "id": "Saya bangun setiap pagi pukul enam."
        },
        {
          "jp": "Der Zug kommt pünktlich auf Gleis vier an.",
          "reading": "/deːɐ̯ tsuːk kɔmt ˈpʏŋktlɪç aʊ̯f ɡlaɪ̯s fiːɐ̯ an/",
          "id": "Kereta tiba tepat waktu di peron empat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Film anfängt um zwanzig Uhr.'; bentuk baku Jerman adalah 'Der Film fängt um zwanzig Uhr an.' — Awalan 'an-' pada 'anfangen' wajib dipisahkan ke akhir kalimat saat tidak ada kata kerja modal."
  },
  "de-a1-u9-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kata Kunci Instruksi Goethe",
    "subtitle": "Istilah petunjuk soal Lesen, Hören, Schreiben, dan Sprechen pada ujian Start Deutsch 1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Perintah (Imperativ) sebelum latihan.",
    "items": [
      {
        "symbol": "richtig",
        "reading": "/ˈʁɪçtɪç/",
        "meaning": "Benar",
        "mnemonic": "Cocok dipakai untuk konteks pilihan benar/salah dalam percakapan sehari-hari di Jerman.",
        "speakText": "richtig"
      },
      {
        "symbol": "falsch",
        "reading": "/falʃ/",
        "meaning": "Salah",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks pilihan benar/salah dalam percakapan sehari-hari di Jerman.",
        "speakText": "falsch"
      },
      {
        "symbol": "das Beispiel",
        "reading": "/das ˈbaɪ̯ʃpiːl/",
        "meaning": "Contoh",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "das Beispiel"
      },
      {
        "symbol": "die Aufgabe",
        "reading": "/diː ˈaʊ̯fɡaːbə/",
        "meaning": "Tugas / soal",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Aufgabe"
      },
      {
        "symbol": "der Text",
        "reading": "/deːɐ̯ tɛkst/",
        "meaning": "Teks bacaan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Text"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-009",
      "title": "Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Perintah (Imperativ)",
      "formula": "Formal: [Verb + Sie!] • Akrab tunggal: [Stamm!] • Akrab jamak: [Verb-t!]",
      "formulaReading": "Nehmen Sie bitte Platz! (/ˈneːmən ziː ˈbɪtə plats/)",
      "explanation": "Membedakan kesopanan formal (Sie) untuk rekan kerja/dosen vs akrab (du/ihr) serta menyusun instruksi sopan.",
      "examples": [
        {
          "jp": "Bitte unterschreiben Sie hier unten.",
          "reading": "/ˈbɪtə ʊntɐˈʃʁaɪ̯bn̩ ziː hiːɐ̯ ˈʊntn̩/",
          "id": "Silakan tanda tangani di bagian bawah sini."
        },
        {
          "jp": "Komm bitte kurz in mein Büro!",
          "reading": "/kɔm ˈbɪtə kʊʁts ɪn maɪ̯n byˈʁoː/",
          "id": "Tolong datang sebentar ke ruanganku!"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Kommen bitte Sie morgen um zehn Uhr!'; bentuk baku Jerman adalah 'Kommen Sie bitte morgen um zehn Uhr!' — Pada bentuk Imperativ formal, 'Sie' selalu langsung menempel tepat setelah kata kerja ('Kommen Sie')."
  },
  "de-a1-u9-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Pe",
    "subtitle": "Istilah petunjuk soal Lesen, Hören, Schreiben, dan Sprechen pada ujian Start Deutsch 1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Perintah (Imperativ) sebelum latihan.",
    "items": [
      {
        "symbol": "die Anzeige",
        "reading": "/diː ˈantsaɪ̯ɡə/",
        "meaning": "Iklan / pengumuman",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Anzeige"
      },
      {
        "symbol": "das Schild",
        "reading": "/das ʃɪlt/",
        "meaning": "Papan tanda / rambu",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "das Schild"
      },
      {
        "symbol": "die Durchsage",
        "reading": "/diː ˈdʊʁçzaːɡə/",
        "meaning": "Pengumuman pengeras suara",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Durchsage"
      },
      {
        "symbol": "das Formular",
        "reading": "/das fɔʁmuˈlaːɐ̯/",
        "meaning": "Formulir",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks isian data dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Formular"
      },
      {
        "symbol": "die Unterschrift",
        "reading": "/diː ˈʊntɐʃʁɪft/",
        "meaning": "Tanda tangan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Unterschrift"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-009",
      "title": "Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Perintah (Imperativ)",
      "formula": "Formal: [Verb + Sie!] • Akrab tunggal: [Stamm!] • Akrab jamak: [Verb-t!]",
      "formulaReading": "Nehmen Sie bitte Platz! (/ˈneːmən ziː ˈbɪtə plats/)",
      "explanation": "Membedakan kesopanan formal (Sie) untuk rekan kerja/dosen vs akrab (du/ihr) serta menyusun instruksi sopan.",
      "examples": [
        {
          "jp": "Bitte unterschreiben Sie hier unten.",
          "reading": "/ˈbɪtə ʊntɐˈʃʁaɪ̯bn̩ ziː hiːɐ̯ ˈʊntn̩/",
          "id": "Silakan tanda tangani di bagian bawah sini."
        },
        {
          "jp": "Komm bitte kurz in mein Büro!",
          "reading": "/kɔm ˈbɪtə kʊʁts ɪn maɪ̯n byˈʁoː/",
          "id": "Tolong datang sebentar ke ruanganku!"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Kommen bitte Sie morgen um zehn Uhr!'; bentuk baku Jerman adalah 'Kommen Sie bitte morgen um zehn Uhr!' — Pada bentuk Imperativ formal, 'Sie' selalu langsung menempel tepat setelah kata kerja ('Kommen Sie')."
  },
  "de-a1-u9-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Kata Kunci Instruksi Goethe",
    "subtitle": "Istilah petunjuk soal Lesen, Hören, Schreiben, dan Sprechen pada ujian Start Deutsch 1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Perintah (Imperativ) sebelum latihan.",
    "items": [
      {
        "symbol": "buchstabieren",
        "reading": "/buːxʃtaˈbiːʁən/",
        "meaning": "Mengeja huruf per huruf",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Cocok dipakai untuk konteks mengeja nama dalam percakapan sehari-hari di Jerman.",
        "speakText": "buchstabieren"
      },
      {
        "symbol": "ankreuzen",
        "reading": "/ˈankʁɔɪ̯tsn̩/",
        "meaning": "Menyilang jawaban",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Cocok dipakai untuk konteks lembar jawaban dalam percakapan sehari-hari di Jerman.",
        "speakText": "ankreuzen"
      },
      {
        "symbol": "hören",
        "reading": "/ˈhøːʁən/",
        "meaning": "Mendengarkan",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Cocok dipakai untuk konteks bagian Hören dalam percakapan sehari-hari di Jerman.",
        "speakText": "hören"
      },
      {
        "symbol": "sprechen",
        "reading": "/ˈʃpʁɛçn̩/",
        "meaning": "Berbicara",
        "mnemonic": "Cocok dipakai untuk konteks bagian Sprechen dalam percakapan sehari-hari di Jerman.",
        "speakText": "sprechen"
      },
      {
        "symbol": "die Information",
        "reading": "/diː ɪnfɔʁmaˈtsi̯oːn/",
        "meaning": "Informasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Information"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-009",
      "title": "Sapaan Formal Sie vs. Akrab du/ihr & Kalimat Perintah (Imperativ)",
      "formula": "Formal: [Verb + Sie!] • Akrab tunggal: [Stamm!] • Akrab jamak: [Verb-t!]",
      "formulaReading": "Nehmen Sie bitte Platz! (/ˈneːmən ziː ˈbɪtə plats/)",
      "explanation": "Membedakan kesopanan formal (Sie) untuk rekan kerja/dosen vs akrab (du/ihr) serta menyusun instruksi sopan.",
      "examples": [
        {
          "jp": "Bitte unterschreiben Sie hier unten.",
          "reading": "/ˈbɪtə ʊntɐˈʃʁaɪ̯bn̩ ziː hiːɐ̯ ˈʊntn̩/",
          "id": "Silakan tanda tangani di bagian bawah sini."
        },
        {
          "jp": "Komm bitte kurz in mein Büro!",
          "reading": "/kɔm ˈbɪtə kʊʁts ɪn maɪ̯n byˈʁoː/",
          "id": "Tolong datang sebentar ke ruanganku!"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Kommen bitte Sie morgen um zehn Uhr!'; bentuk baku Jerman adalah 'Kommen Sie bitte morgen um zehn Uhr!' — Pada bentuk Imperativ formal, 'Sie' selalu langsung menempel tepat setelah kata kerja ('Kommen Sie')."
  },
  "de-a1-u10-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kota, Kereta DB & Arah Jalan",
    "subtitle": "Kosakata navigasi stasiun kereta (Hauptbahnhof), U-Bahn, dan arah jalan di kota Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Waktu Lampau Percakapan: Perfekt (haben / sein + Partizip II) sebelum latihan.",
    "items": [
      {
        "symbol": "der Hauptbahnhof",
        "reading": "/deːɐ̯ ˈhaʊ̯ptbaːnˌhoːf/",
        "meaning": "Stasiun kereta utama",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks singkat: Hbf dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Hauptbahnhof"
      },
      {
        "symbol": "das Gleis",
        "reading": "/das ɡlaɪ̯s/",
        "meaning": "Peron / jalur rel",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "das Gleis"
      },
      {
        "symbol": "die Fahrkarte",
        "reading": "/diː ˈfaːɐ̯kaʁtə/",
        "meaning": "Tiket transportasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Fahrkarte"
      },
      {
        "symbol": "die Haltestelle",
        "reading": "/diː ˈhaltəʃtɛlə/",
        "meaning": "Halte bus / trem",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Haltestelle"
      },
      {
        "symbol": "der Ausgang",
        "reading": "/deːɐ̯ ˈaʊ̯sɡaŋ/",
        "meaning": "Pintu keluar",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Ausgang"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-010",
      "title": "Waktu Lampau Percakapan: Perfekt (haben / sein + Partizip II)",
      "formula": "[Subjekt] + haben / sein (Posisi 2) + ... + [ge-...-t / ge-...-en di Akhir]",
      "formulaReading": "Ich habe gekocht • Ich bin nach Köln gefahren (/ɡəˈfaːʁən/)",
      "explanation": "Menceritakan kejadian masa lalu dalam percakapan sehari-hari menggunakan haben (mayoritas) atau sein (perpindahan/perubahan).",
      "examples": [
        {
          "jp": "Gestern habe ich eine E-Mail an den Professor geschickt.",
          "reading": "/ˈɡɛstɐn ˈhaːbə ɪç ˈaɪ̯nə ˈiːmeːl an deːn pʁoˈfɛsoːɐ̯ ɡəˈʃɪkt/",
          "id": "Kemarin saya telah mengirim email kepada profesor."
        },
        {
          "jp": "Letzte Woche sind wir nach München geflogen.",
          "reading": "/ˈlɛtstə ˈvɔxə zɪnt viːɐ̯ naːx ˈmʏnçn̩ ɡəˈfloːɡn̩/",
          "id": "Minggu lalu kami terbang ke München."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe gestern nach Berlin gefahren.'; bentuk baku Jerman adalah 'Ich bin gestern nach Berlin gefahren.' — 'fahren' menyatakan perpindahan dari A ke B, sehingga kata bantu Perfekt-nya wajib 'sein' ('bin gefahren')."
  },
  "de-a1-u10-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Waktu Lampau Percakapan: Perfekt (haben / sein)",
    "subtitle": "Kosakata navigasi stasiun kereta (Hauptbahnhof), U-Bahn, dan arah jalan di kota Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Waktu Lampau Percakapan: Perfekt (haben / sein + Partizip II) sebelum latihan.",
    "items": [
      {
        "symbol": "der Eingang",
        "reading": "/deːɐ̯ ˈaɪ̯nɡaŋ/",
        "meaning": "Pintu masuk",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Eingang"
      },
      {
        "symbol": "links",
        "reading": "/lɪŋks/",
        "meaning": "Kiri",
        "mnemonic": "Cocok dipakai untuk konteks arah kiri dalam percakapan sehari-hari di Jerman.",
        "speakText": "links"
      },
      {
        "symbol": "rechts",
        "reading": "/ʁɛçts/",
        "meaning": "Kanan",
        "mnemonic": "Cocok dipakai untuk konteks arah kanan dalam percakapan sehari-hari di Jerman.",
        "speakText": "rechts"
      },
      {
        "symbol": "geradeaus",
        "reading": "/ɡəˈʁaːdəʔaʊ̯s/",
        "meaning": "Lurus terus",
        "mnemonic": "Cocok dipakai untuk konteks arah lurus dalam percakapan sehari-hari di Jerman.",
        "speakText": "geradeaus"
      },
      {
        "symbol": "die Straße",
        "reading": "/diː ˈʃtʁaːsə/",
        "meaning": "Jalan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ß' selalu dibaca 's' tajam (bukan 'b').",
        "speakText": "die Straße"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-010",
      "title": "Waktu Lampau Percakapan: Perfekt (haben / sein + Partizip II)",
      "formula": "[Subjekt] + haben / sein (Posisi 2) + ... + [ge-...-t / ge-...-en di Akhir]",
      "formulaReading": "Ich habe gekocht • Ich bin nach Köln gefahren (/ɡəˈfaːʁən/)",
      "explanation": "Menceritakan kejadian masa lalu dalam percakapan sehari-hari menggunakan haben (mayoritas) atau sein (perpindahan/perubahan).",
      "examples": [
        {
          "jp": "Gestern habe ich eine E-Mail an den Professor geschickt.",
          "reading": "/ˈɡɛstɐn ˈhaːbə ɪç ˈaɪ̯nə ˈiːmeːl an deːn pʁoˈfɛsoːɐ̯ ɡəˈʃɪkt/",
          "id": "Kemarin saya telah mengirim email kepada profesor."
        },
        {
          "jp": "Letzte Woche sind wir nach München geflogen.",
          "reading": "/ˈlɛtstə ˈvɔxə zɪnt viːɐ̯ naːx ˈmʏnçn̩ ɡəˈfloːɡn̩/",
          "id": "Minggu lalu kami terbang ke München."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe gestern nach Berlin gefahren.'; bentuk baku Jerman adalah 'Ich bin gestern nach Berlin gefahren.' — 'fahren' menyatakan perpindahan dari A ke B, sehingga kata bantu Perfekt-nya wajib 'sein' ('bin gefahren')."
  },
  "de-a1-u10-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A1: Kota, Kereta DB & Arah Jalan",
    "subtitle": "Kosakata navigasi stasiun kereta (Hauptbahnhof), U-Bahn, dan arah jalan di kota Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Waktu Lampau Percakapan: Perfekt (haben / sein + Partizip II) sebelum latihan.",
    "items": [
      {
        "symbol": "die Ampel",
        "reading": "/diː ˈampl̩/",
        "meaning": "Lampu lalu lintas",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Ampel"
      },
      {
        "symbol": "die Verspätung",
        "reading": "/diː fɛɐ̯ˈʃpɛːtʊŋ/",
        "meaning": "Keterlambatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Verspätung"
      },
      {
        "symbol": "der Flughafen",
        "reading": "/deːɐ̯ ˈfluːkhaːfn̩/",
        "meaning": "Bandara",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Flughafen"
      },
      {
        "symbol": "in der Nähe",
        "reading": "/ɪn deːɐ̯ ˈnɛːə/",
        "meaning": "Di dekat sini",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks lokasi dekat dalam percakapan sehari-hari di Jerman.",
        "speakText": "in der Nähe"
      },
      {
        "symbol": "weit weg",
        "reading": "/vaɪ̯t vɛk/",
        "meaning": "Jauh dari sini",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks lokasi jauh dalam percakapan sehari-hari di Jerman.",
        "speakText": "weit weg"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-010",
      "title": "Waktu Lampau Percakapan: Perfekt (haben / sein + Partizip II)",
      "formula": "[Subjekt] + haben / sein (Posisi 2) + ... + [ge-...-t / ge-...-en di Akhir]",
      "formulaReading": "Ich habe gekocht • Ich bin nach Köln gefahren (/ɡəˈfaːʁən/)",
      "explanation": "Menceritakan kejadian masa lalu dalam percakapan sehari-hari menggunakan haben (mayoritas) atau sein (perpindahan/perubahan).",
      "examples": [
        {
          "jp": "Gestern habe ich eine E-Mail an den Professor geschickt.",
          "reading": "/ˈɡɛstɐn ˈhaːbə ɪç ˈaɪ̯nə ˈiːmeːl an deːn pʁoˈfɛsoːɐ̯ ɡəˈʃɪkt/",
          "id": "Kemarin saya telah mengirim email kepada profesor."
        },
        {
          "jp": "Letzte Woche sind wir nach München geflogen.",
          "reading": "/ˈlɛtstə ˈvɔxə zɪnt viːɐ̯ naːx ˈmʏnçn̩ ɡəˈfloːɡn̩/",
          "id": "Minggu lalu kami terbang ke München."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe gestern nach Berlin gefahren.'; bentuk baku Jerman adalah 'Ich bin gestern nach Berlin gefahren.' — 'fahren' menyatakan perpindahan dari A ke B, sehingga kata bantu Perfekt-nya wajib 'sein' ('bin gefahren')."
  },
  "de-a2-u1-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Sewa Apartemen, WG & Anmeldung",
    "subtitle": "Istilah mencari kamar WG, membaca biaya sewa (Warmmiete/Kaltmiete), dan lapor domisili. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n) sebelum latihan.",
    "items": [
      {
        "symbol": "die Wohnung",
        "reading": "/diː ˈvoːnʊŋ/",
        "meaning": "Apartemen / hunian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Wohnung"
      },
      {
        "symbol": "die WG",
        "reading": "/diː veːˈɡeː/",
        "meaning": "Apartemen berbagi (kos bersama)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die WG"
      },
      {
        "symbol": "die Kaltmiete",
        "reading": "/diː ˈkaltmiːtə/",
        "meaning": "Sewa pokok (tanpa listrik/pemanas)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Kaltmiete"
      },
      {
        "symbol": "die Warmmiete",
        "reading": "/diː ˈvaʁmmiːtə/",
        "meaning": "Sewa termasuk pemanas & utilitas",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Warmmiete"
      },
      {
        "symbol": "die Nebenkosten",
        "reading": "/diː ˈneːbn̩kɔstn̩/",
        "meaning": "Biaya utilitas bulanan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Nebenkosten"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-001",
      "title": "Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n)",
      "formula": "Mask/Netral: dem / einem • Feminin: der / einer • Plural: den (+ -n di nomina)",
      "formulaReading": "Ich helfe dem Kollegen (/deːm kɔˈleːɡn̩/) • mit den Freunden",
      "explanation": "Menandai penerima manfaat (kepada siapa) dan objek setelah verba Dativ (helfen, danken, gefallen, gehören).",
      "examples": [
        {
          "jp": "Ich danke Ihnen für Ihre schnelle Hilfe.",
          "reading": "/ɪç ˈdaŋkə ˈiːnən fyːɐ̯ ˈiːʁə ˈʃnɛlə ˈhɪlfə/",
          "id": "Saya berterima kasih kepada Anda atas bantuan cepatnya."
        },
        {
          "jp": "Das neue Büro gefällt der Kollegin sehr gut.",
          "reading": "/das ˈnɔɪ̯ə byˈʁoː ɡəˈfɛlt deːɐ̯ kɔˈleːɡɪn zeːɐ̯ ɡuːt/",
          "id": "Kantor baru itu sangat disukai oleh rekan kerja perempuan tersebut."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Kannst du mich bitte helfen?'; bentuk baku Jerman adalah 'Kannst du mir bitte helfen?' — 'helfen' selalu meminta kasus Dativ ('mir'), bukan Akkusativ ('mich')."
  },
  "de-a2-u1-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kasus Dativ: Objek Tidak Langsung & Artikel (de)",
    "subtitle": "Istilah mencari kamar WG, membaca biaya sewa (Warmmiete/Kaltmiete), dan lapor domisili. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n) sebelum latihan.",
    "items": [
      {
        "symbol": "die Kaution",
        "reading": "/diː kaʊ̯ˈtsi̯oːn/",
        "meaning": "Uang deposit jaminan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Kaution"
      },
      {
        "symbol": "der Mietvertrag",
        "reading": "/deːɐ̯ ˈmiːtfɛɐ̯tʁaːk/",
        "meaning": "Kontrak sewa hunian",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "der Mietvertrag"
      },
      {
        "symbol": "der Vermieter",
        "reading": "/deːɐ̯ fɛɐ̯ˈmiːtɐ/",
        "meaning": "Pemilik properti / penyewa",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "der Vermieter"
      },
      {
        "symbol": "die Anmeldung",
        "reading": "/diː ˈanmɛldʊŋ/",
        "meaning": "Pendaftaran alamat domisili",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Anmeldung"
      },
      {
        "symbol": "das Bürgeramt",
        "reading": "/das ˈbʏʁɡɐʔamt/",
        "meaning": "Kantor layanan kependudukan kota",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "das Bürgeramt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-001",
      "title": "Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n)",
      "formula": "Mask/Netral: dem / einem • Feminin: der / einer • Plural: den (+ -n di nomina)",
      "formulaReading": "Ich helfe dem Kollegen (/deːm kɔˈleːɡn̩/) • mit den Freunden",
      "explanation": "Menandai penerima manfaat (kepada siapa) dan objek setelah verba Dativ (helfen, danken, gefallen, gehören).",
      "examples": [
        {
          "jp": "Ich danke Ihnen für Ihre schnelle Hilfe.",
          "reading": "/ɪç ˈdaŋkə ˈiːnən fyːɐ̯ ˈiːʁə ˈʃnɛlə ˈhɪlfə/",
          "id": "Saya berterima kasih kepada Anda atas bantuan cepatnya."
        },
        {
          "jp": "Das neue Büro gefällt der Kollegin sehr gut.",
          "reading": "/das ˈnɔɪ̯ə byˈʁoː ɡəˈfɛlt deːɐ̯ kɔˈleːɡɪn zeːɐ̯ ɡuːt/",
          "id": "Kantor baru itu sangat disukai oleh rekan kerja perempuan tersebut."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Kannst du mich bitte helfen?'; bentuk baku Jerman adalah 'Kannst du mir bitte helfen?' — 'helfen' selalu meminta kasus Dativ ('mir'), bukan Akkusativ ('mich')."
  },
  "de-a2-u1-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Sewa Apartemen, WG & Anmeldung",
    "subtitle": "Istilah mencari kamar WG, membaca biaya sewa (Warmmiete/Kaltmiete), dan lapor domisili. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n) sebelum latihan.",
    "items": [
      {
        "symbol": "möbliert",
        "reading": "/møˈbliːɐ̯t/",
        "meaning": "Sudah berperabot lengkap",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Cocok dipakai untuk konteks berfurnitur dalam percakapan sehari-hari di Jerman.",
        "speakText": "möbliert"
      },
      {
        "symbol": "der Nachbar",
        "reading": "/deːɐ̯ ˈnaxbaːɐ̯/",
        "meaning": "Tetangga",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Nachbar"
      },
      {
        "symbol": "der Schlüssel",
        "reading": "/deːɐ̯ ˈʃlʏsl̩/",
        "meaning": "Kunci",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "der Schlüssel"
      },
      {
        "symbol": "einziehen",
        "reading": "/ˈaɪ̯ntsiːən/",
        "meaning": "Pindah masuk ke hunian",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "einziehen"
      },
      {
        "symbol": "umziehen",
        "reading": "/ˈʊmtsiːən/",
        "meaning": "Pindah tempat tinggal",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Cocok dipakai untuk konteks pindah rumah dalam percakapan sehari-hari di Jerman.",
        "speakText": "umziehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-001",
      "title": "Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n)",
      "formula": "Mask/Netral: dem / einem • Feminin: der / einer • Plural: den (+ -n di nomina)",
      "formulaReading": "Ich helfe dem Kollegen (/deːm kɔˈleːɡn̩/) • mit den Freunden",
      "explanation": "Menandai penerima manfaat (kepada siapa) dan objek setelah verba Dativ (helfen, danken, gefallen, gehören).",
      "examples": [
        {
          "jp": "Ich danke Ihnen für Ihre schnelle Hilfe.",
          "reading": "/ɪç ˈdaŋkə ˈiːnən fyːɐ̯ ˈiːʁə ˈʃnɛlə ˈhɪlfə/",
          "id": "Saya berterima kasih kepada Anda atas bantuan cepatnya."
        },
        {
          "jp": "Das neue Büro gefällt der Kollegin sehr gut.",
          "reading": "/das ˈnɔɪ̯ə byˈʁoː ɡəˈfɛlt deːɐ̯ kɔˈleːɡɪn zeːɐ̯ ɡuːt/",
          "id": "Kantor baru itu sangat disukai oleh rekan kerja perempuan tersebut."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Kannst du mich bitte helfen?'; bentuk baku Jerman adalah 'Kannst du mir bitte helfen?' — 'helfen' selalu meminta kasus Dativ ('mir'), bukan Akkusativ ('mich')."
  },
  "de-a2-u2-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kesehatan, Dokter & Apotheke",
    "subtitle": "Kosakata membuat janji dokter (Hausarzt), menjelaskan gejala, dan membeli obat di apotek. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ) sebelum latihan.",
    "items": [
      {
        "symbol": "der Hausarzt",
        "reading": "/deːɐ̯ ˈhaʊ̯sʔaːɐ̯tst/",
        "meaning": "Dokter umum keluarga",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Hausarzt"
      },
      {
        "symbol": "die Apotheke",
        "reading": "/diː apoˈteːkə/",
        "meaning": "Apotek",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Apotheke"
      },
      {
        "symbol": "das Rezept",
        "reading": "/das ʁeˈtsɛpt/",
        "meaning": "Resep dokter",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks resep obat dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Rezept"
      },
      {
        "symbol": "die Krankenkasse",
        "reading": "/diː ˈkʁaŋkn̩ˌkasə/",
        "meaning": "Asuransi kesehatan wajib",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Krankenkasse"
      },
      {
        "symbol": "die Krankschreibung",
        "reading": "/diː ˈkʁaŋkʃʁaɪ̯bʊŋ/",
        "meaning": "Surat keterangan sakit dokter",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Krankschreibung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-002",
      "title": "Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ)",
      "formula": "an, auf, hinter, in, neben, über, unter, vor, zwischen → Wo? (Dativ) | Wohin? (Akkusativ)",
      "formulaReading": "Das Buch liegt auf dem Tisch (Wo?) • Ich lege es auf den Tisch (Wohin?)",
      "explanation": "Menentukan kasus Dativ atau Akkusativ pada 9 preposisi ruang berdasarkan pertanyaan 'di mana' (diam) atau 'ke mana' (bergerak).",
      "examples": [
        {
          "jp": "Mein Laptop liegt auf dem Schreibtisch.",
          "reading": "/maɪ̯n ˈlɛptɔp liːkt aʊ̯f deːm ˈʃʁaɪ̯ptɪʃ/",
          "id": "Laptop saya terletak di atas meja kerja."
        },
        {
          "jp": "Ich stelle den Kaffee auf den Schreibtisch.",
          "reading": "/ɪç ˈʃtɛlə deːn ˈkafe aʊ̯f deːn ˈʃʁaɪ̯ptɪʃ/",
          "id": "Saya meletakkan kopi itu ke atas meja kerja."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich gehe heute in dem Park.'; bentuk baku Jerman adalah 'Ich gehe heute in den Park.' — 'gehen' menunjukkan arah perpindahan (Wohin?), sehingga 'in' meminta Akkusativ maskulin ('in den Park')."
  },
  "de-a2-u2-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Wechselpräpositionen: Lokasi Statis (Dativ) vs.",
    "subtitle": "Kosakata membuat janji dokter (Hausarzt), menjelaskan gejala, dan membeli obat di apotek. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ) sebelum latihan.",
    "items": [
      {
        "symbol": "die Kopfschmerzen",
        "reading": "/diː ˈkɔpfʃmɛʁtsn̩/",
        "meaning": "Sakit kepala",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Kopfschmerzen"
      },
      {
        "symbol": "das Fieber",
        "reading": "/das ˈfiːbɐ/",
        "meaning": "Demam",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "das Fieber"
      },
      {
        "symbol": "der Husten",
        "reading": "/deːɐ̯ ˈhuːstn̩/",
        "meaning": "Batuk",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks gejala dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Husten"
      },
      {
        "symbol": "der Schnupfen",
        "reading": "/deːɐ̯ ˈʃnʊpfn̩/",
        "meaning": "Pilek",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Schnupfen"
      },
      {
        "symbol": "die Erkältung",
        "reading": "/diː ɛɐ̯ˈkɛltʊŋ/",
        "meaning": "Flu / demam ringan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Erkältung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-002",
      "title": "Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ)",
      "formula": "an, auf, hinter, in, neben, über, unter, vor, zwischen → Wo? (Dativ) | Wohin? (Akkusativ)",
      "formulaReading": "Das Buch liegt auf dem Tisch (Wo?) • Ich lege es auf den Tisch (Wohin?)",
      "explanation": "Menentukan kasus Dativ atau Akkusativ pada 9 preposisi ruang berdasarkan pertanyaan 'di mana' (diam) atau 'ke mana' (bergerak).",
      "examples": [
        {
          "jp": "Mein Laptop liegt auf dem Schreibtisch.",
          "reading": "/maɪ̯n ˈlɛptɔp liːkt aʊ̯f deːm ˈʃʁaɪ̯ptɪʃ/",
          "id": "Laptop saya terletak di atas meja kerja."
        },
        {
          "jp": "Ich stelle den Kaffee auf den Schreibtisch.",
          "reading": "/ɪç ˈʃtɛlə deːn ˈkafe aʊ̯f deːn ˈʃʁaɪ̯ptɪʃ/",
          "id": "Saya meletakkan kopi itu ke atas meja kerja."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich gehe heute in dem Park.'; bentuk baku Jerman adalah 'Ich gehe heute in den Park.' — 'gehen' menunjukkan arah perpindahan (Wohin?), sehingga 'in' meminta Akkusativ maskulin ('in den Park')."
  },
  "de-a2-u2-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Kesehatan, Dokter & Apotheke",
    "subtitle": "Kosakata membuat janji dokter (Hausarzt), menjelaskan gejala, dan membeli obat di apotek. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ) sebelum latihan.",
    "items": [
      {
        "symbol": "die Tablette",
        "reading": "/diː taˈblɛtə/",
        "meaning": "Tablet obat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Tablette"
      },
      {
        "symbol": "die Versichertenkarte",
        "reading": "/diː fɛɐ̯ˈzɪçɐtn̩ˌkaʁtə/",
        "meaning": "Kartu asuransi kesehatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Versichertenkarte"
      },
      {
        "symbol": "untersuchen",
        "reading": "/ʊntɐˈzuːxn̩/",
        "meaning": "Memeriksa (pasien)",
        "mnemonic": "Cocok dipakai untuk konteks pemeriksaan medis dalam percakapan sehari-hari di Jerman.",
        "speakText": "untersuchen"
      },
      {
        "symbol": "sich ausruhen",
        "reading": "/zɪç ˈaʊ̯sʁuːən/",
        "meaning": "Beristirahat memulihkan diri",
        "mnemonic": "Frasa praktis level A2 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "sich ausruhen"
      },
      {
        "symbol": "Gute Besserung!",
        "reading": "/ˈɡuːtə ˈbɛsəʁʊŋ/",
        "meaning": "Semoga lekas sembuh!",
        "mnemonic": "Cocok dipakai untuk konteks ucapan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Gute Besserung!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-002",
      "title": "Wechselpräpositionen: Lokasi Statis (Dativ) vs. Arah Gerak (Akkusativ)",
      "formula": "an, auf, hinter, in, neben, über, unter, vor, zwischen → Wo? (Dativ) | Wohin? (Akkusativ)",
      "formulaReading": "Das Buch liegt auf dem Tisch (Wo?) • Ich lege es auf den Tisch (Wohin?)",
      "explanation": "Menentukan kasus Dativ atau Akkusativ pada 9 preposisi ruang berdasarkan pertanyaan 'di mana' (diam) atau 'ke mana' (bergerak).",
      "examples": [
        {
          "jp": "Mein Laptop liegt auf dem Schreibtisch.",
          "reading": "/maɪ̯n ˈlɛptɔp liːkt aʊ̯f deːm ˈʃʁaɪ̯ptɪʃ/",
          "id": "Laptop saya terletak di atas meja kerja."
        },
        {
          "jp": "Ich stelle den Kaffee auf den Schreibtisch.",
          "reading": "/ɪç ˈʃtɛlə deːn ˈkafe aʊ̯f deːn ˈʃʁaɪ̯ptɪʃ/",
          "id": "Saya meletakkan kopi itu ke atas meja kerja."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich gehe heute in dem Park.'; bentuk baku Jerman adalah 'Ich gehe heute in den Park.' — 'gehen' menunjukkan arah perpindahan (Wohin?), sehingga 'in' meminta Akkusativ maskulin ('in den Park')."
  },
  "de-a2-u3-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Perjalanan, Kereta ICE & Cuaca",
    "subtitle": "Kosakata memesan tiket kereta jarak jauh, hotel, dan membahas empat musim di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!) sebelum latihan.",
    "items": [
      {
        "symbol": "der Fernverkehr",
        "reading": "/deːɐ̯ ˈfɛʁnfɛɐ̯ˌkeːɐ̯/",
        "meaning": "Transportasi jarak jauh",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks ICE/IC dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Fernverkehr"
      },
      {
        "symbol": "die Sitzplatzreservierung",
        "reading": "/diː ˈzɪtsplatsʁezɛʁˌviːʁʊŋ/",
        "meaning": "Reservasi tempat duduk",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Sitzplatzreservierung"
      },
      {
        "symbol": "der Anschlusszug",
        "reading": "/deːɐ̯ ˈanʃlʊstsuːk/",
        "meaning": "Kereta lanjutan / koneksi",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Anschlusszug"
      },
      {
        "symbol": "das Gepäck",
        "reading": "/das ɡəˈpɛk/",
        "meaning": "Bagasi / koper",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "das Gepäck"
      },
      {
        "symbol": "die Unterkunft",
        "reading": "/diː ˈʊntɐkʊnft/",
        "meaning": "Penginapan / akomodasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Unterkunft"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-003",
      "title": "Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!)",
      "formula": "[Hauptsatz], + weil / dass / wenn + [Subjekt] + ... + [Verb Terkonjugasi di Akhir]",
      "formulaReading": "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.",
      "explanation": "Memindahkan kata kerja terkonjugasi ke posisi paling akhir pada anak kalimat yang diawali konjungsi subordinatif.",
      "examples": [
        {
          "jp": "Ich lerne Deutsch, weil ich an der TU München studieren möchte.",
          "reading": "/ɪç ˈlɛʁnə dɔɪ̯tʃ vaɪ̯l ɪç an deːɐ̯ teːˈuː ˈmʏnçn̩ ʃtuˈdiːʁən ˈmœçtə/",
          "id": "Saya belajar bahasa Jerman karena saya ingin kuliah di TU München."
        },
        {
          "jp": "Es ist wichtig, dass wir den Termin pünktlich bestätigen.",
          "reading": "/ɛs ɪst ˈvɪçtɪç das viːɐ̯ deːn tɛʁˈmiːn ˈpʏŋktlɪç bəˈʃtɛːtɪɡn̩/",
          "id": "Penting bagi kita untuk mengonfirmasi jadwal tersebut tepat waktu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich komme später, weil ich habe noch ein Meeting.'; bentuk baku Jerman adalah 'Ich komme später, weil ich noch ein Meeting habe.' — Setelah konjungsi subordinatif 'weil', kata kerja terkonjugasi 'habe' wajib pindah ke paling akhir anak kalimat."
  },
  "de-a2-u3-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Anak Kalimat (Nebensatz): weil, dass, wenn (Kat)",
    "subtitle": "Kosakata memesan tiket kereta jarak jauh, hotel, dan membahas empat musim di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!) sebelum latihan.",
    "items": [
      {
        "symbol": "die Jugendherberge",
        "reading": "/diː ˈjuːɡn̩thɛʁˌbɛʁɡə/",
        "meaning": "Hostel / penginapan pemuda",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Jugendherberge"
      },
      {
        "symbol": "der Ausweis",
        "reading": "/deːɐ̯ ˈaʊ̯svaɪ̯s/",
        "meaning": "Kartu identitas / paspor",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Ausweis"
      },
      {
        "symbol": "der Frühling",
        "reading": "/deːɐ̯ ˈfʁyːlɪŋ/",
        "meaning": "Musim semi",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "der Frühling"
      },
      {
        "symbol": "der Herbst",
        "reading": "/deːɐ̯ hɛʁpst/",
        "meaning": "Musim gugur",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Herbst"
      },
      {
        "symbol": "der Winter",
        "reading": "/deːɐ̯ ˈvɪntɐ/",
        "meaning": "Musim dingin",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Huruf 'w' diucapkan seperti 'v' halus.",
        "speakText": "der Winter"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-003",
      "title": "Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!)",
      "formula": "[Hauptsatz], + weil / dass / wenn + [Subjekt] + ... + [Verb Terkonjugasi di Akhir]",
      "formulaReading": "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.",
      "explanation": "Memindahkan kata kerja terkonjugasi ke posisi paling akhir pada anak kalimat yang diawali konjungsi subordinatif.",
      "examples": [
        {
          "jp": "Ich lerne Deutsch, weil ich an der TU München studieren möchte.",
          "reading": "/ɪç ˈlɛʁnə dɔɪ̯tʃ vaɪ̯l ɪç an deːɐ̯ teːˈuː ˈmʏnçn̩ ʃtuˈdiːʁən ˈmœçtə/",
          "id": "Saya belajar bahasa Jerman karena saya ingin kuliah di TU München."
        },
        {
          "jp": "Es ist wichtig, dass wir den Termin pünktlich bestätigen.",
          "reading": "/ɛs ɪst ˈvɪçtɪç das viːɐ̯ deːn tɛʁˈmiːn ˈpʏŋktlɪç bəˈʃtɛːtɪɡn̩/",
          "id": "Penting bagi kita untuk mengonfirmasi jadwal tersebut tepat waktu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich komme später, weil ich habe noch ein Meeting.'; bentuk baku Jerman adalah 'Ich komme später, weil ich noch ein Meeting habe.' — Setelah konjungsi subordinatif 'weil', kata kerja terkonjugasi 'habe' wajib pindah ke paling akhir anak kalimat."
  },
  "de-a2-u3-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Perjalanan, Kereta ICE & Cuaca",
    "subtitle": "Kosakata memesan tiket kereta jarak jauh, hotel, dan membahas empat musim di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!) sebelum latihan.",
    "items": [
      {
        "symbol": "der Regen",
        "reading": "/deːɐ̯ ˈʁeːɡn̩/",
        "meaning": "Hujan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks cuaca dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Regen"
      },
      {
        "symbol": "der Schnee",
        "reading": "/deːɐ̯ ʃneː/",
        "meaning": "Salju",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Schnee"
      },
      {
        "symbol": "bewölkt",
        "reading": "/bəˈvœlkt/",
        "meaning": "Berawan",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "bewölkt"
      },
      {
        "symbol": "buchen",
        "reading": "/ˈbuːxn̩/",
        "meaning": "Memesan (booking)",
        "mnemonic": "Cocok dipakai untuk konteks memesan tiket/hotel dalam percakapan sehari-hari di Jerman.",
        "speakText": "buchen"
      },
      {
        "symbol": "stornieren",
        "reading": "/ʃtɔʁˈniːʁən/",
        "meaning": "Membatalkan pesanan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "stornieren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-003",
      "title": "Anak Kalimat (Nebensatz): weil, dass, wenn (Kata Kerja di Akhir!)",
      "formula": "[Hauptsatz], + weil / dass / wenn + [Subjekt] + ... + [Verb Terkonjugasi di Akhir]",
      "formulaReading": "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.",
      "explanation": "Memindahkan kata kerja terkonjugasi ke posisi paling akhir pada anak kalimat yang diawali konjungsi subordinatif.",
      "examples": [
        {
          "jp": "Ich lerne Deutsch, weil ich an der TU München studieren möchte.",
          "reading": "/ɪç ˈlɛʁnə dɔɪ̯tʃ vaɪ̯l ɪç an deːɐ̯ teːˈuː ˈmʏnçn̩ ʃtuˈdiːʁən ˈmœçtə/",
          "id": "Saya belajar bahasa Jerman karena saya ingin kuliah di TU München."
        },
        {
          "jp": "Es ist wichtig, dass wir den Termin pünktlich bestätigen.",
          "reading": "/ɛs ɪst ˈvɪçtɪç das viːɐ̯ deːn tɛʁˈmiːn ˈpʏŋktlɪç bəˈʃtɛːtɪɡn̩/",
          "id": "Penting bagi kita untuk mengonfirmasi jadwal tersebut tepat waktu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich komme später, weil ich habe noch ein Meeting.'; bentuk baku Jerman adalah 'Ich komme später, weil ich noch ein Meeting habe.' — Setelah konjungsi subordinatif 'weil', kata kerja terkonjugasi 'habe' wajib pindah ke paling akhir anak kalimat."
  },
  "de-a2-u4-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Email Kerja, Telepon & Jadwal",
    "subtitle": "Kosakata menulis email formal, mengatur ulang janji, dan mengirim lampiran di kantor Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste) sebelum latihan.",
    "items": [
      {
        "symbol": "der Betreff",
        "reading": "/deːɐ̯ bəˈtʁɛf/",
        "meaning": "Subjek / perihal email",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks subjek email dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Betreff"
      },
      {
        "symbol": "der Anhang",
        "reading": "/deːɐ̯ ˈanhaŋ/",
        "meaning": "Lampiran file",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Anhang"
      },
      {
        "symbol": "die Besprechung",
        "reading": "/diː bəˈʃpʁɛçʊŋ/",
        "meaning": "Rapat / diskusi kerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Besprechung"
      },
      {
        "symbol": "die Rückmeldung",
        "reading": "/diː ˈʁʏkmɛldʊŋ/",
        "meaning": "Tanggapan / konfirmasi balik",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Rückmeldung"
      },
      {
        "symbol": "die Frist",
        "reading": "/diː fʁɪst/",
        "meaning": "Tenggat waktu (deadline)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Frist"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-004",
      "title": "Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste)",
      "formula": "sein → war • haben → hatte • können → konnte • müssen → musste • wollen → wollte",
      "formulaReading": "Gestern war ich krank (/vaːɐ̯/) • Ich konnte nicht kommen (/ˈkɔntə/)",
      "explanation": "Menggunakan bentuk lampau satu kata (Präteritum) khusus untuk sein, haben, dan modal verb yang lebih alami daripada Perfekt.",
      "examples": [
        {
          "jp": "Gestern hatte ich leider keine Zeit für das Telefonat.",
          "reading": "/ˈɡɛstɐn ˈhatə ɪç ˈlaɪ̯dɐ ˈkaɪ̯nə tsaɪ̯t fyːɐ̯ das telefoˈnaːt/",
          "id": "Kemarin sayangnya saya tidak sempat untuk panggilan telepon itu."
        },
        {
          "jp": "Als Kind wollte ich immer Architekt werden.",
          "reading": "/als kɪnt ˈvɔltə ɪç ˈɪmɐ aʁçiˈtɛkt ˈveːɐ̯dn̩/",
          "id": "Saat kecil saya selalu ingin menjadi arsitek."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Gestern ich musste lange arbeiten.'; bentuk baku Jerman adalah 'Gestern musste ich lange arbeiten.' — Selain memakai bentuk 'musste' (tanpa umlaut), aturan V2 tetap menempatkan 'musste' di posisi kedua setelah 'Gestern'."
  },
  "de-a2-u4-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Präteritum untuk sein, haben & Modalverben (war)",
    "subtitle": "Kosakata menulis email formal, mengatur ulang janji, dan mengirim lampiran di kantor Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste) sebelum latihan.",
    "items": [
      {
        "symbol": "die Vertretung",
        "reading": "/diː fɛɐ̯ˈtʁeːtʊŋ/",
        "meaning": "Pengganti sementara",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Vertretung"
      },
      {
        "symbol": "der Urlaub",
        "reading": "/deːɐ̯ ˈuːɐ̯laʊ̯p/",
        "meaning": "Cuti / liburan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks cuti tahunan dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Urlaub"
      },
      {
        "symbol": "die Abteilung",
        "reading": "/diː apˈtaɪ̯lʊŋ/",
        "meaning": "Departemen / divisi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Abteilung"
      },
      {
        "symbol": "verschieben",
        "reading": "/fɛɐ̯ˈʃiːbn̩/",
        "meaning": "Menjadwal ulang / menunda",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks menggeser jadwal dalam percakapan sehari-hari di Jerman.",
        "speakText": "verschieben"
      },
      {
        "symbol": "absagen",
        "reading": "/ˈapzaːɡn̩/",
        "meaning": "Membatalkan kehadiran",
        "mnemonic": "Cocok dipakai untuk konteks membatalkan janji dalam percakapan sehari-hari di Jerman.",
        "speakText": "absagen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-004",
      "title": "Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste)",
      "formula": "sein → war • haben → hatte • können → konnte • müssen → musste • wollen → wollte",
      "formulaReading": "Gestern war ich krank (/vaːɐ̯/) • Ich konnte nicht kommen (/ˈkɔntə/)",
      "explanation": "Menggunakan bentuk lampau satu kata (Präteritum) khusus untuk sein, haben, dan modal verb yang lebih alami daripada Perfekt.",
      "examples": [
        {
          "jp": "Gestern hatte ich leider keine Zeit für das Telefonat.",
          "reading": "/ˈɡɛstɐn ˈhatə ɪç ˈlaɪ̯dɐ ˈkaɪ̯nə tsaɪ̯t fyːɐ̯ das telefoˈnaːt/",
          "id": "Kemarin sayangnya saya tidak sempat untuk panggilan telepon itu."
        },
        {
          "jp": "Als Kind wollte ich immer Architekt werden.",
          "reading": "/als kɪnt ˈvɔltə ɪç ˈɪmɐ aʁçiˈtɛkt ˈveːɐ̯dn̩/",
          "id": "Saat kecil saya selalu ingin menjadi arsitek."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Gestern ich musste lange arbeiten.'; bentuk baku Jerman adalah 'Gestern musste ich lange arbeiten.' — Selain memakai bentuk 'musste' (tanpa umlaut), aturan V2 tetap menempatkan 'musste' di posisi kedua setelah 'Gestern'."
  },
  "de-a2-u4-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Email Kerja, Telepon & Jadwal",
    "subtitle": "Kosakata menulis email formal, mengatur ulang janji, dan mengirim lampiran di kantor Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste) sebelum latihan.",
    "items": [
      {
        "symbol": "bestätigen",
        "reading": "/bəˈʃtɛːtɪɡn̩/",
        "meaning": "Mengonfirmasi",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks konfirmasi dalam percakapan sehari-hari di Jerman.",
        "speakText": "bestätigen"
      },
      {
        "symbol": "weiterleiten",
        "reading": "/ˈvaɪ̯tɐlaɪ̯tn̩/",
        "meaning": "Meneruskan (email/pesan)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks forward email dalam percakapan sehari-hari di Jerman.",
        "speakText": "weiterleiten"
      },
      {
        "symbol": "dringend",
        "reading": "/ˈdʁɪŋənt/",
        "meaning": "Mendesak",
        "mnemonic": "Cocok dipakai untuk konteks prioritas tinggi dalam percakapan sehari-hari di Jerman.",
        "speakText": "dringend"
      },
      {
        "symbol": "erreichbar",
        "reading": "/ɛɐ̯ˈʁaɪ̯çbaːɐ̯/",
        "meaning": "Dapat dihubungi",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks bisa dihubungi dalam percakapan sehari-hari di Jerman.",
        "speakText": "erreichbar"
      },
      {
        "symbol": "Mit freundlichen Grüßen",
        "reading": "/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩/",
        "meaning": "Hormat saya (penutup email formal)",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Cocok dipakai untuk konteks salam penutup dalam percakapan sehari-hari di Jerman.",
        "speakText": "Mit freundlichen Grüßen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-004",
      "title": "Präteritum untuk sein, haben & Modalverben (war, hatte, konnte, musste)",
      "formula": "sein → war • haben → hatte • können → konnte • müssen → musste • wollen → wollte",
      "formulaReading": "Gestern war ich krank (/vaːɐ̯/) • Ich konnte nicht kommen (/ˈkɔntə/)",
      "explanation": "Menggunakan bentuk lampau satu kata (Präteritum) khusus untuk sein, haben, dan modal verb yang lebih alami daripada Perfekt.",
      "examples": [
        {
          "jp": "Gestern hatte ich leider keine Zeit für das Telefonat.",
          "reading": "/ˈɡɛstɐn ˈhatə ɪç ˈlaɪ̯dɐ ˈkaɪ̯nə tsaɪ̯t fyːɐ̯ das telefoˈnaːt/",
          "id": "Kemarin sayangnya saya tidak sempat untuk panggilan telepon itu."
        },
        {
          "jp": "Als Kind wollte ich immer Architekt werden.",
          "reading": "/als kɪnt ˈvɔltə ɪç ˈɪmɐ aʁçiˈtɛkt ˈveːɐ̯dn̩/",
          "id": "Saat kecil saya selalu ingin menjadi arsitek."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Gestern ich musste lange arbeiten.'; bentuk baku Jerman adalah 'Gestern musste ich lange arbeiten.' — Selain memakai bentuk 'musste' (tanpa umlaut), aturan V2 tetap menempatkan 'musste' di posisi kedua setelah 'Gestern'."
  },
  "de-a2-u5-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Lamaran Kerja & Lebenslauf Awal",
    "subtitle": "Kosakata dasar melamar Ausbildung, Werkstudent, atau pekerjaan awal di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Verba Refleksif (sich freuen, sich bewerben, sich interessieren) sebelum latihan.",
    "items": [
      {
        "symbol": "die Bewerbung",
        "reading": "/diː bəˈvɛʁbʊŋ/",
        "meaning": "Lamaran kerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Bewerbung"
      },
      {
        "symbol": "der Lebenslauf",
        "reading": "/deːɐ̯ ˈleːbn̩slaʊ̯f/",
        "meaning": "Daftar riwayat hidup (CV)",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks CV Jerman dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Lebenslauf"
      },
      {
        "symbol": "das Anschreiben",
        "reading": "/das ˈanʃʁaɪ̯bn̩/",
        "meaning": "Surat pengantar lamaran",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "das Anschreiben"
      },
      {
        "symbol": "das Zeugnis",
        "reading": "/das ˈtsɔɪ̯knɪs/",
        "meaning": "Ijazah / surat referensi kerja",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "das Zeugnis"
      },
      {
        "symbol": "die Stellenanzeige",
        "reading": "/diː ˈʃtɛlənʔanˌtsaɪ̯ɡə/",
        "meaning": "Iklan lowongan kerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Stellenanzeige"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-005",
      "title": "Verba Refleksif (sich freuen, sich bewerben, sich interessieren)",
      "formula": "[Subjekt] + [Verb] + mich / dich / sich / uns / euch / sich (+ Preposisi)",
      "formulaReading": "Ich interessiere mich für Technik • Wir treffen uns um drei.",
      "explanation": "Menggunakan kata ganti refleksif ketika tindakan kembali kepada pelaku sendiri, terutama dalam topik karier dan perasaan.",
      "examples": [
        {
          "jp": "Ich bewerbe mich um ein Praktikum in Frankfurt.",
          "reading": "/ɪç bəˈvɛʁbə mɪç ʊm aɪ̯n ˈpʁaktikʊm ɪn ˈfʁaŋkfʊʁt/",
          "id": "Saya melamar program magang di Frankfurt."
        },
        {
          "jp": "Wir freuen uns sehr auf die Zusammenarbeit.",
          "reading": "/viːɐ̯ ˈfʁɔɪ̯ən ʊns zeːɐ̯ aʊ̯f diː tsuˈzamənˌaʁbaɪ̯t/",
          "id": "Kami sangat menantikan kerja sama ini."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich interessiere für Datenanalyse.'; bentuk baku Jerman adalah 'Ich interessiere mich für Datenanalyse.' — 'sich interessieren für' adalah verba refleksif wajib; untuk 'ich' harus menyertakan 'mich'."
  },
  "de-a2-u5-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Verba Refleksif (sich freuen, sich bewerben, si)",
    "subtitle": "Kosakata dasar melamar Ausbildung, Werkstudent, atau pekerjaan awal di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Verba Refleksif (sich freuen, sich bewerben, sich interessieren) sebelum latihan.",
    "items": [
      {
        "symbol": "das Vorstellungsgespräch",
        "reading": "/das ˈfoːɐ̯ʃtɛlʊŋsɡəˌʃpʁɛːç/",
        "meaning": "Wawancara kerja",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "das Vorstellungsgespräch"
      },
      {
        "symbol": "die Berufserfahrung",
        "reading": "/diː bəˈʁuːfsʔɛɐ̯ˌfaːʁʊŋ/",
        "meaning": "Pengalaman kerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Berufserfahrung"
      },
      {
        "symbol": "die Kenntnisse",
        "reading": "/diː ˈkɛntnɪsə/",
        "meaning": "Pengetahuan / keahlian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Kenntnisse"
      },
      {
        "symbol": "die Stärke",
        "reading": "/diː ˈʃtɛʁkə/",
        "meaning": "Kelebihan / kekuatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Stärke"
      },
      {
        "symbol": "die Schwäche",
        "reading": "/diː ˈʃvɛçə/",
        "meaning": "Kelemahan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Schwäche"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-005",
      "title": "Verba Refleksif (sich freuen, sich bewerben, sich interessieren)",
      "formula": "[Subjekt] + [Verb] + mich / dich / sich / uns / euch / sich (+ Preposisi)",
      "formulaReading": "Ich interessiere mich für Technik • Wir treffen uns um drei.",
      "explanation": "Menggunakan kata ganti refleksif ketika tindakan kembali kepada pelaku sendiri, terutama dalam topik karier dan perasaan.",
      "examples": [
        {
          "jp": "Ich bewerbe mich um ein Praktikum in Frankfurt.",
          "reading": "/ɪç bəˈvɛʁbə mɪç ʊm aɪ̯n ˈpʁaktikʊm ɪn ˈfʁaŋkfʊʁt/",
          "id": "Saya melamar program magang di Frankfurt."
        },
        {
          "jp": "Wir freuen uns sehr auf die Zusammenarbeit.",
          "reading": "/viːɐ̯ ˈfʁɔɪ̯ən ʊns zeːɐ̯ aʊ̯f diː tsuˈzamənˌaʁbaɪ̯t/",
          "id": "Kami sangat menantikan kerja sama ini."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich interessiere für Datenanalyse.'; bentuk baku Jerman adalah 'Ich interessiere mich für Datenanalyse.' — 'sich interessieren für' adalah verba refleksif wajib; untuk 'ich' harus menyertakan 'mich'."
  },
  "de-a2-u5-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Lamaran Kerja & Lebenslauf Awal",
    "subtitle": "Kosakata dasar melamar Ausbildung, Werkstudent, atau pekerjaan awal di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Verba Refleksif (sich freuen, sich bewerben, sich interessieren) sebelum latihan.",
    "items": [
      {
        "symbol": "das Gehalt",
        "reading": "/das ɡəˈhalt/",
        "meaning": "Gaji",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks gaji bulanan dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Gehalt"
      },
      {
        "symbol": "die Probezeit",
        "reading": "/diː ˈpʁoːbətsaɪ̯t/",
        "meaning": "Masa percobaan kerja (biasanya 6 bln)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Probezeit"
      },
      {
        "symbol": "sich bewerben",
        "reading": "/zɪç bəˈvɛʁbn̩/",
        "meaning": "Melamar (pekerjaan/studi)",
        "mnemonic": "Cocok dipakai untuk konteks + um dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich bewerben"
      },
      {
        "symbol": "einstellen",
        "reading": "/ˈaɪ̯nʃtɛlən/",
        "meaning": "Merekrut karyawan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "einstellen"
      },
      {
        "symbol": "zuverlässig",
        "reading": "/ˈtsuːfɛɐ̯lɛsɪç/",
        "meaning": "Dapat diandalkan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks sifat kerja dalam percakapan sehari-hari di Jerman.",
        "speakText": "zuverlässig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-005",
      "title": "Verba Refleksif (sich freuen, sich bewerben, sich interessieren)",
      "formula": "[Subjekt] + [Verb] + mich / dich / sich / uns / euch / sich (+ Preposisi)",
      "formulaReading": "Ich interessiere mich für Technik • Wir treffen uns um drei.",
      "explanation": "Menggunakan kata ganti refleksif ketika tindakan kembali kepada pelaku sendiri, terutama dalam topik karier dan perasaan.",
      "examples": [
        {
          "jp": "Ich bewerbe mich um ein Praktikum in Frankfurt.",
          "reading": "/ɪç bəˈvɛʁbə mɪç ʊm aɪ̯n ˈpʁaktikʊm ɪn ˈfʁaŋkfʊʁt/",
          "id": "Saya melamar program magang di Frankfurt."
        },
        {
          "jp": "Wir freuen uns sehr auf die Zusammenarbeit.",
          "reading": "/viːɐ̯ ˈfʁɔɪ̯ən ʊns zeːɐ̯ aʊ̯f diː tsuˈzamənˌaʁbaɪ̯t/",
          "id": "Kami sangat menantikan kerja sama ini."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich interessiere für Datenanalyse.'; bentuk baku Jerman adalah 'Ich interessiere mich für Datenanalyse.' — 'sich interessieren für' adalah verba refleksif wajib; untuk 'ich' harus menyertakan 'mich'."
  },
  "de-a2-u6-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kehidupan Kampus & Immatrikulation",
    "subtitle": "Kosakata registrasi mahasiswa, kuliah, perpustakaan, dan kantin kampus (Mensa) di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie) sebelum latihan.",
    "items": [
      {
        "symbol": "die Immatrikulation",
        "reading": "/diː ɪmatʁikulaˈtsi̯oːn/",
        "meaning": "Registrasi resmi mahasiswa",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Immatrikulation"
      },
      {
        "symbol": "das Semester",
        "reading": "/das zeˈmɛstɐ/",
        "meaning": "Semester kuliah",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks WiSe / SoSe dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Semester"
      },
      {
        "symbol": "die Vorlesung",
        "reading": "/diː ˈfoːɐ̯leːzʊŋ/",
        "meaning": "Kuliah tatap muka",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Vorlesung"
      },
      {
        "symbol": "das Seminar",
        "reading": "/das zemiˈnaːɐ̯/",
        "meaning": "Kelas seminar / diskusi",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks kelas diskusi dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Seminar"
      },
      {
        "symbol": "der Hörsaal",
        "reading": "/deːɐ̯ ˈhøːɐ̯zaːl/",
        "meaning": "Ruang auditorium kuliah",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "der Hörsaal"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-006",
      "title": "Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie)",
      "formula": "Sama: so [Adj] wie • Lebih: [Adj]-er als • Paling: am [Adj]-sten / der [Adj]-ste",
      "formulaReading": "größer als (/ˈɡʁøːsɐ als/) • genauso schnell wie • am besten",
      "explanation": "Membandingkan dua hal atau menyatakan tingkat tertinggi, termasuk bentuk tak beraturan (gut → besser → am besten).",
      "examples": [
        {
          "jp": "Leben in München ist teurer als in Leipzig.",
          "reading": "/ˈleːbn̩ ɪn ˈmʏnçn̩ ɪst ˈtɔɪ̯ʁɐ als ɪn ˈlaɪ̯ptsɪç/",
          "id": "Tinggal di München lebih mahal daripada di Leipzig."
        },
        {
          "jp": "Dieser Vorschlag gefällt mir am besten.",
          "reading": "/ˈdiːzɐ ˈfoːɐ̯ʃlaːk ɡəˈfɛlt miːɐ̯ am ˈbɛstn̩/",
          "id": "Usulan ini yang paling saya sukai."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Zug ist schneller wie der Bus.'; bentuk baku Jerman adalah 'Der Zug ist schneller als der Bus.' — Setelah bentuk lebih (Komparativ '-er'), bahasa Jerman baku wajib memakai 'als', bukan 'wie'."
  },
  "de-a2-u6-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Komparativ & Superlativ: Membandingkan Pilihan",
    "subtitle": "Kosakata registrasi mahasiswa, kuliah, perpustakaan, dan kantin kampus (Mensa) di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie) sebelum latihan.",
    "items": [
      {
        "symbol": "die Mensa",
        "reading": "/diː ˈmɛnza/",
        "meaning": "Kantin mahasiswa",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Mensa"
      },
      {
        "symbol": "die Bibliothek",
        "reading": "/diː biblioˈteːk/",
        "meaning": "Perpustakaan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Bibliothek"
      },
      {
        "symbol": "der Studentenausweis",
        "reading": "/deːɐ̯ ʃtuˈdɛntn̩ˌʔaʊ̯svaɪ̯s/",
        "meaning": "Kartu tanda mahasiswa",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Studentenausweis"
      },
      {
        "symbol": "das Semesterticket",
        "reading": "/das zeˈmɛstɐˌtɪkət/",
        "meaning": "Tiket transportasi mahasiswa",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks tiket transit dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Semesterticket"
      },
      {
        "symbol": "die Klausur",
        "reading": "/diː klaʊ̯ˈzuːɐ̯/",
        "meaning": "Ujian tertulis mata kuliah",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Klausur"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-006",
      "title": "Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie)",
      "formula": "Sama: so [Adj] wie • Lebih: [Adj]-er als • Paling: am [Adj]-sten / der [Adj]-ste",
      "formulaReading": "größer als (/ˈɡʁøːsɐ als/) • genauso schnell wie • am besten",
      "explanation": "Membandingkan dua hal atau menyatakan tingkat tertinggi, termasuk bentuk tak beraturan (gut → besser → am besten).",
      "examples": [
        {
          "jp": "Leben in München ist teurer als in Leipzig.",
          "reading": "/ˈleːbn̩ ɪn ˈmʏnçn̩ ɪst ˈtɔɪ̯ʁɐ als ɪn ˈlaɪ̯ptsɪç/",
          "id": "Tinggal di München lebih mahal daripada di Leipzig."
        },
        {
          "jp": "Dieser Vorschlag gefällt mir am besten.",
          "reading": "/ˈdiːzɐ ˈfoːɐ̯ʃlaːk ɡəˈfɛlt miːɐ̯ am ˈbɛstn̩/",
          "id": "Usulan ini yang paling saya sukai."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Zug ist schneller wie der Bus.'; bentuk baku Jerman adalah 'Der Zug ist schneller als der Bus.' — Setelah bentuk lebih (Komparativ '-er'), bahasa Jerman baku wajib memakai 'als', bukan 'wie'."
  },
  "de-a2-u6-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Kehidupan Kampus & Immatrikulation",
    "subtitle": "Kosakata registrasi mahasiswa, kuliah, perpustakaan, dan kantin kampus (Mensa) di Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie) sebelum latihan.",
    "items": [
      {
        "symbol": "das Referat",
        "reading": "/das ʁefeˈʁaːt/",
        "meaning": "Presentasi makalah kuliah",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks presentasi kelas dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Referat"
      },
      {
        "symbol": "die Sprechstunde",
        "reading": "/diː ˈʃpʁɛçʃtʊndə/",
        "meaning": "Jam konsultasi dosen",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Sprechstunde"
      },
      {
        "symbol": "das Stipendium",
        "reading": "/das ʃtiˈpɛndi̯ʊm/",
        "meaning": "Beasiswa",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "das Stipendium"
      },
      {
        "symbol": "bestehen",
        "reading": "/bəˈʃteːən/",
        "meaning": "Lulus (ujian)",
        "mnemonic": "Cocok dipakai untuk konteks lulus ujian dalam percakapan sehari-hari di Jerman.",
        "speakText": "bestehen"
      },
      {
        "symbol": "durchfallen",
        "reading": "/ˈdʊʁçfalən/",
        "meaning": "Gagal / tidak lulus ujian",
        "mnemonic": "Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "durchfallen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-006",
      "title": "Komparativ & Superlativ: Membandingkan Pilihan (als vs. wie)",
      "formula": "Sama: so [Adj] wie • Lebih: [Adj]-er als • Paling: am [Adj]-sten / der [Adj]-ste",
      "formulaReading": "größer als (/ˈɡʁøːsɐ als/) • genauso schnell wie • am besten",
      "explanation": "Membandingkan dua hal atau menyatakan tingkat tertinggi, termasuk bentuk tak beraturan (gut → besser → am besten).",
      "examples": [
        {
          "jp": "Leben in München ist teurer als in Leipzig.",
          "reading": "/ˈleːbn̩ ɪn ˈmʏnçn̩ ɪst ˈtɔɪ̯ʁɐ als ɪn ˈlaɪ̯ptsɪç/",
          "id": "Tinggal di München lebih mahal daripada di Leipzig."
        },
        {
          "jp": "Dieser Vorschlag gefällt mir am besten.",
          "reading": "/ˈdiːzɐ ˈfoːɐ̯ʃlaːk ɡəˈfɛlt miːɐ̯ am ˈbɛstn̩/",
          "id": "Usulan ini yang paling saya sukai."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Zug ist schneller wie der Bus.'; bentuk baku Jerman adalah 'Der Zug ist schneller als der Bus.' — Setelah bentuk lebih (Komparativ '-er'), bahasa Jerman baku wajib memakai 'als', bukan 'wie'."
  },
  "de-a2-u7-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Verba Refleksif & Berpreposisi",
    "subtitle": "Pasangan verba + preposisi wajib yang menjadi fondasi tata bahasa Goethe A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein) sebelum latihan.",
    "items": [
      {
        "symbol": "sich freuen auf",
        "reading": "/zɪç ˈfʁɔɪ̯ən aʊ̯f/",
        "meaning": "Menantikan dengan gembira",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Frasa praktis level A2 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "sich freuen auf"
      },
      {
        "symbol": "sich freuen über",
        "reading": "/zɪç ˈfʁɔɪ̯ən ˈyːbɐ/",
        "meaning": "Senang atas sesuatu",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Frasa praktis level A2 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "sich freuen über"
      },
      {
        "symbol": "sich interessieren für",
        "reading": "/zɪç ɪntəʁɛˈsiːʁən fyːɐ̯/",
        "meaning": "Tertarik pada",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich interessieren für"
      },
      {
        "symbol": "warten auf",
        "reading": "/ˈvaʁtn̩ aʊ̯f/",
        "meaning": "Menunggu",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "warten auf"
      },
      {
        "symbol": "denken an",
        "reading": "/ˈdɛŋkn̩ an/",
        "meaning": "Memikirkan / mengingat",
        "mnemonic": "Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "denken an"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-007",
      "title": "Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein)",
      "formula": "Setelah der/die/das: -e atau -en | Setelah ein/eine: tandai gender (ein neuer / eine neue / ein neues)",
      "formulaReading": "ein neuer Kollege • eine gute Idee • mit dem neuen Team",
      "explanation": "Menambahkan akhiran yang tepat pada kata sifat yang berdiri langsung di depan kata benda.",
      "examples": [
        {
          "jp": "Wir suchen eine zuverlässige Wohnung in der Nähe der S-Bahn.",
          "reading": "/viːɐ̯ ˈzuːxn̩ ˈaɪ̯nə ˈtsuːfɛɐ̯lɛsɪɡə ˈvoːnʊŋ/",
          "id": "Kami mencari apartemen yang layak di dekat stasiun S-Bahn."
        },
        {
          "jp": "Ich habe einen interessanten Artikel über Energie gelesen.",
          "reading": "/ɪç ˈhaːbə ˈaɪ̯nən ɪntəʁɛˈsantn̩ aʁˈtiːkl̩ ˈyːbɐ enɛʁˈɡiː ɡəˈleːzn̩/",
          "id": "Saya telah membaca artikel menarik tentang energi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich brauche ein neu Handy.'; bentuk baku Jerman adalah 'Ich brauche ein neues Handy.' — Kata sifat di depan kata benda wajib berakhiran; 'das Handy' (netral) setelah 'ein' memerlukan akhiran '-es'."
  },
  "de-a2-u7-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Deklinasi Kata Sifat Dasar (Adjektivdeklination)",
    "subtitle": "Pasangan verba + preposisi wajib yang menjadi fondasi tata bahasa Goethe A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein) sebelum latihan.",
    "items": [
      {
        "symbol": "sprechen über",
        "reading": "/ˈʃpʁɛçn̩ ˈyːbɐ/",
        "meaning": "Berbicara tentang",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "sprechen über"
      },
      {
        "symbol": "teilnehmen an",
        "reading": "/ˈtaɪ̯lneːmən an/",
        "meaning": "Ikut serta dalam",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "teilnehmen an"
      },
      {
        "symbol": "sich bedanken für",
        "reading": "/zɪç bəˈdaŋkn̩ fyːɐ̯/",
        "meaning": "Berterima kasih atas",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich bedanken für"
      },
      {
        "symbol": "sich entschuldigen für",
        "reading": "/zɪç ɛntˈʃʊldɪɡn̩ fyːɐ̯/",
        "meaning": "Meminta maaf atas",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich entschuldigen für"
      },
      {
        "symbol": "sich kümmern um",
        "reading": "/zɪç ˈkʏmɐn ʊm/",
        "meaning": "Mengurus / memperhatikan",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich kümmern um"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-007",
      "title": "Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein)",
      "formula": "Setelah der/die/das: -e atau -en | Setelah ein/eine: tandai gender (ein neuer / eine neue / ein neues)",
      "formulaReading": "ein neuer Kollege • eine gute Idee • mit dem neuen Team",
      "explanation": "Menambahkan akhiran yang tepat pada kata sifat yang berdiri langsung di depan kata benda.",
      "examples": [
        {
          "jp": "Wir suchen eine zuverlässige Wohnung in der Nähe der S-Bahn.",
          "reading": "/viːɐ̯ ˈzuːxn̩ ˈaɪ̯nə ˈtsuːfɛɐ̯lɛsɪɡə ˈvoːnʊŋ/",
          "id": "Kami mencari apartemen yang layak di dekat stasiun S-Bahn."
        },
        {
          "jp": "Ich habe einen interessanten Artikel über Energie gelesen.",
          "reading": "/ɪç ˈhaːbə ˈaɪ̯nən ɪntəʁɛˈsantn̩ aʁˈtiːkl̩ ˈyːbɐ enɛʁˈɡiː ɡəˈleːzn̩/",
          "id": "Saya telah membaca artikel menarik tentang energi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich brauche ein neu Handy.'; bentuk baku Jerman adalah 'Ich brauche ein neues Handy.' — Kata sifat di depan kata benda wajib berakhiran; 'das Handy' (netral) setelah 'ein' memerlukan akhiran '-es'."
  },
  "de-a2-u7-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Verba Refleksif & Berpreposisi",
    "subtitle": "Pasangan verba + preposisi wajib yang menjadi fondasi tata bahasa Goethe A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein) sebelum latihan.",
    "items": [
      {
        "symbol": "sich treffen mit",
        "reading": "/zɪç ˈtʁɛfn̩ mɪt/",
        "meaning": "Bertemu dengan",
        "mnemonic": "Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich treffen mit"
      },
      {
        "symbol": "sich ärgern über",
        "reading": "/zɪç ˈɛʁɡɐn ˈyːbɐ/",
        "meaning": "Merasa kesal terhadap",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks + Akk dalam percakapan sehari-hari di Jerman.",
        "speakText": "sich ärgern über"
      },
      {
        "symbol": "fragen nach",
        "reading": "/ˈfʁaːɡn̩ naːx/",
        "meaning": "Menanyakan tentang",
        "mnemonic": "Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "fragen nach"
      },
      {
        "symbol": "helfen bei",
        "reading": "/ˈhɛlfn̩ baɪ̯/",
        "meaning": "Membantu dalam hal",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "helfen bei"
      },
      {
        "symbol": "anfangen mit",
        "reading": "/ˈanfaŋən mɪt/",
        "meaning": "Memulai dengan",
        "mnemonic": "Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "anfangen mit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-007",
      "title": "Deklinasi Kata Sifat Dasar (Adjektivdeklination setelah der & ein)",
      "formula": "Setelah der/die/das: -e atau -en | Setelah ein/eine: tandai gender (ein neuer / eine neue / ein neues)",
      "formulaReading": "ein neuer Kollege • eine gute Idee • mit dem neuen Team",
      "explanation": "Menambahkan akhiran yang tepat pada kata sifat yang berdiri langsung di depan kata benda.",
      "examples": [
        {
          "jp": "Wir suchen eine zuverlässige Wohnung in der Nähe der S-Bahn.",
          "reading": "/viːɐ̯ ˈzuːxn̩ ˈaɪ̯nə ˈtsuːfɛɐ̯lɛsɪɡə ˈvoːnʊŋ/",
          "id": "Kami mencari apartemen yang layak di dekat stasiun S-Bahn."
        },
        {
          "jp": "Ich habe einen interessanten Artikel über Energie gelesen.",
          "reading": "/ɪç ˈhaːbə ˈaɪ̯nən ɪntəʁɛˈsantn̩ aʁˈtiːkl̩ ˈyːbɐ enɛʁˈɡiː ɡəˈleːzn̩/",
          "id": "Saya telah membaca artikel menarik tentang energi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich brauche ein neu Handy.'; bentuk baku Jerman adalah 'Ich brauche ein neues Handy.' — Kata sifat di depan kata benda wajib berakhiran; 'das Handy' (netral) setelah 'ein' memerlukan akhiran '-es'."
  },
  "de-a2-u8-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Ungkapan Sosial & Layanan",
    "subtitle": "Ekspresi sopan dan santai saat bersosialisasi, menawar bantuan, dan bernegosiasi ringan. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjunktiv II Sopan: könnten, würden, hätten, wären sebelum latihan.",
    "items": [
      {
        "symbol": "Es tut mir wirklich leid",
        "reading": "/ɛs tuːt miːɐ̯ ˈvɪʁklɪç laɪ̯t/",
        "meaning": "Saya sungguh-sungguh minta maaf",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks maaf tulus dalam percakapan sehari-hari di Jerman.",
        "speakText": "Es tut mir wirklich leid"
      },
      {
        "symbol": "Das macht nichts",
        "reading": "/das maxt nɪçts/",
        "meaning": "Tidak apa-apa",
        "mnemonic": "Cocok dipakai untuk konteks memaafkan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Das macht nichts"
      },
      {
        "symbol": "Keine Ursache",
        "reading": "/ˈkaɪ̯nə ˈuːɐ̯zaxə/",
        "meaning": "Sama-sama / tidak perlu sungkan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks balasan terima kasih dalam percakapan sehari-hari di Jerman.",
        "speakText": "Keine Ursache"
      },
      {
        "symbol": "Wie wäre es mit...?",
        "reading": "/viː ˈvɛːʁə ɛs mɪt/",
        "meaning": "Bagaimana kalau kita...?",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks usulan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Wie wäre es mit...?"
      },
      {
        "symbol": "Einverstanden!",
        "reading": "/ˈaɪ̯nfɛɐ̯ʃtandn̩/",
        "meaning": "Setuju / sepakat!",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "Einverstanden!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-008",
      "title": "Konjunktiv II Sopan: könnten, würden, hätten, wären",
      "formula": "Könnten Sie + ... + [Infinitiv]? | Ich hätte gern... | Würden Sie bitte...?",
      "formulaReading": "Könnten Sie mir bitte helfen? (/ˈkœntn̩ ziː miːɐ̯ ˈbɪtə ˈhɛlfn̩/)",
      "explanation": "Melembutkan permintaan, saran, dan pengandaian sederhana agar terdengar sangat santun dan profesional.",
      "examples": [
        {
          "jp": "Könnten Sie mir bitte die Unterlagen per E-Mail senden?",
          "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈbɪtə diː ˈʊntɐlaːɡn̩ pɛɐ̯ ˈiːmeːl ˈzɛndn̩/",
          "id": "Bisakah Anda mengirimkan berkas-berkas itu lewat email kepada saya?"
        },
        {
          "jp": "Ich hätte gern einen Termin am Donnerstagvormittag.",
          "reading": "/ɪç ˈhɛtə ɡɛʁn ˈaɪ̯nən tɛʁˈmiːn am ˈdɔnɐstaːkˌfoːɐ̯mɪtaːk/",
          "id": "Saya ingin membuat janji pada Kamis pagi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe gern ein Glas Wasser.'; bentuk baku Jerman adalah 'Ich hätte gern ein Glas Wasser.' — 'Ich hätte gern...' (Konjunktiv II) jauh lebih sopan dan alami untuk memesan atau meminta sesuatu."
  },
  "de-a2-u8-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Konjunktiv II Sopan: könnten, würden, hätten, w",
    "subtitle": "Ekspresi sopan dan santai saat bersosialisasi, menawar bantuan, dan bernegosiasi ringan. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjunktiv II Sopan: könnten, würden, hätten, wären sebelum latihan.",
    "items": [
      {
        "symbol": "Das passt mir gut",
        "reading": "/das past miːɐ̯ ɡuːt/",
        "meaning": "Jadwal itu cocok untuk saya",
        "mnemonic": "Cocok dipakai untuk konteks jadwal cocok dalam percakapan sehari-hari di Jerman.",
        "speakText": "Das passt mir gut"
      },
      {
        "symbol": "Leider geht es nicht",
        "reading": "/ˈlaɪ̯dɐ ɡeːt ɛs nɪçt/",
        "meaning": "Sayangnya tidak bisa",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks menolak halus dalam percakapan sehari-hari di Jerman.",
        "speakText": "Leider geht es nicht"
      },
      {
        "symbol": "Könnten Sie das wiederholen?",
        "reading": "/ˈkœntn̩ ziː das viːdɐˈhoːlən/",
        "meaning": "Bisakah Anda mengulanginya?",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Cocok dipakai untuk konteks klarifikasi dalam percakapan sehari-hari di Jerman.",
        "speakText": "Könnten Sie das wiederholen?"
      },
      {
        "symbol": "Ich habe eine Bitte",
        "reading": "/ɪç ˈhaːbə ˈaɪ̯nə ˈbɪtə/",
        "meaning": "Saya punya satu permintaan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks meminta tolong dalam percakapan sehari-hari di Jerman.",
        "speakText": "Ich habe eine Bitte"
      },
      {
        "symbol": "Bescheid geben",
        "reading": "/bəˈʃaɪ̯t ˈɡeːbn̩/",
        "meaning": "Memberi tahu / mengabari",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks memberi kabar dalam percakapan sehari-hari di Jerman.",
        "speakText": "Bescheid geben"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-008",
      "title": "Konjunktiv II Sopan: könnten, würden, hätten, wären",
      "formula": "Könnten Sie + ... + [Infinitiv]? | Ich hätte gern... | Würden Sie bitte...?",
      "formulaReading": "Könnten Sie mir bitte helfen? (/ˈkœntn̩ ziː miːɐ̯ ˈbɪtə ˈhɛlfn̩/)",
      "explanation": "Melembutkan permintaan, saran, dan pengandaian sederhana agar terdengar sangat santun dan profesional.",
      "examples": [
        {
          "jp": "Könnten Sie mir bitte die Unterlagen per E-Mail senden?",
          "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈbɪtə diː ˈʊntɐlaːɡn̩ pɛɐ̯ ˈiːmeːl ˈzɛndn̩/",
          "id": "Bisakah Anda mengirimkan berkas-berkas itu lewat email kepada saya?"
        },
        {
          "jp": "Ich hätte gern einen Termin am Donnerstagvormittag.",
          "reading": "/ɪç ˈhɛtə ɡɛʁn ˈaɪ̯nən tɛʁˈmiːn am ˈdɔnɐstaːkˌfoːɐ̯mɪtaːk/",
          "id": "Saya ingin membuat janji pada Kamis pagi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe gern ein Glas Wasser.'; bentuk baku Jerman adalah 'Ich hätte gern ein Glas Wasser.' — 'Ich hätte gern...' (Konjunktiv II) jauh lebih sopan dan alami untuk memesan atau meminta sesuatu."
  },
  "de-a2-u8-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Ungkapan Sosial & Layanan",
    "subtitle": "Ekspresi sopan dan santai saat bersosialisasi, menawar bantuan, dan bernegosiasi ringan. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjunktiv II Sopan: könnten, würden, hätten, wären sebelum latihan.",
    "items": [
      {
        "symbol": "Lust haben auf",
        "reading": "/lʊst ˈhaːbn̩ aʊ̯f/",
        "meaning": "Berminat / ingin melakukan",
        "mnemonic": "Frasa praktis level A2 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "Lust haben auf"
      },
      {
        "symbol": "Recht haben",
        "reading": "/ʁɛçt ˈhaːbn̩/",
        "meaning": "Benar (pendapatnya)",
        "mnemonic": "Cocok dipakai untuk konteks membenarkan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Recht haben"
      },
      {
        "symbol": "im Voraus",
        "reading": "/ɪm ˈfoːʁaʊ̯s/",
        "meaning": "Sebelumnya (mis. terima kasih sebelumnya)",
        "mnemonic": "Cocok dipakai untuk konteks di muka dalam percakapan sehari-hari di Jerman.",
        "speakText": "im Voraus"
      },
      {
        "symbol": "zum Glück",
        "reading": "/tsʊm ɡlʏk/",
        "meaning": "Untungnya / syukurlah",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks lega dalam percakapan sehari-hari di Jerman.",
        "speakText": "zum Glück"
      },
      {
        "symbol": "auf jeden Fall",
        "reading": "/aʊ̯f ˈjeːdn̩ fal/",
        "meaning": "Pastinya / bagaimanapun juga",
        "mnemonic": "Frasa praktis level A2 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "auf jeden Fall"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-008",
      "title": "Konjunktiv II Sopan: könnten, würden, hätten, wären",
      "formula": "Könnten Sie + ... + [Infinitiv]? | Ich hätte gern... | Würden Sie bitte...?",
      "formulaReading": "Könnten Sie mir bitte helfen? (/ˈkœntn̩ ziː miːɐ̯ ˈbɪtə ˈhɛlfn̩/)",
      "explanation": "Melembutkan permintaan, saran, dan pengandaian sederhana agar terdengar sangat santun dan profesional.",
      "examples": [
        {
          "jp": "Könnten Sie mir bitte die Unterlagen per E-Mail senden?",
          "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈbɪtə diː ˈʊntɐlaːɡn̩ pɛɐ̯ ˈiːmeːl ˈzɛndn̩/",
          "id": "Bisakah Anda mengirimkan berkas-berkas itu lewat email kepada saya?"
        },
        {
          "jp": "Ich hätte gern einen Termin am Donnerstagvormittag.",
          "reading": "/ɪç ˈhɛtə ɡɛʁn ˈaɪ̯nən tɛʁˈmiːn am ˈdɔnɐstaːkˌfoːɐ̯mɪtaːk/",
          "id": "Saya ingin membuat janji pada Kamis pagi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe gern ein Glas Wasser.'; bentuk baku Jerman adalah 'Ich hätte gern ein Glas Wasser.' — 'Ich hätte gern...' (Konjunktiv II) jauh lebih sopan dan alami untuk memesan atau meminta sesuatu."
  },
  "de-a2-u9-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kosakata Teks & Pengumuman Goethe",
    "subtitle": "Kosakata kunci untuk membaca artikel pendek, email, dan papan informasi ujian Goethe A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen) sebelum latihan.",
    "items": [
      {
        "symbol": "die Öffnungszeiten",
        "reading": "/diː ˈœfnʊŋsˌtsaɪ̯tn̩/",
        "meaning": "Jam operasional buka",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Öffnungszeiten"
      },
      {
        "symbol": "der Eintritt",
        "reading": "/deːɐ̯ ˈaɪ̯ntʁɪt/",
        "meaning": "Biaya masuk / akses masuk",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Eintritt"
      },
      {
        "symbol": "kostenlos",
        "reading": "/ˈkɔstn̩loːs/",
        "meaning": "Gratis tanpa biaya",
        "mnemonic": "Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "kostenlos"
      },
      {
        "symbol": "ermäßigt",
        "reading": "/ɛɐ̯ˈmɛːsɪçt/",
        "meaning": "Harga potongan (diskon pelajar)",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Cocok dipakai untuk konteks diskon mahasiswa dalam percakapan sehari-hari di Jerman.",
        "speakText": "ermäßigt"
      },
      {
        "symbol": "die Veranstaltung",
        "reading": "/diː fɛɐ̯ˈanʃtaltʊŋ/",
        "meaning": "Acara / kegiatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Veranstaltung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-009",
      "title": "Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen)",
      "formula": "[Pembuka Sopan], + ob / wo / wann / wie + [Subjekt] + ... + [Verb di Akhir]",
      "formulaReading": "Wissen Sie, ob der Zug pünktlich abfährt? (/ɔp deːɐ̯ tsuːk ... ˈapfɛːɐ̯t/)",
      "explanation": "Mengajukan pertanyaan secara lebih sopan menggunakan 'ob' (apakah) atau kata tanya W- dengan kata kerja di akhir.",
      "examples": [
        {
          "jp": "Könnten Sie mir sagen, wo das Prüfungsamt ist?",
          "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈzaːɡn̩ voː das ˈpʁyːfʊŋsʔamt ɪst/",
          "id": "Bisakah Anda memberi tahu saya di mana kantor ujian berada?"
        },
        {
          "jp": "Ich möchte wissen, ob die Bewerbung angekommen ist.",
          "reading": "/ɪç ˈmœçtə ˈvɪsn̩ ɔp diː bəˈvɛʁbʊŋ ˈanɡəkɔmən ɪst/",
          "id": "Saya ingin tahu apakah berkas lamaran saya sudah diterima."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wissen Sie, wann öffnet die Bibliothek?'; bentuk baku Jerman adalah 'Wissen Sie, wann die Bibliothek öffnet?' — Pada pertanyaan tidak langsung setelah 'wann', kata kerja 'öffnet' wajib berada di posisi paling akhir."
  },
  "de-a2-u9-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Pertanyaan Tidak Langsung (Indirekte Fragen: ob)",
    "subtitle": "Kosakata kunci untuk membaca artikel pendek, email, dan papan informasi ujian Goethe A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen) sebelum latihan.",
    "items": [
      {
        "symbol": "der Teilnehmer",
        "reading": "/deːɐ̯ ˈtaɪ̯lneːmɐ/",
        "meaning": "Peserta",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Teilnehmer"
      },
      {
        "symbol": "die Anmeldung",
        "reading": "/diː ˈanmɛldʊŋ/",
        "meaning": "Pendaftaran",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Anmeldung"
      },
      {
        "symbol": "der Bericht",
        "reading": "/deːɐ̯ bəˈʁɪçt/",
        "meaning": "Laporan / berita singkat",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Bericht"
      },
      {
        "symbol": "die Erfahrung",
        "reading": "/diː ɛɐ̯ˈfaːʁʊŋ/",
        "meaning": "Pengalaman",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Erfahrung"
      },
      {
        "symbol": "der Vorteil",
        "reading": "/deːɐ̯ ˈfoːɐ̯taɪ̯l/",
        "meaning": "Keuntungan / kelebihan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Vorteil"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-009",
      "title": "Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen)",
      "formula": "[Pembuka Sopan], + ob / wo / wann / wie + [Subjekt] + ... + [Verb di Akhir]",
      "formulaReading": "Wissen Sie, ob der Zug pünktlich abfährt? (/ɔp deːɐ̯ tsuːk ... ˈapfɛːɐ̯t/)",
      "explanation": "Mengajukan pertanyaan secara lebih sopan menggunakan 'ob' (apakah) atau kata tanya W- dengan kata kerja di akhir.",
      "examples": [
        {
          "jp": "Könnten Sie mir sagen, wo das Prüfungsamt ist?",
          "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈzaːɡn̩ voː das ˈpʁyːfʊŋsʔamt ɪst/",
          "id": "Bisakah Anda memberi tahu saya di mana kantor ujian berada?"
        },
        {
          "jp": "Ich möchte wissen, ob die Bewerbung angekommen ist.",
          "reading": "/ɪç ˈmœçtə ˈvɪsn̩ ɔp diː bəˈvɛʁbʊŋ ˈanɡəkɔmən ɪst/",
          "id": "Saya ingin tahu apakah berkas lamaran saya sudah diterima."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wissen Sie, wann öffnet die Bibliothek?'; bentuk baku Jerman adalah 'Wissen Sie, wann die Bibliothek öffnet?' — Pada pertanyaan tidak langsung setelah 'wann', kata kerja 'öffnet' wajib berada di posisi paling akhir."
  },
  "de-a2-u9-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Kosakata Teks & Pengumuman Goethe",
    "subtitle": "Kosakata kunci untuk membaca artikel pendek, email, dan papan informasi ujian Goethe A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen) sebelum latihan.",
    "items": [
      {
        "symbol": "der Nachteil",
        "reading": "/deːɐ̯ ˈnaːxtaɪ̯l/",
        "meaning": "Kerugian / kekurangan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Nachteil"
      },
      {
        "symbol": "die Meinung",
        "reading": "/diː ˈmaɪ̯nʊŋ/",
        "meaning": "Pendapat / opini",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Meinung"
      },
      {
        "symbol": "der Unterschied",
        "reading": "/deːɐ̯ ˈʊntɐʃiːt/",
        "meaning": "Perbedaan",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Unterschied"
      },
      {
        "symbol": "empfehlen",
        "reading": "/ɛmˈpfeːlən/",
        "meaning": "Merekomendasikan",
        "mnemonic": "Cocok dipakai untuk konteks er empfiehlt dalam percakapan sehari-hari di Jerman.",
        "speakText": "empfehlen"
      },
      {
        "symbol": "vergleichen",
        "reading": "/fɛɐ̯ˈɡlaɪ̯çn̩/",
        "meaning": "Membandingkan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "vergleichen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-009",
      "title": "Pertanyaan Tidak Langsung (Indirekte Fragen: ob & W-Fragen)",
      "formula": "[Pembuka Sopan], + ob / wo / wann / wie + [Subjekt] + ... + [Verb di Akhir]",
      "formulaReading": "Wissen Sie, ob der Zug pünktlich abfährt? (/ɔp deːɐ̯ tsuːk ... ˈapfɛːɐ̯t/)",
      "explanation": "Mengajukan pertanyaan secara lebih sopan menggunakan 'ob' (apakah) atau kata tanya W- dengan kata kerja di akhir.",
      "examples": [
        {
          "jp": "Könnten Sie mir sagen, wo das Prüfungsamt ist?",
          "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈzaːɡn̩ voː das ˈpʁyːfʊŋsʔamt ɪst/",
          "id": "Bisakah Anda memberi tahu saya di mana kantor ujian berada?"
        },
        {
          "jp": "Ich möchte wissen, ob die Bewerbung angekommen ist.",
          "reading": "/ɪç ˈmœçtə ˈvɪsn̩ ɔp diː bəˈvɛʁbʊŋ ˈanɡəkɔmən ɪst/",
          "id": "Saya ingin tahu apakah berkas lamaran saya sudah diterima."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wissen Sie, wann öffnet die Bibliothek?'; bentuk baku Jerman adalah 'Wissen Sie, wann die Bibliothek öffnet?' — Pada pertanyaan tidak langsung setelah 'wann', kata kerja 'öffnet' wajib berada di posisi paling akhir."
  },
  "de-a2-u10-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kata Penghubung & Deskripsi",
    "subtitle": "Konektor inti dan kata sifat deskriptif untuk menyusun paragraf yang runtut di level A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an) sebelum latihan.",
    "items": [
      {
        "symbol": "weil",
        "reading": "/vaɪ̯l/",
        "meaning": "Karena",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks Verb di akhir dalam percakapan sehari-hari di Jerman.",
        "speakText": "weil"
      },
      {
        "symbol": "dass",
        "reading": "/das/",
        "meaning": "Bahwa",
        "mnemonic": "Cocok dipakai untuk konteks Verb di akhir dalam percakapan sehari-hari di Jerman.",
        "speakText": "dass"
      },
      {
        "symbol": "wenn",
        "reading": "/vɛn/",
        "meaning": "Jika / apabila / ketika",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Cocok dipakai untuk konteks syarat / berulang dalam percakapan sehari-hari di Jerman.",
        "speakText": "wenn"
      },
      {
        "symbol": "ob",
        "reading": "/ɔp/",
        "meaning": "Apakah",
        "mnemonic": "Cocok dipakai untuk konteks pertanyaan tak langsung dalam percakapan sehari-hari di Jerman.",
        "speakText": "ob"
      },
      {
        "symbol": "deshalb",
        "reading": "/ˈdɛshalp/",
        "meaning": "Oleh karena itu",
        "mnemonic": "Cocok dipakai untuk konteks Verb posisi 2 dalam percakapan sehari-hari di Jerman.",
        "speakText": "deshalb"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-010",
      "title": "Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an)",
      "formula": "[Verb] + [Preposisi Tetap + Kasus] | Benda: da(r)+Präp • Tanya benda: wo(r)+Präp",
      "formulaReading": "warten auf + Akk • sich freuen über • Worauf wartest du? Darauf!",
      "explanation": "Menguasai pasangan wajib verba + preposisi beserta kasusnya, dan cara menggantikan benda dengan 'darauf/damit/wofür'.",
      "examples": [
        {
          "jp": "Wir warten noch auf die Bestätigung der Universität.",
          "reading": "/viːɐ̯ ˈvaʁtn̩ nɔx aʊ̯f diː bəˈʃtɛːtɪɡʊŋ/",
          "id": "Kami masih menunggu konfirmasi dari universitas."
        },
        {
          "jp": "Wofür interessieren Sie sich besonders? — Dafür interessiere ich mich sehr.",
          "reading": "/voˈfyːɐ̯ ɪntəʁɛˈsiːʁən ziː zɪç/",
          "id": "Apa yang paling Anda minati? — Hal itu sangat saya minati."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich warte für den Bus seit zehn Minuten.'; bentuk baku Jerman adalah 'Ich warte seit zehn Minuten auf den Bus.' — 'warten' selalu berpasangan dengan preposisi 'auf' + Akkusativ ('auf den Bus')."
  },
  "de-a2-u10-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kata Kerja dengan Preposisi Tetap & da(r)- / wo",
    "subtitle": "Konektor inti dan kata sifat deskriptif untuk menyusun paragraf yang runtut di level A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an) sebelum latihan.",
    "items": [
      {
        "symbol": "trotzdem",
        "reading": "/ˈtʁɔtsdeːm/",
        "meaning": "Meskipun demikian",
        "mnemonic": "Cocok dipakai untuk konteks Verb posisi 2 dalam percakapan sehari-hari di Jerman.",
        "speakText": "trotzdem"
      },
      {
        "symbol": "außerdem",
        "reading": "/ˈaʊ̯sɐdeːm/",
        "meaning": "Selain itu",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Cocok dipakai untuk konteks tambahan info dalam percakapan sehari-hari di Jerman.",
        "speakText": "außerdem"
      },
      {
        "symbol": "zuerst",
        "reading": "/tsuˈeːɐ̯st/",
        "meaning": "Pertama-tama",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Cocok dipakai untuk konteks urutan 1 dalam percakapan sehari-hari di Jerman.",
        "speakText": "zuerst"
      },
      {
        "symbol": "danach",
        "reading": "/daˈnaːx/",
        "meaning": "Setelah itu",
        "mnemonic": "Cocok dipakai untuk konteks urutan berikut dalam percakapan sehari-hari di Jerman.",
        "speakText": "danach"
      },
      {
        "symbol": "schließlich",
        "reading": "/ˈʃliːslɪç/",
        "meaning": "Akhirnya",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Cocok dipakai untuk konteks penutup urutan dalam percakapan sehari-hari di Jerman.",
        "speakText": "schließlich"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-010",
      "title": "Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an)",
      "formula": "[Verb] + [Preposisi Tetap + Kasus] | Benda: da(r)+Präp • Tanya benda: wo(r)+Präp",
      "formulaReading": "warten auf + Akk • sich freuen über • Worauf wartest du? Darauf!",
      "explanation": "Menguasai pasangan wajib verba + preposisi beserta kasusnya, dan cara menggantikan benda dengan 'darauf/damit/wofür'.",
      "examples": [
        {
          "jp": "Wir warten noch auf die Bestätigung der Universität.",
          "reading": "/viːɐ̯ ˈvaʁtn̩ nɔx aʊ̯f diː bəˈʃtɛːtɪɡʊŋ/",
          "id": "Kami masih menunggu konfirmasi dari universitas."
        },
        {
          "jp": "Wofür interessieren Sie sich besonders? — Dafür interessiere ich mich sehr.",
          "reading": "/voˈfyːɐ̯ ɪntəʁɛˈsiːʁən ziː zɪç/",
          "id": "Apa yang paling Anda minati? — Hal itu sangat saya minati."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich warte für den Bus seit zehn Minuten.'; bentuk baku Jerman adalah 'Ich warte seit zehn Minuten auf den Bus.' — 'warten' selalu berpasangan dengan preposisi 'auf' + Akkusativ ('auf den Bus')."
  },
  "de-a2-u10-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe A2: Kata Penghubung & Deskripsi",
    "subtitle": "Konektor inti dan kata sifat deskriptif untuk menyusun paragraf yang runtut di level A2. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an) sebelum latihan.",
    "items": [
      {
        "symbol": "praktisch",
        "reading": "/ˈpʁaktɪʃ/",
        "meaning": "Praktis",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks berguna dalam percakapan sehari-hari di Jerman.",
        "speakText": "praktisch"
      },
      {
        "symbol": "bequem",
        "reading": "/bəˈkveːm/",
        "meaning": "Nyaman",
        "mnemonic": "Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "bequem"
      },
      {
        "symbol": "notwendig",
        "reading": "/ˈnoːtvɛndɪç/",
        "meaning": "Diperlukan / wajib",
        "mnemonic": "Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "notwendig"
      },
      {
        "symbol": "hilfreich",
        "reading": "/ˈhɪlfʁaɪ̯ç/",
        "meaning": "Sangat membantu",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level A2 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "hilfreich"
      },
      {
        "symbol": "verständlich",
        "reading": "/fɛɐ̯ˈʃtɛntlɪç/",
        "meaning": "Mudah dipahami",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks jelas dalam percakapan sehari-hari di Jerman.",
        "speakText": "verständlich"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-010",
      "title": "Kata Kerja dengan Preposisi Tetap & da(r)- / wo(r)- (warten auf, denken an)",
      "formula": "[Verb] + [Preposisi Tetap + Kasus] | Benda: da(r)+Präp • Tanya benda: wo(r)+Präp",
      "formulaReading": "warten auf + Akk • sich freuen über • Worauf wartest du? Darauf!",
      "explanation": "Menguasai pasangan wajib verba + preposisi beserta kasusnya, dan cara menggantikan benda dengan 'darauf/damit/wofür'.",
      "examples": [
        {
          "jp": "Wir warten noch auf die Bestätigung der Universität.",
          "reading": "/viːɐ̯ ˈvaʁtn̩ nɔx aʊ̯f diː bəˈʃtɛːtɪɡʊŋ/",
          "id": "Kami masih menunggu konfirmasi dari universitas."
        },
        {
          "jp": "Wofür interessieren Sie sich besonders? — Dafür interessiere ich mich sehr.",
          "reading": "/voˈfyːɐ̯ ɪntəʁɛˈsiːʁən ziː zɪç/",
          "id": "Apa yang paling Anda minati? — Hal itu sangat saya minati."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich warte für den Bus seit zehn Minuten.'; bentuk baku Jerman adalah 'Ich warte seit zehn Minuten auf den Bus.' — 'warten' selalu berpasangan dengan preposisi 'auf' + Akkusativ ('auf den Bus')."
  },
  "de-b1-u1-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Keuangan, Bank & Sperrkonto",
    "subtitle": "Kosakata rekening bank di Jerman, transfer SEPA, Sperrkonto mahasiswa, dan anggaran bulanan. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Klausa Relatif (Relativsätze: der / die / das / denen) sebelum latihan.",
    "items": [
      {
        "symbol": "das Girokonto",
        "reading": "/das ˈʒiːʁoˌkɔnto/",
        "meaning": "Rekening koran harian",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks rekening harian dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Girokonto"
      },
      {
        "symbol": "das Sperrkonto",
        "reading": "/das ˈʃpɛʁkɔnto/",
        "meaning": "Rekening terblokir (syarat visa)",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks syarat visa studi dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Sperrkonto"
      },
      {
        "symbol": "die Überweisung",
        "reading": "/diː yːbɐˈvaɪ̯zʊŋ/",
        "meaning": "Transfer bank",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Überweisung"
      },
      {
        "symbol": "der Dauerauftrag",
        "reading": "/deːɐ̯ ˈdaʊ̯ɐʔaʊ̯fˌtʁaːk/",
        "meaning": "Perintah transfer rutin otomatis",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Cocok dipakai untuk konteks autodebet dalam percakapan sehari-hari di Jerman.",
        "speakText": "der Dauerauftrag"
      },
      {
        "symbol": "der Kontoauszug",
        "reading": "/deːɐ̯ ˈkɔntoʔaʊ̯sˌtsuːk/",
        "meaning": "Rekening koran / mutasi saldo",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Kontoauszug"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-001",
      "title": "Klausa Relatif (Relativsätze: der / die / das / denen)",
      "formula": "[Kata Benda], + [Relativpronomen sesuai Gender & Kasus] + ... + [Verb di Akhir]",
      "formulaReading": "Der Kollege, dem ich geholfen habe, kommt aus Köln.",
      "explanation": "Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti relatif yang sesuai gender dan kasus klausa anak.",
      "examples": [
        {
          "jp": "Das ist das Unternehmen, bei dem ich mein Praktikum mache.",
          "reading": "/das ɪst das ʊntɐˈneːmən baɪ̯ deːm ɪç maɪ̯n ˈpʁaktikʊm ˈmaxə/",
          "id": "Itu adalah perusahaan tempat saya menjalani magang."
        },
        {
          "jp": "Die Kollegen, mit denen wir zusammenarbeiten, sind sehr hilfsbereit.",
          "reading": "/diː kɔˈleːɡn̩ mɪt ˈdeːnən viːɐ̯ tsuˈzamənˌaʁbaɪ̯tn̩/",
          "id": "Rekan-rekan kerja yang bekerja sama dengan kami sangat suka membantu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das ist die Stadt, in die ich seit zwei Jahren wohne.'; bentuk baku Jerman adalah 'Das ist die Stadt, in der ich seit zwei Jahren wohne.' — 'wohnen in' menunjukkan lokasi diam (Dativ); 'die Stadt' feminin dalam Dativ menjadi 'der'."
  },
  "de-b1-u1-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Klausa Relatif (Relativsätze: der / die / das /)",
    "subtitle": "Kosakata rekening bank di Jerman, transfer SEPA, Sperrkonto mahasiswa, dan anggaran bulanan. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Klausa Relatif (Relativsätze: der / die / das / denen) sebelum latihan.",
    "items": [
      {
        "symbol": "die Gebühr",
        "reading": "/diː ɡəˈbyːɐ̯/",
        "meaning": "Biaya administrasi / tarif",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Gebühr"
      },
      {
        "symbol": "die Steuer",
        "reading": "/diː ˈʃtɔɪ̯ɐ/",
        "meaning": "Pajak",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "die Steuer"
      },
      {
        "symbol": "die Steuer-ID",
        "reading": "/diː ˈʃtɔɪ̯ɐʔiːdeː/",
        "meaning": "Nomor identifikasi pajak",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "die Steuer-ID"
      },
      {
        "symbol": "die Versicherung",
        "reading": "/diː fɛɐ̯ˈzɪçəʁʊŋ/",
        "meaning": "Asuransi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Versicherung"
      },
      {
        "symbol": "die Haftpflicht",
        "reading": "/diː ˈhaftpflɪçt/",
        "meaning": "Asuransi tanggung jawab pihak ketiga",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Haftpflicht"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-001",
      "title": "Klausa Relatif (Relativsätze: der / die / das / denen)",
      "formula": "[Kata Benda], + [Relativpronomen sesuai Gender & Kasus] + ... + [Verb di Akhir]",
      "formulaReading": "Der Kollege, dem ich geholfen habe, kommt aus Köln.",
      "explanation": "Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti relatif yang sesuai gender dan kasus klausa anak.",
      "examples": [
        {
          "jp": "Das ist das Unternehmen, bei dem ich mein Praktikum mache.",
          "reading": "/das ɪst das ʊntɐˈneːmən baɪ̯ deːm ɪç maɪ̯n ˈpʁaktikʊm ˈmaxə/",
          "id": "Itu adalah perusahaan tempat saya menjalani magang."
        },
        {
          "jp": "Die Kollegen, mit denen wir zusammenarbeiten, sind sehr hilfsbereit.",
          "reading": "/diː kɔˈleːɡn̩ mɪt ˈdeːnən viːɐ̯ tsuˈzamənˌaʁbaɪ̯tn̩/",
          "id": "Rekan-rekan kerja yang bekerja sama dengan kami sangat suka membantu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das ist die Stadt, in die ich seit zwei Jahren wohne.'; bentuk baku Jerman adalah 'Das ist die Stadt, in der ich seit zwei Jahren wohne.' — 'wohnen in' menunjukkan lokasi diam (Dativ); 'die Stadt' feminin dalam Dativ menjadi 'der'."
  },
  "de-b1-u1-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Keuangan, Bank & Sperrkonto",
    "subtitle": "Kosakata rekening bank di Jerman, transfer SEPA, Sperrkonto mahasiswa, dan anggaran bulanan. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Klausa Relatif (Relativsätze: der / die / das / denen) sebelum latihan.",
    "items": [
      {
        "symbol": "der Beitrag",
        "reading": "/deːɐ̯ ˈbaɪ̯tʁaːk/",
        "meaning": "Iuran bulanan (mis. Rundfunkbeitrag)",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Beitrag"
      },
      {
        "symbol": "sparen",
        "reading": "/ˈʃpaːʁən/",
        "meaning": "Menabung / menghemat",
        "mnemonic": "Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "sparen"
      },
      {
        "symbol": "abheben",
        "reading": "/ˈapheːbn̩/",
        "meaning": "Menarik uang tunai",
        "mnemonic": "Cocok dipakai untuk konteks tarik tunai ATM dalam percakapan sehari-hari di Jerman.",
        "speakText": "abheben"
      },
      {
        "symbol": "überweisen",
        "reading": "/yːbɐˈvaɪ̯zn̩/",
        "meaning": "Mentransfer uang",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks kirim dana dalam percakapan sehari-hari di Jerman.",
        "speakText": "überweisen"
      },
      {
        "symbol": "kündigen",
        "reading": "/ˈkʏndɪɡn̩/",
        "meaning": "Mengakhiri kontrak / berhenti langganan",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks putus kontrak dalam percakapan sehari-hari di Jerman.",
        "speakText": "kündigen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-001",
      "title": "Klausa Relatif (Relativsätze: der / die / das / denen)",
      "formula": "[Kata Benda], + [Relativpronomen sesuai Gender & Kasus] + ... + [Verb di Akhir]",
      "formulaReading": "Der Kollege, dem ich geholfen habe, kommt aus Köln.",
      "explanation": "Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti relatif yang sesuai gender dan kasus klausa anak.",
      "examples": [
        {
          "jp": "Das ist das Unternehmen, bei dem ich mein Praktikum mache.",
          "reading": "/das ɪst das ʊntɐˈneːmən baɪ̯ deːm ɪç maɪ̯n ˈpʁaktikʊm ˈmaxə/",
          "id": "Itu adalah perusahaan tempat saya menjalani magang."
        },
        {
          "jp": "Die Kollegen, mit denen wir zusammenarbeiten, sind sehr hilfsbereit.",
          "reading": "/diː kɔˈleːɡn̩ mɪt ˈdeːnən viːɐ̯ tsuˈzamənˌaʁbaɪ̯tn̩/",
          "id": "Rekan-rekan kerja yang bekerja sama dengan kami sangat suka membantu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das ist die Stadt, in die ich seit zwei Jahren wohne.'; bentuk baku Jerman adalah 'Das ist die Stadt, in der ich seit zwei Jahren wohne.' — 'wohnen in' menunjukkan lokasi diam (Dativ); 'die Stadt' feminin dalam Dativ menjadi 'der'."
  },
  "de-b1-u2-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kehidupan Sosial, Budaya & Opini",
    "subtitle": "Kosakata menyampaikan opini, membahas budaya kerja-hidup (Feierabend), dan isu sosial harian. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Infinitiv mit zu & um .. zu / ohne .. zu / statt .. zu sebelum latihan.",
    "items": [
      {
        "symbol": "der Feierabend",
        "reading": "/deːɐ̯ ˈfaɪ̯ɐʔaːbn̩t/",
        "meaning": "Waktu santai seusai jam kerja",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Feierabend"
      },
      {
        "symbol": "die Mülltrennung",
        "reading": "/diː ˈmʏltʁɛnʊŋ/",
        "meaning": "Pemilahan sampah daur ulang",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Mülltrennung"
      },
      {
        "symbol": "die Ruhezeit",
        "reading": "/diː ˈʁuːətsaɪ̯t/",
        "meaning": "Jam tenang (malam & hari Minggu)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Ruhezeit"
      },
      {
        "symbol": "der Verein",
        "reading": "/deːɐ̯ fɛɐ̯ˈaɪ̯n/",
        "meaning": "Klub / perkumpulan sosial",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Verein"
      },
      {
        "symbol": "das Ehrenamt",
        "reading": "/das ˈeːʁənʔamt/",
        "meaning": "Kegiatan sukarela",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks relawan dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Ehrenamt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-002",
      "title": "Infinitiv mit zu & um ... zu / ohne ... zu / statt ... zu",
      "formula": "[Hauptsatz], + (um / ohne / statt) + ... + zu + [Infinitiv]",
      "formulaReading": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "explanation": "Menyatakan tujuan (um...zu), rencana/harapan (es ist wichtig, ... zu), atau pengecualian (ohne...zu) saat subjek sama.",
      "examples": [
        {
          "jp": "Es ist sinnvoll, alle Dokumente frühzeitig einzureichen.",
          "reading": "/ɛs ɪst ˈzɪnfɔl ˈalə dokuˈmɛntə ˈfʁyːtsaɪ̯tɪç ˈaɪ̯ntsuˌʁaɪ̯çn̩/",
          "id": "Masuk akal untuk menyerahkan semua dokumen sejak dini."
        },
        {
          "jp": "Sie lernt intensiv Deutsch, um die B1-Prüfung zu bestehen.",
          "reading": "/ziː lɛʁnt ɪntɛnˈziːf dɔɪ̯tʃ ʊm diː beːˈaɪ̯nsˌpʁyːfʊŋ tsu bəˈʃteːən/",
          "id": "Dia belajar bahasa Jerman secara intensif agar lulus ujian B1."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich rufe dich an, um zu besprechen das Projekt.'; bentuk baku Jerman adalah 'Ich rufe dich an, um das Projekt zu besprechen.' — Objek 'das Projekt' harus diletakkan sebelum 'zu + Infinitiv' di akhir klausa."
  },
  "de-b1-u2-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Infinitiv mit zu & um .. zu / ohne .. zu / st",
    "subtitle": "Kosakata menyampaikan opini, membahas budaya kerja-hidup (Feierabend), dan isu sosial harian. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Infinitiv mit zu & um .. zu / ohne .. zu / statt .. zu sebelum latihan.",
    "items": [
      {
        "symbol": "die Gleichberechtigung",
        "reading": "/diː ˈɡlaɪ̯çbəʁɛçtɪɡʊŋ/",
        "meaning": "Kesetaraan hak",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Gleichberechtigung"
      },
      {
        "symbol": "die Umwelt",
        "reading": "/diː ˈʊmvɛlt/",
        "meaning": "Lingkungan hidup",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Umwelt"
      },
      {
        "symbol": "der Klimaschutz",
        "reading": "/deːɐ̯ ˈkliːmaʃʊts/",
        "meaning": "Perlindungan iklim",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Klimaschutz"
      },
      {
        "symbol": "die Lebensqualität",
        "reading": "/diː ˈleːbn̩skvaliˌtɛːt/",
        "meaning": "Kualitas hidup",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Lebensqualität"
      },
      {
        "symbol": "die Gewohnheit",
        "reading": "/diː ɡəˈvoːnhaɪ̯t/",
        "meaning": "Kebiasaan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Gewohnheit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-002",
      "title": "Infinitiv mit zu & um ... zu / ohne ... zu / statt ... zu",
      "formula": "[Hauptsatz], + (um / ohne / statt) + ... + zu + [Infinitiv]",
      "formulaReading": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "explanation": "Menyatakan tujuan (um...zu), rencana/harapan (es ist wichtig, ... zu), atau pengecualian (ohne...zu) saat subjek sama.",
      "examples": [
        {
          "jp": "Es ist sinnvoll, alle Dokumente frühzeitig einzureichen.",
          "reading": "/ɛs ɪst ˈzɪnfɔl ˈalə dokuˈmɛntə ˈfʁyːtsaɪ̯tɪç ˈaɪ̯ntsuˌʁaɪ̯çn̩/",
          "id": "Masuk akal untuk menyerahkan semua dokumen sejak dini."
        },
        {
          "jp": "Sie lernt intensiv Deutsch, um die B1-Prüfung zu bestehen.",
          "reading": "/ziː lɛʁnt ɪntɛnˈziːf dɔɪ̯tʃ ʊm diː beːˈaɪ̯nsˌpʁyːfʊŋ tsu bəˈʃteːən/",
          "id": "Dia belajar bahasa Jerman secara intensif agar lulus ujian B1."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich rufe dich an, um zu besprechen das Projekt.'; bentuk baku Jerman adalah 'Ich rufe dich an, um das Projekt zu besprechen.' — Objek 'das Projekt' harus diletakkan sebelum 'zu + Infinitiv' di akhir klausa."
  },
  "de-b1-u2-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Kehidupan Sosial, Budaya & Opini",
    "subtitle": "Kosakata menyampaikan opini, membahas budaya kerja-hidup (Feierabend), dan isu sosial harian. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Infinitiv mit zu & um .. zu / ohne .. zu / statt .. zu sebelum latihan.",
    "items": [
      {
        "symbol": "die Rücksicht",
        "reading": "/diː ˈʁʏkzɪçt/",
        "meaning": "Tenggang rasa / perhatian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Rücksicht"
      },
      {
        "symbol": "akzeptieren",
        "reading": "/aktsɛpˈtiːʁən/",
        "meaning": "Menerima / menghargai",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "akzeptieren"
      },
      {
        "symbol": "diskutieren",
        "reading": "/dɪskuˈtiːʁən/",
        "meaning": "Berdiskusi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "diskutieren"
      },
      {
        "symbol": "überzeugen",
        "reading": "/yːbɐˈtsɔɪ̯ɡn̩/",
        "meaning": "Meyakinkan",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "überzeugen"
      },
      {
        "symbol": "nachhaltig",
        "reading": "/ˈnaːxhaltɪç/",
        "meaning": "Berkelanjutan (sustainable)",
        "mnemonic": "Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "nachhaltig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-002",
      "title": "Infinitiv mit zu & um ... zu / ohne ... zu / statt ... zu",
      "formula": "[Hauptsatz], + (um / ohne / statt) + ... + zu + [Infinitiv]",
      "formulaReading": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "explanation": "Menyatakan tujuan (um...zu), rencana/harapan (es ist wichtig, ... zu), atau pengecualian (ohne...zu) saat subjek sama.",
      "examples": [
        {
          "jp": "Es ist sinnvoll, alle Dokumente frühzeitig einzureichen.",
          "reading": "/ɛs ɪst ˈzɪnfɔl ˈalə dokuˈmɛntə ˈfʁyːtsaɪ̯tɪç ˈaɪ̯ntsuˌʁaɪ̯çn̩/",
          "id": "Masuk akal untuk menyerahkan semua dokumen sejak dini."
        },
        {
          "jp": "Sie lernt intensiv Deutsch, um die B1-Prüfung zu bestehen.",
          "reading": "/ziː lɛʁnt ɪntɛnˈziːf dɔɪ̯tʃ ʊm diː beːˈaɪ̯nsˌpʁyːfʊŋ tsu bəˈʃteːən/",
          "id": "Dia belajar bahasa Jerman secara intensif agar lulus ujian B1."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich rufe dich an, um zu besprechen das Projekt.'; bentuk baku Jerman adalah 'Ich rufe dich an, um das Projekt zu besprechen.' — Objek 'das Projekt' harus diletakkan sebelum 'zu + Infinitiv' di akhir klausa."
  },
  "de-b1-u3-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Rapat Kerja, Homeoffice & Tim",
    "subtitle": "Kosakata kolaborasi proyek, kerja jarak jauh (Homeoffice), dan koordinasi tim di perusahaan Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kalimat Pasif (Vorgangspassiv: werden + Partizip II) sebelum latihan.",
    "items": [
      {
        "symbol": "das Homeoffice",
        "reading": "/das ˈhoːmʔɔfɪs/",
        "meaning": "Kerja dari rumah (remote)",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "das Homeoffice"
      },
      {
        "symbol": "die Tagesordnung",
        "reading": "/diː ˈtaːɡəsʔɔʁdnʊŋ/",
        "meaning": "Agenda rapat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Tagesordnung"
      },
      {
        "symbol": "das Protokoll",
        "reading": "/das pʁotoˈkɔl/",
        "meaning": "Notulen rapat",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "das Protokoll"
      },
      {
        "symbol": "die Aufgabe",
        "reading": "/diː ˈaʊ̯fɡaːbə/",
        "meaning": "Tugas / tanggung jawab",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Aufgabe"
      },
      {
        "symbol": "die Verantwortung",
        "reading": "/diː fɛɐ̯ˈantvɔʁtʊŋ/",
        "meaning": "Tanggung jawab",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Verantwortung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-003",
      "title": "Kalimat Pasif (Vorgangspassiv: werden + Partizip II)",
      "formula": "Präsens: [werden] + ... + [Partizip II] | Präteritum: [wurden] + ... + [Partizip II]",
      "formulaReading": "Der Antrag wird geprüft (/vɪʁt ɡəˈpʁyːft/) • Das Haus wurde gebaut.",
      "explanation": "Menyoroti proses atau hasil tindakan secara objektif dalam laporan, prosedur resmi, dan berita.",
      "examples": [
        {
          "jp": "Alle Bewerbungen werden innerhalb von zwei Wochen geprüft.",
          "reading": "/ˈalə bəˈvɛʁbʊŋən ˈveːɐ̯dn̩ ˈɪnɐhalp fɔn tsvaɪ̯ ˈvɔxn̩ ɡəˈpʁyːft/",
          "id": "Semua lamaran diperiksa dalam waktu dua minggu."
        },
        {
          "jp": "Das neue Forschungszentrum wurde letztes Jahr eröffnet.",
          "reading": "/das ˈnɔɪ̯ə ˈfɔʁʃʊŋsˌtsɛntʁʊm ˈvʊʁdə ˈlɛtstəs jaːɐ̯ ɛɐ̯ˈœfnət/",
          "id": "Pusat riset baru tersebut diresmikan tahun lalu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die E-Mail ist gestern von der Firma geschickt.'; bentuk baku Jerman adalah 'Die E-Mail wurde gestern von der Firma geschickt.' — Untuk menyatakan proses tindakan yang terjadi kemarin, gunakan Vorgangspassiv Präteritum 'wurde + Partizip II'."
  },
  "de-b1-u3-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kalimat Pasif (Vorgangspassiv: werden + Partizi)",
    "subtitle": "Kosakata kolaborasi proyek, kerja jarak jauh (Homeoffice), dan koordinasi tim di perusahaan Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kalimat Pasif (Vorgangspassiv: werden + Partizip II) sebelum latihan.",
    "items": [
      {
        "symbol": "der Zeitplan",
        "reading": "/deːɐ̯ ˈtsaɪ̯tplaːn/",
        "meaning": "Jadwal / lini masa proyek",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Zeitplan"
      },
      {
        "symbol": "die Zusammenarbeit",
        "reading": "/diː tsuˈzamənˌaʁbaɪ̯t/",
        "meaning": "Kerja sama",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Zusammenarbeit"
      },
      {
        "symbol": "die Lösung",
        "reading": "/diː ˈløːzʊŋ/",
        "meaning": "Solusi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Lösung"
      },
      {
        "symbol": "der Vorschlag",
        "reading": "/deːɐ̯ ˈfoːɐ̯ʃlaːk/",
        "meaning": "Usulan / saran",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Vorschlag"
      },
      {
        "symbol": "die Entscheidung",
        "reading": "/diː ɛntˈʃaɪ̯dʊŋ/",
        "meaning": "Keputusan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Entscheidung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-003",
      "title": "Kalimat Pasif (Vorgangspassiv: werden + Partizip II)",
      "formula": "Präsens: [werden] + ... + [Partizip II] | Präteritum: [wurden] + ... + [Partizip II]",
      "formulaReading": "Der Antrag wird geprüft (/vɪʁt ɡəˈpʁyːft/) • Das Haus wurde gebaut.",
      "explanation": "Menyoroti proses atau hasil tindakan secara objektif dalam laporan, prosedur resmi, dan berita.",
      "examples": [
        {
          "jp": "Alle Bewerbungen werden innerhalb von zwei Wochen geprüft.",
          "reading": "/ˈalə bəˈvɛʁbʊŋən ˈveːɐ̯dn̩ ˈɪnɐhalp fɔn tsvaɪ̯ ˈvɔxn̩ ɡəˈpʁyːft/",
          "id": "Semua lamaran diperiksa dalam waktu dua minggu."
        },
        {
          "jp": "Das neue Forschungszentrum wurde letztes Jahr eröffnet.",
          "reading": "/das ˈnɔɪ̯ə ˈfɔʁʃʊŋsˌtsɛntʁʊm ˈvʊʁdə ˈlɛtstəs jaːɐ̯ ɛɐ̯ˈœfnət/",
          "id": "Pusat riset baru tersebut diresmikan tahun lalu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die E-Mail ist gestern von der Firma geschickt.'; bentuk baku Jerman adalah 'Die E-Mail wurde gestern von der Firma geschickt.' — Untuk menyatakan proses tindakan yang terjadi kemarin, gunakan Vorgangspassiv Präteritum 'wurde + Partizip II'."
  },
  "de-b1-u3-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Rapat Kerja, Homeoffice & Tim",
    "subtitle": "Kosakata kolaborasi proyek, kerja jarak jauh (Homeoffice), dan koordinasi tim di perusahaan Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kalimat Pasif (Vorgangspassiv: werden + Partizip II) sebelum latihan.",
    "items": [
      {
        "symbol": "vereinbaren",
        "reading": "/fɛɐ̯ˈaɪ̯nbaːʁən/",
        "meaning": "Menyepakati (jadwal/kontrak)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "vereinbaren"
      },
      {
        "symbol": "organisieren",
        "reading": "/ɔʁɡaniˈziːʁən/",
        "meaning": "Mengorganisasi / mengatur",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "organisieren"
      },
      {
        "symbol": "präsentieren",
        "reading": "/pʁɛzɛnˈtiːʁən/",
        "meaning": "Mempresentasikan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks memaparkan dalam percakapan sehari-hari di Jerman.",
        "speakText": "präsentieren"
      },
      {
        "symbol": "klären",
        "reading": "/ˈklɛːʁən/",
        "meaning": "Mengklarifikasi / membereskan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks memperjelas dalam percakapan sehari-hari di Jerman.",
        "speakText": "klären"
      },
      {
        "symbol": "effizient",
        "reading": "/ɛfiˈtsi̯ɛnt/",
        "meaning": "Efisien",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "effizient"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-003",
      "title": "Kalimat Pasif (Vorgangspassiv: werden + Partizip II)",
      "formula": "Präsens: [werden] + ... + [Partizip II] | Präteritum: [wurden] + ... + [Partizip II]",
      "formulaReading": "Der Antrag wird geprüft (/vɪʁt ɡəˈpʁyːft/) • Das Haus wurde gebaut.",
      "explanation": "Menyoroti proses atau hasil tindakan secara objektif dalam laporan, prosedur resmi, dan berita.",
      "examples": [
        {
          "jp": "Alle Bewerbungen werden innerhalb von zwei Wochen geprüft.",
          "reading": "/ˈalə bəˈvɛʁbʊŋən ˈveːɐ̯dn̩ ˈɪnɐhalp fɔn tsvaɪ̯ ˈvɔxn̩ ɡəˈpʁyːft/",
          "id": "Semua lamaran diperiksa dalam waktu dua minggu."
        },
        {
          "jp": "Das neue Forschungszentrum wurde letztes Jahr eröffnet.",
          "reading": "/das ˈnɔɪ̯ə ˈfɔʁʃʊŋsˌtsɛntʁʊm ˈvʊʁdə ˈlɛtstəs jaːɐ̯ ɛɐ̯ˈœfnət/",
          "id": "Pusat riset baru tersebut diresmikan tahun lalu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die E-Mail ist gestern von der Firma geschickt.'; bentuk baku Jerman adalah 'Die E-Mail wurde gestern von der Firma geschickt.' — Untuk menyatakan proses tindakan yang terjadi kemarin, gunakan Vorgangspassiv Präteritum 'wurde + Partizip II'."
  },
  "de-b1-u4-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Wawancara Kerja & Karier Jerman",
    "subtitle": "Kosakata menjawab HRD Jerman, membahas kualifikasi, dan merencanakan pengembangan karier. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjungsi Kontras & Konsesi: obwohl vs. trotzdem sebelum latihan.",
    "items": [
      {
        "symbol": "die Qualifikation",
        "reading": "/diː kvalifikaˈtsi̯oːn/",
        "meaning": "Kualifikasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Qualifikation"
      },
      {
        "symbol": "die Weiterbildung",
        "reading": "/diː ˈvaɪ̯tɐbɪldʊŋ/",
        "meaning": "Pelatihan pengembangan profesional",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Weiterbildung"
      },
      {
        "symbol": "die Beförderung",
        "reading": "/diː bəˈfœʁdəʁʊŋ/",
        "meaning": "Promosi jabatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Beförderung"
      },
      {
        "symbol": "der Arbeitsvertrag",
        "reading": "/deːɐ̯ ˈaʁbaɪ̯tsfɛɐ̯ˌtʁaːk/",
        "meaning": "Kontrak kerja",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Arbeitsvertrag"
      },
      {
        "symbol": "die Kündigungsfrist",
        "reading": "/diː ˈkʏndɪɡʊŋsfʁɪst/",
        "meaning": "Masa pemberitahuan pengunduran diri",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Kündigungsfrist"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-004",
      "title": "Konjungsi Kontras & Konsesi: obwohl vs. trotzdem",
      "formula": "obwohl (Nebensatz: Verb di akhir) | trotzdem (Hauptsatz: Verb di Posisi 2)",
      "formulaReading": "Obwohl es regnet, gehen wir spazieren. • Es regnet; trotzdem gehen wir.",
      "explanation": "Menghubungkan dua fakta yang bertentangan dengan tepat membedakan struktur anak kalimat vs. kata keterangan.",
      "examples": [
        {
          "jp": "Obwohl der Kurs anspruchsvoll ist, macht er mir großen Spaß.",
          "reading": "/ɔpˈvoːl deːɐ̯ kʊʁs ˈanʃpʁʊxsfɔl ɪst maxt eːɐ̯ miːɐ̯ ˈɡʁoːsn̩ ʃpaːs/",
          "id": "Meskipun kursusnya menantang, saya sangat menikmatinya."
        },
        {
          "jp": "Der Zug hatte Verspätung; trotzdem erreichte ich den Termin pünktlich.",
          "reading": "/ˈtʁɔtsdeːm ɛɐ̯ˈʁaɪ̯çtə ɪç deːn tɛʁˈmiːn ˈpʏŋktlɪç/",
          "id": "Keretanya terlambat; meski demikian saya tiba tepat waktu untuk janji itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Es war sehr kalt, trotzdem wir sind gelaufen.'; bentuk baku Jerman adalah 'Es war sehr kalt; trotzdem sind wir gelaufen.' — 'trotzdem' mengisi Posisi 1 kalimat utama, sehingga kata kerja 'sind' wajib di Posisi 2 sebelum 'wir'."
  },
  "de-b1-u4-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Konjungsi Kontras & Konsesi: obwohl vs. trotzdem",
    "subtitle": "Kosakata menjawab HRD Jerman, membahas kualifikasi, dan merencanakan pengembangan karier. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjungsi Kontras & Konsesi: obwohl vs. trotzdem sebelum latihan.",
    "items": [
      {
        "symbol": "das Arbeitszeugnis",
        "reading": "/das ˈaʁbaɪ̯tsˌtsɔɪ̯knɪs/",
        "meaning": "Surat penilaian kerja resmi",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "das Arbeitszeugnis"
      },
      {
        "symbol": "die Gehaltsvorstellung",
        "reading": "/diː ɡəˈhaltsˌfoːɐ̯ʃtɛlʊŋ/",
        "meaning": "Ekspektasi gaji",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Gehaltsvorstellung"
      },
      {
        "symbol": "die Teamfähigkeit",
        "reading": "/diː ˈtiːmfɛːɪçkaɪ̯t/",
        "meaning": "Kemampuan bekerja dalam tim",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Teamfähigkeit"
      },
      {
        "symbol": "die Eigeninitiative",
        "reading": "/diː ˈaɪ̯ɡn̩initsiaˌtiːvə/",
        "meaning": "Inisiatif mandiri",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Eigeninitiative"
      },
      {
        "symbol": "der Lebensabschnitt",
        "reading": "/deːɐ̯ ˈleːbn̩sʔapʃnɪt/",
        "meaning": "Tahap kehidupan / karier",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Lebensabschnitt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-004",
      "title": "Konjungsi Kontras & Konsesi: obwohl vs. trotzdem",
      "formula": "obwohl (Nebensatz: Verb di akhir) | trotzdem (Hauptsatz: Verb di Posisi 2)",
      "formulaReading": "Obwohl es regnet, gehen wir spazieren. • Es regnet; trotzdem gehen wir.",
      "explanation": "Menghubungkan dua fakta yang bertentangan dengan tepat membedakan struktur anak kalimat vs. kata keterangan.",
      "examples": [
        {
          "jp": "Obwohl der Kurs anspruchsvoll ist, macht er mir großen Spaß.",
          "reading": "/ɔpˈvoːl deːɐ̯ kʊʁs ˈanʃpʁʊxsfɔl ɪst maxt eːɐ̯ miːɐ̯ ˈɡʁoːsn̩ ʃpaːs/",
          "id": "Meskipun kursusnya menantang, saya sangat menikmatinya."
        },
        {
          "jp": "Der Zug hatte Verspätung; trotzdem erreichte ich den Termin pünktlich.",
          "reading": "/ˈtʁɔtsdeːm ɛɐ̯ˈʁaɪ̯çtə ɪç deːn tɛʁˈmiːn ˈpʏŋktlɪç/",
          "id": "Keretanya terlambat; meski demikian saya tiba tepat waktu untuk janji itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Es war sehr kalt, trotzdem wir sind gelaufen.'; bentuk baku Jerman adalah 'Es war sehr kalt; trotzdem sind wir gelaufen.' — 'trotzdem' mengisi Posisi 1 kalimat utama, sehingga kata kerja 'sind' wajib di Posisi 2 sebelum 'wir'."
  },
  "de-b1-u4-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Wawancara Kerja & Karier Jerman",
    "subtitle": "Kosakata menjawab HRD Jerman, membahas kualifikasi, dan merencanakan pengembangan karier. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjungsi Kontras & Konsesi: obwohl vs. trotzdem sebelum latihan.",
    "items": [
      {
        "symbol": "die Herausforderung",
        "reading": "/diː hɛˈʁaʊ̯sfɔʁdəʁʊŋ/",
        "meaning": "Tantangan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Herausforderung"
      },
      {
        "symbol": "das Ziel",
        "reading": "/das tsiːl/",
        "meaning": "Tujuan / target",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "das Ziel"
      },
      {
        "symbol": "erreichen",
        "reading": "/ɛɐ̯ˈʁaɪ̯çn̩/",
        "meaning": "Mencapai",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks mencapai target dalam percakapan sehari-hari di Jerman.",
        "speakText": "erreichen"
      },
      {
        "symbol": "leiten",
        "reading": "/ˈlaɪ̯tn̩/",
        "meaning": "Memimpin / mengelola",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks memimpin tim dalam percakapan sehari-hari di Jerman.",
        "speakText": "leiten"
      },
      {
        "symbol": "motiviert",
        "reading": "/motiˈviːɐ̯t/",
        "meaning": "Termotivasi tinggi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Cocok dipakai untuk konteks bersemangat dalam percakapan sehari-hari di Jerman.",
        "speakText": "motiviert"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-004",
      "title": "Konjungsi Kontras & Konsesi: obwohl vs. trotzdem",
      "formula": "obwohl (Nebensatz: Verb di akhir) | trotzdem (Hauptsatz: Verb di Posisi 2)",
      "formulaReading": "Obwohl es regnet, gehen wir spazieren. • Es regnet; trotzdem gehen wir.",
      "explanation": "Menghubungkan dua fakta yang bertentangan dengan tepat membedakan struktur anak kalimat vs. kata keterangan.",
      "examples": [
        {
          "jp": "Obwohl der Kurs anspruchsvoll ist, macht er mir großen Spaß.",
          "reading": "/ɔpˈvoːl deːɐ̯ kʊʁs ˈanʃpʁʊxsfɔl ɪst maxt eːɐ̯ miːɐ̯ ˈɡʁoːsn̩ ʃpaːs/",
          "id": "Meskipun kursusnya menantang, saya sangat menikmatinya."
        },
        {
          "jp": "Der Zug hatte Verspätung; trotzdem erreichte ich den Termin pünktlich.",
          "reading": "/ˈtʁɔtsdeːm ɛɐ̯ˈʁaɪ̯çtə ɪç deːn tɛʁˈmiːn ˈpʏŋktlɪç/",
          "id": "Keretanya terlambat; meski demikian saya tiba tepat waktu untuk janji itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Es war sehr kalt, trotzdem wir sind gelaufen.'; bentuk baku Jerman adalah 'Es war sehr kalt; trotzdem sind wir gelaufen.' — 'trotzdem' mengisi Posisi 1 kalimat utama, sehingga kata kerja 'sind' wajib di Posisi 2 sebelum 'wir'."
  },
  "de-b1-u5-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Presentasi & Grafik Data",
    "subtitle": "Kosakata memaparkan slide, menjelaskan tren naik-turun, dan membuka sesi tanya jawab. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als) sebelum latihan.",
    "items": [
      {
        "symbol": "die Grafik",
        "reading": "/diː ˈɡʁaːfɪk/",
        "meaning": "Grafik / diagram",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Grafik"
      },
      {
        "symbol": "die Statistik",
        "reading": "/diː ʃtaˈtɪstɪk/",
        "meaning": "Statistik",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Statistik"
      },
      {
        "symbol": "der Anteil",
        "reading": "/deːɐ̯ ˈantaɪ̯l/",
        "meaning": "Porsi / persentase bagian",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Anteil"
      },
      {
        "symbol": "die Mehrheit",
        "reading": "/diː ˈmeːɐ̯haɪ̯t/",
        "meaning": "Mayoritas",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Mehrheit"
      },
      {
        "symbol": "die Minderheit",
        "reading": "/diː ˈmɪndɐhaɪ̯t/",
        "meaning": "Minoritas",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Minderheit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-005",
      "title": "Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als)",
      "formula": "nachdem + [Plusquamperfekt: hatte/war + Partizip II], + [Präteritum / Perfekt]",
      "formulaReading": "Nachdem ich das Studium beendet hatte, zog ich nach Berlin.",
      "explanation": "Menunjukkan satu peristiwa masa lalu terjadi lebih dahulu sebelum peristiwa masa lalu lainnya.",
      "examples": [
        {
          "jp": "Nachdem sie die Unterlagen geprüft hatte, schickte sie die Zusage.",
          "reading": "/naːxˈdeːm ziː diː ˈʊntɐlaːɡn̩ ɡəˈpʁyːft ˈhatə/",
          "id": "Setelah dia memeriksa berkas-berkas itu, dia mengirimkan surat penerimaan."
        },
        {
          "jp": "Als ich 2024 nach Deutschland kam, sprach ich erst A2.",
          "reading": "/als ɪç naːx ˈdɔɪ̯tʃlant kaːm ʃpʁaːx ɪç eːɐ̯st aːˈtsvaɪ̯/",
          "id": "Ketika saya datang ke Jerman pada 2024, saya baru berbahasa A2."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich zum ersten Mal in Berlin war, war es Winter.'; bentuk baku Jerman adalah 'Als ich zum ersten Mal in Berlin war, war es Winter.' — Kejadian 'pertama kali' terjadi sekali di masa lampau, sehingga wajib memakai 'Als', bukan 'Wenn'."
  },
  "de-b1-u5-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Plusquamperfekt & Urutan Waktu Lampau (nachdem)",
    "subtitle": "Kosakata memaparkan slide, menjelaskan tren naik-turun, dan membuka sesi tanya jawab. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als) sebelum latihan.",
    "items": [
      {
        "symbol": "der Durchschnitt",
        "reading": "/deːɐ̯ ˈdʊʁçʃnɪt/",
        "meaning": "Rata-rata",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Durchschnitt"
      },
      {
        "symbol": "die Entwicklung",
        "reading": "/diː ɛntˈvɪklʊŋ/",
        "meaning": "Perkembangan / tren",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Entwicklung"
      },
      {
        "symbol": "das Ergebnis",
        "reading": "/das ɛɐ̯ˈɡeːpnɪs/",
        "meaning": "Hasil / temuan",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "das Ergebnis"
      },
      {
        "symbol": "die Zusammenfassung",
        "reading": "/diː tsuˈzamənˌfasʊŋ/",
        "meaning": "Ringkasan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Zusammenfassung"
      },
      {
        "symbol": "steigen",
        "reading": "/ˈʃtaɪ̯ɡn̩/",
        "meaning": "Meningkat / naik",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks ist gestiegen dalam percakapan sehari-hari di Jerman.",
        "speakText": "steigen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-005",
      "title": "Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als)",
      "formula": "nachdem + [Plusquamperfekt: hatte/war + Partizip II], + [Präteritum / Perfekt]",
      "formulaReading": "Nachdem ich das Studium beendet hatte, zog ich nach Berlin.",
      "explanation": "Menunjukkan satu peristiwa masa lalu terjadi lebih dahulu sebelum peristiwa masa lalu lainnya.",
      "examples": [
        {
          "jp": "Nachdem sie die Unterlagen geprüft hatte, schickte sie die Zusage.",
          "reading": "/naːxˈdeːm ziː diː ˈʊntɐlaːɡn̩ ɡəˈpʁyːft ˈhatə/",
          "id": "Setelah dia memeriksa berkas-berkas itu, dia mengirimkan surat penerimaan."
        },
        {
          "jp": "Als ich 2024 nach Deutschland kam, sprach ich erst A2.",
          "reading": "/als ɪç naːx ˈdɔɪ̯tʃlant kaːm ʃpʁaːx ɪç eːɐ̯st aːˈtsvaɪ̯/",
          "id": "Ketika saya datang ke Jerman pada 2024, saya baru berbahasa A2."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich zum ersten Mal in Berlin war, war es Winter.'; bentuk baku Jerman adalah 'Als ich zum ersten Mal in Berlin war, war es Winter.' — Kejadian 'pertama kali' terjadi sekali di masa lampau, sehingga wajib memakai 'Als', bukan 'Wenn'."
  },
  "de-b1-u5-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Presentasi & Grafik Data",
    "subtitle": "Kosakata memaparkan slide, menjelaskan tren naik-turun, dan membuka sesi tanya jawab. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als) sebelum latihan.",
    "items": [
      {
        "symbol": "sinken",
        "reading": "/ˈzɪŋkn̩/",
        "meaning": "Menurun / turun",
        "mnemonic": "Cocok dipakai untuk konteks ist gesunken dalam percakapan sehari-hari di Jerman.",
        "speakText": "sinken"
      },
      {
        "symbol": "verdoppeln",
        "reading": "/fɛɐ̯ˈdɔpl̩n/",
        "meaning": "Berlipat ganda",
        "mnemonic": "Cocok dipakai untuk konteks 2x lipat dalam percakapan sehari-hari di Jerman.",
        "speakText": "verdoppeln"
      },
      {
        "symbol": "bleiben",
        "reading": "/ˈblaɪ̯bn̩/",
        "meaning": "Tetap bertahan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks stabil bleiben dalam percakapan sehari-hari di Jerman.",
        "speakText": "bleiben"
      },
      {
        "symbol": "deutlich",
        "reading": "/ˈdɔɪ̯tlɪç/",
        "meaning": "Jelas / signifikan",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "deutlich"
      },
      {
        "symbol": "im Vergleich zu",
        "reading": "/ɪm fɛɐ̯ˈɡlaɪ̯ç tsu/",
        "meaning": "Dibandingkan dengan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks perbandingan dalam percakapan sehari-hari di Jerman.",
        "speakText": "im Vergleich zu"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-005",
      "title": "Plusquamperfekt & Urutan Waktu Lampau (nachdem / bevor / als)",
      "formula": "nachdem + [Plusquamperfekt: hatte/war + Partizip II], + [Präteritum / Perfekt]",
      "formulaReading": "Nachdem ich das Studium beendet hatte, zog ich nach Berlin.",
      "explanation": "Menunjukkan satu peristiwa masa lalu terjadi lebih dahulu sebelum peristiwa masa lalu lainnya.",
      "examples": [
        {
          "jp": "Nachdem sie die Unterlagen geprüft hatte, schickte sie die Zusage.",
          "reading": "/naːxˈdeːm ziː diː ˈʊntɐlaːɡn̩ ɡəˈpʁyːft ˈhatə/",
          "id": "Setelah dia memeriksa berkas-berkas itu, dia mengirimkan surat penerimaan."
        },
        {
          "jp": "Als ich 2024 nach Deutschland kam, sprach ich erst A2.",
          "reading": "/als ɪç naːx ˈdɔɪ̯tʃlant kaːm ʃpʁaːx ɪç eːɐ̯st aːˈtsvaɪ̯/",
          "id": "Ketika saya datang ke Jerman pada 2024, saya baru berbahasa A2."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich zum ersten Mal in Berlin war, war es Winter.'; bentuk baku Jerman adalah 'Als ich zum ersten Mal in Berlin war, war es Winter.' — Kejadian 'pertama kali' terjadi sekali di masa lampau, sehingga wajib memakai 'Als', bukan 'Wenn'."
  },
  "de-b1-u6-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Verba Prefiks Kerja & Kolaborasi",
    "subtitle": "Kata kerja berawalan (be-, ver-, er-, ab-, ein-) yang sangat produktif di dunia kerja Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb sebelum latihan.",
    "items": [
      {
        "symbol": "einreichen",
        "reading": "/ˈaɪ̯nʁaɪ̯çn̩/",
        "meaning": "Menyerahkan / mengajukan (dokumen)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks menyerahkan berkas dalam percakapan sehari-hari di Jerman.",
        "speakText": "einreichen"
      },
      {
        "symbol": "überprüfen",
        "reading": "/yːbɐˈpʁyːfn̩/",
        "meaning": "Memeriksa / memverifikasi",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks memeriksa ulang dalam percakapan sehari-hari di Jerman.",
        "speakText": "überprüfen"
      },
      {
        "symbol": "vorbereiten",
        "reading": "/ˈfoːɐ̯bəʁaɪ̯tn̩/",
        "meaning": "Mempersiapkan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks menyiapkan dalam percakapan sehari-hari di Jerman.",
        "speakText": "vorbereiten"
      },
      {
        "symbol": "durchführen",
        "reading": "/ˈdʊʁçfyːʁən/",
        "meaning": "Melaksanakan (proyek/survei)",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "durchführen"
      },
      {
        "symbol": "abschließen",
        "reading": "/ˈapʃliːsn̩/",
        "meaning": "Menyelesaikan / menutup kontrak",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Cocok dipakai untuk konteks menuntaskan dalam percakapan sehari-hari di Jerman.",
        "speakText": "abschließen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-006",
      "title": "Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb",
      "formula": "Mask/Netral: des (+ -(e)s di nomina) • Feminin/Plural: der",
      "formulaReading": "wegen des Wetters (/ˈveːɡn̩ dɛs ˈvɛtɐs/) • trotz der Verspätung",
      "explanation": "Menyatakan kepemilikan formal dan menguasai 4 preposisi utama Genitiv yang sangat sering muncul di teks B1–C1.",
      "examples": [
        {
          "jp": "Wegen des starken Regens fiel der Zug leider aus.",
          "reading": "/ˈveːɡn̩ dɛs ˈʃtaʁkn̩ ˈʁeːɡn̩s fiːl deːɐ̯ tsuːk ˈlaɪ̯dɐ aʊ̯s/",
          "id": "Karena hujan lebat, kereta tersebut sayangnya dibatalkan."
        },
        {
          "jp": "Während der Vorlesung machen die Studierenden Notizen.",
          "reading": "/ˈvɛːʁənt deːɐ̯ ˈfoːɐ̯leːzʊŋ ˈmaxn̩ diː ʃtuˈdiːʁəndn̩ noˈtiːtsn̩/",
          "id": "Selama kuliah berlangsung, para mahasiswa mencatat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Trotz dem schlechten Wetter gehen wir wandern.'; bentuk baku Jerman adalah 'Trotz des schlechten Wetters gehen wir wandern.' — Dalam bahasa Jerman tertulis baku (ujian Goethe/akademik), 'trotz' menuntut kasus Genitiv ('des schlechten Wetters')."
  },
  "de-b1-u6-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Kasus Genitiv & Preposisi wegen, trotz, während",
    "subtitle": "Kata kerja berawalan (be-, ver-, er-, ab-, ein-) yang sangat produktif di dunia kerja Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb sebelum latihan.",
    "items": [
      {
        "symbol": "beantragen",
        "reading": "/bəˈantʁaːɡn̩/",
        "meaning": "Mengajukan permohonan (visa/beasiswa)",
        "mnemonic": "Cocok dipakai untuk konteks mengajukan resmi dalam percakapan sehari-hari di Jerman.",
        "speakText": "beantragen"
      },
      {
        "symbol": "genehmigen",
        "reading": "/ɡəˈneːmɪɡn̩/",
        "meaning": "Menyetujui / mengesahkan",
        "mnemonic": "Cocok dipakai untuk konteks menyetujui resmi dalam percakapan sehari-hari di Jerman.",
        "speakText": "genehmigen"
      },
      {
        "symbol": "ablehnen",
        "reading": "/ˈapleːnən/",
        "meaning": "Menolak (usulan/lamaran)",
        "mnemonic": "Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "ablehnen"
      },
      {
        "symbol": "vorschlagen",
        "reading": "/ˈfoːɐ̯ʃlaːɡn̩/",
        "meaning": "Mengusulkan",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "vorschlagen"
      },
      {
        "symbol": "umsetzen",
        "reading": "/ˈʊmzɛtsn̩/",
        "meaning": "Mengimplementasikan",
        "mnemonic": "Cocok dipakai untuk konteks mengeksekusi dalam percakapan sehari-hari di Jerman.",
        "speakText": "umsetzen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-006",
      "title": "Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb",
      "formula": "Mask/Netral: des (+ -(e)s di nomina) • Feminin/Plural: der",
      "formulaReading": "wegen des Wetters (/ˈveːɡn̩ dɛs ˈvɛtɐs/) • trotz der Verspätung",
      "explanation": "Menyatakan kepemilikan formal dan menguasai 4 preposisi utama Genitiv yang sangat sering muncul di teks B1–C1.",
      "examples": [
        {
          "jp": "Wegen des starken Regens fiel der Zug leider aus.",
          "reading": "/ˈveːɡn̩ dɛs ˈʃtaʁkn̩ ˈʁeːɡn̩s fiːl deːɐ̯ tsuːk ˈlaɪ̯dɐ aʊ̯s/",
          "id": "Karena hujan lebat, kereta tersebut sayangnya dibatalkan."
        },
        {
          "jp": "Während der Vorlesung machen die Studierenden Notizen.",
          "reading": "/ˈvɛːʁənt deːɐ̯ ˈfoːɐ̯leːzʊŋ ˈmaxn̩ diː ʃtuˈdiːʁəndn̩ noˈtiːtsn̩/",
          "id": "Selama kuliah berlangsung, para mahasiswa mencatat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Trotz dem schlechten Wetter gehen wir wandern.'; bentuk baku Jerman adalah 'Trotz des schlechten Wetters gehen wir wandern.' — Dalam bahasa Jerman tertulis baku (ujian Goethe/akademik), 'trotz' menuntut kasus Genitiv ('des schlechten Wetters')."
  },
  "de-b1-u6-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Verba Prefiks Kerja & Kolaborasi",
    "subtitle": "Kata kerja berawalan (be-, ver-, er-, ab-, ein-) yang sangat produktif di dunia kerja Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb sebelum latihan.",
    "items": [
      {
        "symbol": "vermeiden",
        "reading": "/fɛɐ̯ˈmaɪ̯dn̩/",
        "meaning": "Menghindari (kesalahan)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "vermeiden"
      },
      {
        "symbol": "verbessern",
        "reading": "/fɛɐ̯ˈbɛsɐn/",
        "meaning": "Memperbaiki / meningkatkan",
        "mnemonic": "Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "verbessern"
      },
      {
        "symbol": "unterstützen",
        "reading": "/ʊntɐˈʃtʏtsn̩/",
        "meaning": "Mendukung",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "unterstützen"
      },
      {
        "symbol": "berichten",
        "reading": "/bəˈʁɪçtn̩/",
        "meaning": "Melaporkan",
        "mnemonic": "Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "berichten"
      },
      {
        "symbol": "zusammenfassen",
        "reading": "/tsuˈzamənˌfasn̩/",
        "meaning": "Merangkum",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "zusammenfassen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-006",
      "title": "Kasus Genitiv & Preposisi wegen, trotz, während, innerhalb",
      "formula": "Mask/Netral: des (+ -(e)s di nomina) • Feminin/Plural: der",
      "formulaReading": "wegen des Wetters (/ˈveːɡn̩ dɛs ˈvɛtɐs/) • trotz der Verspätung",
      "explanation": "Menyatakan kepemilikan formal dan menguasai 4 preposisi utama Genitiv yang sangat sering muncul di teks B1–C1.",
      "examples": [
        {
          "jp": "Wegen des starken Regens fiel der Zug leider aus.",
          "reading": "/ˈveːɡn̩ dɛs ˈʃtaʁkn̩ ˈʁeːɡn̩s fiːl deːɐ̯ tsuːk ˈlaɪ̯dɐ aʊ̯s/",
          "id": "Karena hujan lebat, kereta tersebut sayangnya dibatalkan."
        },
        {
          "jp": "Während der Vorlesung machen die Studierenden Notizen.",
          "reading": "/ˈvɛːʁənt deːɐ̯ ˈfoːɐ̯leːzʊŋ ˈmaxn̩ diː ʃtuˈdiːʁəndn̩ noˈtiːtsn̩/",
          "id": "Selama kuliah berlangsung, para mahasiswa mencatat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Trotz dem schlechten Wetter gehen wir wandern.'; bentuk baku Jerman adalah 'Trotz des schlechten Wetters gehen wir wandern.' — Dalam bahasa Jerman tertulis baku (ujian Goethe/akademik), 'trotz' menuntut kasus Genitiv ('des schlechten Wetters')."
  },
  "de-b1-u7-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Partikel Modal & Idiom Harian",
    "subtitle": "Idiom populer dan frasa berpartikel modal yang sering terdengar di kantor dan kampus Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjungsi Berpasangan (Zweiteilige Konnektoren: sowohl .. als auch, weder .. noch) sebelum latihan.",
    "items": [
      {
        "symbol": "auf den Punkt bringen",
        "reading": "/aʊ̯f deːn pʊŋkt ˈbʁɪŋən/",
        "meaning": "Menyampaikan tepat ke pokok masalah",
        "mnemonic": "Cocok dipakai untuk konteks langsung inti dalam percakapan sehari-hari di Jerman.",
        "speakText": "auf den Punkt bringen"
      },
      {
        "symbol": "im Großen und Ganzen",
        "reading": "/ɪm ˈɡʁoːsn̩ ʊnt ˈɡantsn̩/",
        "meaning": "Secara garis besar",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "im Großen und Ganzen"
      },
      {
        "symbol": "keine Ahnung haben",
        "reading": "/ˈkaɪ̯nə ˈaːnʊŋ ˈhaːbn̩/",
        "meaning": "Sama sekali tidak tahu",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks santai dalam percakapan sehari-hari di Jerman.",
        "speakText": "keine Ahnung haben"
      },
      {
        "symbol": "Bescheid wissen",
        "reading": "/bəˈʃaɪ̯t ˈvɪsn̩/",
        "meaning": "Sudah mengetahui / paham situasinya",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks sudah paham dalam percakapan sehari-hari di Jerman.",
        "speakText": "Bescheid wissen"
      },
      {
        "symbol": "auf dem Laufenden bleiben",
        "reading": "/aʊ̯f deːm ˈlaʊ̯fn̩dn̩ ˈblaɪ̯bn̩/",
        "meaning": "Tetap mengikuti perkembangan terbaru",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks up-to-date dalam percakapan sehari-hari di Jerman.",
        "speakText": "auf dem Laufenden bleiben"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-007",
      "title": "Konjungsi Berpasangan (Zweiteilige Konnektoren: sowohl ... als auch, weder ... noch)",
      "formula": "sowohl A als auch B (keduanya) • weder A noch B (tidak keduanya) • zwar A, aber B",
      "formulaReading": "Ich spreche sowohl Englisch als auch Deutsch.",
      "explanation": "Menghubungkan dua gagasan sejajar, pilihan eksklusif, atau konsesi terstruktur agar argumen terdengar matang.",
      "examples": [
        {
          "jp": "Die Stelle erfordert sowohl Teamfähigkeit als auch Eigeninitiative.",
          "reading": "/diː ˈʃtɛlə ɛɐ̯ˈfɔʁdɐt zoˈvoːl ˈtiːmfɛːɪçkaɪ̯t als aʊ̯x ˈaɪ̯ɡn̩initsiaˌtiːvə/",
          "id": "Posisi tersebut membutuhkan baik kemampuan kerja tim maupun inisiatif mandiri."
        },
        {
          "jp": "Der Kurs ist zwar intensiv, aber man macht sehr schnelle Fortschritte.",
          "reading": "/deːɐ̯ kʊʁs ɪst tsvaːɐ̯ ɪntɛnˈziːf ˈaːbɐ man maxt ˈʃnɛlə ˈfɔʁtʃʁɪtə/",
          "id": "Kursus itu memang intensif, tetapi orang membuat kemajuan sangat cepat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe weder Zeit noch kein Geld.'; bentuk baku Jerman adalah 'Ich habe weder Zeit noch Geld.' — 'weder ... noch' sudah bermakna 'tidak ... maupun tidak ...', sehingga tidak boleh digabung dengan 'kein/nicht'."
  },
  "de-b1-u7-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Konjungsi Berpasangan (Zweiteilige Konnektoren:)",
    "subtitle": "Idiom populer dan frasa berpartikel modal yang sering terdengar di kantor dan kampus Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjungsi Berpasangan (Zweiteilige Konnektoren: sowohl .. als auch, weder .. noch) sebelum latihan.",
    "items": [
      {
        "symbol": "etwas im Blick behalten",
        "reading": "/ɪm blɪk bəˈhaltn̩/",
        "meaning": "Terus memantau sesuatu",
        "mnemonic": "Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "etwas im Blick behalten"
      },
      {
        "symbol": "eine Rolle spielen",
        "reading": "/ˈaɪ̯nə ˈʁɔlə ˈʃpiːlən/",
        "meaning": "Berperan penting",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks berpengaruh dalam percakapan sehari-hari di Jerman.",
        "speakText": "eine Rolle spielen"
      },
      {
        "symbol": "Sinn ergeben",
        "reading": "/zɪn ɛɐ̯ˈɡeːbn̩/",
        "meaning": "Masuk akal",
        "mnemonic": "Cocok dipakai untuk konteks logis dalam percakapan sehari-hari di Jerman.",
        "speakText": "Sinn ergeben"
      },
      {
        "symbol": "in Ordnung sein",
        "reading": "/ɪn ˈɔʁdnʊŋ zaɪ̯n/",
        "meaning": "Baik-baik saja / disetujui",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks oke/beres dalam percakapan sehari-hari di Jerman.",
        "speakText": "in Ordnung sein"
      },
      {
        "symbol": "Schritt für Schritt",
        "reading": "/ʃʁɪt fyːɐ̯ ʃʁɪt/",
        "meaning": "Langkah demi langkah",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks bertahap dalam percakapan sehari-hari di Jerman.",
        "speakText": "Schritt für Schritt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-007",
      "title": "Konjungsi Berpasangan (Zweiteilige Konnektoren: sowohl ... als auch, weder ... noch)",
      "formula": "sowohl A als auch B (keduanya) • weder A noch B (tidak keduanya) • zwar A, aber B",
      "formulaReading": "Ich spreche sowohl Englisch als auch Deutsch.",
      "explanation": "Menghubungkan dua gagasan sejajar, pilihan eksklusif, atau konsesi terstruktur agar argumen terdengar matang.",
      "examples": [
        {
          "jp": "Die Stelle erfordert sowohl Teamfähigkeit als auch Eigeninitiative.",
          "reading": "/diː ˈʃtɛlə ɛɐ̯ˈfɔʁdɐt zoˈvoːl ˈtiːmfɛːɪçkaɪ̯t als aʊ̯x ˈaɪ̯ɡn̩initsiaˌtiːvə/",
          "id": "Posisi tersebut membutuhkan baik kemampuan kerja tim maupun inisiatif mandiri."
        },
        {
          "jp": "Der Kurs ist zwar intensiv, aber man macht sehr schnelle Fortschritte.",
          "reading": "/deːɐ̯ kʊʁs ɪst tsvaːɐ̯ ɪntɛnˈziːf ˈaːbɐ man maxt ˈʃnɛlə ˈfɔʁtʃʁɪtə/",
          "id": "Kursus itu memang intensif, tetapi orang membuat kemajuan sangat cepat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe weder Zeit noch kein Geld.'; bentuk baku Jerman adalah 'Ich habe weder Zeit noch Geld.' — 'weder ... noch' sudah bermakna 'tidak ... maupun tidak ...', sehingga tidak boleh digabung dengan 'kein/nicht'."
  },
  "de-b1-u7-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Partikel Modal & Idiom Harian",
    "subtitle": "Idiom populer dan frasa berpartikel modal yang sering terdengar di kantor dan kampus Jerman. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjungsi Berpasangan (Zweiteilige Konnektoren: sowohl .. als auch, weder .. noch) sebelum latihan.",
    "items": [
      {
        "symbol": "unter anderem",
        "reading": "/ˈʊntɐ ˈandəʁəm/",
        "meaning": "Antara lain",
        "mnemonic": "Cocok dipakai untuk konteks singkat: u. a. dalam percakapan sehari-hari di Jerman.",
        "speakText": "unter anderem"
      },
      {
        "symbol": "im Grunde genommen",
        "reading": "/ɪm ˈɡʁʊndə ɡəˈnɔmən/",
        "meaning": "Pada dasarnya",
        "mnemonic": "Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "im Grunde genommen"
      },
      {
        "symbol": "ehrlich gesagt",
        "reading": "/ˈeːɐ̯lɪç ɡəˈzaːkt/",
        "meaning": "Sejujurnya",
        "mnemonic": "Cocok dipakai untuk konteks jujur saja dalam percakapan sehari-hari di Jerman.",
        "speakText": "ehrlich gesagt"
      },
      {
        "symbol": "meiner Meinung nach",
        "reading": "/ˈmaɪ̯nɐ ˈmaɪ̯nʊŋ naːx/",
        "meaning": "Menurut pendapat saya",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks opini dalam percakapan sehari-hari di Jerman.",
        "speakText": "meiner Meinung nach"
      },
      {
        "symbol": "Daumen drücken",
        "reading": "/ˈdaʊ̯mən ˈdʁʏkn̩/",
        "meaning": "Mendoakan semoga berhasil",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks budaya Jerman dalam percakapan sehari-hari di Jerman.",
        "speakText": "Daumen drücken"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-007",
      "title": "Konjungsi Berpasangan (Zweiteilige Konnektoren: sowohl ... als auch, weder ... noch)",
      "formula": "sowohl A als auch B (keduanya) • weder A noch B (tidak keduanya) • zwar A, aber B",
      "formulaReading": "Ich spreche sowohl Englisch als auch Deutsch.",
      "explanation": "Menghubungkan dua gagasan sejajar, pilihan eksklusif, atau konsesi terstruktur agar argumen terdengar matang.",
      "examples": [
        {
          "jp": "Die Stelle erfordert sowohl Teamfähigkeit als auch Eigeninitiative.",
          "reading": "/diː ˈʃtɛlə ɛɐ̯ˈfɔʁdɐt zoˈvoːl ˈtiːmfɛːɪçkaɪ̯t als aʊ̯x ˈaɪ̯ɡn̩initsiaˌtiːvə/",
          "id": "Posisi tersebut membutuhkan baik kemampuan kerja tim maupun inisiatif mandiri."
        },
        {
          "jp": "Der Kurs ist zwar intensiv, aber man macht sehr schnelle Fortschritte.",
          "reading": "/deːɐ̯ kʊʁs ɪst tsvaːɐ̯ ɪntɛnˈziːf ˈaːbɐ man maxt ˈʃnɛlə ˈfɔʁtʃʁɪtə/",
          "id": "Kursus itu memang intensif, tetapi orang membuat kemajuan sangat cepat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich habe weder Zeit noch kein Geld.'; bentuk baku Jerman adalah 'Ich habe weder Zeit noch Geld.' — 'weder ... noch' sudah bermakna 'tidak ... maupun tidak ...', sehingga tidak boleh digabung dengan 'kein/nicht'."
  },
  "de-b1-u8-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kolokasi Verba + Nomina",
    "subtitle": "Pasangan kata kerja dan kata benda baku agar bahasa Jermanmu terdengar alami tanpa terjemahan kaku. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjunktiv II untuk Pengandaian (Wenn ich .. hätte/wäre, würde ich ..) sebelum latihan.",
    "items": [
      {
        "symbol": "eine Entscheidung treffen",
        "reading": "/ˈaɪ̯nə ɛntˈʃaɪ̯dʊŋ ˈtʁɛfn̩/",
        "meaning": "Mengambil keputusan",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks memutuskan dalam percakapan sehari-hari di Jerman.",
        "speakText": "eine Entscheidung treffen"
      },
      {
        "symbol": "einen Antrag stellen",
        "reading": "/ˈaɪ̯nən ˈantʁaːk ˈʃtɛlən/",
        "meaning": "Mengajukan permohonan resmi",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "einen Antrag stellen"
      },
      {
        "symbol": "eine Frage stellen",
        "reading": "/ˈaɪ̯nə ˈfʁaːɡə ˈʃtɛlən/",
        "meaning": "Mengajukan pertanyaan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks bertanya dalam percakapan sehari-hari di Jerman.",
        "speakText": "eine Frage stellen"
      },
      {
        "symbol": "einen Vorschlag machen",
        "reading": "/ˈaɪ̯nən ˈfoːɐ̯ʃlaːk ˈmaxn̩/",
        "meaning": "Memberikan usulan",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Cocok dipakai untuk konteks mengusulkan dalam percakapan sehari-hari di Jerman.",
        "speakText": "einen Vorschlag machen"
      },
      {
        "symbol": "einen Termin vereinbaren",
        "reading": "/ˈaɪ̯nən tɛʁˈmiːn fɛɐ̯ˈaɪ̯nbaːʁən/",
        "meaning": "Membuat janji temu",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "einen Termin vereinbaren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-008",
      "title": "Konjunktiv II untuk Pengandaian (Wenn ich ... hätte/wäre, würde ich ...)",
      "formula": "Wenn + [Subjekt] + ... + [hätte / wäre / könnte], + [würde / hätte / wäre] + [Subjekt] + ...",
      "formulaReading": "Wenn ich mehr Zeit hätte, würde ich noch mehr lesen.",
      "explanation": "Mengungkapkan skenario hipotesis, harapan, dan syarat tidak nyata pada masa kini atau masa depan.",
      "examples": [
        {
          "jp": "Wenn wir ein größeres Budget hätten, könnten wir zwei Entwickler einstellen.",
          "reading": "/vɛn viːɐ̯ aɪ̯n ˈɡʁøːsəʁəs byˈdʒeː ˈhɛtn̩/",
          "id": "Seandainya kita punya anggaran lebih besar, kita bisa merekrut dua pengembang."
        },
        {
          "jp": "An deiner Stelle würde ich das Stipendium sofort beantragen.",
          "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvʏʁdə ɪç das ʃtiˈpɛndi̯ʊm zoˈfɔʁt bəˈantʁaːɡn̩/",
          "id": "Jika aku berada di posisimu, aku akan langsung mengajukan beasiswa itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich reich bin, würde ich eine Stiftung gründen.'; bentuk baku Jerman adalah 'Wenn ich reich wäre, würde ich eine Stiftung gründen.' — Kedua sisi pengandaian tidak nyata harus konsisten memakai Konjunktiv II ('wäre' + 'würde gründen')."
  },
  "de-b1-u8-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Konjunktiv II untuk Pengandaian (Wenn ich .. h)",
    "subtitle": "Pasangan kata kerja dan kata benda baku agar bahasa Jermanmu terdengar alami tanpa terjemahan kaku. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjunktiv II untuk Pengandaian (Wenn ich .. hätte/wäre, würde ich ..) sebelum latihan.",
    "items": [
      {
        "symbol": "Verantwortung übernehmen",
        "reading": "/fɛɐ̯ˈantvɔʁtʊŋ yːbɐˈneːmən/",
        "meaning": "Mengambil tanggung jawab",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks amanah dalam percakapan sehari-hari di Jerman.",
        "speakText": "Verantwortung übernehmen"
      },
      {
        "symbol": "Rücksicht nehmen auf",
        "reading": "/ˈʁʏkzɪçt ˈneːmən aʊ̯f/",
        "meaning": "Mempertimbangkan / bertenggang rasa",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Cocok dipakai untuk konteks peduli dalam percakapan sehari-hari di Jerman.",
        "speakText": "Rücksicht nehmen auf"
      },
      {
        "symbol": "einen Kompromiss finden",
        "reading": "/ˈaɪ̯nən kɔmpʁoˈmɪs ˈfɪndn̩/",
        "meaning": "Menemukan jalan tengah",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks sepakat dalam percakapan sehari-hari di Jerman.",
        "speakText": "einen Kompromiss finden"
      },
      {
        "symbol": "Einfluss haben auf",
        "reading": "/ˈaɪ̯nflʊs ˈhaːbn̩ aʊ̯f/",
        "meaning": "Memiliki pengaruh terhadap",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "Einfluss haben auf"
      },
      {
        "symbol": "Fortschritte machen",
        "reading": "/ˈfɔʁtʃʁɪtə ˈmaxn̩/",
        "meaning": "Membuat kemajuan",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "Fortschritte machen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-008",
      "title": "Konjunktiv II untuk Pengandaian (Wenn ich ... hätte/wäre, würde ich ...)",
      "formula": "Wenn + [Subjekt] + ... + [hätte / wäre / könnte], + [würde / hätte / wäre] + [Subjekt] + ...",
      "formulaReading": "Wenn ich mehr Zeit hätte, würde ich noch mehr lesen.",
      "explanation": "Mengungkapkan skenario hipotesis, harapan, dan syarat tidak nyata pada masa kini atau masa depan.",
      "examples": [
        {
          "jp": "Wenn wir ein größeres Budget hätten, könnten wir zwei Entwickler einstellen.",
          "reading": "/vɛn viːɐ̯ aɪ̯n ˈɡʁøːsəʁəs byˈdʒeː ˈhɛtn̩/",
          "id": "Seandainya kita punya anggaran lebih besar, kita bisa merekrut dua pengembang."
        },
        {
          "jp": "An deiner Stelle würde ich das Stipendium sofort beantragen.",
          "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvʏʁdə ɪç das ʃtiˈpɛndi̯ʊm zoˈfɔʁt bəˈantʁaːɡn̩/",
          "id": "Jika aku berada di posisimu, aku akan langsung mengajukan beasiswa itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich reich bin, würde ich eine Stiftung gründen.'; bentuk baku Jerman adalah 'Wenn ich reich wäre, würde ich eine Stiftung gründen.' — Kedua sisi pengandaian tidak nyata harus konsisten memakai Konjunktiv II ('wäre' + 'würde gründen')."
  },
  "de-b1-u8-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Kolokasi Verba + Nomina",
    "subtitle": "Pasangan kata kerja dan kata benda baku agar bahasa Jermanmu terdengar alami tanpa terjemahan kaku. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Konjunktiv II untuk Pengandaian (Wenn ich .. hätte/wäre, würde ich ..) sebelum latihan.",
    "items": [
      {
        "symbol": "Kontakt aufnehmen",
        "reading": "/kɔnˈtakt ˈaʊ̯fneːmən/",
        "meaning": "Menjalin kontak / menghubungi",
        "mnemonic": "Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "Kontakt aufnehmen"
      },
      {
        "symbol": "eine Lösung finden",
        "reading": "/ˈaɪ̯nə ˈløːzʊŋ ˈfɪndn̩/",
        "meaning": "Menemukan solusi",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "eine Lösung finden"
      },
      {
        "symbol": "einen Beitrag leisten",
        "reading": "/ˈaɪ̯nən ˈbaɪ̯tʁaːk ˈlaɪ̯stn̩/",
        "meaning": "Memberikan kontribusi",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "einen Beitrag leisten"
      },
      {
        "symbol": "Wert legen auf",
        "reading": "/veːɐ̯t ˈleːɡn̩ aʊ̯f/",
        "meaning": "Menaruh perhatian besar pada",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Cocok dipakai untuk konteks mengutamakan dalam percakapan sehari-hari di Jerman.",
        "speakText": "Wert legen auf"
      },
      {
        "symbol": "zur Verfügung stehen",
        "reading": "/tsuːɐ̯ fɛɐ̯ˈfyːɡʊŋ ˈʃteːən/",
        "meaning": "Tersedia / siap digunakan",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Frasa praktis level B1 — hafalkan sebagai satu kesatuan agar langsung mengalir saat berbicara.",
        "speakText": "zur Verfügung stehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-008",
      "title": "Konjunktiv II untuk Pengandaian (Wenn ich ... hätte/wäre, würde ich ...)",
      "formula": "Wenn + [Subjekt] + ... + [hätte / wäre / könnte], + [würde / hätte / wäre] + [Subjekt] + ...",
      "formulaReading": "Wenn ich mehr Zeit hätte, würde ich noch mehr lesen.",
      "explanation": "Mengungkapkan skenario hipotesis, harapan, dan syarat tidak nyata pada masa kini atau masa depan.",
      "examples": [
        {
          "jp": "Wenn wir ein größeres Budget hätten, könnten wir zwei Entwickler einstellen.",
          "reading": "/vɛn viːɐ̯ aɪ̯n ˈɡʁøːsəʁəs byˈdʒeː ˈhɛtn̩/",
          "id": "Seandainya kita punya anggaran lebih besar, kita bisa merekrut dua pengembang."
        },
        {
          "jp": "An deiner Stelle würde ich das Stipendium sofort beantragen.",
          "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvʏʁdə ɪç das ʃtiˈpɛndi̯ʊm zoˈfɔʁt bəˈantʁaːɡn̩/",
          "id": "Jika aku berada di posisimu, aku akan langsung mengajukan beasiswa itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich reich bin, würde ich eine Stiftung gründen.'; bentuk baku Jerman adalah 'Wenn ich reich wäre, würde ich eine Stiftung gründen.' — Kedua sisi pengandaian tidak nyata harus konsisten memakai Konjunktiv II ('wäre' + 'würde gründen')."
  },
  "de-b1-u9-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Percakapan & Radio Goethe Hören",
    "subtitle": "Kosakata khas dialog, wawancara radio, dan pengumuman pada ujian Goethe-Zertifikat B1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas sebelum latihan.",
    "items": [
      {
        "symbol": "der Moderator",
        "reading": "/deːɐ̯ modeˈʁaːtoːɐ̯/",
        "meaning": "Pembawa acara / moderator",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Moderator"
      },
      {
        "symbol": "der Zuhörer",
        "reading": "/deːɐ̯ ˈtsuːhøːʁɐ/",
        "meaning": "Pendengar (radio/acara)",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "der Zuhörer"
      },
      {
        "symbol": "der Gast",
        "reading": "/deːɐ̯ ɡast/",
        "meaning": "Tamu / narasumber",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Gast"
      },
      {
        "symbol": "die Sendung",
        "reading": "/diː ˈzɛndʊŋ/",
        "meaning": "Acara siaran radio/TV",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Sendung"
      },
      {
        "symbol": "das Interview",
        "reading": "/das ˈɪntɐvjuː/",
        "meaning": "Wawancara",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "das Interview"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-009",
      "title": "Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas",
      "formula": "[Subjekt] + werden (Posisi 2) + ... + [Infinitiv di Akhir]",
      "formulaReading": "Wir werden die Lösung rechtzeitig liefern (/ˈveːɐ̯dn̩ ... ˈliːfɐn/)",
      "explanation": "Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, atau dugaan kuat tentang masa kini.",
      "examples": [
        {
          "jp": "In fünf Jahren wird künstliche Intelligenz viele Arbeitsabläufe verändern.",
          "reading": "/ɪn fʏnf ˈjaːʁən vɪʁt ˈkʏnstlɪçə ɪntɛliˈɡɛnts/",
          "id": "Dalam lima tahun, kecerdasan buatan akan mengubah banyak alur kerja."
        },
        {
          "jp": "Ich werde mich morgen sofort darum kümmern.",
          "reading": "/ɪç ˈveːɐ̯də mɪç ˈmɔʁɡn̩ zoˈfɔʁt daˈʁʊm ˈkʏmɐn/",
          "id": "Besok saya akan langsung mengurus hal itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich werde morgen nach Hamburg gefahren.'; bentuk baku Jerman adalah 'Ich werde morgen nach Hamburg fahren.' — Futur I wajib memakai kata kerja bentuk dasar (Infinitiv: 'fahren'), bukan Partizip II ('gefahren')."
  },
  "de-b1-u9-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Futur I (werden + Infinitiv): Prediksi, Janji &",
    "subtitle": "Kosakata khas dialog, wawancara radio, dan pengumuman pada ujian Goethe-Zertifikat B1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas sebelum latihan.",
    "items": [
      {
        "symbol": "der Experte",
        "reading": "/deːɐ̯ ɛksˈpɛʁtə/",
        "meaning": "Pakar / ahli",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Experte"
      },
      {
        "symbol": "die Umfrage",
        "reading": "/diː ˈʊmfʁaːɡə/",
        "meaning": "Survei / jajak pendapat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Umfrage"
      },
      {
        "symbol": "der Ratschlag",
        "reading": "/deːɐ̯ ˈʁaːtʃlaːk/",
        "meaning": "Nasihat / saran",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Ratschlag"
      },
      {
        "symbol": "die Bedingung",
        "reading": "/diː bəˈdɪŋʊŋ/",
        "meaning": "Persyaratan / kondisi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Bedingung"
      },
      {
        "symbol": "die Ausnahme",
        "reading": "/diː ˈaʊ̯snaːmə/",
        "meaning": "Pengecualian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Ausnahme"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-009",
      "title": "Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas",
      "formula": "[Subjekt] + werden (Posisi 2) + ... + [Infinitiv di Akhir]",
      "formulaReading": "Wir werden die Lösung rechtzeitig liefern (/ˈveːɐ̯dn̩ ... ˈliːfɐn/)",
      "explanation": "Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, atau dugaan kuat tentang masa kini.",
      "examples": [
        {
          "jp": "In fünf Jahren wird künstliche Intelligenz viele Arbeitsabläufe verändern.",
          "reading": "/ɪn fʏnf ˈjaːʁən vɪʁt ˈkʏnstlɪçə ɪntɛliˈɡɛnts/",
          "id": "Dalam lima tahun, kecerdasan buatan akan mengubah banyak alur kerja."
        },
        {
          "jp": "Ich werde mich morgen sofort darum kümmern.",
          "reading": "/ɪç ˈveːɐ̯də mɪç ˈmɔʁɡn̩ zoˈfɔʁt daˈʁʊm ˈkʏmɐn/",
          "id": "Besok saya akan langsung mengurus hal itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich werde morgen nach Hamburg gefahren.'; bentuk baku Jerman adalah 'Ich werde morgen nach Hamburg fahren.' — Futur I wajib memakai kata kerja bentuk dasar (Infinitiv: 'fahren'), bukan Partizip II ('gefahren')."
  },
  "de-b1-u9-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Percakapan & Radio Goethe Hören",
    "subtitle": "Kosakata khas dialog, wawancara radio, dan pengumuman pada ujian Goethe-Zertifikat B1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas sebelum latihan.",
    "items": [
      {
        "symbol": "der Hinweis",
        "reading": "/deːɐ̯ ˈhɪnvaɪ̯s/",
        "meaning": "Petunjuk / catatan penting",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Hinweis"
      },
      {
        "symbol": "die Ursache",
        "reading": "/diː ˈuːɐ̯zaxə/",
        "meaning": "Penyebab",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Ursache"
      },
      {
        "symbol": "die Folge",
        "reading": "/diː ˈfɔlɡə/",
        "meaning": "Akibat / konsekuensi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Folge"
      },
      {
        "symbol": "erwähnen",
        "reading": "/ɛɐ̯ˈvɛːnən/",
        "meaning": "Menyebutkan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "erwähnen"
      },
      {
        "symbol": "betonen",
        "reading": "/bəˈtoːnən/",
        "meaning": "Menekankan",
        "mnemonic": "Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "betonen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-009",
      "title": "Futur I (werden + Infinitiv): Prediksi, Janji & Niat Tegas",
      "formula": "[Subjekt] + werden (Posisi 2) + ... + [Infinitiv di Akhir]",
      "formulaReading": "Wir werden die Lösung rechtzeitig liefern (/ˈveːɐ̯dn̩ ... ˈliːfɐn/)",
      "explanation": "Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, atau dugaan kuat tentang masa kini.",
      "examples": [
        {
          "jp": "In fünf Jahren wird künstliche Intelligenz viele Arbeitsabläufe verändern.",
          "reading": "/ɪn fʏnf ˈjaːʁən vɪʁt ˈkʏnstlɪçə ɪntɛliˈɡɛnts/",
          "id": "Dalam lima tahun, kecerdasan buatan akan mengubah banyak alur kerja."
        },
        {
          "jp": "Ich werde mich morgen sofort darum kümmern.",
          "reading": "/ɪç ˈveːɐ̯də mɪç ˈmɔʁɡn̩ zoˈfɔʁt daˈʁʊm ˈkʏmɐn/",
          "id": "Besok saya akan langsung mengurus hal itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich werde morgen nach Hamburg gefahren.'; bentuk baku Jerman adalah 'Ich werde morgen nach Hamburg fahren.' — Futur I wajib memakai kata kerja bentuk dasar (Infinitiv: 'fahren'), bukan Partizip II ('gefahren')."
  },
  "de-b1-u10-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Kosakata Inti Esai & Opini Goethe",
    "subtitle": "Kata kunci argumen, struktur opini, dan kohesi teks untuk ujian menulis Goethe B1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Partikel Modal Harian (doch, mal, ja, halt, eben) sebelum latihan.",
    "items": [
      {
        "symbol": "das Argument",
        "reading": "/das aʁɡuˈmɛnt/",
        "meaning": "Argumen",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks alasan logis dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Argument"
      },
      {
        "symbol": "der Standpunkt",
        "reading": "/deːɐ̯ ˈʃtantpʊŋkt/",
        "meaning": "Sudut pandang / pendirian",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata inti level B1 yang sangat sering terdengar dalam keseharian di negara berbahasa Jerman.",
        "speakText": "der Standpunkt"
      },
      {
        "symbol": "die Begründung",
        "reading": "/diː bəˈɡʁʏndʊŋ/",
        "meaning": "Alasan / justifikasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Begründung"
      },
      {
        "symbol": "das Thema",
        "reading": "/das ˈteːma/",
        "meaning": "Topik / tema",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Cocok dipakai untuk konteks topik bahasan dalam percakapan sehari-hari di Jerman.",
        "speakText": "das Thema"
      },
      {
        "symbol": "die Bedeutung",
        "reading": "/diː bəˈdɔɪ̯tʊŋ/",
        "meaning": "Arti penting / makna",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "die Bedeutung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-010",
      "title": "Partikel Modal Harian (doch, mal, ja, halt, eben)",
      "formula": "[Subjekt] + [Verb] + [Partikel Modal di Mittelfeld] + ...",
      "formulaReading": "Komm doch mal vorbei! (/kɔm dɔx maːl foːɐ̯ˈbaɪ̯/)",
      "explanation": "Menambahkan nuansa keramahan, penekanan, keheranan, atau empati khas percakapan penutur asli Jerman.",
      "examples": [
        {
          "jp": "Schauen Sie sich das doch mal in Ruhe an!",
          "reading": "/ˈʃaʊ̯ən ziː zɪç das dɔx maːl ɪn ˈʁuːə an/",
          "id": "Cobalah Anda lihat itu dulu dengan tenang!"
        },
        {
          "jp": "Das ist ja eine großartige Nachricht!",
          "reading": "/das ɪst jaː ˈaɪ̯nə ˈɡʁoːsʔaʁtɪɡə ˈnaːxʁɪçt/",
          "id": "Wah, itu benar-benar kabar yang luar biasa!"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Gib mir das Buch! (terlalu keras)'; bentuk baku Jerman adalah 'Gib mir doch bitte mal das Buch!' — Penambahan 'doch bitte mal' mengubah perintah kaku menjadi permintaan santai yang hangat."
  },
  "de-b1-u10-pola-kalimat": {
    "headline": "Pahami Materi Dulu: Struktur & Tata Bahasa: Partikel Modal Harian (doch, mal, ja, halt, ebe)",
    "subtitle": "Kata kunci argumen, struktur opini, dan kohesi teks untuk ujian menulis Goethe B1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Partikel Modal Harian (doch, mal, ja, halt, eben) sebelum latihan.",
    "items": [
      {
        "symbol": "der Zusammenhang",
        "reading": "/deːɐ̯ tsuˈzamənhaŋ/",
        "meaning": "Keterkaitan / konteks",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Huruf 'z' diucapkan tajam 'ts'.",
        "speakText": "der Zusammenhang"
      },
      {
        "symbol": "einerseits ... andererseits",
        "reading": "/ˈaɪ̯nɐzaɪ̯ts ˈandəʁɐzaɪ̯ts/",
        "meaning": "Di satu sisi ... di sisi lain",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Cocok dipakai untuk konteks seimbang dalam percakapan sehari-hari di Jerman.",
        "speakText": "einerseits ... andererseits"
      },
      {
        "symbol": "obwohl",
        "reading": "/ɔpˈvoːl/",
        "meaning": "Meskipun",
        "mnemonic": "Cocok dipakai untuk konteks konsesi dalam percakapan sehari-hari di Jerman.",
        "speakText": "obwohl"
      },
      {
        "symbol": "während",
        "reading": "/ˈvɛːʁənt/",
        "meaning": "Sementara / selama",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks kontras / waktu dalam percakapan sehari-hari di Jerman.",
        "speakText": "während"
      },
      {
        "symbol": "damit",
        "reading": "/daˈmɪt/",
        "meaning": "Agar / supaya",
        "mnemonic": "Cocok dipakai untuk konteks tujuan beda subjek dalam percakapan sehari-hari di Jerman.",
        "speakText": "damit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-010",
      "title": "Partikel Modal Harian (doch, mal, ja, halt, eben)",
      "formula": "[Subjekt] + [Verb] + [Partikel Modal di Mittelfeld] + ...",
      "formulaReading": "Komm doch mal vorbei! (/kɔm dɔx maːl foːɐ̯ˈbaɪ̯/)",
      "explanation": "Menambahkan nuansa keramahan, penekanan, keheranan, atau empati khas percakapan penutur asli Jerman.",
      "examples": [
        {
          "jp": "Schauen Sie sich das doch mal in Ruhe an!",
          "reading": "/ˈʃaʊ̯ən ziː zɪç das dɔx maːl ɪn ˈʁuːə an/",
          "id": "Cobalah Anda lihat itu dulu dengan tenang!"
        },
        {
          "jp": "Das ist ja eine großartige Nachricht!",
          "reading": "/das ɪst jaː ˈaɪ̯nə ˈɡʁoːsʔaʁtɪɡə ˈnaːxʁɪçt/",
          "id": "Wah, itu benar-benar kabar yang luar biasa!"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Gib mir das Buch! (terlalu keras)'; bentuk baku Jerman adalah 'Gib mir doch bitte mal das Buch!' — Penambahan 'doch bitte mal' mengubah perintah kaku menjadi permintaan santai yang hangat."
  },
  "de-b1-u10-menyimak-bicara": {
    "headline": "Pahami Materi Dulu: Menyimak & Bicara Goethe B1: Kosakata Inti Esai & Opini Goethe",
    "subtitle": "Kata kunci argumen, struktur opini, dan kohesi teks untuk ujian menulis Goethe B1. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Partikel Modal Harian (doch, mal, ja, halt, eben) sebelum latihan.",
    "items": [
      {
        "symbol": "stattdessen",
        "reading": "/ʃtatˈdɛsn̩/",
        "meaning": "Sebagai gantinya",
        "mnemonic": "Cocok dipakai untuk konteks alternatif dalam percakapan sehari-hari di Jerman.",
        "speakText": "stattdessen"
      },
      {
        "symbol": "allerdings",
        "reading": "/ˈalɐdɪŋs/",
        "meaning": "Namun demikian",
        "mnemonic": "Cocok dipakai untuk konteks catatan kontras dalam percakapan sehari-hari di Jerman.",
        "speakText": "allerdings"
      },
      {
        "symbol": "zustimmen",
        "reading": "/ˈtsuːʃtɪmən/",
        "meaning": "Menyetujui",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "zustimmen"
      },
      {
        "symbol": "widersprechen",
        "reading": "/viːdɐˈʃpʁɛçn̩/",
        "meaning": "Menyanggah / tidak setuju",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Cocok dipakai untuk konteks + Dat dalam percakapan sehari-hari di Jerman.",
        "speakText": "widersprechen"
      },
      {
        "symbol": "zusammenhängen",
        "reading": "/tsuˈzamənˌhɛŋən/",
        "meaning": "Saling berkaitan dengan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Cocok dipakai untuk konteks + mit dalam percakapan sehari-hari di Jerman.",
        "speakText": "zusammenhängen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-010",
      "title": "Partikel Modal Harian (doch, mal, ja, halt, eben)",
      "formula": "[Subjekt] + [Verb] + [Partikel Modal di Mittelfeld] + ...",
      "formulaReading": "Komm doch mal vorbei! (/kɔm dɔx maːl foːɐ̯ˈbaɪ̯/)",
      "explanation": "Menambahkan nuansa keramahan, penekanan, keheranan, atau empati khas percakapan penutur asli Jerman.",
      "examples": [
        {
          "jp": "Schauen Sie sich das doch mal in Ruhe an!",
          "reading": "/ˈʃaʊ̯ən ziː zɪç das dɔx maːl ɪn ˈʁuːə an/",
          "id": "Cobalah Anda lihat itu dulu dengan tenang!"
        },
        {
          "jp": "Das ist ja eine großartige Nachricht!",
          "reading": "/das ɪst jaː ˈaɪ̯nə ˈɡʁoːsʔaʁtɪɡə ˈnaːxʁɪçt/",
          "id": "Wah, itu benar-benar kabar yang luar biasa!"
        }
      ]
    },
    "contrastiveTip": "Hindari 'Gib mir das Buch! (terlalu keras)'; bentuk baku Jerman adalah 'Gib mir doch bitte mal das Buch!' — Penambahan 'doch bitte mal' mengubah perintah kaku menjadi permintaan santai yang hangat."
  }
}
