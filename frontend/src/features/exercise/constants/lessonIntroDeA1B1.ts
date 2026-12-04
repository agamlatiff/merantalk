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
          "heading": "Trik Cepat Gabungan ei vs. ie",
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
        "meaning": "Huruf ß — selalu dibaca 's' tajam",
        "mnemonic": "Walau bentuknya mirip huruf B, bunyinya selalu 's' tajam setelah vokal panjang atau gabungan vokal.",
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
    "headline": "Selamat Datang! Sapaan & Perkenalan Dasar",
    "subtitle": "Kenali ungkapan menyapa, mengenalkan diri, dan berpamitan sopan di Jerman sebelum latihan.",
    "items": [
      {
        "symbol": "Guten Morgen",
        "reading": "/ˈɡuːtn̩ ˈmɔʁɡn̩/",
        "meaning": "Selamat pagi",
        "mnemonic": "Dipakai dari pagi sampai sekitar pukul 11.00. Akhiran '-en' diucapkan ringan: 'GU-tn MOR-gn'.",
        "speakText": "Guten Morgen"
      },
      {
        "symbol": "Guten Tag",
        "reading": "/ˈɡuːtn̩ taːk/",
        "meaning": "Selamat siang",
        "mnemonic": "Sapaan sopan paling aman sepanjang siang hingga sore di kantor, toko, maupun kampus.",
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
        "mnemonic": "Pamitan sopan saat bertemu langsung; ingat 'ie' dibaca 'i' panjang ('VI-da-ze-en').",
        "speakText": "Auf Wiedersehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-001",
      "title": "Kata Kerja sein (adalah) & haben (punya)",
      "formula": "ich bin ... • du bist ... • er/sie ist ...  |  ich habe ... • wir haben ...",
      "formulaReading": "ich bin (/ɪç bɪn/) • du bist • er/sie/es ist • wir/Sie sind",
      "explanation": "Dalam bahasa Jerman, kalimat tidak boleh tanpa kata kerja. Pakai 'sein' untuk identitas/profesi dan 'haben' untuk kepemilikan.",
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
    "headline": "Pola Kalimat: Kata Kerja sein & haben",
    "subtitle": "Pelajari cara memakai 'bin / bist / ist' (adalah) dan 'habe / hast / hat' (punya) untuk kalimat sederhana.",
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
        "mnemonic": "Cara sopan bertanya nama; 'ie' = 'i' panjang, 'ei' = 'ai', dan 'ß' = 's' tajam.",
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
      "title": "Kata Kerja sein (adalah) & haben (punya)",
      "formula": "ich bin ... • du bist ... • er/sie ist ...  |  ich habe ... • wir haben ...",
      "formulaReading": "ich bin (/ɪç bɪn/) • du bist • er/sie/es ist • wir/Sie sind",
      "explanation": "Dalam bahasa Jerman, kalimat tidak boleh tanpa kata kerja. Pakai 'sein' untuk identitas/profesi dan 'haben' untuk kepemilikan.",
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
    "headline": "Latihan Dengar & Ucap: Sapaan Harian",
    "subtitle": "Biasakan telinga mendengar sapaan, ucapan terima kasih, dan cara menanyakan nama.",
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
        "mnemonic": "Ucapan terima kasih yang lebih hangat daripada sekadar 'Danke'; 'V' dibaca 'f', 'ie' dibaca 'i' panjang.",
        "speakText": "Vielen Dank"
      },
      {
        "symbol": "Bitte sehr",
        "reading": "/ˈbɪtə zeːɐ̯/",
        "meaning": "Sama-sama / Silakan",
        "mnemonic": "Balasan sopan untuk 'Terima kasih' (sama-sama), atau dipakai saat mempersilakan sesuatu.",
        "speakText": "Bitte sehr"
      },
      {
        "symbol": "der Vorname",
        "reading": "/deːɐ̯ ˈfoːɐ̯naːmə/",
        "meaning": "Nama depan",
        "mnemonic": "Kata benda 'der' (depan = vor + nama = Name). Di formulir Jerman selalu ditulis terpisah dari nama keluarga.",
        "speakText": "der Vorname"
      },
      {
        "symbol": "der Nachname",
        "reading": "/deːɐ̯ ˈnaːxnaːmə/",
        "meaning": "Nama belakang / marga",
        "mnemonic": "Nama belakang atau marga ('nach' = setelah). Di kantor Jerman, rekan baru biasanya disapa dengan nama belakang.",
        "speakText": "der Nachname"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-001",
      "title": "Kata Kerja sein (adalah) & haben (punya)",
      "formula": "ich bin ... • du bist ... • er/sie ist ...  |  ich habe ... • wir haben ...",
      "formulaReading": "ich bin (/ɪç bɪn/) • du bist • er/sie/es ist • wir/Sie sind",
      "explanation": "Dalam bahasa Jerman, kalimat tidak boleh tanpa kata kerja. Pakai 'sein' untuk identitas/profesi dan 'haben' untuk kepemilikan.",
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
    "headline": "Kosakata: Waktu, Hari & Jadwal Harian",
    "subtitle": "Kenali kata-kata penting seputar jam, hari, janji temu, dan kebiasaan sehari-hari.",
    "items": [
      {
        "symbol": "die Uhrzeit",
        "reading": "/diː ˈuːɐ̯tsaɪ̯t/",
        "meaning": "Jam / waktu",
        "mnemonic": "Gabungan 'Uhr' (jam) + 'Zeit' (waktu). Ingat 'Z' dibaca 'ts' dan 'ei' dibaca 'ai' ('UR-tsait').",
        "speakText": "die Uhrzeit"
      },
      {
        "symbol": "der Termin",
        "reading": "/deːɐ̯ tɛʁˈmiːn/",
        "meaning": "Janji temu / jadwal",
        "mnemonic": "Sangat penting di Jerman! Hampir semua urusan dokter, bank, sampai kantor butuh janji temu ('Termin').",
        "speakText": "der Termin"
      },
      {
        "symbol": "der Montag",
        "reading": "/deːɐ̯ ˈmoːntaːk/",
        "meaning": "Hari Senin",
        "mnemonic": "Semua nama hari dalam bahasa Jerman memakai kata sandang 'der' ('der Montag', 'der Dienstag', dst.).",
        "speakText": "der Montag"
      },
      {
        "symbol": "das Wochenende",
        "reading": "/das ˈvɔxn̩ʔɛndə/",
        "meaning": "Akhir pekan",
        "mnemonic": "Gabungan 'Woche' (minggu) + 'Ende' (akhir). Huruf 'W' dibaca 'v' ('VO-khen-en-de').",
        "speakText": "das Wochenende"
      },
      {
        "symbol": "heute",
        "reading": "/ˈhɔɪ̯tə/",
        "meaning": "Hari ini",
        "mnemonic": "Artinya 'hari ini'; ingat gabungan 'eu' dibaca 'oi' ('HOI-te').",
        "speakText": "heute"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-002",
      "title": "Posisi Kata Kerja di Urutan ke-2",
      "formula": "[Siapa / Kapan] + [Kata Kerja di Posisi 2] + [Keterangan]",
      "formulaReading": "Heute arbeite ich im Büro (/ˈhɔɪ̯tə ˈaʁbaɪ̯tə ɪç ɪm byˈʁoː/)",
      "explanation": "Jika kalimat diawali keterangan waktu seperti 'Heute' atau 'Morgen', kata kerjanya tetap di posisi 2, lalu subjek pindah tepat di belakangnya.",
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
    "headline": "Pola Kalimat: Kata Kerja Selalu di Posisi ke-2",
    "subtitle": "Pelajari aturan emas bahasa Jerman: di kalimat berita, kata kerja selalu berdiri di posisi kedua.",
    "items": [
      {
        "symbol": "morgen",
        "reading": "/ˈmɔʁɡn̩/",
        "meaning": "Besok",
        "mnemonic": "Dengan huruf kecil artinya 'besok'; dengan huruf kapital ('der Morgen') artinya 'pagi hari'.",
        "speakText": "morgen"
      },
      {
        "symbol": "gestern",
        "reading": "/ˈɡɛstɐn/",
        "meaning": "Kemarin",
        "mnemonic": "Artinya 'kemarin'. Mirip dengan 'yesterday', sering ditaruh di awal kalimat cerita.",
        "speakText": "gestern"
      },
      {
        "symbol": "pünktlich",
        "reading": "/ˈpʏŋktlɪç/",
        "meaning": "Tepat waktu",
        "mnemonic": "Budaya penting di Jerman! Bulatkan bibir 'u' sambil ucapkan 'i' untuk 'ü' ('pyuenkt-likh').",
        "speakText": "pünktlich"
      },
      {
        "symbol": "früh",
        "reading": "/fʁyː/",
        "meaning": "Awal / pagi-pagi",
        "mnemonic": "Artinya 'awal / pagi-pagi'; huruf 'h' di belakang tidak dibaca, hanya memanjangkan bunyi 'ü'.",
        "speakText": "früh"
      },
      {
        "symbol": "spät",
        "reading": "/ʃpɛːt/",
        "meaning": "Terlambat / larut",
        "mnemonic": "Ingat dua aturan sekaligus: 'sp-' di awal kata dibaca 'syp-', dan 'ä' dibaca 'e' terbuka ('sypet').",
        "speakText": "spät"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-002",
      "title": "Posisi Kata Kerja di Urutan ke-2",
      "formula": "[Siapa / Kapan] + [Kata Kerja di Posisi 2] + [Keterangan]",
      "formulaReading": "Heute arbeite ich im Büro (/ˈhɔɪ̯tə ˈaʁbaɪ̯tə ɪç ɪm byˈʁoː/)",
      "explanation": "Jika kalimat diawali keterangan waktu seperti 'Heute' atau 'Morgen', kata kerjanya tetap di posisi 2, lalu subjek pindah tepat di belakangnya.",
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
    "headline": "Latihan Dengar & Ucap: Jadwal & Rutinitas",
    "subtitle": "Latih cara menyebutkan hari, pekan, bulan, dan frekuensi kegiatan sehari-hari.",
    "items": [
      {
        "symbol": "die Woche",
        "reading": "/diː ˈvɔxə/",
        "meaning": "Minggu / pekan",
        "mnemonic": "Huruf 'W' dibaca 'v' dan 'ch' setelah 'o' dibaca 'kh' belakang ('VO-khe').",
        "speakText": "die Woche"
      },
      {
        "symbol": "der Monat",
        "reading": "/deːɐ̯ ˈmoːnat/",
        "meaning": "Bulan",
        "mnemonic": "Semua nama bulan dan kata 'Monat' memakai kata sandang 'der'.",
        "speakText": "der Monat"
      },
      {
        "symbol": "das Jahr",
        "reading": "/das jaːɐ̯/",
        "meaning": "Tahun",
        "mnemonic": "Huruf 'J' selalu dibaca 'y', dan 'h' memanjangkan bunyi 'a' ('yar').",
        "speakText": "das Jahr"
      },
      {
        "symbol": "jeden Tag",
        "reading": "/ˈjeːdn̩ taːk/",
        "meaning": "Setiap hari",
        "mnemonic": "Frasa siap pakai untuk rutinitas: 'jeden Tag' = setiap hari ('YE-dn tak').",
        "speakText": "jeden Tag"
      },
      {
        "symbol": "manchmal",
        "reading": "/ˈmançmaːl/",
        "meaning": "Kadang-kadang",
        "mnemonic": "Artinya 'kadang-kadang'; huruf 'ch' setelah 'n' diucapkan ringan ('MANKH-mal').",
        "speakText": "manchmal"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-002",
      "title": "Posisi Kata Kerja di Urutan ke-2",
      "formula": "[Siapa / Kapan] + [Kata Kerja di Posisi 2] + [Keterangan]",
      "formulaReading": "Heute arbeite ich im Büro (/ˈhɔɪ̯tə ˈaʁbaɪ̯tə ɪç ɪm byˈʁoː/)",
      "explanation": "Jika kalimat diawali keterangan waktu seperti 'Heute' atau 'Morgen', kata kerjanya tetap di posisi 2, lalu subjek pindah tepat di belakangnya.",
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
    "headline": "Kosakata: Kafe, Restoran & Belanja",
    "subtitle": "Kenali kata benda penting saat memesan makanan, minuman, dan meminta tagihan di Jerman.",
    "items": [
      {
        "symbol": "die Speisekarte",
        "reading": "/diː ˈʃpaɪ̯zəˌkaʁtə/",
        "meaning": "Daftar menu",
        "mnemonic": "Gabungan 'Speise' (hidangan) + 'Karte' (kartu/daftar). Awalan 'Sp-' dibaca 'syp-' dan 'ei' dibaca 'ai'.",
        "speakText": "die Speisekarte"
      },
      {
        "symbol": "die Rechnung",
        "reading": "/diː ˈʁɛçnʊŋ/",
        "meaning": "Tagihan / bon",
        "mnemonic": "Sebut 'Die Rechnung, bitte!' saat meminta bon/tagihan di restoran atau kafe.",
        "speakText": "die Rechnung"
      },
      {
        "symbol": "der Kaffee",
        "reading": "/deːɐ̯ ˈkafe/",
        "meaning": "Kopi",
        "mnemonic": "Kata benda 'der'. Hati-hati: akhiran '-ee' dibaca 'e' panjang, penekanan di suku kata pertama ('KA-fe').",
        "speakText": "der Kaffee"
      },
      {
        "symbol": "das Wasser",
        "reading": "/das ˈvasɐ/",
        "meaning": "Air mineral",
        "mnemonic": "Di Jerman, kalau memesan 'Wasser' sering ditanya mau berkarbonasi ('mit Gas') atau biasa ('still').",
        "speakText": "das Wasser"
      },
      {
        "symbol": "das Brot",
        "reading": "/das bʁoːt/",
        "meaning": "Roti",
        "mnemonic": "Roti adalah makanan pokok di Jerman; bentuk kecilnya disebut 'das Brötchen'.",
        "speakText": "das Brot"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-003",
      "title": "Kata Sandang Benda: der, die, das & ein/eine",
      "formula": "der / ein • die / eine • das / ein  (Jamak selalu: die)",
      "formulaReading": "der Tisch (/deːɐ̯ tɪʃ/) • die Lampe • das Buch • die Bücher",
      "explanation": "Hafalkan setiap kata benda bersama kata sandangnya sejak awal (misal 'der Kaffee', 'das Wasser', 'die Kasse').",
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
    "headline": "Pola Kalimat: Kata Sandang der, die, das & ein/eine",
    "subtitle": "Setiap kata benda Jerman diawali huruf kapital dan punya pasangan kata sandang (der, die, atau das).",
    "items": [
      {
        "symbol": "das Brötchen",
        "reading": "/das ˈbʁøːtçən/",
        "meaning": "Roti bun kecil",
        "mnemonic": "Roti bun kecil khas sarapan Jerman. Huruf 'ö' dibaca dengan bibir bulat 'o' dan lidah 'e'.",
        "speakText": "das Brötchen"
      },
      {
        "symbol": "die Bäckerei",
        "reading": "/diː bɛkəˈʁaɪ̯/",
        "meaning": "Toko roti",
        "mnemonic": "Toko roti yang ada di hampir setiap sudut kota Jerman; 'ä' dibaca 'e' dan 'ei' dibaca 'ai'.",
        "speakText": "die Bäckerei"
      },
      {
        "symbol": "der Supermarkt",
        "reading": "/deːɐ̯ ˈzuːpɐmaʁkt/",
        "meaning": "Supermarket",
        "mnemonic": "Sangat mirip bahasa Indonesia! Perhatikan huruf 'S' di awal kata dibaca 'z' lembut ('ZU-pa-markt').",
        "speakText": "der Supermarkt"
      },
      {
        "symbol": "die Kasse",
        "reading": "/diː ˈkasə/",
        "meaning": "Kasir",
        "mnemonic": "Tempat membayar di supermarket atau toko; cukup bilang 'An der Kasse' (di kasir).",
        "speakText": "die Kasse"
      },
      {
        "symbol": "bar bezahlen",
        "reading": "/baːɐ̯ bəˈtsaːlən/",
        "meaning": "Membayar tunai",
        "mnemonic": "Membayar pakai uang tunai. Di banyak toko kecil atau kafe Jerman, pembayaran tunai masih sangat umum.",
        "speakText": "bar bezahlen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-003",
      "title": "Kata Sandang Benda: der, die, das & ein/eine",
      "formula": "der / ein • die / eine • das / ein  (Jamak selalu: die)",
      "formulaReading": "der Tisch (/deːɐ̯ tɪʃ/) • die Lampe • das Buch • die Bücher",
      "explanation": "Hafalkan setiap kata benda bersama kata sandangnya sejak awal (misal 'der Kaffee', 'das Wasser', 'die Kasse').",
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
    "headline": "Latihan Dengar & Ucap: Belanja & Bayar",
    "subtitle": "Latih ungkapan menanyakan harga, memilih cara bayar tunai/kartu, dan memuji makanan.",
    "items": [
      {
        "symbol": "mit Karte zahlen",
        "reading": "/mɪt ˈkaʁtə ˈtsaːlən/",
        "meaning": "Membayar dengan kartu",
        "mnemonic": "Sebut 'Ich möchte mit Karte zahlen' kalau ingin membayar pakai kartu debit/kredit.",
        "speakText": "mit Karte zahlen"
      },
      {
        "symbol": "Was kostet das?",
        "reading": "/vas ˈkɔstət das/",
        "meaning": "Berapa harganya?",
        "mnemonic": "Kalimat wajib saat belanja! 'W' dibaca 'v' ('vas KOS-tet das?').",
        "speakText": "Was kostet das?"
      },
      {
        "symbol": "günstig",
        "reading": "/ˈɡʏnstɪç/",
        "meaning": "Terjangkau / murah",
        "mnemonic": "Lebih sopan dan positif daripada 'billig' (murah/murahan) — artinya 'harganya terjangkau'.",
        "speakText": "günstig"
      },
      {
        "symbol": "teuer",
        "reading": "/ˈtɔɪ̯ɐ/",
        "meaning": "Mahal",
        "mnemonic": "Artinya 'mahal'; ingat gabungan 'eu' dibaca 'oi' ('TOI-a').",
        "speakText": "teuer"
      },
      {
        "symbol": "lecker",
        "reading": "/ˈlɛkɐ/",
        "meaning": "Enak / lezat",
        "mnemonic": "Kata santai paling populer di Jerman untuk memuji makanan yang enak ('Das ist sehr lecker!').",
        "speakText": "lecker"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-003",
      "title": "Kata Sandang Benda: der, die, das & ein/eine",
      "formula": "der / ein • die / eine • das / ein  (Jamak selalu: die)",
      "formulaReading": "der Tisch (/deːɐ̯ tɪʃ/) • die Lampe • das Buch • die Bücher",
      "explanation": "Hafalkan setiap kata benda bersama kata sandangnya sejak awal (misal 'der Kaffee', 'das Wasser', 'die Kasse').",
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
    "headline": "Kosakata: Kantor, Meja Kerja & Perangkat",
    "subtitle": "Kenali benda-benda di sekitar meja kerja, komputer, email, dan komunikasi kantor.",
    "items": [
      {
        "symbol": "das Büro",
        "reading": "/das byˈʁoː/",
        "meaning": "Kantor",
        "mnemonic": "Serapan dari bahasa Prancis ('biro'), huruf 'ü' dibaca bibir bulat 'u' + lidah 'i' ('byue-RO').",
        "speakText": "das Büro"
      },
      {
        "symbol": "der Schreibtisch",
        "reading": "/deːɐ̯ ˈʃʁaɪ̯ptɪʃ/",
        "meaning": "Meja tulis / meja kerja",
        "mnemonic": "Gabungan 'schreiben' (menulis) + 'Tisch' (meja). Dua kali bunyi 'sy' dari 'sch'!",
        "speakText": "der Schreibtisch"
      },
      {
        "symbol": "der Computer",
        "reading": "/deːɐ̯ kɔmˈpjuːtɐ/",
        "meaning": "Komputer",
        "mnemonic": "Sama persis dengan bahasa Inggris, hanya saja memakai kata sandang 'der' dan huruf kapital C.",
        "speakText": "der Computer"
      },
      {
        "symbol": "die E-Mail",
        "reading": "/diː ˈiːmeːl/",
        "meaning": "Surel / email",
        "mnemonic": "Selalu ditulis dengan tanda hubung dan dua huruf kapital 'E-Mail', kata sandangnya 'die'.",
        "speakText": "die E-Mail"
      },
      {
        "symbol": "das Telefon",
        "reading": "/das teleˈfoːn/",
        "meaning": "Telepon",
        "mnemonic": "Pengucapannya jelas per suku kata ('te-le-FON'), kata sandangnya 'das'.",
        "speakText": "das Telefon"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-004",
      "title": "Akhiran Kata Kerja Sesuai Subjek",
      "formula": "ich -e • du -st • er/sie/es -t • wir/Sie -en",
      "formulaReading": "ich wohne • du wohnst • er spricht (/eːɐ̯ ʃpʁɪçt/) • wir sprechen",
      "explanation": "Buang akhiran '-en' dari kata kerja dasar, lalu pasang akhiran sesuai pelakunya (misal: arbeiten, wohnen, schicken).",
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
    "headline": "Pola Kalimat: Akhiran Kata Kerja Sesuai Subjek",
    "subtitle": "Pelajari bagaimana akhiran kata kerja berubah mengikuti siapa pelakunya (ich, du, er/sie, wir).",
    "items": [
      {
        "symbol": "der Kollege",
        "reading": "/deːɐ̯ kɔˈleːɡə/",
        "meaning": "Rekan kerja (pria)",
        "mnemonic": "Rekan kerja laki-laki. Untuk rekan kerja perempuan, tambahkan '-in' → 'die Kollegin'.",
        "speakText": "der Kollege"
      },
      {
        "symbol": "die Kollegin",
        "reading": "/diː kɔˈleːɡɪn/",
        "meaning": "Rekan kerja (wanita)",
        "mnemonic": "Akhiran '-in' adalah penanda profesi atau peran perempuan dalam bahasa Jerman, selalu pakai 'die'.",
        "speakText": "die Kollegin"
      },
      {
        "symbol": "der Chef",
        "reading": "/deːɐ̯ ʃɛf/",
        "meaning": "Atasan / bos",
        "mnemonic": "Atasan atau bos laki-laki (perempuan: 'die Chefin'). Diucapkan seperti 'syef', bukan 'cef'.",
        "speakText": "der Chef"
      },
      {
        "symbol": "die Pause",
        "reading": "/diː ˈpaʊ̯zə/",
        "meaning": "Waktu istirahat",
        "mnemonic": "Waktu istirahat kerja atau kuliah ('die Mittagspause' = istirahat makan siang).",
        "speakText": "die Pause"
      },
      {
        "symbol": "der Kalender",
        "reading": "/deːɐ̯ kaˈlɛndɐ/",
        "meaning": "Kalender",
        "mnemonic": "Sama seperti 'kalender' di bahasa Indonesia, penekanan di tengah ('ka-LEN-da').",
        "speakText": "der Kalender"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-004",
      "title": "Akhiran Kata Kerja Sesuai Subjek",
      "formula": "ich -e • du -st • er/sie/es -t • wir/Sie -en",
      "formulaReading": "ich wohne • du wohnst • er spricht (/eːɐ̯ ʃpʁɪçt/) • wir sprechen",
      "explanation": "Buang akhiran '-en' dari kata kerja dasar, lalu pasang akhiran sesuai pelakunya (misal: arbeiten, wohnen, schicken).",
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
    "headline": "Latihan Dengar & Ucap: Aktivitas di Kantor",
    "subtitle": "Latih kata kerja dan benda harian yang sering muncul saat bekerja atau magang.",
    "items": [
      {
        "symbol": "das Dokument",
        "reading": "/das dokuˈmɛnt/",
        "meaning": "Dokumen",
        "mnemonic": "Kata benda 'das' untuk berkas atau file resmi; sangat sering muncul di kantor dan kampus.",
        "speakText": "das Dokument"
      },
      {
        "symbol": "der Drucker",
        "reading": "/deːɐ̯ ˈdʁʊkɐ/",
        "meaning": "Printer",
        "mnemonic": "Dari kata kerja 'drucken' (mencetak). Jangan tertukar dengan 'drücken' (menekan tombol)!",
        "speakText": "der Drucker"
      },
      {
        "symbol": "das Passwort",
        "reading": "/das ˈpasvɔʁt/",
        "meaning": "Kata sandi",
        "mnemonic": "Gabungan 'Pass' + 'Wort' (kata). Ingat 'W' dibaca 'v' ('PAS-vort').",
        "speakText": "das Passwort"
      },
      {
        "symbol": "arbeiten",
        "reading": "/ˈaʁbaɪ̯tn̩/",
        "meaning": "Bekerja",
        "mnemonic": "Kata kerja dasar 'bekerja' ('ei' dibaca 'ai'). Untuk 'ich' jadi 'ich arbeite'.",
        "speakText": "arbeiten"
      },
      {
        "symbol": "schicken",
        "reading": "/ˈʃɪkn̩/",
        "meaning": "Mengirim",
        "mnemonic": "Kata kerja 'mengirim' (email, pesan, paket). Awalan 'sch' selalu dibaca 'sy' ('SYI-kn').",
        "speakText": "schicken"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-004",
      "title": "Akhiran Kata Kerja Sesuai Subjek",
      "formula": "ich -e • du -st • er/sie/es -t • wir/Sie -en",
      "formulaReading": "ich wohne • du wohnst • er spricht (/eːɐ̯ ʃpʁɪçt/) • wir sprechen",
      "explanation": "Buang akhiran '-en' dari kata kerja dasar, lalu pasang akhiran sesuai pelakunya (misal: arbeiten, wohnen, schicken).",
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
    "headline": "Kosakata: Profesi & Bidang Pekerjaan",
    "subtitle": "Kenali nama-nama profesi populer di Jerman serta bentuknya untuk laki-laki dan perempuan.",
    "items": [
      {
        "symbol": "der Beruf",
        "reading": "/deːɐ̯ bəˈʁuːf/",
        "meaning": "Profesi / pekerjaan",
        "mnemonic": "Artinya 'profesi / pekerjaan'. Pertanyaan klasik: 'Was sind Sie von Beruf?' (Apa profesi Anda?).",
        "speakText": "der Beruf"
      },
      {
        "symbol": "der Ingenieur",
        "reading": "/deːɐ̯ ɪnʒeˈni̯øːɐ̯/",
        "meaning": "Insinyur",
        "mnemonic": "Profesi insinyur (serapan Prancis); bentuk perempuannya 'die Ingenieurin'.",
        "speakText": "der Ingenieur"
      },
      {
        "symbol": "der Arzt",
        "reading": "/deːɐ̯ aːɐ̯tst/",
        "meaning": "Dokter",
        "mnemonic": "Dokter laki-laki (perempuan: 'die Ärztin'). Huruf 'z' di tengah dibaca 'ts' ('artst').",
        "speakText": "der Arzt"
      },
      {
        "symbol": "die Krankenschwester",
        "reading": "/diː ˈkʁaŋkn̩ˌʃvɛstɐ/",
        "meaning": "Perawat",
        "mnemonic": "Istilah populer untuk perawat (secara harfiah: 'saudari orang sakit'). Istilah modernnya 'Pflegefachkraft'.",
        "speakText": "die Krankenschwester"
      },
      {
        "symbol": "der Programmierer",
        "reading": "/deːɐ̯ pʁoɡʁaˈmiːʁɐ/",
        "meaning": "Pemrogram / developer",
        "mnemonic": "Developer atau pemrogram (perempuan: 'die Programmiererin').",
        "speakText": "der Programmierer"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-005",
      "title": "Objek Langsung: Perubahan der → den & ein → einen",
      "formula": "Kata benda 'der' jadi objek → den / einen  |  die & das tetap sama",
      "formulaReading": "Ich suche den Ausgang (/ɪç ˈzuːxə deːn ˈaʊ̯sɡaŋ/)",
      "explanation": "Kabar baik: saat menjadi objek langsung (misal setelah 'haben' atau 'brauchen'), hanya kata benda 'der' yang berubah bentuk!",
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
    "headline": "Pola Kalimat: Objek Langsung (der → den, ein → einen)",
    "subtitle": "Saat kata benda 'der' menjadi objek yang dikenai tindakan, bentuknya berubah menjadi 'den / einen'.",
    "items": [
      {
        "symbol": "der Lehrer",
        "reading": "/deːɐ̯ ˈleːʁɐ/",
        "meaning": "Guru",
        "mnemonic": "Guru laki-laki (perempuan: 'die Lehrerin'). Huruf 'h' setelah 'e' memanjangkan bunyi 'e'.",
        "speakText": "der Lehrer"
      },
      {
        "symbol": "der Student",
        "reading": "/deːɐ̯ ʃtuˈdɛnt/",
        "meaning": "Mahasiswa",
        "mnemonic": "Mahasiswa laki-laki (perempuan: 'die Studentin'). Awalan 'St-' dibaca 'syt-' ('sytu-DENT').",
        "speakText": "der Student"
      },
      {
        "symbol": "der Koch",
        "reading": "/deːɐ̯ kɔx/",
        "meaning": "Koki",
        "mnemonic": "Koki laki-laki (perempuan: 'die Köchin'). Bunyi 'ch' setelah 'o' dibaca 'kh'.",
        "speakText": "der Koch"
      },
      {
        "symbol": "der Architekt",
        "reading": "/deːɐ̯ aʁçiˈtɛkt/",
        "meaning": "Arsitek",
        "mnemonic": "Arsitek laki-laki (perempuan: 'die Architektin').",
        "speakText": "der Architekt"
      },
      {
        "symbol": "die Firma",
        "reading": "/diː ˈfɪʁma/",
        "meaning": "Perusahaan",
        "mnemonic": "Perusahaan atau tempat bekerja ('Ich arbeite bei einer Firma in Berlin.').",
        "speakText": "die Firma"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-005",
      "title": "Objek Langsung: Perubahan der → den & ein → einen",
      "formula": "Kata benda 'der' jadi objek → den / einen  |  die & das tetap sama",
      "formulaReading": "Ich suche den Ausgang (/ɪç ˈzuːxə deːn ˈaʊ̯sɡaŋ/)",
      "explanation": "Kabar baik: saat menjadi objek langsung (misal setelah 'haben' atau 'brauchen'), hanya kata benda 'der' yang berubah bentuk!",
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
    "headline": "Latihan Dengar & Ucap: Kerja, Magang & Vokasi",
    "subtitle": "Latih istilah penting tentang perusahaan, magang (Praktikum), dan jam kerja di Jerman.",
    "items": [
      {
        "symbol": "die Ausbildung",
        "reading": "/diː ˈaʊ̯sbɪldʊŋ/",
        "meaning": "Pelatihan vokasi kerja",
        "mnemonic": "Program pelatihan vokasi berbayar khas Jerman (belajar teori + praktik kerja di perusahaan).",
        "speakText": "die Ausbildung"
      },
      {
        "symbol": "das Praktikum",
        "reading": "/das ˈpʁaktikʊm/",
        "meaning": "Program magang",
        "mnemonic": "Program magang di perusahaan atau lembaga; sangat umum bagi mahasiswa di Jerman.",
        "speakText": "das Praktikum"
      },
      {
        "symbol": "die Arbeitszeit",
        "reading": "/diː ˈaʁbaɪ̯tstsaɪ̯t/",
        "meaning": "Jam kerja",
        "mnemonic": "Gabungan 'Arbeit' (kerja) + 'Zeit' (waktu) = jam kerja.",
        "speakText": "die Arbeitszeit"
      },
      {
        "symbol": "Vollzeit",
        "reading": "/ˈfɔltsaɪ̯t/",
        "meaning": "Penuh waktu (full-time)",
        "mnemonic": "Kerja penuh waktu (biasanya 38–40 jam per minggu di Jerman). 'V' dibaca 'f', 'Z' dibaca 'ts'.",
        "speakText": "Vollzeit"
      },
      {
        "symbol": "Teilzeit",
        "reading": "/ˈtaɪ̯ltsaɪ̯t/",
        "meaning": "Paruh waktu (part-time)",
        "mnemonic": "Kerja paruh waktu ('Teil' = sebagian + 'Zeit' = waktu). 'ei' dibaca 'ai' dua kali!",
        "speakText": "Teilzeit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-005",
      "title": "Objek Langsung: Perubahan der → den & ein → einen",
      "formula": "Kata benda 'der' jadi objek → den / einen  |  die & das tetap sama",
      "formulaReading": "Ich suche den Ausgang (/ɪç ˈzuːxə deːn ˈaʊ̯sɡaŋ/)",
      "explanation": "Kabar baik: saat menjadi objek langsung (misal setelah 'haben' atau 'brauchen'), hanya kata benda 'der' yang berubah bentuk!",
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
    "headline": "Kosakata: Kelas, Kampus & Alat Belajar",
    "subtitle": "Kenali perlengkapan belajar, ruang kelas, buku, dan kosakata dasar kehidupan kampus.",
    "items": [
      {
        "symbol": "die Universität",
        "reading": "/diː univɛʁziˈtɛːt/",
        "meaning": "Universitas",
        "mnemonic": "Di percakapan sehari-hari, mahasiswa Jerman hampir selalu menyingkatnya menjadi 'die Uni'.",
        "speakText": "die Universität"
      },
      {
        "symbol": "der Kurs",
        "reading": "/deːɐ̯ kʊʁs/",
        "meaning": "Kursus / kelas",
        "mnemonic": "Kelas atau kursus, misalnya 'der Deutschkurs' (kursus bahasa Jerman).",
        "speakText": "der Kurs"
      },
      {
        "symbol": "das Buch",
        "reading": "/das buːx/",
        "meaning": "Buku",
        "mnemonic": "Buku (jamak: 'die Bücher'). Bunyi 'ch' setelah 'u' diucapkan 'kh' ('bukh').",
        "speakText": "das Buch"
      },
      {
        "symbol": "das Heft",
        "reading": "/das hɛft/",
        "meaning": "Buku catatan",
        "mnemonic": "Buku tulis atau buku catatan tipis untuk kelas.",
        "speakText": "das Heft"
      },
      {
        "symbol": "der Stift",
        "reading": "/deːɐ̯ ʃtɪft/",
        "meaning": "Pena / alat tulis",
        "mnemonic": "Alat tulis umum seperti pulpen atau pensil. Awalan 'St-' dibaca 'syt-' ('sytift').",
        "speakText": "der Stift"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-006",
      "title": "Menyangkal Kalimat: nicht vs. kein",
      "formula": "kein/keine + Kata Benda  |  nicht + Kata Kerja / Kata Sifat",
      "formulaReading": "Ich habe keine Zeit (/ˈkaɪ̯nə tsaɪ̯t/) • Das stimmt nicht (/nɪçt/)",
      "explanation": "Pakai 'kein/keine' untuk mengganti 'tidak punya / bukan' di depan kata benda, dan pakai 'nicht' untuk menyangkal aksi atau sifat.",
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
    "headline": "Pola Kalimat: Cara Menyangkal dengan nicht & kein",
    "subtitle": "Bedakan kapan memakai 'kein' (untuk tidak punya benda) dan kapan memakai 'nicht' (untuk kata kerja/sifat).",
    "items": [
      {
        "symbol": "das Wörterbuch",
        "reading": "/das ˈvœʁtɐbuːx/",
        "meaning": "Kamus",
        "mnemonic": "Gabungan 'Wörter' (kata-kata) + 'Buch' (buku) = kamus! Latih bunyi 'ö' dan 'ch'.",
        "speakText": "das Wörterbuch"
      },
      {
        "symbol": "die Hausaufgabe",
        "reading": "/diː ˈhaʊ̯sʔaʊ̯fˌɡaːbə/",
        "meaning": "Pekerjaan rumah (PR)",
        "mnemonic": "Gabungan 'Haus' (rumah) + 'Aufgabe' (tugas) = PR. Biasanya dipakai bentuk jamak: 'die Hausaufgaben'.",
        "speakText": "die Hausaufgabe"
      },
      {
        "symbol": "die Frage",
        "reading": "/diː ˈfʁaːɡə/",
        "meaning": "Pertanyaan",
        "mnemonic": "Pertanyaan. Ungkapan wajib di kelas: 'Ich habe eine Frage!' (Saya punya satu pertanyaan!).",
        "speakText": "die Frage"
      },
      {
        "symbol": "die Antwort",
        "reading": "/diː ˈantvɔʁt/",
        "meaning": "Jawaban",
        "mnemonic": "Jawaban; 'W' dibaca 'v' ('ANT-vort').",
        "speakText": "die Antwort"
      },
      {
        "symbol": "die Prüfung",
        "reading": "/diː ˈpʁyːfʊŋ/",
        "meaning": "Ujian",
        "mnemonic": "Ujian resmi, misalnya 'die Deutschprüfung'. Latih bunyi 'ü' dan akhiran '-ng'.",
        "speakText": "die Prüfung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-006",
      "title": "Menyangkal Kalimat: nicht vs. kein",
      "formula": "kein/keine + Kata Benda  |  nicht + Kata Kerja / Kata Sifat",
      "formulaReading": "Ich habe keine Zeit (/ˈkaɪ̯nə tsaɪ̯t/) • Das stimmt nicht (/nɪçt/)",
      "explanation": "Pakai 'kein/keine' untuk mengganti 'tidak punya / bukan' di depan kata benda, dan pakai 'nicht' untuk menyangkal aksi atau sifat.",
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
    "headline": "Latihan Dengar & Ucap: Belajar di Kelas",
    "subtitle": "Latih kata kerja inti belajar seperti membaca, menulis, memahami, dan mengulangi.",
    "items": [
      {
        "symbol": "lernen",
        "reading": "/ˈlɛʁnən/",
        "meaning": "Belajar",
        "mnemonic": "Belajar atau menghafal sesuatu ('Ich lerne Deutsch.').",
        "speakText": "lernen"
      },
      {
        "symbol": "lesen",
        "reading": "/ˈleːzn̩/",
        "meaning": "Membaca",
        "mnemonic": "Membaca. Hati-hati saat dipakai untuk 'du/er/sie': vokalnya berubah jadi 'liest'.",
        "speakText": "lesen"
      },
      {
        "symbol": "schreiben",
        "reading": "/ˈʃʁaɪ̯bn̩/",
        "meaning": "Menulis",
        "mnemonic": "Menulis; 'sch' dibaca 'sy' dan 'ei' dibaca 'ai' ('SYRAI-bn').",
        "speakText": "schreiben"
      },
      {
        "symbol": "verstehen",
        "reading": "/fɛɐ̯ˈʃteːən/",
        "meaning": "Mengerti / memahami",
        "mnemonic": "Mengerti atau memahami ('Ich verstehe das!'). Huruf 'V' dibaca 'f'.",
        "speakText": "verstehen"
      },
      {
        "symbol": "wiederholen",
        "reading": "/viːdɐˈhoːlən/",
        "meaning": "Mengulangi",
        "mnemonic": "Mengulangi lagi; 'ie' dibaca 'i' panjang. Bilang 'Bitte wiederholen Sie!' kalau belum jelas.",
        "speakText": "wiederholen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-006",
      "title": "Menyangkal Kalimat: nicht vs. kein",
      "formula": "kein/keine + Kata Benda  |  nicht + Kata Kerja / Kata Sifat",
      "formulaReading": "Ich habe keine Zeit (/ˈkaɪ̯nə tsaɪ̯t/) • Das stimmt nicht (/nɪçt/)",
      "explanation": "Pakai 'kein/keine' untuk mengganti 'tidak punya / bukan' di depan kata benda, dan pakai 'nicht' untuk menyangkal aksi atau sifat.",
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
    "headline": "Kosakata: Aktivitas Harian dari Pagi ke Malam",
    "subtitle": "Kenali kata kerja aktivitas sehari-hari seperti bangun tidur, mulai belajar, belanja, hingga pulang.",
    "items": [
      {
        "symbol": "aufstehen",
        "reading": "/ˈaʊ̯fʃteːən/",
        "meaning": "Bangun tidur",
        "mnemonic": "Bangun tidur. Saat dipakai dalam kalimat berita, awalan 'auf' pindah ke ujung: 'Ich stehe um 7 Uhr auf.'",
        "speakText": "aufstehen"
      },
      {
        "symbol": "anfangen",
        "reading": "/ˈanfaŋən/",
        "meaning": "Mulai / memulai",
        "mnemonic": "Mulai ('Der Kurs fängt um 9 Uhr an.'). Awalan 'an' selalu pindah ke akhir kalimat.",
        "speakText": "anfangen"
      },
      {
        "symbol": "aufhören",
        "reading": "/ˈaʊ̯fhøːʁən/",
        "meaning": "Berhenti / selesai",
        "mnemonic": "Berhenti atau selesai; bulatkan bibir 'o' lalu ucapkan 'e' untuk 'ö'.",
        "speakText": "aufhören"
      },
      {
        "symbol": "einkaufen",
        "reading": "/ˈaɪ̯nkaʊ̯fn̩/",
        "meaning": "Berbelanja",
        "mnemonic": "Berbelanja kebutuhan harian; 'ei' dibaca 'ai' ('AIN-kau-fn').",
        "speakText": "einkaufen"
      },
      {
        "symbol": "abfahren",
        "reading": "/ˈapfaːʁən/",
        "meaning": "Berangkat (kendaraan)",
        "mnemonic": "Berangkat (khusus kendaraan seperti kereta atau bus). Lawannya adalah 'ankommen' (tiba).",
        "speakText": "abfahren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-007",
      "title": "Kata Kerja Bantu: können, müssen, möchten, wollen",
      "formula": "[Subjek] + [kann / muss / möchte] + ... + [Kata Kerja Dasar di Akhir]",
      "formulaReading": "Ich muss morgen früh aufstehen (/ɪç mʊs ˈmɔʁɡn̩ fʁyː ˈaʊ̯fʃteːən/)",
      "explanation": "Saat memakai kata kerja bantu di posisi ke-2, kata kerja utamanya langsung ditaruh utuh di paling belakang kalimat.",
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
    "headline": "Pola Kalimat: Kata Kerja Bantu (können, müssen, möchten)",
    "subtitle": "Pelajari cara bilang 'bisa', 'harus', dan 'ingin' dengan meletakkan kata kerja utama di ujung kalimat.",
    "items": [
      {
        "symbol": "ankommen",
        "reading": "/ˈankɔmən/",
        "meaning": "Tiba / sampai",
        "mnemonic": "Tiba atau sampai di tujuan ('Der Zug kommt pünktlich an.').",
        "speakText": "ankommen"
      },
      {
        "symbol": "umsteigen",
        "reading": "/ˈʊmʃtaɪ̯ɡn̩/",
        "meaning": "Transit / pindah kendaraan",
        "mnemonic": "Pindah jalur atau transit kereta/bus; 'st' di tengah setelah 'um-' tetap dibaca 'syt' ('UM-sytai-gn').",
        "speakText": "umsteigen"
      },
      {
        "symbol": "anrufen",
        "reading": "/ˈanʁuːfn̩/",
        "meaning": "Menelepon",
        "mnemonic": "Menelepon seseorang ('Ich rufe dich morgen an.').",
        "speakText": "anrufen"
      },
      {
        "symbol": "einladen",
        "reading": "/ˈaɪ̯nlaːdn̩/",
        "meaning": "Mengundang",
        "mnemonic": "Mengundang teman atau mentraktir makan ('Ich lade dich ein!').",
        "speakText": "einladen"
      },
      {
        "symbol": "mitbringen",
        "reading": "/ˈmɪtbʁɪŋən/",
        "meaning": "Membawa serta",
        "mnemonic": "Membawa sesuatu ikut serta saat berkunjung ('Ich bringe Kuchen mit.').",
        "speakText": "mitbringen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-007",
      "title": "Kata Kerja Bantu: können, müssen, möchten, wollen",
      "formula": "[Subjek] + [kann / muss / möchte] + ... + [Kata Kerja Dasar di Akhir]",
      "formulaReading": "Ich muss morgen früh aufstehen (/ɪç mʊs ˈmɔʁɡn̩ fʁyː ˈaʊ̯fʃteːən/)",
      "explanation": "Saat memakai kata kerja bantu di posisi ke-2, kata kerja utamanya langsung ditaruh utuh di paling belakang kalimat.",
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
    "headline": "Latihan Dengar & Ucap: Rencana & Kegiatan Harian",
    "subtitle": "Latih dialog sehari-hari saat mengajak teman, menelepon, atau mengatur jadwal.",
    "items": [
      {
        "symbol": "mitkommen",
        "reading": "/ˈmɪtkɔmən/",
        "meaning": "Ikut bersama",
        "mnemonic": "Ikut pergi bersama seseorang ('Kommst du mit?' = Kamu mau ikut?).",
        "speakText": "mitkommen"
      },
      {
        "symbol": "aufräumen",
        "reading": "/ˈaʊ̯fʁɔɪ̯mən/",
        "meaning": "Membereskan / merapikan",
        "mnemonic": "Membereskan atau merapikan kamar/meja; ingat 'äu' dibaca 'oi' ('AUF-roi-mn').",
        "speakText": "aufräumen"
      },
      {
        "symbol": "fernsehen",
        "reading": "/ˈfɛʁnzeːən/",
        "meaning": "Menonton TV",
        "mnemonic": "Menonton TV ('fern' = jauh + 'sehen' = melihat). Saat dipakai: 'Ich sehe abends fern.'",
        "speakText": "fernsehen"
      },
      {
        "symbol": "ausfüllen",
        "reading": "/ˈaʊ̯sfʏlən/",
        "meaning": "Mengisi (formulir)",
        "mnemonic": "Mengisi formulir pendaftaran atau dokumen; latih bunyi 'ü' pendek.",
        "speakText": "ausfüllen"
      },
      {
        "symbol": "zurückkommen",
        "reading": "/tsuˈʁʏkkɔmən/",
        "meaning": "Kembali / pulang",
        "mnemonic": "Kembali atau pulang lagi; huruf 'Z' dibaca 'ts' dan 'ü' bibir bulat ('tsu-RYUEK-ko-mn').",
        "speakText": "zurückkommen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-007",
      "title": "Kata Kerja Bantu: können, müssen, möchten, wollen",
      "formula": "[Subjek] + [kann / muss / möchte] + ... + [Kata Kerja Dasar di Akhir]",
      "formulaReading": "Ich muss morgen früh aufstehen (/ɪç mʊs ˈmɔʁɡn̩ fʁyː ˈaʊ̯fʃteːən/)",
      "explanation": "Saat memakai kata kerja bantu di posisi ke-2, kata kerja utamanya langsung ditaruh utuh di paling belakang kalimat.",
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
    "headline": "Kosakata: Ungkapan & Respons Alami Harian",
    "subtitle": "Kuasai frasa pendek siap pakai agar obrolanmu terdengar hangat, spontan, dan akrab.",
    "items": [
      {
        "symbol": "Kein Problem!",
        "reading": "/kaɪ̯n pʁoˈbleːm/",
        "meaning": "Tidak masalah!",
        "mnemonic": "Respons santai dan ramah saat seseorang berterima kasih atau minta maaf ('ei' dibaca 'ai').",
        "speakText": "Kein Problem!"
      },
      {
        "symbol": "Alles klar",
        "reading": "/ˈaləs klaːɐ̯/",
        "meaning": "Baik, paham / beres",
        "mnemonic": "Sangat sering terdengar di Jerman! Artinya 'Oke, paham / beres semua.'",
        "speakText": "Alles klar"
      },
      {
        "symbol": "Genau!",
        "reading": "/ɡəˈnaʊ̯/",
        "meaning": "Tepat sekali!",
        "mnemonic": "Kata andalan penutur asli untuk menyetujui lawan bicara ('Betul sekali / persis!').",
        "speakText": "Genau!"
      },
      {
        "symbol": "Wie bitte?",
        "reading": "/viː ˈbɪtə/",
        "meaning": "Maaf, bisa diulangi?",
        "mnemonic": "Cara paling sopan meminta lawan bicara mengulang ucapannya jika kamu kurang dengar.",
        "speakText": "Wie bitte?"
      },
      {
        "symbol": "Langsamer, bitte",
        "reading": "/ˈlaŋzaːmɐ ˈbɪtə/",
        "meaning": "Tolong lebih pelan",
        "mnemonic": "Kalimat penyelamat pemula! Sebut ini kalau lawan bicara ngomong bahasa Jerman terlalu cepat.",
        "speakText": "Langsamer, bitte"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-008",
      "title": "Kata Kerja Terpisah (anfangen, einkaufen, aufstehen)",
      "formula": "[Subjek] + [Inti Kata Kerja di Posisi 2] + ... + [Awalan di Akhir]",
      "formulaReading": "Der Kurs fängt um neun Uhr an (/fɛŋt ... an/)",
      "explanation": "Awalan seperti an-, auf-, ein-, mit-, zurück- pindah ke ujung kalimat berita (contoh: 'Ich kaufe heute ein.').",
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
    "headline": "Pola Kalimat: Kata Kerja yang Awalannya Pindah ke Akhir",
    "subtitle": "Beberapa kata kerja Jerman (anfangen, einkaufen, aufstehen) memisahkan awalannya ke ujung kalimat.",
    "items": [
      {
        "symbol": "Ich weiß nicht",
        "reading": "/ɪç vaɪ̯s nɪçt/",
        "meaning": "Saya tidak tahu",
        "mnemonic": "Artinya 'Saya tidak tahu'; ingat 'W' = 'v', 'ei' = 'ai', dan 'ß' = 's' tajam ('ikh vais nikht').",
        "speakText": "Ich weiß nicht"
      },
      {
        "symbol": "Das stimmt",
        "reading": "/das ʃtɪmt/",
        "meaning": "Itu benar",
        "mnemonic": "Artinya 'Itu benar / memang begitu'; awalan 'st-' dibaca 'syt-' ('das sytimt').",
        "speakText": "Das stimmt"
      },
      {
        "symbol": "Tut mir leid",
        "reading": "/tuːt miːɐ̯ laɪ̯t/",
        "meaning": "Maafkan saya",
        "mnemonic": "Ungkapan maaf yang hangat dan singkat; versi lengkapnya 'Es tut mir leid.'",
        "speakText": "Tut mir leid"
      },
      {
        "symbol": "Moment bitte",
        "reading": "/moˈmɛnt ˈbɪtə/",
        "meaning": "Sebentar ya",
        "mnemonic": "Artinya 'Sebentar ya / tunggu sebentar' saat kamu butuh waktu mengecek sesuatu.",
        "speakText": "Moment bitte"
      },
      {
        "symbol": "Gute Idee!",
        "reading": "/ˈɡuːtə iˈdeː/",
        "meaning": "Ide bagus!",
        "mnemonic": "Cara santai memuji saran teman ('Ide bagus!').",
        "speakText": "Gute Idee!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-008",
      "title": "Kata Kerja Terpisah (anfangen, einkaufen, aufstehen)",
      "formula": "[Subjek] + [Inti Kata Kerja di Posisi 2] + ... + [Awalan di Akhir]",
      "formulaReading": "Der Kurs fängt um neun Uhr an (/fɛŋt ... an/)",
      "explanation": "Awalan seperti an-, auf-, ein-, mit-, zurück- pindah ke ujung kalimat berita (contoh: 'Ich kaufe heute ein.').",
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
    "headline": "Latihan Dengar & Ucap: Ucapan Ramah & Situasi Sosial",
    "subtitle": "Latih ucapan sehari-hari seperti selamat makan, semoga sukses, dan selamat berakhir pekan.",
    "items": [
      {
        "symbol": "Bis bald!",
        "reading": "/bɪs balt/",
        "meaning": "Sampai jumpa segera!",
        "mnemonic": "Pamitan akrab artinya 'Sampai ketemu lagi segera!'",
        "speakText": "Bis bald!"
      },
      {
        "symbol": "Schönes Wochenende!",
        "reading": "/ˈʃøːnəs ˈvɔxn̩ʔɛndə/",
        "meaning": "Selamat berakhir pekan!",
        "mnemonic": "Ucapan wajib setiap hari Jumat sore sebelum pulang kerja atau kuliah di Jerman.",
        "speakText": "Schönes Wochenende!"
      },
      {
        "symbol": "Guten Appetit!",
        "reading": "/ˈɡuːtn̩ apeˈtiːt/",
        "meaning": "Selamat makan!",
        "mnemonic": "Selalu diucapkan sebelum mulai makan bersama di Jerman.",
        "speakText": "Guten Appetit!"
      },
      {
        "symbol": "Gesundheit!",
        "reading": "/ɡəˈzʊnthaɪ̯t/",
        "meaning": "Semoga sehat selalu! (saat bersin)",
        "mnemonic": "Diucapkan saat seseorang bersin — artinya mendoakan kesehatan ('Semoga sehat!').",
        "speakText": "Gesundheit!"
      },
      {
        "symbol": "Viel Erfolg!",
        "reading": "/fiːl ɛɐ̯ˈfɔlk/",
        "meaning": "Semoga sukses!",
        "mnemonic": "Ucapan semangat sebelum ujian, wawancara, atau proyek baru ('V' dibaca 'f').",
        "speakText": "Viel Erfolg!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-008",
      "title": "Kata Kerja Terpisah (anfangen, einkaufen, aufstehen)",
      "formula": "[Subjek] + [Inti Kata Kerja di Posisi 2] + ... + [Awalan di Akhir]",
      "formulaReading": "Der Kurs fängt um neun Uhr an (/fɛŋt ... an/)",
      "explanation": "Awalan seperti an-, auf-, ein-, mit-, zurück- pindah ke ujung kalimat berita (contoh: 'Ich kaufe heute ein.').",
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
    "headline": "Kosakata: Memahami Petunjuk & Lembar Soal",
    "subtitle": "Kenali kata-kata penting yang sering muncul di buku latihan, papan informasi, dan ujian A1.",
    "items": [
      {
        "symbol": "richtig",
        "reading": "/ˈʁɪçtɪç/",
        "meaning": "Benar",
        "mnemonic": "Artinya 'benar' — pasangan tetap dari 'falsch' (salah) di soal bacaan & audio.",
        "speakText": "richtig"
      },
      {
        "symbol": "falsch",
        "reading": "/falʃ/",
        "meaning": "Salah",
        "mnemonic": "Artinya 'salah'; akhiran 'sch' dibaca 'sy' lembut ('fals').",
        "speakText": "falsch"
      },
      {
        "symbol": "das Beispiel",
        "reading": "/das ˈbaɪ̯ʃpiːl/",
        "meaning": "Contoh",
        "mnemonic": "Contoh soal; ingat 'ei' = 'ai' dan 'ie' = 'i' panjang dalam satu kata ('BAI-sypil')!",
        "speakText": "das Beispiel"
      },
      {
        "symbol": "die Aufgabe",
        "reading": "/diː ˈaʊ̯fɡaːbə/",
        "meaning": "Tugas / soal",
        "mnemonic": "Tugas atau butir soal dalam buku latihan maupun lembar ujian.",
        "speakText": "die Aufgabe"
      },
      {
        "symbol": "der Text",
        "reading": "/deːɐ̯ tɛkst/",
        "meaning": "Teks bacaan",
        "mnemonic": "Teks bacaan; pengucapannya sama seperti bahasa Indonesia/Inggris.",
        "speakText": "der Text"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-009",
      "title": "Sapaan Sopan (Sie) vs. Akrab (du) & Kalimat Perintah",
      "formula": "Sopan: [Kata Kerja + Sie!]  •  Akrab: [Komm! / Lies!]  •  Ramai: [Kommt!]",
      "formulaReading": "Nehmen Sie bitte Platz! (/ˈneːmən ziː ˈbɪtə plats/)",
      "explanation": "Gunakan 'Sie' untuk dosen, atasan, atau orang yang baru dikenal; gunakan 'du' untuk teman sebaya atau keluarga.",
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
    "headline": "Pola Kalimat: Sapaan Sopan (Sie) vs. Akrab (du) & Kalimat Perintah",
    "subtitle": "Bedakan cara memberi instruksi sopan kepada orang baru dan santai kepada teman akrab.",
    "items": [
      {
        "symbol": "die Anzeige",
        "reading": "/diː ˈantsaɪ̯ɡə/",
        "meaning": "Iklan / pengumuman",
        "mnemonic": "Iklan singkat atau pengumuman di koran/papan informasi; 'Z' = 'ts' dan 'ei' = 'ai'.",
        "speakText": "die Anzeige"
      },
      {
        "symbol": "das Schild",
        "reading": "/das ʃɪlt/",
        "meaning": "Papan tanda / rambu",
        "mnemonic": "Papan tanda atau rambu petunjuk di jalan, stasiun, maupun gedung ('sch' = 'sy').",
        "speakText": "das Schild"
      },
      {
        "symbol": "die Durchsage",
        "reading": "/diː ˈdʊʁçzaːɡə/",
        "meaning": "Pengumuman pengeras suara",
        "mnemonic": "Pengumuman lewat pengeras suara, misalnya di stasiun kereta atau bandara.",
        "speakText": "die Durchsage"
      },
      {
        "symbol": "das Formular",
        "reading": "/das fɔʁmuˈlaːɐ̯/",
        "meaning": "Formulir",
        "mnemonic": "Formulir pendaftaran yang sering diisi saat ujian menulis A1 atau urusan kantor.",
        "speakText": "das Formular"
      },
      {
        "symbol": "die Unterschrift",
        "reading": "/diː ˈʊntɐʃʁɪft/",
        "meaning": "Tanda tangan",
        "mnemonic": "Tanda tangan resmi di bagian bawah formulir ('sch' dibaca 'sy').",
        "speakText": "die Unterschrift"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-009",
      "title": "Sapaan Sopan (Sie) vs. Akrab (du) & Kalimat Perintah",
      "formula": "Sopan: [Kata Kerja + Sie!]  •  Akrab: [Komm! / Lies!]  •  Ramai: [Kommt!]",
      "formulaReading": "Nehmen Sie bitte Platz! (/ˈneːmən ziː ˈbɪtə plats/)",
      "explanation": "Gunakan 'Sie' untuk dosen, atasan, atau orang yang baru dikenal; gunakan 'du' untuk teman sebaya atau keluarga.",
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
    "headline": "Latihan Dengar & Ucap: Pengumuman & Instruksi",
    "subtitle": "Latih cara mengeja huruf, mengikuti pengumuman, dan merespons instruksi lisan.",
    "items": [
      {
        "symbol": "buchstabieren",
        "reading": "/buːxʃtaˈbiːʁən/",
        "meaning": "Mengeja huruf per huruf",
        "mnemonic": "Mengeja nama huruf demi huruf; sering diminta di bagian berbicara ujian A1.",
        "speakText": "buchstabieren"
      },
      {
        "symbol": "ankreuzen",
        "reading": "/ˈankʁɔɪ̯tsn̩/",
        "meaning": "Menyilang jawaban",
        "mnemonic": "Menyilang kotak jawaban yang benar di lembar soal ('eu' = 'oi', 'z' = 'ts').",
        "speakText": "ankreuzen"
      },
      {
        "symbol": "hören",
        "reading": "/ˈhøːʁən/",
        "meaning": "Mendengarkan",
        "mnemonic": "Mendengarkan (nama bagian ujian menyimak); bulatkan bibir 'o' lalu ucapkan 'e' untuk 'ö'.",
        "speakText": "hören"
      },
      {
        "symbol": "sprechen",
        "reading": "/ˈʃpʁɛçn̩/",
        "meaning": "Berbicara",
        "mnemonic": "Berbicara (nama bagian ujian bicara); awalan 'sp-' dibaca 'syp-'.",
        "speakText": "sprechen"
      },
      {
        "symbol": "die Information",
        "reading": "/diː ɪnfɔʁmaˈtsi̯oːn/",
        "meaning": "Informasi",
        "mnemonic": "Informasi; perhatikan akhiran '-tion' dalam bahasa Jerman dibaca '-tsion'.",
        "speakText": "die Information"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-009",
      "title": "Sapaan Sopan (Sie) vs. Akrab (du) & Kalimat Perintah",
      "formula": "Sopan: [Kata Kerja + Sie!]  •  Akrab: [Komm! / Lies!]  •  Ramai: [Kommt!]",
      "formulaReading": "Nehmen Sie bitte Platz! (/ˈneːmən ziː ˈbɪtə plats/)",
      "explanation": "Gunakan 'Sie' untuk dosen, atasan, atau orang yang baru dikenal; gunakan 'du' untuk teman sebaya atau keluarga.",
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
    "headline": "Kosakata: Kota, Stasiun Kereta & Arah Jalan",
    "subtitle": "Kenali kata benda penting saat naik kereta, mencari peron, dan menanyakan arah di kota Jerman.",
    "items": [
      {
        "symbol": "der Hauptbahnhof",
        "reading": "/deːɐ̯ ˈhaʊ̯ptbaːnˌhoːf/",
        "meaning": "Stasiun kereta utama",
        "mnemonic": "Stasiun kereta utama di pusat kota; di papan jadwal kereta biasanya disingkat 'Hbf'.",
        "speakText": "der Hauptbahnhof"
      },
      {
        "symbol": "das Gleis",
        "reading": "/das ɡlaɪ̯s/",
        "meaning": "Peron / jalur rel",
        "mnemonic": "Peron atau jalur rel kereta; ingat 'ei' dibaca 'ai' ('glais').",
        "speakText": "das Gleis"
      },
      {
        "symbol": "die Fahrkarte",
        "reading": "/diː ˈfaːɐ̯kaʁtə/",
        "meaning": "Tiket transportasi",
        "mnemonic": "Tiket kereta, bus, atau trem; huruf 'h' setelah 'a' memanjangkan bunyi 'a'.",
        "speakText": "die Fahrkarte"
      },
      {
        "symbol": "die Haltestelle",
        "reading": "/diː ˈhaltəʃtɛlə/",
        "meaning": "Halte bus / trem",
        "mnemonic": "Halte bus atau trem; gabungan 'halten' (berhenti) + 'Stelle' (tempat).",
        "speakText": "die Haltestelle"
      },
      {
        "symbol": "der Ausgang",
        "reading": "/deːɐ̯ ˈaʊ̯sɡaŋ/",
        "meaning": "Pintu keluar",
        "mnemonic": "Pintu keluar di stasiun, bandara, atau gedung; lawannya 'der Eingang'.",
        "speakText": "der Ausgang"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-010",
      "title": "Cerita Masa Lalu dalam Percakapan (haben / sein)",
      "formula": "[Subjek] + [habe / bin di Posisi 2] + ... + [ge-...-t / ge-...-en di Akhir]",
      "formulaReading": "Ich habe gekocht • Ich bin nach Köln gefahren (/ɡəˈfaːʁən/)",
      "explanation": "Mayoritas kata kerja memakai 'haben' untuk masa lalu, sedangkan kata kerja perpindahan tempat (gehen, fahren, fliegen) memakai 'sein'.",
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
    "contrastiveTip": "Hindari 'Ich habe gestern nach Berlin gefahren.'; bentuk baku Jerman adalah 'Ich bin gestern nach Berlin gefahren.' — 'fahren' menyatakan perpindahan dari A ke B, sehingga kata bantu masa lalunya wajib 'sein' ('bin gefahren')."
  },
  "de-a1-u10-pola-kalimat": {
    "headline": "Pola Kalimat: Bercerita Masa Lalu (haben / sein + ge-...)",
    "subtitle": "Pelajari cara menceritakan kegiatan kemarin yang paling sering dipakai dalam percakapan sehari-hari.",
    "items": [
      {
        "symbol": "der Eingang",
        "reading": "/deːɐ̯ ˈaɪ̯nɡaŋ/",
        "meaning": "Pintu masuk",
        "mnemonic": "Pintu masuk; ingat 'ei' dibaca 'ai' ('AIN-gang').",
        "speakText": "der Eingang"
      },
      {
        "symbol": "links",
        "reading": "/lɪŋks/",
        "meaning": "Kiri",
        "mnemonic": "Arah kiri — cukup bilang 'Nach links' (belok kiri) atau 'Links' (di sebelah kiri).",
        "speakText": "links"
      },
      {
        "symbol": "rechts",
        "reading": "/ʁɛçts/",
        "meaning": "Kanan",
        "mnemonic": "Arah kanan — 'Nach rechts' (belok kanan). Bunyi 'ch' setelah 'e' diucapkan halus.",
        "speakText": "rechts"
      },
      {
        "symbol": "geradeaus",
        "reading": "/ɡəˈʁaːdəʔaʊ̯s/",
        "meaning": "Lurus terus",
        "mnemonic": "Lurus terus ke depan saat memberi atau mengikuti petunjuk arah jalan.",
        "speakText": "geradeaus"
      },
      {
        "symbol": "die Straße",
        "reading": "/diː ˈʃtʁaːsə/",
        "meaning": "Jalan",
        "mnemonic": "Jalan; 'st-' dibaca 'syt-' dan 'ß' dibaca 's' tajam ('SYTRA-se').",
        "speakText": "die Straße"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-010",
      "title": "Cerita Masa Lalu dalam Percakapan (haben / sein)",
      "formula": "[Subjek] + [habe / bin di Posisi 2] + ... + [ge-...-t / ge-...-en di Akhir]",
      "formulaReading": "Ich habe gekocht • Ich bin nach Köln gefahren (/ɡəˈfaːʁən/)",
      "explanation": "Mayoritas kata kerja memakai 'haben' untuk masa lalu, sedangkan kata kerja perpindahan tempat (gehen, fahren, fliegen) memakai 'sein'.",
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
    "contrastiveTip": "Hindari 'Ich habe gestern nach Berlin gefahren.'; bentuk baku Jerman adalah 'Ich bin gestern nach Berlin gefahren.' — 'fahren' menyatakan perpindahan dari A ke B, sehingga kata bantu masa lalunya wajib 'sein' ('bin gefahren')."
  },
  "de-a1-u10-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Navigasi & Perjalanan",
    "subtitle": "Latih dialog menanyakan arah kiri/kanan, mengecek keterlambatan, dan lokasi dekat/jauh.",
    "items": [
      {
        "symbol": "die Ampel",
        "reading": "/diː ˈampl̩/",
        "meaning": "Lampu lalu lintas",
        "mnemonic": "Lampu lalu lintas di persimpangan jalan ('Bei der Ampel links' = di lampu merah belok kiri).",
        "speakText": "die Ampel"
      },
      {
        "symbol": "die Verspätung",
        "reading": "/diː fɛɐ̯ˈʃpɛːtʊŋ/",
        "meaning": "Keterlambatan",
        "mnemonic": "Keterlambatan kereta atau bus — kata yang sangat berguna saat naik kereta di Jerman!",
        "speakText": "die Verspätung"
      },
      {
        "symbol": "der Flughafen",
        "reading": "/deːɐ̯ ˈfluːkhaːfn̩/",
        "meaning": "Bandara",
        "mnemonic": "Gabungan 'Flug' (terbang) + 'Hafen' (pelabuhan) = bandara.",
        "speakText": "der Flughafen"
      },
      {
        "symbol": "in der Nähe",
        "reading": "/ɪn deːɐ̯ ˈnɛːə/",
        "meaning": "Di dekat sini",
        "mnemonic": "Artinya 'di dekat sini'; huruf 'ä' dibaca 'e' terbuka dan 'h' memanjangkan bunyi.",
        "speakText": "in der Nähe"
      },
      {
        "symbol": "weit weg",
        "reading": "/vaɪ̯t vɛk/",
        "meaning": "Jauh dari sini",
        "mnemonic": "Artinya 'jauh dari sini'; dua kali huruf 'W' yang dibaca 'v' ('vait vek').",
        "speakText": "weit weg"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-010",
      "title": "Cerita Masa Lalu dalam Percakapan (haben / sein)",
      "formula": "[Subjek] + [habe / bin di Posisi 2] + ... + [ge-...-t / ge-...-en di Akhir]",
      "formulaReading": "Ich habe gekocht • Ich bin nach Köln gefahren (/ɡəˈfaːʁən/)",
      "explanation": "Mayoritas kata kerja memakai 'haben' untuk masa lalu, sedangkan kata kerja perpindahan tempat (gehen, fahren, fliegen) memakai 'sein'.",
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
    "contrastiveTip": "Hindari 'Ich habe gestern nach Berlin gefahren.'; bentuk baku Jerman adalah 'Ich bin gestern nach Berlin gefahren.' — 'fahren' menyatakan perpindahan dari A ke B, sehingga kata bantu masa lalunya wajib 'sein' ('bin gefahren')."
  },
  "de-a1-u11-kosakata": {
    "headline": "Kosakata: Angka, Usia & Nomor Telepon",
    "subtitle": "Kuasai angka 0–1.000, cara membaca nomor telepon, kode pos, dan menyebutkan umur dalam bahasa Jerman.",
    "items": [
      {
        "symbol": "eins / zwei / drei",
        "reading": "/aɪ̯ns / tsvaɪ̯ / dʁaɪ̯/",
        "meaning": "Satu / dua / tiga",
        "mnemonic": "Ingat: 'ei' dibaca 'ai' (ains, tsvai, drai). 'eins' dipakai saat berhitung sendirian.",
        "speakText": "eins"
      },
      {
        "symbol": "einundzwanzig (21)",
        "reading": "/ˈaɪ̯nʊntˌtsvantsɪç/",
        "meaning": "Dua puluh satu",
        "mnemonic": "Di Jerman angka 21–99 dibalik dari belakang: sebut satuannya dulu ('ein') + 'und' + puluhannya ('zwanzig').",
        "speakText": "einundzwanzig"
      },
      {
        "symbol": "die Telefonnummer",
        "reading": "/diː teleˈfoːnˌnʊmɐ/",
        "meaning": "Nomor telepon",
        "mnemonic": "Di Jerman, nomor HP biasanya disebut per satu angka: 'null-eins-sieben...'",
        "speakText": "die Telefonnummer"
      },
      {
        "symbol": "die Postleitzahl",
        "reading": "/diː ˈpɔstlaɪ̯tˌtsaːl/",
        "meaning": "Kode pos",
        "mnemonic": "Kode pos di Jerman selalu 5 angka dan wajib diisi di setiap formulir alamat.",
        "speakText": "die Postleitzahl"
      },
      {
        "symbol": "zwanzig Jahre alt",
        "reading": "/ˈtsvantsɪç ˈjaːʁə alt/",
        "meaning": "Berumur dua puluh tahun",
        "mnemonic": "Gunakan 'Ich bin ... Jahre alt' untuk menyebut usia ('J' dibaca 'y').",
        "speakText": "zwanzig Jahre alt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-011",
      "title": "Kata Tanya W-Fragen & Pertanyaan Ya/Tidak",
      "formula": "[Kata Tanya W-] + [Kata Kerja di Posisi 2] + [Subjek] + ...?",
      "formulaReading": "Wer? • Was? • Wo? • Wann? • Wie alt? • Wie viel?",
      "explanation": "Semua kata tanya Jerman diawali huruf W (Wer, Was, Wo, Wann, Wie) dan kata kerjanya tetap di posisi ke-2. Untuk pertanyaan Ya/Tidak, taruh kata kerjanya langsung di paling depan.",
      "examples": [
        {
          "jp": "Wie alt bist du?",
          "reading": "/viː alt bɪst duː/",
          "id": "Berapa umurmu?"
        },
        {
          "jp": "Wann hast du Geburtstag?",
          "reading": "/van hast duː ɡəˈbʊʁtstaːk/",
          "id": "Kapan ulang tahunmu?"
        }
      ]
    },
    "contrastiveTip": "Hati-hati dengan angka puluhan Jerman: 21 dibaca 'einundzwanzig' (satu-dan-dua-puluh, dibalik dari belakang ke depan)!"
  },
  "de-a1-u11-pola-kalimat": {
    "headline": "Pola Kalimat: Kata Tanya W-Fragen & Tanya Ya/Tidak",
    "subtitle": "Pelajari pola pertanyaan Jerman yang selalu menempatkan kata kerja di posisi 1 atau posisi 2.",
    "items": [
      {
        "symbol": "Wie alt...?",
        "reading": "/viː alt/",
        "meaning": "Berapa umur...?",
        "mnemonic": "Pakai 'Wie alt bist du?' (akrab) atau 'Wie alt sind Sie?' (sopan).",
        "speakText": "Wie alt...?"
      },
      {
        "symbol": "Wie viel...?",
        "reading": "/viː fiːl/",
        "meaning": "Berapa banyak / harga...?",
        "mnemonic": "'Wie viel kostet das?' adalah kalimat wajib saat belanja.",
        "speakText": "Wie viel...?"
      },
      {
        "symbol": "Wann...?",
        "reading": "/van/",
        "meaning": "Kapan...?",
        "mnemonic": "Kata tanya waktu: 'Wann beginnt der Kurs?' (Kapan kursusnya mulai?).",
        "speakText": "Wann...?"
      },
      {
        "symbol": "Wer / Was?",
        "reading": "/veːɐ̯ / vas/",
        "meaning": "Siapa / Apa?",
        "mnemonic": "'Wer' untuk menanyakan orang, 'Was' untuk menanyakan benda atau aktivitas.",
        "speakText": "Wer"
      },
      {
        "symbol": "der Geburtstag",
        "reading": "/deːɐ̯ ɡəˈbʊʁtstaːk/",
        "meaning": "Hari ulang tahun",
        "mnemonic": "Sebutkan ulang tahun dengan 'Ich habe am ... Geburtstag.'",
        "speakText": "der Geburtstag"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-011",
      "title": "Kata Tanya W-Fragen & Pertanyaan Ya/Tidak",
      "formula": "[Kata Tanya W-] + [Kata Kerja di Posisi 2] + [Subjek] + ...?",
      "formulaReading": "Wer? • Was? • Wo? • Wann? • Wie alt? • Wie viel?",
      "explanation": "Semua kata tanya Jerman diawali huruf W (Wer, Was, Wo, Wann, Wie) dan kata kerjanya tetap di posisi ke-2. Untuk pertanyaan Ya/Tidak, taruh kata kerjanya langsung di paling depan.",
      "examples": [
        {
          "jp": "Wie alt bist du?",
          "reading": "/viː alt bɪst duː/",
          "id": "Berapa umurmu?"
        },
        {
          "jp": "Wann hast du Geburtstag?",
          "reading": "/van hast duː ɡəˈbʊʁtstaːk/",
          "id": "Kapan ulang tahunmu?"
        }
      ]
    },
    "contrastiveTip": "Hati-hati dengan angka puluhan Jerman: 21 dibaca 'einundzwanzig' (satu-dan-dua-puluh, dibalik dari belakang ke depan)!"
  },
  "de-a1-u11-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Bulan & Tanggal",
    "subtitle": "Kenali nama bulan serta cara menyebut tanggal lahir dan rentang jadwal.",
    "items": [
      {
        "symbol": "der Januar",
        "reading": "/deːɐ̯ ˈjanuaːɐ̯/",
        "meaning": "Bulan Januari",
        "mnemonic": "Semua nama bulan memakai 'der', dan 'J' di 'Januar/Juni/Juli' dibaca 'y'.",
        "speakText": "der Januar"
      },
      {
        "symbol": "der März",
        "reading": "/deːɐ̯ mɛʁts/",
        "meaning": "Bulan Maret",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka dan 'z' dibaca 'ts' tajam ('merts').",
        "speakText": "der März"
      },
      {
        "symbol": "der Dezember",
        "reading": "/deːɐ̯ deˈtsɛmbɐ/",
        "meaning": "Bulan Desember",
        "mnemonic": "Bulan ke-12; ingat 'z' dibaca 'ts' ('de-TSEM-ba').",
        "speakText": "der Dezember"
      },
      {
        "symbol": "das Datum",
        "reading": "/das ˈdaːtʊm/",
        "meaning": "Tanggal",
        "mnemonic": "Tanya tanggal hari ini dengan 'Welches Datum haben wir heute?'",
        "speakText": "das Datum"
      },
      {
        "symbol": "einhundert (100)",
        "reading": "/ˈaɪ̯nhʊndɐt/",
        "meaning": "Seratus",
        "mnemonic": "Untuk ratusan tinggal gabungkan angka + 'hundert': 'zweihundert' (200), 'dreihundert' (300).",
        "speakText": "einhundert"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-011",
      "title": "Kata Tanya W-Fragen & Pertanyaan Ya/Tidak",
      "formula": "[Kata Tanya W-] + [Kata Kerja di Posisi 2] + [Subjek] + ...?",
      "formulaReading": "Wer? • Was? • Wo? • Wann? • Wie alt? • Wie viel?",
      "explanation": "Semua kata tanya Jerman diawali huruf W (Wer, Was, Wo, Wann, Wie) dan kata kerjanya tetap di posisi ke-2. Untuk pertanyaan Ya/Tidak, taruh kata kerjanya langsung di paling depan.",
      "examples": [
        {
          "jp": "Wie alt bist du?",
          "reading": "/viː alt bɪst duː/",
          "id": "Berapa umurmu?"
        },
        {
          "jp": "Wann hast du Geburtstag?",
          "reading": "/van hast duː ɡəˈbʊʁtstaːk/",
          "id": "Kapan ulang tahunmu?"
        }
      ]
    },
    "contrastiveTip": "Hati-hati dengan angka puluhan Jerman: 21 dibaca 'einundzwanzig' (satu-dan-dua-puluh, dibalik dari belakang ke depan)!"
  },
  "de-a1-u12-kosakata": {
    "headline": "Kosakata: Keluarga Inti",
    "subtitle": "Kenali sebutan ayah, ibu, orang tua, saudara, dan anak dalam bahasa Jerman.",
    "items": [
      {
        "symbol": "die Mutter / der Vater",
        "reading": "/diː ˈmʊtɐ / deːɐ̯ ˈfaːtɐ/",
        "meaning": "Ibu / Ayah",
        "mnemonic": "Di rumah sering dipanggil akrab 'Mama' dan 'Papa'. Huruf 'V' di 'Vater' dibaca 'f'.",
        "speakText": "die Mutter"
      },
      {
        "symbol": "die Eltern",
        "reading": "/diː ˈɛltɐn/",
        "meaning": "Orang tua (ayah & ibu)",
        "mnemonic": "Selalu berbentuk jamak ('die Eltern') dengan kata kerja jamak ('Meine Eltern wohnen...').",
        "speakText": "die Eltern"
      },
      {
        "symbol": "der Bruder / die Schwester",
        "reading": "/deːɐ̯ ˈbʁuːdɐ / diː ˈʃvɛstɐ/",
        "meaning": "Saudara laki-laki / perempuan",
        "mnemonic": "Ingat: 'sch' di 'Schwester' dibaca 'sy', dan 'w' dibaca 'v'.",
        "speakText": "der Bruder"
      },
      {
        "symbol": "die Geschwister",
        "reading": "/diː ɡəˈʃvɪstɐ/",
        "meaning": "Saudara kandung",
        "mnemonic": "Dipakai saat menyebut kakak dan adik bersama-sama (bentuk jamak).",
        "speakText": "die Geschwister"
      },
      {
        "symbol": "das Kind / die Kinder",
        "reading": "/das kɪnt / diː ˈkɪndɐ/",
        "meaning": "Anak / Anak-anak",
        "mnemonic": "Tunggalnya 'das Kind' (satu anak), jamaknya 'die Kinder'.",
        "speakText": "das Kind"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-012",
      "title": "Kata Kepemilikan (mein, dein, sein, ihr, unser, Ihr)",
      "formula": "Untuk 'der/das': mein, dein, sein, ihr  |  Untuk 'die' / Jamak: meine, deine, seine, ihre",
      "formulaReading": "mein Bruder (mask.) • meine Schwester (fem.) • meine Eltern (jamak)",
      "explanation": "Akhiran '-e' ditambahkan di belakang mein/dein/sein/ihr khusus jika kata bendanya memakai 'die' (perempuan atau jamak).",
      "examples": [
        {
          "jp": "Das ist mein Vater und das ist meine Mutter.",
          "reading": "/das ɪst maɪ̯n ˈfaːtɐ ʊnt das ɪst ˈmaɪ̯nə ˈmʊtɐ/",
          "id": "Ini ayah saya dan ini ibu saya."
        },
        {
          "jp": "Meine Eltern wohnen in Surabaya.",
          "reading": "/ˈmaɪ̯nə ˈɛltɐn ˈvoːnən ɪn suʁaˈbaja/",
          "id": "Orang tua saya tinggal di Surabaya."
        }
      ]
    },
    "contrastiveTip": "Ingat pola simpelnya: 'der Bruder' → 'mein Bruder' (tanpa -e), 'die Schwester' → 'meine Schwester' (pakai -e)!"
  },
  "de-a1-u12-pola-kalimat": {
    "headline": "Pola Kalimat: Kata Kepemilikan (mein, dein, sein, ihr)",
    "subtitle": "Pelajari cara bilang 'milik saya, milikmu, miliknya' menyesuaikan kata sandang benda.",
    "items": [
      {
        "symbol": "mein / meine",
        "reading": "/maɪ̯n / ˈmaɪ̯nə/",
        "meaning": "Milik saya",
        "mnemonic": "Pakai 'mein' untuk benda 'der/das' ('mein Vater'), dan 'meine' untuk benda 'die' atau jamak ('meine Mutter').",
        "speakText": "mein"
      },
      {
        "symbol": "dein / deine",
        "reading": "/daɪ̯n / ˈdaɪ̯nə/",
        "meaning": "Milikmu (akrab)",
        "mnemonic": "Sama seperti 'mein': tambahkan '-e' khusus untuk benda 'die' atau jamak.",
        "speakText": "dein"
      },
      {
        "symbol": "sein / ihr",
        "reading": "/zaɪ̯n / iːɐ̯/",
        "meaning": "Miliknya (lk / pr)",
        "mnemonic": "'sein' = milik dia laki-laki; 'ihr' = milik dia perempuan (atau 'mereka').",
        "speakText": "sein"
      },
      {
        "symbol": "unser / unsere",
        "reading": "/ˈʊnzɐ / ˈʊnzəʁə/",
        "meaning": "Milik kami / kita",
        "mnemonic": "'unser Haus' (das), 'unsere Familie' (die).",
        "speakText": "unser"
      },
      {
        "symbol": "Ihr / Ihre",
        "reading": "/iːɐ̯ / ˈiːʁə/",
        "meaning": "Milik Anda (sopan)",
        "mnemonic": "Selalu diawali huruf kapital 'I' saat menyapa orang secara sopan.",
        "speakText": "Ihr"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-012",
      "title": "Kata Kepemilikan (mein, dein, sein, ihr, unser, Ihr)",
      "formula": "Untuk 'der/das': mein, dein, sein, ihr  |  Untuk 'die' / Jamak: meine, deine, seine, ihre",
      "formulaReading": "mein Bruder (mask.) • meine Schwester (fem.) • meine Eltern (jamak)",
      "explanation": "Akhiran '-e' ditambahkan di belakang mein/dein/sein/ihr khusus jika kata bendanya memakai 'die' (perempuan atau jamak).",
      "examples": [
        {
          "jp": "Das ist mein Vater und das ist meine Mutter.",
          "reading": "/das ɪst maɪ̯n ˈfaːtɐ ʊnt das ɪst ˈmaɪ̯nə ˈmʊtɐ/",
          "id": "Ini ayah saya dan ini ibu saya."
        },
        {
          "jp": "Meine Eltern wohnen in Surabaya.",
          "reading": "/ˈmaɪ̯nə ˈɛltɐn ˈvoːnən ɪn suʁaˈbaja/",
          "id": "Orang tua saya tinggal di Surabaya."
        }
      ]
    },
    "contrastiveTip": "Ingat pola simpelnya: 'der Bruder' → 'mein Bruder' (tanpa -e), 'die Schwester' → 'meine Schwester' (pakai -e)!"
  },
  "de-a1-u12-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Kakek-Nenek & Status",
    "subtitle": "Kenali anggota keluarga besar serta cara menanyakan status pernikahan.",
    "items": [
      {
        "symbol": "die Großeltern",
        "reading": "/diː ˈɡʁoːsˌɛltɐn/",
        "meaning": "Kakek dan nenek",
        "mnemonic": "Masing-masingnya disebut 'der Großvater' (Opa) dan 'die Großmutter' (Oma).",
        "speakText": "die Großeltern"
      },
      {
        "symbol": "der Sohn / die Tochter",
        "reading": "/deːɐ̯ zoːn / diː ˈtɔxtɐ/",
        "meaning": "Putra / Putri",
        "mnemonic": "Bunyi 'ch' di 'Tochter' dibaca 'kh' karena berada setelah huruf 'o'.",
        "speakText": "der Sohn"
      },
      {
        "symbol": "der Onkel / die Tante",
        "reading": "/deːɐ̯ ˈɔŋkl̩ / diː ˈtantə/",
        "meaning": "Paman / Bibi",
        "mnemonic": "Dipakai untuk saudara laki-laki dan perempuan dari orang tua.",
        "speakText": "der Onkel"
      },
      {
        "symbol": "verheiratet / ledig",
        "reading": "/fɛɐ̯ˈhaɪ̯ʁaːtət / ˈleːdɪç/",
        "meaning": "Menikah / Lajang",
        "mnemonic": "'verheiratet' = sudah menikah; 'ledig' = belum menikah / lajang.",
        "speakText": "verheiratet"
      },
      {
        "symbol": "der Freund / die Freundin",
        "reading": "/deːɐ̯ fʁɔɪ̯nt / diː ˈfʁɔɪ̯ndɪn/",
        "meaning": "Teman / Pacar",
        "mnemonic": "Dengan 'mein Freund / meine Freundin' sering berarti pacar; 'ein Freund von mir' berarti seorang teman.",
        "speakText": "der Freund"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-012",
      "title": "Kata Kepemilikan (mein, dein, sein, ihr, unser, Ihr)",
      "formula": "Untuk 'der/das': mein, dein, sein, ihr  |  Untuk 'die' / Jamak: meine, deine, seine, ihre",
      "formulaReading": "mein Bruder (mask.) • meine Schwester (fem.) • meine Eltern (jamak)",
      "explanation": "Akhiran '-e' ditambahkan di belakang mein/dein/sein/ihr khusus jika kata bendanya memakai 'die' (perempuan atau jamak).",
      "examples": [
        {
          "jp": "Das ist mein Vater und das ist meine Mutter.",
          "reading": "/das ɪst maɪ̯n ˈfaːtɐ ʊnt das ɪst ˈmaɪ̯nə ˈmʊtɐ/",
          "id": "Ini ayah saya dan ini ibu saya."
        },
        {
          "jp": "Meine Eltern wohnen in Surabaya.",
          "reading": "/ˈmaɪ̯nə ˈɛltɐn ˈvoːnən ɪn suʁaˈbaja/",
          "id": "Orang tua saya tinggal di Surabaya."
        }
      ]
    },
    "contrastiveTip": "Ingat pola simpelnya: 'der Bruder' → 'mein Bruder' (tanpa -e), 'die Schwester' → 'meine Schwester' (pakai -e)!"
  },
  "de-a1-u13-kosakata": {
    "headline": "Kosakata: Rumah, Apartemen & Ruangan",
    "subtitle": "Kenali tipe hunian, bagian-bagian rumah, serta istilah biaya sewa dasar di Jerman.",
    "items": [
      {
        "symbol": "die Wohnung",
        "reading": "/diː ˈvoːnʊŋ/",
        "meaning": "Apartemen",
        "mnemonic": "Di kota-kota Jerman, sebagian besar warga tinggal di 'Wohnung', bukan rumah tapak.",
        "speakText": "die Wohnung"
      },
      {
        "symbol": "das Zimmer",
        "reading": "/das ˈtsɪmɐ/",
        "meaning": "Kamar / ruangan",
        "mnemonic": "Bentuk tunggal dan jamaknya sama persis: 'ein Zimmer' / 'drei Zimmer'.",
        "speakText": "das Zimmer"
      },
      {
        "symbol": "die Küche",
        "reading": "/diː ˈkʏçə/",
        "meaning": "Dapur",
        "mnemonic": "Latih huruf 'ü' pendek dan 'ch' halus ('KYUE-khe').",
        "speakText": "die Küche"
      },
      {
        "symbol": "das Bad / die Dusche",
        "reading": "/das baːt / diː ˈduːʃə/",
        "meaning": "Kamar mandi / Pancuran",
        "mnemonic": "'das Bad' adalah singkatan sehari-hari dari 'das Badezimmer'.",
        "speakText": "das Bad"
      },
      {
        "symbol": "die Miete",
        "reading": "/diː ˈmiːtə/",
        "meaning": "Biaya sewa",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang ('MI-te').",
        "speakText": "die Miete"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-013",
      "title": "Bentuk Jamak Kata Benda & Ungkapan 'es gibt'",
      "formula": "Jamak selalu memakai 'die' (die Zimmer, die Bücher, die Wohnungen)  |  Es gibt + [objek]",
      "formulaReading": "das Zimmer → die Zimmer • der Stuhl → die Stühle • Es gibt einen Tisch.",
      "explanation": "Di bahasa Jerman ada beberapa akhiran jamak (-e, -er, -en, -s, atau tetap sama), dan semuanya memakai kata sandang 'die'. Untuk bilang 'ada / tersedia', pakai 'es gibt'.",
      "examples": [
        {
          "jp": "In der Wohnung gibt es drei Zimmer.",
          "reading": "/ɪn deːɐ̯ ˈvoːnʊŋ ɡɪpt ɛs dʁaɪ̯ ˈtsɪmɐ/",
          "id": "Di apartemen itu ada tiga kamar."
        },
        {
          "jp": "Die Stühle und der Tisch sind neu.",
          "reading": "/diː ˈʃtyːlə ʊnt deːɐ̯ tɪʃ zɪnt nɔɪ̯/",
          "id": "Kursi-kursi dan meja itu baru."
        }
      ]
    },
    "contrastiveTip": "Setelah 'es gibt', kata benda 'der' berubah menjadi 'den / einen' (contoh: 'Hier gibt es einen Balkon')."
  },
  "de-a1-u13-pola-kalimat": {
    "headline": "Pola Kalimat: Bentuk Jamak & 'es gibt'",
    "subtitle": "Pelajari cara menyebut benda berjumlah banyak serta mengungkapkan 'ada / tersedia'.",
    "items": [
      {
        "symbol": "es gibt...",
        "reading": "/ɛs ɡɪpt/",
        "meaning": "Ada / tersedia...",
        "mnemonic": "Selalu diikuti objek; setelah keterangan tempat, dibalik menjadi '... gibt es ...'.",
        "speakText": "es gibt..."
      },
      {
        "symbol": "die Stühle (jamak)",
        "reading": "/diː ˈʃtyːlə/",
        "meaning": "Kursi-kursi",
        "mnemonic": "Tunggalnya 'der Stuhl'; semua kata benda jamak memakai kata sandang 'die'.",
        "speakText": "die Stühle"
      },
      {
        "symbol": "die Bücher (jamak)",
        "reading": "/diː ˈbyːçɐ/",
        "meaning": "Buku-buku",
        "mnemonic": "Tunggalnya 'das Buch'; u berubah jadi ü saat jamak.",
        "speakText": "die Bücher"
      },
      {
        "symbol": "das Fenster",
        "reading": "/das ˈfɛnstɐ/",
        "meaning": "Jendela",
        "mnemonic": "Bentuk jamaknya tetap 'die Fenster'.",
        "speakText": "das Fenster"
      },
      {
        "symbol": "der Balkon",
        "reading": "/deːɐ̯ balˈkɔŋ/",
        "meaning": "Balkon",
        "mnemonic": "Setelah 'es gibt', berubah menjadi 'einen Balkon'.",
        "speakText": "der Balkon"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-013",
      "title": "Bentuk Jamak Kata Benda & Ungkapan 'es gibt'",
      "formula": "Jamak selalu memakai 'die' (die Zimmer, die Bücher, die Wohnungen)  |  Es gibt + [objek]",
      "formulaReading": "das Zimmer → die Zimmer • der Stuhl → die Stühle • Es gibt einen Tisch.",
      "explanation": "Di bahasa Jerman ada beberapa akhiran jamak (-e, -er, -en, -s, atau tetap sama), dan semuanya memakai kata sandang 'die'. Untuk bilang 'ada / tersedia', pakai 'es gibt'.",
      "examples": [
        {
          "jp": "In der Wohnung gibt es drei Zimmer.",
          "reading": "/ɪn deːɐ̯ ˈvoːnʊŋ ɡɪpt ɛs dʁaɪ̯ ˈtsɪmɐ/",
          "id": "Di apartemen itu ada tiga kamar."
        },
        {
          "jp": "Die Stühle und der Tisch sind neu.",
          "reading": "/diː ˈʃtyːlə ʊnt deːɐ̯ tɪʃ zɪnt nɔɪ̯/",
          "id": "Kursi-kursi dan meja itu baru."
        }
      ]
    },
    "contrastiveTip": "Setelah 'es gibt', kata benda 'der' berubah menjadi 'den / einen' (contoh: 'Hier gibt es einen Balkon')."
  },
  "de-a1-u13-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Perabot Rumah",
    "subtitle": "Kenali nama perabot utama di kamar tidur dan ruang tamu.",
    "items": [
      {
        "symbol": "das Bett",
        "reading": "/das bɛt/",
        "meaning": "Tempat tidur",
        "mnemonic": "Jamaknya bertambah '-en': 'die Betten'.",
        "speakText": "das Bett"
      },
      {
        "symbol": "der Schrank",
        "reading": "/deːɐ̯ ʃʁaŋk/",
        "meaning": "Lemari",
        "mnemonic": "'sch' dibaca 'sy' lembut ('syrangk'). Jamaknya 'die Schränke'.",
        "speakText": "der Schrank"
      },
      {
        "symbol": "das Sofa",
        "reading": "/das ˈzoːfa/",
        "meaning": "Sofa",
        "mnemonic": "'S' di awal kata dibaca 'z' lembut ('ZO-fa'). Jamaknya 'die Sofas'.",
        "speakText": "das Sofa"
      },
      {
        "symbol": "die Lampe",
        "reading": "/diː ˈlampə/",
        "meaning": "Lampu",
        "mnemonic": "Jamaknya bertambah '-n': 'die Lampen'.",
        "speakText": "die Lampe"
      },
      {
        "symbol": "die Tür",
        "reading": "/diː tyːɐ̯/",
        "meaning": "Pintu",
        "mnemonic": "Huruf 'ü' diikuti 'r' terdengar seperti 'tyuer'.",
        "speakText": "die Tür"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-013",
      "title": "Bentuk Jamak Kata Benda & Ungkapan 'es gibt'",
      "formula": "Jamak selalu memakai 'die' (die Zimmer, die Bücher, die Wohnungen)  |  Es gibt + [objek]",
      "formulaReading": "das Zimmer → die Zimmer • der Stuhl → die Stühle • Es gibt einen Tisch.",
      "explanation": "Di bahasa Jerman ada beberapa akhiran jamak (-e, -er, -en, -s, atau tetap sama), dan semuanya memakai kata sandang 'die'. Untuk bilang 'ada / tersedia', pakai 'es gibt'.",
      "examples": [
        {
          "jp": "In der Wohnung gibt es drei Zimmer.",
          "reading": "/ɪn deːɐ̯ ˈvoːnʊŋ ɡɪpt ɛs dʁaɪ̯ ˈtsɪmɐ/",
          "id": "Di apartemen itu ada tiga kamar."
        },
        {
          "jp": "Die Stühle und der Tisch sind neu.",
          "reading": "/diː ˈʃtyːlə ʊnt deːɐ̯ tɪʃ zɪnt nɔɪ̯/",
          "id": "Kursi-kursi dan meja itu baru."
        }
      ]
    },
    "contrastiveTip": "Setelah 'es gibt', kata benda 'der' berubah menjadi 'den / einen' (contoh: 'Hier gibt es einen Balkon')."
  },
  "de-a1-u14-kosakata": {
    "headline": "Kosakata: Hobi & Waktu Luang",
    "subtitle": "Kenali kosakata hobi populer, olahraga, bioskop, dan cara mengisi akhir pekan di Jerman.",
    "items": [
      {
        "symbol": "die Freizeit",
        "reading": "/diː ˈfʁaɪ̯tsaɪ̯t/",
        "meaning": "Waktu luang",
        "mnemonic": "Gabungan 'frei' (bebas) + 'Zeit' (waktu). Dua kali bunyi 'ei' dibaca 'ai'.",
        "speakText": "die Freizeit"
      },
      {
        "symbol": "Sport treiben",
        "reading": "/ʃpɔʁt ˈtʁaɪ̯bn̩/",
        "meaning": "Berolahraga",
        "mnemonic": "Untuk olahraga secara umum pakai 'Sport treiben' atau 'Sport machen'.",
        "speakText": "Sport treiben"
      },
      {
        "symbol": "das Kino",
        "reading": "/das ˈkiːno/",
        "meaning": "Bioskop",
        "mnemonic": "Pakai 'ins Kino gehen' saat ingin bilang pergi menonton ke bioskop.",
        "speakText": "das Kino"
      },
      {
        "symbol": "Musik hören",
        "reading": "/muˈziːk ˈhøːʁən/",
        "meaning": "Mendengarkan musik",
        "mnemonic": "Latih huruf 'ö' di 'hören': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "Musik hören"
      },
      {
        "symbol": "Fahrrad fahren",
        "reading": "/ˈfaːɐ̯ʁaːt ˈfaːʁən/",
        "meaning": "Bersepeda",
        "mnemonic": "'das Fahrrad' = sepeda; di banyak kota Jerman sepeda adalah transportasi utama.",
        "speakText": "Fahrrad fahren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-014",
      "title": "Menyatakan Suka & Lebih Suka (gern, lieber, am liebsten)",
      "formula": "[Kata Kerja] + gern (suka) → lieber (lebih suka) → am liebsten (paling suka)",
      "formulaReading": "Ich lese gern. • Ich höre lieber Musik. • Am liebsten reise ich.",
      "explanation": "Dalam bahasa Jerman, untuk bilang 'suka melakukan sesuatu', cukup tambahkan kata 'gern' di belakang kata kerjanya. Untuk membandingkan, gunakan 'lieber' (lebih suka) dan 'am liebsten' (paling suka).",
      "examples": [
        {
          "jp": "Ich spiele gern Fußball, aber ich schwimme lieber.",
          "reading": "/ɪç ˈʃpiːlə ɡɛʁn ˈfuːsbal, ˈaːbɐ ɪç ˈʃvɪmə ˈliːbɐ/",
          "id": "Saya suka main sepak bola, tapi saya lebih suka berenang."
        },
        {
          "jp": "Am liebsten koche ich am Wochenende mit Freunden.",
          "reading": "/am ˈliːpstn̩ ˈkɔxə ɪç am ˈvɔxn̩ˌɛndə mɪt ˈfʁɔɪ̯ndn̩/",
          "id": "Yang paling saya suka adalah memasak bersama teman di akhir pekan."
        }
      ]
    },
    "contrastiveTip": "Jangan bilang 'Ich mag lesen', melainkan 'Ich lese gern!' (pakai 'gern' bersama kata kerja, dan 'mögen/mag' bersama kata benda seperti 'Ich mag Kaffee')."
  },
  "de-a1-u14-pola-kalimat": {
    "headline": "Pola Kalimat: Menyatakan Suka (gern, lieber, am liebsten)",
    "subtitle": "Pelajari cara paling alami menyatakan hobi dan perbandingan kesukaan dalam bahasa Jerman.",
    "items": [
      {
        "symbol": "... gern",
        "reading": "/ɡɛʁn/",
        "meaning": "Suka (melakukan sesuatu)",
        "mnemonic": "Taruh 'gern' di belakang kata kerja: 'Ich lese gern' (saya suka membaca).",
        "speakText": "... gern"
      },
      {
        "symbol": "... lieber",
        "reading": "/ˈliːbɐ/",
        "meaning": "Lebih suka",
        "mnemonic": "Bandingkan dua kegiatan: 'Ich schwimme lieber.'",
        "speakText": "... lieber"
      },
      {
        "symbol": "am liebsten",
        "reading": "/am ˈliːpstn̩/",
        "meaning": "Paling suka",
        "mnemonic": "Tingkatan paling tinggi: 'Am liebsten koche ich.'",
        "speakText": "am liebsten"
      },
      {
        "symbol": "mögen (ich mag)",
        "reading": "/ˈmøːɡn̩ / ɪç maːk/",
        "meaning": "Suka (benda / makanan)",
        "mnemonic": "Pakai 'ich mag + benda': 'Ich mag Kaffee', 'Ich mag keine Spinnen'.",
        "speakText": "mögen"
      },
      {
        "symbol": "reisen / schwimmen",
        "reading": "/ˈʁaɪ̯zn̩ / ˈʃvɪmən/",
        "meaning": "Bepergian / berenang",
        "mnemonic": "Dua hobi liburan paling populer saat musim panas di Eropa.",
        "speakText": "reisen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-014",
      "title": "Menyatakan Suka & Lebih Suka (gern, lieber, am liebsten)",
      "formula": "[Kata Kerja] + gern (suka) → lieber (lebih suka) → am liebsten (paling suka)",
      "formulaReading": "Ich lese gern. • Ich höre lieber Musik. • Am liebsten reise ich.",
      "explanation": "Dalam bahasa Jerman, untuk bilang 'suka melakukan sesuatu', cukup tambahkan kata 'gern' di belakang kata kerjanya. Untuk membandingkan, gunakan 'lieber' (lebih suka) dan 'am liebsten' (paling suka).",
      "examples": [
        {
          "jp": "Ich spiele gern Fußball, aber ich schwimme lieber.",
          "reading": "/ɪç ˈʃpiːlə ɡɛʁn ˈfuːsbal, ˈaːbɐ ɪç ˈʃvɪmə ˈliːbɐ/",
          "id": "Saya suka main sepak bola, tapi saya lebih suka berenang."
        },
        {
          "jp": "Am liebsten koche ich am Wochenende mit Freunden.",
          "reading": "/am ˈliːpstn̩ ˈkɔxə ɪç am ˈvɔxn̩ˌɛndə mɪt ˈfʁɔɪ̯ndn̩/",
          "id": "Yang paling saya suka adalah memasak bersama teman di akhir pekan."
        }
      ]
    },
    "contrastiveTip": "Jangan bilang 'Ich mag lesen', melainkan 'Ich lese gern!' (pakai 'gern' bersama kata kerja, dan 'mögen/mag' bersama kata benda seperti 'Ich mag Kaffee')."
  },
  "de-a1-u14-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Mengajak Teman",
    "subtitle": "Latih kalimat ajakan santai dan cara merespons undangan teman.",
    "items": [
      {
        "symbol": "Hast du Lust...?",
        "reading": "/hast duː lʊst/",
        "meaning": "Apakah kamu mau...?",
        "mnemonic": "Cara paling santai mengajak teman keluar atau melakukan hobi bersama.",
        "speakText": "Hast du Lust...?"
      },
      {
        "symbol": "spazieren gehen",
        "reading": "/ʃpaˈtsiːʁən ˈɡeːən/",
        "meaning": "Jalan-jalan santai",
        "mnemonic": "Aktivitas sore favorit warga Jerman di taman atau pinggir sungai.",
        "speakText": "spazieren gehen"
      },
      {
        "symbol": "kochen",
        "reading": "/ˈkɔxn̩/",
        "meaning": "Memasak",
        "mnemonic": "'ch' setelah 'o' dibaca 'kh' dari belakang ('KO-khn').",
        "speakText": "kochen"
      },
      {
        "symbol": "fotografieren",
        "reading": "/fotoɡʁaˈfiːʁən/",
        "meaning": "Memotret / fotografi",
        "mnemonic": "Semua kata kerja berakhiran '-ieren' mendapat penekanan di '-ie-'.",
        "speakText": "fotografieren"
      },
      {
        "symbol": "Hast du etwas vor?",
        "reading": "/hast duː ˈɛtvas foːɐ̯/",
        "meaning": "Sudah punya rencana?",
        "mnemonic": "Pertanyaan pembuka sebelum mengajak teman keluar.",
        "speakText": "Hast du etwas vor?"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-014",
      "title": "Menyatakan Suka & Lebih Suka (gern, lieber, am liebsten)",
      "formula": "[Kata Kerja] + gern (suka) → lieber (lebih suka) → am liebsten (paling suka)",
      "formulaReading": "Ich lese gern. • Ich höre lieber Musik. • Am liebsten reise ich.",
      "explanation": "Dalam bahasa Jerman, untuk bilang 'suka melakukan sesuatu', cukup tambahkan kata 'gern' di belakang kata kerjanya. Untuk membandingkan, gunakan 'lieber' (lebih suka) dan 'am liebsten' (paling suka).",
      "examples": [
        {
          "jp": "Ich spiele gern Fußball, aber ich schwimme lieber.",
          "reading": "/ɪç ˈʃpiːlə ɡɛʁn ˈfuːsbal, ˈaːbɐ ɪç ˈʃvɪmə ˈliːbɐ/",
          "id": "Saya suka main sepak bola, tapi saya lebih suka berenang."
        },
        {
          "jp": "Am liebsten koche ich am Wochenende mit Freunden.",
          "reading": "/am ˈliːpstn̩ ˈkɔxə ɪç am ˈvɔxn̩ˌɛndə mɪt ˈfʁɔɪ̯ndn̩/",
          "id": "Yang paling saya suka adalah memasak bersama teman di akhir pekan."
        }
      ]
    },
    "contrastiveTip": "Jangan bilang 'Ich mag lesen', melainkan 'Ich lese gern!' (pakai 'gern' bersama kata kerja, dan 'mögen/mag' bersama kata benda seperti 'Ich mag Kaffee')."
  },
  "de-a1-u15-kosakata": {
    "headline": "Kosakata: Cuaca & Empat Musim",
    "subtitle": "Kenali istilah cuaca harian serta keempat musim di negara berbahasa Jerman.",
    "items": [
      {
        "symbol": "das Wetter",
        "reading": "/das ˈvɛtɐ/",
        "meaning": "Cuaca",
        "mnemonic": "Pertanyaan pembuka obrolan favorit: 'Wie ist das Wetter heute?'",
        "speakText": "das Wetter"
      },
      {
        "symbol": "die Sonne / der Regen",
        "reading": "/diː ˈzɔnə / deːɐ̯ ˈʁeːɡn̩/",
        "meaning": "Matahari / Hujan",
        "mnemonic": "'Die Sonne scheint' (cerah); 'Es regnet' (hujan).",
        "speakText": "die Sonne"
      },
      {
        "symbol": "der Frühling / der Sommer",
        "reading": "/deːɐ̯ ˈfʁyːlɪŋ / deːɐ̯ ˈzɔmɐ/",
        "meaning": "Musim semi / Musim panas",
        "mnemonic": "Musim semi mulai Maret (bunga mekar); musim panas Juni–Agustus.",
        "speakText": "der Frühling"
      },
      {
        "symbol": "der Herbst / der Winter",
        "reading": "/deːɐ̯ hɛʁpst / deːɐ̯ ˈvɪntɐ/",
        "meaning": "Musim gugur / Musim dingin",
        "mnemonic": "Musim gugur sering berangin dan hujan; musim dingin bisa turun salju.",
        "speakText": "der Herbst"
      },
      {
        "symbol": "kalt / warm",
        "reading": "/kalt / vaʁm/",
        "meaning": "Dingin / Hangat",
        "mnemonic": "'Es ist kalt' = cuacanya dingin; 'Es ist warm' = hangat.",
        "speakText": "kalt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-015",
      "title": "Kata Depan Waktu & Tempat (am, um, im, in, nach, aus)",
      "formula": "um [jam] • am [hari / tanggal] • im [bulan / musim]  |  aus [asal] • nach [arah kota/negara]",
      "formulaReading": "um 8 Uhr • am Montag • im Winter • nach Berlin • aus Indonesien",
      "explanation": "Tiga kata depan waktu yang wajib hafal: 'um' untuk jam tepat, 'am' untuk hari dan tanggal, dan 'im' untuk bulan serta 4 musim.",
      "examples": [
        {
          "jp": "Im Winter schneit es und ich trage eine warme Jacke.",
          "reading": "/ɪm ˈvɪntɐ ʃnaɪ̯t ɛs ʊnt ɪç ˈtʁaːɡə ˈaɪ̯nə ˈvaʁmə ˈjakə/",
          "id": "Di musim dingin turun salju dan saya memakai jaket hangat."
        },
        {
          "jp": "Am Samstag fahre ich um neun Uhr nach München.",
          "reading": "/am ˈzamstaːk ˈfaːʁə ɪç ʊm nɔɪ̯n uːɐ̯ naːx ˈmʏnçən/",
          "id": "Pada hari Sabtu saya berangkat pukul sembilan ke München."
        }
      ]
    },
    "contrastiveTip": "Untuk kota dan mayoritas negara (tanpa kata sandang), 'ke' memakai 'nach' ('nach Berlin', 'nach Deutschland') — bukan 'in'!"
  },
  "de-a1-u15-pola-kalimat": {
    "headline": "Pola Kalimat: Kata Depan am, um, im, nach, aus",
    "subtitle": "Kunci memakai kata depan waktu dan tempat paling sering di level A1.",
    "items": [
      {
        "symbol": "um + jam",
        "reading": "/ʊm/",
        "meaning": "Pada pukul...",
        "mnemonic": "Contoh: 'um acht Uhr' (pukul 8 tepat).",
        "speakText": "um + jam"
      },
      {
        "symbol": "am + hari / tanggal",
        "reading": "/am/",
        "meaning": "Pada hari / tanggal...",
        "mnemonic": "Contoh: 'am Montag', 'am ersten Mai'.",
        "speakText": "am + hari"
      },
      {
        "symbol": "im + bulan / musim",
        "reading": "/ɪm/",
        "meaning": "Pada bulan / musim...",
        "mnemonic": "Contoh: 'im Januar', 'im Winter'.",
        "speakText": "im + bulan"
      },
      {
        "symbol": "nach + kota / negara",
        "reading": "/naːx/",
        "meaning": "Menuju ke...",
        "mnemonic": "Contoh: 'Ich fahre nach Berlin' (pergi ke Berlin).",
        "speakText": "nach + kota"
      },
      {
        "symbol": "aus + asal",
        "reading": "/aʊ̯s/",
        "meaning": "Berasal dari...",
        "mnemonic": "Contoh: 'Ich komme aus Indonesien.'",
        "speakText": "aus + asal"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-015",
      "title": "Kata Depan Waktu & Tempat (am, um, im, in, nach, aus)",
      "formula": "um [jam] • am [hari / tanggal] • im [bulan / musim]  |  aus [asal] • nach [arah kota/negara]",
      "formulaReading": "um 8 Uhr • am Montag • im Winter • nach Berlin • aus Indonesien",
      "explanation": "Tiga kata depan waktu yang wajib hafal: 'um' untuk jam tepat, 'am' untuk hari dan tanggal, dan 'im' untuk bulan serta 4 musim.",
      "examples": [
        {
          "jp": "Im Winter schneit es und ich trage eine warme Jacke.",
          "reading": "/ɪm ˈvɪntɐ ʃnaɪ̯t ɛs ʊnt ɪç ˈtʁaːɡə ˈaɪ̯nə ˈvaʁmə ˈjakə/",
          "id": "Di musim dingin turun salju dan saya memakai jaket hangat."
        },
        {
          "jp": "Am Samstag fahre ich um neun Uhr nach München.",
          "reading": "/am ˈzamstaːk ˈfaːʁə ɪç ʊm nɔɪ̯n uːɐ̯ naːx ˈmʏnçən/",
          "id": "Pada hari Sabtu saya berangkat pukul sembilan ke München."
        }
      ]
    },
    "contrastiveTip": "Untuk kota dan mayoritas negara (tanpa kata sandang), 'ke' memakai 'nach' ('nach Berlin', 'nach Deutschland') — bukan 'in'!"
  },
  "de-a1-u15-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Warna & Pakaian",
    "subtitle": "Kenali warna dasar dan jenis pakaian sehari-hari saat berbelanja.",
    "items": [
      {
        "symbol": "die Jacke / der Mantel",
        "reading": "/diː ˈjakə / deːɐ̯ ˈmantl̩/",
        "meaning": "Jaket / Mantel",
        "mnemonic": "Wajib punya saat musim gugur dan dingin di Jerman ('J' dibaca 'y').",
        "speakText": "die Jacke"
      },
      {
        "symbol": "die Hose / das Hemd",
        "reading": "/diː ˈhoːzə / das hɛmt/",
        "meaning": "Celana / Kemeja",
        "mnemonic": "Pakai kata kerja 'tragen' untuk menyebut pakaian yang sedang dikenakan.",
        "speakText": "die Hose"
      },
      {
        "symbol": "die Schuhe",
        "reading": "/diː ˈʃuːə/",
        "meaning": "Sepatu (jamak)",
        "mnemonic": "'sch' dibaca 'sy' ('SYU-e'). Tunggalnya 'der Schuh'.",
        "speakText": "die Schuhe"
      },
      {
        "symbol": "die Größe",
        "reading": "/diː ˈɡʁøːsə/",
        "meaning": "Ukuran",
        "mnemonic": "Latih dua huruf khusus sekaligus: 'ö' dan 'ß' ('GROE-se').",
        "speakText": "die Größe"
      },
      {
        "symbol": "schwarz / weiß / rot / blau",
        "reading": "/ʃvaʁts / vaɪ̯s / ʁoːt / blaʊ̯/",
        "meaning": "Hitam / Putih / Merah / Biru",
        "mnemonic": "Sebutkan warna setelah 'in': 'in Blau' (berwarna biru).",
        "speakText": "schwarz"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-015",
      "title": "Kata Depan Waktu & Tempat (am, um, im, in, nach, aus)",
      "formula": "um [jam] • am [hari / tanggal] • im [bulan / musim]  |  aus [asal] • nach [arah kota/negara]",
      "formulaReading": "um 8 Uhr • am Montag • im Winter • nach Berlin • aus Indonesien",
      "explanation": "Tiga kata depan waktu yang wajib hafal: 'um' untuk jam tepat, 'am' untuk hari dan tanggal, dan 'im' untuk bulan serta 4 musim.",
      "examples": [
        {
          "jp": "Im Winter schneit es und ich trage eine warme Jacke.",
          "reading": "/ɪm ˈvɪntɐ ʃnaɪ̯t ɛs ʊnt ɪç ˈtʁaːɡə ˈaɪ̯nə ˈvaʁmə ˈjakə/",
          "id": "Di musim dingin turun salju dan saya memakai jaket hangat."
        },
        {
          "jp": "Am Samstag fahre ich um neun Uhr nach München.",
          "reading": "/am ˈzamstaːk ˈfaːʁə ɪç ʊm nɔɪ̯n uːɐ̯ naːx ˈmʏnçən/",
          "id": "Pada hari Sabtu saya berangkat pukul sembilan ke München."
        }
      ]
    },
    "contrastiveTip": "Untuk kota dan mayoritas negara (tanpa kata sandang), 'ke' memakai 'nach' ('nach Berlin', 'nach Deutschland') — bukan 'in'!"
  },
  "de-a1-u16-kosakata": {
    "headline": "Kosakata: Tubuh & Keluhan Sakit",
    "subtitle": "Kenali nama bagian tubuh dasar dan cara menyebut rasa sakit saat perlu ke dokter atau apotek.",
    "items": [
      {
        "symbol": "der Kopf / der Bauch",
        "reading": "/deːɐ̯ kɔpf / deːɐ̯ baʊ̯x/",
        "meaning": "Kepala / Perut",
        "mnemonic": "Tambahkan '-schmerzen' di belakangnya untuk bilang sakit: 'Kopfschmerzen', 'Bauchschmerzen'.",
        "speakText": "der Kopf"
      },
      {
        "symbol": "das Fieber",
        "reading": "/das ˈfiːbɐ/",
        "meaning": "Demam",
        "mnemonic": "'Ich habe Fieber' = saya sedang demam ('ie' dibaca 'i' panjang).",
        "speakText": "das Fieber"
      },
      {
        "symbol": "krank / gesund",
        "reading": "/kʁaŋk / ɡəˈzʊnt/",
        "meaning": "Sakit / Sehat",
        "mnemonic": "Pasangan kata sifat utama: 'Ich bin krank' vs. 'Ich bin wieder gesund'.",
        "speakText": "krank"
      },
      {
        "symbol": "die Apotheke",
        "reading": "/diː apoˈteːkə/",
        "meaning": "Apotek",
        "mnemonic": "Huruf 'th' tetap dibaca 't' biasa ('a-po-TE-ke').",
        "speakText": "die Apotheke"
      },
      {
        "symbol": "Gute Besserung!",
        "reading": "/ˈɡuːtə ˈbɛsəʁʊŋ/",
        "meaning": "Semoga cepat sembuh!",
        "mnemonic": "Ucapan wajib saat teman atau rekan kerja sedang sakit.",
        "speakText": "Gute Besserung!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-016",
      "title": "Bentuk Lampau 'war / hatte' & Keluhan 'weh tun'",
      "formula": "ich/er/sie war (dulu berada/sakit) • hatte (dulu punya)  |  Mir tut der Kopf weh (kepala saya sakit)",
      "formulaReading": "Gestern war ich krank. • Ich hatte Fieber. • Mein Bauch tut weh.",
      "explanation": "Untuk 'sein' dan 'haben', orang Jerman memakai bentuk lampau satu kata yang jauh lebih praktis: 'war' (dulu...) dan 'hatte' (dulu punya). Untuk menyebut bagian tubuh yang sakit, gunakan 'tut ... weh' (tunggal) atau 'tun ... weh' (jamak).",
      "examples": [
        {
          "jp": "Gestern war ich krank und hatte starkes Fieber.",
          "reading": "/ˈɡɛstɐn vaːɐ̯ ɪç kʁaŋk ʊnt ˈhatə ˈʃtaʁkəs ˈfiːbɐ/",
          "id": "Kemarin saya sakit dan mengalami demam tinggi."
        },
        {
          "jp": "Mein Kopf tut weh, ich brauche eine Pause.",
          "reading": "/maɪ̯n kɔpf tuːt veː, ɪç ˈbʁaʊ̯xə ˈaɪ̯nə ˈpaʊ̯zə/",
          "id": "Kepala saya sakit, saya butuh istirahat."
        }
      ]
    },
    "contrastiveTip": "Untuk keluhan sakit yang praktis dan simpel di A1, kamu juga boleh bilang 'Ich habe Kopfschmerzen' (saya sakit kepala) atau 'Mein Kopf tut weh'."
  },
  "de-a1-u16-pola-kalimat": {
    "headline": "Pola Kalimat: war, hatte & 'weh tun'",
    "subtitle": "Pelajari cara singkat bercerita masa lalu dengan 'war/hatte' dan menyebut bagian tubuh yang sakit.",
    "items": [
      {
        "symbol": "ich war / wir waren",
        "reading": "/ɪç vaːɐ̯ / viːɐ̯ ˈvaːʁən/",
        "meaning": "Saya dulu / kami dulu",
        "mnemonic": "Bentuk lampau paling praktis untuk 'sein': 'Gestern war ich zu Hause.'",
        "speakText": "ich war"
      },
      {
        "symbol": "ich hatte / wir hatten",
        "reading": "/ɪç ˈhatə / viːɐ̯ ˈhatn̩/",
        "meaning": "Saya dulu punya",
        "mnemonic": "Bentuk lampau untuk 'haben': 'Ich hatte keine Zeit.'",
        "speakText": "ich hatte"
      },
      {
        "symbol": "... tut weh",
        "reading": "/tuːt veː/",
        "meaning": "Terasa sakit (1 bagian)",
        "mnemonic": "Contoh: 'Mein Arm tut weh' (lengan saya sakit).",
        "speakText": "... tut weh"
      },
      {
        "symbol": "... tun weh",
        "reading": "/tuːn veː/",
        "meaning": "Terasa sakit (jamak)",
        "mnemonic": "Contoh: 'Meine Füße tun weh' (kaki saya sakit).",
        "speakText": "... tun weh"
      },
      {
        "symbol": "der Zahn / die Zähne",
        "reading": "/deːɐ̯ tsaːn / diː ˈtsɛːnə/",
        "meaning": "Gigi",
        "mnemonic": "'Z' dibaca 'ts' tajam ('tsan'); sakit gigi = 'Zahnschmerzen'.",
        "speakText": "der Zahn"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-016",
      "title": "Bentuk Lampau 'war / hatte' & Keluhan 'weh tun'",
      "formula": "ich/er/sie war (dulu berada/sakit) • hatte (dulu punya)  |  Mir tut der Kopf weh (kepala saya sakit)",
      "formulaReading": "Gestern war ich krank. • Ich hatte Fieber. • Mein Bauch tut weh.",
      "explanation": "Untuk 'sein' dan 'haben', orang Jerman memakai bentuk lampau satu kata yang jauh lebih praktis: 'war' (dulu...) dan 'hatte' (dulu punya). Untuk menyebut bagian tubuh yang sakit, gunakan 'tut ... weh' (tunggal) atau 'tun ... weh' (jamak).",
      "examples": [
        {
          "jp": "Gestern war ich krank und hatte starkes Fieber.",
          "reading": "/ˈɡɛstɐn vaːɐ̯ ɪç kʁaŋk ʊnt ˈhatə ˈʃtaʁkəs ˈfiːbɐ/",
          "id": "Kemarin saya sakit dan mengalami demam tinggi."
        },
        {
          "jp": "Mein Kopf tut weh, ich brauche eine Pause.",
          "reading": "/maɪ̯n kɔpf tuːt veː, ɪç ˈbʁaʊ̯xə ˈaɪ̯nə ˈpaʊ̯zə/",
          "id": "Kepala saya sakit, saya butuh istirahat."
        }
      ]
    },
    "contrastiveTip": "Untuk keluhan sakit yang praktis dan simpel di A1, kamu juga boleh bilang 'Ich habe Kopfschmerzen' (saya sakit kepala) atau 'Mein Kopf tut weh'."
  },
  "de-a1-u16-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Klinik & Apotek",
    "subtitle": "Latih dialog telepon membuat atau membatalkan janji temu dokter.",
    "items": [
      {
        "symbol": "das Krankenhaus",
        "reading": "/das ˈkʁaŋkn̩ˌhaʊ̯s/",
        "meaning": "Rumah sakit",
        "mnemonic": "Gabungan 'krank' (sakit) + 'Haus' (rumah).",
        "speakText": "das Krankenhaus"
      },
      {
        "symbol": "das Rezept",
        "reading": "/das ʁeˈtsɛpt/",
        "meaning": "Resep dokter",
        "mnemonic": "Dibawa dari ruang dokter ke apotek untuk mengambil obat.",
        "speakText": "das Rezept"
      },
      {
        "symbol": "das Medikament",
        "reading": "/das medikaˈmɛnt/",
        "meaning": "Obat",
        "mnemonic": "Jamaknya 'die Medikamente'.",
        "speakText": "das Medikament"
      },
      {
        "symbol": "absagen",
        "reading": "/ˈapˌzaːɡn̩/",
        "meaning": "Membatalkan (janji)",
        "mnemonic": "Kata kerja terpisah: 'Ich sage den Termin ab.'",
        "speakText": "absagen"
      },
      {
        "symbol": "der Husten / der Schnupfen",
        "reading": "/deːɐ̯ ˈhuːstn̩ / deːɐ̯ ˈʃnʊpfn̩/",
        "meaning": "Batuk / Pilek",
        "mnemonic": "Dua keluhan flu paling umum saat musim dingin.",
        "speakText": "der Husten"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-016",
      "title": "Bentuk Lampau 'war / hatte' & Keluhan 'weh tun'",
      "formula": "ich/er/sie war (dulu berada/sakit) • hatte (dulu punya)  |  Mir tut der Kopf weh (kepala saya sakit)",
      "formulaReading": "Gestern war ich krank. • Ich hatte Fieber. • Mein Bauch tut weh.",
      "explanation": "Untuk 'sein' dan 'haben', orang Jerman memakai bentuk lampau satu kata yang jauh lebih praktis: 'war' (dulu...) dan 'hatte' (dulu punya). Untuk menyebut bagian tubuh yang sakit, gunakan 'tut ... weh' (tunggal) atau 'tun ... weh' (jamak).",
      "examples": [
        {
          "jp": "Gestern war ich krank und hatte starkes Fieber.",
          "reading": "/ˈɡɛstɐn vaːɐ̯ ɪç kʁaŋk ʊnt ˈhatə ˈʃtaʁkəs ˈfiːbɐ/",
          "id": "Kemarin saya sakit dan mengalami demam tinggi."
        },
        {
          "jp": "Mein Kopf tut weh, ich brauche eine Pause.",
          "reading": "/maɪ̯n kɔpf tuːt veː, ɪç ˈbʁaʊ̯xə ˈaɪ̯nə ˈpaʊ̯zə/",
          "id": "Kepala saya sakit, saya butuh istirahat."
        }
      ]
    },
    "contrastiveTip": "Untuk keluhan sakit yang praktis dan simpel di A1, kamu juga boleh bilang 'Ich habe Kopfschmerzen' (saya sakit kepala) atau 'Mein Kopf tut weh'."
  },
  "de-a2-u1-kosakata": {
    "headline": "Pahami Materi Dulu: Kosakata & Pelafalan Jerman: Sewa Apartemen, WG & Anmeldung",
    "subtitle": "Istilah mencari kamar WG, membaca biaya sewa (Warmmiete/Kaltmiete), dan lapor domisili. Kuasai kosakata, pelafalan standar Jerman (Hochdeutsch), dan pola Kasus Dativ: Objek Tidak Langsung & Artikel (dem / der / den +n) sebelum latihan.",
    "items": [
      {
        "symbol": "die Wohnung",
        "reading": "/diː ˈvoːnʊŋ/",
        "meaning": "Apartemen / hunian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Wohnung"
      },
      {
        "symbol": "die WG",
        "reading": "/diː veːˈɡeː/",
        "meaning": "Apartemen berbagi (kos bersama)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Tablette"
      },
      {
        "symbol": "die Versichertenkarte",
        "reading": "/diː fɛɐ̯ˈzɪçɐtn̩ˌkaʁtə/",
        "meaning": "Kartu asuransi kesehatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Berufserfahrung"
      },
      {
        "symbol": "die Kenntnisse",
        "reading": "/diː ˈkɛntnɪsə/",
        "meaning": "Pengetahuan / keahlian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Mensa"
      },
      {
        "symbol": "die Bibliothek",
        "reading": "/diː biblioˈteːk/",
        "meaning": "Perpustakaan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Versicherung"
      },
      {
        "symbol": "die Haftpflicht",
        "reading": "/diː ˈhaftpflɪçt/",
        "meaning": "Asuransi tanggung jawab pihak ketiga",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Aufgabe"
      },
      {
        "symbol": "die Verantwortung",
        "reading": "/diː fɛɐ̯ˈantvɔʁtʊŋ/",
        "meaning": "Tanggung jawab",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Grafik"
      },
      {
        "symbol": "die Statistik",
        "reading": "/diː ʃtaˈtɪstɪk/",
        "meaning": "Statistik",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Bedingung"
      },
      {
        "symbol": "die Ausnahme",
        "reading": "/diː ˈaʊ̯snaːmə/",
        "meaning": "Pengecualian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Ursache"
      },
      {
        "symbol": "die Folge",
        "reading": "/diː ˈfɔlɡə/",
        "meaning": "Akibat / konsekuensi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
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
  },
  "de-a1-u0-alfabet-az": {
    "headline": "26 Huruf A–Z & Latihan Mengeja (Buchstabieren)",
    "subtitle": "Kenali bunyi 26 huruf A–Z Jerman beserta huruf jebakan (V, W, J, Z) dan cara mengeja nama!",
    "items": [
      {
        "symbol": "V = Fau (/f/)",
        "reading": "Vater • vier • viel",
        "meaning": "Huruf V dibaca 'F'",
        "mnemonic": "Di kata asli Jerman, V dibaca 'F': Vater = Fater, vier = fir.",
        "speakText": "Vater, vier"
      },
      {
        "symbol": "W = We (/v/)",
        "reading": "Wasser • woher • wie",
        "meaning": "Huruf W dibaca 'V'",
        "mnemonic": "Gigi atas menyentuh bibir bawah: Wasser = Vaser.",
        "speakText": "Wasser, woher"
      },
      {
        "symbol": "J = Jot (/j/)",
        "reading": "Ja • Jahr • Jacke",
        "meaning": "Huruf J dibaca 'Y'",
        "mnemonic": "Ja = Ya, Juni = Yuni, Jacke = Yake.",
        "speakText": "Ja, Jacke"
      },
      {
        "symbol": "Z = Zet (/ts/)",
        "reading": "zwei • Zimmer • Zug",
        "meaning": "Huruf Z dibaca 'TS'",
        "mnemonic": "Selalu tajam 'ts': zwei = tsvai, Zimmer = tsimer.",
        "speakText": "zwei, Zimmer"
      }
    ],
    "grammarSummary": {
      "code": "U0-ALFABET",
      "title": "26 Huruf A–Z & Buchstabieren",
      "formula": "V = /f/ • W = /v/ • J = /y/ • Z = /ts/ • Y = Ypsilon",
      "formulaReading": "Können Sie das bitte buchstabieren?",
      "explanation": "Menguasai bunyi 26 huruf A–Z memudahkanmu membaca kata baru dan mengeja nama saat ujian Goethe A1 Sprechen Teil 1.",
      "examples": [
        {
          "jp": "Mein Name ist Anna: A – N – N – A.",
          "reading": "/aː - ɛn - ɛn - aː/",
          "id": "Nama saya Anna: A – N – N – A."
        },
        {
          "jp": "Wie schreibt man Ihren Nachnamen?",
          "reading": "/viː ʃʁaɪ̯pt man ˈiːʁən ˈnaːxnaːmən/",
          "id": "Bagaimana cara mengeja nama keluarga Anda?"
        }
      ]
    },
    "contrastiveTip": "Buka Studio Huruf (/alfabet/de) di sidebar 'Huruf' kapan saja untuk mencoba papan 26 huruf lengkap + alat latihan mengeja namamu sendiri!"
  },
  "de-a1-u0-gabungan-bunyi": {
    "headline": "14 Gabungan Bunyi Wajib Jerman",
    "subtitle": "Kuasai pola ei, ie, eu/äu, au, sch, ch, sp-/st-, pf, ng, ck, tz, chs, -ig, dan -tion.",
    "items": [
      {
        "symbol": "ei vs ie",
        "reading": "eins (ai) • sieben (ii)",
        "meaning": "ei = ai | ie = i panjang",
        "mnemonic": "Trik cepat: lihat huruf keduanya! ei → ai, ie → i panjang.",
        "speakText": "eins, sieben"
      },
      {
        "symbol": "eu / äu",
        "reading": "Deutsch • Euro • Häuser",
        "meaning": "Dibaca 'oi'",
        "mnemonic": "Keduanya sama persis dibaca 'oi'.",
        "speakText": "Deutsch, Euro"
      },
      {
        "symbol": "sp- / st-",
        "reading": "sprechen • Straße • Sport",
        "meaning": "Dibaca 'syp-' / 'syt-'",
        "mnemonic": "Di awal kata, S sebelum P/T selalu berubah jadi 'sy'.",
        "speakText": "sprechen, Straße"
      },
      {
        "symbol": "chs • -ig • -tion",
        "reading": "sechs • zwanzig • Information",
        "meaning": "ks • -ikh • -tsion",
        "mnemonic": "sechs = zeks, zwanzig = tsvantsikh, Information = informatsion.",
        "speakText": "sechs, zwanzig, Information"
      }
    ],
    "grammarSummary": {
      "code": "U0-BUNYI",
      "title": "14 Gabungan Bunyi Wajib Jerman",
      "formula": "ei=/aɪ̯/ • ie=/iː/ • eu=/ɔɪ̯/ • sch=/ʃ/ • chs=/ks/ • -ig=/ɪç/ • -tion=/tsi̯oːn/",
      "formulaReading": "Ich spreche Deutsch und lerne zwanzig Wörter.",
      "explanation": "Bahasa Jerman sangat konsisten: begitu kamu hafal 14 gabungan bunyi ini, kamu bisa membaca hampir semua kata Jerman dengan tepat!",
      "examples": [
        {
          "jp": "Ich spreche Deutsch.",
          "reading": "/ɪç ˈʃpʁɛçə dɔɪ̯tʃ/",
          "id": "Saya berbicara bahasa Jerman."
        },
        {
          "jp": "Die Information ist am Gleis sechs.",
          "reading": "/diː ɪnfɔʁmaˈtsi̯oːn ɪst am ɡlaɪ̯s zɛks/",
          "id": "Pusat informasi ada di peron enam."
        }
      ]
    },
    "contrastiveTip": "Jangan tertukar 'ei' (ai) dan 'ie' (ii) — serta ingat '-tion' di Jerman dibaca '-tsion' (bukan '-syen' seperti Inggris)."
  },
  "de-a1-u17-kosakata": {
    "headline": "Kosakata: Buah, Sayur, Daging & Ikan",
    "subtitle": "Kosakata bahan makanan segar (Obst, Gemüse, Fleisch, Fisch, Milch, Ei, Salz, Zucker) serta pola menyebut bahan tanpa kata sandang saat memasak atau makan.",
    "items": [
      {
        "symbol": "das Obst",
        "reading": "/das oːpst/",
        "meaning": "Buah-buahan",
        "mnemonic": "'das Obst' = buah-buahan (tidak ada bentuk jamak, selalu tunggal).",
        "speakText": "das Obst"
      },
      {
        "symbol": "das Gemüse",
        "reading": "/das ɡəˈmyːzə/",
        "meaning": "Sayur-sayuran",
        "mnemonic": "'das Gemüse' = sayur-sayuran (huruf ü dibaca bibir bulat 'u' + lidah 'i').",
        "speakText": "das Gemüse"
      },
      {
        "symbol": "das Fleisch",
        "reading": "/das flaɪ̯ʃ/",
        "meaning": "Daging",
        "mnemonic": "'das Fleisch' = daging (ei dibaca 'ai', sch dibaca 'sy').",
        "speakText": "das Fleisch"
      },
      {
        "symbol": "der Fisch",
        "reading": "/deːɐ̯ fɪʃ/",
        "meaning": "Ikan",
        "mnemonic": "'der Fisch' = ikan.",
        "speakText": "der Fisch"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-017",
      "title": "Bahan Makanan Tanpa Kata Sandang (Nullartikel) & Memasak",
      "formula": "Ich esse / kaufe / brauche + [Milch / Fleisch / Gemüse / Obst] (tanpa ein/eine)",
      "formulaReading": "Ich trinke Milch. • Ich brauche Salz und Zucker. • Wir kochen Gemüse.",
      "explanation": "Untuk makanan dan cairan yang tidak dihitung per buah (Milch, Wasser, Fleisch, Fisch, Obst, Gemüse, Salz, Zucker), bahasa Jerman tidak memakai 'ein/eine' di depannya.",
      "examples": [
        {
          "jp": "Ich kaufe frisches Obst und Gemüse auf dem Markt.",
          "reading": "/ɪç ˈkaʊ̯fə ˈfʁɪʃəs oːpst ʊnt ɡəˈmyːzə aʊ̯f deːm maʁkt/",
          "id": "Saya membeli buah dan sayur segar di pasar."
        },
        {
          "jp": "Wir brauchen noch Milch, Eier, Salz und Zucker.",
          "reading": "/viːɐ̯ ˈbʁaʊ̯xn̩ nɔx mɪlç, ˈaɪ̯ɐ, zalts ʊnt ˈtsʊkɐ/",
          "id": "Kita masih butuh susu, telur, garam, dan gula."
        }
      ]
    },
    "contrastiveTip": "Untuk 'tidak ada / bukan' pada bahan makanan tanpa artikel, pakai 'kein / keine' (contoh: 'Ich esse kein Fleisch', 'Ich trinke keine Milch')."
  },
  "de-a1-u17-pola-kalimat": {
    "headline": "Pola Kalimat: Bahan Makanan Tanpa Artikel & kein/keine",
    "subtitle": "Kosakata bahan makanan segar (Obst, Gemüse, Fleisch, Fisch, Milch, Ei, Salz, Zucker) serta pola menyebut bahan tanpa kata sandang saat memasak atau makan.",
    "items": [
      {
        "symbol": "die Milch",
        "reading": "/diː mɪlç/",
        "meaning": "Susu",
        "mnemonic": "'die Milch' = susu (cairan tanpa artikel saat disebut secara umum).",
        "speakText": "die Milch"
      },
      {
        "symbol": "das Ei (die Eier)",
        "reading": "/das aɪ̯ / diː ˈaɪ̯ɐ/",
        "meaning": "Telur",
        "mnemonic": "Tunggal 'das Ei', jamak 'die Eier' (telur-telur).",
        "speakText": "das Ei"
      },
      {
        "symbol": "das Salz",
        "reading": "/das zalts/",
        "meaning": "Garam",
        "mnemonic": "'das Salz' = garam; 's' di depan vokal dibaca 'z', 'z' di belakang dibaca 'ts'.",
        "speakText": "das Salz"
      },
      {
        "symbol": "der Zucker",
        "reading": "/deːɐ̯ ˈtsʊkɐ/",
        "meaning": "Gula",
        "mnemonic": "'der Zucker' = gula (Z = ts, ck = k tegas).",
        "speakText": "der Zucker"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-017",
      "title": "Bahan Makanan Tanpa Kata Sandang (Nullartikel) & Memasak",
      "formula": "Ich esse / kaufe / brauche + [Milch / Fleisch / Gemüse / Obst] (tanpa ein/eine)",
      "formulaReading": "Ich trinke Milch. • Ich brauche Salz und Zucker. • Wir kochen Gemüse.",
      "explanation": "Untuk makanan dan cairan yang tidak dihitung per buah (Milch, Wasser, Fleisch, Fisch, Obst, Gemüse, Salz, Zucker), bahasa Jerman tidak memakai 'ein/eine' di depannya.",
      "examples": [
        {
          "jp": "Ich kaufe frisches Obst und Gemüse auf dem Markt.",
          "reading": "/ɪç ˈkaʊ̯fə ˈfʁɪʃəs oːpst ʊnt ɡəˈmyːzə aʊ̯f deːm maʁkt/",
          "id": "Saya membeli buah dan sayur segar di pasar."
        },
        {
          "jp": "Wir brauchen noch Milch, Eier, Salz und Zucker.",
          "reading": "/viːɐ̯ ˈbʁaʊ̯xn̩ nɔx mɪlç, ˈaɪ̯ɐ, zalts ʊnt ˈtsʊkɐ/",
          "id": "Kita masih butuh susu, telur, garam, dan gula."
        }
      ]
    },
    "contrastiveTip": "Untuk 'tidak ada / bukan' pada bahan makanan tanpa artikel, pakai 'kein / keine' (contoh: 'Ich esse kein Fleisch', 'Ich trinke keine Milch')."
  },
  "de-a1-u17-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Bahan Dapur & Memasak",
    "subtitle": "Kosakata bahan makanan segar (Obst, Gemüse, Fleisch, Fisch, Milch, Ei, Salz, Zucker) serta pola menyebut bahan tanpa kata sandang saat memasak atau makan.",
    "items": [
      {
        "symbol": "das Fleisch",
        "reading": "/das flaɪ̯ʃ/",
        "meaning": "Daging",
        "mnemonic": "'das Fleisch' = daging (ei dibaca 'ai', sch dibaca 'sy').",
        "speakText": "das Fleisch"
      },
      {
        "symbol": "der Fisch",
        "reading": "/deːɐ̯ fɪʃ/",
        "meaning": "Ikan",
        "mnemonic": "'der Fisch' = ikan.",
        "speakText": "der Fisch"
      },
      {
        "symbol": "die Milch",
        "reading": "/diː mɪlç/",
        "meaning": "Susu",
        "mnemonic": "'die Milch' = susu (cairan tanpa artikel saat disebut secara umum).",
        "speakText": "die Milch"
      },
      {
        "symbol": "das Ei (die Eier)",
        "reading": "/das aɪ̯ / diː ˈaɪ̯ɐ/",
        "meaning": "Telur",
        "mnemonic": "Tunggal 'das Ei', jamak 'die Eier' (telur-telur).",
        "speakText": "das Ei"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-017",
      "title": "Bahan Makanan Tanpa Kata Sandang (Nullartikel) & Memasak",
      "formula": "Ich esse / kaufe / brauche + [Milch / Fleisch / Gemüse / Obst] (tanpa ein/eine)",
      "formulaReading": "Ich trinke Milch. • Ich brauche Salz und Zucker. • Wir kochen Gemüse.",
      "explanation": "Untuk makanan dan cairan yang tidak dihitung per buah (Milch, Wasser, Fleisch, Fisch, Obst, Gemüse, Salz, Zucker), bahasa Jerman tidak memakai 'ein/eine' di depannya.",
      "examples": [
        {
          "jp": "Ich kaufe frisches Obst und Gemüse auf dem Markt.",
          "reading": "/ɪç ˈkaʊ̯fə ˈfʁɪʃəs oːpst ʊnt ɡəˈmyːzə aʊ̯f deːm maʁkt/",
          "id": "Saya membeli buah dan sayur segar di pasar."
        },
        {
          "jp": "Wir brauchen noch Milch, Eier, Salz und Zucker.",
          "reading": "/viːɐ̯ ˈbʁaʊ̯xn̩ nɔx mɪlç, ˈaɪ̯ɐ, zalts ʊnt ˈtsʊkɐ/",
          "id": "Kita masih butuh susu, telur, garam, dan gula."
        }
      ]
    },
    "contrastiveTip": "Untuk 'tidak ada / bukan' pada bahan makanan tanpa artikel, pakai 'kein / keine' (contoh: 'Ich esse kein Fleisch', 'Ich trinke keine Milch')."
  },
  "de-a1-u18-kosakata": {
    "headline": "Kosakata: Takaran & Kemasan (Kilo, Pfund, Liter, Flasche)",
    "subtitle": "Kosakata belanja harian di supermarket (Kilo, Pfund, Liter, Flasche, Packung, Sonderangebot) serta cara meminta jumlah barang dan menanyakan harga.",
    "items": [
      {
        "symbol": "das Kilo",
        "reading": "/das ˈkiːlo/",
        "meaning": "Kilogram",
        "mnemonic": "Satuan berat 'Kilo' tidak ditambah -s setelah angka (zwei Kilo).",
        "speakText": "das Kilo"
      },
      {
        "symbol": "das Pfund",
        "reading": "/das pfʊnt/",
        "meaning": "Setengah kilo (500 gram)",
        "mnemonic": "'ein Pfund' di Jerman selalu berarti 500 gram.",
        "speakText": "das Pfund"
      },
      {
        "symbol": "der Liter",
        "reading": "/deːɐ̯ ˈliːtɐ/",
        "meaning": "Liter",
        "mnemonic": "'der Liter' tetap 'Liter' setelah angka (zwei Liter).",
        "speakText": "der Liter"
      },
      {
        "symbol": "die Flasche",
        "reading": "/diː ˈflaʃə/",
        "meaning": "Botol",
        "mnemonic": "Tunggal 'eine Flasche', jamak 'zwei Flaschen'.",
        "speakText": "die Flasche"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-018",
      "title": "Menyebut Takaran, Kemasan & Harga di Supermarket",
      "formula": "ein Kilo / ein Pfund / eine Flasche / eine Packung + [Nama Barang]",
      "formulaReading": "Ich möchte ein Kilo Äpfel und eine Flasche Wasser.",
      "explanation": "Satuan berat dan ukuran (Kilo, Gramm, Pfund, Liter) tetap berbentuk tunggal setelah angka (zwei Kilo, drei Liter). Sedangkan kemasan (Flasche, Packung, Dose) berubah jamak (zwei Flaschen, zwei Packungen).",
      "examples": [
        {
          "jp": "Ich hätte gern ein Kilo Tomaten und ein Pfund Käse.",
          "reading": "/ɪç ˈhɛtə ɡɛʁn aɪ̯n ˈkiːlo toˈmaːtn̩ ʊnt aɪ̯n pfʊnt ˈkɛːzə/",
          "id": "Saya mau satu kilo tomat dan setengah kilo keju."
        },
        {
          "jp": "Die Milch ist heute im Sonderangebot und kostet nur einen Euro.",
          "reading": "/diː mɪlç ɪst ˈhɔɪ̯tə ɪm ˈzɔndɐˌanɡəboːt/",
          "id": "Susu hari ini sedang diskon spesial dan harganya hanya satu euro."
        }
      ]
    },
    "contrastiveTip": "Di Jerman, 'ein Pfund' berarti tepat 500 gram (setengah kilogram) — sangat sering muncul di pasar dan soal ujian Goethe A1!"
  },
  "de-a1-u18-pola-kalimat": {
    "headline": "Pola Kalimat: Satuan Tunggal vs Kemasan Jamak",
    "subtitle": "Kosakata belanja harian di supermarket (Kilo, Pfund, Liter, Flasche, Packung, Sonderangebot) serta cara meminta jumlah barang dan menanyakan harga.",
    "items": [
      {
        "symbol": "die Packung",
        "reading": "/diː ˈpakʊŋ/",
        "meaning": "Kemasan / bungkus kotak",
        "mnemonic": "'die Packung' (jamak: die Packungen) = kemasan / bungkus.",
        "speakText": "die Packung"
      },
      {
        "symbol": "das Sonderangebot",
        "reading": "/das ˈzɔndɐˌanɡəboːt/",
        "meaning": "Promo / diskon spesial",
        "mnemonic": "'im Sonderangebot' = sedang diskon spesial di supermarket.",
        "speakText": "das Sonderangebot"
      },
      {
        "symbol": "die Kasse",
        "reading": "/diː ˈkasə/",
        "meaning": "Kasir",
        "mnemonic": "'an der Kasse bezahlen' = membayar di kasir.",
        "speakText": "die Kasse"
      },
      {
        "symbol": "die Tüte",
        "reading": "/diː ˈtyːtə/",
        "meaning": "Kantong belanja",
        "mnemonic": "Di Jerman, kasir biasanya bertanya: 'Brauchen Sie eine Tüte?' (berbayar kecil).",
        "speakText": "die Tüte"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-018",
      "title": "Menyebut Takaran, Kemasan & Harga di Supermarket",
      "formula": "ein Kilo / ein Pfund / eine Flasche / eine Packung + [Nama Barang]",
      "formulaReading": "Ich möchte ein Kilo Äpfel und eine Flasche Wasser.",
      "explanation": "Satuan berat dan ukuran (Kilo, Gramm, Pfund, Liter) tetap berbentuk tunggal setelah angka (zwei Kilo, drei Liter). Sedangkan kemasan (Flasche, Packung, Dose) berubah jamak (zwei Flaschen, zwei Packungen).",
      "examples": [
        {
          "jp": "Ich hätte gern ein Kilo Tomaten und ein Pfund Käse.",
          "reading": "/ɪç ˈhɛtə ɡɛʁn aɪ̯n ˈkiːlo toˈmaːtn̩ ʊnt aɪ̯n pfʊnt ˈkɛːzə/",
          "id": "Saya mau satu kilo tomat dan setengah kilo keju."
        },
        {
          "jp": "Die Milch ist heute im Sonderangebot und kostet nur einen Euro.",
          "reading": "/diː mɪlç ɪst ˈhɔɪ̯tə ɪm ˈzɔndɐˌanɡəboːt/",
          "id": "Susu hari ini sedang diskon spesial dan harganya hanya satu euro."
        }
      ]
    },
    "contrastiveTip": "Di Jerman, 'ein Pfund' berarti tepat 500 gram (setengah kilogram) — sangat sering muncul di pasar dan soal ujian Goethe A1!"
  },
  "de-a1-u18-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Belanja & Diskon di Supermarket",
    "subtitle": "Kosakata belanja harian di supermarket (Kilo, Pfund, Liter, Flasche, Packung, Sonderangebot) serta cara meminta jumlah barang dan menanyakan harga.",
    "items": [
      {
        "symbol": "der Liter",
        "reading": "/deːɐ̯ ˈliːtɐ/",
        "meaning": "Liter",
        "mnemonic": "'der Liter' tetap 'Liter' setelah angka (zwei Liter).",
        "speakText": "der Liter"
      },
      {
        "symbol": "die Flasche",
        "reading": "/diː ˈflaʃə/",
        "meaning": "Botol",
        "mnemonic": "Tunggal 'eine Flasche', jamak 'zwei Flaschen'.",
        "speakText": "die Flasche"
      },
      {
        "symbol": "die Packung",
        "reading": "/diː ˈpakʊŋ/",
        "meaning": "Kemasan / bungkus kotak",
        "mnemonic": "'die Packung' (jamak: die Packungen) = kemasan / bungkus.",
        "speakText": "die Packung"
      },
      {
        "symbol": "das Sonderangebot",
        "reading": "/das ˈzɔndɐˌanɡəboːt/",
        "meaning": "Promo / diskon spesial",
        "mnemonic": "'im Sonderangebot' = sedang diskon spesial di supermarket.",
        "speakText": "das Sonderangebot"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-018",
      "title": "Menyebut Takaran, Kemasan & Harga di Supermarket",
      "formula": "ein Kilo / ein Pfund / eine Flasche / eine Packung + [Nama Barang]",
      "formulaReading": "Ich möchte ein Kilo Äpfel und eine Flasche Wasser.",
      "explanation": "Satuan berat dan ukuran (Kilo, Gramm, Pfund, Liter) tetap berbentuk tunggal setelah angka (zwei Kilo, drei Liter). Sedangkan kemasan (Flasche, Packung, Dose) berubah jamak (zwei Flaschen, zwei Packungen).",
      "examples": [
        {
          "jp": "Ich hätte gern ein Kilo Tomaten und ein Pfund Käse.",
          "reading": "/ɪç ˈhɛtə ɡɛʁn aɪ̯n ˈkiːlo toˈmaːtn̩ ʊnt aɪ̯n pfʊnt ˈkɛːzə/",
          "id": "Saya mau satu kilo tomat dan setengah kilo keju."
        },
        {
          "jp": "Die Milch ist heute im Sonderangebot und kostet nur einen Euro.",
          "reading": "/diː mɪlç ɪst ˈhɔɪ̯tə ɪm ˈzɔndɐˌanɡəboːt/",
          "id": "Susu hari ini sedang diskon spesial dan harganya hanya satu euro."
        }
      ]
    },
    "contrastiveTip": "Di Jerman, 'ein Pfund' berarti tepat 500 gram (setengah kilogram) — sangat sering muncul di pasar dan soal ujian Goethe A1!"
  },
  "de-a1-u19-kosakata": {
    "headline": "Kosakata: Negara-Negara D-A-CH & Dunia",
    "subtitle": "Kosakata negara (Deutschland, Indonesien, Österreich, Schweiz), bahasa (Deutsch, Englisch, Indonesisch), serta aturan kata depan aus / in / nach.",
    "items": [
      {
        "symbol": "Deutschland",
        "reading": "/ˈdɔɪ̯tʃlant/",
        "meaning": "Jerman",
        "mnemonic": "'Deutschland' tidak memakai artikel: in Deutschland / nach Deutschland.",
        "speakText": "Deutschland"
      },
      {
        "symbol": "Indonesien",
        "reading": "/ɪndoˈneːziən/",
        "meaning": "Indonesia",
        "mnemonic": "'Indonesien' dibaca 'in-do-NE-zi-en'.",
        "speakText": "Indonesien"
      },
      {
        "symbol": "Österreich",
        "reading": "/ˈøːstəʁaɪ̯ç/",
        "meaning": "Austria",
        "mnemonic": "'Österreich' memakai huruf Ö dan tanpa artikel.",
        "speakText": "Österreich"
      },
      {
        "symbol": "die Schweiz",
        "reading": "/diː ʃvaɪ̯ts/",
        "meaning": "Swiss (memakai artikel 'die')",
        "mnemonic": "Karena 'die Schweiz' berartikel, 'di Swiss' menjadi 'in der Schweiz'.",
        "speakText": "die Schweiz"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-019",
      "title": "Nama Negara dengan & Tanpa Artikel (aus / in / nach)",
      "formula": "Tanpa artikel: aus/in/nach Deutschland, Indonesien  |  Dengan artikel: aus der Schweiz, in der Schweiz, in die Schweiz",
      "formulaReading": "Ich komme aus Indonesien. • Er wohnt in der Schweiz. • Wir sprechen Deutsch.",
      "explanation": "Mayoritas nama negara di Jerman (Deutschland, Indonesien, Österreich, Japan) tidak memakai artikel. Namun beberapa negara WAJIB memakai artikel, terutama 'die Schweiz' (Swiss), 'die Türkei' (Turki), dan 'die USA' (jamak).",
      "examples": [
        {
          "jp": "Ich komme aus Indonesien, aber ich lebe jetzt in Deutschland.",
          "reading": "/ɪç ˈkɔmə aʊ̯s ɪndoˈneːziən, ˈaːbɐ ɪç ˈleːbə jɛtst ɪn ˈdɔɪ̯tʃlant/",
          "id": "Saya berasal dari Indonesia, tetapi sekarang tinggal di Jerman."
        },
        {
          "jp": "In Österreich und in der Schweiz spricht man auch Deutsch.",
          "reading": "/ɪn ˈøːstəʁaɪ̯ç ʊnt ɪn deːɐ̯ ʃvaɪ̯ts ʃpʁɪçt man aʊ̯x dɔɪ̯tʃ/",
          "id": "Di Austria dan di Swiss orang juga berbicara bahasa Jerman."
        }
      ]
    },
    "contrastiveTip": "Hafalkan pasangan 'die Schweiz': berasal dari = 'aus der Schweiz', tinggal di = 'in der Schweiz', pergi ke = 'in die Schweiz'!"
  },
  "de-a1-u19-pola-kalimat": {
    "headline": "Pola Kalimat: Negara Tanpa Artikel vs die Schweiz",
    "subtitle": "Kosakata negara (Deutschland, Indonesien, Österreich, Schweiz), bahasa (Deutsch, Englisch, Indonesisch), serta aturan kata depan aus / in / nach.",
    "items": [
      {
        "symbol": "Deutsch",
        "reading": "/dɔɪ̯tʃ/",
        "meaning": "Bahasa Jerman",
        "mnemonic": "Nama bahasa di Jerman selalu diawali huruf kapital (Deutsch, Englisch).",
        "speakText": "Deutsch"
      },
      {
        "symbol": "Englisch",
        "reading": "/ˈɛŋlɪʃ/",
        "meaning": "Bahasa Inggris",
        "mnemonic": "'Englisch' = bahasa Inggris.",
        "speakText": "Englisch"
      },
      {
        "symbol": "die Muttersprache",
        "reading": "/diː ˈmʊtɐˌʃpʁaːxə/",
        "meaning": "Bahasa ibu",
        "mnemonic": "'die Muttersprache' = bahasa ibu; 'die Fremdsprache' = bahasa asing.",
        "speakText": "die Muttersprache"
      },
      {
        "symbol": "die Hauptstadt",
        "reading": "/diː ˈhaʊ̯ptʃtat/",
        "meaning": "Ibu kota",
        "mnemonic": "'die Hauptstadt' = ibu kota.",
        "speakText": "die Hauptstadt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-019",
      "title": "Nama Negara dengan & Tanpa Artikel (aus / in / nach)",
      "formula": "Tanpa artikel: aus/in/nach Deutschland, Indonesien  |  Dengan artikel: aus der Schweiz, in der Schweiz, in die Schweiz",
      "formulaReading": "Ich komme aus Indonesien. • Er wohnt in der Schweiz. • Wir sprechen Deutsch.",
      "explanation": "Mayoritas nama negara di Jerman (Deutschland, Indonesien, Österreich, Japan) tidak memakai artikel. Namun beberapa negara WAJIB memakai artikel, terutama 'die Schweiz' (Swiss), 'die Türkei' (Turki), dan 'die USA' (jamak).",
      "examples": [
        {
          "jp": "Ich komme aus Indonesien, aber ich lebe jetzt in Deutschland.",
          "reading": "/ɪç ˈkɔmə aʊ̯s ɪndoˈneːziən, ˈaːbɐ ɪç ˈleːbə jɛtst ɪn ˈdɔɪ̯tʃlant/",
          "id": "Saya berasal dari Indonesia, tetapi sekarang tinggal di Jerman."
        },
        {
          "jp": "In Österreich und in der Schweiz spricht man auch Deutsch.",
          "reading": "/ɪn ˈøːstəʁaɪ̯ç ʊnt ɪn deːɐ̯ ʃvaɪ̯ts ʃpʁɪçt man aʊ̯x dɔɪ̯tʃ/",
          "id": "Di Austria dan di Swiss orang juga berbicara bahasa Jerman."
        }
      ]
    },
    "contrastiveTip": "Hafalkan pasangan 'die Schweiz': berasal dari = 'aus der Schweiz', tinggal di = 'in der Schweiz', pergi ke = 'in die Schweiz'!"
  },
  "de-a1-u19-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Kebangsaan & Bahasa yang Dikuasai",
    "subtitle": "Kosakata negara (Deutschland, Indonesien, Österreich, Schweiz), bahasa (Deutsch, Englisch, Indonesisch), serta aturan kata depan aus / in / nach.",
    "items": [
      {
        "symbol": "Österreich",
        "reading": "/ˈøːstəʁaɪ̯ç/",
        "meaning": "Austria",
        "mnemonic": "'Österreich' memakai huruf Ö dan tanpa artikel.",
        "speakText": "Österreich"
      },
      {
        "symbol": "die Schweiz",
        "reading": "/diː ʃvaɪ̯ts/",
        "meaning": "Swiss (memakai artikel 'die')",
        "mnemonic": "Karena 'die Schweiz' berartikel, 'di Swiss' menjadi 'in der Schweiz'.",
        "speakText": "die Schweiz"
      },
      {
        "symbol": "Deutsch",
        "reading": "/dɔɪ̯tʃ/",
        "meaning": "Bahasa Jerman",
        "mnemonic": "Nama bahasa di Jerman selalu diawali huruf kapital (Deutsch, Englisch).",
        "speakText": "Deutsch"
      },
      {
        "symbol": "Englisch",
        "reading": "/ˈɛŋlɪʃ/",
        "meaning": "Bahasa Inggris",
        "mnemonic": "'Englisch' = bahasa Inggris.",
        "speakText": "Englisch"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-019",
      "title": "Nama Negara dengan & Tanpa Artikel (aus / in / nach)",
      "formula": "Tanpa artikel: aus/in/nach Deutschland, Indonesien  |  Dengan artikel: aus der Schweiz, in der Schweiz, in die Schweiz",
      "formulaReading": "Ich komme aus Indonesien. • Er wohnt in der Schweiz. • Wir sprechen Deutsch.",
      "explanation": "Mayoritas nama negara di Jerman (Deutschland, Indonesien, Österreich, Japan) tidak memakai artikel. Namun beberapa negara WAJIB memakai artikel, terutama 'die Schweiz' (Swiss), 'die Türkei' (Turki), dan 'die USA' (jamak).",
      "examples": [
        {
          "jp": "Ich komme aus Indonesien, aber ich lebe jetzt in Deutschland.",
          "reading": "/ɪç ˈkɔmə aʊ̯s ɪndoˈneːziən, ˈaːbɐ ɪç ˈleːbə jɛtst ɪn ˈdɔɪ̯tʃlant/",
          "id": "Saya berasal dari Indonesia, tetapi sekarang tinggal di Jerman."
        },
        {
          "jp": "In Österreich und in der Schweiz spricht man auch Deutsch.",
          "reading": "/ɪn ˈøːstəʁaɪ̯ç ʊnt ɪn deːɐ̯ ʃvaɪ̯ts ʃpʁɪçt man aʊ̯x dɔɪ̯tʃ/",
          "id": "Di Austria dan di Swiss orang juga berbicara bahasa Jerman."
        }
      ]
    },
    "contrastiveTip": "Hafalkan pasangan 'die Schweiz': berasal dari = 'aus der Schweiz', tinggal di = 'in der Schweiz', pergi ke = 'in die Schweiz'!"
  },
  "de-a1-u20-kosakata": {
    "headline": "Kosakata: Alat Dapur & Kunci (Kühlschrank, Herd, Schlüssel)",
    "subtitle": "Kosakata alat rumah tangga (Kühlschrank, Herd, Schlüssel, putzen, waschen, aufräumen) dan pola kata kerja terpisah (Trennbare Verben) di rumah.",
    "items": [
      {
        "symbol": "der Kühlschrank",
        "reading": "/deːɐ̯ ˈkyːlʃʁaŋk/",
        "meaning": "Kulkas / lemari es",
        "mnemonic": "'der Kühlschrank' secara harfiah = lemari pendingin (kulkas).",
        "speakText": "der Kühlschrank"
      },
      {
        "symbol": "der Herd",
        "reading": "/deːɐ̯ heːɐ̯t/",
        "meaning": "Kompor",
        "mnemonic": "'der Herd' = kompor masak.",
        "speakText": "der Herd"
      },
      {
        "symbol": "der Schlüssel",
        "reading": "/deːɐ̯ ˈʃlʏsl̩/",
        "meaning": "Kunci",
        "mnemonic": "'der Schlüssel' = kunci (sch = sy, ü = u-umlaut).",
        "speakText": "der Schlüssel"
      },
      {
        "symbol": "putzen",
        "reading": "/ˈpʊtsn̩/",
        "meaning": "Membersihkan / mengelap",
        "mnemonic": "'putzen' = membersihkan (kamar mandi, jendela, gigi).",
        "speakText": "putzen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-020",
      "title": "Kata Kerja Terpisah (aufräumen, abwaschen, zumachen)",
      "formula": "[Subjek] + [Kata Kerja Inti di Posisi 2] + ... + [Awalan di Paling Belakang]",
      "formulaReading": "Ich räume das Zimmer auf. • Mach bitte das Fenster zu!",
      "explanation": "Banyak kata kerja aktivitas rumah punya awalan yang lepas ke ujung kalimat saat dipakai di kalimat biasa: 'aufräumen' → 'Ich räume ... auf', 'abwaschen' → 'Ich wasche ... ab', 'zumachen' → 'Ich mache ... zu'.",
      "examples": [
        {
          "jp": "Am Samstag räume ich meine Wohnung auf und putze das Bad.",
          "reading": "/am ˈzamstaːk ˈʁɔɪ̯mə ɪç ˈmaɪ̯nə ˈvoːnʊŋ aʊ̯f/",
          "id": "Pada hari Sabtu saya merapikan apartemen dan membersihkan kamar mandi."
        },
        {
          "jp": "Wo ist mein Schlüssel? Ich mache die Tür zu.",
          "reading": "/voː ɪst maɪ̯n ˈʃlʏsl̩? ɪç ˈmaxə diː tyːɐ̯ tsuː/",
          "id": "Di mana kunci saya? Saya menutup pintunya."
        }
      ]
    },
    "contrastiveTip": "Jangan kaget jika awalan kecil seperti 'auf', 'ab', 'an', 'aus', atau 'zu' tiba-tiba muncul di akhir kalimat — baca sampai titik untuk tahu arti lengkap kata kerjanya!"
  },
  "de-a1-u20-pola-kalimat": {
    "headline": "Pola Kalimat: Kata Kerja Terpisah (aufräumen, zumachen)",
    "subtitle": "Kosakata alat rumah tangga (Kühlschrank, Herd, Schlüssel, putzen, waschen, aufräumen) dan pola kata kerja terpisah (Trennbare Verben) di rumah.",
    "items": [
      {
        "symbol": "waschen",
        "reading": "/ˈvaʃn̩/",
        "meaning": "Mencuci",
        "mnemonic": "'waschen' = mencuci (Wäsche waschen = mencuci baju, Hände waschen = cuci tangan).",
        "speakText": "waschen"
      },
      {
        "symbol": "aufräumen",
        "reading": "/ˈaʊ̯fˌʁɔɪ̯mən/",
        "meaning": "Merapikan",
        "mnemonic": "'aufräumen' terpisah menjadi 'räume ... auf'.",
        "speakText": "aufräumen"
      },
      {
        "symbol": "die Waschmaschine",
        "reading": "/diː ˈvaʃmaˌʃiːnə/",
        "meaning": "Mesin cuci",
        "mnemonic": "'die Waschmaschine' = mesin cuci.",
        "speakText": "die Waschmaschine"
      },
      {
        "symbol": "der Müll",
        "reading": "/deːɐ̯ mʏl/",
        "meaning": "Sampah",
        "mnemonic": "'der Müll' = sampah (Mülltrennung = pemilahan sampah di Jerman).",
        "speakText": "der Müll"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-020",
      "title": "Kata Kerja Terpisah (aufräumen, abwaschen, zumachen)",
      "formula": "[Subjek] + [Kata Kerja Inti di Posisi 2] + ... + [Awalan di Paling Belakang]",
      "formulaReading": "Ich räume das Zimmer auf. • Mach bitte das Fenster zu!",
      "explanation": "Banyak kata kerja aktivitas rumah punya awalan yang lepas ke ujung kalimat saat dipakai di kalimat biasa: 'aufräumen' → 'Ich räume ... auf', 'abwaschen' → 'Ich wasche ... ab', 'zumachen' → 'Ich mache ... zu'.",
      "examples": [
        {
          "jp": "Am Samstag räume ich meine Wohnung auf und putze das Bad.",
          "reading": "/am ˈzamstaːk ˈʁɔɪ̯mə ɪç ˈmaɪ̯nə ˈvoːnʊŋ aʊ̯f/",
          "id": "Pada hari Sabtu saya merapikan apartemen dan membersihkan kamar mandi."
        },
        {
          "jp": "Wo ist mein Schlüssel? Ich mache die Tür zu.",
          "reading": "/voː ɪst maɪ̯n ˈʃlʏsl̩? ɪç ˈmaxə diː tyːɐ̯ tsuː/",
          "id": "Di mana kunci saya? Saya menutup pintunya."
        }
      ]
    },
    "contrastiveTip": "Jangan kaget jika awalan kecil seperti 'auf', 'ab', 'an', 'aus', atau 'zu' tiba-tiba muncul di akhir kalimat — baca sampai titik untuk tahu arti lengkap kata kerjanya!"
  },
  "de-a1-u20-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Membersihkan & Merapikan Rumah",
    "subtitle": "Kosakata alat rumah tangga (Kühlschrank, Herd, Schlüssel, putzen, waschen, aufräumen) dan pola kata kerja terpisah (Trennbare Verben) di rumah.",
    "items": [
      {
        "symbol": "der Schlüssel",
        "reading": "/deːɐ̯ ˈʃlʏsl̩/",
        "meaning": "Kunci",
        "mnemonic": "'der Schlüssel' = kunci (sch = sy, ü = u-umlaut).",
        "speakText": "der Schlüssel"
      },
      {
        "symbol": "putzen",
        "reading": "/ˈpʊtsn̩/",
        "meaning": "Membersihkan / mengelap",
        "mnemonic": "'putzen' = membersihkan (kamar mandi, jendela, gigi).",
        "speakText": "putzen"
      },
      {
        "symbol": "waschen",
        "reading": "/ˈvaʃn̩/",
        "meaning": "Mencuci",
        "mnemonic": "'waschen' = mencuci (Wäsche waschen = mencuci baju, Hände waschen = cuci tangan).",
        "speakText": "waschen"
      },
      {
        "symbol": "aufräumen",
        "reading": "/ˈaʊ̯fˌʁɔɪ̯mən/",
        "meaning": "Merapikan",
        "mnemonic": "'aufräumen' terpisah menjadi 'räume ... auf'.",
        "speakText": "aufräumen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-020",
      "title": "Kata Kerja Terpisah (aufräumen, abwaschen, zumachen)",
      "formula": "[Subjek] + [Kata Kerja Inti di Posisi 2] + ... + [Awalan di Paling Belakang]",
      "formulaReading": "Ich räume das Zimmer auf. • Mach bitte das Fenster zu!",
      "explanation": "Banyak kata kerja aktivitas rumah punya awalan yang lepas ke ujung kalimat saat dipakai di kalimat biasa: 'aufräumen' → 'Ich räume ... auf', 'abwaschen' → 'Ich wasche ... ab', 'zumachen' → 'Ich mache ... zu'.",
      "examples": [
        {
          "jp": "Am Samstag räume ich meine Wohnung auf und putze das Bad.",
          "reading": "/am ˈzamstaːk ˈʁɔɪ̯mə ɪç ˈmaɪ̯nə ˈvoːnʊŋ aʊ̯f/",
          "id": "Pada hari Sabtu saya merapikan apartemen dan membersihkan kamar mandi."
        },
        {
          "jp": "Wo ist mein Schlüssel? Ich mache die Tür zu.",
          "reading": "/voː ɪst maɪ̯n ˈʃlʏsl̩? ɪç ˈmaxə diː tyːɐ̯ tsuː/",
          "id": "Di mana kunci saya? Saya menutup pintunya."
        }
      ]
    },
    "contrastiveTip": "Jangan kaget jika awalan kecil seperti 'auf', 'ab', 'an', 'aus', atau 'zu' tiba-tiba muncul di akhir kalimat — baca sampai titik untuk tahu arti lengkap kata kerjanya!"
  },
  "de-a1-u21-kosakata": {
    "headline": "Kosakata: Undangan, Hadiah & Ucapan (Einladung, Geschenk)",
    "subtitle": "Format menulis pesan, undangan pesta, dan email singkat standar Goethe-Zertifikat A1 Schreiben Teil 1 & 2 (Einladung, Geschenk, gratulieren, Betreff, Liebe Grüße).",
    "items": [
      {
        "symbol": "die Einladung",
        "reading": "/diː ˈaɪ̯nˌlaːdʊŋ/",
        "meaning": "Undangan",
        "mnemonic": "'die Einladung' = undangan (dari kata kerja 'einladen').",
        "speakText": "die Einladung"
      },
      {
        "symbol": "das Geschenk",
        "reading": "/das ɡəˈʃɛŋk/",
        "meaning": "Hadiah / kado",
        "mnemonic": "'das Geschenk' = hadiah / kado.",
        "speakText": "das Geschenk"
      },
      {
        "symbol": "gratulieren",
        "reading": "/ɡʁatuˈliːʁən/",
        "meaning": "Mengucapkan selamat",
        "mnemonic": "'gratulieren' = mengucapkan selamat.",
        "speakText": "gratulieren"
      },
      {
        "symbol": "der Betreff",
        "reading": "/deːɐ̯ bəˈtʁɛf/",
        "meaning": "Subjek / perihal email",
        "mnemonic": "'der Betreff' = subjek/judul email atau surat.",
        "speakText": "der Betreff"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-021",
      "title": "Format Email & Pesan Singkat A1 (Salam Pembuka & Penutup)",
      "formula": "Santai: Liebe Anna / Lieber Tom ... Liebe Grüße  |  Resmi: Sehr geehrte Damen und Herren ... Mit freundlichen Grüßen",
      "formulaReading": "Liebe Anna, ich lade dich ein! • Mit freundlichen Grüßen, Budi",
      "explanation": "Di ujian Goethe A1 Schreiben Teil 2, kamu wajib memakai salam pembuka dan penutup yang cocok: 'Lieber' untuk teman laki-laki, 'Liebe' untuk teman perempuan, dan 'Sehr geehrte Damen und Herren' + 'Mit freundlichen Grüßen' untuk kantor/hotel/guru.",
      "examples": [
        {
          "jp": "Liebe Mia, ich lade dich herzlich zu meiner Geburtstagsparty ein!",
          "reading": "/ˈliːbə ˈmiːa, ɪç ˈlaːdə dɪç ˈhɛʁtslɪç aɪ̯n/",
          "id": "Mia tersayang, saya mengundangmu dengan hangat ke pesta ulang tahunku!"
        },
        {
          "jp": "Sehr geehrte Damen und Herren, ich habe eine Frage zum Kurs.",
          "reading": "/zeːɐ̯ ɡəˈeːɐ̯tə ˈdaːmən ʊnt ˈhɛʁən/",
          "id": "Bapak/Ibu yang terhormat, saya punya pertanyaan mengenai kursus."
        }
      ]
    },
    "contrastiveTip": "Perhatikan huruf kapital setelah koma di email Jerman: setelah 'Liebe Anna,' baris berikutnya dimulai huruf KECIL (kecuali 'Ich' tetap kecil 'ich', dan kata benda tetap kapital)!"
  },
  "de-a1-u21-pola-kalimat": {
    "headline": "Pola Kalimat: Salam Pembuka & Penutup Santai vs Resmi",
    "subtitle": "Format menulis pesan, undangan pesta, dan email singkat standar Goethe-Zertifikat A1 Schreiben Teil 1 & 2 (Einladung, Geschenk, gratulieren, Betreff, Liebe Grüße).",
    "items": [
      {
        "symbol": "Liebe Grüße",
        "reading": "/ˈliːbə ˈɡʁyːsə/",
        "meaning": "Salam hangat (untuk teman)",
        "mnemonic": "'Liebe Grüße' (disingkat LG) dipakai untuk teman atau keluarga.",
        "speakText": "Liebe Grüße"
      },
      {
        "symbol": "Mit freundlichen Grüßen",
        "reading": "/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩/",
        "meaning": "Hormat saya (resmi)",
        "mnemonic": "Wajib hafal untuk ujian Goethe A1 Schreiben surat resmi!",
        "speakText": "Mit freundlichen Grüßen"
      },
      {
        "symbol": "Herzlichen Glückwunsch",
        "reading": "/ˈhɛʁtslɪçn̩ ˈɡlʏkvʊnʃ/",
        "meaning": "Selamat! (ulang tahun/kelulusan)",
        "mnemonic": "'Herzlichen Glückwunsch zum Geburtstag!' = Selamat ulang tahun!",
        "speakText": "Herzlichen Glückwunsch"
      },
      {
        "symbol": "einladen",
        "reading": "/ˈaɪ̯nˌlaːdn̩/",
        "meaning": "Mengundang",
        "mnemonic": "'einladen' terpisah menjadi 'lade ... ein'.",
        "speakText": "einladen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-021",
      "title": "Format Email & Pesan Singkat A1 (Salam Pembuka & Penutup)",
      "formula": "Santai: Liebe Anna / Lieber Tom ... Liebe Grüße  |  Resmi: Sehr geehrte Damen und Herren ... Mit freundlichen Grüßen",
      "formulaReading": "Liebe Anna, ich lade dich ein! • Mit freundlichen Grüßen, Budi",
      "explanation": "Di ujian Goethe A1 Schreiben Teil 2, kamu wajib memakai salam pembuka dan penutup yang cocok: 'Lieber' untuk teman laki-laki, 'Liebe' untuk teman perempuan, dan 'Sehr geehrte Damen und Herren' + 'Mit freundlichen Grüßen' untuk kantor/hotel/guru.",
      "examples": [
        {
          "jp": "Liebe Mia, ich lade dich herzlich zu meiner Geburtstagsparty ein!",
          "reading": "/ˈliːbə ˈmiːa, ɪç ˈlaːdə dɪç ˈhɛʁtslɪç aɪ̯n/",
          "id": "Mia tersayang, saya mengundangmu dengan hangat ke pesta ulang tahunku!"
        },
        {
          "jp": "Sehr geehrte Damen und Herren, ich habe eine Frage zum Kurs.",
          "reading": "/zeːɐ̯ ɡəˈeːɐ̯tə ˈdaːmən ʊnt ˈhɛʁən/",
          "id": "Bapak/Ibu yang terhormat, saya punya pertanyaan mengenai kursus."
        }
      ]
    },
    "contrastiveTip": "Perhatikan huruf kapital setelah koma di email Jerman: setelah 'Liebe Anna,' baris berikutnya dimulai huruf KECIL (kecuali 'Ich' tetap kecil 'ich', dan kata benda tetap kapital)!"
  },
  "de-a1-u21-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Membalas Undangan & Ucapan Selamat",
    "subtitle": "Format menulis pesan, undangan pesta, dan email singkat standar Goethe-Zertifikat A1 Schreiben Teil 1 & 2 (Einladung, Geschenk, gratulieren, Betreff, Liebe Grüße).",
    "items": [
      {
        "symbol": "gratulieren",
        "reading": "/ɡʁatuˈliːʁən/",
        "meaning": "Mengucapkan selamat",
        "mnemonic": "'gratulieren' = mengucapkan selamat.",
        "speakText": "gratulieren"
      },
      {
        "symbol": "der Betreff",
        "reading": "/deːɐ̯ bəˈtʁɛf/",
        "meaning": "Subjek / perihal email",
        "mnemonic": "'der Betreff' = subjek/judul email atau surat.",
        "speakText": "der Betreff"
      },
      {
        "symbol": "Liebe Grüße",
        "reading": "/ˈliːbə ˈɡʁyːsə/",
        "meaning": "Salam hangat (untuk teman)",
        "mnemonic": "'Liebe Grüße' (disingkat LG) dipakai untuk teman atau keluarga.",
        "speakText": "Liebe Grüße"
      },
      {
        "symbol": "Mit freundlichen Grüßen",
        "reading": "/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩/",
        "meaning": "Hormat saya (resmi)",
        "mnemonic": "Wajib hafal untuk ujian Goethe A1 Schreiben surat resmi!",
        "speakText": "Mit freundlichen Grüßen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-021",
      "title": "Format Email & Pesan Singkat A1 (Salam Pembuka & Penutup)",
      "formula": "Santai: Liebe Anna / Lieber Tom ... Liebe Grüße  |  Resmi: Sehr geehrte Damen und Herren ... Mit freundlichen Grüßen",
      "formulaReading": "Liebe Anna, ich lade dich ein! • Mit freundlichen Grüßen, Budi",
      "explanation": "Di ujian Goethe A1 Schreiben Teil 2, kamu wajib memakai salam pembuka dan penutup yang cocok: 'Lieber' untuk teman laki-laki, 'Liebe' untuk teman perempuan, dan 'Sehr geehrte Damen und Herren' + 'Mit freundlichen Grüßen' untuk kantor/hotel/guru.",
      "examples": [
        {
          "jp": "Liebe Mia, ich lade dich herzlich zu meiner Geburtstagsparty ein!",
          "reading": "/ˈliːbə ˈmiːa, ɪç ˈlaːdə dɪç ˈhɛʁtslɪç aɪ̯n/",
          "id": "Mia tersayang, saya mengundangmu dengan hangat ke pesta ulang tahunku!"
        },
        {
          "jp": "Sehr geehrte Damen und Herren, ich habe eine Frage zum Kurs.",
          "reading": "/zeːɐ̯ ɡəˈeːɐ̯tə ˈdaːmən ʊnt ˈhɛʁən/",
          "id": "Bapak/Ibu yang terhormat, saya punya pertanyaan mengenai kursus."
        }
      ]
    },
    "contrastiveTip": "Perhatikan huruf kapital setelah koma di email Jerman: setelah 'Liebe Anna,' baris berikutnya dimulai huruf KECIL (kecuali 'Ich' tetap kecil 'ich', dan kata benda tetap kapital)!"
  },
  "de-a1-u22-kosakata": {
    "headline": "Kosakata: Pos, Surat, Paket & Bank",
    "subtitle": "Kosakata urusan praktis di Jerman (Post, Brief, Paket, Formular, Unterschrift, überweisen, abholen) dan cara mengisi formulir (Goethe Schreiben Teil 1).",
    "items": [
      {
        "symbol": "die Post",
        "reading": "/diː pɔst/",
        "meaning": "Kantor pos",
        "mnemonic": "'zur Post gehen' = pergi ke kantor pos.",
        "speakText": "die Post"
      },
      {
        "symbol": "der Brief",
        "reading": "/deːɐ̯ bʁiːf/",
        "meaning": "Surat",
        "mnemonic": "'der Brief' = surat; 'die Briefmarke' = prangko.",
        "speakText": "der Brief"
      },
      {
        "symbol": "das Paket",
        "reading": "/das paˈkeːt/",
        "meaning": "Paket",
        "mnemonic": "'das Paket' = paket.",
        "speakText": "das Paket"
      },
      {
        "symbol": "das Formular",
        "reading": "/das fɔʁmuˈlaːɐ̯/",
        "meaning": "Formulir",
        "mnemonic": "'ein Formular ausfüllen' = mengisi formulir.",
        "speakText": "das Formular"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-022",
      "title": "Mengisi Formulir Resmi & Permintaan Sopan di Layanan Kota",
      "formula": "Ich möchte + [ein Paket abholen / Geld überweisen]  |  Können Sie mir bitte helfen?",
      "formulaReading": "Ich möchte dieses Paket abholen. • Hier ist meine Unterschrift.",
      "explanation": "Dalam urusan pos, bank, atau kantor kota (Bürgeramt), pakai kata kerja bantu sopan 'möchte' (ingin) atau 'können' (bisa) di posisi 2, lalu taruh kata kerja utamanya di paling belakang.",
      "examples": [
        {
          "jp": "Guten Tag, ich möchte hier ein Paket abholen.",
          "reading": "/ˈɡuːtn̩ taːk, ɪç ˈmœçtə hiːɐ̯ aɪ̯n paˈkeːt ˈapˌhoːlən/",
          "id": "Selamat siang, saya ingin mengambil sebuah paket di sini."
        },
        {
          "jp": "Bitte füllen Sie das Formular aus und schreiben Sie Ihre Unterschrift.",
          "reading": "/ˈbɪtə ˈfʏlən ziː das fɔʁmuˈlaːɐ̯ aʊ̯s/",
          "id": "Silakan isi formulir ini dan bubuhkan tanda tangan Anda."
        }
      ]
    },
    "contrastiveTip": "Kenali 5 kolom wajib di formulir Jerman (Goethe A1 Schreiben Teil 1): Vorname (nama depan), Nachname/Familienname (nama keluarga), Geburtsdatum (tanggal lahir), Wohnort (kota tinggal), dan Unterschrift (tanda tangan)!"
  },
  "de-a1-u22-pola-kalimat": {
    "headline": "Pola Kalimat: Mengisi Formulir & Permintaan Sopan",
    "subtitle": "Kosakata urusan praktis di Jerman (Post, Brief, Paket, Formular, Unterschrift, überweisen, abholen) dan cara mengisi formulir (Goethe Schreiben Teil 1).",
    "items": [
      {
        "symbol": "die Unterschrift",
        "reading": "/diː ˈʊntɐʃʁɪft/",
        "meaning": "Tanda tangan",
        "mnemonic": "'die Unterschrift' = tanda tangan (dari kata kerja 'unterschreiben').",
        "speakText": "die Unterschrift"
      },
      {
        "symbol": "überweisen",
        "reading": "/yːbɐˈvaɪ̯zn̩/",
        "meaning": "Mentransfer uang",
        "mnemonic": "'Geld überweisen' = mentransfer uang lewat bank.",
        "speakText": "überweisen"
      },
      {
        "symbol": "abholen",
        "reading": "/ˈapˌhoːlən/",
        "meaning": "Mengambil / menjemput",
        "mnemonic": "'abholen' = mengambil (paket/tiket) atau menjemput (orang).",
        "speakText": "abholen"
      },
      {
        "symbol": "das Konto",
        "reading": "/das ˈkɔnto/",
        "meaning": "Rekening bank",
        "mnemonic": "'das Konto' (Bankkonto) = rekening bank.",
        "speakText": "das Konto"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-022",
      "title": "Mengisi Formulir Resmi & Permintaan Sopan di Layanan Kota",
      "formula": "Ich möchte + [ein Paket abholen / Geld überweisen]  |  Können Sie mir bitte helfen?",
      "formulaReading": "Ich möchte dieses Paket abholen. • Hier ist meine Unterschrift.",
      "explanation": "Dalam urusan pos, bank, atau kantor kota (Bürgeramt), pakai kata kerja bantu sopan 'möchte' (ingin) atau 'können' (bisa) di posisi 2, lalu taruh kata kerja utamanya di paling belakang.",
      "examples": [
        {
          "jp": "Guten Tag, ich möchte hier ein Paket abholen.",
          "reading": "/ˈɡuːtn̩ taːk, ɪç ˈmœçtə hiːɐ̯ aɪ̯n paˈkeːt ˈapˌhoːlən/",
          "id": "Selamat siang, saya ingin mengambil sebuah paket di sini."
        },
        {
          "jp": "Bitte füllen Sie das Formular aus und schreiben Sie Ihre Unterschrift.",
          "reading": "/ˈbɪtə ˈfʏlən ziː das fɔʁmuˈlaːɐ̯ aʊ̯s/",
          "id": "Silakan isi formulir ini dan bubuhkan tanda tangan Anda."
        }
      ]
    },
    "contrastiveTip": "Kenali 5 kolom wajib di formulir Jerman (Goethe A1 Schreiben Teil 1): Vorname (nama depan), Nachname/Familienname (nama keluarga), Geburtsdatum (tanggal lahir), Wohnort (kota tinggal), dan Unterschrift (tanda tangan)!"
  },
  "de-a1-u22-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Mengambil Paket & Transfer Bank",
    "subtitle": "Kosakata urusan praktis di Jerman (Post, Brief, Paket, Formular, Unterschrift, überweisen, abholen) dan cara mengisi formulir (Goethe Schreiben Teil 1).",
    "items": [
      {
        "symbol": "das Paket",
        "reading": "/das paˈkeːt/",
        "meaning": "Paket",
        "mnemonic": "'das Paket' = paket.",
        "speakText": "das Paket"
      },
      {
        "symbol": "das Formular",
        "reading": "/das fɔʁmuˈlaːɐ̯/",
        "meaning": "Formulir",
        "mnemonic": "'ein Formular ausfüllen' = mengisi formulir.",
        "speakText": "das Formular"
      },
      {
        "symbol": "die Unterschrift",
        "reading": "/diː ˈʊntɐʃʁɪft/",
        "meaning": "Tanda tangan",
        "mnemonic": "'die Unterschrift' = tanda tangan (dari kata kerja 'unterschreiben').",
        "speakText": "die Unterschrift"
      },
      {
        "symbol": "überweisen",
        "reading": "/yːbɐˈvaɪ̯zn̩/",
        "meaning": "Mentransfer uang",
        "mnemonic": "'Geld überweisen' = mentransfer uang lewat bank.",
        "speakText": "überweisen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-022",
      "title": "Mengisi Formulir Resmi & Permintaan Sopan di Layanan Kota",
      "formula": "Ich möchte + [ein Paket abholen / Geld überweisen]  |  Können Sie mir bitte helfen?",
      "formulaReading": "Ich möchte dieses Paket abholen. • Hier ist meine Unterschrift.",
      "explanation": "Dalam urusan pos, bank, atau kantor kota (Bürgeramt), pakai kata kerja bantu sopan 'möchte' (ingin) atau 'können' (bisa) di posisi 2, lalu taruh kata kerja utamanya di paling belakang.",
      "examples": [
        {
          "jp": "Guten Tag, ich möchte hier ein Paket abholen.",
          "reading": "/ˈɡuːtn̩ taːk, ɪç ˈmœçtə hiːɐ̯ aɪ̯n paˈkeːt ˈapˌhoːlən/",
          "id": "Selamat siang, saya ingin mengambil sebuah paket di sini."
        },
        {
          "jp": "Bitte füllen Sie das Formular aus und schreiben Sie Ihre Unterschrift.",
          "reading": "/ˈbɪtə ˈfʏlən ziː das fɔʁmuˈlaːɐ̯ aʊ̯s/",
          "id": "Silakan isi formulir ini dan bubuhkan tanda tangan Anda."
        }
      ]
    },
    "contrastiveTip": "Kenali 5 kolom wajib di formulir Jerman (Goethe A1 Schreiben Teil 1): Vorname (nama depan), Nachname/Familienname (nama keluarga), Geburtsdatum (tanggal lahir), Wohnort (kota tinggal), dan Unterschrift (tanda tangan)!"
  },
  "de-a1-u23-kosakata": {
    "headline": "Kosakata: Liburan, Hotel & Koper (Urlaub, Hotel, Koffer)",
    "subtitle": "Kosakata perjalanan dan liburan (Urlaub, Ferien, Hotel, buchen, übernachten, Koffer, Gepäck) serta bercerita pengalaman liburan dengan Perfekt dasar.",
    "items": [
      {
        "symbol": "der Urlaub",
        "reading": "/deːɐ̯ ˈuːɐ̯laʊ̯p/",
        "meaning": "Liburan / cuti kerja",
        "mnemonic": "'Urlaub machen' = berlibur / cuti liburan.",
        "speakText": "der Urlaub"
      },
      {
        "symbol": "die Ferien",
        "reading": "/diː ˈfeːʁiən/",
        "meaning": "Libur sekolah / semester",
        "mnemonic": "'die Ferien' (selalu jamak) dipakai untuk libur sekolah/kampus.",
        "speakText": "die Ferien"
      },
      {
        "symbol": "das Hotel",
        "reading": "/das hoˈtɛl/",
        "meaning": "Hotel",
        "mnemonic": "'das Hotel' = hotel; 'das Einzelzimmer' = kamar single, 'das Doppelzimmer' = kamar double.",
        "speakText": "das Hotel"
      },
      {
        "symbol": "buchen",
        "reading": "/ˈbuːxn̩/",
        "meaning": "Memesan (hotel/tiket)",
        "mnemonic": "'ein Hotel / einen Flug buchen' = memesan hotel / penerbangan.",
        "speakText": "buchen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-023",
      "title": "Bercerita Pengalaman Liburan (Perfekt Dasar: haben/sein + ge-...)",
      "formula": "[Subjek] + [habe/bin] + ... + [gebucht / gemacht / gefahren / geflogen]",
      "formulaReading": "Ich habe ein Hotel gebucht. • Wir sind nach München gefahren.",
      "explanation": "Untuk bercerita kegiatan yang sudah selesai (misalnya liburan kemarin), orang Jerman memakai bentuk Perfekt: 'haben' (untuk mayoritas kata kerja seperti gebucht, gemacht, gegessen) atau 'sein' (untuk perpindahan tempat seperti gefahren, geflogen).",
      "examples": [
        {
          "jp": "Im Sommer haben wir ein schönes Hotel am Meer gebucht.",
          "reading": "/ɪm ˈzɔmɐ ˈhaːbn̩ viːɐ̯ aɪ̯n ˈʃøːnəs hoˈtɛl am meːɐ̯ ɡəˈbuːxt/",
          "id": "Di musim panas kami memesan hotel bagus di tepi laut."
        },
        {
          "jp": "Letztes Jahr bin ich mit meiner Familie nach Bali geflogen.",
          "reading": "/ˈlɛtstəs jaːɐ̯ bɪn ɪç naːx ˈbaːli ɡəˈfloːɡn̩/",
          "id": "Tahun lalu saya terbang ke Bali bersama keluarga saya."
        }
      ]
    },
    "contrastiveTip": "Ingat kunci cepatnya: kalau ada perpindahan tempat (pergi, terbang, datang) → pakai 'bin/sind' ('Ich bin nach Berlin geflogen'). Selain itu mayoritas pakai 'habe/haben'!"
  },
  "de-a1-u23-pola-kalimat": {
    "headline": "Pola Kalimat: Bercerita Liburan dengan Perfekt (haben / sein)",
    "subtitle": "Kosakata perjalanan dan liburan (Urlaub, Ferien, Hotel, buchen, übernachten, Koffer, Gepäck) serta bercerita pengalaman liburan dengan Perfekt dasar.",
    "items": [
      {
        "symbol": "übernachten",
        "reading": "/yːbɐˈnaxtn̩/",
        "meaning": "Menginap",
        "mnemonic": "'übernachten' = bermalam / menginap.",
        "speakText": "übernachten"
      },
      {
        "symbol": "der Koffer",
        "reading": "/deːɐ̯ ˈkɔfɐ/",
        "meaning": "Koper",
        "mnemonic": "'den Koffer packen' = mengepak koper.",
        "speakText": "der Koffer"
      },
      {
        "symbol": "das Gepäck",
        "reading": "/das ɡəˈpɛk/",
        "meaning": "Bagasi",
        "mnemonic": "'das Gepäck' = bagasi (selalu tunggal, tanpa bentuk jamak).",
        "speakText": "das Gepäck"
      },
      {
        "symbol": "die Rezeption",
        "reading": "/diː ʁetsɛpˈtsi̯oːn/",
        "meaning": "Resepsionis hotel",
        "mnemonic": "Ingat akhiran '-tion' dibaca '-tsion': re-tsep-TSION!",
        "speakText": "die Rezeption"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-023",
      "title": "Bercerita Pengalaman Liburan (Perfekt Dasar: haben/sein + ge-...)",
      "formula": "[Subjek] + [habe/bin] + ... + [gebucht / gemacht / gefahren / geflogen]",
      "formulaReading": "Ich habe ein Hotel gebucht. • Wir sind nach München gefahren.",
      "explanation": "Untuk bercerita kegiatan yang sudah selesai (misalnya liburan kemarin), orang Jerman memakai bentuk Perfekt: 'haben' (untuk mayoritas kata kerja seperti gebucht, gemacht, gegessen) atau 'sein' (untuk perpindahan tempat seperti gefahren, geflogen).",
      "examples": [
        {
          "jp": "Im Sommer haben wir ein schönes Hotel am Meer gebucht.",
          "reading": "/ɪm ˈzɔmɐ ˈhaːbn̩ viːɐ̯ aɪ̯n ˈʃøːnəs hoˈtɛl am meːɐ̯ ɡəˈbuːxt/",
          "id": "Di musim panas kami memesan hotel bagus di tepi laut."
        },
        {
          "jp": "Letztes Jahr bin ich mit meiner Familie nach Bali geflogen.",
          "reading": "/ˈlɛtstəs jaːɐ̯ bɪn ɪç naːx ˈbaːli ɡəˈfloːɡn̩/",
          "id": "Tahun lalu saya terbang ke Bali bersama keluarga saya."
        }
      ]
    },
    "contrastiveTip": "Ingat kunci cepatnya: kalau ada perpindahan tempat (pergi, terbang, datang) → pakai 'bin/sind' ('Ich bin nach Berlin geflogen'). Selain itu mayoritas pakai 'habe/haben'!"
  },
  "de-a1-u23-menyimak-bicara": {
    "headline": "Latihan Dengar & Ucap: Memesan Kamar Hotel & Check-in",
    "subtitle": "Kosakata perjalanan dan liburan (Urlaub, Ferien, Hotel, buchen, übernachten, Koffer, Gepäck) serta bercerita pengalaman liburan dengan Perfekt dasar.",
    "items": [
      {
        "symbol": "das Hotel",
        "reading": "/das hoˈtɛl/",
        "meaning": "Hotel",
        "mnemonic": "'das Hotel' = hotel; 'das Einzelzimmer' = kamar single, 'das Doppelzimmer' = kamar double.",
        "speakText": "das Hotel"
      },
      {
        "symbol": "buchen",
        "reading": "/ˈbuːxn̩/",
        "meaning": "Memesan (hotel/tiket)",
        "mnemonic": "'ein Hotel / einen Flug buchen' = memesan hotel / penerbangan.",
        "speakText": "buchen"
      },
      {
        "symbol": "übernachten",
        "reading": "/yːbɐˈnaxtn̩/",
        "meaning": "Menginap",
        "mnemonic": "'übernachten' = bermalam / menginap.",
        "speakText": "übernachten"
      },
      {
        "symbol": "der Koffer",
        "reading": "/deːɐ̯ ˈkɔfɐ/",
        "meaning": "Koper",
        "mnemonic": "'den Koffer packen' = mengepak koper.",
        "speakText": "der Koffer"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-023",
      "title": "Bercerita Pengalaman Liburan (Perfekt Dasar: haben/sein + ge-...)",
      "formula": "[Subjek] + [habe/bin] + ... + [gebucht / gemacht / gefahren / geflogen]",
      "formulaReading": "Ich habe ein Hotel gebucht. • Wir sind nach München gefahren.",
      "explanation": "Untuk bercerita kegiatan yang sudah selesai (misalnya liburan kemarin), orang Jerman memakai bentuk Perfekt: 'haben' (untuk mayoritas kata kerja seperti gebucht, gemacht, gegessen) atau 'sein' (untuk perpindahan tempat seperti gefahren, geflogen).",
      "examples": [
        {
          "jp": "Im Sommer haben wir ein schönes Hotel am Meer gebucht.",
          "reading": "/ɪm ˈzɔmɐ ˈhaːbn̩ viːɐ̯ aɪ̯n ˈʃøːnəs hoˈtɛl am meːɐ̯ ɡəˈbuːxt/",
          "id": "Di musim panas kami memesan hotel bagus di tepi laut."
        },
        {
          "jp": "Letztes Jahr bin ich mit meiner Familie nach Bali geflogen.",
          "reading": "/ˈlɛtstəs jaːɐ̯ bɪn ɪç naːx ˈbaːli ɡəˈfloːɡn̩/",
          "id": "Tahun lalu saya terbang ke Bali bersama keluarga saya."
        }
      ]
    },
    "contrastiveTip": "Ingat kunci cepatnya: kalau ada perpindahan tempat (pergi, terbang, datang) → pakai 'bin/sind' ('Ich bin nach Berlin geflogen'). Selain itu mayoritas pakai 'habe/haben'!"
  },
  "de-a1-u24-kosakata": {
    "headline": "Membaca Papan Pengumuman: Toko, Klinik & Perpustakaan",
    "subtitle": "Latihan terpadu membaca papan pengumuman stasiun/toko, iklan apartemen/kursus, dan menyimak dialog panjang sebagai persiapan langsung sebelum Ujian Simulasi Goethe A1.",
    "items": [
      {
        "symbol": "geöffnet / geschlossen",
        "reading": "/ɡəˈœfnət / ɡəˈʃlɔsn̩/",
        "meaning": "Buka / Tutup",
        "mnemonic": "'geöffnet' = buka; 'geschlossen' = tutup.",
        "speakText": "geöffnet / geschlossen"
      },
      {
        "symbol": "das Gleis",
        "reading": "/das ɡlaɪ̯s/",
        "meaning": "Peron kereta",
        "mnemonic": "'das Gleis' = jalur/peron kereta (sangat sering keluar di Goethe A1 Hören!).",
        "speakText": "das Gleis"
      },
      {
        "symbol": "die Verspätung",
        "reading": "/diː fɛɐ̯ˈʃpɛːtʊŋ/",
        "meaning": "Keterlambatan",
        "mnemonic": "'Verspätung haben' = mengalami keterlambatan.",
        "speakText": "die Verspätung"
      },
      {
        "symbol": "kostenlos",
        "reading": "/ˈkɔstn̩loːs/",
        "meaning": "Gratis (tanpa biaya)",
        "mnemonic": "'kostenlos' = gratis (sama dengan 'gratis' / 'frei').",
        "speakText": "kostenlos"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-024",
      "title": "Strategi Membaca Pengumuman, Iklan & Dialog Goethe A1",
      "formula": "Cari 4 Kata Kunci: Wer (siapa) • Wann (kapan / Öffnungszeiten) • Wo (di mana / Gleis) • Was (syarat / biaya)",
      "formulaReading": "Achtung! Der Zug fährt heute von Gleis 4 ab. • Geöffnet: Mo–Fr 9–18 Uhr.",
      "explanation": "Pada ujian Goethe-Zertifikat A1 (Lesen & Hören), kamu tidak perlu menerjemahkan setiap kata! Fokus langsung pada kata kunci: jam buka (geöffnet / geschlossen), nomor peron (Gleis), diskon/gratis (kostenlos), dan pengecualian (außer / leider / nicht).",
      "examples": [
        {
          "jp": "Achtung! Der ICE nach Frankfurt fährt heute nicht von Gleis 3, sondern von Gleis 7.",
          "reading": "/ˈaxtʊŋ! deːɐ̯ iːtseːˈeː fɛːɐ̯t fɔn ɡlaɪ̯s ˈziːbn̩/",
          "id": "Perhatian! Kereta ICE ke Frankfurt hari ini berangkat bukan dari Peron 3, melainkan Peron 7."
        },
        {
          "jp": "Die Bibliothek ist von Montag bis Freitag von 9 bis 19 Uhr geöffnet.",
          "reading": "/diː biblioˈteːk ɪst fɔn ˈmoːntaːk bɪs ˈfʁaɪ̯taːk ɡəˈœfnət/",
          "id": "Perpustakaan buka dari hari Senin sampai Jumat pukul 9 hingga 19."
        }
      ]
    },
    "contrastiveTip": "Waspadai kata jebakan di soal Benar/Salah (Richtig/Falsch): 'geschlossen' (tutup), 'nur am Wochenende' (hanya akhir pekan), 'fällt aus' (dibatalkan), dan 'kostenlos' (gratis)!"
  },
  "de-a1-u24-pola-kalimat": {
    "headline": "Membaca Iklan Singkat: Kursus, Apartemen & Acara",
    "subtitle": "Latihan terpadu membaca papan pengumuman stasiun/toko, iklan apartemen/kursus, dan menyimak dialog panjang sebagai persiapan langsung sebelum Ujian Simulasi Goethe A1.",
    "items": [
      {
        "symbol": "die Anmeldung",
        "reading": "/diː ˈanˌmɛldʊŋ/",
        "meaning": "Pendaftaran",
        "mnemonic": "'die Anmeldung' = pendaftaran.",
        "speakText": "die Anmeldung"
      },
      {
        "symbol": "der Eingang / der Ausgang",
        "reading": "/ˈaɪ̯nɡaŋ / ˈaʊ̯sɡaŋ/",
        "meaning": "Pintu masuk / Pintu keluar",
        "mnemonic": "'Eingang' = masuk (ein), 'Ausgang' = keluar (aus).",
        "speakText": "der Eingang / der Ausgang"
      },
      {
        "symbol": "die Öffnungszeiten",
        "reading": "/diː ˈœfnʊŋsˌtsaɪ̯tn̩/",
        "meaning": "Jam buka",
        "mnemonic": "'die Öffnungszeiten' = jam buka layanan.",
        "speakText": "die Öffnungszeiten"
      },
      {
        "symbol": "Achtung",
        "reading": "/ˈaxtʊŋ/",
        "meaning": "Perhatian!",
        "mnemonic": "'Achtung!' = Perhatian!",
        "speakText": "Achtung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-024",
      "title": "Strategi Membaca Pengumuman, Iklan & Dialog Goethe A1",
      "formula": "Cari 4 Kata Kunci: Wer (siapa) • Wann (kapan / Öffnungszeiten) • Wo (di mana / Gleis) • Was (syarat / biaya)",
      "formulaReading": "Achtung! Der Zug fährt heute von Gleis 4 ab. • Geöffnet: Mo–Fr 9–18 Uhr.",
      "explanation": "Pada ujian Goethe-Zertifikat A1 (Lesen & Hören), kamu tidak perlu menerjemahkan setiap kata! Fokus langsung pada kata kunci: jam buka (geöffnet / geschlossen), nomor peron (Gleis), diskon/gratis (kostenlos), dan pengecualian (außer / leider / nicht).",
      "examples": [
        {
          "jp": "Achtung! Der ICE nach Frankfurt fährt heute nicht von Gleis 3, sondern von Gleis 7.",
          "reading": "/ˈaxtʊŋ! deːɐ̯ iːtseːˈeː fɛːɐ̯t fɔn ɡlaɪ̯s ˈziːbn̩/",
          "id": "Perhatian! Kereta ICE ke Frankfurt hari ini berangkat bukan dari Peron 3, melainkan Peron 7."
        },
        {
          "jp": "Die Bibliothek ist von Montag bis Freitag von 9 bis 19 Uhr geöffnet.",
          "reading": "/diː biblioˈteːk ɪst fɔn ˈmoːntaːk bɪs ˈfʁaɪ̯taːk ɡəˈœfnət/",
          "id": "Perpustakaan buka dari hari Senin sampai Jumat pukul 9 hingga 19."
        }
      ]
    },
    "contrastiveTip": "Waspadai kata jebakan di soal Benar/Salah (Richtig/Falsch): 'geschlossen' (tutup), 'nur am Wochenende' (hanya akhir pekan), 'fällt aus' (dibatalkan), dan 'kostenlos' (gratis)!"
  },
  "de-a1-u24-menyimak-bicara": {
    "headline": "Menyimak Pengumuman Stasiun, Bandara & Telepon",
    "subtitle": "Latihan terpadu membaca papan pengumuman stasiun/toko, iklan apartemen/kursus, dan menyimak dialog panjang sebagai persiapan langsung sebelum Ujian Simulasi Goethe A1.",
    "items": [
      {
        "symbol": "die Verspätung",
        "reading": "/diː fɛɐ̯ˈʃpɛːtʊŋ/",
        "meaning": "Keterlambatan",
        "mnemonic": "'Verspätung haben' = mengalami keterlambatan.",
        "speakText": "die Verspätung"
      },
      {
        "symbol": "kostenlos",
        "reading": "/ˈkɔstn̩loːs/",
        "meaning": "Gratis (tanpa biaya)",
        "mnemonic": "'kostenlos' = gratis (sama dengan 'gratis' / 'frei').",
        "speakText": "kostenlos"
      },
      {
        "symbol": "die Anmeldung",
        "reading": "/diː ˈanˌmɛldʊŋ/",
        "meaning": "Pendaftaran",
        "mnemonic": "'die Anmeldung' = pendaftaran.",
        "speakText": "die Anmeldung"
      },
      {
        "symbol": "der Eingang / der Ausgang",
        "reading": "/ˈaɪ̯nɡaŋ / ˈaʊ̯sɡaŋ/",
        "meaning": "Pintu masuk / Pintu keluar",
        "mnemonic": "'Eingang' = masuk (ein), 'Ausgang' = keluar (aus).",
        "speakText": "der Eingang / der Ausgang"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A1-024",
      "title": "Strategi Membaca Pengumuman, Iklan & Dialog Goethe A1",
      "formula": "Cari 4 Kata Kunci: Wer (siapa) • Wann (kapan / Öffnungszeiten) • Wo (di mana / Gleis) • Was (syarat / biaya)",
      "formulaReading": "Achtung! Der Zug fährt heute von Gleis 4 ab. • Geöffnet: Mo–Fr 9–18 Uhr.",
      "explanation": "Pada ujian Goethe-Zertifikat A1 (Lesen & Hören), kamu tidak perlu menerjemahkan setiap kata! Fokus langsung pada kata kunci: jam buka (geöffnet / geschlossen), nomor peron (Gleis), diskon/gratis (kostenlos), dan pengecualian (außer / leider / nicht).",
      "examples": [
        {
          "jp": "Achtung! Der ICE nach Frankfurt fährt heute nicht von Gleis 3, sondern von Gleis 7.",
          "reading": "/ˈaxtʊŋ! deːɐ̯ iːtseːˈeː fɛːɐ̯t fɔn ɡlaɪ̯s ˈziːbn̩/",
          "id": "Perhatian! Kereta ICE ke Frankfurt hari ini berangkat bukan dari Peron 3, melainkan Peron 7."
        },
        {
          "jp": "Die Bibliothek ist von Montag bis Freitag von 9 bis 19 Uhr geöffnet.",
          "reading": "/diː biblioˈteːk ɪst fɔn ˈmoːntaːk bɪs ˈfʁaɪ̯taːk ɡəˈœfnət/",
          "id": "Perpustakaan buka dari hari Senin sampai Jumat pukul 9 hingga 19."
        }
      ]
    },
    "contrastiveTip": "Waspadai kata jebakan di soal Benar/Salah (Richtig/Falsch): 'geschlossen' (tutup), 'nur am Wochenende' (hanya akhir pekan), 'fällt aus' (dibatalkan), dan 'kostenlos' (gratis)!"
  }
}
