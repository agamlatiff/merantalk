import type { LessonIntroDeck } from './lessonIntroCards'

export const LESSON_INTRO_DECKS_DE_A1_B1: Record<string, LessonIntroDeck> = {
  "de-a1-u0-huruf-bunyi": {
    "headline": "Kenali Huruf Khusus Ä, Ö, Ü, ß",
    "subtitle": "Sebelum mulai menyapa dalam bahasa Jerman, kenali dulu 4 huruf khusus (Ä, Ö, Ü, ß) dan kombinasi bunyi (ei, ie, sch, ch) agar kamu tidak salah baca.",
    "items": [
      {
        "symbol": "Ä ä (Mädchen)",
        "reading": "/ɛː/ • MET-khen",
        "meaning": "A-Umlaut — dibaca 'e' terbuka",
        "mnemonic": "Buka mulut sedikit lebih lebar dari 'e' biasa. Jika keyboard tidak punya ä, ketik 'ae'.",
        "speakText": "Mädchen",
        "speakMode": "example"
      },
      {
        "symbol": "Ö ö (schön)",
        "reading": "/øː/ • syoen",
        "meaning": "O-Umlaut — bibir 'o', lidah 'e'",
        "mnemonic": "Bentuk bibir bulat seperti mau bilang 'o', lalu tahan bibirnya sambil ucapkan 'e'.",
        "speakText": "schön",
        "speakMode": "example"
      },
      {
        "symbol": "Ü ü (Tschüss)",
        "reading": "/ʏ/ • cyues",
        "meaning": "U-Umlaut — bibir 'u', lidah 'i'",
        "mnemonic": "Bentuk bibir maju seperti bersiul ('u'), lalu ucapkan 'i'. Kunci untuk bilang 'Tschüss!'",
        "speakText": "Tschüss",
        "speakMode": "example"
      },
      {
        "symbol": "ß (Straße)",
        "reading": "/s/ • SYTRA-se",
        "meaning": "Huruf ß — selalu dibaca 's' tajam",
        "mnemonic": "Walau bentuknya mirip huruf B, bunyinya selalu 's' tajam setelah vokal panjang atau gabungan vokal.",
        "speakText": "Straße",
        "speakMode": "example"
      },
      {
        "symbol": "ei / ie (eins, wie)",
        "reading": "/aɪ̯/ • /iː/",
        "meaning": "ei = 'ai' • ie = 'i' panjang",
        "mnemonic": "Trik mudah: ikut huruf keduanya! 'ei' berbunyi 'ai' (eins), sedangkan 'ie' berbunyi 'i' panjang (wie).",
        "speakText": "eins, wie",
        "speakMode": "example"
      },
      {
        "symbol": "sch / ch (Schule, ich)",
        "reading": "/ʃ/ • /ç/",
        "meaning": "sch = 'sy' • ch = desis halus / 'kh'",
        "mnemonic": "Tiga huruf 'sch' selalu menyatu jadi bunyi 'sy' lembut ('Schule' = SYU-le).",
        "speakText": "Schule, ich",
        "speakMode": "example"
      }
    ],
    "contrastiveTip": "Jangan tertukar: 'ß' bukan huruf B melainkan 's' tajam ('Straße' = SYTRA-se), dan 'W' dibaca 'v' sedangkan 'V' umumnya dibaca 'f' ('Wasser' vs 'Vater')."
  },
  "de-a1-u1-kosakata": {
    "headline": "Menyapa & Kenalan Pertama Kali",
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
    "contrastiveTip": "Hindari 'Ich Student aus Indonesien.'; bentuk baku Jerman adalah 'Ich bin Student aus Indonesien.' — Kalimat Jerman wajib punya kata kerja ('ich' selalu berpasangan dengan 'bin')."
  },
  "de-a1-u1-pola-kalimat": {
    "headline": "Memperkenalkan Diri, Asal & Barangmu",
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
    "headline": "Ngobrol Santai Saat Baru Ketemu",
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
    "headline": "Menyebut Jam & Hari dalam Seminggu",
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
    "headline": "Menceritakan Jadwal Aktivitas Harianmu",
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
    "headline": "Membuat Janji Temu Tepat Waktu",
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
    "headline": "Memesan Kopi & Makanan di Kafe",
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
    "headline": "Menyebut Benda & Menu dengan Tepat",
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
    "headline": "Menanyakan Harga & Membayar di Kasir",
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
    "headline": "Mengenal Benda & Suasana di Kantor",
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
    "headline": "Menjelaskan Kegiatanmu di Kantor",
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
    "headline": "Menelepon & Bertanya ke Rekan Kerja",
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
    "headline": "Menyebut Pekerjaan & Bidangmu",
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
    "headline": "Meminta atau Membeli Barang yang Kamu Mau",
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
    "headline": "Menanyakan Profesi & Kesibukan Orang",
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
    "headline": "Mengenal Perlengkapan Kelas & Kampus",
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
    "headline": "Menolak Tawaran & Bilang \"Tidak Ada\"",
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
    "headline": "Memahami Instruksi Pengajar di Kelas",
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
    "headline": "Menceritakan Rutinitas Pagi ke Malam",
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
    "headline": "Menyatakan Kemampuan, Keharusan & Izin",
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
    "headline": "Meminta Izin & Menyampaikan Keinginan",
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
    "headline": "Merespons Obrolan Secara Alami",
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
    "headline": "Menceritakan Waktu Mulai & Selesai Kegiatan",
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
    "headline": "Mengajak Teman Berangkat & Belanja Bareng",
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
    "headline": "Memahami Petunjuk & Instruksi Harian",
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
    "headline": "Membedakan Sapaan Sopan & Akrab",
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
    "headline": "Memberi Arahan & Minta Tolong Sopan",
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
    "headline": "Naik Kereta & Menemukan Arah di Kota",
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
    "headline": "Menceritakan Hal yang Sudah Kamu Lakukan",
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
    "headline": "Menanyakan Peron & Rute Perjalanan",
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
    "headline": "Menyebut Angka, Usia & Nomor Telepon",
    "subtitle": "Kuasai angka 0–1.000, cara membaca nomor telepon, kode pos, dan menyebutkan umur dalam bahasa Jerman.",
    "items": [
      {
        "symbol": "eins / zwei / drei",
        "reading": "/aɪ̯ns / tsvaɪ̯ / dʁaɪ̯/",
        "meaning": "Satu / dua / tiga",
        "mnemonic": "Ingat: 'ei' dibaca 'ai' (ains, tsvai, drai). 'eins' dipakai saat berhitung sendirian.",
        "speakText": "eins, zwei, drei"
      },
      {
        "symbol": "einundzwanzig (21)",
        "reading": "/ˈaɪ̯nʊntˌtsvantsɪç/",
        "meaning": "Dua puluh satu",
        "mnemonic": "Di Jerman angka 21–99 dibalik dari belakang: sebut satuannya dulu ('ein') + 'und' + puluhannya ('zwanzig').",
        "speakText": "einundzwanzig",
        "speakMode": "example"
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
    "headline": "Menanyakan Siapa, Kapan & Berapa Harganya",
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
        "speakText": "Wer, Was?"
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
    "headline": "Menyebut Tanggal Lahir & Bulan Jerman",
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
        "speakText": "einhundert",
        "speakMode": "example"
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
    "headline": "Mengenalkan Anggota Keluargamu",
    "subtitle": "Kenali sebutan ayah, ibu, orang tua, saudara, dan anak dalam bahasa Jerman.",
    "items": [
      {
        "symbol": "die Mutter / der Vater",
        "reading": "/diː ˈmʊtɐ / deːɐ̯ ˈfaːtɐ/",
        "meaning": "Ibu / Ayah",
        "mnemonic": "Di rumah sering dipanggil akrab 'Mama' dan 'Papa'. Huruf 'V' di 'Vater' dibaca 'f'.",
        "speakText": "die Mutter, der Vater"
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
        "speakText": "der Bruder, die Schwester"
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
        "speakText": "das Kind, die Kinder"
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
    "headline": "Menceritakan Kepemilikan & Keluargamu",
    "subtitle": "Pelajari cara bilang 'milik saya, milikmu, miliknya' menyesuaikan kata sandang benda.",
    "items": [
      {
        "symbol": "mein / meine",
        "reading": "/maɪ̯n / ˈmaɪ̯nə/",
        "meaning": "Milik saya",
        "mnemonic": "Pakai 'mein' untuk benda 'der/das' ('mein Vater'), dan 'meine' untuk benda 'die' atau jamak ('meine Mutter').",
        "speakText": "mein, meine"
      },
      {
        "symbol": "dein / deine",
        "reading": "/daɪ̯n / ˈdaɪ̯nə/",
        "meaning": "Milikmu (akrab)",
        "mnemonic": "Sama seperti 'mein': tambahkan '-e' khusus untuk benda 'die' atau jamak.",
        "speakText": "dein, deine"
      },
      {
        "symbol": "sein / ihr",
        "reading": "/zaɪ̯n / iːɐ̯/",
        "meaning": "Miliknya (lk / pr)",
        "mnemonic": "'sein' = milik dia laki-laki; 'ihr' = milik dia perempuan (atau 'mereka').",
        "speakText": "sein, ihr"
      },
      {
        "symbol": "unser / unsere",
        "reading": "/ˈʊnzɐ / ˈʊnzəʁə/",
        "meaning": "Milik kami / kita",
        "mnemonic": "'unser Haus' (das), 'unsere Familie' (die).",
        "speakText": "unser, unsere"
      },
      {
        "symbol": "Ihr / Ihre",
        "reading": "/iːɐ̯ / ˈiːʁə/",
        "meaning": "Milik Anda (sopan)",
        "mnemonic": "Selalu diawali huruf kapital 'I' saat menyapa orang secara sopan.",
        "speakText": "Ihr, Ihre"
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
    "headline": "Ngobrol Soal Saudara, Status & Teman",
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
        "speakText": "der Sohn, die Tochter"
      },
      {
        "symbol": "der Onkel / die Tante",
        "reading": "/deːɐ̯ ˈɔŋkl̩ / diː ˈtantə/",
        "meaning": "Paman / Bibi",
        "mnemonic": "Dipakai untuk saudara laki-laki dan perempuan dari orang tua.",
        "speakText": "der Onkel, die Tante"
      },
      {
        "symbol": "verheiratet / ledig",
        "reading": "/fɛɐ̯ˈhaɪ̯ʁaːtət / ˈleːdɪç/",
        "meaning": "Menikah / Lajang",
        "mnemonic": "'verheiratet' = sudah menikah; 'ledig' = belum menikah / lajang.",
        "speakText": "verheiratet, ledig"
      },
      {
        "symbol": "der Freund / die Freundin",
        "reading": "/deːɐ̯ fʁɔɪ̯nt / diː ˈfʁɔɪ̯ndɪn/",
        "meaning": "Teman / Pacar",
        "mnemonic": "Dengan 'mein Freund / meine Freundin' sering berarti pacar; 'ein Freund von mir' berarti seorang teman.",
        "speakText": "der Freund, die Freundin"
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
    "headline": "Mengenal Ruangan & Tipe Tempat Tinggal",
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
        "speakText": "das Bad, die Dusche"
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
    "headline": "Menyebut Benda yang Tersedia di Rumah",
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
        "symbol": "die Stühle",
        "reading": "/diː ˈʃtyːlə/",
        "meaning": "Kursi-kursi",
        "mnemonic": "Tunggalnya 'der Stuhl'; semua kata benda jamak memakai kata sandang 'die'.",
        "speakText": "die Stühle"
      },
      {
        "symbol": "die Bücher",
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
    "headline": "Mencari Apartemen & Tanya Biaya Sewa",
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
    "headline": "Menceritakan Hobi & Waktu Luangmu",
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
    "headline": "Mengungkapkan Aktivitas yang Kamu Sukai",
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
        "speakText": "mögen",
        "speakMode": "example"
      },
      {
        "symbol": "reisen / schwimmen",
        "reading": "/ˈʁaɪ̯zn̩ / ˈʃvɪmən/",
        "meaning": "Bepergian / berenang",
        "mnemonic": "Dua hobi liburan paling populer saat musim panas di Eropa.",
        "speakText": "reisen, schwimmen"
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
    "headline": "Mengajak Teman Jalan di Akhir Pekan",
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
    "headline": "Membahas Cuaca & 4 Musim di Jerman",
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
        "speakText": "die Sonne, der Regen"
      },
      {
        "symbol": "der Frühling / der Sommer",
        "reading": "/deːɐ̯ ˈfʁyːlɪŋ / deːɐ̯ ˈzɔmɐ/",
        "meaning": "Musim semi / Musim panas",
        "mnemonic": "Musim semi mulai Maret (bunga mekar); musim panas Juni–Agustus.",
        "speakText": "der Frühling, der Sommer"
      },
      {
        "symbol": "der Herbst / der Winter",
        "reading": "/deːɐ̯ hɛʁpst / deːɐ̯ ˈvɪntɐ/",
        "meaning": "Musim gugur / Musim dingin",
        "mnemonic": "Musim gugur sering berangin dan hujan; musim dingin bisa turun salju.",
        "speakText": "der Herbst, der Winter"
      },
      {
        "symbol": "kalt / warm",
        "reading": "/kalt / vaʁm/",
        "meaning": "Dingin / Hangat",
        "mnemonic": "'Es ist kalt' = cuacanya dingin; 'Es ist warm' = hangat.",
        "speakText": "kalt, warm"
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
    "headline": "Menyebut Hari, Jam & Musim dengan Tepat",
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
        "speakText": "am + hari",
        "speakMode": "example"
      },
      {
        "symbol": "im + bulan / musim",
        "reading": "/ɪm/",
        "meaning": "Pada bulan / musim...",
        "mnemonic": "Contoh: 'im Januar', 'im Winter'.",
        "speakText": "im + bulan",
        "speakMode": "example"
      },
      {
        "symbol": "nach + kota / negara",
        "reading": "/naːx/",
        "meaning": "Menuju ke...",
        "mnemonic": "Contoh: 'Ich fahre nach Berlin' (pergi ke Berlin).",
        "speakText": "nach + kota",
        "speakMode": "example"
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
    "headline": "Memilih Warna & Ukuran Baju Saat Belanja",
    "subtitle": "Kenali warna dasar dan jenis pakaian sehari-hari saat berbelanja.",
    "items": [
      {
        "symbol": "die Jacke / der Mantel",
        "reading": "/diː ˈjakə / deːɐ̯ ˈmantl̩/",
        "meaning": "Jaket / Mantel",
        "mnemonic": "Wajib punya saat musim gugur dan dingin di Jerman ('J' dibaca 'y').",
        "speakText": "die Jacke, der Mantel"
      },
      {
        "symbol": "die Hose / das Hemd",
        "reading": "/diː ˈhoːzə / das hɛmt/",
        "meaning": "Celana / Kemeja",
        "mnemonic": "Pakai kata kerja 'tragen' untuk menyebut pakaian yang sedang dikenakan.",
        "speakText": "die Hose, das Hemd"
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
        "speakText": "schwarz, weiß, rot, blau"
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
    "headline": "Menunjuk Bagian Tubuh & Keluhan Sakit",
    "subtitle": "Kenali nama bagian tubuh dasar dan cara menyebut rasa sakit saat perlu ke dokter atau apotek.",
    "items": [
      {
        "symbol": "der Kopf / der Bauch",
        "reading": "/deːɐ̯ kɔpf / deːɐ̯ baʊ̯x/",
        "meaning": "Kepala / Perut",
        "mnemonic": "Tambahkan '-schmerzen' di belakangnya untuk bilang sakit: 'Kopfschmerzen', 'Bauchschmerzen'.",
        "speakText": "der Kopf, der Bauch"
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
        "speakText": "krank, gesund"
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
    "headline": "Menjelaskan Kondisi Sakit & Keluhan Kemarin",
    "subtitle": "Pelajari cara singkat bercerita masa lalu dengan 'war/hatte' dan menyebut bagian tubuh yang sakit.",
    "items": [
      {
        "symbol": "ich war / wir waren",
        "reading": "/ɪç vaːɐ̯ / viːɐ̯ ˈvaːʁən/",
        "meaning": "Saya dulu / kami dulu",
        "mnemonic": "Bentuk lampau paling praktis untuk 'sein': 'Gestern war ich zu Hause.'",
        "speakText": "ich war, wir waren"
      },
      {
        "symbol": "ich hatte / wir hatten",
        "reading": "/ɪç ˈhatə / viːɐ̯ ˈhatn̩/",
        "meaning": "Saya dulu punya",
        "mnemonic": "Bentuk lampau untuk 'haben': 'Ich hatte keine Zeit.'",
        "speakText": "ich hatte, wir hatten"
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
        "speakText": "der Zahn, die Zähne"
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
    "headline": "Membuat Janji Dokter & Menjenguk Teman",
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
        "speakText": "der Husten, der Schnupfen"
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
    "headline": "Cari Kamar WG & Pahami Biaya Sewa",
    "subtitle": "Kenali istilah sewa pokok, deposit, kontrak, dan lapor domisili sebelum mulai mencari kamar di Jerman.",
    "items": [
      {
        "symbol": "die Wohnung",
        "reading": "/diː ˈvoːnʊŋ/",
        "meaning": "Apartemen / hunian",
        "mnemonic": "Artikel feminin 'die' — tetap 'die' saat jadi subjek maupun objek langsung; setelah 'in' lokasi diam berubah jadi 'in der Wohnung'.",
        "speakText": "die Wohnung"
      },
      {
        "symbol": "die WG",
        "reading": "/diː veːˈɡeː/",
        "meaning": "Apartemen berbagi (kos bersama)",
        "mnemonic": "Singkatan dari Wohngemeinschaft; berartikel 'die', sehingga 'di sebuah WG' menjadi 'in einer WG'.",
        "speakText": "die WG"
      },
      {
        "symbol": "die Kaltmiete",
        "reading": "/diː ˈkaltmiːtə/",
        "meaning": "Sewa pokok (tanpa listrik/pemanas)",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Biaya sewa murni kamar/apartemen sebelum ditambah utilitas.",
        "speakText": "die Kaltmiete"
      },
      {
        "symbol": "die Warmmiete",
        "reading": "/diː ˈvaʁmmiːtə/",
        "meaning": "Sewa termasuk pemanas & utilitas",
        "mnemonic": "Sudah mencakup biaya pemanas dan utilitas; bandingkan nilainya saat memilih iklan kamar WG.",
        "speakText": "die Warmmiete"
      },
      {
        "symbol": "die Nebenkosten",
        "reading": "/diː ˈneːbn̩kɔstn̩/",
        "meaning": "Biaya utilitas bulanan",
        "mnemonic": "Selalu berbentuk jamak ('die Nebenkosten sind...'), meliputi air, pemanas, sampah, dan kebersihan gedung.",
        "speakText": "die Nebenkosten"
      },
      {
        "symbol": "die Kaution",
        "reading": "/diː kaʊ̯ˈtsi̯oːn/",
        "meaning": "Uang deposit jaminan",
        "mnemonic": "Umumnya 2–3 bulan sewa pokok yang ditransfer sebelum pindah masuk dan dikembalikan saat keluar.",
        "speakText": "die Kaution"
      },
      {
        "symbol": "der Mietvertrag",
        "reading": "/deːɐ̯ ˈmiːtfɛɐ̯tʁaːk/",
        "meaning": "Kontrak sewa hunian",
        "mnemonic": "Berartikel 'der', sehingga setelah kata kerja membaca/menandatangani menjadi 'den Mietvertrag'.",
        "speakText": "der Mietvertrag"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-001",
      "title": "Menandai Penerima Bantuan & Pemilik",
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
    "contrastiveTip": "Hindari 'Kannst du mich bitte helfen?'; bentuk baku Jerman adalah 'Kannst du mir bitte helfen?' — 'helfen' selalu meminta penerima bentuk 'mir', bukan 'mich'."
  },
  "de-a2-u1-pola-kalimat": {
    "headline": "Menandai Penerima Bantuan & Pemilik",
    "subtitle": "Pelajari kapan artikel der/das berubah menjadi dem, die menjadi der, dan bentuk jamak mendapat -n.",
    "items": [
      {
        "symbol": "mit dem Vermieter",
        "reading": "/mɪt deːm fɛɐ̯ˈmiːtɐ/",
        "meaning": "dengan pemilik rumah / properti",
        "mnemonic": "'der Vermieter' = pemilik properti (bukan penyewa!). Setelah preposisi 'mit', 'der/das' selalu berubah jadi 'dem'.",
        "speakText": "mit dem Vermieter"
      },
      {
        "symbol": "Kannst du mir helfen?",
        "reading": "/kanst duː miːɐ̯ ˈhɛlfn̩/",
        "meaning": "Bisakah kamu membantuku?",
        "mnemonic": "Kata kerja 'helfen' (membantu) selalu menuntut penerima 'mir' / 'dir' / 'Ihnen', jangan pernah memakai 'mich'.",
        "speakText": "Kannst du mir helfen?"
      },
      {
        "symbol": "mit meinen Mitbewohnern",
        "reading": "/mɪt ˈmaɪ̯nən ˈmɪtbəˌvoːnɐn/",
        "meaning": "bersama teman-teman sekamarku",
        "mnemonic": "Saat kata benda jamak berada di posisi penerima atau sesudah 'mit', tambahkan '-n' di belakang ('Mitbewohnern').",
        "speakText": "mit meinen Mitbewohnern"
      },
      {
        "symbol": "Die Wohnung gefällt uns",
        "reading": "/diː ˈvoːnʊŋ ɡəˈfɛlt ʊns/",
        "meaning": "Apartemen itu kami sukai",
        "mnemonic": "'gefallen' artinya 'disukai oleh' — apartemen sebagai subjek, sedangkan penerimanya ('uns' / 'mir') dalam bentuk penerima.",
        "speakText": "Die Wohnung gefällt uns"
      },
      {
        "symbol": "Der Schlüssel gehört dem Vermieter",
        "reading": "/deːɐ̯ ˈʃlʏsl̩ ɡəˈhøːɐ̯t deːm fɛɐ̯ˈmiːtɐ/",
        "meaning": "Kunci itu milik pemilik rumah",
        "mnemonic": "'gehören' (milik) dan 'danken' (berterima kasih) juga selalu memakai penerima ('dem', 'der', atau 'Ihnen').",
        "speakText": "Der Schlüssel gehört dem Vermieter"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-001",
      "title": "Menandai Penerima Bantuan & Pemilik",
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
    "contrastiveTip": "Hindari 'Kannst du mich bitte helfen?'; bentuk baku Jerman adalah 'Kannst du mir bitte helfen?' — 'helfen' selalu meminta penerima bentuk 'mir', bukan 'mich'."
  },
  "de-a2-u1-menyimak-bicara": {
    "headline": "Urus Surat Alamat & Tanya Rute Apartemen",
    "subtitle": "Latih kalimat praktis untuk mengurus kotak surat, menanyakan letak stasiun, dan durasi tinggal dengan seit.",
    "items": [
      {
        "symbol": "am Briefkasten",
        "reading": "/am ˈbʁiːfkastn̩/",
        "meaning": "di kotak surat (an + dem)",
        "mnemonic": "'am' adalah singkatan 'an dem'. Di Jerman nama wajib tertera di kotak surat & bel agar surat pos bisa masuk.",
        "speakText": "am Briefkasten"
      },
      {
        "symbol": "mit jemandem klarkommen",
        "reading": "/mɪt ˈjeːmandəm ˈklaːɐ̯kɔmən/",
        "meaning": "cocok / akur dengan seseorang",
        "mnemonic": "Ungkapan akrab yang sering dipakai saat ditanya kecocokan dengan teman sekamar WG ('mit deiner Mitbewohnerin').",
        "speakText": "mit jemandem klarkommen"
      },
      {
        "symbol": "gegenüber von der U-Bahn",
        "reading": "/ˌɡeːɡn̩ˈyːbɐ fɔn deːɐ̯ ˈuːbaːn/",
        "meaning": "di seberang stasiun U-Bahn",
        "mnemonic": "Setelah 'von', 'der Park' menjadi 'vom Park' ('von dem') dan 'die U-Bahn' menjadi 'von der U-Bahn'.",
        "speakText": "gegenüber von der U-Bahn"
      },
      {
        "symbol": "aus der Schweiz",
        "reading": "/aʊ̯s deːɐ̯ ʃvaɪ̯ts/",
        "meaning": "berasal dari Swiss",
        "mnemonic": "Negara yang memiliki artikel feminin ('die Schweiz', 'die Türkei') berubah menjadi 'aus der ...' setelah 'aus'.",
        "speakText": "aus der Schweiz"
      },
      {
        "symbol": "seit einem Jahr",
        "reading": "/zaɪ̯t ˈaɪ̯nəm jaːɐ̯/",
        "meaning": "sudah selama satu tahun",
        "mnemonic": "Untuk kejadian yang dimulai dulu dan masih berlanjut sekarang, pakai 'seit + bentuk Dativ' dengan kata kerja waktu sekarang.",
        "speakText": "seit einem Jahr"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-001",
      "title": "Menandai Penerima Bantuan & Pemilik",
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
    "contrastiveTip": "Hindari 'Kannst du mich bitte helfen?'; bentuk baku Jerman adalah 'Kannst du mir bitte helfen?' — 'helfen' selalu meminta penerima bentuk 'mir', bukan 'mich'."
  },
  "de-a2-u2-kosakata": {
    "headline": "Buat Janji Dokter & Tebus Resep Apotek",
    "subtitle": "Kuasai kosakata dokter umum, resep hijau, asuransi kesehatan, dan surat izin sakit kerja.",
    "items": [
      {
        "symbol": "der Hausarzt",
        "reading": "/deːɐ̯ ˈhaʊ̯sʔaːɐ̯tst/",
        "meaning": "Dokter umum keluarga",
        "mnemonic": "Di Jerman pasien memeriksakan diri ke 'der Hausarzt' dulu sebelum dirujuk ke spesialis.",
        "speakText": "der Hausarzt"
      },
      {
        "symbol": "die Apotheke",
        "reading": "/diː apoˈteːkə/",
        "meaning": "Apotek",
        "mnemonic": "Tempat menebus resep obat resmi di Jerman ('in der Apotheke' saat berada di dalamnya).",
        "speakText": "die Apotheke"
      },
      {
        "symbol": "das Rezept",
        "reading": "/das ʁeˈtsɛpt/",
        "meaning": "Resep dokter",
        "mnemonic": "Berartikel netral 'das'; berarti resep obat dari dokter maupun resep masakan.",
        "speakText": "das Rezept"
      },
      {
        "symbol": "die Krankenkasse",
        "reading": "/diː ˈkʁaŋkn̩ˌkasə/",
        "meaning": "Asuransi kesehatan wajib",
        "mnemonic": "Lembaga asuransi kesehatan resmi (seperti TK, AOK, Barmer) yang wajib dimiliki penduduk Jerman.",
        "speakText": "die Krankenkasse"
      },
      {
        "symbol": "die Krankschreibung",
        "reading": "/diː ˈkʁaŋkʃʁaɪ̯bʊŋ/",
        "meaning": "Surat keterangan sakit dokter",
        "mnemonic": "Trigraf 'sch' dibaca 'sy' lembut; dokumen resmi untuk izin tidak masuk kerja atau kuliah.",
        "speakText": "die Krankschreibung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-002",
      "title": "Bedakan Posisi Diam & Arah Memindah",
      "formula": "an, auf, hinter, in, neben, über, unter, vor, zwischen → Wo? (dem/der) | Wohin? (den/die/das)",
      "formulaReading": "Das Buch liegt auf dem Tisch (Wo?) • Ich lege es auf den Tisch (Wohin?)",
      "explanation": "Menentukan bentuk artikel pada 9 preposisi ruang berdasarkan pertanyaan 'di mana' (diam) atau 'ke mana' (bergerak).",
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
    "contrastiveTip": "Hindari 'Ich gehe heute in dem Park.'; bentuk baku Jerman adalah 'Ich gehe heute in den Park.' — 'gehen' menunjukkan arah perpindahan (ke mana?), sehingga memakai 'in den Park'."
  },
  "de-a2-u2-pola-kalimat": {
    "headline": "Bedakan Posisi Diam & Arah Memindah",
    "subtitle": "Pahami beda memakai artikel setelah preposisi lokasi saat benda diam (liegt/steht) vs. dipindahkan (legt/stellt).",
    "items": [
      {
        "symbol": "auf dem Schreibtisch liegen",
        "reading": "/aʊ̯f deːm ˈʃʁaɪ̯ptɪʃ ˈliːɡn̩/",
        "meaning": "tergeletak di atas meja kerja (diam)",
        "mnemonic": "'liegen' menyatakan posisi diam (Wo? = di mana?), jadi maskulin 'der Schreibtisch' berubah menjadi 'dem Schreibtisch'.",
        "speakText": "Meine Karte liegt auf dem Schreibtisch.",
        "speakMode": "example"
      },
      {
        "symbol": "neben das Bett stellen",
        "reading": "/ˈneːbn̩ das bɛt ˈʃtɛlən/",
        "meaning": "menaruh ke sebelah tempat tidur (gerak)",
        "mnemonic": "'stellen' menyatakan gerakan memindahkan (Wohin? = ke mana?), sehingga benda netral 'das Bett' tetap 'das Bett'.",
        "speakText": "Ich stelle das Glas neben das Bett.",
        "speakMode": "example"
      },
      {
        "symbol": "in den Schrank zurückstellen",
        "reading": "/ɪn deːn ʃʁaŋk tsuˈʁʏkˌʃtɛlən/",
        "meaning": "menaruh kembali ke dalam lemari (gerak)",
        "mnemonic": "Gerakan ke arah suatu benda maskulin ('der Schrank') memicu perubahan 'der' menjadi 'den'.",
        "speakText": "Sie stellt die Medizin in den Schrank zurück.",
        "speakMode": "example"
      },
      {
        "symbol": "zwischen der Rezeption und dem Wartezimmer",
        "reading": "/ˈtsvɪʃn̩ deːɐ̯ ʁetsɛpˈtsi̯oːn ʊnt deːm ˈvaʁtətsɪmɐ/",
        "meaning": "di antara resepsionis dan ruang tunggu (diam)",
        "mnemonic": "'sich befinden' / 'sein' menyatakan lokasi tetap (Wo?): feminin 'die' menjadi 'der', netral 'das' menjadi 'dem'.",
        "speakText": "Es ist zwischen der Rezeption und dem Wartezimmer.",
        "speakMode": "example"
      },
      {
        "symbol": "hängt an der Wand",
        "reading": "/hɛŋt an deːɐ̯ vant/",
        "meaning": "tergantung diam di dinding",
        "mnemonic": "Saat benda hanya tergantung diam ('hängt'), 'die Wand' menjadi 'an der Wand'. Jika kita yang menempelkannya ke dinding, pakai 'an die Wand'.",
        "speakText": "Das Rezept hängt an der Wand.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-002",
      "title": "Bedakan Posisi Diam & Arah Memindah",
      "formula": "an, auf, hinter, in, neben, über, unter, vor, zwischen → Wo? (dem/der) | Wohin? (den/die/das)",
      "formulaReading": "Das Buch liegt auf dem Tisch (Wo?) • Ich lege es auf den Tisch (Wohin?)",
      "explanation": "Menentukan bentuk artikel pada 9 preposisi ruang berdasarkan pertanyaan 'di mana' (diam) atau 'ke mana' (bergerak).",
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
    "contrastiveTip": "Hindari 'Ich gehe heute in dem Park.'; bentuk baku Jerman adalah 'Ich gehe heute in den Park.' — 'gehen' menunjukkan arah perpindahan (ke mana?), sehingga memakai 'in den Park'."
  },
  "de-a2-u2-menyimak-bicara": {
    "headline": "Jelaskan Gejala Sakit & Minta Surat Izin",
    "subtitle": "Praktikkan dialog klinik, penyimpanan obat, serta pemakaian im vs. ins sesuai posisi atau arah.",
    "items": [
      {
        "symbol": "in die Praxis kommen",
        "reading": "/ɪn diː ˈpʁaksɪs ˈkɔmən/",
        "meaning": "datang ke praktik klinik (arah)",
        "mnemonic": "'kommen in...' adalah gerakan menuju ruangan, sehingga memakai artikel arah gerak 'die Praxis'.",
        "speakText": "in die Praxis kommen"
      },
      {
        "symbol": "im Bett liegen",
        "reading": "/ɪm bɛt ˈliːɡn̩/",
        "meaning": "berbaring di tempat tidur (diam)",
        "mnemonic": "'im' adalah singkatan 'in dem'; digunakan untuk posisi diam dengan verba 'liegen'.",
        "speakText": "im Bett liegen"
      },
      {
        "symbol": "ins Krankenhaus gehen",
        "reading": "/ɪns ˈkʁaŋkn̩ˌhaʊ̯s ˈɡeːən/",
        "meaning": "pergi masuk ke rumah sakit (arah)",
        "mnemonic": "'ins' adalah singkatan 'in das' karena 'gehen' menunjukkan arah perpindahan menuju tempat tersebut.",
        "speakText": "ins Krankenhaus gehen"
      },
      {
        "symbol": "Halsschmerzen haben",
        "reading": "/ˈhalsʃmɛʁtsn̩ ˈhaːbn̩/",
        "meaning": "mengalami sakit tenggorokan",
        "mnemonic": "Tambahkan '-schmerzen' di belakang bagian tubuh untuk menyebut keluhan: Kopf-, Bauch-, atau Halsschmerzen.",
        "speakText": "Ich habe Halsschmerzen.",
        "speakMode": "example"
      },
      {
        "symbol": "Gute Besserung!",
        "reading": "/ˈɡuːtə ˈbɛsəʁʊŋ/",
        "meaning": "Semoga lekas sembuh!",
        "mnemonic": "Ucapan paling umum dan hangat untuk mendoakan teman atau rekan yang sedang kurang sehat.",
        "speakText": "Gute Besserung!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-002",
      "title": "Bedakan Posisi Diam & Arah Memindah",
      "formula": "an, auf, hinter, in, neben, über, unter, vor, zwischen → Wo? (dem/der) | Wohin? (den/die/das)",
      "formulaReading": "Das Buch liegt auf dem Tisch (Wo?) • Ich lege es auf den Tisch (Wohin?)",
      "explanation": "Menentukan bentuk artikel pada 9 preposisi ruang berdasarkan pertanyaan 'di mana' (diam) atau 'ke mana' (bergerak).",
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
    "contrastiveTip": "Hindari 'Ich gehe heute in dem Park.'; bentuk baku Jerman adalah 'Ich gehe heute in den Park.' — 'gehen' menunjukkan arah perpindahan (ke mana?), sehingga memakai 'in den Park'."
  },
  "de-a2-u3-kosakata": {
    "headline": "Pesan Tiket ICE, Bagasi & Penginapan",
    "subtitle": "Kenali istilah reservasi kursi ICE, kereta lanjutan, bagasi, dan hostel pemuda sebelum bepergian.",
    "items": [
      {
        "symbol": "die Sitzplatzreservierung",
        "reading": "/diː ˈzɪtsplatsʁezɛʁˌviːʁʊŋ/",
        "meaning": "Reservasi tempat duduk",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Di kereta ICE Jerman, tiket tidak otomatis menjamin kursi tanpa reservasi ini.",
        "speakText": "die Sitzplatzreservierung"
      },
      {
        "symbol": "der Anschlusszug",
        "reading": "/deːɐ̯ ˈanʃlʊstsuːk/",
        "meaning": "Kereta lanjutan / koneksi",
        "mnemonic": "Trigraf 'sch' dibaca 'sy' lembut. Dipakai saat kamu harus berganti kereta di stasiun transit ('umsteigen').",
        "speakText": "der Anschlusszug"
      },
      {
        "symbol": "die Jugendherberge",
        "reading": "/diː ˈjuːɡn̩thɛʁˌbɛʁɡə/",
        "meaning": "Hostel / penginapan pemuda",
        "mnemonic": "Akomodasi terjangkau populer di Jerman bagi mahasiswa dan pelancong muda ('in einer Jugendherberge').",
        "speakText": "die Jugendherberge"
      },
      {
        "symbol": "das Gepäck",
        "reading": "/das ɡəˈpɛk/",
        "meaning": "Bagasi (kolektif, tidak dijamakkan)",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka. Kata benda kolektif netral, sehingga kata kerjanya selalu tunggal ('liegt').",
        "speakText": "das Gepäck"
      },
      {
        "symbol": "die Unterkunft",
        "reading": "/diː ˈʊntɐkʊnft/",
        "meaning": "Penginapan / akomodasi",
        "mnemonic": "Istilah umum untuk segala jenis penginapan, mulai dari hotel, apartemen sewa, hingga hostel.",
        "speakText": "die Unterkunft"
      },
      {
        "symbol": "der Fernverkehr",
        "reading": "/deːɐ̯ ˈfɛʁnfɛɐ̯ˌkeːɐ̯/",
        "meaning": "Transportasi jarak jauh (ICE/IC)",
        "mnemonic": "Kebalikan dari 'Nahverkehr' (kereta lokal S-Bahn/RE dalam kota maupun regional).",
        "speakText": "der Fernverkehr"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-003",
      "title": "Rangkai Kalimat Alasan & Syarat Alami",
      "formula": "[Kalimat Utama], + weil / dass / wenn + [Subjek] + ... + [Kata Kerja di Akhir]",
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
    "contrastiveTip": "Hindari 'Ich komme später, weil ich habe noch ein Meeting.'; bentuk baku Jerman adalah 'Ich komme später, weil ich noch ein Meeting habe.' — Setelah 'weil', kata kerja 'habe' wajib pindah ke paling akhir anak kalimat."
  },
  "de-a2-u3-pola-kalimat": {
    "headline": "Rangkai Kalimat Alasan & Syarat Alami",
    "subtitle": "Pelajari posisi kata kerja di paling akhir klausa setelah weil, dass, dan wenn dalam percakapan nyata.",
    "items": [
      {
        "symbol": "..., weil es heute regnet",
        "reading": "/vaɪ̯l ɛs ˈhɔɪ̯tə ˈʁeːɡnət/",
        "meaning": "...karena hari ini hujan (kerja di akhir)",
        "mnemonic": "Setelah kata hubung 'weil' (karena), kata kerja terkonjugasi wajib berpindah ke posisi paling belakang.",
        "speakText": "Ich nehme einen Schirm mit, weil es heute regnet.",
        "speakMode": "example"
      },
      {
        "symbol": "..., dass der Zug abfahren kann",
        "reading": "/das deːɐ̯ tsuːk ˈapfaːʁən kan/",
        "meaning": "...bahwa kereta bisa berangkat",
        "mnemonic": "Jika ada kata kerja modal ('kann', 'möchte'), bentuk dasarnya tetap sebelum modal dan modal berdiri paling akhir.",
        "speakText": "Ich glaube, dass unser Zug pünktlich abfahren kann.",
        "speakMode": "example"
      },
      {
        "symbol": "..., wenn du ankommst",
        "reading": "/vɛn duː ˈankɔmst/",
        "meaning": "...ketika kamu tiba (awalan menyatu)",
        "mnemonic": "Pada kata kerja terpisah seperti 'ankommen', awalan 'an-' kembali menyatu dengan 'kommst' di ujung anak kalimat.",
        "speakText": "Ruf mich an, wenn du am Bahnhof ankommst!",
        "speakMode": "example"
      },
      {
        "symbol": "..., dass du morgen kommst",
        "reading": "/das duː ˈmɔʁɡn̩ kɔmst/",
        "meaning": "...bahwa kamu datang besok",
        "mnemonic": "Keterangan waktu atau tempat ditaruh di tengah anak kalimat, lalu ditutup langsung oleh kata kerja ('kommst').",
        "speakText": "Ich freue mich, dass du morgen zu Besuch kommst.",
        "speakMode": "example"
      },
      {
        "symbol": "Wenn der Winter beginnt, schneit es",
        "reading": "/vɛn deːɐ̯ ˈvɪntɐ bəˈɡɪnt ʃnaɪ̯t ɛs/",
        "meaning": "Jika musim dingin dimulai, turun salju",
        "mnemonic": "Jika anak kalimat berdiri di depan, ikuti pola 'Kata Kerja + Koma + Kata Kerja' ('beginnt, schneit...').",
        "speakText": "Wenn der Winter beginnt, schneit es oft in den Bergen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-003",
      "title": "Rangkai Kalimat Alasan & Syarat Alami",
      "formula": "[Kalimat Utama], + weil / dass / wenn + [Subjek] + ... + [Kata Kerja di Akhir]",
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
    "contrastiveTip": "Hindari 'Ich komme später, weil ich habe noch ein Meeting.'; bentuk baku Jerman adalah 'Ich komme später, weil ich noch ein Meeting habe.' — Setelah 'weil', kata kerja 'habe' wajib pindah ke paling akhir anak kalimat."
  },
  "de-a2-u3-menyimak-bicara": {
    "headline": "Tangani Kereta Terlambat & Ramalan Cuaca",
    "subtitle": "Latih kalimat ob, obwohl, bevor, dan pola denn yang mempertahankan urutan kata kerja di posisi kedua.",
    "items": [
      {
        "symbol": "..., ob wir den Zug erreichen",
        "reading": "/ɔp viːɐ̯ deːn tsuːk ɛɐ̯ˈʁaɪ̯çn̩/",
        "meaning": "...apakah kita sempat mengejar kereta",
        "mnemonic": "'ob' berarti 'apakah' untuk ketidakpastian Ya/Tidak, dan ikut menggeser kata kerja ('erreichen') ke posisi akhir.",
        "speakText": "Ich weiß nicht, ob wir den Anschlusszug erreichen.",
        "speakMode": "example"
      },
      {
        "symbol": "..., obwohl es windig ist",
        "reading": "/ɔpˈvoːl ɛs ˈvɪndɪç ɪst/",
        "meaning": "...meskipun masih berangin",
        "mnemonic": "'obwohl' menyatakan hal yang berlawanan (meskipun) dengan kata kerja terkonjugasi menutup anak kalimat.",
        "speakText": "Am Samstag wird es sonnig, obwohl es am Freitag windig ist.",
        "speakMode": "example"
      },
      {
        "symbol": "..., bevor alle Betten voll sind",
        "reading": "/bəˈfoːɐ̯ ˈalə ˈbɛtn̩ fɔl zɪnt/",
        "meaning": "...sebelum semua tempat tidur penuh",
        "mnemonic": "'bevor' (sebelum) menghubungkan dua peristiwa berurutan dan memindahkan 'sind' ke akhir kalimat.",
        "speakText": "Wir reservieren heute, bevor alle Betten voll sind.",
        "speakMode": "example"
      },
      {
        "symbol": "..., denn der Zug hat Verspätung",
        "reading": "/dɛn deːɐ̯ tsuːk hat fɛɐ̯ˈʃpɛːtʊŋ/",
        "meaning": "...karena keretanya mengalami keterlambatan",
        "mnemonic": "Berbeda dari 'weil', kata hubung 'denn' (karena) TIDAK mendorong kata kerja ke belakang — subjek tetap diikuti kata kerja ('der Zug hat...').",
        "speakText": "Wir nehmen das Auto, denn der Zug hat Verspätung.",
        "speakMode": "example"
      },
      {
        "symbol": "..., dass sie ihn vergessen hat",
        "reading": "/das ziː iːn fɛɐ̯ˈɡɛsn̩ hat/",
        "meaning": "...bahwa dia telah melupakannya",
        "mnemonic": "Pada bentuk lampau percakapan di dalam anak kalimat, 'hat' atau 'ist' berdiri di paling belakang setelah 'vergessen'.",
        "speakText": "Sie sagt, dass sie ihren Ausweis vergessen hat.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-003",
      "title": "Rangkai Kalimat Alasan & Syarat Alami",
      "formula": "[Kalimat Utama], + weil / dass / wenn + [Subjek] + ... + [Kata Kerja di Akhir]",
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
    "contrastiveTip": "Hindari 'Ich komme später, weil ich habe noch ein Meeting.'; bentuk baku Jerman adalah 'Ich komme später, weil ich noch ein Meeting habe.' — Setelah 'weil', kata kerja 'habe' wajib pindah ke paling akhir anak kalimat."
  },
  "de-a2-u4-kosakata": {
    "headline": "Tulis Email Kantor & Kelola Lampiran",
    "subtitle": "Kuasai istilah perihal email, lampiran PDF, tenggat waktu, pengganti cuti, dan konfirmasi balasan.",
    "items": [
      {
        "symbol": "der Betreff",
        "reading": "/deːɐ̯ bəˈtʁɛf/",
        "meaning": "Subjek / perihal email",
        "mnemonic": "Kolom judul perihal pada email formal Jerman (setara dengan 'Subject' dalam bahasa Inggris).",
        "speakText": "der Betreff"
      },
      {
        "symbol": "der Anhang",
        "reading": "/deːɐ̯ ˈanhaŋ/",
        "meaning": "Lampiran file",
        "mnemonic": "'im Anhang' ('in dem Anhang') adalah ungkapan baku menunjuk file dokumen yang dilampirkan di email.",
        "speakText": "der Anhang"
      },
      {
        "symbol": "die Besprechung",
        "reading": "/diː bəˈʃpʁɛçʊŋ/",
        "meaning": "Rapat / diskusi kerja",
        "mnemonic": "Istilah standar kantor Jerman untuk rapat kerja atau pertemuan tim.",
        "speakText": "die Besprechung"
      },
      {
        "symbol": "die Rückmeldung",
        "reading": "/diː ˈʁʏkmɛldʊŋ/",
        "meaning": "Tanggapan / konfirmasi balik",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Ungkapan 'kurze Rückmeldung' sering dipakai meminta konfirmasi.",
        "speakText": "die Rückmeldung"
      },
      {
        "symbol": "die Frist",
        "reading": "/diː fʁɪst/",
        "meaning": "Tenggat waktu (deadline)",
        "mnemonic": "Batas waktu resmi pengumpulan berkas atau penyelesaian tugas di kantor dan kampus.",
        "speakText": "die Frist"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-004",
      "title": "Ceritakan Alasan & Jadwal Kemarin",
      "formula": "sein → war • haben → hatte • können → konnte • müssen → musste • wollen → wollte",
      "formulaReading": "Gestern war ich krank (/vaːɐ̯/) • Ich konnte nicht kommen (/ˈkɔntə/)",
      "explanation": "Menggunakan bentuk lampau satu kata khusus untuk sein, haben, dan kata kerja modal yang lebih alami daripada bentuk majemuk.",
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
    "contrastiveTip": "Hindari 'Gestern ich musste lange arbeiten.'; bentuk baku Jerman adalah 'Gestern musste ich lange arbeiten.' — Selain memakai 'musste' tanpa umlaut, aturan posisi kedua menempatkan 'musste' langsung setelah 'Gestern'."
  },
  "de-a2-u4-pola-kalimat": {
    "headline": "Ceritakan Alasan & Jadwal Kemarin",
    "subtitle": "Pelajari bentuk lampau satu kata untuk sein, haben, dan kata kerja modal (war, hatte, konnte, musste, durfte, wollte).",
    "items": [
      {
        "symbol": "ich war / wir waren",
        "reading": "/ɪç vaːɐ̯ | viːɐ̯ ˈvaːʁən/",
        "meaning": "dulu saya / kami berada atau adalah",
        "mnemonic": "Untuk menceritakan keberadaan atau kondisi kemarin ('Gestern war ich im Büro'), penutur Jerman hampir selalu memakai 'war'.",
        "speakText": "Gestern war ich im Büro.",
        "speakMode": "example"
      },
      {
        "symbol": "ich hatte / wir hatten",
        "reading": "/ɪç ˈhatə | viːɐ̯ ˈhatn̩/",
        "meaning": "dulu saya / kami memiliki",
        "mnemonic": "Jauh lebih ringkas dan alami daripada 'habe gehabt': 'Wir hatten leider keine Zeit' (Kami sayangnya tidak sempat).",
        "speakText": "Letzte Woche hatten wir keine Zeit.",
        "speakMode": "example"
      },
      {
        "symbol": "ich konnte nicht",
        "reading": "/ɪç ˈkɔntə nɪçt/",
        "meaning": "tadi saya tidak bisa",
        "mnemonic": "Awas jebakan ejaan: bentuk lampau 'konnte' TIDAK memakai umlaut; 'könnte' (pakai ö) berarti 'seandainya/bisakah'.",
        "speakText": "Ich konnte Ihren Anruf nicht annehmen.",
        "speakMode": "example"
      },
      {
        "symbol": "ich musste arbeiten",
        "reading": "/ɪç ˈmʊstə ˈaʁbaɪ̯tn̩/",
        "meaning": "kemarin saya harus bekerja",
        "mnemonic": "Bentuk lampau 'müssen' kehilangan umlaut menjadi 'musste', dan kata kerja di akhir kalimat tetap bentuk dasar ('arbeiten').",
        "speakText": "Gestern musste ich bis achtzehn Uhr arbeiten.",
        "speakMode": "example"
      },
      {
        "symbol": "wir durften / ich wollte",
        "reading": "/viːɐ̯ ˈdʊʁftn̩ | ɪç ˈvɔltə/",
        "meaning": "kami diizinkan / saya ingin (lampau)",
        "mnemonic": "Baik 'dürfen → durfte' (kehilangan ü) maupun 'wollen → wollte' (tetap o) menutup kalimat dengan kata kerja dasar tanpa 'ge-'.",
        "speakText": "Damals durften wir kein Handy benutzen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-004",
      "title": "Ceritakan Alasan & Jadwal Kemarin",
      "formula": "sein → war • haben → hatte • können → konnte • müssen → musste • wollen → wollte",
      "formulaReading": "Gestern war ich krank (/vaːɐ̯/) • Ich konnte nicht kommen (/ˈkɔntə/)",
      "explanation": "Menggunakan bentuk lampau satu kata khusus untuk sein, haben, dan kata kerja modal yang lebih alami daripada bentuk majemuk.",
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
    "contrastiveTip": "Hindari 'Gestern ich musste lange arbeiten.'; bentuk baku Jerman adalah 'Gestern musste ich lange arbeiten.' — Selain memakai 'musste' tanpa umlaut, aturan posisi kedua menempatkan 'musste' langsung setelah 'Gestern'."
  },
  "de-a2-u4-menyimak-bicara": {
    "headline": "Terima Telepon & Minta Konfirmasi Email",
    "subtitle": "Praktikkan dialog menitip pesan telepon, membalas email terlambat, dan bentuk lampau reguler.",
    "items": [
      {
        "symbol": "zurückrufen",
        "reading": "/tsuˈʁʏkˌʁuːfn̩/",
        "meaning": "menelepon kembali",
        "mnemonic": "Awalan 'zurück-' berarti kembali ('Soll er Sie zurückrufen?' = Apakah dia perlu menelepon Anda kembali?).",
        "speakText": "zurückrufen"
      },
      {
        "symbol": "es fehlte der Anhang",
        "reading": "/ɛs ˈfeːltə deːɐ̯ ˈanhaŋ/",
        "meaning": "lampirannya tidak terikut / kurang",
        "mnemonic": "Bentuk lampau reguler dari 'fehlen' adalah 'fehlte' (berakhiran '-te'), lazim dipakai saat klarifikasi email.",
        "speakText": "In meiner E-Mail fehlte leider der Anhang.",
        "speakMode": "example"
      },
      {
        "symbol": "du warst / wir sollten",
        "reading": "/duː vaːɐ̯st | viːɐ̯ ˈzɔltn̩/",
        "meaning": "kamu berada / kami seharusnya (lampau)",
        "mnemonic": "Bentuk akrab 'du' untuk 'sein' adalah 'warst', sedangkan 'sollen' menjadi 'sollten' tanpa umlaut.",
        "speakText": "Warst du letzte Woche im Urlaub?",
        "speakMode": "example"
      },
      {
        "symbol": "eine Nachricht hinterlassen",
        "reading": "/ˈaɪ̯nə ˈnaːxʁɪçt hɪntɐˈlasn̩/",
        "meaning": "meninggalkan pesan telepon",
        "mnemonic": "Frasa telepon kantor penting saat orang yang dicari sedang rapat ('Ich bin in einer Besprechung').",
        "speakText": "eine Nachricht hinterlassen"
      },
      {
        "symbol": "Mit freundlichen Grüßen",
        "reading": "/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩/",
        "meaning": "Hormat saya (penutup email formal)",
        "mnemonic": "Huruf 'ß' dibaca 's' tajam. Ingat aturan ejaan Jerman: penutup email formal ini ditulis TANPA tanda koma sesudahnya.",
        "speakText": "Mit freundlichen Grüßen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-004",
      "title": "Ceritakan Alasan & Jadwal Kemarin",
      "formula": "sein → war • haben → hatte • können → konnte • müssen → musste • wollen → wollte",
      "formulaReading": "Gestern war ich krank (/vaːɐ̯/) • Ich konnte nicht kommen (/ˈkɔntə/)",
      "explanation": "Menggunakan bentuk lampau satu kata khusus untuk sein, haben, dan kata kerja modal yang lebih alami daripada bentuk majemuk.",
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
    "contrastiveTip": "Hindari 'Gestern ich musste lange arbeiten.'; bentuk baku Jerman adalah 'Gestern musste ich lange arbeiten.' — Selain memakai 'musste' tanpa umlaut, aturan posisi kedua menempatkan 'musste' langsung setelah 'Gestern'."
  },
  "de-a2-u5-kosakata": {
    "headline": "Siapkan CV, Surat Lamaran & Berkas",
    "subtitle": "Kenali istilah riwayat hidup, surat pengantar, keahlian, iklan lowongan, dan ijazah lamaran Jerman.",
    "items": [
      {
        "symbol": "die Bewerbung",
        "reading": "/diː bəˈvɛʁbʊŋ/",
        "meaning": "Lamaran kerja / magang",
        "mnemonic": "Berkas lamaran kerja di Jerman umumnya berisi surat pengantar, CV berfoto, serta salinan ijazah.",
        "speakText": "die Bewerbung"
      },
      {
        "symbol": "der Lebenslauf",
        "reading": "/deːɐ̯ ˈleːbn̩slaʊ̯f/",
        "meaning": "Daftar riwayat hidup (CV)",
        "mnemonic": "CV kronologis standar Jerman ('der Lebenslauf' → 'einen Lebenslauf' setelah kata kerja membutuhkan).",
        "speakText": "der Lebenslauf"
      },
      {
        "symbol": "das Anschreiben",
        "reading": "/das ˈanʃʁaɪ̯bn̩/",
        "meaning": "Surat pengantar lamaran",
        "mnemonic": "Trigraf 'sch' dibaca 'sy' lembut. Surat 1 halaman yang menjelaskan motivasi Anda cocok untuk posisi tersebut.",
        "speakText": "das Anschreiben"
      },
      {
        "symbol": "die Kenntnisse",
        "reading": "/diː ˈkɛntnɪsə/",
        "meaning": "Pengetahuan / keahlian",
        "mnemonic": "Selalu dipakai dalam bentuk jamak di CV, seperti 'EDV-Kenntnisse' (keahlian IT) atau 'Sprachkenntnisse'.",
        "speakText": "die Kenntnisse"
      },
      {
        "symbol": "das Zeugnis",
        "reading": "/das ˈtsɔɪ̯knɪs/",
        "meaning": "Ijazah / surat referensi kerja",
        "mnemonic": "Gabungan 'eu' dibaca 'oi'. Bentuk jamaknya adalah 'die Zeugnisse'.",
        "speakText": "das Zeugnis"
      },
      {
        "symbol": "die Stellenanzeige",
        "reading": "/diː ˈʃtɛlənʔanˌtsaɪ̯ɡə/",
        "meaning": "Iklan lowongan kerja",
        "mnemonic": "Diftong 'ei' selalu dibaca 'ai'. Kalimat pembuka surat lamaran populer: 'Ich habe Ihre Stellenanzeige mit großem Interesse gelesen.'",
        "speakText": "die Stellenanzeige"
      },
      {
        "symbol": "die Berufserfahrung",
        "reading": "/diː bəˈʁuːfsʔɛɐ̯ˌfaːʁʊŋ/",
        "meaning": "Pengalaman kerja profesional",
        "mnemonic": "Gabungan 'Beruf' (profesi) + 'Erfahrung' (pengalaman), tidak perlu ditambah akhiran jamak.",
        "speakText": "die Berufserfahrung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-005",
      "title": "Ceritakan Minat & Persiapan Wawancara",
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
    "contrastiveTip": "Hindari 'Ich interessiere für Datenanalyse.'; bentuk baku Jerman adalah 'Ich interessiere mich für Datenanalyse.' — Kata kerja ini wajib disertai 'mich' agar kalimatnya utuh."
  },
  "de-a2-u5-pola-kalimat": {
    "headline": "Ceritakan Minat & Persiapan Wawancara",
    "subtitle": "Pelajari pasangan kata ganti diri (mich/mir, dich/dir, sich, uns) saat menjelaskan minat dan harapan kerja.",
    "items": [
      {
        "symbol": "Ich freue mich auf...",
        "reading": "/ɪç ˈfʁɔɪ̯ə mɪç aʊ̯f/",
        "meaning": "Saya menantikan dengan gembira...",
        "mnemonic": "Untuk subjek 'ich', kata ganti refleksif standar adalah 'mich' (bukan 'mir') saat tidak ada objek benda lain.",
        "speakText": "Ich freue mich auf das Gespräch.",
        "speakMode": "example"
      },
      {
        "symbol": "sich bewerben um...",
        "reading": "/zɪç bəˈvɛʁbn̩ ʊm/",
        "meaning": "melamar posisi / magang",
        "mnemonic": "Untuk subjek orang ketiga tunggal maupun formal 'Sie', selalu gunakan 'sich' ('Mein Bruder bewirbt sich um ein Praktikum').",
        "speakText": "Mein Bruder bewirbt sich um ein Praktikum.",
        "speakMode": "example"
      },
      {
        "symbol": "Ich wünsche mir eine Stelle",
        "reading": "/ɪç ˈvʏnʃə miːɐ̯ ˈaɪ̯nə ˈʃtɛlə/",
        "meaning": "Saya mengharapkan posisi (untuk diri sendiri)",
        "mnemonic": "Aturan penting: jika sudah ada objek benda langsung ('eine Stelle'), refleksif untuk 'ich' berubah menjadi 'mir'!",
        "speakText": "Ich wünsche mir eine Stelle im Team.",
        "speakMode": "example"
      },
      {
        "symbol": "sich interessieren für...",
        "reading": "/zɪç ɪntəʁɛˈsiːʁən fyːɐ̯/",
        "meaning": "tertarik pada sesuatu",
        "mnemonic": "Dalam pertanyaan formal 'Sie', kata ganti 'sich' berdiri persis di belakang 'Sie' ('Interessieren Sie sich für diese Stelle?').",
        "speakText": "Interessieren Sie sich für diese Stelle?",
        "speakMode": "example"
      },
      {
        "symbol": "Wir freuen uns auf...",
        "reading": "/viːɐ̯ ˈfʁɔɪ̯ən ʊns aʊ̯f/",
        "meaning": "Kami menantikan...",
        "mnemonic": "Pasangan refleksif wajib: ich → mich/mir, du → dich/dir, er/sie/es/Sie → sich, wir → uns, ihr → euch.",
        "speakText": "Wir freuen uns auf ein Treffen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-005",
      "title": "Ceritakan Minat & Persiapan Wawancara",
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
    "contrastiveTip": "Hindari 'Ich interessiere für Datenanalyse.'; bentuk baku Jerman adalah 'Ich interessiere mich für Datenanalyse.' — Kata kerja ini wajib disertai 'mich' agar kalimatnya utuh."
  },
  "de-a2-u5-menyimak-bicara": {
    "headline": "Jawab HRD & Ceritakan Latar Belakangmu",
    "subtitle": "Latih respons wawancara telepon, ucapan terima kasih atas undangan, dan latar belakang pendidikan.",
    "items": [
      {
        "symbol": "sich bedanken für",
        "reading": "/zɪç bəˈdaŋkn̩ fyːɐ̯/",
        "meaning": "berterima kasih atas sesuatu",
        "mnemonic": "Dipakai saat membalas undangan wawancara secara sopan ('Ich bedanke mich für die Einladung!').",
        "speakText": "Ich bedanke mich herzlich für die Einladung!",
        "speakMode": "example"
      },
      {
        "symbol": "sich verlaufen",
        "reading": "/zɪç fɛɐ̯ˈlaʊ̯fn̩/",
        "meaning": "tersesat saat berjalan kaki",
        "mnemonic": "Bedakan 'sich verlaufen' (tersesat jalan kaki) dengan 'sich verfahren' (salah jalan saat berkendara).",
        "speakText": "Ich habe mich leider verlaufen.",
        "speakMode": "example"
      },
      {
        "symbol": "sich freuen über",
        "reading": "/zɪç ˈfʁɔɪ̯ən ˈyːbɐ/",
        "meaning": "senang atas kabar/hal yang sudah diterima",
        "mnemonic": "'sich freuen über' dipakai untuk hal yang sudah terjadi (mis. surat penerimaan), berbeda dengan 'auf' untuk rencana masa depan.",
        "speakText": "Ich habe mich über die Zusage gefreut.",
        "speakMode": "example"
      },
      {
        "symbol": "Ich putze mir die Zähne",
        "reading": "/ɪç ˈpʊtsə miːɐ̯ diː ˈtsɛːnə/",
        "meaning": "Saya menyikat gigi (refleksif 'mir')",
        "mnemonic": "Saat menyebut bagian tubuh ('die Zähne') atau pakaian yang dikenakan ('Zieh dir den Blazer an'), pakai 'mir'/'dir'.",
        "speakText": "Ich putze mir die Zähne."
      },
      {
        "symbol": "Habt ihr euch vorbereitet?",
        "reading": "/hapt iːɐ̯ ɔɪ̯ç ˈfoːɐ̯bəʁaɪ̯tət/",
        "meaning": "Sudahkah kalian mempersiapkan diri?",
        "mnemonic": "Subjek jamak akrab 'ihr' (kalian) selalu berpasangan dengan kata ganti refleksif 'euch'.",
        "speakText": "Habt ihr euch gut vorbereitet?",
        "speakMode": "example"
      },
      {
        "symbol": "sich erinnern an",
        "reading": "/zɪç ɛɐ̯ˈʔɪnɐn an/",
        "meaning": "mengingat (pengalaman / seseorang)",
        "mnemonic": "Selalu dipasangkan dengan 'an' ('Erinnerst du dich noch an diese Erfahrung?').",
        "speakText": "Erinnerst du dich an diese Erfahrung?",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-005",
      "title": "Ceritakan Minat & Persiapan Wawancara",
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
    "contrastiveTip": "Hindari 'Ich interessiere für Datenanalyse.'; bentuk baku Jerman adalah 'Ich interessiere mich für Datenanalyse.' — Kata kerja ini wajib disertai 'mich' agar kalimatnya utuh."
  },
  "de-a2-u6-kosakata": {
    "headline": "Daftar Kuliah, Kantin & Perpus Kampus",
    "subtitle": "Kenali istilah registrasi mahasiswa, auditorium, kantin Mensa, kartu mahasiswa, dan pinjam buku.",
    "items": [
      {
        "symbol": "die Immatrikulation",
        "reading": "/diː ɪmatʁikulaˈtsi̯oːn/",
        "meaning": "Registrasi resmi mahasiswa",
        "mnemonic": "Proses pendaftaran status resmi mahasiswa di universitas Jerman setelah surat penerimaan terbit.",
        "speakText": "die Immatrikulation"
      },
      {
        "symbol": "der Studentenausweis",
        "reading": "/deːɐ̯ ʃtuˈdɛntn̩ˌʔaʊ̯svaɪ̯s/",
        "meaning": "Kartu tanda mahasiswa",
        "mnemonic": "Diftong 'ei' selalu dibaca 'ai'. Kartu ini sekaligus berfungsi untuk makan subsidi di Mensa dan diskon museum.",
        "speakText": "der Studentenausweis"
      },
      {
        "symbol": "der Hörsaal",
        "reading": "/deːɐ̯ ˈhøːɐ̯zaːl/",
        "meaning": "Ruang auditorium kuliah",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Ruang kuliah besar bertingkat, berbeda dari 'Seminarraum' untuk diskusi kecil.",
        "speakText": "der Hörsaal"
      },
      {
        "symbol": "die Mensa",
        "reading": "/diː ˈmɛnza/",
        "meaning": "Kantin kampus bersubsidi",
        "mnemonic": "Kantin khusus mahasiswa di Jerman dengan harga makan siang jauh lebih murah dibanding restoran kota.",
        "speakText": "die Mensa"
      },
      {
        "symbol": "die Bibliothek",
        "reading": "/diː biblioˈteːk/",
        "meaning": "Perpustakaan kampus",
        "mnemonic": "Kata kerja meminjam buku dari perpustakaan adalah 'ausleihen'.",
        "speakText": "die Bibliothek"
      },
      {
        "symbol": "das Semester",
        "reading": "/das zeˈmɛstɐ/",
        "meaning": "Semester kuliah (WiSe / SoSe)",
        "mnemonic": "Tahun kuliah Jerman terbagi menjadi 'Wintersemester' (Oktober–Maret) dan 'Sommersemester' (April–September).",
        "speakText": "das Semester"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-006",
      "title": "Bandingkan Kota, Transportasi & Kualitas",
      "formula": "Sama: so [Sifat] wie • Lebih: [Sifat]-er als • Paling: am [Sifat]-sten / der [Sifat]-ste",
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
    "contrastiveTip": "Hindari 'Der Zug ist schneller wie der Bus.'; bentuk baku Jerman adalah 'Der Zug ist schneller als der Bus.' — Setelah bentuk lebih ('-er'), bahasa Jerman selalu memakai 'als', bukan 'wie'."
  },
  "de-a2-u6-pola-kalimat": {
    "headline": "Bandingkan Kota, Transportasi & Kualitas",
    "subtitle": "Pahami beda memakai als vs. so ... wie, akhiran -er dan am ...-sten, serta bentuk khusus seperti besser.",
    "items": [
      {
        "symbol": "teurer als",
        "reading": "/ˈtɔɪ̯ʁɐ als/",
        "meaning": "lebih mahal daripada",
        "mnemonic": "Untuk membandingkan hal yang TIDAK setara ('lebih ... daripada'), selalu pakai akhiran '-er' diikuti 'als' (schneller als, billiger als).",
        "speakText": "Das Leben ist teurer als dort.",
        "speakMode": "example"
      },
      {
        "symbol": "genauso interessant wie",
        "reading": "/ɡəˈnaʊ̯zoː ɪntəʁɛˈsant viː/",
        "meaning": "sama menariknya dengan",
        "mnemonic": "Jika dua hal SETARA, gunakan kata sifat bentuk dasar di antara 'so / genauso ... wie'.",
        "speakText": "Der Kurs ist genauso interessant wie der Vormittagskurs.",
        "speakMode": "example"
      },
      {
        "symbol": "gut → besser → am besten",
        "reading": "/ɡuːt | ˈbɛsɐ | am ˈbɛstn̩/",
        "meaning": "baik → lebih baik → paling baik",
        "mnemonic": "Bentuk tak beraturan wajib hafal: 'gut → besser → am besten' dan 'gern → lieber → am liebsten'.",
        "speakText": "Mein Referat war viel besser als das erste.",
        "speakMode": "example"
      },
      {
        "symbol": "am billigsten",
        "reading": "/am ˈbɪlɪçstn̩/",
        "meaning": "paling murah (di akhir kalimat)",
        "mnemonic": "Tingkat paling tinggi setelah kata kerja memakai pola 'am + [kata sifat]-sten' ('ist am billigsten').",
        "speakText": "Der Kaffee in der Mensa ist am billigsten.",
        "speakMode": "example"
      },
      {
        "symbol": "viel → mehr → weniger",
        "reading": "/fiːl | meːɐ̯ | ˈveːnɪɡɐ/",
        "meaning": "banyak → lebih banyak ↔ lebih sedikit",
        "mnemonic": "Banyak kata sifat pendek bervokal a/o/u mendapat umlaut: 'groß → größer', sedangkan 'viel' menjadi 'mehr' dan lawannya 'weniger'.",
        "speakText": "Ich habe mehr Kurse, aber weniger Stress.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-006",
      "title": "Bandingkan Kota, Transportasi & Kualitas",
      "formula": "Sama: so [Sifat] wie • Lebih: [Sifat]-er als • Paling: am [Sifat]-sten / der [Sifat]-ste",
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
    "contrastiveTip": "Hindari 'Der Zug ist schneller wie der Bus.'; bentuk baku Jerman adalah 'Der Zug ist schneller als der Bus.' — Setelah bentuk lebih ('-er'), bahasa Jerman selalu memakai 'als', bukan 'wie'."
  },
  "de-a2-u6-menyimak-bicara": {
    "headline": "Bandingkan Biaya Makan, Rute & Ujian",
    "subtitle": "Latih perbandingan harga kantin, rute ke kampus, dan tingkatan cuaca maupun gunung tertinggi.",
    "items": [
      {
        "symbol": "kalt → kälter",
        "reading": "/kalt | ˈkɛltɐ/",
        "meaning": "dingin → lebih dingin",
        "mnemonic": "Kata sifat 1 suku kata bervokal 'a' mendapat umlaut 'ä' saat dibandingkan ('alt → älter', 'warm → wärmer').",
        "speakText": "Heute ist es kälter als gestern.",
        "speakMode": "example"
      },
      {
        "symbol": "hoch → höher → am höchsten",
        "reading": "/hoːx | ˈhøːɐ̯ | am ˈhøːçstn̩/",
        "meaning": "tinggi → lebih tinggi → tertinggi",
        "mnemonic": "Huruf 'c' menghilang pada 'höher', lalu kembali pada bentuk tertinggi ('der höchste Berg' / 'am höchsten').",
        "speakText": "Die Zugspitze ist der höchste Berg Deutschlands.",
        "speakMode": "example"
      },
      {
        "symbol": "so nah am Campus wie",
        "reading": "/zoː naː am ˈkampʊs viː/",
        "meaning": "sama dekatnya ke kampus dengan",
        "mnemonic": "Untuk setara pakai 'so nah ... wie'; sedangkan bentuk lebih dekat memakai 'näher als' ('nah → näher → am nächsten').",
        "speakText": "Das Wohnheim liegt so nah am Campus wie meine Wohnung.",
        "speakMode": "example"
      },
      {
        "symbol": "am ruhigsten / gesünder",
        "reading": "/am ˈʁuːɪçstn̩ | ɡəˈzʏndɐ/",
        "meaning": "paling tenang / lebih sehat",
        "mnemonic": "'gesund → gesünder' mendapat umlaut 'ü'; keduanya langsung siap dipakai dalam percakapan kampus sehari-hari.",
        "speakText": "am ruhigsten, gesünder"
      },
      {
        "symbol": "dreimal schneller als zu Fuß",
        "reading": "/ˈdʁaɪ̯maːl ˈʃnɛlɐ als tsuː fuːs/",
        "meaning": "tiga kali lebih cepat daripada jalan kaki",
        "mnemonic": "Tambahkan angka pengali ('dreimal', 'doppelt') di depan kata perbandingan untuk menekankan selisihnya.",
        "speakText": "Mit der U-Bahn bin ich dreimal schneller als zu Fuß.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-006",
      "title": "Bandingkan Kota, Transportasi & Kualitas",
      "formula": "Sama: so [Sifat] wie • Lebih: [Sifat]-er als • Paling: am [Sifat]-sten / der [Sifat]-ste",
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
    "contrastiveTip": "Hindari 'Der Zug ist schneller wie der Bus.'; bentuk baku Jerman adalah 'Der Zug ist schneller als der Bus.' — Setelah bentuk lebih ('-er'), bahasa Jerman selalu memakai 'als', bukan 'wie'."
  },
  "de-a2-u7-kosakata": {
    "headline": "Pasangkan Kata Kerja & Kata Depan",
    "subtitle": "Hafalkan pasangan alami seperti warten auf, teilnehmen an, denken an, dan sich freuen auf/über.",
    "items": [
      {
        "symbol": "warten auf",
        "reading": "/ˈvaʁtn̩ aʊ̯f/",
        "meaning": "menunggu seseorang / sesuatu",
        "mnemonic": "Huruf 'w' dibaca 'v' halus. Selalu berpasangan dengan 'auf' ('Ich warte auf den Zug' = saya menunggu kereta).",
        "speakText": "Ich warte auf den Zug.",
        "speakMode": "example"
      },
      {
        "symbol": "teilnehmen an",
        "reading": "/ˈtaɪ̯lneːmən an/",
        "meaning": "ikut serta / berpartisipasi dalam",
        "mnemonic": "Selalu berpasangan dengan 'an' + penerima bentuk dem/der ('Nimmst du an dem Sprachkurs teil?').",
        "speakText": "Ich nehme an dem Sprachkurs teil.",
        "speakMode": "example"
      },
      {
        "symbol": "denken an",
        "reading": "/ˈdɛŋkn̩ an/",
        "meaning": "memikirkan / teringat akan",
        "mnemonic": "Jangan tertukar dengan bahasa Inggris; 'think about/of' dalam bahasa Jerman memakai 'denken an' ('an Deutschland denken').",
        "speakText": "Ich denke oft an Deutschland.",
        "speakMode": "example"
      },
      {
        "symbol": "sich freuen auf / über",
        "reading": "/zɪç ˈfʁɔɪ̯ən aʊ̯f | ˈyːbɐ/",
        "meaning": "menantikan (akan datang) / senang atas (sudah terjadi)",
        "mnemonic": "Pakai 'auf' untuk rencana masa depan (liburan bulan Agustus) dan 'über' untuk hal yang baru diterima (hadiah).",
        "speakText": "Ich freue mich auf den Urlaub.",
        "speakMode": "example"
      },
      {
        "symbol": "sprechen über / sich interessieren für",
        "reading": "/ˈʃpʁɛçn̩ ˈyːbɐ | ɪntəʁɛˈsiːʁən fyːɐ̯/",
        "meaning": "membicarakan sesuatu / tertarik pada",
        "mnemonic": "Setiap pasangan kata depan ini tetap menempel saat membentuk pertanyaan ('Worüber?', 'Wofür?').",
        "speakText": "Wir sprechen über den neuen Zeitplan.",
        "speakMode": "example"
      },
      {
        "symbol": "sich bedanken für",
        "reading": "/zɪç bəˈdaŋkn̩ fyːɐ̯/",
        "meaning": "mengucapkan terima kasih atas",
        "mnemonic": "Polanya: 'sich bedanken bei [orang] für [bantuan]' ('Wir bedanken uns herzlich für Ihre Hilfe!').",
        "speakText": "Wir bedanken uns herzlich für Ihre Hilfe.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-007",
      "title": "Beri Akhiran Sifat Sebelum Kata Benda",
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
    "headline": "Beri Akhiran Sifat Sebelum Kata Benda",
    "subtitle": "Pelajari kapan kata sifat memakai akhiran -e, -es, -er, atau -en setelah der/die/das dan ein/eine.",
    "items": [
      {
        "symbol": "der frische Kaffee",
        "reading": "/deːɐ̯ ˈfʁɪʃə ˈkafe/",
        "meaning": "kopi segar (subjek setelah der/die/das)",
        "mnemonic": "Aturan dasar: setelah artikel tertentu 'der / die / das' di posisi subjek (serta 'die / das' objek langsung), kata sifat cukup berakhir '-e'.",
        "speakText": "Der frische Kaffee schmeckt mir gut.",
        "speakMode": "example"
      },
      {
        "symbol": "ein helles Zimmer",
        "reading": "/aɪ̯n ˈhɛləs ˈtsɪmɐ/",
        "meaning": "sebuah kamar yang terang (netral setelah ein)",
        "mnemonic": "'ein' belum membedakan maskulin dan netral, sehingga benda netral ('das Zimmer') meminjamkan akhirannya ke kata sifat: '-es'.",
        "speakText": "Wir haben ein helles Zimmer gefunden.",
        "speakMode": "example"
      },
      {
        "symbol": "ein freundlicher Kollege",
        "reading": "/aɪ̯n ˈfʁɔɪ̯ntlɪçɐ kɔˈleːɡə/",
        "meaning": "seorang rekan kerja ramah (maskulin setelah ein)",
        "mnemonic": "Pada subjek maskulin ('der Kollege'), setelah 'ein/mein', kata sifat mengambil akhiran '-er' sebagai penanda maskulin.",
        "speakText": "Das ist ein sehr freundlicher Kollege.",
        "speakMode": "example"
      },
      {
        "symbol": "einen warmen Pullover",
        "reading": "/ˈaɪ̯nən ˈvaʁmən pʊˈloːvɐ/",
        "meaning": "sebuah sweter hangat (objek langsung maskulin)",
        "mnemonic": "Kabar baik: pada objek maskulin ('den / einen') DAN seluruh bentuk sesudah 'mit / in / zu' ('dem/einem/einer'), kata sifat SELALU berakhir '-en'!",
        "speakText": "Ich suche einen warmen Pullover.",
        "speakMode": "example"
      },
      {
        "symbol": "mit einem guten Freund / die neuen Kollegen",
        "reading": "/mɪt ˈaɪ̯nəm ˈɡuːtn̩ fʁɔɪ̯nt | diː ˈnɔɪ̯ən kɔˈleːɡn̩/",
        "meaning": "bersama teman baik / rekan-rekan baru itu",
        "mnemonic": "Setelah 'dem/der/einem/einer' maupun artikel jamak 'die / meine / keine', akhiran kata sifatnya selalu '-en'.",
        "speakText": "Die neuen Kollegen sprechen gut Deutsch.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-007",
      "title": "Beri Akhiran Sifat Sebelum Kata Benda",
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
    "headline": "Ceritakan Kota, Menu & Benda Sekitar",
    "subtitle": "Terapkan akhiran kata sifat alami saat memesan menu, memuji kota, dan menceritakan pengalaman.",
    "items": [
      {
        "symbol": "zur kleinen Geburtstagsparty",
        "reading": "/tsuːɐ̯ ˈklaɪ̯nən ɡəˈbuːɐ̯tstaːksˌpaʁti/",
        "meaning": "ke pesta ulang tahun kecil",
        "mnemonic": "Setelah 'zur' ('zu der'), 'in einer', atau 'mit einer', semua kata sifat selalu memakai akhiran '-en'.",
        "speakText": "Kommst du zur kleinen Geburtstagsparty?",
        "speakMode": "example"
      },
      {
        "symbol": "einen großen gemischten Salat",
        "reading": "/ˈaɪ̯nən ˈɡʁoːsn̩ ɡəˈmɪʃtn̩ zaˈlaːt/",
        "meaning": "satu salad campur porsi besar",
        "mnemonic": "Bila ada dua kata sifat berurutan untuk objek maskulin ('der Salat'), keduanya sama-sama memakai '-en'.",
        "speakText": "Ich hätte gern einen großen gemischten Salat.",
        "speakMode": "example"
      },
      {
        "symbol": "ein kaltes Mineralwasser",
        "reading": "/aɪ̯n ˈkaltəs mɪnəˈʁaːlvasɐ/",
        "meaning": "satu air mineral dingin (netral)",
        "mnemonic": "Kata benda netral ('das Wasser', 'das Fahrrad') setelah 'ein / mein' tetap memerlukan akhiran '-es'.",
        "speakText": "Ich hätte gern ein kaltes Mineralwasser.",
        "speakMode": "example"
      },
      {
        "symbol": "frische Brötchen",
        "reading": "/ˈfʁɪʃə ˈbʁøːtçn̩/",
        "meaning": "roti bun segar (jamak tanpa artikel)",
        "mnemonic": "Jika benda jamak berdiri TANPA artikel di depannya ('die / meine'), kata sifat meminjam '-e' dari 'die' ('frische Brötchen').",
        "speakText": "Wir kaufen jeden Samstag frische Brötchen.",
        "speakMode": "example"
      },
      {
        "symbol": "eine wunderschöne alte Stadt",
        "reading": "/ˈaɪ̯nə ˈvʊndɐʃøːnə ˈaltə ʃtat/",
        "meaning": "sebuah kota tua yang sangat indah",
        "mnemonic": "Setelah 'eine' untuk kata benda feminin ('die Stadt'), semua kata sifat yang berurutan memakai '-e'.",
        "speakText": "Heidelberg ist eine wunderschöne alte Stadt.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-007",
      "title": "Beri Akhiran Sifat Sebelum Kata Benda",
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
    "headline": "Balas Maaf, Setuju & Tolak Halus",
    "subtitle": "Kuasai respons sosial paling alami seperti Das macht nichts, Keine Ursache, Wie wäre es mit, dan Einverstanden.",
    "items": [
      {
        "symbol": "Es tut mir wirklich leid",
        "reading": "/ɛs tuːt miːɐ̯ ˈvɪʁklɪç laɪ̯t/",
        "meaning": "Saya sungguh-sungguh minta maaf",
        "mnemonic": "Diftong 'ei' selalu dibaca 'ai'. Cara tulus meminta maaf atas kelupaan atau keterlambatan.",
        "speakText": "Es tut mir wirklich leid"
      },
      {
        "symbol": "Das macht nichts",
        "reading": "/das maxt nɪçts/",
        "meaning": "Tidak apa-apa / jangan khawatir",
        "mnemonic": "Balasan hangat yang langsung menenangkan ketika teman atau rekan kerja meminta maaf.",
        "speakText": "Das macht nichts"
      },
      {
        "symbol": "Keine Ursache",
        "reading": "/ˈkaɪ̯nə ˈuːɐ̯zaxə/",
        "meaning": "Sama-sama / tidak perlu sungkan",
        "mnemonic": "Alternatif sopan selain 'Gern geschehen!' setelah seseorang mengucapkan terima kasih tulus.",
        "speakText": "Keine Ursache"
      },
      {
        "symbol": "Wie wäre es mit...?",
        "reading": "/viː ˈvɛːʁə ɛs mɪt/",
        "meaning": "Bagaimana kalau kita...?",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka. Sangat populer untuk mengajukan usulan waktu, tempat, atau ide jalan bersama.",
        "speakText": "Wie wäre es mit einem Kaffee?",
        "speakMode": "example"
      },
      {
        "symbol": "Einverstanden!",
        "reading": "/ˈaɪ̯nfɛɐ̯ʃtandn̩/",
        "meaning": "Setuju / sepakat!",
        "mnemonic": "Diftong 'ei' dibaca 'ai'. Dipakai saat langsung menyetujui jadwal atau kesepakatan berdua.",
        "speakText": "Einverstanden!"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-008",
      "title": "Ajukan Permintaan & Pesanan Lebih Sopan",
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
    "contrastiveTip": "Hindari 'Ich habe gern ein Glas Wasser.'; bentuk baku Jerman adalah 'Ich hätte gern ein Glas Wasser.' — Memakai 'Ich hätte gern...' terdengar jauh lebih sopan dan alami saat memesan."
  },
  "de-a2-u8-pola-kalimat": {
    "headline": "Ajukan Permintaan & Pesanan Lebih Sopan",
    "subtitle": "Pelajari bentuk halus könnten, würden, hätten, wären, dan dürfte agar terdengar santun di kafe, hotel, atau kantor.",
    "items": [
      {
        "symbol": "Ich hätte gern...",
        "reading": "/ɪç ˈhɛtə ɡɛʁn/",
        "meaning": "Saya ingin meminta / memesan...",
        "mnemonic": "Dengan umlaut 'ä', 'Ich hätte gern...' menjadi cara paling sopan dan standar di restoran maupun loket layanan.",
        "speakText": "Ich hätte gern ein Glas Orangensaft.",
        "speakMode": "example"
      },
      {
        "symbol": "Könnten Sie mir helfen?",
        "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈhɛlfn̩/",
        "meaning": "Sudikah / bisakah Anda membantu saya?",
        "mnemonic": "Umlaut 'ö' pada 'Könnten' melembutkan nada kalimat sehingga jauh lebih hormat daripada 'Können Sie...'.",
        "speakText": "Könnten Sie mir bitte kurz helfen?",
        "speakMode": "example"
      },
      {
        "symbol": "Ich würde gern... / Würden Sie...?",
        "reading": "/ɪç ˈvʏʁdə ɡɛʁn | ˈvʏʁdn̩ ziː/",
        "meaning": "Saya ingin... / Sudikah Anda...?",
        "mnemonic": "Untuk mayoritas kata kerja aksi, gabungkan 'würde / würden' (dengan ü!) + bentuk dasar kata kerja di posisi akhir.",
        "speakText": "Würden Sie das bitte wiederholen?",
        "speakMode": "example"
      },
      {
        "symbol": "Das wäre sehr schön!",
        "reading": "/das ˈvɛːʁə zeːɐ̯ ʃøːn/",
        "meaning": "Itu pasti sangat menyenangkan!",
        "mnemonic": "Bentuk halus dari 'sein' adalah 'wäre / wären' — jangan pernah menggantinya dengan 'würde sein'.",
        "speakText": "Das wäre wirklich sehr schön!",
        "speakMode": "example"
      },
      {
        "symbol": "Dürfte ich das Fenster öffnen?",
        "reading": "/ˈdʏʁftə ɪç das ˈfɛnstɐ ˈœfnən/",
        "meaning": "Bolehkah saya membuka jendela?",
        "mnemonic": "'Dürfte ich...' lebih halus dan berhati-hati daripada 'Darf ich...' di ruangan rapat atau kereta.",
        "speakText": "Dürfte ich hier kurz das Fenster öffnen?",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-008",
      "title": "Ajukan Permintaan & Pesanan Lebih Sopan",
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
    "contrastiveTip": "Hindari 'Ich habe gern ein Glas Wasser.'; bentuk baku Jerman adalah 'Ich hätte gern ein Glas Wasser.' — Memakai 'Ich hätte gern...' terdengar jauh lebih sopan dan alami saat memesan."
  },
  "de-a2-u8-menyimak-bicara": {
    "headline": "Beri Saran & Atur Jadwal Alternatif",
    "subtitle": "Latih kalimat saran dengan solltest, menolak halus, dan meminta meja restoran atau kue secara ramah.",
    "items": [
      {
        "symbol": "Wie wäre es stattdessen...?",
        "reading": "/viː ˈvɛːʁə ɛs ʃtatˈdɛsn̩/",
        "meaning": "Bagaimana kalau sebagai gantinya...?",
        "mnemonic": "'stattdessen' (sebagai gantinya) sangat berguna untuk menawarkan waktu alternatif saat jadwal sebelumnya bentrok.",
        "speakText": "Wie wäre es stattdessen am Mittwoch?",
        "speakMode": "example"
      },
      {
        "symbol": "Hätten Sie vielleicht...?",
        "reading": "/ˈhɛtn̩ ziː fiˈlaɪ̯çt/",
        "meaning": "Apakah Anda barangkali punya...?",
        "mnemonic": "Menambahkan kata 'vielleicht' (mungkin/barangkali) bersama 'Hätten Sie' atau 'Könnten Sie' membuat permintaan jauh lebih ramah.",
        "speakText": "Hätten Sie vielleicht noch einen Tisch frei?",
        "speakMode": "example"
      },
      {
        "symbol": "du solltest / Sie sollten",
        "reading": "/duː ˈzɔltəst | ziː ˈzɔltn̩/",
        "meaning": "kamu / Anda sebaiknya...",
        "mnemonic": "Dipakai dokter, guru, maupun teman untuk memberi saran bermanfaat tanpa terkesan memerintah.",
        "speakText": "Du solltest heute früher ins Bett gehen.",
        "speakMode": "example"
      },
      {
        "symbol": "Das wäre eine wunderbare Idee!",
        "reading": "/das ˈvɛːʁə ˈaɪ̯nə ˈvʊndɐbaːʁə iˈdeː/",
        "meaning": "Itu akan menjadi ide yang luar biasa!",
        "mnemonic": "Respons antusias dan sopan ketika menerima usulan rencana dari lawan bicara.",
        "speakText": "Oh ja, das wäre eine wunderbare Idee!",
        "speakMode": "example"
      },
      {
        "symbol": "Leider geht es nicht",
        "reading": "/ˈlaɪ̯dɐ ɡeːt ɛs nɪçt/",
        "meaning": "Sayangnya tidak bisa",
        "mnemonic": "Saat menolak ajakan, biasakan mendahulukan apresiasi ('Vielen Dank für die Einladung, aber leider geht es nicht').",
        "speakText": "Vielen Dank, aber leider geht es nicht.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-008",
      "title": "Ajukan Permintaan & Pesanan Lebih Sopan",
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
    "contrastiveTip": "Hindari 'Ich habe gern ein Glas Wasser.'; bentuk baku Jerman adalah 'Ich hätte gern ein Glas Wasser.' — Memakai 'Ich hätte gern...' terdengar jauh lebih sopan dan alami saat memesan."
  },
  "de-a2-u9-kosakata": {
    "headline": "Pahami Jam Buka, Harga & Acara",
    "subtitle": "Kenali kosakata penting papan informasi Jerman seperti Öffnungszeiten, Eintritt, ermäßigt, dan Veranstaltung.",
    "items": [
      {
        "symbol": "die Öffnungszeiten",
        "reading": "/diː ˈœfnʊŋsˌtsaɪ̯tn̩/",
        "meaning": "Jam operasional buka",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Selalu berbentuk jamak sehingga pertanyaannya memakai 'sind' ('Wie sind Ihre Öffnungszeiten?').",
        "speakText": "die Öffnungszeiten"
      },
      {
        "symbol": "der Eintritt",
        "reading": "/deːɐ̯ ˈaɪ̯ntʁɪt/",
        "meaning": "Biaya masuk / tiket masuk",
        "mnemonic": "Diftong 'ei' dibaca 'ai'. Sering diikuti kata 'frei' atau 'kostenlos' pada papan pengumuman museum.",
        "speakText": "der Eintritt"
      },
      {
        "symbol": "ermäßigt",
        "reading": "/ɛɐ̯ˈmɛːsɪçt/",
        "meaning": "Bertarif potongan (diskon pelajar/lansia)",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam. Bentuk kata benda dari kata sifat ini adalah 'die Ermäßigung' (diskon/potongan).",
        "speakText": "ermäßigt"
      },
      {
        "symbol": "kostenlos",
        "reading": "/ˈkɔstn̩loːs/",
        "meaning": "Gratis tanpa biaya",
        "mnemonic": "Akhiran '-los' berarti 'tanpa' ('Kosten' + '-los' = bebas biaya).",
        "speakText": "kostenlos"
      },
      {
        "symbol": "die Veranstaltung",
        "reading": "/diː fɛɐ̯ˈanʃtaltʊŋ/",
        "meaning": "Acara / kegiatan",
        "mnemonic": "Istilah resmi untuk seminar, pameran, konser, maupun acara komunitas.",
        "speakText": "die Veranstaltung"
      },
      {
        "symbol": "der Bericht / die Anmeldung",
        "reading": "/deːɐ̯ bəˈʁɪçt | diː ˈanmɛldʊŋ/",
        "meaning": "Laporan / pendaftaran acara",
        "mnemonic": "Dua kosakata inti papan informasi kampus dan kerja ('vor der Veranstaltung' = sebelum acara dimulai).",
        "speakText": "der Bericht, die Anmeldung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-009",
      "title": "Tanya Informasi dengan Lebih Sopan",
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
    "headline": "Tanya Informasi dengan Lebih Sopan",
    "subtitle": "Pelajari cara menyusun pertanyaan tidak langsung memakai ob (apakah) dan kata tanya seperti wo atau wann dengan kata kerja di akhir.",
    "items": [
      {
        "symbol": "Wissen Sie, ob...?",
        "reading": "/ˈvɪsn̩ ziː ɔp/",
        "meaning": "Apakah Anda tahu apakah...?",
        "mnemonic": "Pertanyaan Ya/Tidak yang diselipkan ke kalimat sopan wajib memakai 'ob' (bukan 'wenn'!), lalu kata kerjanya pindah ke paling akhir.",
        "speakText": "Wissen Sie, ob das Museum heute geöffnet hat?",
        "speakMode": "example"
      },
      {
        "symbol": "..., wann der ICE abfährt?",
        "reading": "/van deːɐ̯ iːtseːˈʔeː ˈapfɛːɐ̯t/",
        "meaning": "...kapan kereta ICE berangkat?",
        "mnemonic": "Setelah kata tanya 'wann', kata kerja terpisah ('abfahren') kembali menyatu utuh menjadi 'abfährt' di posisi akhir.",
        "speakText": "Können Sie mir sagen, wann der nächste ICE abfährt?",
        "speakMode": "example"
      },
      {
        "symbol": "..., wo der Eingang ist",
        "reading": "/voː deːɐ̯ ˈaɪ̯nɡaŋ ɪst/",
        "meaning": "...di mana pintu masuknya berada",
        "mnemonic": "Jangan tulis 'wo ist der Eingang'; di akhir anak kalimat tanya, 'ist' selalu menunggu di paling belakang.",
        "speakText": "Ich weiß nicht, wo der Eingang zum Hörsaal ist.",
        "speakMode": "example"
      },
      {
        "symbol": "..., wie viel der Eintritt kostet?",
        "reading": "/viː fiːl deːɐ̯ ˈaɪ̯ntʁɪt ˈkɔstət/",
        "meaning": "...berapa harga tiket masuknya?",
        "mnemonic": "Pasangan 'wie viel' (berapa) dan 'wie lange' (berapa lama) menjaga subjek dulu, barulah 'kostet' atau 'dauert' di akhir.",
        "speakText": "Könnten Sie mir sagen, wie viel der Eintritt kostet?",
        "speakMode": "example"
      },
      {
        "symbol": "Könnten Sie mir sagen, ob...?",
        "reading": "/ˈkœntn̩ ziː miːɐ̯ ˈzaːɡn̩ ɔp/",
        "meaning": "Bisakah Anda memberi tahu saya apakah...?",
        "mnemonic": "Pembuka super sopan di Jerman saat bertanya kepada petugas loket atau orang baru di jalan.",
        "speakText": "Könnten Sie mir sagen, ob der Bus zum Bahnhof fährt?",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-009",
      "title": "Tanya Informasi dengan Lebih Sopan",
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
    "headline": "Tanya Rute & Tarif di Loket",
    "subtitle": "Praktikkan kalimat bertanya sopan tentang peron kereta, pemandu tur, toilet umum, dan diskon pelajar.",
    "items": [
      {
        "symbol": "auf welchem Gleis der Zug ankommt",
        "reading": "/aʊ̯f ˈvɛlçəm ɡlaɪ̯s deːɐ̯ tsuːk ˈankɔmt/",
        "meaning": "di peron mana kereta tersebut tiba",
        "mnemonic": "Jika kata tanya diawali preposisi ('auf welchem Gleis'), seluruh frasa tetap utuh di depan dan kata kerja ('ankommt') di akhir.",
        "speakText": "Ich weiß noch nicht, auf welchem Gleis der Zug ankommt.",
        "speakMode": "example"
      },
      {
        "symbol": "Wissen Sie, wer die Führung leitet?",
        "reading": "/ˈvɪsn̩ ziː veːɐ̯ diː ˈfyːʁʊŋ ˈlaɪ̯tət/",
        "meaning": "Apakah Anda tahu siapa yang memandu tur?",
        "mnemonic": "Gunakan 'wer' saat menanyakan subjek orang ('siapa yang memimpin...'), bukan 'was' atau 'wen'.",
        "speakText": "Wissen Sie zufällig, wer die Führung leitet?",
        "speakMode": "example"
      },
      {
        "symbol": "wo hier die Toilette ist?",
        "reading": "/voː hiːɐ̯ diː to̯aˈlɛtə ɪst/",
        "meaning": "di mana letak toilet di sini?",
        "mnemonic": "Kalimat penyelamat di tempat umum: 'Entschuldigung, können Sie mir sagen, wo hier die Toilette ist?'.",
        "speakText": "Können Sie mir sagen, wo hier die Toilette ist?",
        "speakMode": "example"
      },
      {
        "symbol": "Darf ich fragen, ob es... gibt?",
        "reading": "/daʁf ɪç ˈfʁaːɡn̩ ɔp ɛs ɡiːpt/",
        "meaning": "Boleh saya bertanya apakah ada...?",
        "mnemonic": "Cara halus menanyakan potongan tarif mahasiswa ('eine Ermäßigung für Studierende') di loket tiket.",
        "speakText": "Darf ich fragen, ob es eine Ermäßigung gibt?",
        "speakMode": "example"
      },
      {
        "symbol": "empfehlen",
        "reading": "/ɛmˈpfeːlən/",
        "meaning": "merekomendasikan / menyarankan",
        "mnemonic": "Perhatikan perubahan vokal khusus untuk 'du/er/sie': 'ich empfehle', tetapi 'er empfiehlt'.",
        "speakText": "Welches Café können Sie mir empfehlen?",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-009",
      "title": "Tanya Informasi dengan Lebih Sopan",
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
    "headline": "Rangkai Alasan, Kontras & Urutan Ide",
    "subtitle": "Kuasai penghubung deshalb, trotzdem, außerdem, serta penanda urutan zuerst dan danach.",
    "items": [
      {
        "symbol": "deshalb",
        "reading": "/ˈdɛshalp/",
        "meaning": "oleh karena itu (kata kerja langsung menyusul)",
        "mnemonic": "Menyatakan akibat logis di awal klausa kedua dan langsung diikuti kata kerja ('deshalb musste ich...' / 'deshalb bleibt er...').",
        "speakText": "Er ist krank, deshalb bleibt er zu Hause.",
        "speakMode": "example"
      },
      {
        "symbol": "trotzdem",
        "reading": "/ˈtʁɔtsdeːm/",
        "meaning": "meskipun demikian (hasil berlawanan)",
        "mnemonic": "Sama seperti 'deshalb', setelah 'Trotzdem' kata kerja berdiri tepat di belakangnya ('Trotzdem fahren viele Leute Rad').",
        "speakText": "Es regnet. Trotzdem fahren wir Rad.",
        "speakMode": "example"
      },
      {
        "symbol": "außerdem",
        "reading": "/ˈaʊ̯sɐdeːm/",
        "meaning": "selain itu (menambah informasi)",
        "mnemonic": "Huruf 'ß' dibaca 's' tajam. Memperkaya paragraf dan argumen sambil menempatkan kata kerja tepat sesudahnya ('außerdem liegt sie...').",
        "speakText": "Die Wohnung ist ruhig, außerdem liegt sie zentral.",
        "speakMode": "example"
      },
      {
        "symbol": "zuerst ... und danach",
        "reading": "/tsuˈeːɐ̯st ... ʊnt daˈnaːx/",
        "meaning": "pertama-tama ... lalu setelah itu",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Sangat efektif untuk menceritakan urutan langkah harian secara runtut.",
        "speakText": "Zuerst melde ich mich an, danach eröffne ich ein Konto.",
        "speakMode": "example"
      },
      {
        "symbol": "schließlich",
        "reading": "/ˈʃliːslɪç/",
        "meaning": "akhirnya / pada akhirnya",
        "mnemonic": "Huruf 'ß' dibaca 's' tajam. Dipakai sebagai penutup rangkaian urutan kejadian atau cerita.",
        "speakText": "Schließlich haben wir eine gute Lösung gefunden.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-010",
      "title": "Rujuk Benda & Topik Pakai da-/wo-",
      "formula": "[Verb] + [Preposisi Tetap] | Benda: da(r)+Präp • Tanya benda: wo(r)+Präp",
      "formulaReading": "warten auf • sich freuen über • Worauf wartest du? Darauf!",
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
    "contrastiveTip": "Hindari 'Ich warte für den Bus seit zehn Minuten.'; bentuk baku Jerman adalah 'Ich warte seit zehn Minuten auf den Bus.' — Kata 'warten' selalu berpasangan dengan 'auf' ('auf den Bus')."
  },
  "de-a2-u10-pola-kalimat": {
    "headline": "Rujuk Benda & Topik Pakai da-/wo-",
    "subtitle": "Pelajari kapan memakai darauf, darüber, wofür untuk benda vs. auf ihn untuk orang.",
    "items": [
      {
        "symbol": "darauf",
        "reading": "/daˈʁaʊ̯f/",
        "meaning": "atas hal itu / menunggunya (benda)",
        "mnemonic": "Untuk menggantikan BENDA setelah 'auf' (mis. 'auf die Antwort'), gabungkan 'da + r + auf = darauf' (sisipkan '-r-' sebelum huruf vokal!).",
        "speakText": "Ich warte wirklich dringend darauf.",
        "speakMode": "example"
      },
      {
        "symbol": "daran / darüber / dafür",
        "reading": "/daˈʁan | daˈʁyːbɐ | daˈfyːɐ̯/",
        "meaning": "akan hal itu / atas itu / untuk itu (benda)",
        "mnemonic": "'denken an → daran', 'sich freuen über → darüber', 'danken für → dafür' (tanpa '-r-' karena 'für' dimulai konsonan!).",
        "speakText": "Vielen Dank dafür! Das ist sehr hilfreich.",
        "speakMode": "example"
      },
      {
        "symbol": "Wofür? / Worüber?",
        "reading": "/voˈfyːɐ̯ | voˈʁyːbɐ/",
        "meaning": "Untuk apa? / Tentang apa? (topik/benda)",
        "mnemonic": "Bahasa Jerman standar menanyakan topik/benda dengan 'wo(r)- + preposisi' ('Wofür interessieren Sie sich?'), bukan 'Für was?'.",
        "speakText": "Worüber habt ihr so lange gesprochen?",
        "speakMode": "example"
      },
      {
        "symbol": "Wovor?",
        "reading": "/voˈfoːɐ̯/",
        "meaning": "Khawatir / takut terhadap apa? (benda)",
        "mnemonic": "Untuk preposisi berawalan konsonan seperti 'vor' ('Angst haben vor'), langsung tempelkan 'wo' tanpa '-r-'.",
        "speakText": "Wovor hast du denn Angst?",
        "speakMode": "example"
      },
      {
        "symbol": "auf ihn / auf sie (Orang!)",
        "reading": "/aʊ̯f iːn | aʊ̯f ziː/",
        "meaning": "menunggunya (khusus merujuk ORANG)",
        "mnemonic": "Jebakan besar A2: 'da(r)- / wo(r)-' HANYA untuk benda/kejadian! Untuk orang (mis. saudara laki-laki), wajib pakai preposisi + kata ganti orang ('auf ihn').",
        "speakText": "Ich warte schon am Gleis auf ihn.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-010",
      "title": "Rujuk Benda & Topik Pakai da-/wo-",
      "formula": "[Verb] + [Preposisi Tetap] | Benda: da(r)+Präp • Tanya benda: wo(r)+Präp",
      "formulaReading": "warten auf • sich freuen über • Worauf wartest du? Darauf!",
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
    "contrastiveTip": "Hindari 'Ich warte für den Bus seit zehn Minuten.'; bentuk baku Jerman adalah 'Ich warte seit zehn Minuten auf den Bus.' — Kata 'warten' selalu berpasangan dengan 'auf' ('auf den Bus')."
  },
  "de-a2-u10-menyimak-bicara": {
    "headline": "Bedakan Benda vs. Orang Saat Ngobrol",
    "subtitle": "Praktikkan Womit, Worauf, Mit wem, dan ungkapan setuju dafür atau menolak terhadap rencana.",
    "items": [
      {
        "symbol": "Womit fangen wir an?",
        "reading": "/voˈmɪt ˈfaŋən viːɐ̯ an/",
        "meaning": "Dengan apa kita mulai? (benda/tugas)",
        "mnemonic": "Pasangan 'anfangen mit' membentuk kata tanya benda 'Womit?' — awalan 'an' tetap berdiri di paling akhir.",
        "speakText": "Womit fangen wir heute an?",
        "speakMode": "example"
      },
      {
        "symbol": "Mit wem hast du gesprochen?",
        "reading": "/mɪt veːm hast duː ɡəˈʃpʁɔxn̩/",
        "meaning": "Dengan siapa kamu berbicara? (ORANG!)",
        "mnemonic": "Jangan pernah pakai 'Womit?' untuk orang! Gunakan 'Mit wem?' (setelah 'mit') atau 'Auf wen?' / 'Für wen?'.",
        "speakText": "Mit wem hast du gestern gesprochen?",
        "speakMode": "example"
      },
      {
        "symbol": "davon träumen",
        "reading": "/daˈfɔn ˈtʁɔɪ̯mən/",
        "meaning": "bermimpi untuk melakukan hal itu",
        "mnemonic": "'träumen von' memakai pengganti 'davon', terutama saat menyambung ke klausa '..., eine Reise zu machen'.",
        "speakText": "Ich träume schon lange davon.",
        "speakMode": "example"
      },
      {
        "symbol": "sich darauf vorbereiten",
        "reading": "/zɪç daˈʁaʊ̯f ˈfoːɐ̯bəʁaɪ̯tn̩/",
        "meaning": "mempersiapkan diri menghadapinya",
        "mnemonic": "Dalam 'sich vorbereiten auf', 'darauf' menggantikan ujian/acara sedangkan 'vor' menutup di belakang kalimat.",
        "speakText": "Wir bereiten uns intensiv darauf vor.",
        "speakMode": "example"
      },
      {
        "symbol": "Ich bin dafür!",
        "reading": "/ɪç bɪn daˈfyːɐ̯/",
        "meaning": "Saya setuju / mendukung rencana itu!",
        "mnemonic": "Frasa singkat siap pakai untuk menyatakan setuju ('dafür sein') atau menentang ide ('dagegen sein').",
        "speakText": "Ich bin auf jeden Fall dafür!",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-A2-010",
      "title": "Rujuk Benda & Topik Pakai da-/wo-",
      "formula": "[Verb] + [Preposisi Tetap] | Benda: da(r)+Präp • Tanya benda: wo(r)+Präp",
      "formulaReading": "warten auf • sich freuen über • Worauf wartest du? Darauf!",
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
    "contrastiveTip": "Hindari 'Ich warte für den Bus seit zehn Minuten.'; bentuk baku Jerman adalah 'Ich warte seit zehn Minuten auf den Bus.' — Kata 'warten' selalu berpasangan dengan 'auf' ('auf den Bus')."
  },
  "de-b1-u1-kosakata": {
    "headline": "Kelola Rekening, Sperrkonto & Transfer",
    "subtitle": "Pelajari istilah rekening bank di Jerman, Sperrkonto syarat visa, transfer rutin, hingga biaya administrasi sebelum berlatih.",
    "items": [
      {
        "symbol": "das Girokonto",
        "reading": "/das ˈʒiːʁoˌkɔnto/",
        "meaning": "Rekening koran harian",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Dipakai untuk transaksi gaji, sewa, dan belanja harian di Jerman.",
        "speakText": "das Girokonto"
      },
      {
        "symbol": "das Sperrkonto",
        "reading": "/das ˈʃpɛʁkɔnto/",
        "meaning": "Rekening terblokir (syarat visa)",
        "mnemonic": "Artikel netral 'das' — wajib dibuka mahasiswa internasional sebelum tiba di Jerman dengan batas pencairan bulanan.",
        "speakText": "das Sperrkonto"
      },
      {
        "symbol": "die Überweisung",
        "reading": "/diː yːbɐˈvaɪ̯zʊŋ/",
        "meaning": "Transfer bank",
        "mnemonic": "Artikel feminin 'die' — latih vokal 'ü' (bibir bulat 'u', ucapkan 'i'). Dipakai untuk kirim dana SEPA antarekening.",
        "speakText": "die Überweisung"
      },
      {
        "symbol": "der Dauerauftrag",
        "reading": "/deːɐ̯ ˈdaʊ̯ɐʔaʊ̯fˌtʁaːk/",
        "meaning": "Perintah transfer rutin otomatis",
        "mnemonic": "Artikel maskulin 'der' (jadi 'den' saat objek Akkusativ). Mengirim nominal tetap otomatis setiap tanggal gajian atau bayar sewa.",
        "speakText": "der Dauerauftrag"
      },
      {
        "symbol": "der Kontoauszug",
        "reading": "/deːɐ̯ ˈkɔntoʔaʊ̯sˌtsuːk/",
        "meaning": "Rekening koran / mutasi saldo",
        "mnemonic": "Artikel maskulin 'der' — dokumen cetak atau PDF berisi catatan seluruh dana masuk dan keluar.",
        "speakText": "der Kontoauszug"
      },
      {
        "symbol": "die Gebühr",
        "reading": "/diː ɡəˈbyːɐ̯/",
        "meaning": "Biaya administrasi / tarif",
        "mnemonic": "Artikel feminin 'die' — latih vokal 'ü'. Sering muncul sebagai 'Kontoführungsgebühr' atau biaya kartu di bank Jerman.",
        "speakText": "die Gebühr"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-001",
      "title": "Jelaskan Benda & Orang Secara Rinci",
      "formula": "[Kata Benda], + [der/die/das/dem/denen/dessen] + ... + [Verb di Akhir]",
      "formulaReading": "Der Kollege, dem ich geholfen habe, kommt aus Köln.",
      "explanation": "Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti penghubung yang sesuai gender dan perannya di anak kalimat.",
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
    "contrastiveTip": "Hindari 'Das ist die Stadt, in die ich seit zwei Jahren wohne.'; bentuk baku Jerman adalah 'Das ist die Stadt, in der ich seit zwei Jahren wohne.' — 'wohnen in' menunjukkan lokasi diam sehingga 'die Stadt' berubah menjadi 'in der'."
  },
  "de-b1-u1-pola-kalimat": {
    "headline": "Jelaskan Benda & Orang Secara Rinci",
    "subtitle": "Kuasai pemilihan kata ganti relatif (der, den, dem, denen, deren, was) sesuai peran subjek, objek, dan kepemilikan dalam anak kalimat.",
    "items": [
      {
        "symbol": "der uns geholfen hat",
        "reading": "/deːɐ̯ ʊns ɡəˈhɔlfn̩ hat/",
        "meaning": "yang telah membantu kami (subjek maskulin)",
        "mnemonic": "Pada 'Der Berater, der uns geholfen hat', kata gantinya berperan sebagai subjek di anak kalimat — maskulin tunggal memakai 'der'.",
        "speakText": "Der Bankberater, der uns gestern geholfen hat",
        "speakMode": "example"
      },
      {
        "symbol": "den ich heruntergeladen habe",
        "reading": "/deːn ɪç hɛˈʁʊntɐɡəˌlaːdn̩ ˈhaːbə/",
        "meaning": "yang sudah saya unduh (objek maskulin)",
        "mnemonic": "'der Kontoauszug' maskulin menjadi 'den' karena menjadi objek langsung dari 'herunterladen' di anak kalimat.",
        "speakText": "Der Kontoauszug, den ich heruntergeladen habe",
        "speakMode": "example"
      },
      {
        "symbol": "mit denen ich gereist bin",
        "reading": "/mɪt ˈdeːnən ɪç ɡəˈʁaɪ̯st bɪn/",
        "meaning": "yang bersama mereka saya bepergian (jamak + mit)",
        "mnemonic": "Sesudah 'mit' (atau preposisi penerima lain) untuk bentuk jamak, kata ganti relatif selalu memakai 'denen' (bukan 'die').",
        "speakText": "Die Freunde, mit denen ich gereist bin",
        "speakMode": "example"
      },
      {
        "symbol": "die Kundin, deren Karte fehlt",
        "reading": "/diː ˈkʊndɪn ˈdeːʁən ˈkaʁtə feːlt/",
        "meaning": "nasabah yang kartunya hilang (kepemilikan)",
        "mnemonic": "Untuk menyatakan milik '...-nya', maskulin/netral memakai 'dessen', sedangkan feminin/jamak memakai 'deren'.",
        "speakText": "Die Kundin, deren Karte verloren ging",
        "speakMode": "example"
      },
      {
        "symbol": "das Einzige, was mich stört",
        "reading": "/das ˈaɪ̯ntsɪɡə vas mɪç ʃtøːɐ̯t/",
        "meaning": "satu-satunya hal yang menggangguku (rujukan umum)",
        "mnemonic": "Setelah kata umum seperti 'alles', 'etwas', atau 'das Einzige', gunakan 'was' (bukan 'das').",
        "speakText": "Das ist das Einzige, was mich stört",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-001",
      "title": "Jelaskan Benda & Orang Secara Rinci",
      "formula": "[Kata Benda], + [der/die/das/dem/denen/dessen] + ... + [Verb di Akhir]",
      "formulaReading": "Der Kollege, dem ich geholfen habe, kommt aus Köln.",
      "explanation": "Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti penghubung yang sesuai gender dan perannya di anak kalimat.",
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
    "contrastiveTip": "Hindari 'Das ist die Stadt, in die ich seit zwei Jahren wohne.'; bentuk baku Jerman adalah 'Das ist die Stadt, in der ich seit zwei Jahren wohne.' — 'wohnen in' menunjukkan lokasi diam sehingga 'die Stadt' berubah menjadi 'in der'."
  },
  "de-b1-u1-menyimak-bicara": {
    "headline": "Buka Rekening & Urus Masalah Bank",
    "subtitle": "Latih kosakata verba transaksi harian — menabung, tarik tunai, transfer, hingga putus kontrak — sebelum menyimak dialog bank Jerman.",
    "items": [
      {
        "symbol": "der Beitrag",
        "reading": "/deːɐ̯ ˈbaɪ̯tʁaːk/",
        "meaning": "Iuran bulanan (mis. Rundfunkbeitrag)",
        "mnemonic": "Artikel maskulin 'der' (jadi 'den' saat objek). Diftong 'ei' dibaca 'ai'. Wajib dipahami untuk tagihan penyiaran Jerman.",
        "speakText": "der Beitrag"
      },
      {
        "symbol": "die Steuer-ID",
        "reading": "/diː ˈʃtɔɪ̯ɐʔiːdeː/",
        "meaning": "Nomor identifikasi pajak",
        "mnemonic": "Artikel feminin 'die' — 'eu' dibaca 'oi'. Bank dan HRD Jerman selalu meminta Steuer-ID setelah lapor domisili.",
        "speakText": "die Steuer-ID"
      },
      {
        "symbol": "sparen",
        "reading": "/ˈʃpaːʁən/",
        "meaning": "Menabung / menghemat",
        "mnemonic": "Gabungan 'sp-' di awal kata dibaca 'syp-'. Verba penting saat membicarakan anggaran bulanan mahasiswa atau pekerja.",
        "speakText": "sparen"
      },
      {
        "symbol": "abheben",
        "reading": "/ˈapheːbn̩/",
        "meaning": "Menarik uang tunai",
        "mnemonic": "Verba terpisah ('ich hebe Geld ab'). Selalu dipakai saat mengambil uang tunai di ATM (Geldautomat).",
        "speakText": "abheben"
      },
      {
        "symbol": "überweisen",
        "reading": "/yːbɐˈvaɪ̯zn̩/",
        "meaning": "Mentransfer uang",
        "mnemonic": "Prefiks 'über-' pada kata kerja ini tidak dipisah ('ich überweise die Miete') — berbeda dengan kata kerja berawalan 'ab-'.",
        "speakText": "überweisen"
      },
      {
        "symbol": "kündigen",
        "reading": "/ˈkʏndɪɡn̩/",
        "meaning": "Mengakhiri kontrak / berhenti langganan",
        "mnemonic": "Latih vokal 'ü'. Dipakai untuk menutup rekening bank, keanggotaan gym, maupun kontrak apartemen.",
        "speakText": "kündigen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-001",
      "title": "Jelaskan Benda & Orang Secara Rinci",
      "formula": "[Kata Benda], + [der/die/das/dem/denen/dessen] + ... + [Verb di Akhir]",
      "formulaReading": "Der Kollege, dem ich geholfen habe, kommt aus Köln.",
      "explanation": "Menjelaskan kata benda secara rinci dalam satu kalimat padu menggunakan kata ganti penghubung yang sesuai gender dan perannya di anak kalimat.",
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
    "contrastiveTip": "Hindari 'Das ist die Stadt, in die ich seit zwei Jahren wohne.'; bentuk baku Jerman adalah 'Das ist die Stadt, in der ich seit zwei Jahren wohne.' — 'wohnen in' menunjukkan lokasi diam sehingga 'die Stadt' berubah menjadi 'in der'."
  },
  "de-b1-u2-kosakata": {
    "headline": "Bahas Budaya Kerja, Sosial & Lingkungan",
    "subtitle": "Kuasai istilah keseharian sosial di Jerman — waktu pulang kerja, pemilahan sampah, jam tenang, dan kegiatan relawan.",
    "items": [
      {
        "symbol": "der Feierabend",
        "reading": "/deːɐ̯ ˈfaɪ̯ɐʔaːbn̩t/",
        "meaning": "Waktu santai seusai jam kerja",
        "mnemonic": "Artikel maskulin 'der' — diftong 'ei' dibaca 'ai'. Di Jerman, batas tegas antara jam kerja dan 'Feierabend' sangat dijaga.",
        "speakText": "der Feierabend"
      },
      {
        "symbol": "die Mülltrennung",
        "reading": "/diː ˈmʏltʁɛnʊŋ/",
        "meaning": "Pemilahan sampah daur ulang",
        "mnemonic": "Artikel feminin 'die' — latih vokal 'ü'. Aturan pemilahan sampah rumah tangga (kertas, plastik, organik, kaca) wajib dipatuhi warga.",
        "speakText": "die Mülltrennung"
      },
      {
        "symbol": "die Ruhezeit",
        "reading": "/diː ˈʁuːətsaɪ̯t/",
        "meaning": "Jam tenang (malam & hari Minggu)",
        "mnemonic": "Artikel feminin 'die' — selama jam tenang malam atau hari Minggu, suara bising di apartemen harus dihindari.",
        "speakText": "die Ruhezeit"
      },
      {
        "symbol": "der Verein",
        "reading": "/deːɐ̯ fɛɐ̯ˈaɪ̯n/",
        "meaning": "Klub / perkumpulan sosial",
        "mnemonic": "Artikel maskulin 'der' — komunitas hobi, olahraga, atau budaya tempat warga Jerman aktif bersosialisasi.",
        "speakText": "der Verein"
      },
      {
        "symbol": "das Ehrenamt",
        "reading": "/das ˈeːʁənʔamt/",
        "meaning": "Kegiatan sukarela",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ sama. Dipakai saat membahas kerja relawan tanpa gaji untuk masyarakat.",
        "speakText": "das Ehrenamt"
      },
      {
        "symbol": "die Umwelt",
        "reading": "/diː ˈʊmvɛlt/",
        "meaning": "Lingkungan hidup",
        "mnemonic": "Artikel feminin 'die' — sering berpasangan dengan verba 'schützen' (melindungi lingkungan hidup).",
        "speakText": "die Umwelt"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-002",
      "title": "Nyatakan Tujuan, Pilihan & Rencana",
      "formula": "[Hauptsatz], + (um / ohne / statt) + ... + zu + [Infinitiv]",
      "formulaReading": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "explanation": "Menyatakan tujuan (um...zu), pengecualian tanpa melakukan sesuatu (ohne...zu), atau pilihan pengganti (statt...zu) saat subjek kedua klausa sama.",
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
    "headline": "Nyatakan Tujuan, Pilihan & Rencana",
    "subtitle": "Pahami cara menyusun 'um ... zu' (tujuan), 'damit' (subjek berbeda), 'ohne/statt ... zu', serta letak 'zu' di verba terpisah.",
    "items": [
      {
        "symbol": "um die Umwelt zu schützen",
        "reading": "/ʊm diː ˈʊmvɛlt tsu ˈʃʏtsn̩/",
        "meaning": "untuk melindungi lingkungan (subjek sama)",
        "mnemonic": "Jika subjek pelaku kedua klausa sama, gunakan 'um ... zu + bentuk dasar' dan letakkan objek sebelum 'zu schützen'.",
        "speakText": "um die Umwelt zu schützen"
      },
      {
        "symbol": "damit alle es verstehen",
        "reading": "/daˈmɪt ˈalə ɛs fɛɐ̯ˈʃteːən/",
        "meaning": "agar semua memahaminya (subjek berbeda)",
        "mnemonic": "Saat subjek klausa tujuan BERBEDA dari klausa pertama ('Ich spreche deutlich, damit der Praktikant ...'), wajib memakai 'damit' + kata kerja terkonjugasi di akhir.",
        "speakText": "Ich spreche deutlich, damit der neue Praktikant alles genau versteht.",
        "speakMode": "example"
      },
      {
        "symbol": "vor dem Wochenende einzukaufen",
        "reading": "/foːɐ̯ deːm ˈvɔxn̩ʔɛndə ˈaɪ̯ntsuˌkaʊ̯fn̩/",
        "meaning": "untuk berbelanja sebelum akhir pekan (verba terpisah)",
        "mnemonic": "Pada kata kerja terpisah seperti 'einkaufen', partikel 'zu' disisipkan di tengah antara awalan dan akar kata: 'ein-zu-kaufen'.",
        "speakText": "Vergiss nicht, vor dem Wochenende noch frisches Obst einzukaufen.",
        "speakMode": "example"
      },
      {
        "symbol": "ohne es verstanden zu haben",
        "reading": "/ˈoːnə ɛs fɛɐ̯ˈʃtandn̩ tsu ˈhaːbn̩/",
        "meaning": "tanpa benar-benar memahaminya",
        "mnemonic": "'ohne ... zu' menunjukkan suatu tindakan terjadi tanpa menyertakan tindakan pendampingnya.",
        "speakText": "ohne ihre Aufgaben wirklich verstanden zu haben",
        "speakMode": "example"
      },
      {
        "symbol": "Statt nur zu klagen",
        "reading": "/ʃtat nuːɐ̯ tsu ˈklaːɡn̩/",
        "meaning": "Alih-alih hanya mengeluh",
        "mnemonic": "'statt ... zu' dipakai untuk membandingkan opsi yang dipilih dibanding opsi yang tidak dilakukan ('Statt nur zu klagen, sollten wir handeln').",
        "speakText": "Statt nur zu klagen, sollten wir gemeinsam handeln.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-002",
      "title": "Nyatakan Tujuan, Pilihan & Rencana",
      "formula": "[Hauptsatz], + (um / ohne / statt) + ... + zu + [Infinitiv]",
      "formulaReading": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "explanation": "Menyatakan tujuan (um...zu), pengecualian tanpa melakukan sesuatu (ohne...zu), atau pilihan pengganti (statt...zu) saat subjek kedua klausa sama.",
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
    "headline": "Sampaikan Opini & Berdiskusi Santun",
    "subtitle": "Pelajari kata kerja argumentasi dan sikap sosial — berdiskusi, meyakinkan, dan tenggang rasa — untuk percakapan budaya B1.",
    "items": [
      {
        "symbol": "die Rücksicht",
        "reading": "/diː ˈʁʏkzɪçt/",
        "meaning": "Tenggang rasa / perhatian",
        "mnemonic": "Artikel feminin 'die' — latih vokal 'ü'. Frasa umum: 'Rücksicht auf die Nachbarn nehmen' (bertenggang rasa pada tetangga).",
        "speakText": "die Rücksicht"
      },
      {
        "symbol": "akzeptieren",
        "reading": "/aktsɛpˈtiːʁən/",
        "meaning": "Menerima / menghargai",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Dipakai saat menerima perbedaan pendapat atau kebiasaan hidup lain.",
        "speakText": "akzeptieren"
      },
      {
        "symbol": "diskutieren",
        "reading": "/dɪskuˈtiːʁən/",
        "meaning": "Berdiskusi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Berpasangan dengan 'über + Akkusativ' (berdiskusi mengenai suatu isu).",
        "speakText": "diskutieren"
      },
      {
        "symbol": "überzeugen",
        "reading": "/yːbɐˈtsɔɪ̯ɡn̩/",
        "meaning": "Meyakinkan",
        "mnemonic": "Latih vokal 'ü' dan diftong 'eu' ('oi'). Dipakai ketika argumen seseorang berhasil meyakinkan lawan bicara.",
        "speakText": "überzeugen"
      },
      {
        "symbol": "nachhaltig",
        "reading": "/ˈnaːxhaltɪç/",
        "meaning": "Berkelanjutan (ramah lingkungan)",
        "mnemonic": "Akhiran '-ig' dibaca lembut '-iç'. Kata kunci B1 untuk topik gaya hidup hijau dan energi ramah lingkungan.",
        "speakText": "nachhaltig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-002",
      "title": "Nyatakan Tujuan, Pilihan & Rencana",
      "formula": "[Hauptsatz], + (um / ohne / statt) + ... + zu + [Infinitiv]",
      "formulaReading": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "explanation": "Menyatakan tujuan (um...zu), pengecualian tanpa melakukan sesuatu (ohne...zu), atau pilihan pengganti (statt...zu) saat subjek kedua klausa sama.",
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
    "headline": "Atur Agenda Rapat, Notulen & Tim",
    "subtitle": "Pelajari istilah inti rapat kerja di Jerman — kerja Homeoffice, agenda, notulen, lini masa proyek, dan tanggung jawab tim.",
    "items": [
      {
        "symbol": "das Homeoffice",
        "reading": "/das ˈhoːmʔɔfɪs/",
        "meaning": "Kerja dari rumah (remote)",
        "mnemonic": "Artikel netral 'das' — frasa umum di kantor Jerman: 'im Homeoffice arbeiten' (bekerja jarak jauh dari rumah).",
        "speakText": "das Homeoffice"
      },
      {
        "symbol": "die Tagesordnung",
        "reading": "/diː ˈtaːɡəsʔɔʁdnʊŋ/",
        "meaning": "Agenda rapat",
        "mnemonic": "Artikel feminin 'die' — berisi daftar poin acara yang akan dibahas dan biasanya dikirim lebih dulu lewat email.",
        "speakText": "die Tagesordnung"
      },
      {
        "symbol": "das Protokoll",
        "reading": "/das pʁotoˈkɔl/",
        "meaning": "Notulen rapat",
        "mnemonic": "Artikel netral 'das' — catatan resmi jalannya rapat serta pembagian tindak lanjut ('das Protokoll schreiben').",
        "speakText": "das Protokoll"
      },
      {
        "symbol": "die Verantwortung",
        "reading": "/diː fɛɐ̯ˈantvɔʁtʊŋ/",
        "meaning": "Tanggung jawab",
        "mnemonic": "Artikel feminin 'die' — sering berpasangan dengan 'übernehmen für' (memikul tanggung jawab penuh atas suatu hal).",
        "speakText": "die Verantwortung"
      },
      {
        "symbol": "der Zeitplan",
        "reading": "/deːɐ̯ ˈtsaɪ̯tplaːn/",
        "meaning": "Jadwal / lini masa proyek",
        "mnemonic": "Artikel maskulin 'der' — ungkapan penting: 'im Zeitplan bleiben' (tetap sesuai jadwal) atau 'nach dem Zeitplan'.",
        "speakText": "der Zeitplan"
      },
      {
        "symbol": "die Zusammenarbeit",
        "reading": "/diː tsuˈzamənˌaʁbaɪ̯t/",
        "meaning": "Kerja sama tim",
        "mnemonic": "Artikel feminin 'die' — ungkapan penutup profesional: 'Vielen Dank für die sehr gute Zusammenarbeit!'",
        "speakText": "die Zusammenarbeit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-003",
      "title": "Soroti Proses & Hasil Kerja Objektif",
      "formula": "Kini: [werden] + ... + [Partizip II] | Lampau: [wurde/wurden] + ... + [Partizip II]",
      "formulaReading": "Der Antrag wird geprüft (/vɪʁt ɡəˈpʁyːft/) • Das Haus wurde gebaut.",
      "explanation": "Menyoroti proses atau hasil tindakan secara objektif dalam laporan kerja, prosedur resmi, dan notulen rapat.",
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
    "contrastiveTip": "Hindari 'Die E-Mail ist gestern von der Firma geschickt.'; bentuk baku Jerman adalah 'Die E-Mail wurde gestern von der Firma geschickt.' — Untuk menyatakan proses tindakan lampau dalam kalimat pasif, gunakan 'wurde + Partizip II'."
  },
  "de-b1-u3-pola-kalimat": {
    "headline": "Soroti Proses & Hasil Kerja Objektif",
    "subtitle": "Kuasai kalimat pasif waktu kini (werden), lampau (wurde), telah selesai (ist ... worden), dengan modal, serta penanda pelaku (vom).",
    "items": [
      {
        "symbol": "werden sorgfältig geprüft",
        "reading": "/ˈveːɐ̯dn̩ ˈzɔʁkfɛltɪç ɡəˈpʁyːft/",
        "meaning": "sedang / rutin diperiksa dengan cermat (pasif jamak)",
        "mnemonic": "Bentuk pasif waktu kini: 'werden' untuk subjek jamak ('Alle Bewerbungen werden geprüft'), sedangkan 'wird' untuk tunggal.",
        "speakText": "Alle Bewerbungen werden sorgfältig geprüft.",
        "speakMode": "example"
      },
      {
        "symbol": "wurde gestern verschickt",
        "reading": "/ˈvʊʁdə ˈɡɛstɐn fɛɐ̯ˈʃɪkt/",
        "meaning": "telah dikirimkan kemarin (pasif lampau)",
        "mnemonic": "Untuk peristiwa pasif di masa lalu, gunakan 'wurde' (tunggal) atau 'wurden' (jamak) + Partizip II di belakang.",
        "speakText": "Das Protokoll wurde gestern an alle verschickt.",
        "speakMode": "example"
      },
      {
        "symbol": "vom Teamleiter vorgestellt",
        "reading": "/fɔm ˈtiːmlaɪ̯tɐ ˈfoːɐ̯ɡəˌʃtɛlt/",
        "meaning": "dipresentasikan oleh ketua tim (pelaku orang)",
        "mnemonic": "Pelaku berupa ORANG atau lembaga dalam kalimat pasif menggunakan 'von + penerima' ('von dem' disingkat 'vom'), bukan 'durch'.",
        "speakText": "Der neue Zeitplan wird heute vom Teamleiter vorgestellt.",
        "speakMode": "example"
      },
      {
        "symbol": "muss fertiggestellt werden",
        "reading": "/mʊs ˈfɛɐ̯tɪçɡəˌʃtɛlt ˈveːɐ̯dn̩/",
        "meaning": "harus segera dirampungkan (pasif + modal)",
        "mnemonic": "Saat digabung kata kerja modal (muss, kann, soll), bentuk pasif menutup kalimat dengan urutan '[Partizip II] + werden'.",
        "speakText": "Dieser Bericht muss bis Freitag fertiggestellt werden.",
        "speakMode": "example"
      },
      {
        "symbol": "ist gefunden worden",
        "reading": "/ɪst ɡəˈfʊndn̩ ˈvɔʁdn̩/",
        "meaning": "telah berhasil ditemukan (pasif selesai)",
        "mnemonic": "Untuk tindakan pasif yang baru rampung dan relevan kini, gunakan 'ist/sind + Partizip II + worden' — wajib 'worden' TANPA awalan 'ge-'.",
        "speakText": "Eine gute Lösung ist vom Team gefunden worden.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-003",
      "title": "Soroti Proses & Hasil Kerja Objektif",
      "formula": "Kini: [werden] + ... + [Partizip II] | Lampau: [wurde/wurden] + ... + [Partizip II]",
      "formulaReading": "Der Antrag wird geprüft (/vɪʁt ɡəˈpʁyːft/) • Das Haus wurde gebaut.",
      "explanation": "Menyoroti proses atau hasil tindakan secara objektif dalam laporan kerja, prosedur resmi, dan notulen rapat.",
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
    "contrastiveTip": "Hindari 'Die E-Mail ist gestern von der Firma geschickt.'; bentuk baku Jerman adalah 'Die E-Mail wurde gestern von der Firma geschickt.' — Untuk menyatakan proses tindakan lampau dalam kalimat pasif, gunakan 'wurde + Partizip II'."
  },
  "de-b1-u3-menyimak-bicara": {
    "headline": "Koordinasi Rapat & Kerja Homeoffice",
    "subtitle": "Siapkan kata kerja kunci untuk menyepakati jadwal, mempresentasikan ide, mengklarifikasi masalah, dan melapor secara efisien.",
    "items": [
      {
        "symbol": "vereinbaren",
        "reading": "/fɛɐ̯ˈaɪ̯nbaːʁən/",
        "meaning": "Menyepakati (jadwal/kontrak)",
        "mnemonic": "Diftong 'ei' dibaca 'ai'. Verba terikat formal kantor untuk menyepakati janji atau ketentuan tim.",
        "speakText": "vereinbaren"
      },
      {
        "symbol": "organisieren",
        "reading": "/ɔʁɡaniˈziːʁən/",
        "meaning": "Mengorganisasi / mengatur",
        "mnemonic": "Akhiran '-ieren' tidak mendapat awalan 'ge-' di bentuk lampau ('organisiert', bukan 'georganisiert').",
        "speakText": "organisieren"
      },
      {
        "symbol": "präsentieren",
        "reading": "/pʁɛzɛnˈtiːʁən/",
        "meaning": "Mempresentasikan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka; sama seperti verba '-ieren' lain, bentuk lampaunya cukup 'präsentiert'.",
        "speakText": "präsentieren"
      },
      {
        "symbol": "klären",
        "reading": "/ˈklɛːʁən/",
        "meaning": "Mengklarifikasi / membereskan",
        "mnemonic": "Sering muncul di rapat bersama 'Fragen' atau 'Probleme' ('ein Problem klären').",
        "speakText": "klären"
      },
      {
        "symbol": "effizient",
        "reading": "/ɛfiˈtsi̯ɛnt/",
        "meaning": "Efisien",
        "mnemonic": "Kombinasi 'ie' berbunyi 'i' panjang. Dipakai untuk menilai kinerja kerja atau rapat ('sehr effizient arbeiten').",
        "speakText": "effizient"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-003",
      "title": "Soroti Proses & Hasil Kerja Objektif",
      "formula": "Kini: [werden] + ... + [Partizip II] | Lampau: [wurde/wurden] + ... + [Partizip II]",
      "formulaReading": "Der Antrag wird geprüft (/vɪʁt ɡəˈpʁyːft/) • Das Haus wurde gebaut.",
      "explanation": "Menyoroti proses atau hasil tindakan secara objektif dalam laporan kerja, prosedur resmi, dan notulen rapat.",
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
    "contrastiveTip": "Hindari 'Die E-Mail ist gestern von der Firma geschickt.'; bentuk baku Jerman adalah 'Die E-Mail wurde gestern von der Firma geschickt.' — Untuk menyatakan proses tindakan lampau dalam kalimat pasif, gunakan 'wurde + Partizip II'."
  },
  "de-b1-u4-kosakata": {
    "headline": "Siapkan Kualifikasi, Kontrak & Karier",
    "subtitle": "Pelajari istilah resmi dokumen HRD Jerman — kualifikasi, pelatihan lanjutan, kontrak kerja, masa pengunduran diri, dan surat referensi kerja.",
    "items": [
      {
        "symbol": "die Qualifikation",
        "reading": "/diː kvalifikaˈtsi̯oːn/",
        "meaning": "Kualifikasi",
        "mnemonic": "Artikel feminin 'die' — merujuk pada keahlian profesional dan ijazah yang dicantumkan dalam lamaran kerja Jerman.",
        "speakText": "die Qualifikation"
      },
      {
        "symbol": "die Weiterbildung",
        "reading": "/diː ˈvaɪ̯tɐbɪldʊŋ/",
        "meaning": "Pelatihan pengembangan profesional",
        "mnemonic": "Artikel feminin 'die' — sangat sering dibahas dalam wawancara karena banyak perusahaan Jerman mendanai kursus lanjutan karyawan.",
        "speakText": "die Weiterbildung"
      },
      {
        "symbol": "die Beförderung",
        "reading": "/diː bəˈfœʁdəʁʊŋ/",
        "meaning": "Promosi jabatan",
        "mnemonic": "Artikel feminin 'die' — latih vokal 'ö'. Dipakai saat membicarakan kenaikan jabatan atau jalur karier di perusahaan.",
        "speakText": "die Beförderung"
      },
      {
        "symbol": "der Arbeitsvertrag",
        "reading": "/deːɐ̯ ˈaʁbaɪ̯tsfɛɐ̯ˌtʁaːk/",
        "meaning": "Kontrak kerja",
        "mnemonic": "Artikel maskulin 'der' — dokumen legal utama sebelum mulai bekerja yang memuat gaji, jam kerja, serta masa percobaan.",
        "speakText": "der Arbeitsvertrag"
      },
      {
        "symbol": "die Kündigungsfrist",
        "reading": "/diː ˈkʏndɪɡʊŋsfʁɪst/",
        "meaning": "Masa pemberitahuan pengunduran diri",
        "mnemonic": "Artikel feminin 'die' — di Jerman umumnya 4 minggu atau 3 bulan sebelum berhenti kerja.",
        "speakText": "die Kündigungsfrist"
      },
      {
        "symbol": "das Arbeitszeugnis",
        "reading": "/das ˈaʁbaɪ̯tsˌtsɔɪ̯knɪs/",
        "meaning": "Surat penilaian kerja resmi",
        "mnemonic": "Artikel netral 'das' — dokumen wajib di Jerman yang diberikan perusahaan lama sebagai bukti rekam jejak kinerja Anda.",
        "speakText": "das Arbeitszeugnis"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-004",
      "title": "Sampaikan Alasan & Fakta yang Kontras",
      "formula": "obwohl (Anak Kalimat: Verb di akhir) | trotzdem / dennoch (Induk: Verb di Posisi 2)",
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
    "headline": "Sampaikan Alasan & Fakta yang Kontras",
    "subtitle": "Bedakan posisi kata kerja setelah 'obwohl' (di akhir klausa) vs. 'trotzdem' & 'dennoch' (langsung Posisi 2) saat berargumen.",
    "items": [
      {
        "symbol": "Obwohl ich neu hier bin",
        "reading": "/ɔpˈvoːl ɪç nɔɪ̯ hiːɐ̯ bɪn/",
        "meaning": "Meskipun saya masih baru di sini (verb di akhir)",
        "mnemonic": "'obwohl' membuka anak kalimat konsesif sehingga kata kerja terkonjugasi ('bin' / 'ist' / 'kann') wajib digeser ke paling akhir.",
        "speakText": "Obwohl ich erst kurz in Deutschland lebe, fühle ich mich wohl.",
        "speakMode": "example"
      },
      {
        "symbol": "trotzdem hat sie bestanden",
        "reading": "/ˈtʁɔtsdeːm hat ziː bəˈʃtandn̩/",
        "meaning": "meski begitu dia tetap lulus (inversi V2)",
        "mnemonic": "'trotzdem' menempati Posisi 1 kalimat kedua — langsung diikuti kata kerja ('hat') sebelum subjek ('sie').",
        "speakText": "Die Stelle war anspruchsvoll; trotzdem hat sie die Probezeit bestanden.",
        "speakMode": "example"
      },
      {
        "symbol": "obwohl er es noch üben muss",
        "reading": "/ɔpˈvoːl eːɐ̯ ɛs nɔx ˈyːbn̩ mʊs/",
        "meaning": "meski dia masih perlu berlatih (modal di ujung)",
        "mnemonic": "Saat ada kata kerja modal (kann, muss, will) di anak kalimat 'obwohl', modal terkonjugasi berdiri di posisi paling akhir.",
        "speakText": "obwohl er noch nicht perfekt Deutsch sprechen kann",
        "speakMode": "example"
      },
      {
        "symbol": "obwohl das Gehalt niedrig ist",
        "reading": "/ɔpˈvoːl das ɡəˈhalt ˈniːdʁɪç ɪst/",
        "meaning": "walaupun gajinya masih rendah (klausa di belakang)",
        "mnemonic": "'obwohl' bisa diletakkan di klausa kedua setelah koma; aturannya tetap sama yaitu menggeser kata kerja ('ist') ke ujung.",
        "speakText": "Mir macht der Job Spaß, obwohl das Gehalt noch niedrig ist.",
        "speakMode": "example"
      },
      {
        "symbol": "trotzdem bleiben wir ruhig",
        "reading": "/ˈtʁɔtsdeːm ˈblaɪ̯bn̩ viːɐ̯ ˈʁuːɪç/",
        "meaning": "meski demikian kita tetap tenang",
        "mnemonic": "Ingat rumus aman: setelah tanda titik koma (;) dan 'trotzdem', taruh kata kerja lebih dulu daripada subjek.",
        "speakText": "Unser Zeitplan ist sehr eng; trotzdem bleiben wir ruhig.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-004",
      "title": "Sampaikan Alasan & Fakta yang Kontras",
      "formula": "obwohl (Anak Kalimat: Verb di akhir) | trotzdem / dennoch (Induk: Verb di Posisi 2)",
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
    "headline": "Jawab Wawancara Kerja HRD Jerman",
    "subtitle": "Kuasai ungkapan kelebihan diri, pengalaman kerja, dan motivasi profesional untuk menjawab pertanyaan wawancara kerja.",
    "items": [
      {
        "symbol": "die Berufserfahrung",
        "reading": "/diː bəˈʁuːfsʔɛɐ̯ˌfaːʁʊŋ/",
        "meaning": "Pengalaman kerja",
        "mnemonic": "Artikel feminin 'die' — saat sesudah 'mit meiner großen ...', memakai bentuk akhiran '-en' (sebagai kata benda feminin).",
        "speakText": "die Berufserfahrung"
      },
      {
        "symbol": "die Herausforderung",
        "reading": "/diː hɛˈʁaʊ̯sfɔʁdəʁʊŋ/",
        "meaning": "Tantangan",
        "mnemonic": "Artikel feminin 'die' — sering dipakai saat menjelaskan tantangan proyek yang berhasil diselesaikan di depan HRD.",
        "speakText": "die Herausforderung"
      },
      {
        "symbol": "das Ziel",
        "reading": "/das tsiːl/",
        "meaning": "Tujuan / target karier",
        "mnemonic": "Artikel netral 'das' — kombinasi 'ie' dibaca 'i' panjang. Cocok untuk menjawab pertanyaan rencana karier jangka panjang.",
        "speakText": "das Ziel"
      },
      {
        "symbol": "erreichen",
        "reading": "/ɛɐ̯ˈʁaɪ̯çn̩/",
        "meaning": "Mencapai target",
        "mnemonic": "Diftong 'ei' dibaca 'ai'. Berpasangan alami dengan 'ein Ziel erreichen' (mencapai target).",
        "speakText": "erreichen"
      },
      {
        "symbol": "leiten",
        "reading": "/ˈlaɪ̯tn̩/",
        "meaning": "Memimpin / mengelola tim",
        "mnemonic": "Dipakai untuk memimpin rapat, proyek, atau tim ('ein Projekt leiten').",
        "speakText": "leiten"
      },
      {
        "symbol": "motiviert",
        "reading": "/motiˈviːɐ̯t/",
        "meaning": "Termotivasi tinggi",
        "mnemonic": "Kombinasi 'ie' berbunyi 'i' panjang. Kata sifat positif wajib dalam surat pengantar dan wawancara kerja.",
        "speakText": "motiviert"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-004",
      "title": "Sampaikan Alasan & Fakta yang Kontras",
      "formula": "obwohl (Anak Kalimat: Verb di akhir) | trotzdem / dennoch (Induk: Verb di Posisi 2)",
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
    "headline": "Baca Grafik, Rata-Rata & Tren Data",
    "subtitle": "Kuasai istilah inti analisis data dan presentasi Goethe B1 — grafik, statistik, nilai rata-rata, porsi, serta mayoritas dan minoritas.",
    "items": [
      {
        "symbol": "die Grafik",
        "reading": "/diː ˈɡʁaːfɪk/",
        "meaning": "Grafik / diagram",
        "mnemonic": "Artikel feminin 'die' — digunakan saat menunjuk diagram batang, lingkaran, atau garis pada slide presentasi.",
        "speakText": "die Grafik"
      },
      {
        "symbol": "die Statistik",
        "reading": "/diː ʃtaˈtɪstɪk/",
        "meaning": "Statistik",
        "mnemonic": "Artikel feminin 'die' — huruf awal 'st-' dibaca 'syt-'. Sering diikuti kata kerja 'zeigen' atau 'veranschaulichen'.",
        "speakText": "die Statistik"
      },
      {
        "symbol": "der Durchschnitt",
        "reading": "/deːɐ̯ ˈdʊʁçʃnɪt/",
        "meaning": "Rata-rata",
        "mnemonic": "Artikel maskulin 'der' — frasa penting presentasi: 'im Durchschnitt' (secara rata-rata).",
        "speakText": "der Durchschnitt"
      },
      {
        "symbol": "der Anteil",
        "reading": "/deːɐ̯ ˈantaɪ̯l/",
        "meaning": "Porsi / persentase bagian",
        "mnemonic": "Artikel maskulin 'der' — dipakai saat membahas proporsi ('der Anteil der Barzahlungen').",
        "speakText": "der Anteil"
      },
      {
        "symbol": "die Mehrheit",
        "reading": "/diː ˈmeːɐ̯haɪ̯t/",
        "meaning": "Mayoritas",
        "mnemonic": "Artikel feminin 'die' — akhiran '-heit' selalu bergender feminin dan menandai sebagian besar responden.",
        "speakText": "die Mehrheit"
      },
      {
        "symbol": "die Minderheit",
        "reading": "/diː ˈmɪndɐhaɪ̯t/",
        "meaning": "Minoritas",
        "mnemonic": "Artikel feminin 'die' — lawan kata dari 'die Mehrheit', menandai kelompok kecil dalam survei.",
        "speakText": "die Minderheit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-005",
      "title": "Urutkan Kejadian Lampau Secara Tepat",
      "formula": "nachdem + [hatte/war + Partizip II], + [Präteritum / Perfekt] | als (1x lampau)",
      "formulaReading": "Nachdem ich das Studium beendet hatte, zog ich nach Berlin.",
      "explanation": "Menandai mana kejadian lampau yang selesai lebih dahulu sebelum peristiwa berikutnya (nachdem), serta memilih 'als' vs 'immer wenn'.",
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
    "headline": "Urutkan Kejadian Lampau Secara Tepat",
    "subtitle": "Pelajari urutan waktu memakai 'nachdem' (sudah selesai lebih dulu), 'war ... abgereist', 'bevor', dan 'als' untuk kejadian tunggal lampau.",
    "items": [
      {
        "symbol": "Nachdem wir geprüft hatten",
        "reading": "/naːxˈdeːm viːɐ̯ ɡəˈpʁyːft ˈhatn̩/",
        "meaning": "Setelah kami selesai memeriksa (lebih awal)",
        "mnemonic": "Jika klausa utama berbentuk lampau ('begannen wir'), klausa 'nachdem' memakai 'hatte/hatten + Partizip II' untuk menandai aksi lebih dulu.",
        "speakText": "Nachdem wir alle Daten geprüft hatten, begannen wir mit der Präsentation.",
        "speakMode": "example"
      },
      {
        "symbol": "war schon abgereist",
        "reading": "/vaːɐ̯ ʃoːn ˈapɡəˌʁaɪ̯st/",
        "meaning": "sudah terlanjur berangkat (perpindahan)",
        "mnemonic": "Verba perpindahan atau perubahan kondisi (abreisen, einsteigen, gehen) di masa lalu memakai 'war/waren', bukan 'hatte/hatten'.",
        "speakText": "Als ich ankam, war der Gastredner schon abgereist.",
        "speakMode": "example"
      },
      {
        "symbol": "Bevor man Daten interpretiert",
        "reading": "/bəˈfoːɐ̯ man ˈdaːtn̩ ɪntɐpʁeˈtiːɐ̯t/",
        "meaning": "Sebelum menafsirkan data (verb di akhir)",
        "mnemonic": "'bevor' menjelaskan langkah yang harus dilakukan lebih dahulu sebelum aksi utama terjadi; kata kerjanya mundur ke ujung klausa.",
        "speakText": "Bevor man eine Statistik interpretiert, sollte man die Quelle prüfen.",
        "speakMode": "example"
      },
      {
        "symbol": "Als die Grafik erschien",
        "reading": "/als diː ˈɡʁaːfɪk ɛɐ̯ˈʃiːn/",
        "meaning": "Ketika grafik itu muncul (1x di masa lalu)",
        "mnemonic": "'als' hanya dipakai untuk momen atau fase masa lampau yang terjadi sekali, sedangkan kebiasaan berulang ('immer') memakai 'wenn'.",
        "speakText": "Als die Grafik erschien, nickten alle Teilnehmer.",
        "speakMode": "example"
      },
      {
        "symbol": "Während die Zahl stieg",
        "reading": "/ˈvɛːʁənt diː tsaːl ʃtiːk/",
        "meaning": "Sementara angkanya naik (dua hal paralel)",
        "mnemonic": "'während' membandingkan dua kejadian yang berjalan bersamaan atau saling kontras ('Sementara porsi tunai turun, ...').",
        "speakText": "Während die Barzahlungen sanken, stieg das mobile Bezahlen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-005",
      "title": "Urutkan Kejadian Lampau Secara Tepat",
      "formula": "nachdem + [hatte/war + Partizip II], + [Präteritum / Perfekt] | als (1x lampau)",
      "formulaReading": "Nachdem ich das Studium beendet hatte, zog ich nach Berlin.",
      "explanation": "Menandai mana kejadian lampau yang selesai lebih dahulu sebelum peristiwa berikutnya (nachdem), serta memilih 'als' vs 'immer wenn'.",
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
    "headline": "Paparkan Grafik & Jawab Tanya Audiens",
    "subtitle": "Pelajari kata kerja naik-turun tren angka serta frasa perbandingan 'im Vergleich zu' agar siap menyampaikan presentasi data.",
    "items": [
      {
        "symbol": "steigen",
        "reading": "/ˈʃtaɪ̯ɡn̩/",
        "meaning": "Meningkat / naik",
        "mnemonic": "Diftong 'ei' dibaca 'ai'. Untuk selisih persentase, wajib pakai preposisi 'um': 'um 15 Prozent gestiegen'.",
        "speakText": "steigen"
      },
      {
        "symbol": "sinken",
        "reading": "/ˈzɪŋkn̩/",
        "meaning": "Menurun / turun",
        "mnemonic": "Huruf 's' di awal diikuti vokal berbunyi 'z'. Bentuk lampau selesainya memakai 'ist gesunken'.",
        "speakText": "sinken"
      },
      {
        "symbol": "verdoppeln",
        "reading": "/fɛɐ̯ˈdɔpl̩n/",
        "meaning": "Berlipat ganda",
        "mnemonic": "Cocok untuk menyoroti lonjakan dua kali lipat pada diagram garis atau batang.",
        "speakText": "verdoppeln"
      },
      {
        "symbol": "bleiben",
        "reading": "/ˈblaɪ̯bn̩/",
        "meaning": "Tetap stabil / bertahan",
        "mnemonic": "Sering digabung kata sifat datar dalam statistik seperti 'stabil bleiben' atau 'konstant bleiben'.",
        "speakText": "bleiben"
      },
      {
        "symbol": "deutlich",
        "reading": "/ˈdɔɪ̯tlɪç/",
        "meaning": "Jelas / signifikan",
        "mnemonic": "Gabungan 'eu' dibaca 'oi'. Menegaskan perubahan yang mencolok pada grafik ('deutlich gestiegen').",
        "speakText": "deutlich"
      },
      {
        "symbol": "im Vergleich zu",
        "reading": "/ɪm fɛɐ̯ˈɡlaɪ̯ç tsu/",
        "meaning": "Dibandingkan dengan",
        "mnemonic": "Selalu berpasangan dengan bentuk penerima ('im Vergleich zum Vorjahr' = dibandingkan dengan tahun lalu).",
        "speakText": "im Vergleich zu"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-005",
      "title": "Urutkan Kejadian Lampau Secara Tepat",
      "formula": "nachdem + [hatte/war + Partizip II], + [Präteritum / Perfekt] | als (1x lampau)",
      "formulaReading": "Nachdem ich das Studium beendet hatte, zog ich nach Berlin.",
      "explanation": "Menandai mana kejadian lampau yang selesai lebih dahulu sebelum peristiwa berikutnya (nachdem), serta memilih 'als' vs 'immer wenn'.",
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
    "headline": "Ajukan, Setujui & Serahkan Berkas Kerja",
    "subtitle": "Pelajari kata kerja berawalan resmi di kampus dan kantor Jerman — mengajukan permohonan, menyerahkan berkas, menyetujui, hingga menuntaskan proyek.",
    "items": [
      {
        "symbol": "beantragen",
        "reading": "/bəˈantʁaːɡn̩/",
        "meaning": "Mengajukan permohonan (visa/beasiswa)",
        "mnemonic": "Prefiks 'be-' tidak dipisah ('ich beantrage ein Stipendium'). Dipakai untuk mengajukan beasiswa DAAD, visa, atau cuti resmi.",
        "speakText": "beantragen"
      },
      {
        "symbol": "einreichen",
        "reading": "/ˈaɪ̯nʁaɪ̯çn̩/",
        "meaning": "Menyerahkan / mengajukan dokumen",
        "mnemonic": "Prefiks 'ein-' terpisah ('ich reiche die Unterlagen ein'). Umum di kampus dan imigrasi Jerman untuk menyerahkan berkas sebelum tenggat.",
        "speakText": "einreichen"
      },
      {
        "symbol": "genehmigen",
        "reading": "/ɡəˈneːmɪɡn̩/",
        "meaning": "Menyetujui / mengesahkan",
        "mnemonic": "Prefiks 'ge-' tetap menyatu tanpa tambahan 'ge-' lagi di bentuk lampau ('hat genehmigt'). Lawan kata dari 'ablehnen'.",
        "speakText": "genehmigen"
      },
      {
        "symbol": "vorbereiten",
        "reading": "/ˈfoːɐ̯bəʁaɪ̯tn̩/",
        "meaning": "Mempersiapkan",
        "mnemonic": "Prefiks 'vor-' terpisah di akhir kalimat ('Unser Team bereitet den Workshop vor'). Diftong 'ei' dibaca 'ai'.",
        "speakText": "vorbereiten"
      },
      {
        "symbol": "durchführen",
        "reading": "/ˈdʊʁçfyːʁən/",
        "meaning": "Melaksanakan (proyek/survei)",
        "mnemonic": "Latih vokal 'ü'. Sering berpasangan dengan 'eine Umfrage durchführen' (melaksanakan survei) dan terpisah menjadi 'führt ... durch'.",
        "speakText": "durchführen"
      },
      {
        "symbol": "abschließen",
        "reading": "/ˈapʃliːsn̩/",
        "meaning": "Menyelesaikan / menutup kontrak",
        "mnemonic": "Prefiks 'ab-' terpisah dengan bentuk lampau 'hat abgeschlossen'. Dipakai saat menuntaskan proyek atau menandatangani kontrak.",
        "speakText": "abschließen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-006",
      "title": "Nyatakan Sebab, Kepemilikan & Tenggat",
      "formula": "Mask/Netral: des / eines (+ -(e)s di nomina) • Feminin/Jamak: der / einer",
      "formulaReading": "wegen des Wetters (/ˈveːɡn̩ dɛs ˈvɛtɐs/) • trotz der Verspätung",
      "explanation": "Menyatakan kepemilikan resmi dan merangkai preposisi utama seperti 'wegen', 'trotz', 'während', dan 'innerhalb' dengan bentuk kata benda yang baku.",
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
    "contrastiveTip": "Hindari 'Trotz dem schlechten Wetter gehen wir wandern.'; bentuk baku Jerman adalah 'Trotz des schlechten Wetters gehen wir wandern.' — Dalam tulisan resmi maupun ujian B1, 'trotz' dan 'wegen' menuntut bentuk kepemilikan ('des schlechten Wetters')."
  },
  "de-b1-u6-pola-kalimat": {
    "headline": "Nyatakan Sebab, Kepemilikan & Tenggat",
    "subtitle": "Pahami perubahan artikel (des, der, eines ...-s/-es) dan akhiran kata sifat '-en' setelah 'wegen', 'während', 'trotz', dan 'innerhalb'.",
    "items": [
      {
        "symbol": "wegen des starken Regens",
        "reading": "/ˈveːɡn̩ dɛs ˈʃtaʁkn̩ ˈʁeːɡn̩s/",
        "meaning": "karena hujan yang lebat (maskulin: des + -s)",
        "mnemonic": "'der Regen' (maskulin) setelah 'wegen' berubah menjadi 'des starken Regens': artikel 'des', kata sifat '-en', nomina mendapat '-s'.",
        "speakText": "Wegen des starken Regens hatte unser Zug Verspätung.",
        "speakMode": "example"
      },
      {
        "symbol": "während der schriftlichen Prüfung",
        "reading": "/ˈvɛːʁənt deːɐ̯ ˈʃʁɪftlɪçn̩ ˈpʁyːfʊŋ/",
        "meaning": "selama ujian tertulis berlangsung (feminin: der)",
        "mnemonic": "Untuk kata benda feminin seperti 'die Prüfung' maupun jamak, artikel berubah menjadi 'der / einer' dan kata sifat mendapat '-en'.",
        "speakText": "Während der schriftlichen Prüfung gilt Handyverbot.",
        "speakMode": "example"
      },
      {
        "symbol": "innerhalb eines Jahres",
        "reading": "/ˈɪnɐhalp ˈaɪ̯nəs ˈjaːʁəs/",
        "meaning": "dalam kurun waktu satu tahun (netral: -es)",
        "mnemonic": "Kata benda maskulin dan netral satu suku kata seperti 'das Jahr' atau 'der Tag' mendapat akhiran '-es' ('eines Jahres', 'des Tages').",
        "speakText": "Wir beenden das Projekt innerhalb eines Jahres.",
        "speakMode": "example"
      },
      {
        "symbol": "Trotz des schlechten Wetters",
        "reading": "/tʁɔts dɛs ˈʃlɛçtn̩ ˈvɛtɐs/",
        "meaning": "Meskipun cuacanya buruk (netral: des + -s)",
        "mnemonic": "'das Wetter' (netral) mengikuti aturan yang sama seperti maskulin: 'des schlechten Wetters'.",
        "speakText": "Trotz des schlechten Wetters sind wir pünktlich losgefahren.",
        "speakMode": "example"
      },
      {
        "symbol": "Das Büro der Direktorin",
        "reading": "/das byˈʁoː deːɐ̯ diˈʁɛktoːʁɪn/",
        "meaning": "Kantor milik ibu direktur (kepemilikan)",
        "mnemonic": "Hubungan kepemilikan dua kata benda menggunakan 'der' untuk pemilik feminin ('der Direktorin' — tanpa akhiran '-s').",
        "speakText": "Das Büro der Direktorin befindet sich im fünften Stock.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-006",
      "title": "Nyatakan Sebab, Kepemilikan & Tenggat",
      "formula": "Mask/Netral: des / eines (+ -(e)s di nomina) • Feminin/Jamak: der / einer",
      "formulaReading": "wegen des Wetters (/ˈveːɡn̩ dɛs ˈvɛtɐs/) • trotz der Verspätung",
      "explanation": "Menyatakan kepemilikan resmi dan merangkai preposisi utama seperti 'wegen', 'trotz', 'während', dan 'innerhalb' dengan bentuk kata benda yang baku.",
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
    "contrastiveTip": "Hindari 'Trotz dem schlechten Wetter gehen wir wandern.'; bentuk baku Jerman adalah 'Trotz des schlechten Wetters gehen wir wandern.' — Dalam tulisan resmi maupun ujian B1, 'trotz' dan 'wegen' menuntut bentuk kepemilikan ('des schlechten Wetters')."
  },
  "de-b1-u6-menyimak-bicara": {
    "headline": "Pahami Instruksi Resmi & Tenggat Kerja",
    "subtitle": "Lengkapi kosakata kata kerja evaluasi kerja — menghindari kesalahan, memperbaiki mutu, mendukung tim, hingga memeriksa ulang angka.",
    "items": [
      {
        "symbol": "überprüfen",
        "reading": "/yːbɐˈpʁyːfn̩/",
        "meaning": "Memeriksa / memverifikasi ulang",
        "mnemonic": "Prefiks 'über-' pada verba ini TAK terpisah ('ich überprüfe die Zahlen', bentuk lampau 'hat überprüft' tanpa 'ge-').",
        "speakText": "überprüfen"
      },
      {
        "symbol": "vermeiden",
        "reading": "/fɛɐ̯ˈmaɪ̯dn̩/",
        "meaning": "Menghindari (kesalahan)",
        "mnemonic": "Prefiks 'ver-' tak terpisah; diftong 'ei' dibaca 'ai'. Umum dipakai dalam frasa 'Fehler vermeiden'.",
        "speakText": "vermeiden"
      },
      {
        "symbol": "verbessern",
        "reading": "/fɛɐ̯ˈbɛsɐn/",
        "meaning": "Memperbaiki / meningkatkan",
        "mnemonic": "Prefiks 'ver-' selalu merubah kata sifat menjadi tindakan meningkat ('besser' → 'verbessern').",
        "speakText": "verbessern"
      },
      {
        "symbol": "unterstützen",
        "reading": "/ʊntɐˈʃtʏtsn̩/",
        "meaning": "Mendukung",
        "mnemonic": "Latih vokal 'ü'. Pada konteks bantuan kerja tim, 'unterstützen' dipakai secara tak terpisah ('ich unterstütze Sie').",
        "speakText": "unterstützen"
      },
      {
        "symbol": "berichten",
        "reading": "/bəˈʁɪçtn̩/",
        "meaning": "Melaporkan",
        "mnemonic": "Sering berpasangan dengan 'über + objek' untuk melaporkan perkembangan proyek atau kejadian resmi.",
        "speakText": "berichten"
      },
      {
        "symbol": "zusammenfassen",
        "reading": "/tsuˈzamənˌfasn̩/",
        "meaning": "Merangkum",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Prefiks terpisah ('Ich fasse die Ergebnisse zusammen').",
        "speakText": "zusammenfassen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-006",
      "title": "Nyatakan Sebab, Kepemilikan & Tenggat",
      "formula": "Mask/Netral: des / eines (+ -(e)s di nomina) • Feminin/Jamak: der / einer",
      "formulaReading": "wegen des Wetters (/ˈveːɡn̩ dɛs ˈvɛtɐs/) • trotz der Verspätung",
      "explanation": "Menyatakan kepemilikan resmi dan merangkai preposisi utama seperti 'wegen', 'trotz', 'während', dan 'innerhalb' dengan bentuk kata benda yang baku.",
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
    "contrastiveTip": "Hindari 'Trotz dem schlechten Wetter gehen wir wandern.'; bentuk baku Jerman adalah 'Trotz des schlechten Wetters gehen wir wandern.' — Dalam tulisan resmi maupun ujian B1, 'trotz' dan 'wegen' menuntut bentuk kepemilikan ('des schlechten Wetters')."
  },
  "de-b1-u7-kosakata": {
    "headline": "Pahami Idiom Rapat & Diskusi Kantor",
    "subtitle": "Pelajari ungkapan inti penutur asli Jerman dalam rapat — langsung ke inti masalah, memberi kabar, hingga menyatakan logis.",
    "items": [
      {
        "symbol": "auf den Punkt bringen",
        "reading": "/aʊ̯f deːn pʊŋkt ˈbʁɪŋən/",
        "meaning": "Menyampaikan tepat ke pokok masalah",
        "mnemonic": "Idiom populer di rapat kerja Jerman untuk memuji ringkasan yang langsung tepat sasaran.",
        "speakText": "auf den Punkt bringen"
      },
      {
        "symbol": "Bescheid wissen",
        "reading": "/bəˈʃaɪ̯t ˈvɪsn̩/",
        "meaning": "Sudah mengetahui / paham situasinya",
        "mnemonic": "'Bescheid wissen' = sudah terinformasi, sedangkan 'Bescheid geben/sagen' = memberi tahu kabar.",
        "speakText": "Bescheid wissen"
      },
      {
        "symbol": "Sinn ergeben",
        "reading": "/zɪn ɛɐ̯ˈɡeːbn̩/",
        "meaning": "Masuk akal / logis",
        "mnemonic": "Ungkapan baku untuk menilai ide yang logis ('Dieser Vorschlag ergibt wirklich Sinn').",
        "speakText": "Sinn ergeben"
      },
      {
        "symbol": "im Großen und Ganzen",
        "reading": "/ɪm ˈɡʁoːsn̩ ʊnt ˈɡantsn̩/",
        "meaning": "Secara garis besar",
        "mnemonic": "Huruf 'ß' dibaca 's' tajam. Sangat berguna untuk merangkum penilaian umum dalam diskusi atau rapat.",
        "speakText": "im Großen und Ganzen"
      },
      {
        "symbol": "auf dem Laufenden bleiben",
        "reading": "/aʊ̯f deːm ˈlaʊ̯fn̩dn̩ ˈblaɪ̯bn̩/",
        "meaning": "Tetap mengikuti perkembangan terbaru",
        "mnemonic": "Berarti selalu 'up-to-date' dengan berita terbaru atau perkembangan proyek tim.",
        "speakText": "auf dem Laufenden bleiben"
      },
      {
        "symbol": "im Blick behalten",
        "reading": "/ɪm blɪk bəˈhaltn̩/",
        "meaning": "Terus memantau / mengawasi",
        "mnemonic": "Sering digunakan bersama anggaran atau jadwal ('die Kosten im Blick behalten').",
        "speakText": "im Blick behalten"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-007",
      "title": "Timbang Pilihan, Koreksi & Perbandingan",
      "formula": "sowohl A als auch B • weder A noch B • nicht nur A, sondern auch B • je ..., desto ...",
      "formulaReading": "Ich spreche sowohl Englisch als auch Deutsch.",
      "explanation": "Menghubungkan dua gagasan sejajar, penyangkalan ganda, pilihan eksklusif, atau koreksi terstruktur agar argumen lebih tajam.",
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
    "contrastiveTip": "Hindari 'Ich habe weder Zeit noch kein Geld.'; bentuk baku Jerman adalah 'Ich habe weder Zeit noch Geld.' — 'weder ... noch' sudah menyangkal kedua unsur sehingga dilarang menambahkan 'kein' atau 'nicht'."
  },
  "de-b1-u7-pola-kalimat": {
    "headline": "Timbang Pilihan, Koreksi & Perbandingan",
    "subtitle": "Kuasai konjungsi berpasangan inti — 'sowohl ... als auch', 'weder ... noch', 'nicht nur ... sondern auch', 'entweder ... oder', dan 'je ... desto'.",
    "items": [
      {
        "symbol": "sowohl Zeit als auch Geld",
        "reading": "/zoˈvoːl tsaɪ̯t als aʊ̯x ɡɛlt/",
        "meaning": "baik waktu maupun uang (keduanya)",
        "mnemonic": "Pasangan tetapnya selalu 'sowohl ... als auch' (tanpa tanda koma sebelum 'als auch').",
        "speakText": "Das Büro bietet sowohl eine Küche als auch einen Garten.",
        "speakMode": "example"
      },
      {
        "symbol": "weder Zeit noch Lust",
        "reading": "/ˈveːdɐ tsaɪ̯t nɔx lʊst/",
        "meaning": "tidak punya waktu maupun keinginan",
        "mnemonic": "Menyangkal dua hal sekaligus ('weder ... noch ...') tanpa menambahkan kata negatif lain seperti 'nicht' atau 'kein'.",
        "speakText": "Leider habe ich heute weder Zeit noch Lust.",
        "speakMode": "example"
      },
      {
        "symbol": "nicht nur ... sondern auch ...",
        "reading": "/nɪçt nuːɐ̯ ˈzɔndɐn aʊ̯x/",
        "meaning": "bukan hanya ..., melainkan juga ...",
        "mnemonic": "Menekankan tambahan poin yang sering lebih berbobot; wajib memakai tanda koma sebelum 'sondern'.",
        "speakText": "Der Kurs ist nicht nur sehr lehrreich, sondern auch unterhaltsam.",
        "speakMode": "example"
      },
      {
        "symbol": "entweder ... oder ...",
        "reading": "/ˈɛntveːdɐ ˈoːdɐ/",
        "meaning": "antara ... atau ... (salah satu pilihan)",
        "mnemonic": "Menyajikan dua pilihan yang saling mengecualikan ('entweder digital hochladen oder per Post schicken').",
        "speakText": "Wir nehmen entweder den schnellen Zug oder ein Mietauto.",
        "speakMode": "example"
      },
      {
        "symbol": "Je mehr ..., desto sicherer ...",
        "reading": "/jeː meːɐ̯ ˈdɛsto ˈzɪçəʁɐ/",
        "meaning": "Semakin ..., semakin ... (berbanding lurus)",
        "mnemonic": "Pada bagian 'Je', kata kerja mundur ke akhir klausa; sesudah 'desto + sifat', kata kerja berdiri tepat di sebelah kata sifat ('desto sicherer wirst du').",
        "speakText": "Je mehr du sprichst, desto sicherer wirst du.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-007",
      "title": "Timbang Pilihan, Koreksi & Perbandingan",
      "formula": "sowohl A als auch B • weder A noch B • nicht nur A, sondern auch B • je ..., desto ...",
      "formulaReading": "Ich spreche sowohl Englisch als auch Deutsch.",
      "explanation": "Menghubungkan dua gagasan sejajar, penyangkalan ganda, pilihan eksklusif, atau koreksi terstruktur agar argumen lebih tajam.",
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
    "contrastiveTip": "Hindari 'Ich habe weder Zeit noch kein Geld.'; bentuk baku Jerman adalah 'Ich habe weder Zeit noch Geld.' — 'weder ... noch' sudah menyangkal kedua unsur sehingga dilarang menambahkan 'kein' atau 'nicht'."
  },
  "de-b1-u7-menyimak-bicara": {
    "headline": "Berdiskusi Pro-Kontra & Buat Kesimpulan",
    "subtitle": "Latih ungkapan opini dan penyeimbang sudut pandang — 'einerseits ... andererseits', 'zwar ... aber', dan 'meiner Meinung nach'.",
    "items": [
      {
        "symbol": "einerseits ... andererseits",
        "reading": "/ˈaɪ̯nɐzaɪ̯ts ˈandəʁɐzaɪ̯ts/",
        "meaning": "Di satu sisi ... di sisi lain",
        "mnemonic": "Tulang punggung diskusi pro-kontra: keduanya memicu kata kerja langsung setelah penandanya ('Einerseits ist ..., andererseits braucht man ...').",
        "speakText": "Einerseits ist es flexibel, andererseits braucht man Disziplin.",
        "speakMode": "example"
      },
      {
        "symbol": "zwar ..., aber ...",
        "reading": "/tsvaːɐ̯ ˈaːbɐ/",
        "meaning": "memang ..., tetapi ...",
        "mnemonic": "Mengakui satu kekurangan/fakta terlebih dahulu lalu menyeimbangkannya dengan keunggulan di klausa 'aber'.",
        "speakText": "Die Wohnung liegt zwar außerhalb, aber die Bahn fährt oft.",
        "speakMode": "example"
      },
      {
        "symbol": "im Grunde genommen",
        "reading": "/ɪm ˈɡʁʊndə ɡəˈnɔmən/",
        "meaning": "Pada dasarnya",
        "mnemonic": "Frasa alami saat merangkum inti pandangan pribadi dalam debat santun.",
        "speakText": "im Grunde genommen"
      },
      {
        "symbol": "ehrlich gesagt",
        "reading": "/ˈeːɐ̯lɪç ɡəˈzaːkt/",
        "meaning": "Sejujurnya",
        "mnemonic": "Penanda pembuka kalimat jujur (memicu inversi V2: 'Ehrlich gesagt finde ich ...').",
        "speakText": "ehrlich gesagt"
      },
      {
        "symbol": "meiner Meinung nach",
        "reading": "/ˈmaɪ̯nɐ ˈmaɪ̯nʊŋ naːx/",
        "meaning": "Menurut pendapat saya",
        "mnemonic": "Gunakan 'Meiner Meinung nach' — jangan menerjemahkan langsung menjadi 'in meiner Meinung'.",
        "speakText": "meiner Meinung nach"
      },
      {
        "symbol": "eine Rolle spielen",
        "reading": "/ˈaɪ̯nə ˈʁɔlə ˈʃpiːlən/",
        "meaning": "Memegang peranan penting",
        "mnemonic": "Ungkapan kunci esai B1 saat menjelaskan faktor yang sangat menentukan ('eine große Rolle spielen').",
        "speakText": "eine Rolle spielen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-007",
      "title": "Timbang Pilihan, Koreksi & Perbandingan",
      "formula": "sowohl A als auch B • weder A noch B • nicht nur A, sondern auch B • je ..., desto ...",
      "formulaReading": "Ich spreche sowohl Englisch als auch Deutsch.",
      "explanation": "Menghubungkan dua gagasan sejajar, penyangkalan ganda, pilihan eksklusif, atau koreksi terstruktur agar argumen lebih tajam.",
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
    "contrastiveTip": "Hindari 'Ich habe weder Zeit noch kein Geld.'; bentuk baku Jerman adalah 'Ich habe weder Zeit noch Geld.' — 'weder ... noch' sudah menyangkal kedua unsur sehingga dilarang menambahkan 'kein' atau 'nicht'."
  },
  "de-b1-u8-kosakata": {
    "headline": "Kuasai Pasangan Kata Kerja & Benda",
    "subtitle": "Hafalkan pasangan baku kata kerja dan kata benda Jerman — mengambil keputusan, mengajukan permohonan, bertenggang rasa, dan membuat janji.",
    "items": [
      {
        "symbol": "eine Entscheidung treffen",
        "reading": "/ˈaɪ̯nə ɛntˈʃaɪ̯dʊŋ ˈtʁɛfn̩/",
        "meaning": "Mengambil keputusan",
        "mnemonic": "Jangan memakai 'machen' untuk keputusan — pasangan baku Jerman wajib 'eine Entscheidung treffen'.",
        "speakText": "eine Entscheidung treffen"
      },
      {
        "symbol": "einen Antrag stellen",
        "reading": "/ˈaɪ̯nən ˈantʁaːk ˈʃtɛlən/",
        "meaning": "Mengajukan permohonan resmi",
        "mnemonic": "Baik permohonan ('Antrag') maupun pertanyaan ('Frage') selalu dipasangkan dengan 'stellen'.",
        "speakText": "einen Antrag stellen"
      },
      {
        "symbol": "Rücksicht nehmen auf",
        "reading": "/ˈʁʏkzɪçt ˈneːmən aʊ̯f/",
        "meaning": "Bertenggang rasa / mempertimbangkan",
        "mnemonic": "Latih vokal 'ü'. Berpasangan tetap dengan 'auf + objek' (mis. 'Rücksicht auf die Nachbarn nehmen').",
        "speakText": "Rücksicht nehmen auf"
      },
      {
        "symbol": "eine Frage stellen",
        "reading": "/ˈaɪ̯nə ˈfʁaːɡə ˈʃtɛlən/",
        "meaning": "Mengajukan pertanyaan",
        "mnemonic": "Hindari 'eine Frage fragen' — penutur asli selalu mengatakan 'eine Frage stellen'.",
        "speakText": "eine Frage stellen"
      },
      {
        "symbol": "einen Vorschlag machen",
        "reading": "/ˈaɪ̯nən ˈfoːɐ̯ʃlaːk ˈmaxn̩/",
        "meaning": "Memberikan usulan",
        "mnemonic": "'einen Vorschlag machen' (memberi usulan) berbeda dengan 'eine Entscheidung treffen' (memutuskan).",
        "speakText": "einen Vorschlag machen"
      },
      {
        "symbol": "einen Termin vereinbaren",
        "reading": "/ˈaɪ̯nən tɛʁˈmiːn fɛɐ̯ˈaɪ̯nbaːʁən/",
        "meaning": "Membuat janji temu resmi",
        "mnemonic": "Untuk konteks profesional atau kantor, 'einen Termin vereinbaren' terdengar lebih formal daripada 'machen'.",
        "speakText": "einen Termin vereinbaren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-008",
      "title": "Ungkapkan Harapan & Skenario Pengandaian",
      "formula": "Wenn + [Subjekt] + ... + [hätte / wäre / könnte], + [würde / hätte / wäre] + [Subjekt] + ...",
      "formulaReading": "Wenn ich mehr Zeit hätte, würde ich noch mehr lesen.",
      "explanation": "Mengungkapkan skenario pengandaian, harapan, saran santun, serta penyesalan atas hal yang tidak terjadi.",
      "examples": [
        {
          "jp": "Wenn wir ein größeres Budget hätten, könnten wir zwei Entwickler einstellen.",
          "reading": "/vɛn viːɐ̯ aɪ̯n ˈɡʁøːsəʁəs byˈdʒeː ˈhɛtn̩/",
          "id": "Seandainya kita punya anggaran lebih besar, kita bisa merekrut dua pengembang."
        },
        {
          "jp": "An deiner Stelle würde ich das Stipendium sofort beantragen.",
          "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvʏʁdə ɪç das ʃtiˈpɛndi̯ʊm zoˈfɔʁt bəˈantʁaːɡn̩/",
          "id": "Seandainya saya di posisimu, saya akan langsung mengajukan beasiswa itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich reich bin, würde ich eine Stiftung gründen.'; bentuk baku Jerman adalah 'Wenn ich reich wäre, würde ich eine Stiftung gründen.' — Kedua sisi pengandaian harus konsisten memakai bentuk pengandaian ('wäre' + 'würde gründen')."
  },
  "de-b1-u8-pola-kalimat": {
    "headline": "Ungkapkan Harapan & Skenario Pengandaian",
    "subtitle": "Kuasai bentuk pengandaian 'wäre', 'hätte', 'könnte', dan 'würde' untuk berandai-andai baik dengan maupun tanpa 'wenn'.",
    "items": [
      {
        "symbol": "Wenn ich mutiger wäre",
        "reading": "/vɛn ɪç ˈmuːtɪɡɐ ˈvɛːʁə/",
        "meaning": "Seandainya saya lebih berani (pengandaian sein)",
        "mnemonic": "Jangan memakai 'würde sein' — kata kerja 'sein' dalam pengandaian langsung berubah menjadi 'wäre / wärst / wären'.",
        "speakText": "Wenn ich jetzt mutiger wäre, würde ich mich sofort bewerben.",
        "speakMode": "example"
      },
      {
        "symbol": "Wenn wir mehr Budget hätten",
        "reading": "/vɛn viːɐ̯ meːɐ̯ byˈdʒeː ˈhɛtn̩/",
        "meaning": "Seandainya kami punya anggaran lebih (pengandaian haben)",
        "mnemonic": "Perhatikan umlaut 'ä': 'hätte / hätten' adalah bentuk pengandaian (bukan bentuk lampau biasa 'hatte' tanpa umlaut).",
        "speakText": "Wenn wir ein höheres Budget hätten, könnten wir Entwickler einstellen.",
        "speakMode": "example"
      },
      {
        "symbol": "würde ich nach Potsdam fahren",
        "reading": "/ˈvʏʁdə ɪç naːx ˈpɔtsdam ˈfaːʁən/",
        "meaning": "saya akan pergi ke Potsdam (klausa akibat)",
        "mnemonic": "Jika kalimat dimulai dengan 'Wenn ...', tepat setelah koma wajib taruh kata kerja pengandaian dulu ('würde ich'), bukan 'ich würde'.",
        "speakText": "Wenn ich nicht arbeiten müsste, würde ich nach Potsdam fahren.",
        "speakMode": "example"
      },
      {
        "symbol": "könnte ich dir helfen",
        "reading": "/ˈkœntə ɪç diːɐ̯ ˈhɛlfn̩/",
        "meaning": "saya bisa membantumu (modal pengandaian)",
        "mnemonic": "Kata kerja modal juga memakai umlaut pada bentuk pengandaian: 'könnte' (bisa), 'müsste' (harus), 'sollte' (sebaiknya).",
        "speakText": "Wenn ich mehr Zeit hätte, könnte ich dir sehr gern helfen.",
        "speakMode": "example"
      },
      {
        "symbol": "Wäre der Zug nicht spät",
        "reading": "/ˈvɛːʁə deːɐ̯ tsuːk nɪçt ʃpɛːt/",
        "meaning": "Seandainya kereta tidak terlambat (tanpa wenn)",
        "mnemonic": "Bentuk ringkas yang sering muncul di B1: hilangkan 'wenn', lalu taruh 'Wäre' / 'Hätte' langsung di awal kalimat.",
        "speakText": "Wäre der Zug nicht zu spät, wären wir pünktlich beim Meeting.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-008",
      "title": "Ungkapkan Harapan & Skenario Pengandaian",
      "formula": "Wenn + [Subjekt] + ... + [hätte / wäre / könnte], + [würde / hätte / wäre] + [Subjekt] + ...",
      "formulaReading": "Wenn ich mehr Zeit hätte, würde ich noch mehr lesen.",
      "explanation": "Mengungkapkan skenario pengandaian, harapan, saran santun, serta penyesalan atas hal yang tidak terjadi.",
      "examples": [
        {
          "jp": "Wenn wir ein größeres Budget hätten, könnten wir zwei Entwickler einstellen.",
          "reading": "/vɛn viːɐ̯ aɪ̯n ˈɡʁøːsəʁəs byˈdʒeː ˈhɛtn̩/",
          "id": "Seandainya kita punya anggaran lebih besar, kita bisa merekrut dua pengembang."
        },
        {
          "jp": "An deiner Stelle würde ich das Stipendium sofort beantragen.",
          "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvʏʁdə ɪç das ʃtiˈpɛndi̯ʊm zoˈfɔʁt bəˈantʁaːɡn̩/",
          "id": "Seandainya saya di posisimu, saya akan langsung mengajukan beasiswa itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich reich bin, würde ich eine Stiftung gründen.'; bentuk baku Jerman adalah 'Wenn ich reich wäre, würde ich eine Stiftung gründen.' — Kedua sisi pengandaian harus konsisten memakai bentuk pengandaian ('wäre' + 'würde gründen')."
  },
  "de-b1-u8-menyimak-bicara": {
    "headline": "Beri Saran Santun & Bahas Penyesalan",
    "subtitle": "Pelajari frasa kolokasi profesional lain serta pola pengandaian masa lampau dan saran ('Wenn ich an deiner Stelle wäre').",
    "items": [
      {
        "symbol": "Verantwortung übernehmen",
        "reading": "/fɛɐ̯ˈantvɔʁtʊŋ yːbɐˈneːmən/",
        "meaning": "Mengambil tanggung jawab",
        "mnemonic": "Latih vokal 'ü'. Kolokasi penting dalam wawancara untuk menegaskan integritas saat memimpin proyek.",
        "speakText": "Verantwortung übernehmen"
      },
      {
        "symbol": "einen Kompromiss finden",
        "reading": "/ˈaɪ̯nən kɔmpʁoˈmɪs ˈfɪndn̩/",
        "meaning": "Menemukan jalan tengah / kompromi",
        "mnemonic": "Dipakai ketika dua pendapat berbeda perlu bertemu pada solusi bersama yang diterima semua pihak.",
        "speakText": "einen Kompromiss finden"
      },
      {
        "symbol": "eine Lösung finden",
        "reading": "/ˈaɪ̯nə ˈløːzʊŋ ˈfɪndn̩/",
        "meaning": "Menemukan solusi",
        "mnemonic": "Latih vokal 'ö'. Pasangan verba baku Jerman untuk 'menemukan jalan keluar' tetaplah 'finden'.",
        "speakText": "eine Lösung finden"
      },
      {
        "symbol": "an deiner Stelle wäre",
        "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvɛːʁə/",
        "meaning": "seandainya saya berada di posisimu",
        "mnemonic": "Ungkapan terbaik memberi saran dengan santun saat berdiskusi ('Wenn ich an deiner Stelle wäre, würde ich ...').",
        "speakText": "Wenn ich an deiner Stelle wäre, würde ich das machen.",
        "speakMode": "example"
      },
      {
        "symbol": "zur Verfügung stehen",
        "reading": "/tsuːɐ̯ fɛɐ̯ˈfyːɡʊŋ ˈʃteːən/",
        "meaning": "Tersedia / siap sedia membantu",
        "mnemonic": "Kalimat penutup surat dan rapat yang sangat sopan ('Ich stehe Ihnen gern für Fragen zur Verfügung').",
        "speakText": "zur Verfügung stehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-008",
      "title": "Ungkapkan Harapan & Skenario Pengandaian",
      "formula": "Wenn + [Subjekt] + ... + [hätte / wäre / könnte], + [würde / hätte / wäre] + [Subjekt] + ...",
      "formulaReading": "Wenn ich mehr Zeit hätte, würde ich noch mehr lesen.",
      "explanation": "Mengungkapkan skenario pengandaian, harapan, saran santun, serta penyesalan atas hal yang tidak terjadi.",
      "examples": [
        {
          "jp": "Wenn wir ein größeres Budget hätten, könnten wir zwei Entwickler einstellen.",
          "reading": "/vɛn viːɐ̯ aɪ̯n ˈɡʁøːsəʁəs byˈdʒeː ˈhɛtn̩/",
          "id": "Seandainya kita punya anggaran lebih besar, kita bisa merekrut dua pengembang."
        },
        {
          "jp": "An deiner Stelle würde ich das Stipendium sofort beantragen.",
          "reading": "/an ˈdaɪ̯nɐ ˈʃtɛlə ˈvʏʁdə ɪç das ʃtiˈpɛndi̯ʊm zoˈfɔʁt bəˈantʁaːɡn̩/",
          "id": "Seandainya saya di posisimu, saya akan langsung mengajukan beasiswa itu."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich reich bin, würde ich eine Stiftung gründen.'; bentuk baku Jerman adalah 'Wenn ich reich wäre, würde ich eine Stiftung gründen.' — Kedua sisi pengandaian harus konsisten memakai bentuk pengandaian ('wäre' + 'würde gründen')."
  },
  "de-b1-u9-kosakata": {
    "headline": "Ikuti Wawancara & Berita Radio Jerman",
    "subtitle": "Pelajari istilah tokoh dan format siaran radio ujian menyimak B1 — pembawa acara, narasumber pakar, acara siaran, hingga jajak pendapat.",
    "items": [
      {
        "symbol": "der Moderator",
        "reading": "/deːɐ̯ modeˈʁaːtoːɐ̯/",
        "meaning": "Pembawa acara / pemandu siaran",
        "mnemonic": "Artikel maskulin 'der' — membuka acara radio maupun memandu diskusi dengan tamu dan pendengar.",
        "speakText": "der Moderator"
      },
      {
        "symbol": "der Experte",
        "reading": "/deːɐ̯ ɛksˈpɛʁtə/",
        "meaning": "Pakar / narasumber ahli",
        "mnemonic": "Perhatian khusus: 'der Experte' mendapat akhiran '-n' saat bukan subjek ('mit einem bekannten Experten').",
        "speakText": "der Experte"
      },
      {
        "symbol": "die Sendung",
        "reading": "/diː ˈzɛndʊŋ/",
        "meaning": "Acara siaran radio/TV",
        "mnemonic": "Artikel feminin 'die' — berarti tayangan program ('In unserer heutigen Sendung ...'), bukan paket pos.",
        "speakText": "die Sendung"
      },
      {
        "symbol": "der Zuhörer",
        "reading": "/deːɐ̯ ˈtsuːhøːʁɐ/",
        "meaning": "Pendengar (radio/acara)",
        "mnemonic": "Latih vokal 'ö'. Sapaan pembukaan klasik di radio: 'Liebe Zuhörerinnen und Zuhörer!'",
        "speakText": "der Zuhörer"
      },
      {
        "symbol": "das Interview",
        "reading": "/das ˈɪntɐvjuː/",
        "meaning": "Wawancara",
        "mnemonic": "Artikel netral 'das' — sering berpasangan dengan 'ein Interview über + topik' atau 'im Interview sagen'.",
        "speakText": "das Interview"
      },
      {
        "symbol": "die Umfrage",
        "reading": "/diː ˈʊmfʁaːɡə/",
        "meaning": "Survei / jajak pendapat",
        "mnemonic": "Artikel feminin 'die' — sering hadir bersama kata kerja 'veröffentlichen' (menerbitkan hasil survei).",
        "speakText": "die Umfrage"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-009",
      "title": "Buat Prediksi, Janji & Dugaan Logis",
      "formula": "[Subjekt] + werden terkonjugasi (Posisi 2) + ... + [Infinitiv di Akhir]",
      "formulaReading": "Wir werden die Lösung rechtzeitig liefern (/ˈveːɐ̯dn̩ ... ˈliːfɐn/)",
      "explanation": "Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, serta dugaan kuat mengenai situasi saat ini.",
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
    "contrastiveTip": "Hindari 'Ich werde morgen nach Hamburg gefahren.'; bentuk baku Jerman adalah 'Ich werde morgen nach Hamburg fahren.' — Untuk menyatakan rencana masa depan, selalu gunakan bentuk dasar ('fahren') di akhir kalimat, bukan 'gefahren'."
  },
  "de-b1-u9-pola-kalimat": {
    "headline": "Buat Prediksi, Janji & Dugaan Logis",
    "subtitle": "Kuasai konjugasi 'werden' (werde, wirst, wird, werden, werdet) bersama kata kerja bentuk dasar di akhir kalimat untuk janji, ramalan, dan dugaan.",
    "items": [
      {
        "symbol": "Ich werde die Analyse senden",
        "reading": "/ɪç ˈveːɐ̯də diː anaˈlyːzə ˈzɛndn̩/",
        "meaning": "Saya akan mengirimkan analisisnya (janji tegas)",
        "mnemonic": "Untuk subjek 'ich', gunakan 'werde' di posisi 2 dan tutup kalimat dengan kata kerja dasar ('senden').",
        "speakText": "Ich werde Ihnen die Analyse bis morgen senden.",
        "speakMode": "example"
      },
      {
        "symbol": "Es wird morgen regnen",
        "reading": "/ɛs vɪʁt ˈmɔʁɡn̩ ˈʁeːɡnən/",
        "meaning": "Besok akan turun hujan (ramalan tunggal)",
        "mnemonic": "Untuk subjek 'er/sie/es', 'werden' berubah vokal menjadi 'wird' (tanpa akhiran '-et').",
        "speakText": "Laut Wetterbericht wird es morgen den ganzen Tag regnen.",
        "speakMode": "example"
      },
      {
        "symbol": "Er wird jetzt wohl sitzen",
        "reading": "/eːɐ̯ vɪʁt jɛtst voːl ˈzɪtsn̩/",
        "meaning": "Dia pasti sekarang sedang duduk (dugaan kuat)",
        "mnemonic": "Ditambah kata 'wohl' atau 'sicher', bentuk masa depan ini dipakai menduga apa yang sedang terjadi sekarang; ujungnya tetap bentuk dasar ('sitzen').",
        "speakText": "Er wird jetzt wohl noch in der Vorlesung sitzen.",
        "speakMode": "example"
      },
      {
        "symbol": "du wirst Fortschritte machen",
        "reading": "/duː vɪʁst ˈfɔʁtʃʁɪtə ˈmaxn̩/",
        "meaning": "kamu akan membuat kemajuan (bentuk 'du')",
        "mnemonic": "Perhatian khusus: untuk subjek 'du', bentuk tak beraturannya adalah 'wirst' (tanpa huruf 'd'), sedangkan untuk 'ihr' adalah 'werdet'.",
        "speakText": "Wenn du täglich übst, wirst du riesige Fortschritte machen.",
        "speakMode": "example"
      },
      {
        "symbol": "In Zukunft werden wir lernen",
        "reading": "/ɪn ˈtsuːkʊnft ˈveːɐ̯dn̩ viːɐ̯ ˈlɛʁnən/",
        "meaning": "Di masa depan kami akan belajar (jamak)",
        "mnemonic": "Untuk 'wir' dan 'sie/Sie', gunakan 'werden'; jika keterangan waktu ditaruh di awal kalimat, 'werden' mendahului subjek.",
        "speakText": "Nächstes Jahr werde ich hoffentlich in München studieren.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-009",
      "title": "Buat Prediksi, Janji & Dugaan Logis",
      "formula": "[Subjekt] + werden terkonjugasi (Posisi 2) + ... + [Infinitiv di Akhir]",
      "formulaReading": "Wir werden die Lösung rechtzeitig liefern (/ˈveːɐ̯dn̩ ... ˈliːfɐn/)",
      "explanation": "Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, serta dugaan kuat mengenai situasi saat ini.",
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
    "contrastiveTip": "Hindari 'Ich werde morgen nach Hamburg gefahren.'; bentuk baku Jerman adalah 'Ich werde morgen nach Hamburg fahren.' — Untuk menyatakan rencana masa depan, selalu gunakan bentuk dasar ('fahren') di akhir kalimat, bukan 'gefahren'."
  },
  "de-b1-u9-menyimak-bicara": {
    "headline": "Tangkap Maksud Siaran & Beri Komitmen",
    "subtitle": "Pelajari kosakata berita radio dan wawancara — nasihat, penyebab, akibat, serta verba penekanan opini.",
    "items": [
      {
        "symbol": "der Ratschlag",
        "reading": "/deːɐ̯ ˈʁaːtʃlaːk/",
        "meaning": "Nasihat / saran",
        "mnemonic": "Ungkapan kunci: 'einen Ratschlag geben' atau 'auf Ratschlag + ...' (atas saran seseorang).",
        "speakText": "der Ratschlag"
      },
      {
        "symbol": "der Hinweis",
        "reading": "/deːɐ̯ ˈhɪnvaɪ̯s/",
        "meaning": "Petunjuk / catatan penting",
        "mnemonic": "Diftong 'ei' dibaca 'ai'. Sering muncul di pengumuman resmi radio atau soal ujian tertulis.",
        "speakText": "der Hinweis"
      },
      {
        "symbol": "die Ursache",
        "reading": "/diː ˈuːɐ̯zaxə/",
        "meaning": "Penyebab / akar masalah",
        "mnemonic": "Artikel feminin 'die' — digunakan saat membahas penyebab fenomena sosial atau masalah dalam wawancara.",
        "speakText": "die Ursache"
      },
      {
        "symbol": "die Folge",
        "reading": "/diː ˈfɔlɡə/",
        "meaning": "Akibat / konsekuensi",
        "mnemonic": "Pasangan alami 'die Ursache und die Folge' (sebab dan akibat dalam analisis siaran berita).",
        "speakText": "die Folge"
      },
      {
        "symbol": "erwähnen",
        "reading": "/ɛɐ̯ˈvɛːnən/",
        "meaning": "Menyebutkan / menyinggung",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka. Penting saat menyimak apa yang sempat disinggung narasumber.",
        "speakText": "erwähnen"
      },
      {
        "symbol": "betonen",
        "reading": "/bəˈtoːnən/",
        "meaning": "Menekankan",
        "mnemonic": "Prefiks 'be-' tak terpisah ('Er betont diesen Punkt'). Dipakai saat narasumber menyoroti poin penting.",
        "speakText": "betonen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-009",
      "title": "Buat Prediksi, Janji & Dugaan Logis",
      "formula": "[Subjekt] + werden terkonjugasi (Posisi 2) + ... + [Infinitiv di Akhir]",
      "formulaReading": "Wir werden die Lösung rechtzeitig liefern (/ˈveːɐ̯dn̩ ... ˈliːfɐn/)",
      "explanation": "Menyatakan perkiraan masa depan, janji resmi, rencana jangka panjang, serta dugaan kuat mengenai situasi saat ini.",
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
    "contrastiveTip": "Hindari 'Ich werde morgen nach Hamburg gefahren.'; bentuk baku Jerman adalah 'Ich werde morgen nach Hamburg fahren.' — Untuk menyatakan rencana masa depan, selalu gunakan bentuk dasar ('fahren') di akhir kalimat, bukan 'gefahren'."
  },
  "de-b1-u10-kosakata": {
    "headline": "Susun Sudut Pandang & Alasan Esai",
    "subtitle": "Pelajari kata kunci penulisan opini B1 — sudut pandang, alasan logis, keterkaitan konteks, argumen utama, dan arti penting.",
    "items": [
      {
        "symbol": "der Standpunkt",
        "reading": "/deːɐ̯ ˈʃtantpʊŋkt/",
        "meaning": "Sudut pandang / pendirian",
        "mnemonic": "Artikel maskulin 'der' — berpasangan dengan 'einen Standpunkt vertreten' (membela atau menyampaikan sudut pandang dalam debat).",
        "speakText": "der Standpunkt"
      },
      {
        "symbol": "die Begründung",
        "reading": "/diː bəˈɡʁʏndʊŋ/",
        "meaning": "Alasan / justifikasi logis",
        "mnemonic": "Artikel feminin 'die' — latih vokal 'ü'. Dalam menulis esai opini, setiap pendapat wajib disertai 'Begründung'.",
        "speakText": "die Begründung"
      },
      {
        "symbol": "der Zusammenhang",
        "reading": "/deːɐ̯ tsuˈzamənhaŋ/",
        "meaning": "Keterkaitan / konteks",
        "mnemonic": "Artikel maskulin 'der' — sering hadir dalam ungkapan 'im sozialen Zusammenhang' (dalam konteks sosial).",
        "speakText": "der Zusammenhang"
      },
      {
        "symbol": "das Argument",
        "reading": "/das aʁɡuˈmɛnt/",
        "meaning": "Argumen",
        "mnemonic": "Artikel netral 'das' — bentuk 'das Hauptargument' menandai alasan terkuat yang mendukung pendapat Anda.",
        "speakText": "das Argument"
      },
      {
        "symbol": "die Bedeutung",
        "reading": "/diː bəˈdɔɪ̯tʊŋ/",
        "meaning": "Arti penting / makna",
        "mnemonic": "Artikel feminin 'die' — frasa bernilai tinggi dalam diskusi: 'an Bedeutung gewinnen' (semakin bertambah penting).",
        "speakText": "die Bedeutung"
      },
      {
        "symbol": "das Thema",
        "reading": "/das ˈteːma/",
        "meaning": "Topik / tema bahasan",
        "mnemonic": "Artikel netral 'das' — jamaknya adalah 'die Themen'. Dipakai di kalimat pembuka maupun simpulan esai.",
        "speakText": "das Thema"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-010",
      "title": "Perhalus Ajakan, Tanya & Penegasan",
      "formula": "[Subjekt] + [Verb] + [doch / mal / ja / halt / eben / denn] + ...",
      "formulaReading": "Komm doch mal vorbei! (/kɔm dɔx maːl foːɐ̯ˈbaɪ̯/)",
      "explanation": "Menambahkan nuansa keramahan, penekanan hangat, keheranan, atau sikap pasrah realistis agar percakapan Jerman terdengar sangat alami.",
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
    "contrastiveTip": "Hindari 'Gib mir das Buch!'; tambahkan 'doch' dan 'mal' menjadi 'Gib mir doch bitte mal das Buch!' agar permintaan tidak terdengar seperti perintah keras."
  },
  "de-b1-u10-pola-kalimat": {
    "headline": "Perhalus Ajakan, Tanya & Penegasan",
    "subtitle": "Bedakan nuansa khas penutur asli Jerman saat memakai 'mal', 'ja', 'doch', 'halt', dan 'denn' di tengah kalimat.",
    "items": [
      {
        "symbol": "Schau mal kurz darauf",
        "reading": "/ʃaʊ̯ maːl kʊʁts daˈʁaʊ̯f/",
        "meaning": "Coba lihat sebentar saja ya (memperhalus permintaan)",
        "mnemonic": "'mal' (ringkasan dari 'einmal') membuat permintaan atau suruhan terdengar ringan, santai, dan akrab.",
        "speakText": "Schau mal bitte kurz auf meinen Text!",
        "speakMode": "example"
      },
      {
        "symbol": "Du sprichst ja fließend",
        "reading": "/duː ʃpʁɪçst jaː ˈfliːsn̩t/",
        "meaning": "Wah kamu ternyata bicara lancar ya (keterkejutan / fakta bersama)",
        "mnemonic": "Di tengah kalimat pernyataan, 'ja' menandai fakta yang sudah sama-sama diketahui atau kejutan positif.",
        "speakText": "Wie schön! Du sprichst ja schon richtig fließend Deutsch!",
        "speakMode": "example"
      },
      {
        "symbol": "Frag doch einfach nach",
        "reading": "/fʁaːk dɔx ˈaɪ̯nfax naːx/",
        "meaning": "Tanyakan saja langsung kok (dorongan hangat)",
        "mnemonic": "'doch' pada kalimat ajakan atau perintah mengubah kesan mendesak menjadi dorongan yang hangat dan mengundang.",
        "speakText": "Setzen Sie sich doch erst einmal und trinken Sie etwas!",
        "speakMode": "example"
      },
      {
        "symbol": "Das ist halt leider normal",
        "reading": "/das ɪst halt ˈlaɪ̯dɐ nɔʁˈmaːl/",
        "meaning": "Itu memang sudah biasa terjadi (pasrah realistis)",
        "mnemonic": "'halt' atau 'eben' menunjukkan penerimaan tenang terhadap kenyataan yang tidak bisa diubah.",
        "speakText": "Tja, das ist im Berufsverkehr halt leider normal.",
        "speakMode": "example"
      },
      {
        "symbol": "Was machst du denn hier?",
        "reading": "/vas maxst duː dɛn hiːɐ̯/",
        "meaning": "Lho, kamu sedang apa di sini? (tanya penuh minat)",
        "mnemonic": "'denn' dipakai khusus dalam kalimat tanya untuk menunjukkan rasa ingin tahu atau keterkejutan yang ramah.",
        "speakText": "Was machst du denn schon hier am Samstagmorgen?",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-010",
      "title": "Perhalus Ajakan, Tanya & Penegasan",
      "formula": "[Subjekt] + [Verb] + [doch / mal / ja / halt / eben / denn] + ...",
      "formulaReading": "Komm doch mal vorbei! (/kɔm dɔx maːl foːɐ̯ˈbaɪ̯/)",
      "explanation": "Menambahkan nuansa keramahan, penekanan hangat, keheranan, atau sikap pasrah realistis agar percakapan Jerman terdengar sangat alami.",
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
    "contrastiveTip": "Hindari 'Gib mir das Buch!'; tambahkan 'doch' dan 'mal' menjadi 'Gib mir doch bitte mal das Buch!' agar permintaan tidak terdengar seperti perintah keras."
  },
  "de-b1-u10-menyimak-bicara": {
    "headline": "Bantah Halus & Simpulkan Topik Diskusi",
    "subtitle": "Kuasai jawaban bantahan positif 'Doch!', izin santai 'ruhig', peringatan tegas 'bloß', serta verba menyetujui dan menyanggah.",
    "items": [
      {
        "symbol": "Doch, natürlich!",
        "reading": "/dɔx naˈtyːɐ̯lɪç/",
        "meaning": "Tentu saja iya! (membantah pertanyaan negatif)",
        "mnemonic": "Aturan emas: jika pertanyaan mengandung kata sangkal ('nicht', 'kein', 'noch nie'), jawaban 'ya / justru iya' wajib memakai 'Doch!', bukan 'Ja!'.",
        "speakText": "Kommst du nicht mit? Doch, natürlich komme ich mit!",
        "speakMode": "example"
      },
      {
        "symbol": "Du kannst ruhig nehmen",
        "reading": "/duː kanst ˈʁuːɪç ˈneːmən/",
        "meaning": "Ambil saja, jangan sungkan (izin hangat)",
        "mnemonic": "Sebagai kata penegas percakapan, 'ruhig' memberi izin atau menenangkan lawan bicara agar tidak merasa canggung.",
        "speakText": "Du kannst ruhig noch ein Stück Kuchen nehmen!",
        "speakMode": "example"
      },
      {
        "symbol": "allerdings",
        "reading": "/ˈalɐdɪŋs/",
        "meaning": "Namun demikian (catatan kontras)",
        "mnemonic": "Menambahkan catatan atau pengecualian realistis saat mengulas dua sisi topik.",
        "speakText": "allerdings"
      },
      {
        "symbol": "zustimmen",
        "reading": "/ˈtsuːʃtɪmən/",
        "meaning": "Menyetujui (+ penerima)",
        "mnemonic": "Prefiks 'zu-' terpisah; objek orang atau pendapat yang disetujui memakai bentuk penerima ('Ich stimme Ihnen zu').",
        "speakText": "zustimmen"
      },
      {
        "symbol": "widersprechen",
        "reading": "/viːdɐˈʃpʁɛçn̩/",
        "meaning": "Menyanggah / tidak setuju (+ penerima)",
        "mnemonic": "Huruf 'w' dibaca 'v' lembut; 'widersprechen' tak terpisah dan diikuti penerima ('Ich muss dir leider widersprechen').",
        "speakText": "widersprechen"
      },
      {
        "symbol": "Zusammenfassend lässt sich sagen",
        "reading": "/tsuˈzamənˌfasn̩t lɛst zɪç ˈzaːɡn̩/",
        "meaning": "Sebagai kesimpulan dapat dikatakan",
        "mnemonic": "Kalimat penutup berkelas tinggi untuk merangkum esai maupun presentasi ujian berbicara B1.",
        "speakText": "Zusammenfassend lässt sich sagen, dass beide Aspekte wichtig sind.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B1-010",
      "title": "Perhalus Ajakan, Tanya & Penegasan",
      "formula": "[Subjekt] + [Verb] + [doch / mal / ja / halt / eben / denn] + ...",
      "formulaReading": "Komm doch mal vorbei! (/kɔm dɔx maːl foːɐ̯ˈbaɪ̯/)",
      "explanation": "Menambahkan nuansa keramahan, penekanan hangat, keheranan, atau sikap pasrah realistis agar percakapan Jerman terdengar sangat alami.",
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
    "contrastiveTip": "Hindari 'Gib mir das Buch!'; tambahkan 'doch' dan 'mal' menjadi 'Gib mir doch bitte mal das Buch!' agar permintaan tidak terdengar seperti perintah keras."
  },
  "de-a1-u0-alfabet-az": {
    "headline": "Baca Abjad A–Z & Eja Namamu",
    "subtitle": "Kenali bunyi 26 huruf A–Z Jerman beserta huruf jebakan (V, W, J, Z) dan cara mengeja nama!",
    "zeroBeginnerGuide": {
      "title": "Baru Belajar Bahasa Jerman dari 0? Pahami 3 Hal Ini Dulu",
      "cards": [
        {
          "badge": "Dasar 1",
          "heading": "Huruf A–Z yang Bunyinya Beda",
          "description": "Sebagian besar huruf sama seperti bahasa Indonesia, kecuali 4 huruf kunci: V dibaca 'f', W dibaca 'v', J dibaca 'y', dan Z dibaca 'ts'.",
          "example": "Vater (Fater) • Wasser (Vaser) • Ja (Ya) • zwei (tsvai)"
        },
        {
          "badge": "Dasar 2",
          "heading": "4 Huruf Khusus (Ä, Ö, Ü, ß)",
          "description": "Selain 26 huruf A–Z, Jerman memakai 3 vokal Umlaut (Ä, Ö, Ü) dan ß ('s' tajam) yang mengubah cara baca sekaligus arti kata.",
          "example": "Mädchen (ä) • schön (ö) • Tschüss (ü) • Straße (ß)"
        },
        {
          "badge": "Dasar 3",
          "heading": "Kata Benda Selalu Huruf Kapital & Punya Artikel",
          "description": "Semua kata benda Jerman selalu ditulis kapital di tengah kalimat pun dan berpasangan dengan artikel der (maskulin), die (feminin), atau das (netral).",
          "example": "der Morgen • die Straße • das Buch"
        }
      ]
    },
    "items": [
      {
        "symbol": "V = Fau (/f/)",
        "reading": "Vater • vier • viel",
        "meaning": "Huruf V dibaca 'F'",
        "mnemonic": "Di kata asli Jerman, V dibaca 'F': Vater = Fater, vier = fir.",
        "speakText": "Vater, vier, viel",
        "speakMode": "example"
      },
      {
        "symbol": "W = We (/v/)",
        "reading": "Wasser • woher • wie",
        "meaning": "Huruf W dibaca 'V'",
        "mnemonic": "Gigi atas menyentuh bibir bawah: Wasser = Vaser.",
        "speakText": "Wasser, woher, wie",
        "speakMode": "example"
      },
      {
        "symbol": "J = Jot (/j/)",
        "reading": "Ja • Jahr • Jacke",
        "meaning": "Huruf J dibaca 'Y'",
        "mnemonic": "Ja = Ya, Juni = Yuni, Jacke = Yake.",
        "speakText": "Ja, Jacke, Jahr",
        "speakMode": "example"
      },
      {
        "symbol": "Z = Zet (/ts/)",
        "reading": "zwei • Zimmer • Zug",
        "meaning": "Huruf Z dibaca 'TS'",
        "mnemonic": "Selalu tajam 'ts': zwei = tsvai, Zimmer = tsimer.",
        "speakText": "zwei, Zimmer, Zug",
        "speakMode": "example"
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
    "headline": "Baca Kata Jerman Tanpa Salah Lafal",
    "subtitle": "Kuasai pola ei, ie, eu/äu, au, sch, ch, sp-/st-, pf, ng, ck, tz, chs, -ig, dan -tion.",
    "items": [
      {
        "symbol": "ei vs ie",
        "reading": "eins (ai) • sieben (ii)",
        "meaning": "ei = ai | ie = i panjang",
        "mnemonic": "Trik cepat: lihat huruf keduanya! ei → ai, ie → i panjang.",
        "speakText": "eins, sieben",
        "speakMode": "example"
      },
      {
        "symbol": "eu / äu",
        "reading": "Deutsch • Euro • Häuser",
        "meaning": "Dibaca 'oi'",
        "mnemonic": "Keduanya sama persis dibaca 'oi'.",
        "speakText": "Deutsch, Euro, Häuser",
        "speakMode": "example"
      },
      {
        "symbol": "sp- / st-",
        "reading": "sprechen • Straße • Sport",
        "meaning": "Dibaca 'syp-' / 'syt-'",
        "mnemonic": "Di awal kata, S sebelum P/T selalu berubah jadi 'sy'.",
        "speakText": "sprechen, Straße, Sport",
        "speakMode": "example"
      },
      {
        "symbol": "chs • -ig • -tion",
        "reading": "sechs • zwanzig • Information",
        "meaning": "ks • -ikh • -tsion",
        "mnemonic": "sechs = zeks, zwanzig = tsvantsikh, Information = informatsion.",
        "speakText": "sechs, zwanzig, Information",
        "speakMode": "example"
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
    "headline": "Mengenal Buah, Sayur, Daging & Bumbu",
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
    "headline": "Menyebut Bahan Masakan yang Dibutuhkan",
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
        "speakText": "das Ei",
        "speakMode": "example"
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
    "headline": "Menyiapkan Bahan & Mengikuti Resep",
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
        "speakText": "das Ei",
        "speakMode": "example"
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
    "headline": "Memahami Takaran Kilo, Liter & Kemasan",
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
    "headline": "Memesan Jumlah & Kemasan yang Tepat",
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
    "headline": "Mencari Promo Diskon di Supermarket",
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
    "headline": "Mengenal Nama Negara & Bahasa Dunia",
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
    "headline": "Menyebut Asal Negara & Kota Tujuanmu",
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
    "headline": "Menceritakan Bahasa yang Kamu Kuasai",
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
    "headline": "Mengenal Alat Dapur, Kulkas & Kunci",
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
    "headline": "Menceritakan Aktivitas Merapikan Rumah",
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
    "headline": "Membagi Tugas Bersih-Bersih Bersama",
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
    "headline": "Mengirim Undangan & Ucapan Selamat",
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
    "headline": "Menulis Email Santai Maupun Resmi",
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
    "headline": "Membalas Undangan Pesta dengan Sopan",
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
    "headline": "Mengirim Paket di Pos & Urusan Bank",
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
    "headline": "Mengisi Formulir Pendaftaran Tanpa Bingung",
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
    "headline": "Mengambil Paket & Transfer di Loket",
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
    "headline": "Menyiapkan Koper, Hotel & Tiket Liburan",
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
    "headline": "Menceritakan Pengalaman Liburanmu",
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
    "headline": "Check-in Hotel & Menanyakan Sarapan",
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
    "headline": "Membaca Cepat Papan Pengumuman Toko",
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
    "headline": "Memahami Iklan Apartemen & Kursus",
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
    "headline": "Menangkap Pengumuman Stasiun & Bandara",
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
  },
  'de-a1-u0-tekanan-kata': {
    headline: 'Bedakan Vokal Panjang dan Pendek Jerman',
    subtitle: 'Di bahasa Jerman, huruf konsonan kembar (tt, nn, mm) membuat vokal sebelumnya pendek, sedangkan huruf h atau ie membuatnya panjang.',
    items: [
      {
        symbol: 'der Name',
        reading: '/deːɐ̯ ˈnaːmə/',
        meaning: 'Nama (vokal a panjang)',
        mnemonic: 'Kata \'Name\' hanya punya satu \'m\', jadi \'a\' dibaca panjang: Naa-me.',
        speakText: 'der Name',
      },
      {
        symbol: 'kommen',
        reading: '/ˈkɔmən/',
        meaning: 'Datang (vokal o pendek)',
        mnemonic: 'Ada dua \'m\' (mm), jadi vokal \'o\' diucapkan pendek dan tegas.',
        speakText: 'kommen',
      },
      {
        symbol: 'die Sonne',
        reading: '/diː ˈzɔnə/',
        meaning: 'Matahari (vokal o pendek)',
        mnemonic: 'Konsonan kembar \'nn\' membuat \'o\' singkat dan tajam.',
        speakText: 'die Sonne',
      },
      {
        symbol: 'wohnen',
        reading: '/ˈvoːnən/',
        meaning: 'Tinggal (oh panjang)',
        mnemonic: 'Huruf \'h\' setelah vokal tidak dibunyikan, melainkan memanjangkan vokal.',
        speakText: 'wohnen',
      },
    ],
  },
  'de-a1-u0-kontras-bunyi': {
    headline: 'Bedakan Bunyi ch, sch, sp dan st',
    subtitle: 'Banyak pemula tertukar bunyi lembut \'ch\' (ich), bunyi \'kh\' tenggorokan (Buch), dan \'sch\' (Schule).',
    items: [
      {
        symbol: 'ich',
        reading: '/ɪç/',
        meaning: 'Saya (bunyi ch lembut)',
        mnemonic: 'Setelah huruf i atau e, \'ch\' dibaca seperti desis lembut dari langit-langit.',
        speakText: 'ich',
      },
      {
        symbol: 'das Buch',
        reading: '/das buːx/',
        meaning: 'Buku (bunyi ch tenggorokan)',
        mnemonic: 'Setelah a, o, u, au, huruf \'ch\' dibaca seperti \'kh\' ringan.',
        speakText: 'das Buch',
      },
      {
        symbol: 'die Schule',
        reading: '/diː ˈʃuːlə/',
        meaning: 'Sekolah (bunyi sch = sy)',
        mnemonic: 'Gabungan 3 huruf \'sch\' selalu dibaca \'sy\' seperti kata \'syukur\'.',
        speakText: 'die Schule',
      },
      {
        symbol: 'die Stadt',
        reading: '/diː ʃtat/',
        meaning: 'Kota (awalan st = syt)',
        mnemonic: 'Di awal kata, \'st-\' langsung berbunyi \'syt-\', bukan \'st-\' biasa.',
        speakText: 'die Stadt',
      },
    ],
  },
  'de-a1-u0-praktik-ejaan': {
    headline: 'Eja Nama, Kota & Email Jerman',
    subtitle: 'Di ujian Goethe A1 maupun saat mendaftar di kantor Jerman, kamu sering diminta mengeja nama atau kota huruf demi huruf.',
    items: [
      {
        symbol: 'buchstabieren',
        reading: '/buːxʃtaˈbiːʁən/',
        meaning: 'Mengeja huruf per huruf',
        mnemonic: 'Kata wajib saat kamu ingin meminta orang mengulang ejaan namanya.',
        speakText: 'buchstabieren',
      },
      {
        symbol: 'der Punkt',
        reading: '/deːɐ̯ pʊŋkt/',
        meaning: 'Titik (saat baca email)',
        mnemonic: 'Alamat email \'anna.k@...\' dibaca \'anna Punkt k\'.',
        speakText: 'der Punkt',
      },
      {
        symbol: 'der Bindestrich',
        reading: '/deːɐ̯ ˈbɪndəʃtʁɪç/',
        meaning: 'Tanda hubung (-)',
        mnemonic: 'Nama jalan atau kota majemuk sering dipisah \'Bindestrich\'.',
        speakText: 'der Bindestrich',
      },
      {
        symbol: 'der Unterstrich',
        reading: '/deːɐ̯ ˈʊntɐʃtʁɪç/',
        meaning: 'Garis bawah (_)',
        mnemonic: 'Dipakai saat mengeja username atau alamat email resmi.',
        speakText: 'der Unterstrich',
      },
    ],
  },
  'de-a1-u1-kontras': {
    headline: 'Pilih Salam Pagi, Siang & Malam',
    subtitle: 'Di Jerman, waktu sapaan bergeser sesuai jam. Pelajari beda Hallo, Guten Morgen, Guten Tag, dan Guten Abend.',
    items: [
      {
        symbol: 'Guten Morgen',
        reading: '/ˈɡuːtn̩ ˈmɔʁɡn̩/',
        meaning: 'Selamat pagi (hingga ±11.00)',
        mnemonic: 'Dipakai pagi hari hingga sebelum makan siang.',
        speakText: 'Guten Morgen',
      },
      {
        symbol: 'Guten Tag',
        reading: '/ˈɡuːtn̩ taːk/',
        meaning: 'Selamat siang (resmi/umum)',
        mnemonic: 'Salam aman untuk siang hingga sore ke orang baru atau toko.',
        speakText: 'Guten Tag',
      },
      {
        symbol: 'Guten Abend',
        reading: '/ˈɡuːtn̩ ˈaːbn̩t/',
        meaning: 'Selamat malam (saat bertemu)',
        mnemonic: 'Jangan tertukar dengan \'Gute Nacht\' yang khusus untuk tidur.',
        speakText: 'Guten Abend',
      },
      {
        symbol: 'Gute Nacht',
        reading: '/ˈɡuːtə naxt/',
        meaning: 'Selamat tidur (perpisahan malam)',
        mnemonic: 'Hanya diucapkan saat seseorang hendak tidur atau pulang larut.',
        speakText: 'Gute Nacht',
      },
    ],
  },
  'de-a1-u1-kosakata-lanjut': {
    headline: 'Kenalkan Asal Negara & Kota Tinggalmu',
    subtitle: 'Lengkapi perkenalanmu dengan menyebut bahasa yang kamu kuasai, kota tinggal saat ini, serta menanyakan asal lawan bicara.',
    items: [
      {
        symbol: 'woher',
        reading: '/voˈheːɐ̯/',
        meaning: 'Dari mana (asal)',
        mnemonic: 'Pakai \'Woher kommen Sie?\' untuk bertanya asal kota atau negara.',
        speakText: 'woher',
      },
      {
        symbol: 'jetzt',
        reading: '/jɛtst/',
        meaning: 'Sekarang / saat ini',
        mnemonic: 'Menunjukkan lokasi tinggal sekarang: \'Jetzt wohne ich in...\'',
        speakText: 'jetzt',
      },
      {
        symbol: 'die Sprache',
        reading: '/diː ˈʃpʁaːxə/',
        meaning: 'Bahasa',
        mnemonic: 'Dipakai saat membahas bahasa ibu atau bahasa yang dipelajari.',
        speakText: 'die Sprache',
      },
      {
        symbol: 'auch',
        reading: '/aʊ̯x/',
        meaning: 'Juga',
        mnemonic: 'Kata hubung praktis: \'Ich spreche auch Deutsch.\'',
        speakText: 'auch',
      },
    ],
  },
  'de-a1-u1-praktik-terpadu': {
    headline: 'Ngobrol Perkenalan Pertama di Jerman',
    subtitle: 'Gabungkan sapaan, nama, asal, tempat tinggal, dan bahasa ke dalam satu percakapan utuh saat baru bertemu orang Jerman.',
    items: [
      {
        symbol: 'freut mich',
        reading: '/fʁɔɪ̯t mɪç/',
        meaning: 'Senang bertemu denganmu',
        mnemonic: 'Respons ramah tepat setelah orang lain menyebut namanya.',
        speakText: 'Freut mich',
      },
      {
        symbol: 'der Vorname',
        reading: '/deːɐ̯ ˈfoːɐ̯naːmə/',
        meaning: 'Nama depan',
        mnemonic: 'Membedakan nama depan dari nama keluarga.',
        speakText: 'der Vorname',
      },
      {
        symbol: 'mein',
        reading: '/maɪ̯n/',
        meaning: 'Milik saya (untuk der/das)',
        mnemonic: 'Contoh: Mein Vorname ist Bima.',
        speakText: 'Mein Vorname',
        speakMode: 'example',
      },
      {
        symbol: 'hier',
        reading: '/hiːɐ̯/',
        meaning: 'Di sini',
        mnemonic: 'Berguna saat menjelaskan status baru di kota atau kursus.',
        speakText: 'hier',
      },
    ],
  },
  'de-a1-u2-kontras': {
    headline: 'Bedakan Jam Resmi & Jam Percakapan',
    subtitle: 'Di stasiun kereta Jerman orang menyebut jam secara resmi (14.30 = vierzehn Uhr dreißig), sedangkan teman menyebut \'halb drei\'.',
    items: [
      {
        symbol: 'halb drei',
        reading: '/halp dʁaɪ̯/',
        meaning: 'Pukul 02.30 / 14.30 (setengah tiga)',
        mnemonic: 'Sama seperti bahasa Indonesia: \'halb drei\' berarti 2.30 (menuju jam 3).',
        speakText: 'halb drei',
      },
      {
        symbol: 'Viertel nach',
        reading: '/ˈfɪʁtl̩ naːx/',
        meaning: 'Lewat 15 menit (seperempat)',
        mnemonic: 'Contoh: Viertel nach acht = 08.15.',
        speakText: 'Viertel nach acht',
        speakMode: 'example',
      },
      {
        symbol: 'Viertel vor',
        reading: '/ˈfɪʁtl̩ foːɐ̯/',
        meaning: 'Kurang 15 menit (seperempat)',
        mnemonic: 'Contoh: Viertel vor neun = 08.45.',
        speakText: 'Viertel vor neun',
        speakMode: 'example',
      },
      {
        symbol: 'pünktlich',
        reading: '/ˈpʏŋktlɪç/',
        meaning: 'Tepat waktu',
        mnemonic: 'Sifat yang sangat dihargai pada janji kerja dan jadwal Jerman.',
        speakText: 'pünktlich',
      },
    ],
  },
  'de-a1-u2-kosakata-lanjut': {
    headline: 'Bahas Bagian Hari & Aktivitas Rutin',
    subtitle: 'Tambahkan keterangan pagi, siang, sore, dan malam agar ceritamu tentang jadwal harian jauh lebih detail.',
    items: [
      {
        symbol: 'am Vormittag',
        reading: '/am ˈfoːɐ̯mɪtaːk/',
        meaning: 'Di pagi menjelang siang',
        mnemonic: 'Sekitar pukul 09.00 hingga 12.00 siang.',
        speakText: 'am Vormittag',
      },
      {
        symbol: 'am Nachmittag',
        reading: '/am ˈnaːxmɪtaːk/',
        meaning: 'Di sore hari',
        mnemonic: 'Sekitar pukul 14.00 hingga 18.00.',
        speakText: 'am Nachmittag',
      },
      {
        symbol: 'abends',
        reading: '/ˈaːbn̩ts/',
        meaning: 'Setiap malam (rutinitas)',
        mnemonic: 'Bentuk \'-s\' di akhir (morgens, abends) menandai kebiasaan rutin.',
        speakText: 'abends',
      },
      {
        symbol: 'die Pause',
        reading: '/diː ˈpaʊ̯zə/',
        meaning: 'Jam istirahat',
        mnemonic: 'Dipakai di kantor dan kampus untuk jeda makan siang.',
        speakText: 'die Pause',
      },
    ],
  },
  'de-a1-u2-praktik-terpadu': {
    headline: 'Atur Jadwal Kursus & Janji Temu',
    subtitle: 'Praktikkan keempat keterampilan sekaligus untuk membahas jam buka, hari kerja, dan perubahan jadwal pertemuan.',
    items: [
      {
        symbol: 'von ... bis ...',
        reading: '/fɔn ... bɪs/',
        meaning: 'Dari ... sampai ...',
        mnemonic: 'Menunjukkan rentang jam atau hari, mis. \'von Montag bis Freitag\'.',
        speakText: 'von Montag bis Freitag',
        speakMode: 'example',
      },
      {
        symbol: 'leider',
        reading: '/ˈlaɪ̯dɐ/',
        meaning: 'Sayangnya',
        mnemonic: 'Kata sopan saat menolak atau mengabarkan jadwal tidak cocok.',
        speakText: 'leider',
      },
      {
        symbol: 'frei',
        reading: '/fʁaɪ̯/',
        meaning: 'Kosong / libur',
        mnemonic: 'Contoh: Am Sonntag habe ich frei (hari Minggu saya libur).',
        speakText: 'frei',
      },
      {
        symbol: 'der Kalender',
        reading: '/deːɐ̯ kaˈlɛndɐ/',
        meaning: 'Kalender / agenda',
        mnemonic: 'Tempat mengecek jadwal janji temu.',
        speakText: 'der Kalender',
      },
    ],
  },
  'de-a1-u3-kontras': {
    headline: 'Beli di Tempat vs Bawa Pulang',
    subtitle: 'Di toko roti dan kafe Jerman, kasir akan langsung bertanya apakah pesananmu dimakan di tempat atau dibungkus.',
    items: [
      {
        symbol: 'zum Mitnehmen',
        reading: '/tsʊm ˈmɪtˌneːmən/',
        meaning: 'Untuk dibawa pulang (take away)',
        mnemonic: 'Ucapan baku saat pesan kopi/roti tidak dimakan di lokasi.',
        speakText: 'zum Mitnehmen',
      },
      {
        symbol: 'hier essen',
        reading: '/hiːɐ̯ ˈɛsn̩/',
        meaning: 'Makan di tempat',
        mnemonic: 'Jawaban simpel jika kamu ingin duduk di kafe.',
        speakText: 'hier essen',
      },
      {
        symbol: 'die Rechnung',
        reading: '/diː ˈʁɛçnʊŋ/',
        meaning: 'Bon / tagihan pembayaran',
        mnemonic: 'Ucapkan \'Die Rechnung, bitte!\' saat selesai makan.',
        speakText: 'die Rechnung',
      },
      {
        symbol: 'mit Karte',
        reading: '/mɪt ˈkaʁtə/',
        meaning: 'Bayar pakai kartu',
        mnemonic: 'Bedakan dari \'bar\' (bayar tunai).',
        speakText: 'mit Karte',
      },
    ],
  },
  'de-a1-u3-kosakata-lanjut': {
    headline: 'Kenali Menu Sarapan & Minuman Kafe',
    subtitle: 'Perkaya kosakata kafe dan restoran agar kamu leluasa memilih roti, sup, jus, maupun kue khas Jerman.',
    items: [
      {
        symbol: 'das Brötchen',
        reading: '/das ˈbʁøːtçən/',
        meaning: 'Roti panggang kecil',
        mnemonic: 'Sarapan paling populer di setiap Bäckerei Jerman.',
        speakText: 'das Brötchen',
      },
      {
        symbol: 'der Kuchen',
        reading: '/deːɐ̯ ˈkuːxn̩/',
        meaning: 'Kue (Kaffee und Kuchen)',
        mnemonic: 'Tradisi sore hari Jerman minum kopi sambil makan kue.',
        speakText: 'der Kuchen',
      },
      {
        symbol: 'der Apfelsaft',
        reading: '/deːɐ̯ ˈapfl̩zaft/',
        meaning: 'Jus apel',
        mnemonic: 'Sering dicampur air soda menjadi \'Apfelschorle\'.',
        speakText: 'der Apfelsaft',
      },
      {
        symbol: 'die Suppe',
        reading: '/diː ˈzʊpə/',
        meaning: 'Sup hangat',
        mnemonic: 'Menu pembuka atau makan siang ringan yang umum.',
        speakText: 'die Suppe',
      },
    ],
  },
  'de-a1-u3-praktik-terpadu': {
    headline: 'Pesan Meja, Tanya Harga & Beri Tip',
    subtitle: 'Praktikkan skenario penuh di restoran Jerman: menanyakan kursi kosong, memesan menu, menghitung total, dan memberi tip wajar.',
    items: [
      {
        symbol: 'Ist hier noch frei?',
        reading: '/ɪst hiːɐ̯ nɔx fʁaɪ̯/',
        meaning: 'Apakah kursi di sini kosong?',
        mnemonic: 'Tanya sopan sebelum duduk di meja orang lain.',
        speakText: 'Ist hier noch frei?',
      },
      {
        symbol: 'zusammen oder getrennt',
        reading: '/tsuˈzamən ˈoːdɐ ɡəˈtʁɛnt/',
        meaning: 'Bayar bareng atau pisah?',
        mnemonic: 'Pertanyaan klasik pelayan sebelum mengeluarkan tagihan.',
        speakText: 'zusammen oder getrennt',
      },
      {
        symbol: 'Stimmt so',
        reading: '/ʃtɪmt zoː/',
        meaning: 'Ambil saja kembaliannya',
        mnemonic: 'Cara paling praktis memberi uang tip saat membayar tunai.',
        speakText: 'Stimmt so',
      },
      {
        symbol: 'Was macht das?',
        reading: '/vas maxt das/',
        meaning: 'Jadi berapa totalnya?',
        mnemonic: 'Alternatif santai selain \'Wie viel kostet das?\'.',
        speakText: 'Was macht das?',
      },
    ],
  },
  'de-a1-u4-kontras': {
    headline: 'Kata Kerja dengan Perubahan Vokal',
    subtitle: 'Kata kerja kuat seperti \'lesen\' (e→ie), \'sprechen\' (e→i), dan \'fahren\' (a→ä) berubah vokal khusus pada subjek \'du\' dan \'er/sie\'.',
    items: [
      {
        symbol: 'er liest',
        reading: '/eːɐ̯ liːst/',
        meaning: 'Dia membaca (lesen → liest)',
        mnemonic: 'Vokal \'e\' memanjang menjadi \'ie\' pada du dan er/sie.',
        speakText: 'er liest',
      },
      {
        symbol: 'sie spricht',
        reading: '/ziː ʃpʁɪçt/',
        meaning: 'Dia berbicara (sprechen → spricht)',
        mnemonic: 'Vokal \'e\' berubah menjadi \'i\' singkat pada du dan er/sie.',
        speakText: 'sie spricht',
      },
      {
        symbol: 'er fährt',
        reading: '/eːɐ̯ fɛːɐ̯t/',
        meaning: 'Dia pergi naik kendaraan (fahren → fährt)',
        mnemonic: 'Vokal \'a\' mendapat Umlaut menjadi \'ä\' pada du dan er/sie.',
        speakText: 'er fährt',
      },
      {
        symbol: 'wir arbeiten',
        reading: '/viːɐ̯ ˈaʁbaɪ̯tn̩/',
        meaning: 'Kami bekerja (tetap -en)',
        mnemonic: 'Untuk wir/Sie/sie jamak, bentuk kata kerja tidak berubah vokal.',
        speakText: 'wir arbeiten',
      },
    ],
  },
  'de-a1-u4-kosakata-lanjut': {
    headline: 'Kenali Perangkat Cetak, File & Rapat',
    subtitle: 'Tambah kosakata benda kantor modern untuk berkomunikasi seputar printer, file digital, dan jadwal diskusi tim.',
    items: [
      {
        symbol: 'der Drucker',
        reading: '/deːɐ̯ ˈdʁʊkɐ/',
        meaning: 'Mesin printer',
        mnemonic: 'Alat cetak dokumen di kantor: \'Der Drucker hat kein Papier.\'',
        speakText: 'der Drucker',
      },
      {
        symbol: 'die Datei',
        reading: '/diː daˈtaɪ̯/',
        meaning: 'File / berkas komputer',
        mnemonic: 'File PDF atau dokumen yang dikirim lewat email.',
        speakText: 'die Datei',
      },
      {
        symbol: 'die Besprechung',
        reading: '/diː bəˈʃpʁɛçʊŋ/',
        meaning: 'Rapat kerja singkat',
        mnemonic: 'Akhiran \'-ung\' selalu bergender feminin (\'die\').',
        speakText: 'die Besprechung',
      },
      {
        symbol: 'drucken',
        reading: '/ˈdʁʊkn̩/',
        meaning: 'Mencetak dokumen',
        mnemonic: 'Kata kerja reguler: ich drucke, du druckst, wir drucken.',
        speakText: 'drucken',
      },
    ],
  },
  'de-a1-u4-praktik-terpadu': {
    headline: 'Bantu Rekan Kerja & Atur Jadwal Tim',
    subtitle: 'Latih skenario percakapan kantor yang alami: menanyakan letak barang, menjawab telepon rekan, dan menjadwalkan diskusi.',
    items: [
      {
        symbol: 'funktionieren',
        reading: '/fʊŋktsi̯oˈniːʁən/',
        meaning: 'Berfungsi / berjalan baik',
        mnemonic: 'Contoh: Das WLAN funktioniert wieder.',
        speakText: 'funktioniert',
        speakMode: 'example',
      },
      {
        symbol: 'brauchen',
        reading: '/ˈbʁaʊ̯xn̩/',
        meaning: 'Membutuhkan',
        mnemonic: 'Sering dipakai di kantor: \'Brauchen Sie Hilfe?\'.',
        speakText: 'brauchen',
      },
      {
        symbol: 'sofort',
        reading: '/zoˈfɔʁt/',
        meaning: 'Segera / langsung',
        mnemonic: 'Respons cepat yang profesional ke atasan atau klien.',
        speakText: 'sofort',
      },
      {
        symbol: 'die Hilfe',
        reading: '/diː ˈhɪlfə/',
        meaning: 'Bantuan / pertolongan',
        mnemonic: 'Contoh: Vielen Dank für Ihre Hilfe.',
        speakText: 'die Hilfe',
      },
    ],
  },
  'de-a1-u5-kontras': {
    headline: 'Bentuk Profesi Pria vs Wanita (-in)',
    subtitle: 'Di bahasa Jerman, mayoritas nama profesi wanita tinggal menambahkan akhiran \'-in\' (der Arzt → die Ärztin, der Lehrer → die Lehrerin).',
    items: [
      {
        symbol: 'die Ärztin',
        reading: '/diː ˈɛːɐ̯tstɪn/',
        meaning: 'Dokter perempuan',
        mnemonic: 'Dari \'der Arzt\' (ditambah Umlaut ä + akhiran -in).',
        speakText: 'die Ärztin',
      },
      {
        symbol: 'die Ingenieurin',
        reading: '/diː ɪnʒeˈni̯øːʁɪn/',
        meaning: 'Insinyur perempuan',
        mnemonic: 'Dari \'der Ingenieur\' + akhiran \'-in\'.',
        speakText: 'die Ingenieurin',
      },
      {
        symbol: 'als',
        reading: '/als/',
        meaning: 'Sebagai (menyebut profesi)',
        mnemonic: 'Pakai \'als\' setelah \'arbeiten\': Ich arbeite als Lehrer.',
        speakText: 'als Lehrer arbeiten',
        speakMode: 'example',
      },
      {
        symbol: 'beruflich',
        reading: '/bəˈʁuːflɪç/',
        meaning: 'Secara profesional / untuk kerja',
        mnemonic: 'Dipakai membedakan perjalanan kerja vs liburan.',
        speakText: 'beruflich',
      },
    ],
  },
  'de-a1-u5-kosakata-lanjut': {
    headline: 'Kenali Tempat Kerja & Aktivitas Tim',
    subtitle: 'Pelajari tempat kerja umum seperti rumah sakit, bengkel, toko, serta kata kerja aktivitas kerja seperti membantu dan merencanakan.',
    items: [
      {
        symbol: 'das Krankenhaus',
        reading: '/das ˈkʁaŋkn̩haʊ̯s/',
        meaning: 'Rumah sakit',
        mnemonic: 'Tempat kerja dokter dan perawat (\'die Krankenschwester\').',
        speakText: 'das Krankenhaus',
      },
      {
        symbol: 'die Werkstatt',
        reading: '/diː ˈvɛʁkʃtat/',
        meaning: 'Bengkel / ruang kerja teknik',
        mnemonic: 'Tempat kerja mekanik atau teknisi.',
        speakText: 'die Werkstatt',
      },
      {
        symbol: 'verdienen',
        reading: '/fɛɐ̯ˈdiːnən/',
        meaning: 'Menghasilkan uang / gaji',
        mnemonic: 'Menanyakan atau menyebut penghasilan.',
        speakText: 'verdienen',
      },
      {
        symbol: 'helfen',
        reading: '/ˈhɛlfn̩/',
        meaning: 'Membantu / menolong',
        mnemonic: 'Contoh: Eine Ärztin hilft kranken Menschen.',
        speakText: 'helfen',
      },
    ],
  },
  'de-a1-u5-praktik-terpadu': {
    headline: 'Diskusi Cita-Cita & Pengalaman Kerja',
    subtitle: 'Gabungkan Akkusativ dan kosakata profesi untuk bercerita tentang pekerjaan impian, wawancara ringan, dan tugas harian.',
    items: [
      {
        symbol: 'der Traumberuf',
        reading: '/deːɐ̯ ˈtʁaʊ̯mbəˌʁuːf/',
        meaning: 'Pekerjaan impian',
        mnemonic: 'Kombinasi \'der Traum\' (mimpi) + \'der Beruf\' (profesi).',
        speakText: 'der Traumberuf',
      },
      {
        symbol: 'die Erfahrung',
        reading: '/diː ɛɐ̯ˈfaːʁʊŋ/',
        meaning: 'Pengalaman kerja',
        mnemonic: 'Selalu bergender feminin (\'die Erfahrung\').',
        speakText: 'die Erfahrung',
      },
      {
        symbol: 'für',
        reading: '/fyːɐ̯/',
        meaning: 'Untuk (selalu Akkusativ)',
        mnemonic: 'Contoh: Ich brauche die Mappe für den Chef.',
        speakText: 'für den Chef',
        speakMode: 'example',
      },
      {
        symbol: 'die Aufgabe',
        reading: '/diː ˈaʊ̯fɡaːbə/',
        meaning: 'Tugas / tanggung jawab',
        mnemonic: 'Contoh: Das ist meine wichtigste Aufgabe.',
        speakText: 'die Aufgabe',
      },
    ],
  },
  'de-a1-u6-kontras': {
    headline: 'Beda Penolakan nicht vs kein Tanpa Bingung',
    subtitle: 'Ingat rumus simpel: \'kein/keine\' menggantikan \'ein/eine\' atau kata benda tanpa artikel; selain itu (kata kerja, kata sifat, benda pakai der/die/das) gunakan \'nicht\'.',
    items: [
      {
        symbol: 'keinen Stift',
        reading: '/ˈkaɪ̯nən ʃtɪft/',
        meaning: 'Tidak punya pulpen (Akkusativ mask.)',
        mnemonic: 'Karena \'der Stift\' menjadi objek \'haben\', pakai \'keinen\'.',
        speakText: 'keinen Stift',
      },
      {
        symbol: 'nicht heute',
        reading: '/nɪçt ˈhɔɪ̯tə/',
        meaning: 'Bukan hari ini',
        mnemonic: 'Menyangkal keterangan waktu memakai \'nicht\', bukan \'kein\'.',
        speakText: 'nicht heute',
      },
      {
        symbol: 'nicht richtig',
        reading: '/nɪçt ˈʁɪçtɪç/',
        meaning: 'Tidak benar / kurang tepat',
        mnemonic: 'Untuk menyangkal kata sifat (\'richtig\'), selalu pakai \'nicht\'.',
        speakText: 'nicht richtig',
      },
      {
        symbol: 'keine Ahnung',
        reading: '/ˈkaɪ̯nə ˈaːnʊŋ/',
        meaning: 'Tidak tahu sama sekali',
        mnemonic: 'Ungkapan populer sehari-hari: \'Tut mir leid, keine Ahnung!\'.',
        speakText: 'keine Ahnung',
      },
    ],
  },
  'de-a1-u6-kosakata-lanjut': {
    headline: 'Kenali Perabot Kelas, Kampus & Ujian',
    subtitle: 'Lengkapi kosakata kelas bahasa dan kuliah di Jerman: papan tulis, tugas rumah, kamus, dan perpustakaan.',
    items: [
      {
        symbol: 'die Tafel',
        reading: '/diː ˈtaːfl̩/',
        meaning: 'Papan tulis kelas',
        mnemonic: 'Benda wajib di ruang kelas bahasa Jerman.',
        speakText: 'die Tafel',
      },
      {
        symbol: 'das Heft',
        reading: '/das hɛft/',
        meaning: 'Buku tulis catatan',
        mnemonic: 'Bergender netral (\'das Heft\').',
        speakText: 'das Heft',
      },
      {
        symbol: 'die Hausaufgabe',
        reading: '/diː ˈhaʊ̯sʔaʊ̯fɡaːbə/',
        meaning: 'Pekerjaan rumah (PR)',
        mnemonic: 'Sering dipakai jamak: die Hausaufgaben.',
        speakText: 'die Hausaufgabe',
      },
      {
        symbol: 'die Bibliothek',
        reading: '/diː biblioˈteːk/',
        meaning: 'Perpustakaan kampus',
        mnemonic: 'Tempat tenang membaca buku dan belajar bersama.',
        speakText: 'die Bibliothek',
      },
    ],
  },
  'de-a1-u6-praktik-terpadu': {
    headline: 'Tanya Guru & Jawab Soal di Kelas',
    subtitle: 'Beranikan diri bertanya saat tidak paham di kelas Jerman — mulai dari meminta diulangi hingga menanyakan arti kata.',
    items: [
      {
        symbol: 'noch einmal',
        reading: '/nɔx ˈaɪ̯nmaːl/',
        meaning: 'Sekali lagi',
        mnemonic: 'Ungkapan kunci jika pengucapan guru terlalu cepat.',
        speakText: 'noch einmal',
      },
      {
        symbol: 'Was bedeutet...?',
        reading: '/vas bəˈdɔɪ̯tət/',
        meaning: 'Apa artinya...?',
        mnemonic: 'Kalimat paling sering dipakai pembelajar di kelas.',
        speakText: 'Was bedeutet das?',
        speakMode: 'example',
      },
      {
        symbol: 'verstehen',
        reading: '/fɛɐ̯ˈʃteːən/',
        meaning: 'Mengerti / paham',
        mnemonic: 'Contoh: Ich verstehe das Wort nicht.',
        speakText: 'verstehen',
      },
      {
        symbol: 'die Frage',
        reading: '/diː ˈfʁaːɡə/',
        meaning: 'Pertanyaan',
        mnemonic: 'Contoh: Entschuldigung, ich habe eine Frage.',
        speakText: 'eine Frage',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u7-kontras': {
    headline: 'Beda Hal yang Boleh, Wajib & Mampu',
    subtitle: 'Di Jerman, bedakan tajam \'können\' (mampu/bisa), \'müssen\' (wajib), dan \'dürfen\' (boleh/izin). Ingat: kata kerja kedua selalu di akhir kalimat!',
    items: [
      {
        symbol: 'können',
        reading: '/ˈkœnən/',
        meaning: 'Bisa / mampu (ich kann)',
        mnemonic: 'Dipakai untuk keahlian atau permintaan sopan.',
        speakText: 'Ich kann Deutsch sprechen.',
        speakMode: 'example',
      },
      {
        symbol: 'müssen',
        reading: '/ˈmʏsn̩/',
        meaning: 'Harus / wajib (ich muss)',
        mnemonic: 'Menyatakan kewajiban kerja, sekolah, atau aturan.',
        speakText: 'Ich muss lernen.',
        speakMode: 'example',
      },
      {
        symbol: 'dürfen',
        reading: '/ˈdʏʁfn̩/',
        meaning: 'Boleh / diizinkan (ich darf)',
        mnemonic: 'Izin masuk/foto: Hier darf man nicht rauchen.',
        speakText: 'Darf ich hier sitzen?',
        speakMode: 'example',
      },
      {
        symbol: 'wollen',
        reading: '/ˈvɔlən/',
        meaning: 'Ingin / berniat kuat (ich will)',
        mnemonic: 'Lebih tegas daripada \'möchten\' (sopan).',
        speakText: 'Ich will in Berlin arbeiten.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u7-kosakata-lanjut': {
    headline: 'Bahas Rencana Pagi Sampai Malam',
    subtitle: 'Perkaya kosakata rutinitas harian agar ceritamu dari bangun tidur hingga istirahat malam terasa natural dan spesifik.',
    items: [
      {
        symbol: 'das Frühstück',
        reading: '/das ˈfʁyːʃtʏk/',
        meaning: 'Sarapan pagi',
        mnemonic: 'Selalu bergender netral: das Frühstück.',
        speakText: 'das Frühstück',
      },
      {
        symbol: 'das Mittagessen',
        reading: '/das ˈmɪtaːkˌʔɛsn̩/',
        meaning: 'Makan siang',
        mnemonic: 'Jam makan siang di kantor Jerman umumnya pukul 12.00–13.00.',
        speakText: 'das Mittagessen',
      },
      {
        symbol: 'das Abendessen',
        reading: '/das ˈaːbn̩tˌʔɛsn̩/',
        meaning: 'Makan malam',
        mnemonic: 'Di Jerman biasanya berupa roti dan keju (\'Abendbrot\').',
        speakText: 'das Abendessen',
      },
      {
        symbol: 'spazieren gehen',
        reading: '/ʃpaˈtsiːʁən ˈɡeːən/',
        meaning: 'Jalan-jalan santai',
        mnemonic: 'Aktivitas favorit sore hari di taman Jerman.',
        speakText: 'spazieren gehen',
      },
    ],
  },
  'de-a1-u7-praktik-terpadu': {
    headline: 'Susun Jadwal Harian & Permintaan Izin',
    subtitle: 'Gabungkan modal verb dan aktivitas harian untuk menolak ajakan secara halus atau menegosiasikan waktu baru.',
    items: [
      {
        symbol: 'mitkommen',
        reading: '/ˈmɪtˌkɔmən/',
        meaning: 'Ikut pergi bersama',
        mnemonic: 'Contoh: Kannst du heute mitkommen?',
        speakText: 'mitkommen',
      },
      {
        symbol: 'heute Abend',
        reading: '/ˈhɔɪ̯tə ˈaːbn̩t/',
        meaning: 'Malam ini',
        mnemonic: 'Waktu spesifik untuk undangan nonton/makan malam.',
        speakText: 'heute Abend',
      },
      {
        symbol: 'schon',
        reading: '/ʃoːn/',
        meaning: 'Sudah',
        mnemonic: 'Contoh: Ich muss heute Abend schon arbeiten.',
        speakText: 'schon',
      },
      {
        symbol: 'keine Lust haben',
        reading: '/ˈkaɪ̯nə lʊst ˈhaːbn̩/',
        meaning: 'Sedang tidak berminat / malas',
        mnemonic: 'Ungkapan akrab antar teman saat menolak santai.',
        speakText: 'keine Lust haben',
      },
    ],
  },
  'de-a1-u8-kontras': {
    headline: 'Pahami Awalan Lepas vs Tetap Verba',
    subtitle: 'Awalan seperti \'an-, auf-, ein-, mit-, zurück-\' lepas ke ujung kalimat, sedangkan \'be-, ver-, er-\' tidak pernah lepas!',
    items: [
      {
        symbol: 'anrufen',
        reading: '/ˈanˌʁuːfn̩/',
        meaning: 'Menelepon (ich rufe ... an)',
        mnemonic: 'Awalan \'an-\' lepas ke belakang: Ich rufe dich an.',
        speakText: 'Ich rufe dich an.',
        speakMode: 'example',
      },
      {
        symbol: 'aufstehen',
        reading: '/ˈaʊ̯fˌʃteːən/',
        meaning: 'Bangun tidur (ich stehe ... auf)',
        mnemonic: 'Awalan \'auf-\' pindah ke akhir kalimat berita.',
        speakText: 'Ich stehe um sechs auf.',
        speakMode: 'example',
      },
      {
        symbol: 'verstehen',
        reading: '/fɛɐ̯ˈʃteːən/',
        meaning: 'Mengerti (tidak pernah lepas!)',
        mnemonic: 'Awalan \'ver-\' menempel erat: Ich verstehe dich (bukan stehe ver).',
        speakText: 'Ich verstehe das.',
        speakMode: 'example',
      },
      {
        symbol: 'bezahlen',
        reading: '/bəˈtsaːlən/',
        meaning: 'Membayar (tidak pernah lepas!)',
        mnemonic: 'Awalan \'be-\' menempel erat: Wir bezahlen bar.',
        speakText: 'Wir bezahlen hier.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u8-kosakata-lanjut': {
    headline: 'Kuasai Frasa Sosial Alami di Jerman',
    subtitle: 'Buat obrolan sehari-hari terasa hangat dan natural dengan respons pendek yang dipakai penutur asli setiap hari.',
    items: [
      {
        symbol: 'Kein Problem!',
        reading: '/kaɪ̯n pʁoˈbleːm/',
        meaning: 'Tidak masalah!',
        mnemonic: 'Respons ramah saat teman meminta maaf.',
        speakText: 'Kein Problem!',
      },
      {
        symbol: 'Alles klar!',
        reading: '/ˈaləs klaːɐ̯/',
        meaning: 'Siap / paham semua!',
        mnemonic: 'Sering diucapkan untuk menyetujui instruksi atau janji.',
        speakText: 'Alles klar!',
      },
      {
        symbol: 'Gern geschehen!',
        reading: '/ɡɛʁn ɡəˈʃeːən/',
        meaning: 'Sama-sama! (formal & akrab)',
        mnemonic: 'Jawaban elegan setelah orang mengucapkan \'Danke\'.',
        speakText: 'Gern geschehen!',
      },
      {
        symbol: 'aufwachen',
        reading: '/ˈaʊ̯fˌvaxn̩/',
        meaning: 'Terbangun dari tidur',
        mnemonic: 'Mirip \'aufstehen\' (bangun beranjak dari tempat tidur).',
        speakText: 'aufwachen',
      },
    ],
  },
  'de-a1-u8-praktik-terpadu': {
    headline: 'Gabungkan Rutinitas & Verba Terpisah',
    subtitle: 'Praktikkan teks harian utuh yang memakai \'aufstehen\', \'anfangen\', \'fernsehen\', \'einkaufen\', dan \'zurückkommen\' sekaligus.',
    items: [
      {
        symbol: 'fernsehen',
        reading: '/ˈfɛʁnˌzeːən/',
        meaning: 'Menonton TV (sehe ... fern)',
        mnemonic: 'Awalan \'fern-\' pindah ke akhir; ingat vokal e→ie di du/er (sieht ... fern).',
        speakText: 'fernsehen',
      },
      {
        symbol: 'zurückkommen',
        reading: '/tsuˈʁʏkˌkɔmən/',
        meaning: 'Pulang kembali (komme ... zurück)',
        mnemonic: 'Contoh: Ich komme um sechs zurück.',
        speakText: 'zurückkommen',
      },
      {
        symbol: 'anfangen',
        reading: '/ˈanˌfaŋən/',
        meaning: 'Memulai (fängt ... an)',
        mnemonic: 'Mirip \'beginnen\', tetapi \'anfangen\' terbelah: Der Film fängt an.',
        speakText: 'anfangen',
      },
      {
        symbol: 'danach',
        reading: '/daˈnaːx/',
        meaning: 'Setelah itu',
        mnemonic: 'Penanda urutan aktivitas harian.',
        speakText: 'danach',
      },
    ],
  },
  'de-a1-u9-kontras': {
    headline: 'Ubah Perintah Sopan ke Bentuk Akrab',
    subtitle: 'Bentuk perintah sopan selalu memakai \'[Verb] + Sie, bitte!\' (Kommen Sie!), sedangkan bentuk akrab ke teman buang \'du\' dan akhiran \'-st\' (Komm!).',
    items: [
      {
        symbol: 'Lesen Sie bitte!',
        reading: '/ˈleːzn̩ ziː ˈbɪtə/',
        meaning: 'Silakan Anda baca! (sopan)',
        mnemonic: 'Pakai bentuk dasar + Sie + bitte.',
        speakText: 'Lesen Sie bitte!',
      },
      {
        symbol: 'Lies bitte!',
        reading: '/liːs ˈbɪtə/',
        meaning: 'Baca ya! (akrab ke 1 teman)',
        mnemonic: 'Untuk \'du\' Imperativ, hilangkan \'-st\': lesen → Lies!.',
        speakText: 'Lies das bitte!',
        speakMode: 'example',
      },
      {
        symbol: 'Seien Sie...',
        reading: '/ˈzaɪ̯ən ziː/',
        meaning: 'Jadilah / bersikaplah... (sopan)',
        mnemonic: 'Bentuk perintah sopan khusus dari \'sein\': Seien Sie pünktlich!.',
        speakText: 'Seien Sie ruhig!',
        speakMode: 'example',
      },
      {
        symbol: 'Sei bitte...',
        reading: '/zaɪ̯ ˈbɪtə/',
        meaning: 'Jadilah... (akrab ke teman)',
        mnemonic: 'Contoh ramah: Sei bitte so lieb! (tolong baik hati ya).',
        speakText: 'Sei bitte pünktlich!',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u9-kosakata-lanjut': {
    headline: 'Pahami Tanda Peringatan & Petunjuk Umum',
    subtitle: 'Kenali frasa perintah atau peringatan yang sering tertulis di museum, stasiun kereta, lift, dan kelas bahasa Jerman.',
    items: [
      {
        symbol: 'drücken',
        reading: '/ˈdʁʏkn̩/',
        meaning: 'Dorong / tekan tombol',
        mnemonic: 'Tertulis di pintu (\'Drücken\' = dorong, \'Ziehen\' = tarik).',
        speakText: 'drücken',
      },
      {
        symbol: 'ziehen',
        reading: '/ˈtsiːən/',
        meaning: 'Tarik (pintu)',
        mnemonic: 'Lawan kata dari \'drücken\' pada pintu gedung Jerman.',
        speakText: 'ziehen',
      },
      {
        symbol: 'ruhig',
        reading: '/ˈʁuːɪç/',
        meaning: 'Tenang / pelan',
        mnemonic: 'Contoh: Bleiben Sie ganz ruhig! (tetap tenang).',
        speakText: 'ruhig',
      },
      {
        symbol: 'wichtig',
        reading: '/ˈvɪçtɪç/',
        meaning: 'Penting',
        mnemonic: 'Sering tertulis sebagai penanda info: \'Wichtiger Hinweis!\'.',
        speakText: 'wichtig',
      },
    ],
  },
  'de-a1-u9-praktik-terpadu': {
    headline: 'Beri Arahan, Tolong & Sapaan Tepat',
    subtitle: 'Latih kapan beralih dari formal \'Sie\' ke akrab \'du\' maupun merangkai kalimat perintah halus memakai kata \'bitte\' dan \'doch mal\'.',
    items: [
      {
        symbol: 'duzen / siezen',
        reading: '/ˈduːtsn̩ / ˈziːtsn̩/',
        meaning: 'Memanggil \'du\' vs memanggil \'Sie\'',
        mnemonic: 'Budaya penting di kantor/kampus Jerman sebelum ganti sapaan.',
        speakText: 'Wir können uns duzen.',
        speakMode: 'example',
      },
      {
        symbol: 'helfen',
        reading: '/ˈhɛlfn̩/',
        meaning: 'Menolong (Hilf mir! / Helfen Sie!)',
        mnemonic: 'Dalam Imperativ akrab \'e\' berubah jadi \'i\': Hilf mir bitte!.',
        speakText: 'Hilf mir bitte!',
        speakMode: 'example',
      },
      {
        symbol: 'schauen',
        reading: '/ˈʃaʊ̯ən/',
        meaning: 'Melihat / memperhatikan',
        mnemonic: 'Contoh akrab: Schau mal! (Lihat ini deh!).',
        speakText: 'Schau mal!',
        speakMode: 'example',
      },
      {
        symbol: 'sofort',
        reading: '/zoˈfɔʁt/',
        meaning: 'Sekarang juga / segera',
        mnemonic: 'Menjawab permintaan tolong dengan tanggap.',
        speakText: 'sofort',
      },
    ],
  },
  'de-a1-u10-kontras': {
    headline: 'Pilih haben vs sein di Cerita Lampau',
    subtitle: 'Dalam Perfekt, gunakan \'sein\' (bin/bist/ist/sind) khusus kata kerja perpindahan tempat/perubahan kondisi (gefahren, gegangen, geflogen), dan \'haben\' untuk aksi lainnya.',
    items: [
      {
        symbol: 'bin gefahren',
        reading: '/bɪn ɡəˈfaːʁən/',
        meaning: 'Sudah pergi naik kendaraan',
        mnemonic: 'Memakai \'bin/bist/ist\' karena ada perpindahan tempat.',
        speakText: 'Ich bin gefahren.',
        speakMode: 'example',
      },
      {
        symbol: 'bin angekommen',
        reading: '/bɪn ˈanɡəˌkɔmən/',
        meaning: 'Sudah tiba di tujuan',
        mnemonic: '\'ankommen\' pakai \'sein\' + Partizip II (an-ge-kommen).',
        speakText: 'Der Zug ist angekommen.',
        speakMode: 'example',
      },
      {
        symbol: 'habe gewartet',
        reading: '/ˈhaːbə ɡəˈvaʁtət/',
        meaning: 'Sudah menunggu',
        mnemonic: 'Menunggu bukan perpindahan tempat, jadi pakai \'haben\'.',
        speakText: 'Ich habe gewartet.',
        speakMode: 'example',
      },
      {
        symbol: 'habe gekauft',
        reading: '/ˈhaːbə ɡəˈkaʊ̯ft/',
        meaning: 'Sudah membeli',
        mnemonic: 'Aksi reguler: habe + ge-kauf-t.',
        speakText: 'Ich habe ein Ticket gekauft.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u10-kosakata-lanjut': {
    headline: 'Kenali Fasilitas Stasiun & Transportasi',
    subtitle: 'Kuasai kosakata transportasi umum Jerman: U-Bahn, S-Bahn, Straßenbahn, pindah jalur (umsteigen), dan mesin tiket.',
    items: [
      {
        symbol: 'die S-Bahn',
        reading: '/diː ˈɛsbaːn/',
        meaning: 'Kereta komuter pinggiran kota',
        mnemonic: 'Menghubungkan pusat kota dengan bandara/distrik luar.',
        speakText: 'die S-Bahn',
      },
      {
        symbol: 'die Straßenbahn',
        reading: '/diː ˈʃtʁaːsn̩baːn/',
        meaning: 'Trem kota',
        mnemonic: 'Umum disebut \'Tram\' di berbagai kota Jerman.',
        speakText: 'die Straßenbahn',
      },
      {
        symbol: 'umsteigen',
        reading: '/ˈʊmˌʃtaɪ̯ɡn̩/',
        meaning: 'Pindah kereta / transit',
        mnemonic: 'Contoh: Sie müssen am Hauptbahnhof umsteigen.',
        speakText: 'umsteigen',
      },
      {
        symbol: 'der Fahrplan',
        reading: '/deːɐ̯ ˈfaːɐ̯plaːn/',
        meaning: 'Jadwal keberangkatan kereta',
        mnemonic: 'Menunjukkan jam berangkat dan nomor peron (Gleis).',
        speakText: 'der Fahrplan',
      },
    ],
  },
  'de-a1-u10-praktik-terpadu': {
    headline: 'Tanya Arah Jalan & Ceritakan Rute',
    subtitle: 'Padukan arah kanan-kiri-lurus dengan cerita Perfekt ketika baru pulang dari perjalanan keliling kota di Jerman.',
    items: [
      {
        symbol: 'geradeaus',
        reading: '/ɡəˈʁaːdəʔaʊ̯s/',
        meaning: 'Lurus terus',
        mnemonic: 'Petunjuk arah paling umum saat ditanya di jalan.',
        speakText: 'geradeaus',
      },
      {
        symbol: 'an der Ecke',
        reading: '/an deːɐ̯ ˈɛkə/',
        meaning: 'Di sudut / tikungan jalan',
        mnemonic: 'Contoh: Links an der Ecke ist die Bank.',
        speakText: 'an der Ecke',
      },
      {
        symbol: 'gegenüber',
        reading: '/ɡeːɡn̩ˈyːbɐ/',
        meaning: 'Di seberang',
        mnemonic: 'Contoh: Das Hotel liegt gegenüber dem Bahnhof.',
        speakText: 'gegenüber',
      },
      {
        symbol: 'verpassen',
        reading: '/fɛɐ̯ˈpasn̩/',
        meaning: 'Ketinggalan (bus/kereta)',
        mnemonic: 'Partizip II: verpasst (tanpa ge-!).',
        speakText: 'verpasst',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u11-kontras': {
    headline: 'Bedakan Angka Belasan, Puluhan & Urutan',
    subtitle: 'Waspadai jebakan klasik angka Jerman: 14 vs 40 (vierzehn vs vierzig), 16 vs 60 (sechzehn vs sechzig tanpa \'s\'!), dan penyebutan tanggal berurutan (am ersten, am zweiten, am zwanzigsten).',
    items: [
      {
        symbol: 'vierzig',
        reading: '/ˈfɪʁtsɪç/',
        meaning: '40 (akhiran -zig)',
        mnemonic: 'Belasan selalu berakhir \'-zehn\', puluhan selalu \'-zig\'.',
        speakText: 'vierzig',
      },
      {
        symbol: 'sechzehn / sechzig',
        reading: '/ˈzɛçtseːn / ˈzɛçtsɪç/',
        meaning: '16 dan 60 (huruf \'s\' hilang)',
        mnemonic: 'Dari \'sechs\', huruf \'s\' hilang pada sechzehn & sechzig!',
        speakText: 'sechzehn, sechzig',
      },
      {
        symbol: 'siebzehn / siebzig',
        reading: '/ˈziːptseːn / ˈziːptsɪç/',
        meaning: '17 dan 70 (huruf \'-en\' hilang)',
        mnemonic: 'Dari \'sieben\', akhiran \'-en\' hilang di siebzehn & siebzig.',
        speakText: 'siebzehn, siebzig',
      },
      {
        symbol: 'am ersten Mai',
        reading: '/am ˈeːɐ̯stn̩ maɪ̯/',
        meaning: 'Pada tanggal 1 Mei',
        mnemonic: 'Angka tanggal 1–19 berakhiran \'-ten\' (ersten, dritten, siebten), 20+ berakhiran \'-sten\'.',
        speakText: 'am ersten Mai',
      },
    ],
  },
  'de-a1-u11-kosakata-lanjut': {
    headline: 'Kenali Tahun, Harga Ratusan & Kode Pos',
    subtitle: 'Pelajari cara menyebut tahun dalam bahasa Jerman (mis. 1998, 2026), harga ratusan euro, dan kata tanya \'Wie viele\'.',
    items: [
      {
        symbol: 'das Jahr',
        reading: '/das jaːɐ̯/',
        meaning: 'Tahun',
        mnemonic: 'Dalam tahun 1998 dibaca neunzehnhundert-achtundneunzig.',
        speakText: 'das Jahr',
      },
      {
        symbol: 'tausend',
        reading: '/ˈtaʊ̯zn̩t/',
        meaning: 'Seribu (1.000)',
        mnemonic: 'Mulai tahun 2000 dibaca zweitausend-sechsundzwanzig.',
        speakText: 'zweitausend',
        speakMode: 'example',
      },
      {
        symbol: 'wie viele',
        reading: '/viː ˈfiːlə/',
        meaning: 'Berapa banyak (bisa dihitung)',
        mnemonic: 'Selalu diikuti kata benda jamak: Wie viele Personen?',
        speakText: 'wie viele',
      },
      {
        symbol: 'die Postleitzahl',
        reading: '/diː ˈpɔstlaɪ̯ttsaːl/',
        meaning: 'Kode pos (5 digit di Jerman)',
        mnemonic: 'Biasanya disingkat PLZ pada formulir pendaftaran.',
        speakText: 'die Postleitzahl',
      },
    ],
  },
  'de-a1-u11-praktik-terpadu': {
    headline: 'Latih Tanya Jawab W-Fragen & Data Diri',
    subtitle: 'Gabungkan W-Fragen (Wer, Was, Wo, Wann, Wie lange, Wie viel) dan pertanyaan Ya/Tidak dalam wawancara pendaftaran atau janji temu.',
    items: [
      {
        symbol: 'Wie lange?',
        reading: '/viː ˈlaŋə/',
        meaning: 'Berapa lama?',
        mnemonic: 'Menanyakan durasi waktu: Wie lange dauert der Kurs?',
        speakText: 'Wie lange?',
      },
      {
        symbol: 'Wie oft?',
        reading: '/viː ɔft/',
        meaning: 'Seberapa sering?',
        mnemonic: 'Menanyakan frekuensi: Wie oft trainierst du?',
        speakText: 'Wie oft?',
      },
      {
        symbol: 'Welcher...?',
        reading: '/ˈvɛlçɐ/',
        meaning: 'Yang mana?',
        mnemonic: 'Contoh: Welches Datum haben wir heute?',
        speakText: 'Welcher Tag?',
        speakMode: 'example',
      },
      {
        symbol: 'dauern',
        reading: '/ˈdaʊ̯ɐn/',
        meaning: 'Berlangsung / makan waktu',
        mnemonic: 'Contoh: Die Fahrt dauert zwei Stunden.',
        speakText: 'dauert',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u12-kontras': {
    headline: 'Bedakan mein, dein, sein, ihr & unser',
    subtitle: 'Kata ganti pemilik disesuaikan dengan dua hal: siapa pemiliknya (ich→mein, er→sein, sie→ihr, wir→unser) DAN gender bendanya (- tanpak -e untuk der/das, pakai -e untuk die/jamak).',
    items: [
      {
        symbol: 'sein Bruder',
        reading: '/zaɪ̯n ˈbʁuːdɐ/',
        meaning: 'Saudara laki-lakinya (milik laki-laki \'er\')',
        mnemonic: 'Untuk pemilik laki-laki (\'er\'), selalu pakai \'sein/seine\'.',
        speakText: 'sein Bruder',
      },
      {
        symbol: 'ihre Schwester',
        reading: '/ˈiːʁə ˈʃvɛstɐ/',
        meaning: 'Saudara perempuannya (milik perempuan \'sie\')',
        mnemonic: 'Pemilik perempuan memakai \'ihr/ihre\'; karena Schwester \'die\', pakai \'-e\'.',
        speakText: 'ihre Schwester',
      },
      {
        symbol: 'unser Haus',
        reading: '/ˈʊnzɐ haʊ̯s/',
        meaning: 'Rumah kami (das Haus)',
        mnemonic: 'Dari \'wir\' → \'unser\' (tanpa -e untuk das Haus).',
        speakText: 'unser Haus',
      },
      {
        symbol: 'unsere Eltern',
        reading: '/ˈʊnzəʁə ˈɛltɐn/',
        meaning: 'Orang tua kami (jamak die Eltern)',
        mnemonic: 'Kata benda jamak selalu menambah \'-e\': unsere Eltern.',
        speakText: 'unsere Eltern',
      },
    ],
  },
  'de-a1-u12-kosakata-lanjut': {
    headline: 'Kenali Status Pernikahan & Saudara Besar',
    subtitle: 'Kuasai kosakata keluarga besar (kakek, nenek, paman, sepupu) serta istilah status pernikahan pada formulir Jerman.',
    items: [
      {
        symbol: 'verheiratet',
        reading: '/fɛɐ̯ˈhaɪ̯ʁaːtət/',
        meaning: 'Sudah menikah',
        mnemonic: 'Status resmi paling sering dicentang di formulir.',
        speakText: 'verheiratet',
      },
      {
        symbol: 'ledig',
        reading: '/ˈleːdɪç/',
        meaning: 'Lajang / belum menikah',
        mnemonic: 'Kolom formulir sebelah \'verheiratet\'.',
        speakText: 'ledig',
      },
      {
        symbol: 'die Großeltern',
        reading: '/diː ˈɡʁoːsˌʔɛltɐn/',
        meaning: 'Kakek dan nenek (jamak)',
        mnemonic: 'Terdiri dari der Großvater (Opa) + die Großmutter (Oma).',
        speakText: 'die Großeltern',
      },
      {
        symbol: 'die Geschwister',
        reading: '/diː ɡəˈʃvɪstɐ/',
        meaning: 'Saudara kandung (jamak gabungan)',
        mnemonic: 'Mencakup kakak dan adik sekaligus tanpa menyebut gender.',
        speakText: 'die Geschwister',
      },
    ],
  },
  'de-a1-u12-praktik-terpadu': {
    headline: 'Bercerita Tentang Keluarga & Sahabat',
    subtitle: 'Gabungkan kepemilikan, usia, profesi, dan aktivitas bersama dalam paragraf cerita perkenalan keluarga serta sahabat.',
    items: [
      {
        symbol: 'die Freundin',
        reading: '/diː ˈfʁɔɪ̯ndɪn/',
        meaning: 'Teman perempuan / pacar',
        mnemonic: 'Dengan \'eine Freundin\' biasanya berarti teman dekat; \'meine Freundin\' sering berarti pasangan.',
        speakText: 'eine Freundin',
        speakMode: 'example',
      },
      {
        symbol: 'verstehen sich gut',
        reading: '/fɛɐ̯ˈʃteːən zɪç ɡuːt/',
        meaning: 'Saling akur / cocok satu sama lain',
        mnemonic: 'Contoh: Meine Schwester und ich verstehen uns gut.',
        speakText: 'verstehen uns gut',
        speakMode: 'example',
      },
      {
        symbol: 'kennen',
        reading: '/ˈkɛnən/',
        meaning: 'Mengenal (seseorang/tempat)',
        mnemonic: 'Contoh: Ich kenne Jonas schon lange.',
        speakText: 'kennen',
      },
      {
        symbol: 'zusammenleben',
        reading: '/tsuˈzamənˌleːbn̩/',
        meaning: 'Tinggal bersama satu rumah',
        mnemonic: 'Terpisah di Present: Wir leben zusammen.',
        speakText: 'zusammenleben',
      },
    ],
  },
  'de-a1-u13-kontras': {
    headline: 'Bentuk Jamak Benda Rumah & es gibt',
    subtitle: 'Kata benda jamak di Jerman selalu memakai artikel \'die\', dan setelah ungkapan \'es gibt\' (ada) kata benda maskulin memakai \'einen / den\'!',
    items: [
      {
        symbol: 'es gibt + einen',
        reading: '/ɛs ɡɪpt ˈaɪ̯nən/',
        meaning: 'Tersedia sebuah... (maskulin)',
        mnemonic: 'Setelah \'es gibt\' selalu kasus Akkusativ: Es gibt einen Balkon.',
        speakText: 'Es gibt einen Balkon.',
        speakMode: 'example',
      },
      {
        symbol: 'die Zimmer',
        reading: '/diː ˈtsɪmɐ/',
        meaning: 'Kamar-kamar (jamak tanpa ubah)',
        mnemonic: '\'das Zimmer\' saat jamak tidak berubah bentuk: die Zimmer.',
        speakText: 'drei Zimmer',
        speakMode: 'example',
      },
      {
        symbol: 'die Stühle',
        reading: '/diː ˈʃtyːlə/',
        meaning: 'Kursi-kursi (u → ü + e)',
        mnemonic: 'Dari \'der Stuhl\' → jamak \'die Stühle\'.',
        speakText: 'vier Stühle',
        speakMode: 'example',
      },
      {
        symbol: 'die Häuser',
        reading: '/diː ˈhɔɪ̯zɐ/',
        meaning: 'Rumah-rumah (au → äu + er)',
        mnemonic: 'Dari \'das Haus\' → jamak \'die Häuser\'.',
        speakText: 'viele Häuser',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u13-kosakata-lanjut': {
    headline: 'Kenali Iklan Apartemen & Biaya Sewa',
    subtitle: 'Pahami istilah wajib saat mencari apartemen/WG di Jerman: Warmmiete vs Kaltmiete, Kaution, Möbel, dan Lage.',
    items: [
      {
        symbol: 'die Miete',
        reading: '/diː ˈmiːtə/',
        meaning: 'Biaya sewa bulanan',
        mnemonic: 'Kata kunci utama pada iklan sewa kamar/apartemen.',
        speakText: 'die Miete',
      },
      {
        symbol: 'die Nebenkosten',
        reading: '/diː ˈneːbn̩kɔstn̩/',
        meaning: 'Biaya tambahan (air, pemanas, sampah)',
        mnemonic: 'Ditambahkan ke Kaltmiete menjadi total Warmmiete.',
        speakText: 'die Nebenkosten',
      },
      {
        symbol: 'die Kaution',
        reading: '/diː kaʊ̯ˈtsi̯oːn/',
        meaning: 'Uang jaminan (deposit)',
        mnemonic: 'Biasanya sebesar 2–3 bulan sewa pokok dan dikembalikan saat pindah.',
        speakText: 'die Kaution',
      },
      {
        symbol: 'möbliert',
        reading: '/møˈbliːɐ̯t/',
        meaning: 'Sudah berperabot lengkap',
        mnemonic: 'Memiliki ranjang, lemari, meja saat disewa.',
        speakText: 'möbliert',
      },
    ],
  },
  'de-a1-u13-praktik-terpadu': {
    headline: 'Deskripsikan Rumah & Cari Kamar Kos',
    subtitle: 'Praktikkan percakapan lengkap menghubungi pemilik rumah, menjadwalkan survei kamar (Besichtigung), dan mendeskripsikan ruangan favoritmu.',
    items: [
      {
        symbol: 'die Besichtigung',
        reading: '/diː bəˈzɪçtɪɡʊŋ/',
        meaning: 'Kunjungan survei kamar/apartemen',
        mnemonic: 'Istilah penting saat janjian melihat lokasi apartemen.',
        speakText: 'die Besichtigung',
      },
      {
        symbol: 'im zweiten Stock',
        reading: '/ɪm ˈtsvaɪ̯tn̩ ʃtɔk/',
        meaning: 'Di lantai 2 (tangga Jerman)',
        mnemonic: 'Ingat: di Jerman EG (Erdgeschoss) adalah lantai dasar.',
        speakText: 'im zweiten Stock',
      },
      {
        symbol: 'ruhig',
        reading: '/ˈʁuːɪç/',
        meaning: 'Tenang / tidak bising',
        mnemonic: 'Sifat yang sangat dicari pada kamar kos mahasiswa.',
        speakText: 'ruhig',
      },
      {
        symbol: 'gefallen',
        reading: '/ɡəˈfalən/',
        meaning: 'Suka / berkesan (Das gefällt mir!)',
        mnemonic: 'Contoh: Das Zimmer gefällt mir sehr gut.',
        speakText: 'Das gefällt mir!',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u14-kontras': {
    headline: 'Bandingkan gern, lieber & am liebsten',
    subtitle: 'Hati-hati: bersama KATA KERJA pakai \'gern\' (Ich lese gern), bukan \'Ich mag lesen\'! Sedangkan bersama KATA BENDA pakai \'mögen\' (Ich mag Musik).',
    items: [
      {
        symbol: 'gern',
        reading: '/ɡɛʁn/',
        meaning: 'Suka (selalu menemani kata kerja)',
        mnemonic: 'Contoh benar: Ich koche gern. (JANGAN: Ich mag kochen).',
        speakText: 'Ich spiele gern.',
        speakMode: 'example',
      },
      {
        symbol: 'lieber',
        reading: '/ˈliːbɐ/',
        meaning: 'Lebih suka (tingkat menengah)',
        mnemonic: 'Untuk membandingkan dua aktivitas: Ich schwimme lieber als Joggen.',
        speakText: 'Ich lese lieber.',
        speakMode: 'example',
      },
      {
        symbol: 'am liebsten',
        reading: '/am ˈliːpstn̩/',
        meaning: 'Paling suka (tingkat puncak)',
        mnemonic: 'Saat ditaruh di posisi 1, langsung diikuti kata kerja: Am liebsten reise ich!',
        speakText: 'Am liebsten reise ich.',
        speakMode: 'example',
      },
      {
        symbol: 'mögen (ich mag)',
        reading: '/ˈmøːɡn̩/',
        meaning: 'Menyukai benda/makanan/orang',
        mnemonic: 'Contoh benar: Ich mag Fußball / Ich mag Kaffee.',
        speakText: 'Ich mag Kaffee.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u14-kosakata-lanjut': {
    headline: 'Kenali Musik, Olahraga & Kegiatan Akhir Pekan',
    subtitle: 'Tambah kosakata kegiatan hobi di Jerman seperti mendaki alam (wandern), klub olahraga (der Sportverein), serta instrumen musik.',
    items: [
      {
        symbol: 'wandern',
        reading: '/ˈvandɐn/',
        meaning: 'Mendaki ringan / jelajah alam',
        mnemonic: 'Kegiatan akhir pekan sangat populer di Jerman dan Austria.',
        speakText: 'wandern',
      },
      {
        symbol: 'der Verein',
        reading: '/deːɐ̯ fɛɐ̯ˈaɪ̯n/',
        meaning: 'Klub / perkumpulan hobi',
        mnemonic: 'Hampir setiap kota di Jerman punya Sportverein atau Musikverein.',
        speakText: 'der Verein',
      },
      {
        symbol: 'die Ausstellung',
        reading: '/diː ˈaʊ̯sʃtɛlʊŋ/',
        meaning: 'Pameran seni / museum',
        mnemonic: 'Akhir kata \'-ung\' selalu feminin: eine Ausstellung besuchen.',
        speakText: 'die Ausstellung',
      },
      {
        symbol: 'sammeln',
        reading: '/ˈzaml̩n/',
        meaning: 'Mengoleksi / mengumpulkan',
        mnemonic: 'Contoh: Er sammelt alte Schallplatten oder Briefmarken.',
        speakText: 'sammeln',
      },
    ],
  },
  'de-a1-u14-praktik-terpadu': {
    headline: 'Beri Rekomendasi Film & Acara Bersama',
    subtitle: 'Diskusikan film, acara akhir pekan, dan undang teman nonton atau piknik dengan respons setuju/tidak setuju yang alami.',
    items: [
      {
        symbol: 'die Idee',
        reading: '/diː iˈdeː/',
        meaning: 'Ide / gagasan',
        mnemonic: 'Sering dipakai: Gute Idee! (Ide bagus!).',
        speakText: 'Gute Idee!',
        speakMode: 'example',
      },
      {
        symbol: 'langweilig',
        reading: '/ˈlaŋvaɪ̯lɪç/',
        meaning: 'Membosankan',
        mnemonic: 'Lawan kata dari \'interessant\' / \'spannend\'.',
        speakText: 'langweilig',
      },
      {
        symbol: 'lustig',
        reading: '/ˈlʊstɪç/',
        meaning: 'Lucu / menghibur',
        mnemonic: 'Mendeskripsikan film komedi atau lelucon.',
        speakText: 'lustig',
      },
      {
        symbol: 'sich treffen',
        reading: '/zɪç ˈtʁɛfn̩/',
        meaning: 'Bertemu satu sama lain',
        mnemonic: 'Contoh: Wir treffen uns vor dem Kino.',
        speakText: 'Wir treffen uns.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u15-kontras': {
    headline: 'Beda um, am, im untuk Waktu',
    subtitle: 'Tiga kata depan waktu wajib hafal: \'um\' untuk jam tepat, \'am\' untuk hari/tanggal/akhir pekan, dan \'im\' untuk bulan serta empat musim.',
    items: [
      {
        symbol: 'um 8 Uhr',
        reading: '/ʊm axt uːɐ̯/',
        meaning: 'Pada pukul 8 (jam tepat)',
        mnemonic: 'Selalu pakai \'um\' khusus untuk angka jam.',
        speakText: 'um acht Uhr',
        speakMode: 'example',
      },
      {
        symbol: 'am Montag',
        reading: '/am ˈmoːntaːk/',
        meaning: 'Pada hari Senin (hari & tanggal)',
        mnemonic: 'Selalu pakai \'am\' untuk hari, bagian hari (kecuali Nacht), dan tanggal.',
        speakText: 'am Montag',
      },
      {
        symbol: 'im Sommer',
        reading: '/ɪm ˈzɔmɐ/',
        meaning: 'Pada musim panas (bulan & musim)',
        mnemonic: 'Semua bulan (im Januar) dan 4 musim memakai \'im\'.',
        speakText: 'im Sommer',
      },
      {
        symbol: 'in der Nacht',
        reading: '/ɪn deːɐ̯ naxt/',
        meaning: 'Di malam hari (pengecualian!)',
        mnemonic: 'Bagian hari lain pakai \'am\', tapi \'die Nacht\' memakai \'in der Nacht\'.',
        speakText: 'in der Nacht',
      },
    ],
  },
  'de-a1-u15-kosakata-lanjut': {
    headline: 'Kenali Pakaian Hangat, Sepatu & Warna',
    subtitle: 'Perkaya kosakata lemari pakaian dan aksesori untuk berbelanja pakaian sesuai kondisi cuaca empat musim di Jerman.',
    items: [
      {
        symbol: 'der Mantel',
        reading: '/deːɐ̯ ˈmantl̩/',
        meaning: 'Mantel panjang musim dingin',
        mnemonic: 'Lebih tebal dan panjang dibandingkan \'die Jacke\'.',
        speakText: 'der Mantel',
      },
      {
        symbol: 'der Pullover',
        reading: '/deːɐ̯ pʊˈloːvɐ/',
        meaning: 'Sweter hangat',
        mnemonic: 'Wajib punya saat musim gugur dan dingin.',
        speakText: 'der Pullover',
      },
      {
        symbol: 'die Schuhe',
        reading: '/diː ˈʃuːə/',
        meaning: 'Sepatu (jamak)',
        mnemonic: 'Contoh: Ich brauche warme Schuhe für den Winter.',
        speakText: 'die Schuhe',
      },
      {
        symbol: 'tragen',
        reading: '/ˈtʁaːɡn̩/',
        meaning: 'Memakai / mengenakan pakaian',
        mnemonic: 'Hati-hati konjugasi du/er: du trägst, er trägt (a → ä!).',
        speakText: 'trägt',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u15-praktik-terpadu': {
    headline: 'Bahas Cuaca & Coba Baju di Toko',
    subtitle: 'Praktikkan obrolan sehari-hari tentang prakiraan cuaca minggu ini serta percakapan mencoba ukuran baju di ruang ganti toko Jerman.',
    items: [
      {
        symbol: 'anprobieren',
        reading: '/ˈanpʁoˌbiːʁən/',
        meaning: 'Mencoba pakaian di ruang ganti',
        mnemonic: 'Contoh: Kann ich die Jacke kurz anprobieren?',
        speakText: 'anprobieren',
      },
      {
        symbol: 'die Umkleidekabine',
        reading: '/diː ˈʊmklaɪ̯dəkaˌbiːnə/',
        meaning: 'Ruang pas / kamar ganti toko',
        mnemonic: 'Biasa disebut singkat: die Kabine.',
        speakText: 'die Umkleidekabine',
      },
      {
        symbol: 'zu groß / zu klein',
        reading: '/tsuː ɡʁoːs / tsuː klaɪ̯n/',
        meaning: 'Kebesaran / kekecilan',
        mnemonic: 'Saat ukuran baju kurang cocok di badan.',
        speakText: 'zu groß, zu klein',
      },
      {
        symbol: 'scheinen',
        reading: '/ˈʃaɪ̯nən/',
        meaning: 'Bersinar (Die Sonne scheint)',
        mnemonic: 'Untuk cuaca cerah tanpa mendung.',
        speakText: 'Die Sonne scheint.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u16-kontras': {
    headline: 'Beda war/hatte & tut/tun weh',
    subtitle: 'Dalam bentuk lampau singkat (Präteritum), \'war\' menyatakan kondisi/tempat (dulu sakit/di klinik) sedangkan \'hatte\' menyatakan kepemilikan (dulu demam/punya jadwal). Untuk keluhan sakit, tunggal pakai \'tut weh\' dan jamak \'tun weh\'.',
    items: [
      {
        symbol: 'ich war',
        reading: '/ɪç vaːɐ̯/',
        meaning: 'Saya dulu berada / bersikap (sein)',
        mnemonic: 'Dipakai untuk kondisi/lokasi kemarin: Gestern war ich krank.',
        speakText: 'Ich war krank.',
        speakMode: 'example',
      },
      {
        symbol: 'ich hatte',
        reading: '/ɪç ˈhatə/',
        meaning: 'Saya dulu punya (haben)',
        mnemonic: 'Dipakai untuk gejala sakit/agenda kemarin: Ich hatte Fieber.',
        speakText: 'Ich hatte Fieber.',
        speakMode: 'example',
      },
      {
        symbol: 'tut weh',
        reading: '/tuːt veː/',
        meaning: 'Sakit (1 bagian tubuh tunggal)',
        mnemonic: 'Contoh: Mein Rücken tut weh. (Punggung saya sakit).',
        speakText: 'Mein Kopf tut weh.',
        speakMode: 'example',
      },
      {
        symbol: 'tun weh',
        reading: '/tuːn veː/',
        meaning: 'Sakit (bagian tubuh jamak)',
        mnemonic: 'Contoh: Meine Beine tun weh. (Kedua kaki saya sakit).',
        speakText: 'Meine Füße tun weh.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u16-kosakata-lanjut': {
    headline: 'Kenali Obat, Apotek & Surat Sakit Kerja',
    subtitle: 'Pelajari kosakata penting ketika membeli obat di apotek Jerman (die Apotheke) atau meminta surat keterangan sakit untuk kantor/kampus.',
    items: [
      {
        symbol: 'die Apotheke',
        reading: '/diː apoˈteːkə/',
        meaning: 'Apotek',
        mnemonic: 'Ditandai huruf \'A\' merah di jalanan kota Jerman.',
        speakText: 'die Apotheke',
      },
      {
        symbol: 'das Rezept',
        reading: '/das ʁeˈtsɛpt/',
        meaning: 'Resep dokter (atau resep masak)',
        mnemonic: 'Obat keras di Jerman wajib pakai \'Rezept\' dari dokter.',
        speakText: 'das Rezept',
      },
      {
        symbol: 'die Tablette',
        reading: '/diː taˈblɛtə/',
        meaning: 'Obat tablet / pil',
        mnemonic: 'Biasanya diminum 1–3 kali sehari setelah makan.',
        speakText: 'die Tablette',
      },
      {
        symbol: 'die Krankschreibung',
        reading: '/diː ˈkʁaŋkʃʁaɪ̯bʊŋ/',
        meaning: 'Surat keterangan sakit dokter',
        mnemonic: 'Wajib diserahkan ke tempat kerja/kampus saat absen sakit.',
        speakText: 'die Krankschreibung',
      },
    ],
  },
  'de-a1-u16-praktik-terpadu': {
    headline: 'Periksa ke Dokter & Beri Saran Sehat',
    subtitle: 'Praktikkan alur berobat di klinik Jerman: menelepon daftar janji (Praxis), menjelaskan gejala ke dokter, dan menyemangati teman yang sakit.',
    items: [
      {
        symbol: 'die Praxis',
        reading: '/diː ˈpʁaksɪs/',
        meaning: 'Klinik praktik dokter',
        mnemonic: 'Di Jerman dokter umum buka tempat praktik (\'Arztpraxis\').',
        speakText: 'die Praxis',
      },
      {
        symbol: 'die Versichertenkarte',
        reading: '/diː fɛɐ̯ˈzɪçɐtn̩kaʁtə/',
        meaning: 'Kartu asuransi kesehatan',
        mnemonic: 'Wajib dibawa setiap kunjungan dokter di Jerman.',
        speakText: 'die Versichertenkarte',
      },
      {
        symbol: 'Gute Besserung!',
        reading: '/ˈɡuːtə ˈbɛsəʁʊŋ/',
        meaning: 'Semoga lekas sembuh!',
        mnemonic: 'Ucapan wajib saat teman sedang sakit atau dirawat.',
        speakText: 'Gute Besserung!',
      },
      {
        symbol: 'gesund',
        reading: '/ɡəˈzʊnt/',
        meaning: 'Sehat',
        mnemonic: 'Lawan kata dari \'krank\'.',
        speakText: 'gesund',
      },
    ],
  },
  'de-a1-u17-kontras': {
    headline: 'Beda Bahan Tanpa Artikel vs Benda Satuan',
    subtitle: 'Bahan curah atau cairan tak terhitung (Reis, Mehl, Zucker, Milch, Öl) disebut tanpa \'ein/eine\', sedangkan satu buah utuh tetap memakai artikelnya (ein Apfel, eine Banane).',
    items: [
      {
        symbol: 'Reis und Öl',
        reading: '/ʁaɪ̯s ʊnt øːl/',
        meaning: 'Nasi/beras dan minyak (tanpa artikel)',
        mnemonic: 'Jangan tulis \'ein Reis\' saat menyebut bahan makanan umum.',
        speakText: 'Ich kaufe Reis und Öl.',
        speakMode: 'example',
      },
      {
        symbol: 'eine Zwiebel',
        reading: '/ˈaɪ̯nə ˈtsviːbl̩/',
        meaning: 'Satu buah bawang bombai',
        mnemonic: 'Sayuran utuh yang dihitung per buah memakai \'eine/einen\'.',
        speakText: 'eine Zwiebel schneiden',
        speakMode: 'example',
      },
      {
        symbol: 'keine Butter',
        reading: '/ˈkaɪ̯nə ˈbʊtɐ/',
        meaning: 'Tidak ada mentega (Negasi Nullartikel)',
        mnemonic: 'Untuk meniadakan bahan makanan tanpa artikel, pakai \'kein/keine\'.',
        speakText: 'Wir haben keine Butter.',
        speakMode: 'example',
      },
      {
        symbol: 'frisch',
        reading: '/fʁɪʃ/',
        meaning: 'Segar (sayur/buah/roti)',
        mnemonic: 'Contoh: frisches Obst vom Wochenmarkt.',
        speakText: 'frisches Obst',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u17-kosakata-lanjut': {
    headline: 'Kenali Bumbu, Rasa & Cara Memasak',
    subtitle: 'Pelajari kata kerja memasak di dapur (memotong, menggoreng, merebus) serta empat kata rasa dasar masakan.',
    items: [
      {
        symbol: 'braten',
        reading: '/ˈbʁaːtn̩/',
        meaning: 'Menggoreng / menumis di wajan',
        mnemonic: 'Contoh: das Gemüse in der Pfanne braten.',
        speakText: 'braten',
      },
      {
        symbol: 'schneiden',
        reading: '/ˈʃnaɪ̯dn̩/',
        meaning: 'Memotong dengan pisau',
        mnemonic: 'Contoh: die Tomaten klein schneiden.',
        speakText: 'schneiden',
      },
      {
        symbol: 'süß / salzig',
        reading: '/zyːs / ˈzaltsɪç/',
        meaning: 'Manis / asin',
        mnemonic: 'Dua rasa utama masakan dan kue.',
        speakText: 'süß, salzig',
      },
      {
        symbol: 'sauer / scharf',
        reading: '/ˈzaʊ̯ɐ / ʃaʁf/',
        meaning: 'Asam / pedas',
        mnemonic: 'Lemon = sauer; sambal/cabai = scharf.',
        speakText: 'sauer, scharf',
      },
    ],
  },
  'de-a1-u17-praktik-terpadu': {
    headline: 'Masak Bareng & Bagikan Resep Praktis',
    subtitle: 'Gabungkan kosakata dapur, bahan makanan, dan kata urutan untuk mengajak teman memasak bersama serta memuji hidangan.',
    items: [
      {
        symbol: 'das Rezept',
        reading: '/das ʁeˈtsɛpt/',
        meaning: 'Resep masakan (atau resep dokter)',
        mnemonic: 'Contoh: Das Rezept ist sehr einfach!.',
        speakText: 'ein einfaches Rezept',
        speakMode: 'example',
      },
      {
        symbol: 'der Hunger / der Durst',
        reading: '/deːɐ̯ ˈhʊŋɐ / deːɐ̯ dʊʁst/',
        meaning: 'Rasa lapar / rasa haus',
        mnemonic: 'Pakai \'haben\': Ich habe großen Hunger!.',
        speakText: 'der Hunger, der Durst',
      },
      {
        symbol: 'Guten Appetit!',
        reading: '/ˈɡuːtn̩ apeˈtiːt/',
        meaning: 'Selamat makan!',
        mnemonic: 'Selalu diucapkan bersama sebelum mulai menyantap hidangan.',
        speakText: 'Guten Appetit!',
      },
      {
        symbol: 'einladen',
        reading: '/ˈaɪ̯nˌlaːdn̩/',
        meaning: 'Mengundang (makan/acara)',
        mnemonic: 'Contoh: Ich lade dich zum Abendessen ein.',
        speakText: 'Ich lade dich ein.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u18-kontras': {
    headline: 'Beda Takaran Tunggal vs Kemasan Jamak',
    subtitle: 'Satuan ukuran berat/isi (Kilo, Gramm, Pfund, Liter) TETAP tunggal walau jumlahnya banyak (drei Kilo), sedangkan jenis wadah/kemasan (Flasche, Dose, Becher, Packung) BERUBAH jamak (zwei Flaschen)!',
    items: [
      {
        symbol: 'drei Kilo Äpfel',
        reading: '/dʁaɪ̯ ˈkiːlo ˈɛpfl̩/',
        meaning: 'Tiga kilo apel (\'Kilo\' tanpa -s!)',
        mnemonic: 'Satuan berat Jerman tidak pernah ditambah \'-s\' setelah angka.',
        speakText: 'drei Kilo Äpfel',
      },
      {
        symbol: 'zwei Flaschen',
        reading: '/tsvaɪ̯ ˈflaʃn̩/',
        meaning: 'Dua botol (\'Flasche\' menjadi jamak \'-n\')',
        mnemonic: 'Kemasan benda feminin berakhiran \'-e\' menambah \'-n\' saat jamak.',
        speakText: 'zwei Flaschen Wasser',
        speakMode: 'example',
      },
      {
        symbol: 'zwei Packungen',
        reading: '/tsvaɪ̯ ˈpakʊŋən/',
        meaning: 'Dua bungkus / kemasan (\'-en\')',
        mnemonic: 'Akhiran \'-ung\' selalu ditambah \'-en\' untuk jumlah jamak.',
        speakText: 'zwei Packungen Tee',
        speakMode: 'example',
      },
      {
        symbol: 'ein Becher Joghurt',
        reading: '/aɪ̯n ˈbɛçɐ ˈjoːɡʊʁt/',
        meaning: 'Satu cup/wadah kecil yoghurt',
        mnemonic: 'Wadah gelas plastik seperti krim dan yoghurt disebut \'der Becher\'.',
        speakText: 'ein Becher Joghurt',
      },
    ],
  },
  'de-a1-u18-kosakata-lanjut': {
    headline: 'Kenali Kasir, Kantong & Uang Jaminan Botol',
    subtitle: 'Saat belanja di supermarket Jerman (REWE, Edeka, Aldi, Lidl), kamu wajib mengenal sistem \'Pfand\' (deposit botol), kasir, dan struk belanja.',
    items: [
      {
        symbol: 'das Pfand',
        reading: '/das pfant/',
        meaning: 'Uang jaminan botol/kaleng daur ulang',
        mnemonic: 'Biasanya 0,25€ per botol plastik/kaleng yang kembali saat dikembalikan ke mesin Pfandautomat.',
        speakText: 'Pfand zurückgeben',
        speakMode: 'example',
      },
      {
        symbol: 'die Kasse',
        reading: '/diː ˈkasə/',
        meaning: 'Meja kasir pembayaran',
        mnemonic: 'Biasa diumumkan: \'Kasse zwei wird geöffnet!\'.',
        speakText: 'an der Kasse',
        speakMode: 'example',
      },
      {
        symbol: 'der Kassenbon',
        reading: '/deːɐ̯ ˈkasn̩bɔŋ/',
        meaning: 'Struk belanja supermarket',
        mnemonic: 'Sering ditanya kasir: \'Brauchen Sie den Bon?\'.',
        speakText: 'der Kassenbon',
      },
      {
        symbol: 'die Tüte',
        reading: '/diː ˈtyːtə/',
        meaning: 'Kantong belanja',
        mnemonic: 'Di Jerman kantong belanja berbayar; bawa tas kain sendiri!',
        speakText: 'eine Tüte brauchen',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u18-praktik-terpadu': {
    headline: 'Bandingkan Harga, Diskon & Belanja Cermat',
    subtitle: 'Praktikkan membaca label promo, membandingkan harga satuan per kilo (Grundpreis), dan bertanya posisi rak di supermarket.',
    items: [
      {
        symbol: 'das Sonderangebot',
        reading: '/das ˈzɔndɐˌʔanɡəboːt/',
        meaning: 'Promo diskon spesial',
        mnemonic: 'Biasa ditandai label kuning/merah \'Angebot\' atau \'%\'.',
        speakText: 'im Sonderangebot',
        speakMode: 'example',
      },
      {
        symbol: 'günstig',
        reading: '/ˈɡʏnstɪç/',
        meaning: 'Terjangkau / hemat',
        mnemonic: 'Lebih sopan & positif daripada \'billig\' (murahan).',
        speakText: 'sehr günstig',
        speakMode: 'example',
      },
      {
        symbol: 'das Regal',
        reading: '/das ʁeˈɡaːl/',
        meaning: 'Rak barang di toko',
        mnemonic: 'Contoh: Der Reis steht im dritten Regal links.',
        speakText: 'im Regal',
        speakMode: 'example',
      },
      {
        symbol: 'frisch',
        reading: '/fʁɪʃ/',
        meaning: 'Segar / baru dibuat',
        mnemonic: 'Cek kualitas buah, sayur, dan daging.',
        speakText: 'frisch',
      },
    ],
  },
  'de-a1-u19-kontras': {
    headline: 'Negara Tanpa Artikel vs Pakai Artikel',
    subtitle: 'Mayoritas nama negara tidak memakai artikel (aus/in/nach Indonesien), tetapi ada kelompok negara wajib artikel seperti \'die Schweiz\' (Swiss), \'die Türkei\' (Turki), dan \'die USA\' (jamak).',
    items: [
      {
        symbol: 'aus der Schweiz',
        reading: '/aʊ̯s deːɐ̯ ʃvaɪ̯ts/',
        meaning: 'Berasal dari Swiss',
        mnemonic: '\'die Schweiz\' wajib pakai artikel: aus/in der Schweiz (diam) & in die Schweiz (arah).',
        speakText: 'aus der Schweiz',
      },
      {
        symbol: 'in die Türkei',
        reading: '/ɪn diː tʏʁˈkaɪ̯/',
        meaning: 'Pergi ke Turki',
        mnemonic: 'Negara feminin memakai \'in die...\' untuk tujuan pergi, bukan \'nach\'.',
        speakText: 'in die Türkei',
      },
      {
        symbol: 'in den USA',
        reading: '/ɪn deːn uːʔɛsˈʔaː/',
        meaning: 'Berada di Amerika Serikat',
        mnemonic: 'Karena jamak (die USA), lokasi menjadi \'in den USA\', tujuan \'in die USA\'.',
        speakText: 'in den USA',
      },
      {
        symbol: 'nach Österreich',
        reading: '/naːx ˈøːstəʁaɪ̯ç/',
        meaning: 'Pergi ke Austria',
        mnemonic: 'Austria & Jerman tidak berartikel → pakai \'nach\'.',
        speakText: 'nach Österreich',
      },
    ],
  },
  'de-a1-u19-kosakata-lanjut': {
    headline: 'Kenali Kewarganegaraan & Bahasa Dunia',
    subtitle: 'Bedakan dengan jelas antara nama negara (Indonesien), kata sifat kebangsaan (indonesisch), dan sebutan warga negaranya (Indonesier / Indonesierin).',
    items: [
      {
        symbol: 'die Muttersprache',
        reading: '/diː ˈmʊtɐʃpʁaːxə/',
        meaning: 'Bahasa ibu / bahasa pertama',
        mnemonic: 'Sering ditanya saat perkenalan internasional.',
        speakText: 'die Muttersprache',
      },
      {
        symbol: 'die Fremdsprache',
        reading: '/diː ˈfʁɛmtʃpʁaːxə/',
        meaning: 'Bahasa asing yang dipelajari',
        mnemonic: 'Deutsch ist meine erste Fremdsprache.',
        speakText: 'die Fremdsprache',
      },
      {
        symbol: 'international',
        reading: '/ɪntɐnatsi̯oˈnaːl/',
        meaning: 'Internasional / lintas negara',
        mnemonic: 'Contoh: Wir haben eine internationale Gruppe.',
        speakText: 'sehr international',
        speakMode: 'example',
      },
      {
        symbol: 'das Ausland',
        reading: '/das ˈaʊ̯slant/',
        meaning: 'Luar negeri',
        mnemonic: 'Contoh: Im Ausland lernt man viel Neues.',
        speakText: 'im Ausland',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u19-praktik-terpadu': {
    headline: 'Ngobrol Asal Budaya & Tradisi Negara',
    subtitle: 'Diskusikan perbedaan kebiasaan, makanan khas, dan pengalaman berkunjung ke negara lain dalam percakapan hangat A1.',
    items: [
      {
        symbol: 'die Kultur',
        reading: '/diː kʊlˈtuːɐ̯/',
        meaning: 'Budaya / kebudayaan',
        mnemonic: 'Selalu feminin: eine interessante Kultur.',
        speakText: 'die Kultur',
      },
      {
        symbol: 'die Heimat',
        reading: '/diː ˈhaɪ̯maːt/',
        meaning: 'Tanah air / kampung halaman',
        mnemonic: 'Ungkapan penuh rasa hangat tentang tempat asal.',
        speakText: 'meine Heimat',
        speakMode: 'example',
      },
      {
        symbol: 'die Hauptstadt',
        reading: '/diː ˈhaʊ̯ptʃtat/',
        meaning: 'Ibu kota negara',
        mnemonic: 'Contoh: Berlin ist die Hauptstadt von Deutschland.',
        speakText: 'die Hauptstadt',
      },
      {
        symbol: 'anders',
        reading: '/ˈandɐs/',
        meaning: 'Berbeda',
        mnemonic: 'Contoh: Das Wetter hier ist ganz anders.',
        speakText: 'ganz anders',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u20-kontras': {
    headline: 'Beda Memasang, Mematikan & Merapikan',
    subtitle: 'Di rumah Jerman, bedakan pasangan verba terpisah: \'anmachen / ausmachen\' (menyalakan / mematikan lampu/kompor) vs \'aufmachen / zumachen\' (membuka / menutup pintu/jendela).',
    items: [
      {
        symbol: 'anmachen / ausmachen',
        reading: '/ˈanˌmaxn̩ / ˈaʊ̯sˌmaxn̩/',
        meaning: 'Menyalakan / mematikan alat listrik & lampu',
        mnemonic: 'Untuk lampu, kompor, TV, musik: Mach bitte das Licht aus!.',
        speakText: 'Mach das Licht an!',
        speakMode: 'example',
      },
      {
        symbol: 'aufmachen / zumachen',
        reading: '/ˈaʊ̯fˌmaxn̩ / ˈtsuːˌmaxn̩/',
        meaning: 'Membuka / menutup pintu, jendela, botol',
        mnemonic: 'Jangan tertukar dengan an/aus! Pintu/jendela pakai auf/zu.',
        speakText: 'Mach das Fenster auf!',
        speakMode: 'example',
      },
      {
        symbol: 'aufräumen',
        reading: '/ˈaʊ̯fˌʁɔɪ̯mən/',
        meaning: 'Merapikan ruangan/meja',
        mnemonic: 'Contoh: Wir räumen heute das Zimmer auf.',
        speakText: 'Ich räume auf.',
        speakMode: 'example',
      },
      {
        symbol: 'wegbringen',
        reading: '/ˈvɛkˌbʁɪŋən/',
        meaning: 'Membuang/mengantar keluar (sampah)',
        mnemonic: 'Contoh: Ich bringe den Müll weg.',
        speakText: 'den Müll wegbringen',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u20-kosakata-lanjut': {
    headline: 'Kenali Perabot Dapur & Alat Kebersihan',
    subtitle: 'Hafalkan nama peralatan dapur dan kebersihan (kulkas, kompor, mesin cuci, piring, gelas) untuk aktivitas kos atau rumah tangga.',
    items: [
      {
        symbol: 'der Kühlschrank',
        reading: '/deːɐ̯ ˈkyːlʃʁaŋk/',
        meaning: 'Lemari es / kulkas',
        mnemonic: 'Penyimpanan susu, telur, dan sayur segar.',
        speakText: 'der Kühlschrank',
      },
      {
        symbol: 'der Herd',
        reading: '/deːɐ̯ heːɐ̯t/',
        meaning: 'Kompor dapur',
        mnemonic: 'Pastikan mati (\'aus\') sebelum meninggalkan rumah.',
        speakText: 'der Herd',
      },
      {
        symbol: 'die Waschmaschine',
        reading: '/diː ˈvaʃmaˌʃiːnə/',
        meaning: 'Mesin cuci pakaian',
        mnemonic: 'Bergender feminin (\'die Waschmaschine\').',
        speakText: 'die Waschmaschine',
      },
      {
        symbol: 'das Geschirr',
        reading: '/das ɡəˈʃɪʁ/',
        meaning: 'Piring, gelas & peralatan makan',
        mnemonic: 'Kata benda kolektif netral (tanpa jamak).',
        speakText: 'das Geschirr',
      },
    ],
  },
  'de-a1-u20-praktik-terpadu': {
    headline: 'Bagi Jadwal Kebersihan di Apartemen WG',
    subtitle: 'Praktikkan membuat daftar tugas mingguan (Putzplan) bersama teman sekamar secara adil dan santai.',
    items: [
      {
        symbol: 'der Putzplan',
        reading: '/deːɐ̯ ˈpʊtsplaːn/',
        meaning: 'Jadwal piket kebersihan (WG)',
        mnemonic: 'Papan jadwal siapa membersihkan dapur/kamar mandi tiap minggu.',
        speakText: 'der Putzplan',
      },
      {
        symbol: 'saugen / wischen',
        reading: '/ˈzaʊ̯ɡn̩ / ˈvɪʃn̩/',
        meaning: 'Menyedot debu / mengepel lantai',
        mnemonic: 'Dua pekerjaan bersih lantai utama di Jerman.',
        speakText: 'saugen, wischen',
      },
      {
        symbol: 'sauber',
        reading: '/ˈzaʊ̯bɐ/',
        meaning: 'Bersih',
        mnemonic: 'Setelah beres-beres: Jetzt ist alles wieder sauber!.',
        speakText: 'alles sauber',
        speakMode: 'example',
      },
      {
        symbol: 'dran sein',
        reading: '/dʁan zaɪ̯n/',
        meaning: 'Giliran seseorang',
        mnemonic: 'Contoh: Diese Woche bist du dran! (Minggu ini giliranmu!).',
        speakText: 'Du bist dran.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u21-kontras': {
    headline: 'Beda Email Santai vs Surat Resmi',
    subtitle: 'Di ujian Goethe A1 Schreiben Teil 2 maupun kehidupan Jerman, pilih salam sesuai penerima: \'Lieber/Liebe ... + Liebe Grüße\' untuk teman, sedangkan \'Sehr geehrte Damen und Herren + Mit freundlichen Grüßen\' untuk kantor/guru/hotel.',
    items: [
      {
        symbol: 'Liebe Anna,',
        reading: '/ˈliːbə ˈana/',
        meaning: 'Untuk teman perempuan',
        mnemonic: 'Akhiran \'-e\' selalu untuk nama perempuan (Liebe Maria,).',
        speakText: 'Liebe Anna',
      },
      {
        symbol: 'Lieber Lukas,',
        reading: '/ˈliːbɐ ˈluːkas/',
        meaning: 'Untuk teman laki-laki',
        mnemonic: 'Akhiran \'-er\' selalu untuk nama laki-laki (Lieber Lukas,).',
        speakText: 'Lieber Lukas',
      },
      {
        symbol: 'Sehr geehrte Damen und Herren,',
        reading: '/zeːɐ̯ ɡəˈeːɐ̯tə ˈdaːmən ʊnt ˈhɛʁən/',
        meaning: 'Salam resmi ke kantor/instansi',
        mnemonic: 'Dipakai jika nama penerima belum diketahui.',
        speakText: 'Sehr geehrte Damen und Herren',
      },
      {
        symbol: 'Mit freundlichen Grüßen',
        reading: '/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩/',
        meaning: 'Salam penutup resmi (Hormat saya)',
        mnemonic: 'Penutup standar surat resmi, sekolah, hotel, atau kantor.',
        speakText: 'Mit freundlichen Grüßen',
      },
    ],
  },
  'de-a1-u21-kosakata-lanjut': {
    headline: 'Kenali Jenis Surat, Ucapan & Konfirmasi',
    subtitle: 'Pelajari kosakata seputar korespondensi singkat: membalas pesan, ucapan selamat ulang tahun/sukses, dan mengonfirmasi kehadiran (zusagen/absagen).',
    items: [
      {
        symbol: 'die Antwort',
        reading: '/diː ˈantvɔʁt/',
        meaning: 'Jawaban / balasan pesan',
        mnemonic: 'Contoh: Vielen Dank für Ihre schnelle Antwort.',
        speakText: 'die Antwort',
      },
      {
        symbol: 'zusagen / absagen',
        reading: '/ˈtsuːˌzaːɡn̩ / ˈapˌzaːɡn̩/',
        meaning: 'Mengiyakan hadir / membatalkan hadir',
        mnemonic: 'Contoh: Leider muss ich für heute absagen.',
        speakText: 'zusagen, absagen',
      },
      {
        symbol: 'Herzlichen Glückwunsch!',
        reading: '/ˈhɛʁtslɪçn̩ ˈɡlʏkvʊnʃ/',
        meaning: 'Selamat! (ultah / kelulusan / sukses)',
        mnemonic: 'Ucapan selamat serbaguna di kartu ucapan Jerman.',
        speakText: 'Herzlichen Glückwunsch!',
      },
      {
        symbol: 'Alles Gute!',
        reading: '/ˈaləs ˈɡuːtə/',
        meaning: 'Semoga segala yang terbaik!',
        mnemonic: 'Umum dipakai saat ulang tahun atau perpisahan kerja.',
        speakText: 'Alles Gute zum Geburtstag!',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u21-praktik-terpadu': {
    headline: 'Susun Surat 30 Kata Berstandar Goethe',
    subtitle: 'Latih menjawab ketiga poin pertanyaan pada tugas menulis surat Goethe A1 (Schreiben Teil 2): alasan menulis, tanya info spesifik, dan salam penutup!',
    items: [
      {
        symbol: 'Wann / Wo',
        reading: '/van / voː/',
        meaning: 'Kapan / Di mana (poin tanya surat)',
        mnemonic: 'Di email ujian, pastikan menjawab semua 3 poin soal!',
        speakText: 'Wann, Wo',
      },
      {
        symbol: 'mitbringen',
        reading: '/ˈmɪtˌbʁɪŋən/',
        meaning: 'Membawa ikut untuk acara',
        mnemonic: 'Tanyakan: Was soll ich mitbringen? (Apa yang harus kubawa?).',
        speakText: 'Was soll ich mitbringen?',
        speakMode: 'example',
      },
      {
        symbol: 'der Anhang',
        reading: '/deːɐ̯ ˈanhaŋ/',
        meaning: 'Lampiran file email (attachment)',
        mnemonic: 'Contoh: Im Anhang finden Sie mein Formular.',
        speakText: 'im Anhang',
        speakMode: 'example',
      },
      {
        symbol: 'bis bald',
        reading: '/bɪs balt/',
        meaning: 'Sampai bertemu segera',
        mnemonic: 'Salam akrab manis sebelum menutup pesan.',
        speakText: 'Bis bald!',
      },
    ],
  },
  'de-a1-u22-kontras': {
    headline: 'Beda Istilah Formulir & Urusan Loket',
    subtitle: 'Pada formulir resmi maupun Goethe Schreiben Teil 1, bedakan kolom penting: Geburtsdatum (tanggal lahir) vs Geburtsort (kota lahir), Staatsangehörigkeit (kewarganegaraan), dan Unterschrift (tanda tangan).',
    items: [
      {
        symbol: 'der Geburtsort',
        reading: '/deːɐ̯ ɡəˈbuːɐ̯tsʔɔʁt/',
        meaning: 'Tempat / kota kelahiran',
        mnemonic: 'Berisi nama kota tempatmu lahir (mis. Jakarta, Surabaya).',
        speakText: 'der Geburtsort',
      },
      {
        symbol: 'die Staatsangehörigkeit',
        reading: '/diː ˈʃtaːtsʔanɡəhøːʁɪçkaɪ̯t/',
        meaning: 'Kewarganegaraan',
        mnemonic: 'Contoh isi: indonesisch / deutsch.',
        speakText: 'die Staatsangehörigkeit',
      },
      {
        symbol: 'die IBAN',
        reading: '/diː ˈiːban/',
        meaning: 'Nomor rekening bank standar Eropa',
        mnemonic: 'Dibutuhkan untuk transfer bank atau pembayaran sewa apartemen di Jerman.',
        speakText: 'die IBAN',
      },
      {
        symbol: 'ausfüllen',
        reading: '/ˈaʊ̯sˌfʏlən/',
        meaning: 'Mengisi formulir secara lengkap',
        mnemonic: 'Kata kerja terpisah: Ich fülle das Formular aus.',
        speakText: 'ausfüllen',
      },
    ],
  },
  'de-a1-u22-kosakata-lanjut': {
    headline: 'Kenali ATM, Uang Tunai & Kantor Kota',
    subtitle: 'Tambah kosakata perbankan dan layanan publik kota (Bürgeramt): menarik uang di ATM, surat, perangko, dan melapor alamat tinggal (Anmeldung).',
    items: [
      {
        symbol: 'der Geldautomat',
        reading: '/deːɐ̯ ˈɡɛltʔaʊ̯toˌmaːt/',
        meaning: 'Mesin ATM penarik uang',
        mnemonic: 'Di Jerman biasanya berada di depan bank Sparkasse/Volksbank/DB.',
        speakText: 'der Geldautomat',
      },
      {
        symbol: 'Geld abheben',
        reading: '/ɡɛlt ˈapˌheːbn̩/',
        meaning: 'Menarik uang tunai di ATM',
        mnemonic: 'Terpisah di Present: Ich hebe 50 Euro ab.',
        speakText: 'Geld abheben',
      },
      {
        symbol: 'die Briefmarke',
        reading: '/diː ˈbʁiːfmaʁkə/',
        meaning: 'Perangko surat',
        mnemonic: 'Dibeli di kantor pos atau mesin perangko sebelum kirim surat.',
        speakText: 'die Briefmarke',
      },
      {
        symbol: 'die Anmeldung',
        reading: '/diː ˈanmɛldʊŋ/',
        meaning: 'Pendaftaran resmi domisili / kursus',
        mnemonic: 'Kewajiban 14 hari pertama saat pindah ke kota baru Jerman.',
        speakText: 'die Anmeldung',
      },
    ],
  },
  'de-a1-u22-praktik-terpadu': {
    headline: 'Isi Formulir Resmi & Selesaikan Urusan Loket',
    subtitle: 'Gabungkan kosakata bank, kantor pos, dan formulir pendaftaran untuk menghadapi situasi resmi di Jerman dengan tenang.',
    items: [
      {
        symbol: 'die Quittung',
        reading: '/diː ˈkvɪtʊŋ/',
        meaning: 'Bukti pembayaran resmi / kuitansi',
        mnemonic: 'Simpan selalu Quittung setelah mengirim paket atau bayar biaya.',
        speakText: 'die Quittung',
      },
      {
        symbol: 'die Geheimzahl / PIN',
        reading: '/diː ɡəˈhaɪ̯mtsaːl/',
        meaning: 'Kode PIN rahasia kartu bank',
        mnemonic: 'Jangan pernah catat atau berikan PIN ke orang lain.',
        speakText: 'die Geheimzahl, PIN',
      },
      {
        symbol: 'der Schalter',
        reading: '/deːɐ̯ ˈʃaltɐ/',
        meaning: 'Loket pelayanan',
        mnemonic: 'Tersedia di pos, bank, maupun stasiun kereta.',
        speakText: 'am Schalter',
        speakMode: 'example',
      },
      {
        symbol: 'unterschreiben',
        reading: '/ʊntɐˈʃʁaɪ̯bn̩/',
        meaning: 'Menandatangani dokumen',
        mnemonic: 'Partizip II: unterschrieben (tanpa ge-!).',
        speakText: 'unterschreiben',
      },
    ],
  },
  'de-a1-u23-kontras': {
    headline: 'Bentuk Lampau Liburan: Regular vs Irregular',
    subtitle: 'Dalam cerita liburan Perfekt, mayoritas kata kerja reguler berakhir \'-t\' (gebucht, gereist, fotografiert tanpa ge-!), sedangkan kata kerja kuat berakhir \'-en\' dan vokal sering berubah (geflogen, gesehen, geschwommen, gegessen!).',
    items: [
      {
        symbol: 'fotografiert',
        reading: '/fotoɡʁaˈfiːɐ̯t/',
        meaning: 'Sudah memotret (akhiran -ieren TANPA ge-!)',
        mnemonic: 'Aturan emas: semua verba \'-ieren\' (telefonieren, studieren, fotografieren) tidak memakai \'ge-\'!',
        speakText: 'Ich habe fotografiert.',
        speakMode: 'example',
      },
      {
        symbol: 'geflogen',
        reading: '/ɡəˈfloːɡn̩/',
        meaning: 'Sudah terbang naik pesawat (sein)',
        mnemonic: 'Dari \'fliegen\' + kata bantu \'sein\': Wir sind geflogen.',
        speakText: 'Wir sind geflogen.',
        speakMode: 'example',
      },
      {
        symbol: 'gegessen',
        reading: '/ɡəˈɡɛsn̩/',
        meaning: 'Sudah makan (hati-hati: ada \'g\' ekstra!)',
        mnemonic: 'Bentuk Perfekt \'essen\' bukan ge-essen, melainkan \'gegessen\'!',
        speakText: 'Ich habe Fisch gegessen.',
        speakMode: 'example',
      },
      {
        symbol: 'gesehen',
        reading: '/ɡəˈzeːən/',
        meaning: 'Sudah melihat (haben)',
        mnemonic: 'Contoh: Wir haben das Meer gesehen.',
        speakText: 'Wir haben viel gesehen.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u23-kosakata-lanjut': {
    headline: 'Kenali Jenis Kamar Hotel & Fasilitas Menginap',
    subtitle: 'Pelajari istilah reservasi hotel dan akomodasi liburan di Jerman: kamar single/double, sarapan termasuk, handuk, dan check-in.',
    items: [
      {
        symbol: 'das Einzelzimmer',
        reading: '/das ˈaɪ̯ntsl̩ˌtsɪmɐ/',
        meaning: 'Kamar untuk 1 orang',
        mnemonic: 'Disingkat EZ pada daftar harga hotel Jerman.',
        speakText: 'das Einzelzimmer',
      },
      {
        symbol: 'das Doppelzimmer',
        reading: '/das ˈdɔpl̩ˌtsɪmɐ/',
        meaning: 'Kamar untuk 2 orang',
        mnemonic: 'Disingkat DZ pada reservasi penginapan.',
        speakText: 'das Doppelzimmer',
      },
      {
        symbol: 'Halbpension',
        reading: '/ˈhalppɛnˌzi̯oːn/',
        meaning: 'Paket kamar + sarapan + 1x makan',
        mnemonic: 'Bedakan dari \'mit Frühstück\' (hanya sarapan) atau \'Vollpension\' (3x makan).',
        speakText: 'mit Halbpension',
        speakMode: 'example',
      },
      {
        symbol: 'die Rezeption',
        reading: '/diː ʁetsɛpˈtsi̯oːn/',
        meaning: 'Meja resepsionis hotel',
        mnemonic: 'Tempat mengambil kunci kamar (Zimmerschlüssel) saat tiba.',
        speakText: 'an der Rezeption',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u23-praktik-terpadu': {
    headline: 'Pesan Tiket Wisata & Ceritakan Liburan',
    subtitle: 'Gabungkan kosakata bandara, hotel, dan pengalaman Perfekt untuk merencanakan perjalanan jauh atau mengisahkan liburanmu ke teman.',
    items: [
      {
        symbol: 'das Gepäck',
        reading: '/das ɡəˈpɛk/',
        meaning: 'Barang bawaan / bagasi',
        mnemonic: 'Selalu tunggal netral (tanpa jamak): viel Gepäck.',
        speakText: 'mein Gepäck',
        speakMode: 'example',
      },
      {
        symbol: 'die Auskunft',
        reading: '/diː ˈaʊ̯skʊnft/',
        meaning: 'Pusat informasi wisata/bandara',
        mnemonic: 'Tempat menanyakan gate, kereta, atau jadwal wisata.',
        speakText: 'an der Auskunft',
        speakMode: 'example',
      },
      {
        symbol: 'die Sehenswürdigkeit',
        reading: '/diː ˈzeːənsvʏʁdɪçkaɪ̯t/',
        meaning: 'Tempat wisata / landmark terkenal',
        mnemonic: 'Contoh: Wir haben viele Sehenswürdigkeiten besucht.',
        speakText: 'Sehenswürdigkeiten',
        speakMode: 'example',
      },
      {
        symbol: 'wunderbar',
        reading: '/ˈvʊndɐbaːɐ̯/',
        meaning: 'Indah sekali / mengagumkan',
        mnemonic: 'Kesan positif untuk cuaca, hotel, atau pengalaman liburan.',
        speakText: 'wunderbar',
      },
    ],
  },
  'de-a1-u24-kontras': {
    headline: 'Tangkap Kata Jebakan Ujian Lesen & Hören',
    subtitle: 'Soal Benar/Salah (Richtig/Falsch) Goethe A1 sering menyembunyikan pembalik makna kecil seperti \'außer\' (kecuali), \'nur heute\' (hanya hari ini), \'nicht mehr\' (tidak lagi), dan \'leider geschlossen\'.',
    items: [
      {
        symbol: 'nicht mehr',
        reading: '/nɪçt meːɐ̯/',
        meaning: 'Sudah tidak lagi',
        mnemonic: 'Berbeda dari \'noch nicht\' (belum)! Contoh: Der Kurs findet nicht mehr statt.',
        speakText: 'nicht mehr geöffnet',
        speakMode: 'example',
      },
      {
        symbol: 'außer',
        reading: '/ˈaʊ̯sɐ/',
        meaning: 'Kecuali (pengecualian jadwal/aturan)',
        mnemonic: 'Papan: Jeden Tag geöffnet, außer montags!.',
        speakText: 'außer montags',
        speakMode: 'example',
      },
      {
        symbol: 'ab sofort',
        reading: '/ap zoˈfɔʁt/',
        meaning: 'Mulai berlaku sekarang juga',
        mnemonic: 'Sering muncul di iklan lowongan kerja atau promo toko.',
        speakText: 'ab sofort',
      },
      {
        symbol: 'nur noch',
        reading: '/nuːɐ̯ nɔx/',
        meaning: 'Hanya tersisa sedikit lagi',
        mnemonic: 'Misal: Heute bis 18 Uhr, danach nur noch online.',
        speakText: 'nur noch bis Freitag',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u24-kosakata-lanjut': {
    headline: 'Pahami Iklan Lowongan, Kursus & Sewa',
    subtitle: 'Kenali kata kunci pada iklan baris surat kabar dan portal daring di Jerman (Aushilfe, Teilzeit, sofort, per Telefon/E-Mail).',
    items: [
      {
        symbol: 'die Teilzeit',
        reading: '/diː ˈtaɪ̯ltsaɪ̯t/',
        meaning: 'Kerja paruh waktu',
        mnemonic: 'Cocok untuk mahasiswa atau pemula dibandingkan \'Vollzeit\' (penuh waktu).',
        speakText: 'in Teilzeit',
        speakMode: 'example',
      },
      {
        symbol: 'die Aushilfe',
        reading: '/diː ˈaʊ̯shɪlfə/',
        meaning: 'Pekerja bantu / part-time kasir/kafe',
        mnemonic: 'Sangat sering muncul di jendela toko atau restoran Jerman.',
        speakText: 'Aushilfe gesucht',
        speakMode: 'example',
      },
      {
        symbol: 'sich bewerben',
        reading: '/zɪç bəˈvɛʁbn̩/',
        meaning: 'Melamar pekerjaan / kursus',
        mnemonic: 'Contoh: Bewerben Sie sich per E-Mail!.',
        speakText: 'sich bewerben',
      },
      {
        symbol: 'der Eintritt frei',
        reading: '/deːɐ̯ ˈaɪ̯ntʁɪt fʁaɪ̯/',
        meaning: 'Tiket masuk gratis',
        mnemonic: 'Frasa favorit pada iklan pameran, konser taman, atau museum.',
        speakText: 'Eintritt frei',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u24-praktik-terpadu': {
    headline: 'Simulasi Dialog Lengkap Layanan & Stasiun',
    subtitle: 'Latih menjawab cepat pesan suara telepon (Anrufbeantworter), pengumuman toko/stasiun, dan dialog layanan terpadu khas Goethe A1 Hören.',
    items: [
      {
        symbol: 'der Anrufbeantworter',
        reading: '/deːɐ̯ ˈanʁuːfbəˌʔantvɔʁtɐ/',
        meaning: 'Mesin penjawab pesan telepon',
        mnemonic: 'Sering muncul di soal Hören Bagian 2 & 3 ujian A1!',
        speakText: 'auf den Anrufbeantworter sprechen',
        speakMode: 'example',
      },
      {
        symbol: 'zurückrufen',
        reading: '/tsuˈʁʏkˌʁuːfn̩/',
        meaning: 'Menelepon balik',
        mnemonic: 'Contoh: Ich rufe Sie heute Nachmittag zurück.',
        speakText: 'zurückrufen',
      },
      {
        symbol: 'leider besetzt',
        reading: '/ˈlaɪ̯dɐ bəˈzɛtst/',
        meaning: 'Sayangnya sudah penuh / terisi',
        mnemonic: 'Bisa untuk nomor telepon sibuk atau kursi/janji penuh.',
        speakText: 'leider schon besetzt',
        speakMode: 'example',
      },
      {
        symbol: 'um ... Uhr',
        reading: '/ʊm ... uːɐ̯/',
        meaning: 'Pada pukul tepat...',
        mnemonic: 'Selalu tangkap angka jam tepat di soal Hören!',
        speakText: 'um zehn Uhr dreißig',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u25-kosakata': {
    headline: 'Kenali Kata Internet, Ponsel & Chat',
    subtitle: 'Kuasai kata benda terpenting untuk koneksi internet, kata sandi Wi-Fi, mengirim pesan, dan panggilan video di Jerman.',
    items: [
      {
        symbol: 'das WLAN',
        reading: '/das ˈveːlaːn/',
        meaning: 'Wi-Fi / jaringan nirkabel',
        mnemonic: 'Di Jerman Wi-Fi disebut WLAN (baca: We-lan), bukan Wai-fai.',
        speakText: 'WLAN',
        speakMode: 'example',
      },
      {
        symbol: 'das Passwort',
        reading: '/das ˈpasvɔʁt/',
        meaning: 'Kata sandi / password',
        mnemonic: 'Contoh: Wie ist das Passwort für das WLAN?',
        speakText: 'Passwort',
        speakMode: 'example',
      },
      {
        symbol: 'die Nachricht',
        reading: '/diː ˈnaːxʁɪçt/',
        meaning: 'Pesan singkat / kabar',
        mnemonic: 'Bentuk jamak: viele Nachrichten schreiben.',
        speakText: 'Nachricht',
        speakMode: 'example',
      },
      {
        symbol: 'der Videoanruf',
        reading: '/deːɐ̯ ˈviːdeoˌʔanʁuːf/',
        meaning: 'Panggilan video (video call)',
        mnemonic: 'Gabungan dari das Video + der Anruf.',
        speakText: 'Videoanruf',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u25-pola-kalimat': {
    headline: 'Pakai mit, bei, seit & zu',
    subtitle: 'Empat preposisi wajib A1 (mit, bei, seit, zu) mengubah artikel benda di belakangnya menjadi bentuk Dativ (dem / der / den).',
    items: [
      {
        symbol: 'mit dem Handy',
        reading: '/mɪt deːm ˈhɛndi/',
        meaning: 'Dengan ponsel (das → dem)',
        mnemonic: 'Alat atau teman selalu memakai \'mit\' + dem/der.',
        speakText: 'mit dem Handy',
      },
      {
        symbol: 'seit einem Monat',
        reading: '/zaɪ̯t ˈaɪ̯nəm ˈmoːnat/',
        meaning: 'Sejak satu bulan (masih berlanjut)',
        mnemonic: '\'seit\' memakai Präsens karena aksinya masih jalan sekarang.',
        speakText: 'seit einem Monat',
      },
      {
        symbol: 'bei der Arbeit',
        reading: '/baɪ̯ deːɐ̯ ˈaʁbaɪ̯t/',
        meaning: 'Di tempat kerja (die → der)',
        mnemonic: 'Bisa disingkat menjadi \'beim Arzt\' (bei + dem).',
        speakText: 'bei der Arbeit',
      },
      {
        symbol: 'zu meiner Freundin',
        reading: '/tsuː ˈmaɪ̯nɐ ˈfʁɔɪ̯ndɪn/',
        meaning: 'Ke tempat teman perempuan (die → der)',
        mnemonic: 'Jika tujuan orang atau instansi, pakai \'zu\', bukan \'nach\'.',
        speakText: 'zu meiner Freundin',
      },
    ],
  },
  'de-a1-u25-kontras': {
    headline: 'Beda Preposisi mit, bei & zu',
    subtitle: 'Jangan tertukar antara tujuan orang (\'zu\'), posisi diam di rumah/kantor orang (\'bei\'), dan sarana transportasi atau teman (\'mit\').',
    items: [
      {
        symbol: 'zu + Person (arah pergi)',
        reading: '/tsuː/',
        meaning: 'Pergi menuju rumah/kantor seseorang',
        mnemonic: 'Contoh: Ich gehe zu Anna (saya pergi ke tempat Anna).',
        speakText: 'zu Anna',
        speakMode: 'example',
      },
      {
        symbol: 'bei + Person (diam di tempat)',
        reading: '/baɪ̯/',
        meaning: 'Sedang berada di tempat seseorang/kantor',
        mnemonic: 'Contoh: Ich bin bei Anna (saya sedang di rumah Anna).',
        speakText: 'bei Anna',
        speakMode: 'example',
      },
      {
        symbol: 'mit + Verkehrsmittel (alat)',
        reading: '/mɪt/',
        meaning: 'Naik / menggunakan kendaraan atau gawai',
        mnemonic: 'Contoh: mit der S-Bahn, mit dem Laptop.',
        speakText: 'mit der S-Bahn',
        speakMode: 'example',
      },
      {
        symbol: 'seit + Zeitraum (durasi)',
        reading: '/zaɪ̯t/',
        meaning: 'Sudah berlangsung selama sekian waktu',
        mnemonic: 'Contoh: seit zwei Wochen (sejak dua minggu lalu).',
        speakText: 'seit zwei Wochen',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u25-kosakata-lanjut': {
    headline: 'Kenali Aplikasi, Grup & Video Call',
    subtitle: 'Perluas kosakata komunikasi modern: aplikasi percakapan, membagikan tautan, mengklik tombol, hingga menyalakan kamera saat rapat daring.',
    items: [
      {
        symbol: 'der Link',
        reading: '/deːɐ̯ lɪŋk/',
        meaning: 'Tautan / link web',
        mnemonic: 'Contoh: Ich schicke dir den Link per E-Mail.',
        speakText: 'den Link schicken',
        speakMode: 'example',
      },
      {
        symbol: 'die Kamera',
        reading: '/diː ˈkaməʁa/',
        meaning: 'Kamera (ponsel / laptop)',
        mnemonic: 'Contoh: Meine Kamera ist leider kaputt.',
        speakText: 'die Kamera anmachen',
        speakMode: 'example',
      },
      {
        symbol: 'das Mikrofon',
        reading: '/das mikʁoˈfoːn/',
        meaning: 'Mikrofon',
        mnemonic: 'Sering disingkat \'das Mikro\' saat kelas Zoom.',
        speakText: 'das Mikrofon',
      },
      {
        symbol: 'teilen',
        reading: '/ˈtaɪ̯lən/',
        meaning: 'Membagikan (link, foto, layar)',
        mnemonic: 'Contoh: Kannst du deinen Bildschirm teilen?',
        speakText: 'ein Foto teilen',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u25-menyimak-bicara': {
    headline: 'Dengar & Ucap: Janji & Chat Daring',
    subtitle: 'Latih respons alami saat membuat janji pertemuan daring, mengatasi kendala sinyal Wi-Fi, dan berkoordinasi di grup chat.',
    items: [
      {
        symbol: 'online sein',
        reading: '/ˈɔnlaɪ̯n zaɪ̯n/',
        meaning: 'Sedang aktif daring',
        mnemonic: 'Contoh: Bist du heute Abend ab acht Uhr online?',
        speakText: 'heute Abend online',
        speakMode: 'example',
      },
      {
        symbol: 'eine Sprachnachricht',
        reading: '/ˈaɪ̯nə ˈʃpʁaːxˌnaːxʁɪçt/',
        meaning: 'Pesan suara (voice note)',
        mnemonic: 'Sangat populer di chat Jerman daripada mengetik panjang.',
        speakText: 'eine Sprachnachricht',
      },
      {
        symbol: 'herunterladen',
        reading: '/hɛˈʁʊntɐˌlaːdn̩/',
        meaning: 'Mengunduh (download)',
        mnemonic: 'Verba terpisah: Ich lade das Dokument herunter.',
        speakText: 'das Dokument herunterladen',
        speakMode: 'example',
      },
      {
        symbol: 'die Verbindung',
        reading: '/diː fɛɐ̯ˈbɪndʊŋ/',
        meaning: 'Koneksi / jaringan',
        mnemonic: 'Contoh: Die Internetverbindung ist hier sehr gut.',
        speakText: 'eine gute Verbindung',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u25-praktik-terpadu': {
    headline: 'Komunikasi Digital & Jadwal Kerja',
    subtitle: 'Gabungkan kemampuan menulis pesan kerja atau komunitas, mengonfirmasi jam rapat daring, dan menanggapi perubahan jadwal di grup.',
    items: [
      {
        symbol: 'im Homeoffice arbeiten',
        reading: '/ɪm ˈhoʊ̯mˌɔfɪs ˈaʁbaɪ̯tn̩/',
        meaning: 'Bekerja dari rumah (WFH)',
        mnemonic: 'Istilah umum kerja modern di Jerman: dua hari im Homeoffice.',
        speakText: 'im Homeoffice',
        speakMode: 'example',
      },
      {
        symbol: 'eine E-Mail beantworten',
        reading: '/ˈbeːantvɔʁtn̩/',
        meaning: 'Membalas sebuah email',
        mnemonic: 'Contoh: Ich beantworte Ihre E-Mail am Nachmittag.',
        speakText: 'beantworten',
        speakMode: 'example',
      },
      {
        symbol: 'pünktlich',
        reading: '/ˈpʏŋktlɪç/',
        meaning: 'Tepat waktu',
        mnemonic: 'Sangat dihargai di budaya Jerman, termasuk saat Zoom.',
        speakText: 'pünktlich',
      },
      {
        symbol: 'bescheid sagen',
        reading: '/bəˈʃaɪ̯t ˈzaːɡn̩/',
        meaning: 'Memberi tahu / mengabari',
        mnemonic: 'Contoh: Sag mir bitte rechtzeitig Bescheid!',
        speakText: 'Bescheid sagen',
      },
    ],
  },
  'de-a1-u26-kosakata': {
    headline: 'Kenali Istilah Belanja & Retur Online',
    subtitle: 'Kenali istilah utama toko daring Jerman: memesan barang, waktu pengiriman, melampirkan faktur, hingga mengembalikan barang.',
    items: [
      {
        symbol: 'bestellen',
        reading: '/bəˈʃtɛlən/',
        meaning: 'Memesan (makanan / barang daring)',
        mnemonic: 'Contoh: Ich bestelle eine Jacke im Internet.',
        speakText: 'bestellen',
      },
      {
        symbol: 'die Lieferung',
        reading: '/diː ˈliːfəʁʊŋ/',
        meaning: 'Pengiriman / pengantaran barang',
        mnemonic: 'Contoh: Die Lieferung dauert drei Werktage.',
        speakText: 'Lieferung',
        speakMode: 'example',
      },
      {
        symbol: 'zurückschicken',
        reading: '/tsuˈʁʏkˌʃɪkn̩/',
        meaning: 'Mengembalikan (mengirim balik paket)',
        mnemonic: 'Verba terpisah: Ich schicke die Hose zurück.',
        speakText: 'zurückschicken',
      },
      {
        symbol: 'kaputt',
        reading: '/kaˈpʊt/',
        meaning: 'Rusak / pecah / tidak menyala',
        mnemonic: 'Contoh: Die Kaffeemaschine ist leider kaputt.',
        speakText: 'kaputt',
      },
    ],
  },
  'de-a1-u26-pola-kalimat': {
    headline: 'Tunjuk Barang dengan welcher & dieser',
    subtitle: 'Tunjuk secara spesifik barang mana yang Anda pilih atau keluhkan memakai \'welcher/welche/welches\' (yang mana?) dan \'dieser/diese/dieses\' (yang ini).',
    items: [
      {
        symbol: 'welcher / dieser (der)',
        reading: '/ˈvɛlçɐ / ˈdiːzɐ/',
        meaning: 'Subjek maskulin: welcher Mantel / dieser Mantel',
        mnemonic: 'Berubah menjadi \'welchen / diesen\' saat menjadi objek!',
        speakText: 'dieser Mantel',
        speakMode: 'example',
      },
      {
        symbol: 'welche / diese (die)',
        reading: '/ˈvɛlçə / ˈdiːzə/',
        meaning: 'Feminin & Jamak: welche Tasche / diese Tasche',
        mnemonic: 'Sama di subjek maupun objek.',
        speakText: 'diese Tasche',
        speakMode: 'example',
      },
      {
        symbol: 'welches / dieses (das)',
        reading: '/ˈvɛlçəs / ˈdiːzəs/',
        meaning: 'Netral: welches Paket / dieses Paket',
        mnemonic: 'Sama di subjek maupun objek.',
        speakText: 'dieses Paket',
        speakMode: 'example',
      },
      {
        symbol: 'welchen / diesen',
        reading: '/ˈvɛlçən / ˈdiːzn̩/',
        meaning: 'Objek maskulin: Ich nehme diesen Tisch.',
        mnemonic: 'Setelah \'kaufen/nehmen/bestellen/finden\'.',
        speakText: 'welchen, diesen',
      },
    ],
  },
  'de-a1-u26-kontras': {
    headline: 'Beda umtauschen vs zurückgeben',
    subtitle: 'Pahami perbedaan menukar barang dengan ukuran lain (\'umtauschen\') vs mengembalikan barang untuk uang kembali (\'zurückgeben\'), serta ketepatan kasus \'dieser/diesen\'.',
    items: [
      {
        symbol: 'umtauschen',
        reading: '/ˈʊmˌtaʊ̯ʃn̩/',
        meaning: 'Menukar barang (ganti ukuran/warna)',
        mnemonic: 'Contoh: Kann ich das Hemd in Größe M umtauschen?',
        speakText: 'umtauschen',
      },
      {
        symbol: 'zurückgeben',
        reading: '/tsuˈʁʏkˌɡeːbn̩/',
        meaning: 'Mengembalikan barang & batal beli',
        mnemonic: 'Contoh: Sie können die Jacke 14 Tage zurückgeben.',
        speakText: 'zurückgeben',
      },
      {
        symbol: 'der Kassenbon',
        reading: '/deːɐ̯ ˈkasn̩bɔŋ/',
        meaning: 'Struk kasir / nota belanja',
        mnemonic: 'Jangan hilang! Wajib dibawa saat retur di toko fisik.',
        speakText: 'der Kassenbon',
      },
      {
        symbol: 'das Geld zurück',
        reading: '/das ɡɛlt tsuˈʁʏk/',
        meaning: 'Pengembalian uang (refund)',
        mnemonic: 'Ungkapan sopan: Bekomme ich mein Geld zurück?',
        speakText: 'Geld zurückbekommen',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u26-kosakata-lanjut': {
    headline: 'Kenali Harga, Garansi & Ulasan Toko',
    subtitle: 'Lengkapi kosakata belanja pintar: membandingkan harga, mengecek ongkos kirim, garansi barang elektronik, dan membaca ulasan pembeli.',
    items: [
      {
        symbol: 'die Versandkosten',
        reading: '/diː fɛɐ̯ˈzantˌkɔstn̩/',
        meaning: 'Ongkos kirim (jamak)',
        mnemonic: 'Selalu jamak! Die Versandkosten sind kostenlos.',
        speakText: 'Versandkosten',
        speakMode: 'example',
      },
      {
        symbol: 'die Garantie',
        reading: '/diː ɡaʁanˈtiː/',
        meaning: 'Garansi produk',
        mnemonic: 'Di Jerman standar garansi elektronik minimal 2 tahun.',
        speakText: 'zwei Jahre Garantie',
        speakMode: 'example',
      },
      {
        symbol: 'bewerten / die Bewertung',
        reading: '/bəˈveːɐ̯tn̩/',
        meaning: 'Memberi penilaian / ulasan bintang',
        mnemonic: 'Contoh: Das Produkt hat gute Bewertungen.',
        speakText: 'bewerten, die Bewertung',
      },
      {
        symbol: 'kostenlos',
        reading: '/ˈkɔstn̩loːs/',
        meaning: 'Gratis / bebas biaya',
        mnemonic: 'Sinonim dari \'gratis\': Ab 30 Euro ist der Versand kostenlos.',
        speakText: 'kostenlos',
      },
    ],
  },
  'de-a1-u26-menyimak-bicara': {
    headline: 'Dengar & Ucap: Ambil & Retur Paket',
    subtitle: 'Praktikkan dialog di konter paket (Paketshop) saat menanyakan paket yang dititipkan di tetangga atau mengurus keluhan pesanan salah.',
    items: [
      {
        symbol: 'der Paketshop',
        reading: '/deːɐ̯ paˈkeːtʃɔp/',
        meaning: 'Konter / gerai titip paket',
        mnemonic: 'Kalau rumah kosong, paket sering dititip di Paketshop terdekat.',
        speakText: 'im Paketshop',
        speakMode: 'example',
      },
      {
        symbol: 'der Nachbar',
        reading: '/deːɐ̯ ˈnaxbaːɐ̯/',
        meaning: 'Tetangga sebelah rumah',
        mnemonic: 'Bisa jadi paket dititip ke tetangga (beim Nachbarn).',
        speakText: 'beim Nachbarn',
        speakMode: 'example',
      },
      {
        symbol: 'fehlen',
        reading: '/ˈfeːlən/',
        meaning: 'Kurang / tidak ada di dalam paket',
        mnemonic: 'Contoh: In meinem Paket fehlt das Ladekabel!',
        speakText: 'etwas fehlt',
        speakMode: 'example',
      },
      {
        symbol: 'der Umtausch',
        reading: '/deːɐ̯ ˈʊmtaʊ̯ʃ/',
        meaning: 'Penukaran barang',
        mnemonic: 'Kata benda dari kata kerja \'umtauschen\'.',
        speakText: 'ein Umtausch',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u26-praktik-terpadu': {
    headline: 'Menulis Keluhan Sopan & Balasan Toko',
    subtitle: 'Susun email keluhan atau pertanyaan pesanan daring yang ringkas, sopan, dan memuat nomor pesanan dengan jelas.',
    items: [
      {
        symbol: 'die Bestellnummer',
        reading: '/diː bəˈʃtɛlnʊmɐ/',
        meaning: 'Nomor pesanan (order ID)',
        mnemonic: 'Selalu cantumkan di subjek atau paragraf awal email keluhan.',
        speakText: 'die Bestellnummer',
      },
      {
        symbol: 'der Ersatz',
        reading: '/deːɐ̯ ɛɐ̯ˈzats/',
        meaning: 'Barang pengganti',
        mnemonic: 'Contoh: Ich brauche bitte schnell Ersatz.',
        speakText: 'Ersatz schicken',
        speakMode: 'example',
      },
      {
        symbol: 'das Problem lösen',
        reading: '/ˈløːzn̩/',
        meaning: 'Menyelesaikan masalah',
        mnemonic: 'Contoh: Wir lösen das Problem sofort.',
        speakText: 'das Problem lösen',
      },
      {
        symbol: 'mit freundlichen Grüßen',
        reading: '/mɪt ˈfʁɔɪ̯ntlɪçn̩ ˈɡʁyːsn̩/',
        meaning: 'Dengan hormat (penutup email)',
        mnemonic: 'Salam penutup standar ke toko online / layanan pelanggan.',
        speakText: 'Mit freundlichen Grüßen',
      },
    ],
  },
  'de-a1-u27-kosakata': {
    headline: 'Kenali Aturan Gedung & Pilah Sampah',
    subtitle: 'Hidup di apartemen Jerman erat dengan aturan gedung yang rapi dan sistem pemilahan sampah harian ke beberapa tempat sampah berbeda.',
    items: [
      {
        symbol: 'die Hausordnung',
        reading: '/diː ˈhaʊ̯sˌʔɔʁdnʊŋ/',
        meaning: 'Tata tertib gedung / apartemen',
        mnemonic: 'Aturan tertulis jam tenang, kebersihan tangga, dan parkir sepeda.',
        speakText: 'Hausordnung',
        speakMode: 'example',
      },
      {
        symbol: 'der Müll',
        reading: '/deːɐ̯ mʏl/',
        meaning: 'Sampah rumah tangga',
        mnemonic: 'Wajib dipilah! Ada Biomüll, Altpapier, Glas, Restmüll.',
        speakText: 'Müll',
        speakMode: 'example',
      },
      {
        symbol: 'das Treppenhaus',
        reading: '/das ˈtʁɛpn̩haʊ̯s/',
        meaning: 'Area tangga gedung',
        mnemonic: 'Contoh: Bitte lassen Sie keine Kisten im Treppenhaus.',
        speakText: 'Treppenhaus',
        speakMode: 'example',
      },
      {
        symbol: 'leise / laut',
        reading: '/ˈlaɪ̯zə / laʊ̯t/',
        meaning: 'Pelan (tidak berisik) / keras (bising)',
        mnemonic: 'Saat jam malam wajib bersikap \'leise\'.',
        speakText: 'leise, laut',
      },
    ],
  },
  'de-a1-u27-pola-kalimat': {
    headline: 'Nyatakan Boleh & Wajib Pakai man',
    subtitle: 'Ungkapkan apa yang diperbolehkan (\'dürfen\'), dilarang (\'nicht dürfen\'), dan diwajibkan (\'müssen\') memakai kata kerja bantu terkonjugasi dengan subjek \'man\' maupun subjek biasa.',
    items: [
      {
        symbol: 'man darf (izin)',
        reading: '/man daʁf/',
        meaning: 'Orang / kita diperbolehkan...',
        mnemonic: 'Contoh: Im Hof darf man sein Fahrrad abstellen.',
        speakText: 'man darf',
        speakMode: 'example',
      },
      {
        symbol: 'man darf nicht (larangan)',
        reading: '/man daʁf nɪçt/',
        meaning: 'Dilarang keras melakukan...',
        mnemonic: 'Beda dengan \'muss nicht\'! \'darf nicht\' artinya larangan.',
        speakText: 'darf nicht',
        speakMode: 'example',
      },
      {
        symbol: 'man muss (kewajiban)',
        reading: '/man mʊs/',
        meaning: 'Orang / kita wajib melakukan...',
        mnemonic: 'Contoh: Die Haustür muss nachts abgeschlossen sein.',
        speakText: 'man muss',
        speakMode: 'example',
      },
      {
        symbol: 'wir dürfen / müssen',
        reading: '/ˈdʏʁfn̩ / ˈmʏsn̩/',
        meaning: 'Bentuk jamak wir / sie / Sie',
        mnemonic: 'Selalu di posisi 2; verba utama (Infinitiv) di paling akhir.',
        speakText: 'wir dürfen, müssen',
      },
    ],
  },
  'de-a1-u27-kontras': {
    headline: 'Beda darf nicht vs muss nicht',
    subtitle: 'Hindari kesalahan fatal pelajar bahasa Jerman: \'darf nicht\' berarti DILARANG, sedangkan \'muss nicht\' berarti TIDAK PERLU / TIDAK WAJIB. Kenali juga warna tong sampah Jerman.',
    items: [
      {
        symbol: 'darf nicht (dilarang)',
        reading: '/daʁf nɪçt/',
        meaning: 'Terlarang oleh aturan atau hukum',
        mnemonic: 'Hier darf man nicht fotografieren (Dilarang memotret!).',
        speakText: 'darf nicht',
        speakMode: 'example',
      },
      {
        symbol: 'muss nicht (tidak wajib)',
        reading: '/mʊs nɪçt/',
        meaning: 'Opsional / tidak perlu dilakukan',
        mnemonic: 'Am Sonntag muss ich nicht früh aufstehen (Libur, tidak perlu bangun pagi).',
        speakText: 'muss nicht',
        speakMode: 'example',
      },
      {
        symbol: 'das Altpapier (biru)',
        reading: '/das ˈaltpaˌpiːɐ̯/',
        meaning: 'Sampah kertas & kardus',
        mnemonic: 'Kardus paket online harus dilipat lalu masuk tong biru.',
        speakText: 'Altpapier',
        speakMode: 'example',
      },
      {
        symbol: 'das Pfand / die Pfandflasche',
        reading: '/das pfant/',
        meaning: 'Botol berdeposit (dikembalikan ke mesin toko)',
        mnemonic: 'Jangan buang botol Pfand ke sampah! Bawa ke mesin supermarket untuk dapat uang kembali.',
        speakText: 'das Pfand, die Pfandflasche',
      },
    ],
  },
  'de-a1-u27-kosakata-lanjut': {
    headline: 'Kenali Kehidupan Tetangga & Bantuan Komunitas',
    subtitle: 'Kenali cara menyapa, meminta bantuan kecil, atau memberitahu tetangga bila ada acara ulang tahun di apartemen.',
    items: [
      {
        symbol: 'der Hausmeister',
        reading: '/deːɐ̯ ˈhaʊ̯sˌmaɪ̯stɐ/',
        meaning: 'Penjaga / teknisi gedung',
        mnemonic: 'Kontak utama kalau pemanas mati atau bohlam tangga putus.',
        speakText: 'der Hausmeister',
      },
      {
        symbol: 'klingeln',
        reading: '/ˈklɪŋl̩n/',
        meaning: 'Membunyikan bel pintu',
        mnemonic: 'Contoh: Es hat an der Tür geklingelt!',
        speakText: 'klingeln',
      },
      {
        symbol: 'ausleihen',
        reading: '/ˈaʊ̯sˌlaɪ̯ən/',
        meaning: 'Meminjam sebentar dari orang lain',
        mnemonic: 'Contoh: Darf ich mir kurz deinen Staubsauger ausleihen?',
        speakText: 'ausleihen',
      },
      {
        symbol: 'rücksichtsvoll',
        reading: '/ˈʁʏkzɪçtsˌfɔl/',
        meaning: 'Penuh tenggang rasa',
        mnemonic: 'Mengerti jam istirahat dan kepentingan penghuni bersama.',
        speakText: 'rücksichtsvoll',
      },
    ],
  },
  'de-a1-u27-menyimak-bicara': {
    headline: 'Dengar & Ucap: Sapa & Lapor Masalah',
    subtitle: 'Latih melapor kerusakan apartemen ke penjaga gedung (\'Hausmeister\') dan merespons keluhan kebisingan dengan sopan.',
    items: [
      {
        symbol: 'der Keller',
        reading: '/deːɐ̯ ˈkɛlɐ/',
        meaning: 'Ruang bawah tanah / gudang',
        mnemonic: 'Tempat menyimpan sepeda, koper, atau tempat mesin cuci.',
        speakText: 'im Keller',
        speakMode: 'example',
      },
      {
        symbol: 'der Waschraum',
        reading: '/deːɐ̯ ˈvaʃʁaʊ̯m/',
        meaning: 'Ruang cuci bersama (laundry)',
        mnemonic: 'Banyak apartemen WG atau mahasiswa memakai ruang cuci bersama.',
        speakText: 'im Waschraum',
        speakMode: 'example',
      },
      {
        symbol: 'funktioniert nicht',
        reading: '/fʊŋktsi̯oˈniːɐ̯t nɪçt/',
        meaning: 'Tidak berfungsi / mati',
        mnemonic: 'Kalimat paling praktis melapor alat rusak ke Hausmeister.',
        speakText: 'funktioniert nicht',
      },
      {
        symbol: 'tut mir leid',
        reading: '/tuːt miːɐ̯ laɪ̯t/',
        meaning: 'Maaf / saya menyesal',
        mnemonic: 'Diucapkan ramah saat mengakui ketidaksengajaan.',
        speakText: 'Es tut mir leid!',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u27-praktik-terpadu': {
    headline: 'Pemberitahuan & Surat Izin Apartemen',
    subtitle: 'Susun catatan singkat untuk tetangga atau email resmi kepada pengelola gedung (\'Hausverwaltung\') tentang perbaikan atau pemberitahuan acara.',
    items: [
      {
        symbol: 'die Hausverwaltung',
        reading: '/diː ˈhaʊ̯sfɛɐ̯ˌvaltʊŋ/',
        meaning: 'Kantor pengelola gedung apartemen',
        mnemonic: 'Tujuan surat resmi untuk izin renovasi atau komplain fasilitas.',
        speakText: 'die Hausverwaltung',
      },
      {
        symbol: 'der Schaden / reparieren',
        reading: '/ˈʃaːdn̩ / ʁepaˈʁiːʁən/',
        meaning: 'Kerusakan / memperbaiki',
        mnemonic: 'Contoh: Wann können Sie die Tür reparieren?',
        speakText: 'der Schaden, reparieren',
      },
      {
        symbol: 'einziehen / ausziehen',
        reading: '/ˈaɪ̯nˌtsiːən / ˈaʊ̯sˌtsiːən/',
        meaning: 'Pindah masuk / pindah keluar rumah',
        mnemonic: 'Contoh: Am ersten April ziehen neue Nachbarn ein.',
        speakText: 'einziehen, ausziehen',
      },
      {
        symbol: 'die Gemeinschaft',
        reading: '/diː ɡəˈmaɪ̯nʃaft/',
        meaning: 'Komunitas / lingkungan bersama',
        mnemonic: 'Suasana rukun antar penghuni gedung atau kota.',
        speakText: 'eine gute Gemeinschaft',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u28-kosakata': {
    headline: 'Kenali Kata Ujian Lisan & Ejaan',
    subtitle: 'Bekali diri dengan ungkapan penyelamat saat gugup di wawancara atau ujian bicara Goethe-Zertifikat A1: meminta mengulang, melambatkan bicara, dan mengeja kata.',
    items: [
      {
        symbol: 'buchstabieren',
        reading: '/ˌbuːxʃtaˈbiːʁən/',
        meaning: 'Mengeja huruf demi huruf',
        mnemonic: 'Selalu diuji di Goethe A1 Teil 1: Können Sie Ihren Namen buchstabieren?',
        speakText: 'buchstabieren',
      },
      {
        symbol: 'wiederholen',
        reading: '/viːdɐˈhoːlən/',
        meaning: 'Mengulang ucapan kembali',
        mnemonic: 'Kalimat sopan: Können Sie das bitte wiederholen?',
        speakText: 'wiederholen',
      },
      {
        symbol: 'langsam',
        reading: '/ˈlaŋzaːm/',
        meaning: 'Pelan / tidak cepat',
        mnemonic: 'Sprechen Sie bitte etwas langsamer! (Mohon bicara sedikit lebih pelan!)',
        speakText: 'langsam',
      },
      {
        symbol: 'verstehen',
        reading: '/fɛɐ̯ˈʃteːən/',
        meaning: 'Mengerti / memahami ucapan',
        mnemonic: 'Contoh: Ich verstehe die Frage leider nicht.',
        speakText: 'verstehen',
      },
    ],
  },
  'de-a1-u28-pola-kalimat': {
    headline: 'Sambung Kalimat dengan und, aber, denn',
    subtitle: 'Sambungkan kalimat pendek menjadi jawaban wawancara yang mengalir dengan empat penghubung posisi 0: und, aber, oder, denn — tanpa mengubah posisi subjek dan kata kerja!',
    items: [
      {
        symbol: 'und (menambah info)',
        reading: '/ʊnt/',
        meaning: 'Dan (penambahan setara)',
        mnemonic: 'Contoh: Ich bin 25 Jahre alt und wohne in Bandung.',
        speakText: 'und wohne',
        speakMode: 'example',
      },
      {
        symbol: 'aber',
        reading: '/ˈaːbɐ/',
        meaning: 'Tetapi / namun',
        mnemonic: 'Contoh: Deutsch ist nicht leicht, aber es macht Spaß!',
        speakText: 'aber es macht',
        speakMode: 'example',
      },
      {
        symbol: 'oder (memberi opsi)',
        reading: '/ˈoːdɐ/',
        meaning: 'Atau (pilihan alternatif)',
        mnemonic: 'Contoh: Wollen wir Kaffee trinken oder Kuchen essen?',
        speakText: 'oder Kuchen',
        speakMode: 'example',
      },
      {
        symbol: 'denn (memberi alasan)',
        reading: '/dɛn/',
        meaning: 'Karena / sebab (posisi 0!)',
        mnemonic: 'Setelah \'denn\', subjek dulu baru kata kerja di posisi 2.',
        speakText: 'denn ich möchte',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u28-kontras': {
    headline: 'Beda Meminta Hal Sopan vs Memberi Pendapat',
    subtitle: 'Di bagian akhir tes bicara A1 (Teil 3: Bitten formulieren), Anda harus membedakan cara meminta pertolongan dengan \'Können Sie...?\' / \'Geben Sie mir...\' dan merespons balik secara alami.',
    items: [
      {
        symbol: 'Können Sie bitte...?',
        reading: '/ˈkœnən ziː ˈbɪtə/',
        meaning: 'Permintaan sopan tingkat tinggi',
        mnemonic: 'Paling aman di ujian A1: Können Sie mir bitte das Salz geben?',
        speakText: 'Können Sie bitte',
      },
      {
        symbol: 'Hier bitte! / Gern!',
        reading: '/hiːɐ̯ ˈbɪtə / ɡɛʁn/',
        meaning: 'Respons menerima & memberi',
        mnemonic: 'Saat teman ujian meminta barang, selalu balas ramah: \'Ja, gern! Hier bitte!\'',
        speakText: 'Hier bitte!, Gern!',
      },
      {
        symbol: 'Es tut mir leid, das geht nicht.',
        reading: '/das ɡeːt nɪçt/',
        meaning: 'Menolak dengan sopan',
        mnemonic: 'Kalau diminta menolak: \'Tut mir leid, das habe ich leider nicht.\'',
        speakText: 'leider nicht',
        speakMode: 'example',
      },
      {
        symbol: 'Ich finde...',
        reading: '/ɪç ˈfɪndə/',
        meaning: 'Menurut saya...',
        mnemonic: 'Menyampaikan opini sederhana saat wawancara kerja atau hobi.',
        speakText: 'Ich finde das gut.',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u28-kosakata-lanjut': {
    headline: 'Kenali Pertanyaan Kartu Kata (Teil 2)',
    subtitle: 'Di bagian kedua ujian lisan A1, peserta mengambil kartu berisi satu kata benda dan satu tema besar (misalnya: Thema Essen → Lieblingsobst, Thema Wochenende → Kino).',
    items: [
      {
        symbol: 'das Thema',
        reading: '/das ˈteːma/',
        meaning: 'Tema pembicaraan',
        mnemonic: 'Contoh: Unser Thema heute ist \'Freizeit\'.',
        speakText: 'Thema Freizeit',
        speakMode: 'example',
      },
      {
        symbol: 'mein Lieblings-...',
        reading: '/maɪ̯n ˈliːplɪŋs.../',
        meaning: '... kesukaan / favorit saya',
        mnemonic: 'Bisa ditempel ke kata benda apa saja: Lieblingsessen, Lieblingsfilm, Lieblingsfarbe!',
        speakText: 'Lieblingsessen',
        speakMode: 'example',
      },
      {
        symbol: 'am Wochenende',
        reading: '/am ˈvɔxn̩ˌɛndə/',
        meaning: 'Pada akhir pekan',
        mnemonic: 'Pertanyaan klasik kartu tema waktu luang.',
        speakText: 'am Wochenende',
      },
      {
        symbol: 'Wie oft...?',
        reading: '/viː ɔft/',
        meaning: 'Seberapa sering...?',
        mnemonic: 'Contoh: Wie oft treiben Sie Sport? — Zweimal pro Woche.',
        speakText: 'Wie oft',
      },
    ],
  },
  'de-a1-u28-menyimak-bicara': {
    headline: 'Simulasi Wawancara Kerja & Kursus Dasar',
    subtitle: 'Gabungkan perkenalan identitas, latar pengalaman kerja atau studi, dan motivasi belajar bahasa Jerman saat menjawab wawancara sederhana.',
    items: [
      {
        symbol: 'der Beruf',
        reading: '/deːɐ̯ bəˈʁuːf/',
        meaning: 'Pekerjaan / profesi',
        mnemonic: 'Von Beruf bin ich... / Ich arbeite als...',
        speakText: 'von Beruf',
        speakMode: 'example',
      },
      {
        symbol: 'die Erfahrung',
        reading: '/diː ɛɐ̯ˈfaːʁʊŋ/',
        meaning: 'Pengalaman kerja / praktik',
        mnemonic: 'Contoh: Ich habe schon zwei Jahre Erfahrung im Büro.',
        speakText: 'Erfahrung haben',
        speakMode: 'example',
      },
      {
        symbol: 'flexibel',
        reading: '/flɛˈksiːbl̩/',
        meaning: 'Fleksibel / luwes jadwal',
        mnemonic: 'Contoh: Ich kann flexibel am Vormittag arbeiten.',
        speakText: 'zeitlich flexibel',
        speakMode: 'example',
      },
      {
        symbol: 'die Frage',
        reading: '/diː ˈfʁaːɡə/',
        meaning: 'Pertanyaan',
        mnemonic: 'Contoh: Vielen Dank, ich habe noch eine Frage.',
        speakText: 'eine Frage haben',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u28-praktik-terpadu': {
    headline: 'Merangkai Monolog Perkenalan A1 Utuh',
    subtitle: 'Gabungkan nama, usia, asal kota, alamat tinggal, bahasa yang dikuasai, profesi, dan hobi menggunakan \'und, aber, oder, denn\' dalam satu jawaban yang terdengar alami.',
    items: [
      {
        symbol: 'sich vorstellen',
        reading: '/zɪç ˈfoːɐ̯ˌʃtɛlən/',
        meaning: 'Memperkenalkan diri sendiri',
        mnemonic: 'Di Teil 1, wajib sebutkan: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobbys.',
        speakText: 'sich vorstellen',
      },
      {
        symbol: 'außerdem',
        reading: '/ˈaʊ̯sɐdeːm/',
        meaning: 'Selain itu / tambahan lagi',
        mnemonic: 'Contoh: Außerdem koche ich am Abend gern für Freunde.',
        speakText: 'außerdem',
      },
      {
        symbol: 'viel Spaß machen',
        reading: '/fiːl ʃpaːs ˈmaxn̩/',
        meaning: 'Sangat menyenangkan',
        mnemonic: 'Contoh: Mein Deutschkurs macht mir viel Spaß!',
        speakText: 'macht Spaß',
        speakMode: 'example',
      },
      {
        symbol: 'seit kurzem',
        reading: '/zaɪ̯t ˈkʊʁtsm̩/',
        meaning: 'Baru-baru ini / belum lama',
        mnemonic: 'Contoh: Ich wohne seit kurzem hier in Frankfurt.',
        speakText: 'seit kurzem',
      },
    ],
  },
  'de-a1-u29-kosakata': {
    headline: 'Kenali Istilah Iklan Sewa & Formulir',
    subtitle: 'Pahami kosakata kunci dalam iklan properti Jerman (Miete, Nebenkosten, Kaution) dan kolom umum pendaftaran kursus atau hotel.',
    items: [
      {
        symbol: 'die Anzeige',
        reading: '/diː ˈantsaɪ̯ɡə/',
        meaning: 'Iklan baris / pengumuman lowongan',
        mnemonic: 'Bisa berupa Mietanzeige (iklan sewa) atau Stellenanzeige (lowongan).',
        speakText: 'Anzeige',
        speakMode: 'example',
      },
      {
        symbol: 'die Miete / Warmmiete',
        reading: '/diː ˈmiːtə/',
        meaning: 'Uang sewa bulanan (plus utilitas)',
        mnemonic: 'Warmmiete = sewa + pemanas + air + sampah; Kaltmiete = sewa dasar saja.',
        speakText: 'die Miete, Warmmiete',
      },
      {
        symbol: 'die Kaution',
        reading: '/diː kaʊ̯ˈtsi̯oːn/',
        meaning: 'Uang jaminan sewa (deposit)',
        mnemonic: 'Dikembalikan saat keluar jika apartemen masih terawat baik.',
        speakText: 'Kaution',
        speakMode: 'example',
      },
      {
        symbol: 'die Anmeldung',
        reading: '/diː ˈanˌmɛldʊŋ/',
        meaning: 'Pendaftaran / registrasi resmi',
        mnemonic: 'Dipakai untuk mendaftar kursus bahasa maupun domisili warga (Bürgeramt).',
        speakText: 'Anmeldung',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u29-pola-kalimat': {
    headline: 'Gabung Waktu, Alasan & Masa Lampau',
    subtitle: 'Latih struktur kalimat lengkap tingkat akhir A1: menggabungkan keterangan waktu di depan (inversi), alasan dengan \'denn\', tujuan sopan dengan \'möchte\', serta bentuk lampau Perfekt.',
    items: [
      {
        symbol: 'ab sofort / ab dem 1. Mai',
        reading: '/ap zoˈfɔʁt/',
        meaning: 'Mulai sekarang / mulai 1 Mei',
        mnemonic: 'Sering dijumpai di iklan rumah dan lowongan.',
        speakText: 'ab sofort, ab dem 1. Mai',
      },
      {
        symbol: 'mit / ohne / für + Akk',
        reading: '/mɪt / ˈoːnə / fyːɐ̯/',
        meaning: 'Dengan (Dat) vs tanpa / untuk (Akk)',
        mnemonic: 'Contoh: für meinen Kurs (untuk kursus saya), ohne Balkon (tanpa balkon).',
        speakText: 'für den Kurs',
        speakMode: 'example',
      },
      {
        symbol: 'habe ... gefunden (Perfekt)',
        reading: '/ɡəˈfʊndn̩/',
        meaning: 'Sudah menemukan (Partizip II)',
        mnemonic: 'Contoh: Ich habe Ihre Anzeige gestern gelesen.',
        speakText: 'Anzeige gelesen',
        speakMode: 'example',
      },
      {
        symbol: 'Können wir ... verschieben?',
        reading: '/fɛɐ̯ˈʃiːbn̩/',
        meaning: 'Bisakah kita menggeser jadwal?',
        mnemonic: 'Kalimat kunci Schreiben Teil 2 saat ubah janji.',
        speakText: 'Termin verschieben',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u29-kontras': {
    headline: 'Beda \'inklusive\' vs \'zzgl.\' & Pembacaan Angka',
    subtitle: 'Saat membaca iklan, pengumuman tarif hotel, atau brosur kursus, bedakan kata kunci \'inklusive\' (sudah termasuk), \'zzgl.\' (masih ditambah biaya), serta jebakan hari & harga.',
    items: [
      {
        symbol: 'inklusive / inkl.',
        reading: '/ɪŋkluˈziːvə/',
        meaning: 'Sudah termasuk biaya di dalamnya',
        mnemonic: 'Contoh: 80 Euro pro Nacht inklusive Frühstück.',
        speakText: 'inklusive, inkl.',
      },
      {
        symbol: 'zzgl. (zuzüglich)',
        reading: '/ˈtsuːˌtsyːklɪç/',
        meaning: 'Belum termasuk / masih ditambah biaya',
        mnemonic: 'Waspada di iklan rumah: Kaltmiete zzgl. Nebenkosten.',
        speakText: 'zzgl. Nebenkosten',
        speakMode: 'example',
      },
      {
        symbol: 'nur für Mitglieder',
        reading: '/ˈmɪtˌɡliːdɐ/',
        meaning: 'Khusus untuk anggota terdaftar',
        mnemonic: 'Contoh kata pembatas di soal Richtig/Falsch.',
        speakText: 'nur für Mitglieder',
      },
      {
        symbol: 'ab ... Jahren',
        reading: '/ap/',
        meaning: 'Mulai usia ... tahun ke atas',
        mnemonic: 'Contoh: Kurs für Jugendliche ab 14 Jahren.',
        speakText: 'ab 14 Jahren',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u29-kosakata-lanjut': {
    headline: 'Kenali Kolom Formulir Resmi Jerman',
    subtitle: 'Pada ujian Goethe A1 Schreiben Teil 1 maupun pengisian formulir di kantor Jerman, kenali istilah kolom wajib supaya tidak pernah salah mengisi.',
    items: [
      {
        symbol: 'der Geburtsort',
        reading: '/deːɐ̯ ɡəˈbuːɐ̯tsʔɔʁt/',
        meaning: 'Kota tempat lahir',
        mnemonic: 'Hati-hati beda Geburtsdatum (tanggal lahir) vs Geburtsort (kota lahir)!',
        speakText: 'Geburtsort',
        speakMode: 'example',
      },
      {
        symbol: 'der Familienstand',
        reading: '/deːɐ̯ faˈmiːli̯ənʃtant/',
        meaning: 'Status perkawinan',
        mnemonic: 'Pilihan umum: ledig (lajang), verheiratet (menikah), geschieden.',
        speakText: 'verheiratet',
        speakMode: 'example',
      },
      {
        symbol: 'die Staatsangehörigkeit',
        reading: '/diː ˈʃtaːtsʔanɡəˌhøːʁɪçkaɪ̯t/',
        meaning: 'Kewarganegaraan (misal: indonesisch)',
        mnemonic: 'Kata panjang wajib hafal untuk semua formulir visa & bank!',
        speakText: 'Staatsangehörigkeit',
        speakMode: 'example',
      },
      {
        symbol: 'bar / mit Karte zahlen',
        reading: '/baːɐ̯ / mɪt ˈkaʁtə/',
        meaning: 'Metode pembayaran (tunai / kartu)',
        mnemonic: 'Kolom pilihan cara bayar: Barzahlung atau EC-Karte/Überweisung.',
        speakText: 'bar, mit Karte zahlen',
      },
    ],
  },
  'de-a1-u29-menyimak-bicara': {
    headline: 'Dengar & Ucap: Undang & Konfirmasi',
    subtitle: 'Latih cara menyampaikan undangan pesta ulang tahun atau pindahan secara lisan serta mengkonfirmasi kehadiran, waktu, dan bawaan secara singkat.',
    items: [
      {
        symbol: 'herzlichen Glückwunsch',
        reading: '/ˈhɛʁtslɪçn̩ ˈɡlʏkvʊnʃ/',
        meaning: 'Selamat! (ulang tahun / kelulusan)',
        mnemonic: 'Ucapan hangat untuk merayakan pencapaian atau ulang tahun teman.',
        speakText: 'Herzlichen Glückwunsch!',
      },
      {
        symbol: 'mitbringen',
        reading: '/ˈmɪtˌbʁɪŋən/',
        meaning: 'Membawa ikut serta (makanan/teman)',
        mnemonic: 'Pertanyaan wajib di pesta Jerman: Soll ich etwas zu trinken mitbringen?',
        speakText: 'mitbringen',
      },
      {
        symbol: 'einladen',
        reading: '/ˈaɪ̯nˌlaːdn̩/',
        meaning: 'Mengundang seseorang ke acara',
        mnemonic: 'Verba terpisah: Ich lade dich herzlich ein!',
        speakText: 'herzlich einladen',
        speakMode: 'example',
      },
      {
        symbol: 'sich freuen auf',
        reading: '/zɪç ˈfʁɔɪ̯ən aʊ̯f/',
        meaning: 'Menantikan dengan gembira',
        mnemonic: 'Kalimat penutup ramah: Ich freue mich schon auf dich!',
        speakText: 'Ich freue mich auf...',
        speakMode: 'example',
      },
    ],
  },
  'de-a1-u29-praktik-terpadu': {
    headline: 'Menulis Surat & Email Lengkap Goethe A1',
    subtitle: 'Rangkai struktur utuh penulisan pesan singkat maupun email resmi 35–45 kata: salam pembuka tepat, informasi waktu dan alasan, serta penutup sopan tanpa kesalahan ejaan huruf kapital.',
    items: [
      {
        symbol: 'Liebe / Lieber ...,',
        reading: '/ˈliːbə / ˈliːbɐ/',
        meaning: 'Sapaan email santai (perempuan/laki)',
        mnemonic: 'Setelah tanda koma di baris baru, lanjut dengan huruf KECIL (kecuali Sie & kata benda).',
        speakText: 'Liebe Anna,',
        speakMode: 'example',
      },
      {
        symbol: 'Sehr geehrte Damen und Herren,',
        reading: '/zeːɐ̯ ɡəˈeːɐ̯tə/',
        meaning: 'Sapaan email resmi ke kantor/sekolah',
        mnemonic: 'Dipakai bila belum mengenal nama penerima surat/email.',
        speakText: 'Sehr geehrte Damen und Herren,',
      },
      {
        symbol: 'Bis bald! / Viele Grüße',
        reading: '/bɪs balt/',
        meaning: 'Salam penutup akrab',
        mnemonic: 'Cocok untuk teman dekat, keluarga, dan teman kursus.',
        speakText: 'Bis bald!, Viele Grüße',
      },
      {
        symbol: 'ich möchte mich anmelden',
        reading: '/ˈanˌmɛldn̩/',
        meaning: 'Kalimat maksud mendaftar di email',
        mnemonic: 'Pola rapi menutup paragraf tujuan surat resmi.',
        speakText: 'für den Kurs anmelden',
        speakMode: 'example',
      },
    ],
  },
}
