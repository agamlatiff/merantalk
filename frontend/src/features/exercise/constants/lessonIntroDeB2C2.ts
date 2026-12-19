import type { LessonIntroDeck } from './lessonIntroCards'

export const LESSON_INTRO_DECKS_DE_B2_C2: Record<string, LessonIntroDeck> = {
  "de-b2-u1-kosakata": {
    "headline": "Bahasa Media, Privasi & Sumber Data",
    "subtitle": "Kenali kosakata inti seputar digitalisasi, banjir informasi, kredibilitas media, dan perlindungan data pribadi di Jerman sebelum berlatih.",
    "items": [
      {
        "symbol": "der Datenschutz",
        "reading": "/deːɐ̯ ˈdaːtn̩ʃʊts/",
        "meaning": "Perlindungan data pribadi",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der Datenschutz"
      },
      {
        "symbol": "die Digitalisierung",
        "reading": "/diː diɡitaliˈziːʁʊŋ/",
        "meaning": "Digitalisasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Digitalisierung"
      },
      {
        "symbol": "die Informationsflut",
        "reading": "/diː ɪnfɔʁmaˈtsi̯oːnsfluːt/",
        "meaning": "Banjir informasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Informationsflut"
      },
      {
        "symbol": "die Glaubwürdigkeit",
        "reading": "/diː ˈɡlaʊ̯pvʏʁdɪçkaɪ̯t/",
        "meaning": "Kredibilitas sumber",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Glaubwürdigkeit"
      },
      {
        "symbol": "die Quelle",
        "reading": "/diː ˈkvɛlə/",
        "meaning": "Sumber informasi / referensi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Quelle"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-001",
      "title": "Memadatkan Klausa ke Gaya Berita Resmi",
      "formula": "Nebensatz (weil/obwohl/während) ↔ Preposisi + Nomina (wegen/trotz/während + Genitiv)",
      "formulaReading": "weil es regnet → wegen des Regens • obwohl er müde war → trotz seiner Müdigkeit",
      "explanation": "Mengubah anak kalimat menjadi frasa nomina padat untuk laporan bisnis, berita, dan ujian Goethe B2.",
      "examples": [
        {
          "jp": "Trotz der hohen Energiekosten konnte das Werk die Produktion steigern.",
          "reading": "/tʁɔts deːɐ̯ ˈhoːən enɛʁˈɡiːˌkɔstn̩/",
          "id": "Meskipun biaya energi tinggi, pabrik tersebut mampu meningkatkan produksi."
        },
        {
          "jp": "Nach Abschluss des Studiums begann sie eine Tätigkeit als Beraterin.",
          "reading": "/naːx ˈapʃlʊs dɛs ˈʃtuːdi̯ʊms/",
          "id": "Setelah menyelesaikan studi, dia memulai pekerjaan sebagai konsultan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wegen es gab einen Streik, kam ich spät.'; bentuk baku Jerman adalah 'Wegen eines Streiks kam ich spät.' — 'wegen' adalah preposisi yang wajib diikuti kata benda (Genitiv), bukan klausa berkali kerja; untuk klausa gunakan 'weil'."
  },
  "de-b2-u1-tata-bahasa": {
    "headline": "Padatkan Klausa ke Gaya Berita Resmi",
    "subtitle": "Pahami cara mengubah anak kalimat (nachdem, weil, obwohl, um ... zu) menjadi frasa benda resmi berpreposisi yang padat untuk berita dan laporan.",
    "items": [
      {
        "symbol": "Nach der Verabschiedung",
        "reading": "/naːx deːɐ̯ fɛɐ̯ˈapʃiːdʊŋ/",
        "meaning": "Setelah pengesahan (ganti 'nachdem ... verabschiedet wurde')",
        "mnemonic": "Preposisi 'nach' berpasangan dengan kasus Dativ. Untuk nomina feminin ('die Verabschiedung'), artikelnya menjadi 'der'.",
        "speakText": "Nach der Verabschiedung des Gesetzes gelten neue Regeln.",
        "speakMode": "example"
      },
      {
        "symbol": "Wegen der unsicheren Speicherung",
        "reading": "/ˈveːɡn̩ deːɐ̯ ˈʊnzɪçəʁən ˈʃpaɪ̯çəʁʊŋ/",
        "meaning": "Karena penyimpanan yang tidak aman (ganti 'weil ...')",
        "mnemonic": "'Wegen' menuntut kasus Genitiv dalam bahasa tulis resmi. Artikel feminin 'die' berubah menjadi 'der', dan adjektiva mendapat akhiran '-en'.",
        "speakText": "Wegen der unsicheren Speicherung wurden die Daten gelöscht.",
        "speakMode": "example"
      },
      {
        "symbol": "Trotz der Proteste",
        "reading": "/tʁɔts deːɐ̯ pʁoˈtɛstə/",
        "meaning": "Meskipun ada aksi protes (ganti 'obwohl es ... gab')",
        "mnemonic": "'Trotz' memakai Genitiv; untuk kata benda jamak 'die Proteste', bentuk Genitiv jamak adalah 'der Proteste'.",
        "speakText": "Trotz der Proteste wurde die Plattform nicht abgeschaltet.",
        "speakMode": "example"
      },
      {
        "symbol": "Zum Schutz",
        "reading": "/tsʊm ʃʊts/",
        "meaning": "Untuk melindungi (ganti 'um ... zu schützen')",
        "mnemonic": "Gabungan 'zu + dem' = 'zum' dipakai untuk menyatakan tujuan dalam gaya berita/hukum, diikuti nomina maskulin 'der Schutz'.",
        "speakText": "Zum Schutz der Nutzer werden alle Daten verschlüsselt.",
        "speakMode": "example"
      },
      {
        "symbol": "Bei der Einführung",
        "reading": "/baɪ̯ deːɐ̯ ˈaɪ̯nfyːʁʊŋ/",
        "meaning": "Saat peluncuran / pengenalan (ganti 'wenn ... eingeführt wird')",
        "mnemonic": "Menggantikan anak kalimat waktu atau kondisi ('wenn/als'): 'bei + Dativ' ('die Einführung' menjadi 'bei der Einführung').",
        "speakText": "Bei der Einführung der neuen App muss der Datenschutz beachtet werden.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-001",
      "title": "Memadatkan Klausa ke Gaya Berita Resmi",
      "formula": "Nebensatz (weil/obwohl/während) ↔ Preposisi + Nomina (wegen/trotz/während + Genitiv)",
      "formulaReading": "weil es regnet → wegen des Regens • obwohl er müde war → trotz seiner Müdigkeit",
      "explanation": "Mengubah anak kalimat menjadi frasa nomina padat untuk laporan bisnis, berita, dan ujian Goethe B2.",
      "examples": [
        {
          "jp": "Trotz der hohen Energiekosten konnte das Werk die Produktion steigern.",
          "reading": "/tʁɔts deːɐ̯ ˈhoːən enɛʁˈɡiːˌkɔstn̩/",
          "id": "Meskipun biaya energi tinggi, pabrik tersebut mampu meningkatkan produksi."
        },
        {
          "jp": "Nach Abschluss des Studiums begann sie eine Tätigkeit als Beraterin.",
          "reading": "/naːx ˈapʃlʊs dɛs ˈʃtuːdi̯ʊms/",
          "id": "Setelah menyelesaikan studi, dia memulai pekerjaan sebagai konsultan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wegen es gab einen Streik, kam ich spät.'; bentuk baku Jerman adalah 'Wegen eines Streiks kam ich spät.' — 'wegen' adalah preposisi yang wajib diikuti kata benda (Genitiv), bukan klausa berkali kerja; untuk klausa gunakan 'weil'."
  },
  "de-b2-u1-diskusi-goethe": {
    "headline": "Debat Literasi Media & Perlindungan Data",
    "subtitle": "Siapkan kosakata kunci untuk menyimak opini podcast serta menyusun argumen kritis Goethe B2 tentang literasi media dan privasi digital.",
    "items": [
      {
        "symbol": "die Öffentlichkeit",
        "reading": "/diː ˈœfn̩tlɪçkaɪ̯t/",
        "meaning": "Masyarakat luas / publik",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Öffentlichkeit"
      },
      {
        "symbol": "hinterfragen",
        "reading": "/hɪntɐˈfʁaːɡn̩/",
        "meaning": "Mempertanyakan secara kritis",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "hinterfragen"
      },
      {
        "symbol": "verbreiten",
        "reading": "/fɛɐ̯ˈbʁaɪ̯tn̩/",
        "meaning": "Menyebarluaskan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kata Kerja level B2 bernuansa menyebarkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "verbreiten"
      },
      {
        "symbol": "zugänglich",
        "reading": "/ˈtsuːɡɛŋlɪç/",
        "meaning": "Dapat diakses",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Sifat level B2 bernuansa bisa diakses — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "zugänglich"
      },
      {
        "symbol": "umstritten",
        "reading": "/ʊmˈʃtʁɪtn̩/",
        "meaning": "Kontroversial / diperdebatkan",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "umstritten"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-001",
      "title": "Memadatkan Klausa ke Gaya Berita Resmi",
      "formula": "Nebensatz (weil/obwohl/während) ↔ Preposisi + Nomina (wegen/trotz/während + Genitiv)",
      "formulaReading": "weil es regnet → wegen des Regens • obwohl er müde war → trotz seiner Müdigkeit",
      "explanation": "Mengubah anak kalimat menjadi frasa nomina padat untuk laporan bisnis, berita, dan ujian Goethe B2.",
      "examples": [
        {
          "jp": "Trotz der hohen Energiekosten konnte das Werk die Produktion steigern.",
          "reading": "/tʁɔts deːɐ̯ ˈhoːən enɛʁˈɡiːˌkɔstn̩/",
          "id": "Meskipun biaya energi tinggi, pabrik tersebut mampu meningkatkan produksi."
        },
        {
          "jp": "Nach Abschluss des Studiums begann sie eine Tätigkeit als Beraterin.",
          "reading": "/naːx ˈapʃlʊs dɛs ˈʃtuːdi̯ʊms/",
          "id": "Setelah menyelesaikan studi, dia memulai pekerjaan sebagai konsultan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wegen es gab einen Streik, kam ich spät.'; bentuk baku Jerman adalah 'Wegen eines Streiks kam ich spät.' — 'wegen' adalah preposisi yang wajib diikuti kata benda (Genitiv), bukan klausa berkali kerja; untuk klausa gunakan 'weil'."
  },
  "de-b2-u2-kosakata": {
    "headline": "Kelola Blue Card, Visa & Kontrak",
    "subtitle": "Pelajari istilah resmi imigrasi Jerman seperti Blaue Karte EU, kantor imigrasi, penyetaraan ijazah, dan izin tinggal sebelum latihan.",
    "items": [
      {
        "symbol": "der Aufenthaltstitel",
        "reading": "/deːɐ̯ ˈaʊ̯fʔɛnthaltsˌtiːtl̩/",
        "meaning": "Izin tinggal resmi Jerman",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "der Aufenthaltstitel"
      },
      {
        "symbol": "die Blaue Karte EU",
        "reading": "/diː ˈblaʊ̯ə ˈkaʁtə eːˈuː/",
        "meaning": "EU Blue Card (visa tenaga ahli)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Gabungan 'eu/äu' dibaca 'oi'.",
        "speakText": "die Blaue Karte EU"
      },
      {
        "symbol": "die Ausländerbehörde",
        "reading": "/diː ˈaʊ̯slɛndɐbəˌhøːɐ̯də/",
        "meaning": "Kantor imigrasi setempat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Ausländerbehörde"
      },
      {
        "symbol": "die Arbeitserlaubnis",
        "reading": "/diː ˈaʁbaɪ̯tsʔɛɐ̯ˌlaʊ̯pnɪs/",
        "meaning": "Izin kerja resmi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Arbeitserlaubnis"
      },
      {
        "symbol": "die Anerkennung",
        "reading": "/diː ˈanʔɛɐ̯kɛnʊŋ/",
        "meaning": "Pengakuan / penyetaraan ijazah",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Anerkennung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-002",
      "title": "Mengevaluasi Keputusan & Skenario Lampau",
      "formula": "Wenn + ... + [Partizip II] + hätte/wäre, + hätte/wäre + [Subjekt] + ... + [Partizip II]",
      "formulaReading": "Wenn wir früher getestet hätten, wäre der Fehler nicht passiert.",
      "explanation": "Mengevaluasi skenario masa lalu yang tidak terjadi (post-mortem proyek, penyesalan, dan hipotesis sejarah).",
      "examples": [
        {
          "jp": "Wenn ich das Stipendium rechtzeitig beantragt hätte, hätte ich eine Zusage bekommen.",
          "reading": "/vɛn ɪç das ʃtiˈpɛndi̯ʊm ˈʁɛçttsaɪ̯tɪç bəˈantʁaːkt ˈhɛtə/",
          "id": "Seandainya saya mengajukan beasiswa tepat waktu, saya pasti mendapat penerimaan."
        },
        {
          "jp": "Ohne Ihre Unterstützung wäre das Projekt nicht erfolgreich gewesen.",
          "reading": "/ˈoːnə ˈiːʁə ʊntɐˈʃtʏtsʊŋ ˈvɛːʁə das pʁoˈjɛkt nɪçt ɛɐ̯ˈfɔlkʁaɪ̯ç ɡəˈveːzn̩/",
          "id": "Tanpa dukungan Anda, proyek itu tidak akan berhasil."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich gewusst würde, hätte ich geholfen.'; bentuk baku Jerman adalah 'Wenn ich es gewusst hätte, hätte ich geholfen.' — Konjunktiv II masa lalu dibentuk dengan 'hätte/wäre + Partizip II', bukan 'würde'."
  },
  "de-b2-u2-tata-bahasa": {
    "headline": "Evaluasi Keputusan & Skenario Lampau",
    "subtitle": "Kuasai bentuk lampau pengandaian ('hätte / wäre + Partizip II' dan modal ganda) untuk mengevaluasi keputusan serta menyampaikan penyesalan di masa lalu.",
    "items": [
      {
        "symbol": "hätte ... bekommen",
        "reading": "/ˈhɛtə bəˈkɔmən/",
        "meaning": "seharusnya/akan telah menerima ('hätte + Partizip II')",
        "mnemonic": "Bentuk pengandaian lampau untuk hampir semua kata kerja memakai 'hätte/hätten' + Partizip II di akhir kalimat.",
        "speakText": "Wenn ich das gewusst hätte, hätte ich eine Antwort bekommen.",
        "speakMode": "example"
      },
      {
        "symbol": "wären ... angekommen",
        "reading": "/ˈvɛːʁən ˈanɡəkɔmən/",
        "meaning": "akan sudah tiba lebih cepat ('wäre + Partizip II')",
        "mnemonic": "Kata kerja perpindahan tempat atau perubahan keadaan (seperti 'ankommen' dan 'umziehen') memakai 'wäre/wären', bukan 'hätte'.",
        "speakText": "Ohne den Streik wären wir pünktlich in München angekommen.",
        "speakMode": "example"
      },
      {
        "symbol": "hätte ... lesen müssen",
        "reading": "/ˈhɛtə ˈleːzn̩ ˈmʏsn̩/",
        "meaning": "seharusnya sudah membaca (modal ganda lampau)",
        "mnemonic": "Dengan verba modal lampau ('müssen/können/sollen'), selalu pakai 'hätte/hätten' + dua bentuk dasar (Infinitiv) berurutan di akhir.",
        "speakText": "Sie hätte den Arbeitsvertrag vor der Unterschrift genau lesen müssen.",
        "speakMode": "example"
      },
      {
        "symbol": "Hätte ich ... doch eingereicht!",
        "reading": "/ˈhɛtə ɪç dɔx ˈaɪ̯nɡəʁaɪ̯çt/",
        "meaning": "Andai saja dulu saya mengajukannya!",
        "mnemonic": "Kalimat penyesalan ringkas bisa membuang 'wenn' dan menempatkan 'Hätte/Wäre' di posisi pertama ditambah kata penegas 'doch'.",
        "speakText": "Hätte ich die Unterlagen doch früher eingereicht!",
        "speakMode": "example"
      },
      {
        "symbol": "wäre ... umgezogen",
        "reading": "/ˈvɛːʁə ˈʊmɡətsoːɡn̩/",
        "meaning": "pasti sudah pindah ('umziehen' pakai 'wäre')",
        "mnemonic": "Verba berawalan terpisah 'umziehen' (pindah rumah) membentuk lampau dengan 'sein', sehingga pengandaian lampaunya memakai 'wäre + umgezogen'.",
        "speakText": "Wenn ich die Stelle bekommen hätte, wäre ich sofort nach Hamburg umgezogen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-002",
      "title": "Mengevaluasi Keputusan & Skenario Lampau",
      "formula": "Wenn + ... + [Partizip II] + hätte/wäre, + hätte/wäre + [Subjekt] + ... + [Partizip II]",
      "formulaReading": "Wenn wir früher getestet hätten, wäre der Fehler nicht passiert.",
      "explanation": "Mengevaluasi skenario masa lalu yang tidak terjadi (post-mortem proyek, penyesalan, dan hipotesis sejarah).",
      "examples": [
        {
          "jp": "Wenn ich das Stipendium rechtzeitig beantragt hätte, hätte ich eine Zusage bekommen.",
          "reading": "/vɛn ɪç das ʃtiˈpɛndi̯ʊm ˈʁɛçttsaɪ̯tɪç bəˈantʁaːkt ˈhɛtə/",
          "id": "Seandainya saya mengajukan beasiswa tepat waktu, saya pasti mendapat penerimaan."
        },
        {
          "jp": "Ohne Ihre Unterstützung wäre das Projekt nicht erfolgreich gewesen.",
          "reading": "/ˈoːnə ˈiːʁə ʊntɐˈʃtʏtsʊŋ ˈvɛːʁə das pʁoˈjɛkt nɪçt ɛɐ̯ˈfɔlkʁaɪ̯ç ɡəˈveːzn̩/",
          "id": "Tanpa dukungan Anda, proyek itu tidak akan berhasil."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich gewusst würde, hätte ich geholfen.'; bentuk baku Jerman adalah 'Wenn ich es gewusst hätte, hätte ich geholfen.' — Konjunktiv II masa lalu dibentuk dengan 'hätte/wäre + Partizip II', bukan 'würde'."
  },
  "de-b2-u2-diskusi-goethe": {
    "headline": "Konsultasi Imigrasi & Evaluasi Kerja",
    "subtitle": "Pelajari kata benda dan kata kerja administratif terpenting untuk menyimak konsultasi visa dan membahas perpanjangan kontrak di Jerman.",
    "items": [
      {
        "symbol": "die Bescheinigung",
        "reading": "/diː bəˈʃaɪ̯nɪɡʊŋ/",
        "meaning": "Surat keterangan resmi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Bescheinigung"
      },
      {
        "symbol": "beglaubigt",
        "reading": "/bəˈɡlaʊ̯bɪçt/",
        "meaning": "Dilegalisasi resmi",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "beglaubigt"
      },
      {
        "symbol": "verlängern",
        "reading": "/fɛɐ̯ˈlɛŋɐn/",
        "meaning": "Memperpanjang (visa/kontrak)",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "verlängern"
      },
      {
        "symbol": "einhalten",
        "reading": "/ˈaɪ̯nhaltn̩/",
        "meaning": "Mematuhi (tenggat/aturan)",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kata Kerja level B2 bernuansa mematuhi aturan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "einhalten"
      },
      {
        "symbol": "verbindlich",
        "reading": "/fɛɐ̯ˈbɪntlɪç/",
        "meaning": "Mengikat secara resmi",
        "mnemonic": "Kata Sifat level B2 bernuansa mengikat hukum — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "verbindlich"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-002",
      "title": "Mengevaluasi Keputusan & Skenario Lampau",
      "formula": "Wenn + ... + [Partizip II] + hätte/wäre, + hätte/wäre + [Subjekt] + ... + [Partizip II]",
      "formulaReading": "Wenn wir früher getestet hätten, wäre der Fehler nicht passiert.",
      "explanation": "Mengevaluasi skenario masa lalu yang tidak terjadi (post-mortem proyek, penyesalan, dan hipotesis sejarah).",
      "examples": [
        {
          "jp": "Wenn ich das Stipendium rechtzeitig beantragt hätte, hätte ich eine Zusage bekommen.",
          "reading": "/vɛn ɪç das ʃtiˈpɛndi̯ʊm ˈʁɛçttsaɪ̯tɪç bəˈantʁaːkt ˈhɛtə/",
          "id": "Seandainya saya mengajukan beasiswa tepat waktu, saya pasti mendapat penerimaan."
        },
        {
          "jp": "Ohne Ihre Unterstützung wäre das Projekt nicht erfolgreich gewesen.",
          "reading": "/ˈoːnə ˈiːʁə ʊntɐˈʃtʏtsʊŋ ˈvɛːʁə das pʁoˈjɛkt nɪçt ɛɐ̯ˈfɔlkʁaɪ̯ç ɡəˈveːzn̩/",
          "id": "Tanpa dukungan Anda, proyek itu tidak akan berhasil."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wenn ich gewusst würde, hätte ich geholfen.'; bentuk baku Jerman adalah 'Wenn ich es gewusst hätte, hätte ich geholfen.' — Konjunktiv II masa lalu dibentuk dengan 'hätte/wäre + Partizip II', bukan 'würde'."
  },
  "de-b2-u3-kosakata": {
    "headline": "Kuasai Istilah Proyek & Inovasi Teknis",
    "subtitle": "Kenali istilah utama tim teknik dan proyek di Jerman seperti antarmuka sistem, persyaratan, tonggak capaian, uji kelayakan, dan perbaikan bug.",
    "items": [
      {
        "symbol": "die Schnittstelle",
        "reading": "/diː ˈʃnɪtʃtɛlə/",
        "meaning": "Antarmuka / penghubung sistem",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Schnittstelle"
      },
      {
        "symbol": "die Anforderung",
        "reading": "/diː ˈanfɔʁdəʁʊŋ/",
        "meaning": "Persyaratan / spesifikasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Anforderung"
      },
      {
        "symbol": "der Meilenstein",
        "reading": "/deːɐ̯ ˈmaɪ̯lənʃtaɪ̯n/",
        "meaning": "Tonggak capaian proyek",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Meilenstein"
      },
      {
        "symbol": "die Machbarkeit",
        "reading": "/diː ˈmaxbaːɐ̯kaɪ̯t/",
        "meaning": "Kelayakan teknis/ekonomi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Machbarkeit"
      },
      {
        "symbol": "die Fehlerbehebung",
        "reading": "/diː ˈfeːlɐbəˌheːbʊŋ/",
        "meaning": "Perbaikan kendala / bug",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Fehlerbehebung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-003",
      "title": "Meringkas Sifat Benda dengan Partisip",
      "formula": "Aktif/Sedang berlangsung: [Infinitiv + -d + akhiran Adj] | Pasif/Selesai: [Partizip II + akhiran Adj]",
      "formulaReading": "die wachsende Nachfrage (sedang tumbuh) • der unterschriebene Vertrag (yang sudah ditandatangani)",
      "explanation": "Memadatkan klausa relatif menjadi atribut partisip di depan kata benda—ciri khas bahasa Jerman B2–C2.",
      "examples": [
        {
          "jp": "Die stark steigenden Mietpreise belasten viele Studierende.",
          "reading": "/diː ʃtaʁk ˈʃtaɪ̯ɡn̩dn̩ ˈmiːtˌpʁaɪ̯zə/",
          "id": "Harga sewa yang meningkat tajam membebani banyak mahasiswa."
        },
        {
          "jp": "Der gestern veröffentlichte Bericht zeigt klare Fortschritte.",
          "reading": "/deːɐ̯ ˈɡɛstɐn fɛɐ̯ˈœfn̩tlɪçtə bəˈʁɪçt/",
          "id": "Laporan yang diterbitkan kemarin menunjukkan kemajuan yang jelas."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der gestern veröffentlichende Bericht liegt vor.'; bentuk baku Jerman adalah 'Der gestern veröffentlichte Bericht liegt vor.' — Laporan 'diterbitkan' (pasif & sudah selesai kemarin), sehingga wajib memakai Partizip II ('veröffentlichte')."
  },
  "de-b2-u3-tata-bahasa": {
    "headline": "Ringkas Sifat Benda dengan Partisip",
    "subtitle": "Pelajari cara memadatkan klausa keterangan menjadi kata sifat partisip aktif (-end) dan pasif (Partizip II) lengkap dengan akhiran kasusnya di depan kata benda.",
    "items": [
      {
        "symbol": "die wachsende Nachfrage",
        "reading": "/diː ˈvaksn̩də ˈnaːxfʁaːɡə/",
        "meaning": "permintaan yang sedang tumbuh (Partisip I aktif)",
        "mnemonic": "Partisip I ('wachsend' = sedang tumbuh) dipakai untuk proses aktif yang masih berlangsung. Sesudah 'die' Nominativ feminin, akhiran adjektivanya '-e'.",
        "speakText": "Die wachsende Nachfrage erfordert schnellere Systeme.",
        "speakMode": "example"
      },
      {
        "symbol": "die veröffentlichte Studie",
        "reading": "/diː fɛɐ̯ˈʔœfn̩tlɪçtə ˈʃtuːdi̯ə/",
        "meaning": "studi yang sudah dipublikasikan (Partisip II selesai)",
        "mnemonic": "Partisip II ('veröffentlicht') dipakai karena aksinya sudah selesai dilakukan (makna pasif). Setelah 'die' Nominativ feminin, tambahkan '-e'.",
        "speakText": "Die veröffentlichte Studie zeigt klare Ergebnisse.",
        "speakMode": "example"
      },
      {
        "symbol": "den arbeitenden Entwickler",
        "reading": "/deːn ˈaʁbaɪ̯tn̩dən ɛntˈvɪklɐ/",
        "meaning": "pengembang yang sedang bekerja (maskulin Akkusativ)",
        "mnemonic": "Objek maskulin sesudah preposisi atau verba Akkusativ memakai 'den' + akhiran '-en' pada partisip aktifnya ('den arbeitenden Entwickler').",
        "speakText": "Wir unterstützen den dort arbeitenden Entwickler.",
        "speakMode": "example"
      },
      {
        "symbol": "mit den eingereichten Daten",
        "reading": "/mɪt deːn ˈaɪ̯nɡəʁaɪ̯çtn̩ ˈdaːtn̩/",
        "meaning": "dengan data yang sudah diserahkan (jamak Dativ)",
        "mnemonic": "Partisip II jamak setelah 'den' (termasuk sesudah preposisi Dativ 'mit/bei/von') selalu berakhiran '-en': 'eingereichten'.",
        "speakText": "Mit den eingereichten Daten können wir sofort testen.",
        "speakMode": "example"
      },
      {
        "symbol": "ein zufriedengestellter Kunde",
        "reading": "/aɪ̯n tsuˈfʁiːdn̩ɡəˌʃtɛltɐ ˈkʊndə/",
        "meaning": "pelanggan yang terpuaskan (maskulin setelah 'ein')",
        "mnemonic": "Sesudah artikel tak tentu 'ein' untuk maskulin Nominativ ('der Kunde'), kata sifat atau partisip wajib membawa penanda '-er': 'zufriedengestellter'.",
        "speakText": "Ein zufriedengestellter Kunde bleibt dem Unternehmen treu.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-003",
      "title": "Meringkas Sifat Benda dengan Partisip",
      "formula": "Aktif/Sedang berlangsung: [Infinitiv + -d + akhiran Adj] | Pasif/Selesai: [Partizip II + akhiran Adj]",
      "formulaReading": "die wachsende Nachfrage (sedang tumbuh) • der unterschriebene Vertrag (yang sudah ditandatangani)",
      "explanation": "Memadatkan klausa relatif menjadi atribut partisip di depan kata benda—ciri khas bahasa Jerman B2–C2.",
      "examples": [
        {
          "jp": "Die stark steigenden Mietpreise belasten viele Studierende.",
          "reading": "/diː ʃtaʁk ˈʃtaɪ̯ɡn̩dn̩ ˈmiːtˌpʁaɪ̯zə/",
          "id": "Harga sewa yang meningkat tajam membebani banyak mahasiswa."
        },
        {
          "jp": "Der gestern veröffentlichte Bericht zeigt klare Fortschritte.",
          "reading": "/deːɐ̯ ˈɡɛstɐn fɛɐ̯ˈœfn̩tlɪçtə bəˈʁɪçt/",
          "id": "Laporan yang diterbitkan kemarin menunjukkan kemajuan yang jelas."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der gestern veröffentlichende Bericht liegt vor.'; bentuk baku Jerman adalah 'Der gestern veröffentlichte Bericht liegt vor.' — Laporan 'diterbitkan' (pasif & sudah selesai kemarin), sehingga wajib memakai Partizip II ('veröffentlichte')."
  },
  "de-b2-u3-diskusi-goethe": {
    "headline": "Pimpin Rapat Sprint & Laporan Teknis",
    "subtitle": "Kuasai kata kerja teknis dan kata sifat penting untuk memimpin diskusi sprint, mengoptimalkan sistem, serta menyusun laporan kemajuan di Jerman.",
    "items": [
      {
        "symbol": "optimieren",
        "reading": "/ɔptiˈmiːʁən/",
        "meaning": "Mengoptimalkan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "optimieren"
      },
      {
        "symbol": "integrieren",
        "reading": "/ɪnteˈɡʁiːʁən/",
        "meaning": "Mengintegrasikan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level B2 bernuansa menggabungkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "integrieren"
      },
      {
        "symbol": "gewährleisten",
        "reading": "/ɡəˈvɛːɐ̯laɪ̯stn̩/",
        "meaning": "Menjamin keberlangsungan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "gewährleisten"
      },
      {
        "symbol": "ausfallen",
        "reading": "/ˈaʊ̯sfalən/",
        "meaning": "Mengalami gangguan / mati",
        "mnemonic": "Kata Kerja level B2 bernuansa downtime — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "ausfallen"
      },
      {
        "symbol": "zuverlässig",
        "reading": "/ˈtsuːfɛɐ̯lɛsɪç/",
        "meaning": "Andal / stabil",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "zuverlässig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-003",
      "title": "Meringkas Sifat Benda dengan Partisip",
      "formula": "Aktif/Sedang berlangsung: [Infinitiv + -d + akhiran Adj] | Pasif/Selesai: [Partizip II + akhiran Adj]",
      "formulaReading": "die wachsende Nachfrage (sedang tumbuh) • der unterschriebene Vertrag (yang sudah ditandatangani)",
      "explanation": "Memadatkan klausa relatif menjadi atribut partisip di depan kata benda—ciri khas bahasa Jerman B2–C2.",
      "examples": [
        {
          "jp": "Die stark steigenden Mietpreise belasten viele Studierende.",
          "reading": "/diː ʃtaʁk ˈʃtaɪ̯ɡn̩dn̩ ˈmiːtˌpʁaɪ̯zə/",
          "id": "Harga sewa yang meningkat tajam membebani banyak mahasiswa."
        },
        {
          "jp": "Der gestern veröffentlichte Bericht zeigt klare Fortschritte.",
          "reading": "/deːɐ̯ ˈɡɛstɐn fɛɐ̯ˈœfn̩tlɪçtə bəˈʁɪçt/",
          "id": "Laporan yang diterbitkan kemarin menunjukkan kemajuan yang jelas."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der gestern veröffentlichende Bericht liegt vor.'; bentuk baku Jerman adalah 'Der gestern veröffentlichte Bericht liegt vor.' — Laporan 'diterbitkan' (pasif & sudah selesai kemarin), sehingga wajib memakai Partizip II ('veröffentlichte')."
  },
  "de-b2-u4-kosakata": {
    "headline": "Susun Penawaran, Pesanan & Kesepakatan",
    "subtitle": "Pelajari kosakata negosiasi bisnis di Jerman mulai dari penyusunan penawaran resmi, pesanan proyek, estimasi waktu kirim, hingga kesepakatan tertulis.",
    "items": [
      {
        "symbol": "die Verhandlung",
        "reading": "/diː fɛɐ̯ˈhandlʊŋ/",
        "meaning": "Negosiasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Verhandlung"
      },
      {
        "symbol": "das Angebot",
        "reading": "/das ˈanɡəboːt/",
        "meaning": "Penawaran resmi",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kata Benda level B2 bernuansa proposal harga — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "das Angebot"
      },
      {
        "symbol": "der Auftrag",
        "reading": "/deːɐ̯ ˈaʊ̯ftʁaːk/",
        "meaning": "Pesanan / mandat proyek",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kata Benda level B2 bernuansa order proyek — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "der Auftrag"
      },
      {
        "symbol": "die Vereinbarung",
        "reading": "/diː fɛɐ̯ˈaɪ̯nbaːʁʊŋ/",
        "meaning": "Kesepakatan / perjanjian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Vereinbarung"
      },
      {
        "symbol": "die Lieferzeit",
        "reading": "/diː ˈliːfɐtsaɪ̯t/",
        "meaning": "Waktu pengiriman",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Lieferzeit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-004",
      "title": "Membedakan Proses Kerja & Status Selesai",
      "formula": "Proses (Vorgang): werden + Partizip II | Keadaan Hasil (Zustand): sein + Partizip II",
      "formulaReading": "Die Tür wird geöffnet (sedang dibuka) • Die Tür ist geöffnet (dalam keadaan terbuka)",
      "explanation": "Membedakan kalimat pasif yang menekankan proses berlangsungnya tindakan vs. hasil akhir yang sudah tercipta.",
      "examples": [
        {
          "jp": "Das Büro wird um acht Uhr geöffnet, und ab neun Uhr ist alles vorbereitet.",
          "reading": "/das byˈʁoː vɪʁt ʊm axt uːɐ̯ ɡəˈœfnət/",
          "id": "Kantor dibuka pukul delapan, dan mulai pukul sembilan semuanya sudah siap."
        },
        {
          "jp": "Der Fehler ist bereits behoben.",
          "reading": "/deːɐ̯ ˈfeːlɐ ɪst bəˈʁaɪ̯ts bəˈhoːbn̩/",
          "id": "Kesalahan tersebut sudah teratasi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Gebäude ist letztes Jahr von einem Architekten gebaut.'; bentuk baku Jerman adalah 'Das Gebäude wurde letztes Jahr von einem Architekten gebaut.' — Adanya waktu lampau spesifik dan pelaku ('von einem Architekten') menekankan proses → wajib 'wurde gebaut'."
  },
  "de-b2-u4-tata-bahasa": {
    "headline": "Bedakan Proses Kerja & Status Selesai",
    "subtitle": "Pahami perbedaan 'werden + Partizip II' (proses yang sedang dikerjakan) dengan 'sein + Partizip II' (status hasil yang sudah rampung) dalam konteks bisnis.",
    "items": [
      {
        "symbol": "Der Vertrag wird geprüft.",
        "reading": "/deːɐ̯ fɛɐ̯ˈtʁaːk vɪʁt ɡəˈpʁyːft/",
        "meaning": "Kontraknya sedang diperiksa (proses berjalan)",
        "mnemonic": "'wird + Partizip II' (Vorgangspassiv) menekankan aksi atau proses pengerjaan yang saat ini masih berlangsung.",
        "speakText": "Der Vertrag wird gerade von unserer Rechtsabteilung geprüft.",
        "speakMode": "example"
      },
      {
        "symbol": "Der Vertrag ist unterschrieben.",
        "reading": "/deːɐ̯ fɛɐ̯ˈtʁaːk ɪst ʊntɐˈʃʁiːbn̩/",
        "meaning": "Kontraknya sudah tertandatangani (status selesai)",
        "mnemonic": "'ist + Partizip II' (Zustandspassiv) menggambarkan keadaan atau status akhir sesudah tindakan selesai dilakukan.",
        "speakText": "Der Vertrag ist bereits von beiden Seiten unterschrieben.",
        "speakMode": "example"
      },
      {
        "symbol": "Die Rechnungen werden versendet.",
        "reading": "/diː ˈʁɛçnʊŋən ˈveːɐ̯dn̩ fɛɐ̯ˈzɛndət/",
        "meaning": "Faktur-faktur rutin/sedang dikirim (proses jamak)",
        "mnemonic": "Untuk subjek jamak, bentuk proses memakai 'werden + Partizip II' (aksi berkala atau sedang diproses saat ini).",
        "speakText": "Die Rechnungen werden jeden Monat automatisch versendet.",
        "speakMode": "example"
      },
      {
        "symbol": "Das Büro ist geschlossen.",
        "reading": "/das byˈʁoː ɪst ɡəˈʃlɔsn̩/",
        "meaning": "Kantor dalam keadaan tutup (status hasil)",
        "mnemonic": "Menunjukkan kondisi layanan saat ini sudah dalam keadaan tertutup (status hasil), bukan aksi menutup pintu oleh seseorang detik ini.",
        "speakText": "Ab achtzehn Uhr ist das Büro leider geschlossen.",
        "speakMode": "example"
      },
      {
        "symbol": "Die Bedingungen waren festgelegt.",
        "reading": "/diː bəˈdɪŋʊŋən ˈvaːʁən ˈfɛstɡəleːkt/",
        "meaning": "Ketentuan-ketentuan itu sudah ditetapkan sejak awal (status lampau)",
        "mnemonic": "Untuk menggambarkan status yang sudah selesai pada waktu lampau, gunakan Präteritum dari 'sein' ('war / waren + Partizip II').",
        "speakText": "Alle Lieferbedingungen waren schon vor dem Termin festgelegt.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-004",
      "title": "Membedakan Proses Kerja & Status Selesai",
      "formula": "Proses (Vorgang): werden + Partizip II | Keadaan Hasil (Zustand): sein + Partizip II",
      "formulaReading": "Die Tür wird geöffnet (sedang dibuka) • Die Tür ist geöffnet (dalam keadaan terbuka)",
      "explanation": "Membedakan kalimat pasif yang menekankan proses berlangsungnya tindakan vs. hasil akhir yang sudah tercipta.",
      "examples": [
        {
          "jp": "Das Büro wird um acht Uhr geöffnet, und ab neun Uhr ist alles vorbereitet.",
          "reading": "/das byˈʁoː vɪʁt ʊm axt uːɐ̯ ɡəˈœfnət/",
          "id": "Kantor dibuka pukul delapan, dan mulai pukul sembilan semuanya sudah siap."
        },
        {
          "jp": "Der Fehler ist bereits behoben.",
          "reading": "/deːɐ̯ ˈfeːlɐ ɪst bəˈʁaɪ̯ts bəˈhoːbn̩/",
          "id": "Kesalahan tersebut sudah teratasi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Gebäude ist letztes Jahr von einem Architekten gebaut.'; bentuk baku Jerman adalah 'Das Gebäude wurde letztes Jahr von einem Architekten gebaut.' — Adanya waktu lampau spesifik dan pelaku ('von einem Architekten') menekankan proses → wajib 'wurde gebaut'."
  },
  "de-b2-u4-diskusi-goethe": {
    "headline": "Negosiasi Kontrak & Tangani Klien",
    "subtitle": "Latih ungkapan diplomatis untuk bernegosiasi dengan klien, memberi kelonggaran secara profesional, dan menyampaikan keberatan atau jaminan bisnis.",
    "items": [
      {
        "symbol": "verhandeln",
        "reading": "/fɛɐ̯ˈhandl̩n/",
        "meaning": "Bernegosiasi",
        "mnemonic": "Kata Kerja level B2 bernuansa berunding — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "verhandeln"
      },
      {
        "symbol": "entgegenkommen",
        "reading": "/ɛntˈɡeːɡn̩kɔmən/",
        "meaning": "Memberi kelonggaran kepada",
        "mnemonic": "Kata Kerja level B2 bernuansa + Dat — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "entgegenkommen"
      },
      {
        "symbol": "zusichern",
        "reading": "/ˈtsuːzɪçɐn/",
        "meaning": "Menjamin / memastikan",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "zusichern"
      },
      {
        "symbol": "beanstanden",
        "reading": "/bəˈanʃtandn̩/",
        "meaning": "Mengajukan keberatan resmi",
        "mnemonic": "Kata Kerja level B2 bernuansa memprotes — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "beanstanden"
      },
      {
        "symbol": "kulant",
        "reading": "/kuˈlant/",
        "meaning": "Fleksibel & mengutamakan pelanggan",
        "mnemonic": "Kata Sifat level B2 bernuansa layanan ramah — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "kulant"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-004",
      "title": "Membedakan Proses Kerja & Status Selesai",
      "formula": "Proses (Vorgang): werden + Partizip II | Keadaan Hasil (Zustand): sein + Partizip II",
      "formulaReading": "Die Tür wird geöffnet (sedang dibuka) • Die Tür ist geöffnet (dalam keadaan terbuka)",
      "explanation": "Membedakan kalimat pasif yang menekankan proses berlangsungnya tindakan vs. hasil akhir yang sudah tercipta.",
      "examples": [
        {
          "jp": "Das Büro wird um acht Uhr geöffnet, und ab neun Uhr ist alles vorbereitet.",
          "reading": "/das byˈʁoː vɪʁt ʊm axt uːɐ̯ ɡəˈœfnət/",
          "id": "Kantor dibuka pukul delapan, dan mulai pukul sembilan semuanya sudah siap."
        },
        {
          "jp": "Der Fehler ist bereits behoben.",
          "reading": "/deːɐ̯ ˈfeːlɐ ɪst bəˈʁaɪ̯ts bəˈhoːbn̩/",
          "id": "Kesalahan tersebut sudah teratasi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Gebäude ist letztes Jahr von einem Architekten gebaut.'; bentuk baku Jerman adalah 'Das Gebäude wurde letztes Jahr von einem Architekten gebaut.' — Adanya waktu lampau spesifik dan pelaku ('von einem Architekten') menekankan proses → wajib 'wurde gebaut'."
  },
  "de-b2-u5-kosakata": {
    "headline": "Evaluasi Kinerja, Mentoring & Apresiasi",
    "subtitle": "Kuasai kosakata penting seputar sesi evaluasi tahunan karyawan, peran pimpinan tim, pemberian umpan balik, apresiasi, dan keterbukaan terhadap kritik.",
    "items": [
      {
        "symbol": "die Führungskraft",
        "reading": "/diː ˈfyːʁʊŋskʁaft/",
        "meaning": "Pimpinan / manajer tim",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Führungskraft"
      },
      {
        "symbol": "das Mitarbeitergespräch",
        "reading": "/das ˈmɪtʔaʁbaɪ̯tɐɡəˌʃpʁɛːç/",
        "meaning": "Sesi evaluasi kinerja karyawan",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "das Mitarbeitergespräch"
      },
      {
        "symbol": "die Rückmeldung",
        "reading": "/diː ˈʁʏkmɛldʊŋ/",
        "meaning": "Umpan balik",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Rückmeldung"
      },
      {
        "symbol": "die Anerkennung",
        "reading": "/diː ˈanʔɛɐ̯kɛnʊŋ/",
        "meaning": "Apresiasi / pengakuan kinerja",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Anerkennung"
      },
      {
        "symbol": "die Kritikfähigkeit",
        "reading": "/diː kʁiˈtiːkfɛːɪçkaɪ̯t/",
        "meaning": "Keterbukaan menerima kritik",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Kritikfähigkeit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-005",
      "title": "Memvariasikan Makna Pasif Secara Elegan",
      "formula": "kann gemacht werden ↔ lässt sich machen ↔ ist machbar ↔ ist zu machen",
      "formulaReading": "Das Problem lässt sich schnell lösen (/lɛst zɪç ʃnɛl ˈløːzn̩/)",
      "explanation": "Mengungkapkan makna pasif dan kemungkinan secara elegan tanpa mengulang 'werden' terus-menerus.",
      "examples": [
        {
          "jp": "Diese komplexe Frage lässt sich nicht einfach beantworten.",
          "reading": "/ˈdiːzə kɔmˈplɛksə ˈfʁaːɡə lɛst zɪç nɪçt ˈaɪ̯nfax bəˈantvɔʁtn̩/",
          "id": "Pertanyaan kompleks ini tidak dapat dijawab dengan mudah."
        },
        {
          "jp": "Alle Sicherheitsregeln sind strikt einzuhalten.",
          "reading": "/ˈalə ˈzɪçɐhaɪ̯tsˌʁeːɡl̩n zɪnt ʃtʁɪkt ˈaɪ̯ntsuˌhaltn̩/",
          "id": "Semua aturan keselamatan wajib dipatuhi secara ketat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Problem lässt man leicht lösen.'; bentuk baku Jerman adalah 'Das Problem lässt sich leicht lösen.' — Konstruksi alternatif pasif memakai kata kerja refleksif 'sich lassen' + subjek benda ('Das Problem lässt sich...')."
  },
  "de-b2-u5-tata-bahasa": {
    "headline": "Variasikan Makna Pasif Secara Elegan",
    "subtitle": "Pelajari cara mengganti bentuk pasif standar memakai 'sich lassen', 'sein + zu + Infinitiv', serta akhiran '-bar' dan '-lich' agar kalimatmu terasa alami dan elegan.",
    "items": [
      {
        "symbol": "lässt sich lösen",
        "reading": "/lɛst zɪç ˈløːzn̩/",
        "meaning": "dapat diselesaikan (= kann gelöst werden)",
        "mnemonic": "'sich lassen + Infinitiv' adalah cara elegan untuk menyatakan sesuatu bisa dilakukan tanpa mengulang verba modal 'können'.",
        "speakText": "Dieser Konflikt lässt sich im offenen Gespräch gut lösen.",
        "speakMode": "example"
      },
      {
        "symbol": "sind zu beachten",
        "reading": "/zɪnt tsuː bəˈʔaxtn̩/",
        "meaning": "harus/perlu diperhatikan (= müssen beachtet werden)",
        "mnemonic": "Pola 'sein + zu + Infinitiv' ('ist/sind zu + Infinitiv') bermakna keharusan ('müssen/sollen') atau kemungkinan ('können').",
        "speakText": "Die neuen Qualitätsstandards sind im Team genau zu beachten.",
        "speakMode": "example"
      },
      {
        "symbol": "gut messbar",
        "reading": "/ɡuːt ˈmɛsbaːɐ̯/",
        "meaning": "dapat diukur dengan baik (= kann gemessen werden)",
        "mnemonic": "Akhiran '-bar' pada akar kata kerja ('messen' → 'messbar') membentuk kata sifat bermakna 'dapat di-...'.",
        "speakText": "Der Fortschritt des Projekts ist jetzt klar messbar.",
        "speakMode": "example"
      },
      {
        "symbol": "leicht verständlich",
        "reading": "/laɪ̯çt fɛɐ̯ˈʃtɛntlɪç/",
        "meaning": "mudah dipahami (= kann leicht verstanden werden)",
        "mnemonic": "Akhiran '-lich' pada kata sifat tertentu ('verständlich', 'erklärlich') juga menggantikan makna pasif 'dapat dipahami'.",
        "speakText": "Sein Feedback im Mitarbeitergespräch war konstruktiv und leicht verständlich.",
        "speakMode": "example"
      },
      {
        "symbol": "schnell realisierbar",
        "reading": "/ʃnɛl ʁealiˈziːɐ̯baːɐ̯/",
        "meaning": "dapat segera direalisasikan (= kann realisiert werden)",
        "mnemonic": "Gabungan kata kerja '-ieren' + akhiran '-bar' ('realisierbar', 'umsetzbar') sangat sering muncul dalam presentasi strategi B2.",
        "speakText": "Der Vorschlag ist mit dem aktuellen Budget schnell realisierbar.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-005",
      "title": "Memvariasikan Makna Pasif Secara Elegan",
      "formula": "kann gemacht werden ↔ lässt sich machen ↔ ist machbar ↔ ist zu machen",
      "formulaReading": "Das Problem lässt sich schnell lösen (/lɛst zɪç ʃnɛl ˈløːzn̩/)",
      "explanation": "Mengungkapkan makna pasif dan kemungkinan secara elegan tanpa mengulang 'werden' terus-menerus.",
      "examples": [
        {
          "jp": "Diese komplexe Frage lässt sich nicht einfach beantworten.",
          "reading": "/ˈdiːzə kɔmˈplɛksə ˈfʁaːɡə lɛst zɪç nɪçt ˈaɪ̯nfax bəˈantvɔʁtn̩/",
          "id": "Pertanyaan kompleks ini tidak dapat dijawab dengan mudah."
        },
        {
          "jp": "Alle Sicherheitsregeln sind strikt einzuhalten.",
          "reading": "/ˈalə ˈzɪçɐhaɪ̯tsˌʁeːɡl̩n zɪnt ʃtʁɪkt ˈaɪ̯ntsuˌhaltn̩/",
          "id": "Semua aturan keselamatan wajib dipatuhi secara ketat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Problem lässt man leicht lösen.'; bentuk baku Jerman adalah 'Das Problem lässt sich leicht lösen.' — Konstruksi alternatif pasif memakai kata kerja refleksif 'sich lassen' + subjek benda ('Das Problem lässt sich...')."
  },
  "de-b2-u5-diskusi-goethe": {
    "headline": "Beri Masukan Konstruktif & Bina Tim",
    "subtitle": "Siapkan kosakata kunci untuk membahas pendelegasian tugas, pembinaan tim, serta penyampaian evaluasi yang konstruktif, transparan, dan mandiri.",
    "items": [
      {
        "symbol": "delegieren",
        "reading": "/deleˈɡiːʁən/",
        "meaning": "Mendelegasikan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level B2 bernuansa melimpahkan tugas — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "delegieren"
      },
      {
        "symbol": "fördern",
        "reading": "/ˈfœʁdɐn/",
        "meaning": "Mendorong perkembangan / membina",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Kata Kerja level B2 bernuansa mengembangkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "fördern"
      },
      {
        "symbol": "konstruktiv",
        "reading": "/kɔnstʁʊkˈtiːf/",
        "meaning": "Konstruktif / membangun",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "konstruktiv"
      },
      {
        "symbol": "transparent",
        "reading": "/tʁanspaˈʁɛnt/",
        "meaning": "Transparan",
        "mnemonic": "Kata Sifat level B2 bernuansa terbuka — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "transparent"
      },
      {
        "symbol": "eigenständig",
        "reading": "/ˈaɪ̯ɡn̩ʃtɛndɪç/",
        "meaning": "Mandiri tanpa perlu diawasi terus",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "eigenständig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-005",
      "title": "Memvariasikan Makna Pasif Secara Elegan",
      "formula": "kann gemacht werden ↔ lässt sich machen ↔ ist machbar ↔ ist zu machen",
      "formulaReading": "Das Problem lässt sich schnell lösen (/lɛst zɪç ʃnɛl ˈløːzn̩/)",
      "explanation": "Mengungkapkan makna pasif dan kemungkinan secara elegan tanpa mengulang 'werden' terus-menerus.",
      "examples": [
        {
          "jp": "Diese komplexe Frage lässt sich nicht einfach beantworten.",
          "reading": "/ˈdiːzə kɔmˈplɛksə ˈfʁaːɡə lɛst zɪç nɪçt ˈaɪ̯nfax bəˈantvɔʁtn̩/",
          "id": "Pertanyaan kompleks ini tidak dapat dijawab dengan mudah."
        },
        {
          "jp": "Alle Sicherheitsregeln sind strikt einzuhalten.",
          "reading": "/ˈalə ˈzɪçɐhaɪ̯tsˌʁeːɡl̩n zɪnt ʃtʁɪkt ˈaɪ̯ntsuˌhaltn̩/",
          "id": "Semua aturan keselamatan wajib dipatuhi secara ketat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das Problem lässt man leicht lösen.'; bentuk baku Jerman adalah 'Das Problem lässt sich leicht lösen.' — Konstruksi alternatif pasif memakai kata kerja refleksif 'sich lassen' + subjek benda ('Das Problem lässt sich...')."
  },
  "de-b2-u6-kosakata": {
    "headline": "Kolokasi Resmi Dunia Kerja & Kebijakan",
    "subtitle": "Kuasai kolokasi kata kerja dan nomina resmi Jerman untuk mempertimbangkan opsi, memberlakukan aturan, mengangkat topik rapat, dan memberi tanggapan.",
    "items": [
      {
        "symbol": "in Betracht ziehen",
        "reading": "/ɪn bəˈtʁaxt ˈtsiːən/",
        "meaning": "Mempertimbangkan dengan serius",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "in Betracht ziehen"
      },
      {
        "symbol": "in Kraft treten",
        "reading": "/ɪn kʁaft ˈtʁeːtn̩/",
        "meaning": "Mulai berlaku (hukum/aturan)",
        "mnemonic": "Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "in Kraft treten"
      },
      {
        "symbol": "zur Sprache bringen",
        "reading": "/tsuːɐ̯ ˈʃpʁaːxə ˈbʁɪŋən/",
        "meaning": "Mengangkat ke pembahasan",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Ungkapan level B2 bernuansa mengangkat topik — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "zur Sprache bringen"
      },
      {
        "symbol": "Kritik üben an",
        "reading": "/kʁiˈtiːk ˈyːbn̩ an/",
        "meaning": "Mengkritik secara resmi",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Ungkapan level B2 bernuansa + Dat — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "Kritik üben an"
      },
      {
        "symbol": "Stellung nehmen zu",
        "reading": "/ˈʃtɛlʊŋ ˈneːmən tsu/",
        "meaning": "Memberikan tanggapan resmi atas",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Ungkapan level B2 bernuansa + Dat — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "Stellung nehmen zu"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-006",
      "title": "Membedakan Dugaan Pasti, Rumor & Klaim",
      "formula": "muss (95% pasti) • dürfte (75% kemungkinan) • könnte (50%) • soll (katanya) • will (mengaku)",
      "formulaReading": "Er dürfte bereits im Büro sein (/ˈdʏʁftə ... zaɪ̯n/) • Sie soll sehr kompetent sein.",
      "explanation": "Menyatakan tingkat keyakinan pembicara, dugaan logis, atau klaim pihak lain dengan presisi tinggi.",
      "examples": [
        {
          "jp": "Die neuen Maßnahmen dürften die Kosten deutlich senken.",
          "reading": "/diː ˈnɔɪ̯ən ˈmaːsnaːmən ˈdʏʁftn̩ diː ˈkɔstn̩ ˈdɔɪ̯tlɪç ˈzɛŋkn̩/",
          "id": "Langkah-langkah baru itu kemungkinan besar akan menurunkan biaya secara signifikan."
        },
        {
          "jp": "Der Zeuge will den Vorfall genau beobachtet haben.",
          "reading": "/deːɐ̯ ˈtsɔɪ̯ɡə vɪl deːn ˈfoːɐ̯fal ɡəˈnaʊ̯ bəˈʔoːbaxtət ˈhaːbn̩/",
          "id": "Saksi tersebut mengaku telah mengamati insiden itu dengan saksama."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er soll das Projekt allein geleitet haben (berarti: dia wajib memimpin).'; bentuk baku Jerman adalah 'Er soll das Projekt allein geleitet haben (berarti: kabarnya dia memimpin proyek itu sendiri).' — 'sollen + Infinitiv Perfekt' menyatakan informasi dari pihak lain (hearsay), bukan kewajiban."
  },
  "de-b2-u6-tata-bahasa": {
    "headline": "Bedakan Dugaan Pasti, Rumor & Klaim",
    "subtitle": "Pahami perbedaan nuansa keyakinan memakai modal kerja subjektif ('muss', 'dürfte', 'könnte', 'soll', 'will') untuk masa kini maupun lampau.",
    "items": [
      {
        "symbol": "muss ... da sein",
        "reading": "/mʊs daː zaɪ̯n/",
        "meaning": "pasti masih ada di sana (dugaan ~95%)",
        "mnemonic": "'muss + Infinitiv' menyatakan kesimpulan logis yang hampir pasti benar berdasarkan bukti nyata saat ini.",
        "speakText": "Das Licht brennt noch — die Chefin muss noch da sein.",
        "speakMode": "example"
      },
      {
        "symbol": "dürfte ... fertig sein",
        "reading": "/ˈdʏʁftə ˈfɛʁtɪç zaɪ̯n/",
        "meaning": "kemungkinan besar sudah selesai (~75%)",
        "mnemonic": "Bentuk Konjunktiv II 'dürfte' dipakai untuk perkiraan yang sangat masuk akal atau optimistis yang beralasan.",
        "speakText": "Der neue Vertrag dürfte bis morgen fertig sein.",
        "speakMode": "example"
      },
      {
        "symbol": "könnte entstanden sein",
        "reading": "/ˈkœntə ɛntˈʃtandn̩ zaɪ̯n/",
        "meaning": "mungkin saja terjadi di masa lalu (~50%)",
        "mnemonic": "'könnte + Partizip II + haben/sein' mengungkapkan hipotesis terbuka mengenai sebab kejadian di masa lampau.",
        "speakText": "Der Fehler könnte bei der Datenübertragung entstanden sein.",
        "speakMode": "example"
      },
      {
        "symbol": "soll eröffnen",
        "reading": "/zɔl ɛɐ̯ˈʔœfnən/",
        "meaning": "kabarnya akan membuka (laporan pihak lain)",
        "mnemonic": "'soll + Infinitiv' menyampaikan kabar atau berita dari pihak ketiga tanpa pembicara menjamin kebenarannya.",
        "speakText": "Das Unternehmen soll demnächst einen neuen Standort eröffnen.",
        "speakMode": "example"
      },
      {
        "symbol": "will gearbeitet haben",
        "reading": "/vɪl ɡəˈʔaʁbaɪ̯tət ˈhaːbn̩/",
        "meaning": "mengklaim dirinya telah bekerja (skeptis)",
        "mnemonic": "'will + Infinitiv Perfekt' menandakan subjek sendiri yang mengklaim sesuatu, namun pembicara merasa ragu.",
        "speakText": "Der Bewerber will fünf Jahre in der Schweiz gearbeitet haben.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-006",
      "title": "Membedakan Dugaan Pasti, Rumor & Klaim",
      "formula": "muss (95% pasti) • dürfte (75% kemungkinan) • könnte (50%) • soll (katanya) • will (mengaku)",
      "formulaReading": "Er dürfte bereits im Büro sein (/ˈdʏʁftə ... zaɪ̯n/) • Sie soll sehr kompetent sein.",
      "explanation": "Menyatakan tingkat keyakinan pembicara, dugaan logis, atau klaim pihak lain dengan presisi tinggi.",
      "examples": [
        {
          "jp": "Die neuen Maßnahmen dürften die Kosten deutlich senken.",
          "reading": "/diː ˈnɔɪ̯ən ˈmaːsnaːmən ˈdʏʁftn̩ diː ˈkɔstn̩ ˈdɔɪ̯tlɪç ˈzɛŋkn̩/",
          "id": "Langkah-langkah baru itu kemungkinan besar akan menurunkan biaya secara signifikan."
        },
        {
          "jp": "Der Zeuge will den Vorfall genau beobachtet haben.",
          "reading": "/deːɐ̯ ˈtsɔɪ̯ɡə vɪl deːn ˈfoːɐ̯fal ɡəˈnaʊ̯ bəˈʔoːbaxtət ˈhaːbn̩/",
          "id": "Saksi tersebut mengaku telah mengamati insiden itu dengan saksama."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er soll das Projekt allein geleitet haben (berarti: dia wajib memimpin).'; bentuk baku Jerman adalah 'Er soll das Projekt allein geleitet haben (berarti: kabarnya dia memimpin proyek itu sendiri).' — 'sollen + Infinitiv Perfekt' menyatakan informasi dari pihak lain (hearsay), bukan kewajiban."
  },
  "de-b2-u6-diskusi-goethe": {
    "headline": "Debat Kebijakan dengan Kalimat Resmi",
    "subtitle": "Siapkan ungkapan resmi kunci untuk menyimak siaran berita dan menanggapi usulan kebijakan secara diplomatis dalam diskusi Goethe B2.",
    "items": [
      {
        "symbol": "in Frage stellen",
        "reading": "/ɪn ˈfʁaːɡə ˈʃtɛlən/",
        "meaning": "Mempertanyakan kebenarannya",
        "mnemonic": "Ungkapan level B2 bernuansa meragukan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "in Frage stellen"
      },
      {
        "symbol": "Maßnahmen ergreifen",
        "reading": "/ˈmaːsnaːmən ɛɐ̯ˈɡʁaɪ̯fn̩/",
        "meaning": "Mengambil langkah tindakan",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Ungkapan level B2 bernuansa bertindak — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "Maßnahmen ergreifen"
      },
      {
        "symbol": "Bezug nehmen auf",
        "reading": "/bəˈtsuːk ˈneːmən aʊ̯f/",
        "meaning": "Merujuk pada (surat/diskusi)",
        "mnemonic": "Ungkapan level B2 bernuansa + Akk — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "Bezug nehmen auf"
      },
      {
        "symbol": "im Vordergrund stehen",
        "reading": "/ɪm ˈfɔʁdɐɡʁʊnt ˈʃteːən/",
        "meaning": "Menjadi fokus utama",
        "mnemonic": "Ungkapan level B2 bernuansa prioritas — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "im Vordergrund stehen"
      },
      {
        "symbol": "außer Acht lassen",
        "reading": "/ˈaʊ̯sɐ axt ˈlasn̩/",
        "meaning": "Mengabaikan / tidak memperhitungkan",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "außer Acht lassen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-006",
      "title": "Membedakan Dugaan Pasti, Rumor & Klaim",
      "formula": "muss (95% pasti) • dürfte (75% kemungkinan) • könnte (50%) • soll (katanya) • will (mengaku)",
      "formulaReading": "Er dürfte bereits im Büro sein (/ˈdʏʁftə ... zaɪ̯n/) • Sie soll sehr kompetent sein.",
      "explanation": "Menyatakan tingkat keyakinan pembicara, dugaan logis, atau klaim pihak lain dengan presisi tinggi.",
      "examples": [
        {
          "jp": "Die neuen Maßnahmen dürften die Kosten deutlich senken.",
          "reading": "/diː ˈnɔɪ̯ən ˈmaːsnaːmən ˈdʏʁftn̩ diː ˈkɔstn̩ ˈdɔɪ̯tlɪç ˈzɛŋkn̩/",
          "id": "Langkah-langkah baru itu kemungkinan besar akan menurunkan biaya secara signifikan."
        },
        {
          "jp": "Der Zeuge will den Vorfall genau beobachtet haben.",
          "reading": "/deːɐ̯ ˈtsɔɪ̯ɡə vɪl deːn ˈfoːɐ̯fal ɡəˈnaʊ̯ bəˈʔoːbaxtət ˈhaːbn̩/",
          "id": "Saksi tersebut mengaku telah mengamati insiden itu dengan saksama."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er soll das Projekt allein geleitet haben (berarti: dia wajib memimpin).'; bentuk baku Jerman adalah 'Er soll das Projekt allein geleitet haben (berarti: kabarnya dia memimpin proyek itu sendiri).' — 'sollen + Infinitiv Perfekt' menyatakan informasi dari pihak lain (hearsay), bukan kewajiban."
  },
  "de-b2-u7-kosakata": {
    "headline": "Idiom Populer Rapat & Bisnis Jerman",
    "subtitle": "Pelajari idiom kerja Jerman paling sering dipakai untuk menjaga alur diskusi, menegur asumsi keliru, bertindak tuntas, dan berani memulai tugas baru.",
    "items": [
      {
        "symbol": "den roten Faden verlieren",
        "reading": "/deːn ˈʁoːtn̩ ˈfaːdn̩ fɛɐ̯ˈliːʁən/",
        "meaning": "Kehilangan benang merah pembicaraan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Ungkapan level B2 bernuansa hilang alur — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "den roten Faden verlieren"
      },
      {
        "symbol": "auf dem Holzweg sein",
        "reading": "/aʊ̯f deːm ˈhɔltsveːk zaɪ̯n/",
        "meaning": "Berada di jalur/asumsi yang keliru",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan level B2 bernuansa salah arah — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "auf dem Holzweg sein"
      },
      {
        "symbol": "ins kalte Wasser springen",
        "reading": "/ɪns ˈkaltə ˈvasɐ ˈʃpʁɪŋən/",
        "meaning": "Langsung terjun menghadapi tantangan baru",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Ungkapan level B2 bernuansa terjun langsung — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "ins kalte Wasser springen"
      },
      {
        "symbol": "Nägel mit Köpfen machen",
        "reading": "/ˈnɛːɡl̩ mɪt ˈkœpfn̩ ˈmaxn̩/",
        "meaning": "Mengerjakan sesuatu secara serius & tuntas",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "Nägel mit Köpfen machen"
      },
      {
        "symbol": "über den Tellerrand schauen",
        "reading": "/ˈyːbɐ deːn ˈtɛlɐʁant ˈʃaʊ̯ən/",
        "meaning": "Berpikir melampaui batas kebiasaan sendiri",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Ungkapan level B2 bernuansa wawasan luas — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "über den Tellerrand schauen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-007",
      "title": "Menghubungkan Alasan, Akibat & Tujuan",
      "formula": "Hauptsatz: deshalb / daher / infolgedessen | Nebensatz: sodass / damit / zumal",
      "formulaReading": "Die Nachfrage steigt, sodass wir die Kapazität erweitern müssen.",
      "explanation": "Membangun alur sebab-akibat dan tujuan antarkalimat secara kohesif dalam esai dan presentasi.",
      "examples": [
        {
          "jp": "Die Daten wurden präzise ausgewertet, sodass wir fundierte Entscheidungen treffen können.",
          "reading": "/zoˈdas viːɐ̯ fʊnˈdiːɐ̯tə ɛntˈʃaɪ̯dʊŋən ˈtʁɛfn̩ ˈkœnən/",
          "id": "Data telah dievaluasi secara presisi sehingga kami dapat mengambil keputusan yang terukur."
        },
        {
          "jp": "Ich erkläre den Ablauf Schritt für Schritt, damit keine Missverständnisse entstehen.",
          "reading": "/daˈmɪt ˈkaɪ̯nə ˈmɪsfɛɐ̯ʃtɛntnɪsə ɛntˈʃteːən/",
          "id": "Saya menjelaskan alurnya langkah demi langkah agar tidak timbul kesalahpahaman."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich schicke dir die Folien, um du sie lesen kannst.'; bentuk baku Jerman adalah 'Ich schicke dir die Folien, damit du sie lesen kannst.' — Karena subjek berubah dari 'ich' menjadi 'du', tidak boleh memakai 'um...zu'; wajib memakai 'damit'."
  },
  "de-b2-u7-tata-bahasa": {
    "headline": "Hubungkan Alasan, Akibat & Tujuan",
    "subtitle": "Kuasai perbedaan posisi kata kerja antara kata sambung anak kalimat ('sodass', 'damit') dengan penghubung posisi pertama ('deshalb', 'daher', 'infolgedessen').",
    "items": [
      {
        "symbol": "so ..., dass ...",
        "reading": "/zoː das/",
        "meaning": "begitu ..., sehingga ... (verba di akhir)",
        "mnemonic": "Sesudah pola 'so + kata sifat' di klausa utama, gunakan 'dass' untuk memperkenalkan akibat yang langsung terjadi.",
        "speakText": "Der Vortrag war so gut strukturiert, dass niemand den roten Faden verlor.",
        "speakMode": "example"
      },
      {
        "symbol": "..., sodass ...",
        "reading": "/zoˈdas/",
        "meaning": "sehingga (akibat langsung, verba di akhir)",
        "mnemonic": "Menghubungkan klausa penyebab dan akibat secara langsung tanpa 'so' di depan; kata kerja anak kalimat tetap berada di posisi terakhir.",
        "speakText": "Die Bahn hatte eine Stunde Verspätung, sodass wir den Beginn verpassten.",
        "speakMode": "example"
      },
      {
        "symbol": "; infolgedessen ...",
        "reading": "/ɪnˈfɔlɡəˌdɛsn̩/",
        "meaning": "akibatnya (penghubung formal, verba V2)",
        "mnemonic": "'infolgedessen' berdiri di posisi pertama sesudah titik atau titik koma dan langsung menarik kata kerja di posisi kedua.",
        "speakText": "Die Nachfrage brach ein; infolgedessen musste das Werk sparen.",
        "speakMode": "example"
      },
      {
        "symbol": ", damit ...",
        "reading": "/daˈmɪt/",
        "meaning": "agar (tujuan dengan dua subjek berbeda)",
        "mnemonic": "Gunakan 'damit' (verba di akhir) ketika pelaku di klausa utama berbeda dengan pelaku di klausa tujuan ('ich' vs. 'Sie').",
        "speakText": "Ich schicke Ihnen die Folien vorab, damit Sie sich gut vorbereiten können.",
        "speakMode": "example"
      },
      {
        "symbol": "; deshalb / daher ...",
        "reading": "/ˈdɛshalp ˈdaːheːɐ̯/",
        "meaning": "oleh karena itu (alasan formal, verba V2)",
        "mnemonic": "Setelah titik koma atau titik, 'deshalb' dan 'daher' menempati posisi pertama, diikuti langsung oleh kata kerja sebelum subjek.",
        "speakText": "Das Team hat das Budget überzogen; deshalb müssen wir einige Ausgaben streichen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-007",
      "title": "Menghubungkan Alasan, Akibat & Tujuan",
      "formula": "Hauptsatz: deshalb / daher / infolgedessen | Nebensatz: sodass / damit / zumal",
      "formulaReading": "Die Nachfrage steigt, sodass wir die Kapazität erweitern müssen.",
      "explanation": "Membangun alur sebab-akibat dan tujuan antarkalimat secara kohesif dalam esai dan presentasi.",
      "examples": [
        {
          "jp": "Die Daten wurden präzise ausgewertet, sodass wir fundierte Entscheidungen treffen können.",
          "reading": "/zoˈdas viːɐ̯ fʊnˈdiːɐ̯tə ɛntˈʃaɪ̯dʊŋən ˈtʁɛfn̩ ˈkœnən/",
          "id": "Data telah dievaluasi secara presisi sehingga kami dapat mengambil keputusan yang terukur."
        },
        {
          "jp": "Ich erkläre den Ablauf Schritt für Schritt, damit keine Missverständnisse entstehen.",
          "reading": "/daˈmɪt ˈkaɪ̯nə ˈmɪsfɛɐ̯ʃtɛntnɪsə ɛntˈʃteːən/",
          "id": "Saya menjelaskan alurnya langkah demi langkah agar tidak timbul kesalahpahaman."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich schicke dir die Folien, um du sie lesen kannst.'; bentuk baku Jerman adalah 'Ich schicke dir die Folien, damit du sie lesen kannst.' — Karena subjek berubah dari 'ich' menjadi 'du', tidak boleh memakai 'um...zu'; wajib memakai 'damit'."
  },
  "de-b2-u7-diskusi-goethe": {
    "headline": "Diskusi Solusi dengan Idiom & Alasan",
    "subtitle": "Latih idiom kolaborasi tim serta penghubung sebab-akibat bertingkat untuk memoderasi rapat dan meyakinkan lawan bicara.",
    "items": [
      {
        "symbol": "etwas auf Eis legen",
        "reading": "/aʊ̯f aɪ̯s ˈleːɡn̩/",
        "meaning": "Menangguhkan proyek sementara",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan level B2 bernuansa ditangguhkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "etwas auf Eis legen"
      },
      {
        "symbol": "den Rahmen sprengen",
        "reading": "/deːn ˈʁaːmən ˈʃpʁɛŋən/",
        "meaning": "Melampaui batas waktu/anggaran",
        "mnemonic": "Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "den Rahmen sprengen"
      },
      {
        "symbol": "auf eigene Faust",
        "reading": "/aʊ̯f ˈaɪ̯ɡənə faʊ̯st/",
        "meaning": "Atas inisiatif sendiri tanpa bantuan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "auf eigene Faust"
      },
      {
        "symbol": "im Einklang stehen mit",
        "reading": "/ɪm ˈaɪ̯nklaŋ ˈʃteːən/",
        "meaning": "Selaras / sejalan dengan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan/kolokasi autentik level B2 untuk memperkaya argumen tulisan maupun presentasi Goethe B2.",
        "speakText": "im Einklang stehen mit"
      },
      {
        "symbol": "Hand in Hand arbeiten",
        "reading": "/hant ɪn hant ˈaʁbaɪ̯tn̩/",
        "meaning": "Bekerja sama erat saling melengkapi",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan level B2 bernuansa bersinergi — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "Hand in Hand arbeiten"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-007",
      "title": "Menghubungkan Alasan, Akibat & Tujuan",
      "formula": "Hauptsatz: deshalb / daher / infolgedessen | Nebensatz: sodass / damit / zumal",
      "formulaReading": "Die Nachfrage steigt, sodass wir die Kapazität erweitern müssen.",
      "explanation": "Membangun alur sebab-akibat dan tujuan antarkalimat secara kohesif dalam esai dan presentasi.",
      "examples": [
        {
          "jp": "Die Daten wurden präzise ausgewertet, sodass wir fundierte Entscheidungen treffen können.",
          "reading": "/zoˈdas viːɐ̯ fʊnˈdiːɐ̯tə ɛntˈʃaɪ̯dʊŋən ˈtʁɛfn̩ ˈkœnən/",
          "id": "Data telah dievaluasi secara presisi sehingga kami dapat mengambil keputusan yang terukur."
        },
        {
          "jp": "Ich erkläre den Ablauf Schritt für Schritt, damit keine Missverständnisse entstehen.",
          "reading": "/daˈmɪt ˈkaɪ̯nə ˈmɪsfɛɐ̯ʃtɛntnɪsə ɛntˈʃteːən/",
          "id": "Saya menjelaskan alurnya langkah demi langkah agar tidak timbul kesalahpahaman."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich schicke dir die Folien, um du sie lesen kannst.'; bentuk baku Jerman adalah 'Ich schicke dir die Folien, damit du sie lesen kannst.' — Karena subjek berubah dari 'ich' menjadi 'du', tidak boleh memakai 'um...zu'; wajib memakai 'damit'."
  },
  "de-b2-u8-kosakata": {
    "headline": "Istilah Transisi Energi, Iklim & Riset",
    "subtitle": "Kenali kosakata bacaan ilmiah Goethe B2 seputar Energiewende, emisi gas rumah kaca, perubahan iklim, energi terbarukan, dan riset teknologi bersih.",
    "items": [
      {
        "symbol": "die Energiewende",
        "reading": "/diː enɛʁˈɡiːvɛndə/",
        "meaning": "Transisi menuju energi terbarukan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Energiewende"
      },
      {
        "symbol": "erneuerbare Energien",
        "reading": "/ɛɐ̯ˈnɔɪ̯ɐbaːʁə enɛʁˈɡiːən/",
        "meaning": "Energi terbarukan",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Kata Benda level B2 bernuansa Pl. — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "erneuerbare Energien"
      },
      {
        "symbol": "der Klimawandel",
        "reading": "/deːɐ̯ ˈkliːmavandl̩/",
        "meaning": "Perubahan iklim",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "der Klimawandel"
      },
      {
        "symbol": "der Ausstoß",
        "reading": "/deːɐ̯ ˈaʊ̯sʃtoːs/",
        "meaning": "Emisi / pembuangan gas",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Huruf 'ß' selalu dibaca 's' tajam (bukan 'b').",
        "speakText": "der Ausstoß"
      },
      {
        "symbol": "die Forschung",
        "reading": "/diː ˈfɔʁʃʊŋ/",
        "meaning": "Penelitian / riset",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Forschung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-008",
      "title": "Merangkai Kolokasi Baku Laporan Resmi",
      "formula": "[Nomina Aksi] + [Verba Fungsional Tetap: treffen, stellen, nehmen, bringen, stehen]",
      "formulaReading": "eine Entscheidung treffen • zur Verfügung stehen • in Betracht ziehen",
      "explanation": "Menggunakan frasa verba-nomina baku yang menjadi standar bahasa administrasi, bisnis, dan jurnalistik Jerman.",
      "examples": [
        {
          "jp": "Die Hochschule stellt allen Studierenden kostenlose Software zur Verfügung.",
          "reading": "/ʃtɛlt ... tsuːɐ̯ fɛɐ̯ˈfyːɡʊŋ/",
          "id": "Perguruan tinggi menyediakan perangkat lunak gratis bagi seluruh mahasiswa."
        },
        {
          "jp": "Wir sollten diese Option ernsthaft in Betracht ziehen.",
          "reading": "/ɪn bəˈtʁaxt ˈtsiːən/",
          "id": "Kita sebaiknya mempertimbangkan opsi ini secara serius."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich muss heute einen Antrag machen.'; bentuk baku Jerman adalah 'Ich muss heute einen Antrag stellen.' — Kolokasi baku untuk mengajukan permohonan resmi adalah 'einen Antrag stellen'."
  },
  "de-b2-u8-tata-bahasa": {
    "headline": "Rangkai Kolokasi Baku Laporan Resmi",
    "subtitle": "Kuasai pasangan kata kerja dan nomina resmi Jerman ('zur Verfügung stellen', 'in Frage stellen', 'in Kauf nehmen', 'eine Entscheidung treffen') agar tulisanmu berstandar B2.",
    "items": [
      {
        "symbol": "zur Verfügung stellen",
        "reading": "/tsuːɐ̯ fɛɐ̯ˈfyːɡʊŋ ˈʃtɛlən/",
        "meaning": "menyediakan (dana / data / fasilitas)",
        "mnemonic": "Bentuk aktifnya memakai 'stellen' ('etwas zur Verfügung stellen'), sedangkan kondisi 'tersedia' memakai 'stehen'.",
        "speakText": "Die Stadt stellt Fördermittel für Solaranlagen zur Verfügung.",
        "speakMode": "example"
      },
      {
        "symbol": "in Frage stellen",
        "reading": "/ɪn ˈfʁaːɡə ˈʃtɛlən/",
        "meaning": "mempertanyakan atau meragukan",
        "mnemonic": "Sering muncul dalam debat kebijakan dan bacaan ilmiah untuk menguji atau meragukan urgensi maupun kesahihan suatu klaim.",
        "speakText": "Niemand stellt die Dringlichkeit des Klimaschutzes ernsthaft in Frage.",
        "speakMode": "example"
      },
      {
        "symbol": "in Betrieb nehmen",
        "reading": "/ɪn bəˈtʁiːp ˈneːmən/",
        "meaning": "mulai mengoperasikan mesin atau pembangkit",
        "mnemonic": "Untuk bentuk pasif memakai 'wurde in Betrieb genommen'; jika subjek fasilitasnya sendiri yang mulai berjalan, pakai 'in Betrieb gehen'.",
        "speakText": "Der neue Windpark in der Nordsee wurde gestern in Betrieb genommen.",
        "speakMode": "example"
      },
      {
        "symbol": "in Kauf nehmen",
        "reading": "/ɪn kaʊ̯f ˈneːmən/",
        "meaning": "menerima risiko atau konsekuensi",
        "mnemonic": "Banyak dipakai dalam analisis kebijakan ketika pencapaian suatu tujuan menuntut pengorbanan sementara ('Risiken in Kauf nehmen').",
        "speakText": "Für schnellen Profit wurden erhebliche Umweltschäden in Kauf genommen.",
        "speakMode": "example"
      },
      {
        "symbol": "eine Entscheidung treffen",
        "reading": "/ˈaɪ̯nə ɛntˈʃaɪ̯dʊŋ ˈtʁɛfn̩/",
        "meaning": "mengambil keputusan (bukan 'machen')",
        "mnemonic": "Pasangan kata kerja bakunya wajib 'treffen' bersama 'eine Entscheidung', sama halnya 'einen Beitrag leisten' untuk memberi kontribusi.",
        "speakText": "Das Parlament muss bald eine klare Entscheidung über den Kohleausstieg treffen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-008",
      "title": "Merangkai Kolokasi Baku Laporan Resmi",
      "formula": "[Nomina Aksi] + [Verba Fungsional Tetap: treffen, stellen, nehmen, bringen, stehen]",
      "formulaReading": "eine Entscheidung treffen • zur Verfügung stehen • in Betracht ziehen",
      "explanation": "Menggunakan frasa verba-nomina baku yang menjadi standar bahasa administrasi, bisnis, dan jurnalistik Jerman.",
      "examples": [
        {
          "jp": "Die Hochschule stellt allen Studierenden kostenlose Software zur Verfügung.",
          "reading": "/ʃtɛlt ... tsuːɐ̯ fɛɐ̯ˈfyːɡʊŋ/",
          "id": "Perguruan tinggi menyediakan perangkat lunak gratis bagi seluruh mahasiswa."
        },
        {
          "jp": "Wir sollten diese Option ernsthaft in Betracht ziehen.",
          "reading": "/ɪn bəˈtʁaxt ˈtsiːən/",
          "id": "Kita sebaiknya mempertimbangkan opsi ini secara serius."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich muss heute einen Antrag machen.'; bentuk baku Jerman adalah 'Ich muss heute einen Antrag stellen.' — Kolokasi baku untuk mengajukan permohonan resmi adalah 'einen Antrag stellen'."
  },
  "de-b2-u8-diskusi-goethe": {
    "headline": "Bahas Energi Hijau dengan Gaya Resmi",
    "subtitle": "Lengkapi bekal kosakata ekologi dan pendanaan riset untuk menyusun argumen seimbang dalam membaca maupun berbicara tentang iklim dan energi.",
    "items": [
      {
        "symbol": "die Förderung",
        "reading": "/diː ˈfœʁdəʁʊŋ/",
        "meaning": "Pendanaan / dukungan riset",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Förderung"
      },
      {
        "symbol": "erforschen",
        "reading": "/ɛɐ̯ˈfɔʁʃn̩/",
        "meaning": "Meneliti secara mendalam",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "erforschen"
      },
      {
        "symbol": "nachweisen",
        "reading": "/ˈnaːxvaɪ̯zn̩/",
        "meaning": "Membuktikan secara ilmiah",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "nachweisen"
      },
      {
        "symbol": "reduzieren",
        "reading": "/ʁeduˈtsiːʁən/",
        "meaning": "Mengurangi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "reduzieren"
      },
      {
        "symbol": "umweltfreundlich",
        "reading": "/ˈʊmvɛltˌfʁɔɪ̯ntlɪç/",
        "meaning": "Ramah lingkungan",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "umweltfreundlich"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-008",
      "title": "Merangkai Kolokasi Baku Laporan Resmi",
      "formula": "[Nomina Aksi] + [Verba Fungsional Tetap: treffen, stellen, nehmen, bringen, stehen]",
      "formulaReading": "eine Entscheidung treffen • zur Verfügung stehen • in Betracht ziehen",
      "explanation": "Menggunakan frasa verba-nomina baku yang menjadi standar bahasa administrasi, bisnis, dan jurnalistik Jerman.",
      "examples": [
        {
          "jp": "Die Hochschule stellt allen Studierenden kostenlose Software zur Verfügung.",
          "reading": "/ʃtɛlt ... tsuːɐ̯ fɛɐ̯ˈfyːɡʊŋ/",
          "id": "Perguruan tinggi menyediakan perangkat lunak gratis bagi seluruh mahasiswa."
        },
        {
          "jp": "Wir sollten diese Option ernsthaft in Betracht ziehen.",
          "reading": "/ɪn bəˈtʁaxt ˈtsiːən/",
          "id": "Kita sebaiknya mempertimbangkan opsi ini secara serius."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich muss heute einen Antrag machen.'; bentuk baku Jerman adalah 'Ich muss heute einen Antrag stellen.' — Kolokasi baku untuk mengajukan permohonan resmi adalah 'einen Antrag stellen'."
  },
  "de-b2-u9-kosakata": {
    "headline": "Isu Tenaga Kerja, Ekonomi & Pendidikan",
    "subtitle": "Pelajari istilah inti artikel berita Jerman tentang kelangkaan tenaga ahli, perubahan demografi, pasar kerja, dan kesetaraan peluang pendidikan.",
    "items": [
      {
        "symbol": "der Fachkräftemangel",
        "reading": "/deːɐ̯ ˈfaxkʁɛftəˌmaŋl̩/",
        "meaning": "Kelangkaan tenaga kerja terampil",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "der Fachkräftemangel"
      },
      {
        "symbol": "der Arbeitsmarkt",
        "reading": "/deːɐ̯ ˈaʁbaɪ̯tsmaʁkt/",
        "meaning": "Pasar tenaga kerja",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "der Arbeitsmarkt"
      },
      {
        "symbol": "die Wirtschaft",
        "reading": "/diː ˈvɪʁtʃaft/",
        "meaning": "Perekonomian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Wirtschaft"
      },
      {
        "symbol": "die Chancengleichheit",
        "reading": "/diː ˈʃɑ̃ːsn̩ˌɡlaɪ̯çhaɪ̯t/",
        "meaning": "Kesetaraan kesempatan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Chancengleichheit"
      },
      {
        "symbol": "der demografische Wandel",
        "reading": "/demoˈɡʁaːfɪʃə ˈvandl̩/",
        "meaning": "Perubahan demografi",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der demografische Wandel"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-009",
      "title": "Membandingkan Tren: Semakin ..., Semakin ...",
      "formula": "Je + [Komparativ] + ... + [Verb di Akhir], + desto / umso + [Komparativ] + [Verb di Posisi 2] + [Subjekt]",
      "formulaReading": "Je früher wir beginnen, desto besser wird das Ergebnis.",
      "explanation": "Menyatakan hubungan korelasi ('semakin ..., semakin ...') dengan struktur terbalik yang presisi.",
      "examples": [
        {
          "jp": "Je regelmäßiger man übt, desto sicherer spricht man im Alltag.",
          "reading": "/jeː ˈʁeːɡl̩mɛːsɪɡɐ man yːpt ˈdɛsto ˈzɪçəʁɐ ʃpʁɪçt man/",
          "id": "Semakin rutin seseorang berlatih, semakin percaya diri ia berbicara sehari-hari."
        },
        {
          "jp": "Je komplexer das System ist, umso wichtiger wird eine klare Dokumentation.",
          "reading": "/jeː kɔmˈplɛksɐ das zʏsˈteːm ɪst/",
          "id": "Semakin kompleks sistemnya, semakin penting pula dokumentasi yang jelas."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Je mehr ich lerne, desto ich verstehe mehr.'; bentuk baku Jerman adalah 'Je mehr ich lerne, desto mehr verstehe ich.' — Setelah 'desto', bentuk Komparativ ('mehr') harus langsung diikuti kata kerja terkonjugasi ('verstehe ich')."
  },
  "de-b2-u9-tata-bahasa": {
    "headline": "Bandingkan Tren: Semakin ..., Semakin ...",
    "subtitle": "Kuasai struktur korelasi 'je ..., desto / umso ...' beserta aturan urutan kata terbalik, serta pembedaan perbandingan setara ('wie') dan tidak setara ('als').",
    "items": [
      {
        "symbol": "Je früher ..., desto besser",
        "reading": "/jeː ˈfʁyːɐ ˈdɛsto ˈbɛsɐ/",
        "meaning": "Semakin dini ..., semakin baik ...",
        "mnemonic": "Klausa 'je' adalah anak kalimat (verba di akhir), diikuti 'desto' + bentuk perbandingan + kata kerja di klausa utama.",
        "speakText": "Je früher Kinder gefördert werden, desto besser sind ihre Bildungschancen.",
        "speakMode": "example"
      },
      {
        "symbol": "desto stärker ist sie",
        "reading": "/ˈdɛsto ˈʃtɛʁkɐ ɪst ziː/",
        "meaning": "semakin banyak ia dicari (verba langsung menyusul)",
        "mnemonic": "Aturan penting B2: tepat setelah 'desto/umso + kata sifat lebih', kata kerja terkonjugasi ('ist/wird/finden') wajib berdiri sebelum subjek.",
        "speakText": "Je qualifizierter die Bewerberin ist, desto stärker ist sie gefragt.",
        "speakMode": "example"
      },
      {
        "symbol": "Je älter ..., umso dringender",
        "reading": "/jeː ˈɛltɐ ˈʊmzo ˈdʁɪŋəndɐ/",
        "meaning": "Semakin menua ..., semakin mendesak ...",
        "mnemonic": "'umso' adalah sinonim baku yang sama kuatnya dengan 'desto' dalam ragam tulis berita maupun presentasi ekonomi.",
        "speakText": "Je älter die Gesellschaft wird, umso dringender braucht das Land Fachkräfte.",
        "speakMode": "example"
      },
      {
        "symbol": "genauso angesehen wie",
        "reading": "/ɡəˈnaʊ̯zo ˈanɡəzeːən viː/",
        "meaning": "sama dihormatinya seperti (setara pakai 'wie')",
        "mnemonic": "Untuk perbandingan setara ('so/genauso + kata sifat polos'), pakai 'wie'; hanya bentuk lebih (-er) yang memakai 'als'.",
        "speakText": "Die duale Ausbildung ist genauso angesehen wie ein Hochschulstudium.",
        "speakMode": "example"
      },
      {
        "symbol": "knapper als",
        "reading": "/ˈknapɐ als/",
        "meaning": "lebih terbatas daripada (komparatif pakai 'als')",
        "mnemonic": "Setelah bentuk perbandingan lebih berakhiran '-er' ('knapper', 'niedriger', 'höher'), bahasa Jerman selalu memakai 'als'.",
        "speakText": "In Großstädten ist der Wohnraum deutlich knapper als in ländlichen Regionen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-009",
      "title": "Membandingkan Tren: Semakin ..., Semakin ...",
      "formula": "Je + [Komparativ] + ... + [Verb di Akhir], + desto / umso + [Komparativ] + [Verb di Posisi 2] + [Subjekt]",
      "formulaReading": "Je früher wir beginnen, desto besser wird das Ergebnis.",
      "explanation": "Menyatakan hubungan korelasi ('semakin ..., semakin ...') dengan struktur terbalik yang presisi.",
      "examples": [
        {
          "jp": "Je regelmäßiger man übt, desto sicherer spricht man im Alltag.",
          "reading": "/jeː ˈʁeːɡl̩mɛːsɪɡɐ man yːpt ˈdɛsto ˈzɪçəʁɐ ʃpʁɪçt man/",
          "id": "Semakin rutin seseorang berlatih, semakin percaya diri ia berbicara sehari-hari."
        },
        {
          "jp": "Je komplexer das System ist, umso wichtiger wird eine klare Dokumentation.",
          "reading": "/jeː kɔmˈplɛksɐ das zʏsˈteːm ɪst/",
          "id": "Semakin kompleks sistemnya, semakin penting pula dokumentasi yang jelas."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Je mehr ich lerne, desto ich verstehe mehr.'; bentuk baku Jerman adalah 'Je mehr ich lerne, desto mehr verstehe ich.' — Setelah 'desto', bentuk Komparativ ('mehr') harus langsung diikuti kata kerja terkonjugasi ('verstehe ich')."
  },
  "de-b2-u9-diskusi-goethe": {
    "headline": "Analisis Tren Ekonomi & Sosial Jerman",
    "subtitle": "Kuasai kosakata kemakmuran, globalisasi, dan upaya memacu pertumbuhan agar siap membandingkan tren sosial-ekonomi di ujian Goethe B2.",
    "items": [
      {
        "symbol": "der Wohlstand",
        "reading": "/deːɐ̯ ˈvoːlʃtant/",
        "meaning": "Kesejahteraan / kemakmuran",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Huruf 'w' diucapkan seperti 'v' halus.",
        "speakText": "der Wohlstand"
      },
      {
        "symbol": "die Globalisierung",
        "reading": "/diː ɡlobaliˈziːʁʊŋ/",
        "meaning": "Globalisasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Globalisierung"
      },
      {
        "symbol": "beeinträchtigen",
        "reading": "/bəˈʔaɪ̯ntʁɛçtɪɡn̩/",
        "meaning": "Mengganggu / menurunkan kualitas",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Kerja level B2 bernuansa menghambat — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "beeinträchtigen"
      },
      {
        "symbol": "ankurbeln",
        "reading": "/ˈankʊʁbl̩n/",
        "meaning": "Memacu pertumbuhan",
        "mnemonic": "Kata Kerja level B2 bernuansa mendorong ekonomi — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "ankurbeln"
      },
      {
        "symbol": "ausgeglichen",
        "reading": "/ˈaʊ̯sɡəɡlɪçn̩/",
        "meaning": "Seimbang",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "ausgeglichen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-009",
      "title": "Membandingkan Tren: Semakin ..., Semakin ...",
      "formula": "Je + [Komparativ] + ... + [Verb di Akhir], + desto / umso + [Komparativ] + [Verb di Posisi 2] + [Subjekt]",
      "formulaReading": "Je früher wir beginnen, desto besser wird das Ergebnis.",
      "explanation": "Menyatakan hubungan korelasi ('semakin ..., semakin ...') dengan struktur terbalik yang presisi.",
      "examples": [
        {
          "jp": "Je regelmäßiger man übt, desto sicherer spricht man im Alltag.",
          "reading": "/jeː ˈʁeːɡl̩mɛːsɪɡɐ man yːpt ˈdɛsto ˈzɪçəʁɐ ʃpʁɪçt man/",
          "id": "Semakin rutin seseorang berlatih, semakin percaya diri ia berbicara sehari-hari."
        },
        {
          "jp": "Je komplexer das System ist, umso wichtiger wird eine klare Dokumentation.",
          "reading": "/jeː kɔmˈplɛksɐ das zʏsˈteːm ɪst/",
          "id": "Semakin kompleks sistemnya, semakin penting pula dokumentasi yang jelas."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Je mehr ich lerne, desto ich verstehe mehr.'; bentuk baku Jerman adalah 'Je mehr ich lerne, desto mehr verstehe ich.' — Setelah 'desto', bentuk Komparativ ('mehr') harus langsung diikuti kata kerja terkonjugasi ('verstehe ich')."
  },
  "de-b2-u10-kosakata": {
    "headline": "Transisi Argumen Esai & Diskusi B2",
    "subtitle": "Pelajari kata transisi esai dan presentasi profesional ('demzufolge', 'dennoch', 'darüber hinaus', 'im Gegensatz zu', 'daraus folgt') sebelum latihan.",
    "items": [
      {
        "symbol": "daraus folgt",
        "reading": "/daˈʁaʊ̯s fɔlkt/",
        "meaning": "Dari situ dapat disimpulkan",
        "mnemonic": "Ungkapan level B2 bernuansa kesimpulan — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "daraus folgt"
      },
      {
        "symbol": "im Gegensatz zu",
        "reading": "/ɪm ˈɡeːɡn̩zats tsu/",
        "meaning": "Berlawanan dengan",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Ungkapan level B2 bernuansa kontras — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "im Gegensatz zu"
      },
      {
        "symbol": "darüber hinaus",
        "reading": "/daˈʁyːbɐ hɪˈnaʊ̯s/",
        "meaning": "Lebih jauh lagi / selain itu",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kata Keterangan level B2 bernuansa tambahan kuat — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "darüber hinaus"
      },
      {
        "symbol": "demzufolge",
        "reading": "/ˈdeːmtsuˌfɔlɡə/",
        "meaning": "Oleh karenanya / akibatnya",
        "mnemonic": "Kata Keterangan level B2 bernuansa konsekuensi — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "demzufolge"
      },
      {
        "symbol": "dennoch",
        "reading": "/ˈdɛnɔx/",
        "meaning": "Namun demikian",
        "mnemonic": "Kata Keterangan level B2 bernuansa kontras formal — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "dennoch"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-010",
      "title": "Menyusun Syarat Formal & Kesan Imajiner",
      "formula": "Inversi: [Hätte / Wäre / Sollte] + [Subjekt] + ... | Perbandingan: als ob + ... + [Konjunktiv II di Akhir]",
      "formulaReading": "Sollte es Rückfragen geben, melden Sie sich gern. • Er tut so, als ob er alles wüsste.",
      "explanation": "Menghilangkan 'wenn' melalui inversi formal pada korespondensi bisnis serta membuat perbandingan imajiner dengan 'als ob'.",
      "examples": [
        {
          "jp": "Sollten noch Fragen offen sein, stehe ich Ihnen jederzeit zur Verfügung.",
          "reading": "/ˈzɔltn̩ nɔx ˈfʁaːɡn̩ ˈɔfn̩ zaɪ̯n/",
          "id": "Apabila masih ada pertanyaan yang belum terjawab, saya siap membantu Anda kapan saja."
        },
        {
          "jp": "Sie spricht Deutsch, als ob sie in Berlin aufgewachsen wäre.",
          "reading": "/ziː ʃpʁɪçt dɔɪ̯tʃ als ɔp ziː ɪn bɛʁˈliːn ˈaʊ̯fɡəvaksn̩ ˈvɛːʁə/",
          "id": "Dia berbicara bahasa Jerman seolah-olah dia tumbuh besar di Berlin."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Sollten Sie haben Fragen, schreiben Sie mir.'; bentuk baku Jerman adalah 'Sollten Sie Fragen haben, schreiben Sie mir.' — Pada inversi kondisional tanpa 'wenn', 'Sollten' di Posisi 1 dan Infinitiv 'haben' tetap di ujung klausa syarat."
  },
  "de-b2-u10-tata-bahasa": {
    "headline": "Susun Syarat Formal & Kesan Imajiner",
    "subtitle": "Kuasai pengandaian formal bisnis tanpa kata 'wenn' ('Sollten Sie...', 'Hätten wir...') serta perbandingan imajiner memakai 'als ob' dan bentuk ringkas 'als + Konjunktiv II'.",
    "items": [
      {
        "symbol": "Sollten Sie Fragen haben, ...",
        "reading": "/ˈzɔltn̩ ziː ˈfʁaːɡn̩ ˈhaːbn̩/",
        "meaning": "Apabila Anda memiliki pertanyaan, ... (syarat formal)",
        "mnemonic": "Dalam email dan kontrak bisnis, buang 'wenn' dan letakkan 'Sollte/Sollten' di posisi pertama untuk nada sopan namun resmi.",
        "speakText": "Sollten Sie weitere Fragen haben, stehen wir Ihnen jederzeit zur Verfügung.",
        "speakMode": "example"
      },
      {
        "symbol": "Hätten wir mehr Budget, ...",
        "reading": "/ˈhɛtn̩ viːɐ̯ meːɐ̯ byˈdʒeː/",
        "meaning": "Seandainya kita punya anggaran lebih, ...",
        "mnemonic": "Menggantikan 'Wenn wir mehr Budget hätten': letakkan 'Hätten' atau 'Wären' di awal, lalu balas dengan 'könnten/würden/wären'.",
        "speakText": "Hätten wir mehr Budget, könnten wir das Projekt sofort ausweiten.",
        "speakMode": "example"
      },
      {
        "symbol": "Wäre die Finanzierung gesichert, ...",
        "reading": "/ˈvɛːʁə diː finantsiːʁʊŋ ɡəˈzɪçɐt/",
        "meaning": "Seandainya pendanaannya terjamin, ...",
        "mnemonic": "Variasi elegan untuk syarat tak nyata berbentuk status hasil: mulai langsung dengan 'Wäre + subjek + Partizip II'.",
        "speakText": "Wäre die Finanzierung gesichert, ließe sich der Plan sofort umsetzen.",
        "speakMode": "example"
      },
      {
        "symbol": "als ob er geforscht hätte",
        "reading": "/als ɔp eːɐ̯ ɡəˈfɔʁʃt ˈhɛtə/",
        "meaning": "seolah-olah dia telah meneliti (verba di akhir)",
        "mnemonic": "Setelah 'als ob' ('seolah-olah'), kata kerja berada di akhir anak kalimat dan berbentuk Konjunktiv II ('hätte/wäre/könnte').",
        "speakText": "Er spricht so souverän, als ob er jahrelang geforscht hätte.",
        "speakMode": "example"
      },
      {
        "symbol": "als hätte sie es bemerkt",
        "reading": "/als ˈhɛtə ziː ɛs bəˈmɛʁkt/",
        "meaning": "seolah-olah dia menyadarinya (inversi tanpa 'ob')",
        "mnemonic": "Jika kata 'ob' dihilangkan dan cukup memakai 'als', verba Konjunktiv II ('hätte/wäre/würde') langsung berdiri tepat sesudah 'als'.",
        "speakText": "Sie tat so, als hätte sie den Fehler gar nicht bemerkt.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-010",
      "title": "Menyusun Syarat Formal & Kesan Imajiner",
      "formula": "Inversi: [Hätte / Wäre / Sollte] + [Subjekt] + ... | Perbandingan: als ob + ... + [Konjunktiv II di Akhir]",
      "formulaReading": "Sollte es Rückfragen geben, melden Sie sich gern. • Er tut so, als ob er alles wüsste.",
      "explanation": "Menghilangkan 'wenn' melalui inversi formal pada korespondensi bisnis serta membuat perbandingan imajiner dengan 'als ob'.",
      "examples": [
        {
          "jp": "Sollten noch Fragen offen sein, stehe ich Ihnen jederzeit zur Verfügung.",
          "reading": "/ˈzɔltn̩ nɔx ˈfʁaːɡn̩ ˈɔfn̩ zaɪ̯n/",
          "id": "Apabila masih ada pertanyaan yang belum terjawab, saya siap membantu Anda kapan saja."
        },
        {
          "jp": "Sie spricht Deutsch, als ob sie in Berlin aufgewachsen wäre.",
          "reading": "/ziː ʃpʁɪçt dɔɪ̯tʃ als ɔp ziː ɪn bɛʁˈliːn ˈaʊ̯fɡəvaksn̩ ˈvɛːʁə/",
          "id": "Dia berbicara bahasa Jerman seolah-olah dia tumbuh besar di Berlin."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Sollten Sie haben Fragen, schreiben Sie mir.'; bentuk baku Jerman adalah 'Sollten Sie Fragen haben, schreiben Sie mir.' — Pada inversi kondisional tanpa 'wenn', 'Sollten' di Posisi 1 dan Infinitiv 'haben' tetap di ujung klausa syarat."
  },
  "de-b2-u10-diskusi-goethe": {
    "headline": "Tulis Esai & Surat Resmi Goethe B2",
    "subtitle": "Siapkan kata kerja analitis kunci untuk menyoroti poin, membuktikan klaim, membantah argumen, dan menimbang pro-kontra dalam esai serta diskusi B2.",
    "items": [
      {
        "symbol": "hervorheben",
        "reading": "/hɛɐ̯ˈfoːɐ̯heːbn̩/",
        "meaning": "Menyoroti / menggarisbawahi",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "hervorheben"
      },
      {
        "symbol": "belegen",
        "reading": "/bəˈleːɡn̩/",
        "meaning": "Membuktikan dengan data",
        "mnemonic": "Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "belegen"
      },
      {
        "symbol": "widerlegen",
        "reading": "/viːdɐˈleːɡn̩/",
        "meaning": "Membantah argumen",
        "mnemonic": "Huruf 'w' diucapkan seperti 'v' halus. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "widerlegen"
      },
      {
        "symbol": "abwägen",
        "reading": "/ˈapvɛːɡn̩/",
        "meaning": "Menimbang pro dan kontra",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kosakata kunci level B2 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe B2.",
        "speakText": "abwägen"
      },
      {
        "symbol": "überzeugend",
        "reading": "/yːbɐˈtsɔɪ̯ɡn̩t/",
        "meaning": "Meyakinkan",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kata Sifat level B2 bernuansa kuat — sering dipakai dalam diskusi, laporan, atau ujian Goethe B2.",
        "speakText": "überzeugend"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-B2-010",
      "title": "Menyusun Syarat Formal & Kesan Imajiner",
      "formula": "Inversi: [Hätte / Wäre / Sollte] + [Subjekt] + ... | Perbandingan: als ob + ... + [Konjunktiv II di Akhir]",
      "formulaReading": "Sollte es Rückfragen geben, melden Sie sich gern. • Er tut so, als ob er alles wüsste.",
      "explanation": "Menghilangkan 'wenn' melalui inversi formal pada korespondensi bisnis serta membuat perbandingan imajiner dengan 'als ob'.",
      "examples": [
        {
          "jp": "Sollten noch Fragen offen sein, stehe ich Ihnen jederzeit zur Verfügung.",
          "reading": "/ˈzɔltn̩ nɔx ˈfʁaːɡn̩ ˈɔfn̩ zaɪ̯n/",
          "id": "Apabila masih ada pertanyaan yang belum terjawab, saya siap membantu Anda kapan saja."
        },
        {
          "jp": "Sie spricht Deutsch, als ob sie in Berlin aufgewachsen wäre.",
          "reading": "/ziː ʃpʁɪçt dɔɪ̯tʃ als ɔp ziː ɪn bɛʁˈliːn ˈaʊ̯fɡəvaksn̩ ˈvɛːʁə/",
          "id": "Dia berbicara bahasa Jerman seolah-olah dia tumbuh besar di Berlin."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Sollten Sie haben Fragen, schreiben Sie mir.'; bentuk baku Jerman adalah 'Sollten Sie Fragen haben, schreiben Sie mir.' — Pada inversi kondisional tanpa 'wenn', 'Sollten' di Posisi 1 dan Infinitiv 'haben' tetap di ujung klausa syarat."
  },
  "de-c1-u1-kosakata": {
    "headline": "Wacana Etika Publik, AI & Demokrasi",
    "subtitle": "Kenali istilah tingkat lanjut seputar kohesi sosial, kelayakan etis, kesejahteraan bersama, polarisasi masyarakat, dan tanggung jawab individu sebelum berlatih.",
    "items": [
      {
        "symbol": "der gesellschaftliche Zusammenhalt",
        "reading": "/ɡəˈzɛlʃaftlɪçə tsuˈzamənhalt/",
        "meaning": "Kohesi / persatuan sosial",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "der gesellschaftliche Zusammenhalt"
      },
      {
        "symbol": "die ethische Vertretbarkeit",
        "reading": "/ˈeːtɪʃə fɛɐ̯ˈtʁeːtbaːɐ̯kaɪ̯t/",
        "meaning": "Kelayakan secara etis",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die ethische Vertretbarkeit"
      },
      {
        "symbol": "die Eigenverantwortung",
        "reading": "/diː ˈaɪ̯ɡn̩fɛɐ̯ˌantvɔʁtʊŋ/",
        "meaning": "Tanggung jawab individu",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Eigenverantwortung"
      },
      {
        "symbol": "das Gemeinwohl",
        "reading": "/das ɡəˈmaɪ̯nvoːl/",
        "meaning": "Kesejahteraan bersama",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "das Gemeinwohl"
      },
      {
        "symbol": "die Polarisierung",
        "reading": "/diː polaʁiˈziːʁʊŋ/",
        "meaning": "Polarisasi masyarakat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Polarisierung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-001",
      "title": "Melaporkan Berita & Riset Secara Netral",
      "formula": "Stamm + -e (er/sie/es: sei, habe, komme, wolle, könne) | Pengganti jika sama Indikativ → Konjunktiv II",
      "formulaReading": "Die Ministerin erklärte, das Gesetz sei bereits in Arbeit (/zaɪ̯/).",
      "explanation": "Melaporkan pernyataan narasumber, hasil riset, atau berita secara netral dan objektif tanpa menyetujui atau membantah.",
      "examples": [
        {
          "jp": "Laut der Studie habe sich die Arbeitszeit in den letzten Jahren verkürzt.",
          "reading": "/laʊ̯t deːɐ̯ ˈʃtuːdi̯ə ˈhaːbə zɪç diː ˈaʁbaɪ̯tstsaɪ̯t fɛɐ̯ˈkʏʁtst/",
          "id": "Menurut studi tersebut, jam kerja telah berkurang dalam beberapa tahun terakhir."
        },
        {
          "jp": "Der Sprecher betonte, es gebe derzeit keine Engpässe in der Versorgung.",
          "reading": "/deːɐ̯ ˈʃpʁɛçɐ bəˈtoːntə ɛs ˈɡeːbə ˈdeːɐ̯tsaɪ̯t ˈkaɪ̯nə ˈɛŋpɛsə/",
          "id": "Juru bicara menekankan bahwa saat ini tidak ada kekurangan pasokan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Autor schreibt, dass die Methode ist effektiv.'; bentuk baku Jerman adalah 'Der Autor schreibt, die Methode sei effektiv.' — Dalam pelaporan akademik C1, gunakan Konjunktiv I ('sei') untuk menjaga jarak objektif dari klaim penulis."
  },
  "de-c1-u1-tata-bahasa": {
    "headline": "Laporkan Berita & Riset Secara Netral",
    "subtitle": "Kuasai pola kalimat kutipan tidak langsung khas media dan karya ilmiah Jerman ('sei', 'erfülle', 'wolle', 'werde') beserta bentuk penggantinya untuk subjek jamak.",
    "items": [
      {
        "symbol": "die Reform sei unerlässlich",
        "reading": "/diː ʁeˈfɔʁm zaɪ̯ ˈʊnʔɛɐ̯ˌlɛslɪç/",
        "meaning": "reformasi (dilaporkan) tak terelakkan ('sein' → 'sei')",
        "mnemonic": "Untuk orang ketiga tunggal dalam kutipan netral, kata kerja 'sein' selalu berubah menjadi 'sei'.",
        "speakText": "Die Ministerin erklärte, die Reform sei für das Gemeinwohl unerlässlich.",
        "speakMode": "example"
      },
      {
        "symbol": "der Entwurf erfülle Standards",
        "reading": "/deːɐ̯ ɛntˈvʊʁf ɛɐ̯ˈfʏlə ˈʃtandaʁts/",
        "meaning": "rancangan (dikatakan) memenuhi standar (akar + '-e')",
        "mnemonic": "Pada kata kerja beraturan maupun modal tunggal, ambil akar infinitif lalu tambahkan akhiran '-e' ('erfüll-e').",
        "speakText": "Der Gutachter betonte, der Entwurf erfülle alle ethischen Standards.",
        "speakMode": "example"
      },
      {
        "symbol": "sie hätten Belege gefunden",
        "reading": "/ziː ˈhɛtn̩ bəˈleːɡə ɡəˈfʊndn̩/",
        "meaning": "mereka (dilaporkan) menemukan bukti (bentuk pengganti jamak)",
        "mnemonic": "Jika bentuk kutipan netral sama persis dengan bentuk langsung ('sie haben'), wajib beralih ke bentuk 'hätten / würden / könnten'.",
        "speakText": "Die Forscher berichteten, sie hätten eindeutige Belege gefunden.",
        "speakMode": "example"
      },
      {
        "symbol": "die Behörde wolle aufklären",
        "reading": "/diː bəˈhøːʁdə ˈvɔlə ˈaʊ̯fˌklɛːʁən/",
        "meaning": "otoritas (menyatakan) ingin mengusut ('wollen' → 'wolle')",
        "mnemonic": "Vokal kata kerja modal tunggal bertahan seperti kata dasarnya tanpa perubahan bunyi ('wolle', 'könne', 'müsse').",
        "speakText": "Der Sprecher teilte mit, die Behörde wolle den Vorfall umfassend aufklären.",
        "speakMode": "example"
      },
      {
        "symbol": "sie werde ihn vorlegen",
        "reading": "/ziː ˈveːɐ̯də iːn ˈfoːɐ̯ˌleːɡn̩/",
        "meaning": "pihaknya (menyatakan) akan menyerahkannya ('werden' → 'werde')",
        "mnemonic": "'werde' dipakai baik untuk laporan rencana mendatang maupun kalimat pasif berita ('werde ... beraten').",
        "speakText": "Die Kommission kündigte an, sie werde den Bericht im Herbst vorlegen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-001",
      "title": "Melaporkan Berita & Riset Secara Netral",
      "formula": "Stamm + -e (er/sie/es: sei, habe, komme, wolle, könne) | Pengganti jika sama Indikativ → Konjunktiv II",
      "formulaReading": "Die Ministerin erklärte, das Gesetz sei bereits in Arbeit (/zaɪ̯/).",
      "explanation": "Melaporkan pernyataan narasumber, hasil riset, atau berita secara netral dan objektif tanpa menyetujui atau membantah.",
      "examples": [
        {
          "jp": "Laut der Studie habe sich die Arbeitszeit in den letzten Jahren verkürzt.",
          "reading": "/laʊ̯t deːɐ̯ ˈʃtuːdi̯ə ˈhaːbə zɪç diː ˈaʁbaɪ̯tstsaɪ̯t fɛɐ̯ˈkʏʁtst/",
          "id": "Menurut studi tersebut, jam kerja telah berkurang dalam beberapa tahun terakhir."
        },
        {
          "jp": "Der Sprecher betonte, es gebe derzeit keine Engpässe in der Versorgung.",
          "reading": "/deːɐ̯ ˈʃpʁɛçɐ bəˈtoːntə ɛs ˈɡeːbə ˈdeːɐ̯tsaɪ̯t ˈkaɪ̯nə ˈɛŋpɛsə/",
          "id": "Juru bicara menekankan bahwa saat ini tidak ada kekurangan pasokan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Autor schreibt, dass die Methode ist effektiv.'; bentuk baku Jerman adalah 'Der Autor schreibt, die Methode sei effektiv.' — Dalam pelaporan akademik C1, gunakan Konjunktiv I ('sei') untuk menjaga jarak objektif dari klaim penulis."
  },
  "de-c1-u1-diskusi-goethe": {
    "headline": "Bahas Kebijakan Publik & Laporan Netral",
    "subtitle": "Siapkan kata kerja analitis dan kata sifat kritis untuk membedah isu kebijakan publik dan melaporkan pandangan narasumber secara objektif di ujian Goethe C1.",
    "items": [
      {
        "symbol": "abwägen",
        "reading": "/ˈapvɛːɡn̩/",
        "meaning": "Menimbang secara hati-hati",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Kerja level C1 bernuansa menimbang nilai — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "abwägen"
      },
      {
        "symbol": "hinterfragen",
        "reading": "/hɪntɐˈfʁaːɡn̩/",
        "meaning": "Mengkritisi asumsi dasar",
        "mnemonic": "Kata Kerja level C1 bernuansa menggugat asumsi — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "hinterfragen"
      },
      {
        "symbol": "legitimieren",
        "reading": "/leɡitiˈmiːʁən/",
        "meaning": "Melegitimasi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level C1 bernuansa mengesahkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "legitimieren"
      },
      {
        "symbol": "ambivalent",
        "reading": "/ambivaˈlɛnt/",
        "meaning": "Ambivalen / memiliki dua sisi",
        "mnemonic": "Kata Sifat level C1 bernuansa bermakna ganda — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "ambivalent"
      },
      {
        "symbol": "wegweisend",
        "reading": "/ˈveːkvaɪ̯zn̩t/",
        "meaning": "Merintis arah baru / visioner",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kata Sifat level C1 bernuansa pionir — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "wegweisend"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-001",
      "title": "Melaporkan Berita & Riset Secara Netral",
      "formula": "Stamm + -e (er/sie/es: sei, habe, komme, wolle, könne) | Pengganti jika sama Indikativ → Konjunktiv II",
      "formulaReading": "Die Ministerin erklärte, das Gesetz sei bereits in Arbeit (/zaɪ̯/).",
      "explanation": "Melaporkan pernyataan narasumber, hasil riset, atau berita secara netral dan objektif tanpa menyetujui atau membantah.",
      "examples": [
        {
          "jp": "Laut der Studie habe sich die Arbeitszeit in den letzten Jahren verkürzt.",
          "reading": "/laʊ̯t deːɐ̯ ˈʃtuːdi̯ə ˈhaːbə zɪç diː ˈaʁbaɪ̯tstsaɪ̯t fɛɐ̯ˈkʏʁtst/",
          "id": "Menurut studi tersebut, jam kerja telah berkurang dalam beberapa tahun terakhir."
        },
        {
          "jp": "Der Sprecher betonte, es gebe derzeit keine Engpässe in der Versorgung.",
          "reading": "/deːɐ̯ ˈʃpʁɛçɐ bəˈtoːntə ɛs ˈɡeːbə ˈdeːɐ̯tsaɪ̯t ˈkaɪ̯nə ˈɛŋpɛsə/",
          "id": "Juru bicara menekankan bahwa saat ini tidak ada kekurangan pasokan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Autor schreibt, dass die Methode ist effektiv.'; bentuk baku Jerman adalah 'Der Autor schreibt, die Methode sei effektiv.' — Dalam pelaporan akademik C1, gunakan Konjunktiv I ('sei') untuk menjaga jarak objektif dari klaim penulis."
  },
  "de-c1-u2-kosakata": {
    "headline": "Istilah Psikologi, Bias & Resiliensi",
    "subtitle": "Pelajari kosakata psikologi dan refleksi diri C1 seperti bias kognitif, resiliensi, refleksi diri, persepsi, dan ketahanan mental menghadapi tekanan kerja.",
    "items": [
      {
        "symbol": "die Wahrnehmung",
        "reading": "/diː ˈvaːɐ̯neːmʊŋ/",
        "meaning": "Persepsi / cara pandang",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Wahrnehmung"
      },
      {
        "symbol": "die kognitive Verzerrung",
        "reading": "/kɔɡniˈtiːvə fɛɐ̯ˈtsɛʁʊŋ/",
        "meaning": "Bias kognitif",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die kognitive Verzerrung"
      },
      {
        "symbol": "die Belastbarkeit",
        "reading": "/diː bəˈlastbaːɐ̯kaɪ̯t/",
        "meaning": "Ketahanan terhadap tekanan",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Belastbarkeit"
      },
      {
        "symbol": "die Selbstreflexion",
        "reading": "/diː ˈzɛlpstʁeflɛkˌsi̯oːn/",
        "meaning": "Refleksi diri",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Selbstreflexion"
      },
      {
        "symbol": "die Resilienz",
        "reading": "/diː ʁeziˈli̯ɛnts/",
        "meaning": "Resiliensi / ketangguhan mental",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Resilienz"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-002",
      "title": "Memadatkan Keterangan Panjang Sebelum Benda",
      "formula": "[Artikel] + [Keterangan Waktu/Tempat/Agen] + [Partizip I/II + Akhiran Adj] + [Nomina]",
      "formulaReading": "die von dem Forschungsteam über zwei Jahre hinweg entwickelte Methode",
      "explanation": "Memadatkan klausa relatif kompleks beserta keterangan waktu/agen langsung di antara artikel dan kata benda.",
      "examples": [
        {
          "jp": "Die im vergangenen Jahr von der Regierung beschlossene Reform tritt bald in Kraft.",
          "reading": "/diː ɪm fɛɐ̯ˈɡaŋənən jaːɐ̯ bəˈʃlɔsənə ʁeˈfɔʁm/",
          "id": "Reformasi yang diputuskan pemerintah tahun lalu akan segera berlaku."
        },
        {
          "jp": "Der für das kommende Semester geplante Austausch stößt auf großes Interesse.",
          "reading": "/deːɐ̯ fyːɐ̯ das ˈkɔməndə zeˈmɛstɐ ɡəˈplaːntə ˈaʊ̯staʊ̯ʃ/",
          "id": "Pertukaran yang direncanakan untuk semester mendatang mendapat minat besar."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die entwickelte von dem Team Software läuft stabil.'; bentuk baku Jerman adalah 'Die von dem Team entwickelte Software läuft stabil.' — Seluruh keterangan ('von dem Team') wajib berada DI DEPAN partisip ('entwickelte'), tepat di antara artikel dan kata benda."
  },
  "de-c1-u2-tata-bahasa": {
    "headline": "Padatkan Keterangan Panjang Sebelum Benda",
    "subtitle": "Kuasai cara menyisipkan keterangan waktu, pelaku, dan cara di antara artikel dan kata benda menggunakan partisip aktif ('-end'), pasif, serta pola 'zu + Partizip I'.",
    "items": [
      {
        "symbol": "die gestern veröffentlichte Studie",
        "reading": "/diː ˈɡɛstɐn fɛɐ̯ˈʔœfn̩tlɪçtə ˈʃtuːdi̯ə/",
        "meaning": "studi yang diterbitkan kemarin (makna pasif selesai)",
        "mnemonic": "Selipkan keterangan waktu/tempat tepat setelah artikel ('die gestern ...'), lalu tutup dengan Partizip II + akhiran kasus ('veröffentlichte') sebelum nomina.",
        "speakText": "Die gestern in einer Fachzeitschrift veröffentlichte Studie liefert neue Erkenntnisse.",
        "speakMode": "example"
      },
      {
        "symbol": "unter Stress leidende Menschen",
        "reading": "/ˈʊntɐ ʃtʁɛs ˈlaɪ̯dn̩də ˈmɛnʃn̩/",
        "meaning": "orang yang menderita stres (Partizip I aktif jamak)",
        "mnemonic": "Karena subjek melakukan aksinya sendiri, gunakan Partizip I ('leidend') + akhiran '-e' untuk jamak tanpa artikel.",
        "speakText": "Dauerhaft unter hohem Stress leidende Menschen entwickeln häufiger Symptome.",
        "speakMode": "example"
      },
      {
        "symbol": "ein schwer zu durchbrechendes Muster",
        "reading": "/aɪ̯n ʃveːɐ̯ tsuː dʊʁçˈbʁɛçn̩dəs ˈmʊstɐ/",
        "meaning": "pola yang sulit ditembus ('zu + Partizip I')",
        "mnemonic": "Sesudah 'ein' untuk kata benda netral ('das Denkmuster'), kata sifat berakhiran '-es' dan menyatakan hal yang sulit/bisa dilakukan.",
        "speakText": "Ein nur schwer zu durchbrechendes Denkmuster prägt viele Alltagsentscheidungen.",
        "speakMode": "example"
      },
      {
        "symbol": "die empirisch belegten Ergebnisse",
        "reading": "/diː ɛmˈpiːʁɪʃ bəˈleːktn̩ ɛɐ̯ˈɡeːpnɪsə/",
        "meaning": "hasil yang terbukti secara empiris (jamak + 'die')",
        "mnemonic": "Sesudah artikel tentu jamak 'die' pada Nominativ maupun Akkusativ, akhiran partisip selalu '-en'.",
        "speakText": "Wir diskutierten über die empirisch belegten Ergebnisse.",
        "speakMode": "example"
      },
      {
        "symbol": "der im Experiment beobachtete Effekt",
        "reading": "/deːɐ̯ ɪm ɛkspɛʁiˈmɛnt bəˈʔoːpbaxtətə eˈfɛkt/",
        "meaning": "efek yang diamati dalam eksperimen (uraian pasif)",
        "mnemonic": "Jika diuraikan ke anak kalimat relatif, frasa ini sama dengan 'der Effekt, der im Experiment beobachtet wurde'.",
        "speakText": "Der im Experiment beobachtete Effekt trat überraschend deutlich auf.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-002",
      "title": "Memadatkan Keterangan Panjang Sebelum Benda",
      "formula": "[Artikel] + [Keterangan Waktu/Tempat/Agen] + [Partizip I/II + Akhiran Adj] + [Nomina]",
      "formulaReading": "die von dem Forschungsteam über zwei Jahre hinweg entwickelte Methode",
      "explanation": "Memadatkan klausa relatif kompleks beserta keterangan waktu/agen langsung di antara artikel dan kata benda.",
      "examples": [
        {
          "jp": "Die im vergangenen Jahr von der Regierung beschlossene Reform tritt bald in Kraft.",
          "reading": "/diː ɪm fɛɐ̯ˈɡaŋənən jaːɐ̯ bəˈʃlɔsənə ʁeˈfɔʁm/",
          "id": "Reformasi yang diputuskan pemerintah tahun lalu akan segera berlaku."
        },
        {
          "jp": "Der für das kommende Semester geplante Austausch stößt auf großes Interesse.",
          "reading": "/deːɐ̯ fyːɐ̯ das ˈkɔməndə zeˈmɛstɐ ɡəˈplaːntə ˈaʊ̯staʊ̯ʃ/",
          "id": "Pertukaran yang direncanakan untuk semester mendatang mendapat minat besar."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die entwickelte von dem Team Software läuft stabil.'; bentuk baku Jerman adalah 'Die von dem Team entwickelte Software läuft stabil.' — Seluruh keterangan ('von dem Team') wajib berada DI DEPAN partisip ('entwickelte'), tepat di antara artikel dan kata benda."
  },
  "de-c1-u2-diskusi-goethe": {
    "headline": "Diskusi Psikologi & Frasa Ringkas C1",
    "subtitle": "Kuasai kata kerja dan kata sifat psikologis untuk membahas mekanisme stres, motivasi intrinsik, dan cara pandang bernuansa dalam diskusi ilmiah.",
    "items": [
      {
        "symbol": "bewältigen",
        "reading": "/bəˈvɛltɪɡn̩/",
        "meaning": "Mengatasi (tantangan berat)",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Kerja level C1 bernuansa mengatasi krisis — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "bewältigen"
      },
      {
        "symbol": "verdrängen",
        "reading": "/fɛɐ̯ˈdʁɛŋən/",
        "meaning": "Menekan / mengabaikan secara psikologis",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Kerja level C1 bernuansa menekan perasaan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "verdrängen"
      },
      {
        "symbol": "prägen",
        "reading": "/ˈpʁɛːɡn̩/",
        "meaning": "Membentuk / memberi corak mendalam",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Kerja level C1 bernuansa membentuk karakter — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "prägen"
      },
      {
        "symbol": "intrinsisch",
        "reading": "/ɪnˈtʁɪnzɪʃ/",
        "meaning": "Intrinsik",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Kata Sifat level C1 bernuansa dari dalam diri — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "intrinsisch"
      },
      {
        "symbol": "differenziert",
        "reading": "/dɪfəʁɛnˈtsiːɐ̯t/",
        "meaning": "Bernuansa halus & tidak hitam-putih",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "differenziert"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-002",
      "title": "Memadatkan Keterangan Panjang Sebelum Benda",
      "formula": "[Artikel] + [Keterangan Waktu/Tempat/Agen] + [Partizip I/II + Akhiran Adj] + [Nomina]",
      "formulaReading": "die von dem Forschungsteam über zwei Jahre hinweg entwickelte Methode",
      "explanation": "Memadatkan klausa relatif kompleks beserta keterangan waktu/agen langsung di antara artikel dan kata benda.",
      "examples": [
        {
          "jp": "Die im vergangenen Jahr von der Regierung beschlossene Reform tritt bald in Kraft.",
          "reading": "/diː ɪm fɛɐ̯ˈɡaŋənən jaːɐ̯ bəˈʃlɔsənə ʁeˈfɔʁm/",
          "id": "Reformasi yang diputuskan pemerintah tahun lalu akan segera berlaku."
        },
        {
          "jp": "Der für das kommende Semester geplante Austausch stößt auf großes Interesse.",
          "reading": "/deːɐ̯ fyːɐ̯ das ˈkɔməndə zeˈmɛstɐ ɡəˈplaːntə ˈaʊ̯staʊ̯ʃ/",
          "id": "Pertukaran yang direncanakan untuk semester mendatang mendapat minat besar."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die entwickelte von dem Team Software läuft stabil.'; bentuk baku Jerman adalah 'Die von dem Team entwickelte Software läuft stabil.' — Seluruh keterangan ('von dem Team') wajib berada DI DEPAN partisip ('entwickelte'), tepat di antara artikel dan kata benda."
  },
  "de-c1-u3-kosakata": {
    "headline": "Strategi Korporat, Rantai Nilai & Pasar",
    "subtitle": "Kenali istilah manajemen senior di Jerman seperti jajaran direksi, rantai nilai bisnis, kelayakan ekonomi, restrukturisasi, dan penetrasi pasar.",
    "items": [
      {
        "symbol": "die Geschäftsführung",
        "reading": "/diː ɡəˈʃɛftsfyːʁʊŋ/",
        "meaning": "Jajaran direksi / manajemen puncak",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Geschäftsführung"
      },
      {
        "symbol": "die Wertschöpfungskette",
        "reading": "/diː ˈveːɐ̯tʃœpfʊŋsˌkɛtə/",
        "meaning": "Rantai nilai bisnis",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Wertschöpfungskette"
      },
      {
        "symbol": "die Marktdurchdringung",
        "reading": "/diː ˈmaʁktdʊʁçˌdʁɪŋʊŋ/",
        "meaning": "Penetrasi pasar",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Marktdurchdringung"
      },
      {
        "symbol": "die Wirtschaftlichkeit",
        "reading": "/diː ˈvɪʁtʃaftlɪçkaɪ̯t/",
        "meaning": "Kelayakan / efisiensi ekonomi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Wirtschaftlichkeit"
      },
      {
        "symbol": "die Umstrukturierung",
        "reading": "/diː ˈʊmʃtʁʊktuˌʁiːʁʊŋ/",
        "meaning": "Restrukturisasi organisasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Kombinasi 'ie' dibaca 'i' panjang.",
        "speakText": "die Umstrukturierung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-003",
      "title": "Menyatakan Wajib & Bisa di Depan Benda",
      "formula": "[Artikel] + (Keterangan) + zu + [Partizip I + Akhiran Adj] + [Nomina]",
      "formulaReading": "eine nicht zu unterschätzende Herausforderung (tantangan yang tidak boleh diremehkan)",
      "explanation": "Menyatakan bahwa suatu benda 'harus' atau 'dapat' dikenai tindakan secara pasif dalam satu frasa nomina ringkas.",
      "examples": [
        {
          "jp": "Der noch zu klärende Sachverhalt wird im Ausschuss besprochen.",
          "reading": "/deːɐ̯ nɔx tsu ˈklɛːʁəndə ˈzaxfɛɐ̯halt/",
          "id": "Fakta yang masih harus diklarifikasi akan dibahas dalam komite."
        },
        {
          "jp": "Dies ist ein leicht zu lösendes technisches Problem.",
          "reading": "/aɪ̯n laɪ̯çt tsu ˈløːzn̩dəs ˈtɛçnɪʃəs pʁoˈbleːm/",
          "id": "Ini adalah masalah teknis yang mudah diselesaikan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die zu angehende Aufgabe ist dringend.'; bentuk baku Jerman adalah 'Die anzugehende Aufgabe ist dringend.' — Pada kata kerja terpisah ('angehen'), 'zu' tetap disisipkan di tengah: 'anzugehende'."
  },
  "de-c1-u3-tata-bahasa": {
    "headline": "Nyatakan Wajib & Bisa di Depan Benda",
    "subtitle": "Pelajari cara meringkas 'yang harus/bisa di-...' tepat di depan kata benda dengan menempatkan 'zu' pada kata kerja terpisah maupun tak terpisah.",
    "items": [
      {
        "symbol": "die einzureichende Bilanz",
        "reading": "/diː ˈaɪ̯ntsuˌʁaɪ̯çn̩də biˈlants/",
        "meaning": "neraca yang harus diserahkan (verba terpisah)",
        "mnemonic": "Pada kata kerja berawalan terpisah ('einreichen', 'abbauen'), kata 'zu' menyisip di antara awalan dan batang kata: 'ein-zu-reichende'.",
        "speakText": "Die bis Monatsende einzureichende Bilanz liegt nun den Prüfern vor.",
        "speakMode": "example"
      },
      {
        "symbol": "eine kaum zu bewältigende Aufgabe",
        "reading": "/ˈaɪ̯nə kaʊ̯m tsuː bəˈvɛltɪɡn̩də ˈaʊ̯fɡaːbə/",
        "meaning": "tugas yang nyaris tak dapat diatasi (makna 'bisa')",
        "mnemonic": "Bersama kata penanda kadar seperti 'kaum', 'schwer', atau 'leicht', pola ini bermakna kemungkinan pasif ('dapat di-...').",
        "speakText": "Eine kaum zu bewältigende Herausforderung ist die gleichzeitige Expansion.",
        "speakMode": "example"
      },
      {
        "symbol": "das nicht zu unterschätzende Risiko",
        "reading": "/das nɪçt tsuː ʊntɐˈʃɛtsn̩də ˈʁiːziko/",
        "meaning": "risiko yang tak boleh diremehkan (tak terpisah)",
        "mnemonic": "Untuk kata kerja berawalan tak terpisah ('unterschätzen'), 'zu' berdiri terpisah tepat di depan kata kerja ('zu unterschätzende').",
        "speakText": "Das nicht zu unterschätzende Risiko einer Fehlinvestition muss beziffert werden.",
        "speakMode": "example"
      },
      {
        "symbol": "mit den umzusetzenden Reformen",
        "reading": "/mɪt deːn ˈʊmtsuˌzɛtsn̩dən ʁeˈfɔʁmən/",
        "meaning": "dengan reformasi yang harus dijalankan (Dativ jamak)",
        "mnemonic": "Sesudah 'mit den' (Dativ jamak), akhiran kata sifat kewajiban ini menjadi '-en': 'umzusetzenden'.",
        "speakText": "Wir befassen uns heute mit den dringend umzusetzenden Reformen.",
        "speakMode": "example"
      },
      {
        "symbol": "ein noch abzuschließender Vertrag",
        "reading": "/aɪ̯n nɔx ˈaptsuˌʃliːsn̩dɐ fɛɐ̯ˈtʁaːk/",
        "meaning": "kontrak yang masih harus disepakati (maskulin Nominativ)",
        "mnemonic": "Sesudah 'ein' maskulin Nominativ, tambahkan akhiran '-er' ('abzuschließender'); maknanya selalu pasif dan belum selesai.",
        "speakText": "Ein noch abzuschließender Vertrag regelt alle Bedingungen im Detail.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-003",
      "title": "Menyatakan Wajib & Bisa di Depan Benda",
      "formula": "[Artikel] + (Keterangan) + zu + [Partizip I + Akhiran Adj] + [Nomina]",
      "formulaReading": "eine nicht zu unterschätzende Herausforderung (tantangan yang tidak boleh diremehkan)",
      "explanation": "Menyatakan bahwa suatu benda 'harus' atau 'dapat' dikenai tindakan secara pasif dalam satu frasa nomina ringkas.",
      "examples": [
        {
          "jp": "Der noch zu klärende Sachverhalt wird im Ausschuss besprochen.",
          "reading": "/deːɐ̯ nɔx tsu ˈklɛːʁəndə ˈzaxfɛɐ̯halt/",
          "id": "Fakta yang masih harus diklarifikasi akan dibahas dalam komite."
        },
        {
          "jp": "Dies ist ein leicht zu lösendes technisches Problem.",
          "reading": "/aɪ̯n laɪ̯çt tsu ˈløːzn̩dəs ˈtɛçnɪʃəs pʁoˈbleːm/",
          "id": "Ini adalah masalah teknis yang mudah diselesaikan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die zu angehende Aufgabe ist dringend.'; bentuk baku Jerman adalah 'Die anzugehende Aufgabe ist dringend.' — Pada kata kerja terpisah ('angehen'), 'zu' tetap disisipkan di tengah: 'anzugehende'."
  },
  "de-c1-u3-diskusi-goethe": {
    "headline": "Pimpin Rapat Strategi & Restrukturisasi",
    "subtitle": "Latih kata kerja strategis dan kata sifat korporat kunci untuk memimpin rapat direksi serta mengevaluasi daya saing perusahaan.",
    "items": [
      {
        "symbol": "ausbauen",
        "reading": "/ˈaʊ̯sbaʊ̯ən/",
        "meaning": "Memperluas / memperkuat kapasitas",
        "mnemonic": "Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "ausbauen"
      },
      {
        "symbol": "erschließen",
        "reading": "/ɛɐ̯ˈʃliːsn̩/",
        "meaning": "Membuka / menggarap (pasar baru)",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Kata Kerja level C1 bernuansa membuka pasar baru — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "erschließen"
      },
      {
        "symbol": "vorantreiben",
        "reading": "/foˈʁantʁaɪ̯bn̩/",
        "meaning": "Mendorong percepatan inisiatif",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kata Kerja level C1 bernuansa mendorong maju — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "vorantreiben"
      },
      {
        "symbol": "rentabel",
        "reading": "/ʁɛnˈtaːbl̩/",
        "meaning": "Menguntungkan secara finansial",
        "mnemonic": "Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "rentabel"
      },
      {
        "symbol": "zukunftsfähig",
        "reading": "/ˈtsuːkʊnftsfɛːɪç/",
        "meaning": "Siap menghadapi masa depan",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Sifat level C1 bernuansa tahan masa depan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "zukunftsfähig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-003",
      "title": "Menyatakan Wajib & Bisa di Depan Benda",
      "formula": "[Artikel] + (Keterangan) + zu + [Partizip I + Akhiran Adj] + [Nomina]",
      "formulaReading": "eine nicht zu unterschätzende Herausforderung (tantangan yang tidak boleh diremehkan)",
      "explanation": "Menyatakan bahwa suatu benda 'harus' atau 'dapat' dikenai tindakan secara pasif dalam satu frasa nomina ringkas.",
      "examples": [
        {
          "jp": "Der noch zu klärende Sachverhalt wird im Ausschuss besprochen.",
          "reading": "/deːɐ̯ nɔx tsu ˈklɛːʁəndə ˈzaxfɛɐ̯halt/",
          "id": "Fakta yang masih harus diklarifikasi akan dibahas dalam komite."
        },
        {
          "jp": "Dies ist ein leicht zu lösendes technisches Problem.",
          "reading": "/aɪ̯n laɪ̯çt tsu ˈløːzn̩dəs ˈtɛçnɪʃəs pʁoˈbleːm/",
          "id": "Ini adalah masalah teknis yang mudah diselesaikan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die zu angehende Aufgabe ist dringend.'; bentuk baku Jerman adalah 'Die anzugehende Aufgabe ist dringend.' — Pada kata kerja terpisah ('angehen'), 'zu' tetap disisipkan di tengah: 'anzugehende'."
  },
  "de-c1-u4-kosakata": {
    "headline": "Beasiswa DAAD, Riset & Proposal Tesis",
    "subtitle": "Kuasai istilah wajib dunia akademik Jerman mulai dari surat motivasi DAAD, kesenjangan riset, rumusan masalah, departemen profesor, hingga tesis.",
    "items": [
      {
        "symbol": "das Motivationsschreiben",
        "reading": "/das motivaˈtsi̯oːnsˌʃʁaɪ̯bn̩/",
        "meaning": "Esai motivasi beasiswa / studi",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "das Motivationsschreiben"
      },
      {
        "symbol": "die Abschlussarbeit",
        "reading": "/diː ˈapʃlʊsʔaʁˌbaɪ̯t/",
        "meaning": "Tugas akhir (skripsi/tesis)",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Abschlussarbeit"
      },
      {
        "symbol": "die Fragestellung",
        "reading": "/diː ˈfʁaːɡəʃtɛlʊŋ/",
        "meaning": "Rumusan masalah penelitian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Fragestellung"
      },
      {
        "symbol": "die Forschungslücke",
        "reading": "/diː ˈfɔʁʃʊŋslʏkə/",
        "meaning": "Kesenjangan penelitian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'.",
        "speakText": "die Forschungslücke"
      },
      {
        "symbol": "der Lehrstuhl",
        "reading": "/deːɐ̯ ˈleːɐ̯ʃtuːl/",
        "meaning": "Departemen riset / kursi guru besar",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kata Benda level C1 bernuansa kursi profesor — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "der Lehrstuhl"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-004",
      "title": "Merujuk Data & Fakta ala Karya Ilmiah",
      "formula": "aufgrund / angesichts / anhand / mittels / ungeachtet + Genitiv | gemäß / zufolge + Dativ",
      "formulaReading": "aufgrund der aktuellen Datenlage • anhand eines konkreten Beispiels",
      "explanation": "Menggunakan preposisi presisi tinggi untuk menandai dasar bukti, metode, dan pertimbangan dalam tulisan ilmiah.",
      "examples": [
        {
          "jp": "Anhand der Messwerte lässt sich ein eindeutiger Trend nachweisen.",
          "reading": "/anˈhant deːɐ̯ ˈmɛsveːɐ̯tə/",
          "id": "Berdasarkan nilai pengukuran tersebut, tren yang jelas dapat dibuktikan."
        },
        {
          "jp": "Angesichts des Fachkräftemangels investieren Unternehmen verstärkt in Weiterbildung.",
          "reading": "/ˈanɡəzɪçts dɛs ˈfaxkʁɛftəˌmaŋl̩s/",
          "id": "Mengingat kelangkaan tenaga ahli, perusahaan berinvestasi lebih kuat pada pelatihan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Aufgrund dem Mangel an Zeit wurde der Termin verschoben.'; bentuk baku Jerman adalah 'Aufgrund des Mangels an Zeit wurde der Termin verschoben.' — 'aufgrund' dalam bahasa tulis baku menuntut kasus Genitiv ('des Mangels')."
  },
  "de-c1-u4-tata-bahasa": {
    "headline": "Rujuk Data & Fakta ala Karya Ilmiah",
    "subtitle": "Pahami penggunaan preposisi tulis ilmiah ('anhand', 'angesichts', 'mangels', 'mittels', 'hinsichtlich' + Genitiv serta 'zufolge'/'entsprechend' + Dativ).",
    "items": [
      {
        "symbol": "Anhand aktueller Messdaten",
        "reading": "/anˈhant aktuˈɛlɐ ˈmɛsdaːtn̩/",
        "meaning": "Berdasarkan data ukur terkini ('anhand + Genitiv')",
        "mnemonic": "Menunjukkan instrumen, data, atau contoh yang menjadi bukti analisis; untuk jamak tanpa artikel, akhiran Genitivnya '-er'.",
        "speakText": "Anhand aktueller Messdaten lässt sich der Trend eindeutig belegen.",
        "speakMode": "example"
      },
      {
        "symbol": "Angesichts des Klimawandels",
        "reading": "/ˈanɡəzɪçts dɛs ˈkliːmaˌvandl̩s/",
        "meaning": "Mengingat kenyataan perubahan iklim ('angesichts + Genitiv')",
        "mnemonic": "Membuka argumen dengan menyoroti situasi penting atau kondisi nyata di hadapan kita ('des Klimawandels').",
        "speakText": "Angesichts des Klimawandels gewinnt nachhaltige Stadtplanung an Dringlichkeit.",
        "speakMode": "example"
      },
      {
        "symbol": "Mangels ausreichender Finanzierung",
        "reading": "/ˈmaŋl̩s ˈaʊ̯sʁaɪ̯çn̩dɐ finantsiːʁʊŋ/",
        "meaning": "Karena kurangnya pendanaan ('mangels + Genitiv')",
        "mnemonic": "Menyatakan alasan berupa ketiadaan atau kekurangan; nomina feminin tanpa artikel mendapat akhiran sifat Genitiv '-er'.",
        "speakText": "Mangels ausreichender Finanzierung musste das Teilprojekt verschoben werden.",
        "speakMode": "example"
      },
      {
        "symbol": "Den Ergebnissen zufolge",
        "reading": "/deːn ɛɐ̯ˈɡeːpnɪsn̩ tsuˈfɔlɡə/",
        "meaning": "Menurut hasil studi tersebut (postposisi + Dativ)",
        "mnemonic": "Jika 'zufolge' diletakkan setelah kata benda sumber rujukan, kata bendanya wajib memakai kasus Dativ ('Den Ergebnissen ... zufolge').",
        "speakText": "Den Ergebnissen der Studie zufolge steigt die Nachfrage weiter.",
        "speakMode": "example"
      },
      {
        "symbol": "Mittels moderner Verfahren",
        "reading": "/ˈmɪtl̩s moˈdɛʁnɐ fɛɐ̯ˈfaːʁən/",
        "meaning": "Dengan menggunakan metode modern ('mittels + Genitiv')",
        "mnemonic": "Menandai alat, instrumen kuesioner, atau teknik analisis ilmiah dalam proposal riset dan jurnal.",
        "speakText": "Mittels moderner Bildgebungsverfahren können Forschende Strukturen präziser analysieren.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-004",
      "title": "Merujuk Data & Fakta ala Karya Ilmiah",
      "formula": "aufgrund / angesichts / anhand / mittels / ungeachtet + Genitiv | gemäß / zufolge + Dativ",
      "formulaReading": "aufgrund der aktuellen Datenlage • anhand eines konkreten Beispiels",
      "explanation": "Menggunakan preposisi presisi tinggi untuk menandai dasar bukti, metode, dan pertimbangan dalam tulisan ilmiah.",
      "examples": [
        {
          "jp": "Anhand der Messwerte lässt sich ein eindeutiger Trend nachweisen.",
          "reading": "/anˈhant deːɐ̯ ˈmɛsveːɐ̯tə/",
          "id": "Berdasarkan nilai pengukuran tersebut, tren yang jelas dapat dibuktikan."
        },
        {
          "jp": "Angesichts des Fachkräftemangels investieren Unternehmen verstärkt in Weiterbildung.",
          "reading": "/ˈanɡəzɪçts dɛs ˈfaxkʁɛftəˌmaŋl̩s/",
          "id": "Mengingat kelangkaan tenaga ahli, perusahaan berinvestasi lebih kuat pada pelatihan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Aufgrund dem Mangel an Zeit wurde der Termin verschoben.'; bentuk baku Jerman adalah 'Aufgrund des Mangels an Zeit wurde der Termin verschoben.' — 'aufgrund' dalam bahasa tulis baku menuntut kasus Genitiv ('des Mangels')."
  },
  "de-c1-u4-diskusi-goethe": {
    "headline": "Tulis Esai DAAD & Kolokium Tesis",
    "subtitle": "Siapkan kata kerja dan kata sifat akademik untuk memaparkan metodologi, mendalami topik riset, dan berdiskusi di kolokium master maupun doktoral.",
    "items": [
      {
        "symbol": "vertiefen",
        "reading": "/fɛɐ̯ˈtiːfn̩/",
        "meaning": "Memperdalam keilmuan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "vertiefen"
      },
      {
        "symbol": "untersuchen",
        "reading": "/ʊntɐˈzuːxn̩/",
        "meaning": "Meneliti / menginvestigasi",
        "mnemonic": "Kata Kerja level C1 bernuansa mengkaji — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "untersuchen"
      },
      {
        "symbol": "anstreben",
        "reading": "/ˈanʃtʁeːbn̩/",
        "meaning": "Mengupayakan / mengincar tujuan",
        "mnemonic": "Kata Kerja level C1 bernuansa menargetkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "anstreben"
      },
      {
        "symbol": "interdisziplinär",
        "reading": "/ɪntɐdɪstsipliˈnɛːɐ̯/",
        "meaning": "Interdisipliner",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Sifat level C1 bernuansa lintas disiplin — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "interdisziplinär"
      },
      {
        "symbol": "einschlägig",
        "reading": "/ˈaɪ̯nʃlɛːɡɪç/",
        "meaning": "Relevan langsung dengan bidangnya",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Sifat level C1 bernuansa relevan bidang — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "einschlägig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-004",
      "title": "Merujuk Data & Fakta ala Karya Ilmiah",
      "formula": "aufgrund / angesichts / anhand / mittels / ungeachtet + Genitiv | gemäß / zufolge + Dativ",
      "formulaReading": "aufgrund der aktuellen Datenlage • anhand eines konkreten Beispiels",
      "explanation": "Menggunakan preposisi presisi tinggi untuk menandai dasar bukti, metode, dan pertimbangan dalam tulisan ilmiah.",
      "examples": [
        {
          "jp": "Anhand der Messwerte lässt sich ein eindeutiger Trend nachweisen.",
          "reading": "/anˈhant deːɐ̯ ˈmɛsveːɐ̯tə/",
          "id": "Berdasarkan nilai pengukuran tersebut, tren yang jelas dapat dibuktikan."
        },
        {
          "jp": "Angesichts des Fachkräftemangels investieren Unternehmen verstärkt in Weiterbildung.",
          "reading": "/ˈanɡəzɪçts dɛs ˈfaxkʁɛftəˌmaŋl̩s/",
          "id": "Mengingat kelangkaan tenaga ahli, perusahaan berinvestasi lebih kuat pada pelatihan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Aufgrund dem Mangel an Zeit wurde der Termin verschoben.'; bentuk baku Jerman adalah 'Aufgrund des Mangels an Zeit wurde der Termin verschoben.' — 'aufgrund' dalam bahasa tulis baku menuntut kasus Genitiv ('des Mangels')."
  },
  "de-c1-u5-kosakata": {
    "headline": "Verba Analitis Esai & Jurnal Ilmiah",
    "subtitle": "Pelajari kata kerja analitis C1 untuk membahas persoalan mendalam, memperkuat tesis dengan bukti, memperjelas hubungan, merelatifkan klaim, dan merumuskan inti.",
    "items": [
      {
        "symbol": "erörtern",
        "reading": "/ɛɐ̯ˈʔœʁtɐn/",
        "meaning": "Membahas secara mendalam dari berbagai sisi",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Kata Kerja level C1 bernuansa membedah tuntas — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "erörtern"
      },
      {
        "symbol": "verdeutlichen",
        "reading": "/fɛɐ̯ˈdɔɪ̯tlɪçn̩/",
        "meaning": "Memperjelas / mengilustrasikan",
        "mnemonic": "Gabungan 'eu/äu' dibaca 'oi'. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "verdeutlichen"
      },
      {
        "symbol": "herausarbeiten",
        "reading": "/hɛˈʁaʊ̯sʔaʁˌbaɪ̯tn̩/",
        "meaning": "Mengungkap / merumuskan poin inti",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kata Kerja level C1 bernuansa mengekstrak poin — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "herausarbeiten"
      },
      {
        "symbol": "relativieren",
        "reading": "/ʁelatiˈviːʁən/",
        "meaning": "Merelatifkan / membatasi klaim",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level C1 bernuansa menempatkan proporsi — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "relativieren"
      },
      {
        "symbol": "untermauern",
        "reading": "/ʊntɐˈmaʊ̯ɐn/",
        "meaning": "Memperkuat argumen dengan bukti",
        "mnemonic": "Kata Kerja level C1 bernuansa memperkuat bukti — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "untermauern"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-005",
      "title": "Merangkai Argumen Cara, Konsesi & Syarat",
      "formula": "indem (cara) • insofern als (sejauh) • wenngleich (meski) • zumal (terlebih karena)",
      "formulaReading": "Man spart Energie, indem man Prozesse automatisiert.",
      "explanation": "Menghubungkan argumen kompleks dengan nuansa cara, batasan ruang lingkup, konsesi halus, dan penguatan alasan.",
      "examples": [
        {
          "jp": "Die Effizienz wurde gesteigert, indem veraltete Abläufe digitalisiert wurden.",
          "reading": "/ɪnˈdeːm fɛɐ̯ˈʔaltətə ˈaplɔɪ̯fə diɡitaliˈziːɐ̯t ˈvʊʁdn̩/",
          "id": "Efisiensi ditingkatkan dengan cara mendigitalisasi alur kerja yang usang."
        },
        {
          "jp": "Der Vorschlag ist überzeugend, zumal er keine zusätzlichen Kosten verursacht.",
          "reading": "/tsuˈmaːl eːɐ̯ ˈkaɪ̯nə ˈtsuːzɛtslɪçn̩ ˈkɔstn̩ fɛɐ̯ˈʔuːɐ̯zaxt/",
          "id": "Usulan itu meyakinkan, terlebih karena tidak menimbulkan biaya tambahan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Man verbessert sein Deutsch, indem man liest täglich.'; bentuk baku Jerman adalah 'Man verbessert sein Deutsch, indem man täglich liest.' — 'indem' membentuk Nebensatz sehingga kata kerja terkonjugasi 'liest' wajib di posisi paling akhir."
  },
  "de-c1-u5-tata-bahasa": {
    "headline": "Rangkai Argumen Cara, Konsesi & Syarat",
    "subtitle": "Kuasai kata penghubung argumen bernuansa ilmiah ('indem', 'zumal', 'wenngleich', 'obgleich', 'insofern als') untuk membangun paragraf esai C1 yang tajam.",
    "items": [
      {
        "symbol": "indem sie Anlagen modernisieren",
        "reading": "/ɪnˈdeːm ziː ˈanlaːɡn̩ modɛʁniˈziːʁən/",
        "meaning": "dengan cara memodernisasi fasilitas ('indem' = cara)",
        "mnemonic": "'indem' selalu menaruh kata kerja di akhir anak kalimat untuk menjelaskan cara atau mekanisme pencapaian klausa utama.",
        "speakText": "Unternehmen sparen Energie, indem sie veraltete Anlagen modernisieren.",
        "speakMode": "example"
      },
      {
        "symbol": "zumal er kaum Kosten verursacht",
        "reading": "/tsuˈmaːl eːɐ̯ kaʊ̯m ˈkɔstn̩ fɛɐ̯ˈʔuːɐ̯zaxt/",
        "meaning": "terlebih lagi karena nyaris tak makan biaya ('zumal')",
        "mnemonic": "Menambahkan alasan tambahan yang paling kuat dan menentukan di bagian akhir argumen.",
        "speakText": "Der Vorschlag überzeugt, zumal er kaum zusätzliche Kosten verursacht.",
        "speakMode": "example"
      },
      {
        "symbol": "wenngleich die Datenbasis schmal ist",
        "reading": "/vɛnˈɡlaɪ̯ç diː ˈdaːtn̩baːzɪs ʃmaːl ɪst/",
        "meaning": "meskipun basis datanya sempit ('wenngleich' formal)",
        "mnemonic": "Padanan resmi dari 'obwohl' dalam tulisan ilmiah untuk memberi catatan kritis yang berimbang terhadap suatu pujian.",
        "speakText": "Die Studie ist wegweisend, wenngleich ihre Datenbasis noch schmal ist.",
        "speakMode": "example"
      },
      {
        "symbol": "insofern als die Umsetzung lückenhaft blieb",
        "reading": "/ɪnzoˈfɛʁn als diː ˈʊmzɛtsʊŋ ˈlʏkn̩haft bliːp/",
        "meaning": "sejauh bahwa penerapannya tetap pincang ('insofern als')",
        "mnemonic": "Membatasi ruang lingkup keberlakuan suatu klaim hanya pada aspek tertentu (juga dapat dipisah menjadi 'insofern ..., als ...').",
        "speakText": "Die Kritik ist berechtigt, insofern als die Umsetzung lückenhaft blieb.",
        "speakMode": "example"
      },
      {
        "symbol": "Obgleich die Mehrheit zustimmte, ...",
        "reading": "/ɔpˈɡlaɪ̯ç diː ˈmeːɐ̯haɪ̯t ˈtsuːʃtɪmtə/",
        "meaning": "Meskipun mayoritas setuju, ... ('obgleich' konsesif)",
        "mnemonic": "Dapat mengawali kalimat dengan anak kalimat lebih dulu (verba sebelum koma), lalu langsung disusul verba klausa utama.",
        "speakText": "Obgleich die Mehrheit zustimmte, blieben erhebliche Zweifel bestehen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-005",
      "title": "Merangkai Argumen Cara, Konsesi & Syarat",
      "formula": "indem (cara) • insofern als (sejauh) • wenngleich (meski) • zumal (terlebih karena)",
      "formulaReading": "Man spart Energie, indem man Prozesse automatisiert.",
      "explanation": "Menghubungkan argumen kompleks dengan nuansa cara, batasan ruang lingkup, konsesi halus, dan penguatan alasan.",
      "examples": [
        {
          "jp": "Die Effizienz wurde gesteigert, indem veraltete Abläufe digitalisiert wurden.",
          "reading": "/ɪnˈdeːm fɛɐ̯ˈʔaltətə ˈaplɔɪ̯fə diɡitaliˈziːɐ̯t ˈvʊʁdn̩/",
          "id": "Efisiensi ditingkatkan dengan cara mendigitalisasi alur kerja yang usang."
        },
        {
          "jp": "Der Vorschlag ist überzeugend, zumal er keine zusätzlichen Kosten verursacht.",
          "reading": "/tsuˈmaːl eːɐ̯ ˈkaɪ̯nə ˈtsuːzɛtslɪçn̩ ˈkɔstn̩ fɛɐ̯ˈʔuːɐ̯zaxt/",
          "id": "Usulan itu meyakinkan, terlebih karena tidak menimbulkan biaya tambahan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Man verbessert sein Deutsch, indem man liest täglich.'; bentuk baku Jerman adalah 'Man verbessert sein Deutsch, indem man täglich liest.' — 'indem' membentuk Nebensatz sehingga kata kerja terkonjugasi 'liest' wajib di posisi paling akhir."
  },
  "de-c1-u5-diskusi-goethe": {
    "headline": "Kupas Argumen Kritis ala Seminar C1",
    "subtitle": "Lengkapi kosakata verba penjelas dan relasional untuk mengidentifikasi sebab-akibat, menangkal dampak buruk, dan merumuskan kritik terukur dalam seminar.",
    "items": [
      {
        "symbol": "nahelegen",
        "reading": "/ˈnaːəleːɡn̩/",
        "meaning": "Menyarankan / mengindikasikan kuat",
        "mnemonic": "Kata Kerja level C1 bernuansa menyiratkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "nahelegen"
      },
      {
        "symbol": "hervorrufen",
        "reading": "/hɛɐ̯ˈfoːɐ̯ʁuːfn̩/",
        "meaning": "Menimbulkan / memicu reaksi",
        "mnemonic": "Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "hervorrufen"
      },
      {
        "symbol": "entgegenwirken",
        "reading": "/ɛntˈɡeːɡn̩vɪʁkn̩/",
        "meaning": "Menangkal / mencegah dampak buruk",
        "mnemonic": "Kata Kerja level C1 bernuansa + Dat — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "entgegenwirken"
      },
      {
        "symbol": "voraussetzen",
        "reading": "/foˈʁaʊ̯szɛtsn̩/",
        "meaning": "Mensyaratkan / mengasumsikan",
        "mnemonic": "Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "voraussetzen"
      },
      {
        "symbol": "zugrunde liegen",
        "reading": "/tsuˈɡʁʊndə ˈliːɡn̩/",
        "meaning": "Menjadi dasar dari sesuatu",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level C1 bernuansa + Dat — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "zugrunde liegen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-005",
      "title": "Merangkai Argumen Cara, Konsesi & Syarat",
      "formula": "indem (cara) • insofern als (sejauh) • wenngleich (meski) • zumal (terlebih karena)",
      "formulaReading": "Man spart Energie, indem man Prozesse automatisiert.",
      "explanation": "Menghubungkan argumen kompleks dengan nuansa cara, batasan ruang lingkup, konsesi halus, dan penguatan alasan.",
      "examples": [
        {
          "jp": "Die Effizienz wurde gesteigert, indem veraltete Abläufe digitalisiert wurden.",
          "reading": "/ɪnˈdeːm fɛɐ̯ˈʔaltətə ˈaplɔɪ̯fə diɡitaliˈziːɐ̯t ˈvʊʁdn̩/",
          "id": "Efisiensi ditingkatkan dengan cara mendigitalisasi alur kerja yang usang."
        },
        {
          "jp": "Der Vorschlag ist überzeugend, zumal er keine zusätzlichen Kosten verursacht.",
          "reading": "/tsuˈmaːl eːɐ̯ ˈkaɪ̯nə ˈtsuːzɛtslɪçn̩ ˈkɔstn̩ fɛɐ̯ˈʔuːɐ̯zaxt/",
          "id": "Usulan itu meyakinkan, terlebih karena tidak menimbulkan biaya tambahan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Man verbessert sein Deutsch, indem man liest täglich.'; bentuk baku Jerman adalah 'Man verbessert sein Deutsch, indem man täglich liest.' — 'indem' membentuk Nebensatz sehingga kata kerja terkonjugasi 'liest' wajib di posisi paling akhir."
  },
  "de-c1-u6-kosakata": {
    "headline": "Idiom Tajam Media, Direksi & Diplomasi",
    "subtitle": "Kuasai idiom resmi dari media dan rapat direksi Jerman untuk menyatakan faktor penentu, sambutan positif, keterlibatan berbobot, hingga pencapaian unggul.",
    "items": [
      {
        "symbol": "auf fruchtbaren Boden fallen",
        "reading": "/aʊ̯f ˈfʁʊxtbaːʁən ˈboːdn̩ ˈfalən/",
        "meaning": "Disambut positif dan membuahkan hasil",
        "mnemonic": "Ungkapan level C1 bernuansa disambut baik — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "auf fruchtbaren Boden fallen"
      },
      {
        "symbol": "ins Gewicht fallen",
        "reading": "/ɪns ɡəˈvɪçt ˈfalən/",
        "meaning": "Berbobot / sangat menentukan",
        "mnemonic": "Ungkapan level C1 bernuansa berpengaruh besar — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "ins Gewicht fallen"
      },
      {
        "symbol": "den Ausschlag geben",
        "reading": "/deːn ˈaʊ̯sʃlaːk ˈɡeːbn̩/",
        "meaning": "Menjadi faktor penentu keputusan",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Ungkapan level C1 bernuansa penentu akhir — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "den Ausschlag geben"
      },
      {
        "symbol": "auf der Strecke bleiben",
        "reading": "/aʊ̯f deːɐ̯ ˈʃtʁɛkə ˈblaɪ̯bn̩/",
        "meaning": "Tertinggal / terkorbankan dalam proses",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan/kolokasi autentik level C1 untuk memperkaya argumen tulisan maupun presentasi Goethe C1.",
        "speakText": "auf der Strecke bleiben"
      },
      {
        "symbol": "in den Schatten stellen",
        "reading": "/ɪn deːn ˈʃatn̩ ˈʃtɛlən/",
        "meaning": "Mengungguli jauh hingga membayangi",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Ungkapan level C1 bernuansa melampaui jauh — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "in den Schatten stellen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-006",
      "title": "Menyatakan Aksi Tuntas & Dugaan Masa Lalu",
      "formula": "[Subjekt] + werden (Posisi 2) + ... + [Partizip II] + [haben / sein di Akhir]",
      "formulaReading": "Bis Ende des Jahres werden wir das Modul abgeschlossen haben.",
      "explanation": "Menyatakan tindakan yang akan sudah tuntas pada titik waktu depan, atau dugaan kuat tentang kejadian masa lampau.",
      "examples": [
        {
          "jp": "Bis nächsten Monat wird das Team die Migration vollständig abgeschlossen haben.",
          "reading": "/vɪʁt das tiːm diː miɡʁaˈtsi̯oːn ˈapɡəʃlɔsn̩ ˈhaːbn̩/",
          "id": "Menjelang bulan depan, tim akan telah merampungkan migrasi sepenuhnya."
        },
        {
          "jp": "Er wird den Zug wohl verpasst haben.",
          "reading": "/eːɐ̯ vɪʁt deːn tsuːk voːl fɛɐ̯ˈpast ˈhaːbn̩/",
          "id": "Dia kemungkinan besar tadi ketinggalan kereta."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Bis morgen werde ich den Bericht geschrieben.'; bentuk baku Jerman adalah 'Bis morgen werde ich den Bericht geschrieben haben.' — Futur II wajib ditutup oleh kata bantu Infinitiv 'haben' atau 'sein' setelah Partizip II."
  },
  "de-c1-u6-tata-bahasa": {
    "headline": "Nyatakan Aksi Tuntas & Dugaan Masa Lalu",
    "subtitle": "Pahami cara memakai 'werden + Partizip II + haben/sein' untuk memproyeksikan pekerjaan yang akan selesai serta mengungkapkan dugaan kuat tentang kejadian lampau.",
    "items": [
      {
        "symbol": "werden abgeschlossen haben",
        "reading": "/ˈveːɐ̯dn̩ ˈapɡəʃlɔsn̩ ˈhaːbn̩/",
        "meaning": "akan sudah menyelesaikan (proyeksi masa depan)",
        "mnemonic": "Dipakai bersama penanda tenggat 'bis ...' untuk menyatakan tindakan yang sudah tuntas pada titik waktu tersebut.",
        "speakText": "Bis zum Jahresende werden wir die Umstrukturierung abgeschlossen haben.",
        "speakMode": "example"
      },
      {
        "symbol": "wird wohl gelesen haben",
        "reading": "/vɪʁt voːl ɡəˈleːzn̩ ˈhaːbn̩/",
        "meaning": "pasti / kemungkinan besar sudah membaca (dugaan lampau)",
        "mnemonic": "Dengan partikel penegas 'wohl' atau 'sicher', bentuk ini menyatakan dugaan kuat tentang peristiwa yang sudah terjadi.",
        "speakText": "Der Minister wird den Bericht wohl bereits gelesen haben.",
        "speakMode": "example"
      },
      {
        "symbol": "wird angekommen sein",
        "reading": "/vɪʁt ˈanɡəkɔmən zaɪ̯n/",
        "meaning": "akan sudah tiba (kata kerja gerak pakai 'sein')",
        "mnemonic": "Untuk kata kerja perpindahan tempat atau perubahan kondisi ('ankommen', 'entstehen', 'fahren'), penutupnya wajib 'sein'.",
        "speakText": "Bis morgen Mittag wird die Delegation sicher in Brüssel angekommen sein.",
        "speakMode": "example"
      },
      {
        "symbol": "werden geprüft worden sein",
        "reading": "/ˈveːɐ̯dn̩ ɡəˈpʁyːft ˈvɔʁdn̩ zaɪ̯n/",
        "meaning": "akan sudah selesai diperiksa (pasif tuntas)",
        "mnemonic": "Kalimat pasif proyeksi tuntas selalu ditutup dengan urutan 'Partizip II + worden sein'.",
        "speakText": "Bis zum Beginn der Konferenz werden alle Anträge geprüft worden sein.",
        "speakMode": "example"
      },
      {
        "symbol": "wird entstanden sein",
        "reading": "/vɪʁt ɛntˈʃtandn̩ zaɪ̯n/",
        "meaning": "kemungkinan besar muncul / timbul (dugaan lampau)",
        "mnemonic": "Verba perubahan keadaan seperti 'entstehen' menuntut penutup 'sein', sering dipadukan dengan keterangan waktu lampau 'damals'.",
        "speakText": "Der Konflikt wird damals wohl aus einem Missverständnis entstanden sein.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-006",
      "title": "Menyatakan Aksi Tuntas & Dugaan Masa Lalu",
      "formula": "[Subjekt] + werden (Posisi 2) + ... + [Partizip II] + [haben / sein di Akhir]",
      "formulaReading": "Bis Ende des Jahres werden wir das Modul abgeschlossen haben.",
      "explanation": "Menyatakan tindakan yang akan sudah tuntas pada titik waktu depan, atau dugaan kuat tentang kejadian masa lampau.",
      "examples": [
        {
          "jp": "Bis nächsten Monat wird das Team die Migration vollständig abgeschlossen haben.",
          "reading": "/vɪʁt das tiːm diː miɡʁaˈtsi̯oːn ˈapɡəʃlɔsn̩ ˈhaːbn̩/",
          "id": "Menjelang bulan depan, tim akan telah merampungkan migrasi sepenuhnya."
        },
        {
          "jp": "Er wird den Zug wohl verpasst haben.",
          "reading": "/eːɐ̯ vɪʁt deːn tsuːk voːl fɛɐ̯ˈpast ˈhaːbn̩/",
          "id": "Dia kemungkinan besar tadi ketinggalan kereta."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Bis morgen werde ich den Bericht geschrieben.'; bentuk baku Jerman adalah 'Bis morgen werde ich den Bericht geschrieben haben.' — Futur II wajib ditutup oleh kata bantu Infinitiv 'haben' atau 'sein' setelah Partizip II."
  },
  "de-c1-u6-diskusi-goethe": {
    "headline": "Debat Media dengan Idiom & Proyeksi C1",
    "subtitle": "Siapkan idiom penyeimbang dan kolokasi kolom opini Jerman untuk berdebat kritis tentang diplomasi, strategi bisnis, dan kebijakan publik.",
    "items": [
      {
        "symbol": "in Einklang bringen",
        "reading": "/ɪn ˈaɪ̯nklaŋ ˈbʁɪŋən/",
        "meaning": "Menyelaraskan dua kepentingan berbeda",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan/kolokasi autentik level C1 untuk memperkaya argumen tulisan maupun presentasi Goethe C1.",
        "speakText": "in Einklang bringen"
      },
      {
        "symbol": "zur Geltung kommen",
        "reading": "/tsuːɐ̯ ˈɡɛltʊŋ ˈkɔmən/",
        "meaning": "Tampil menonjol / berfungsi maksimal",
        "mnemonic": "Huruf 'z' diucapkan tajam 'ts'. Ungkapan/kolokasi autentik level C1 untuk memperkaya argumen tulisan maupun presentasi Goethe C1.",
        "speakText": "zur Geltung kommen"
      },
      {
        "symbol": "einen Nerv treffen",
        "reading": "/ˈaɪ̯nən nɛʁf ˈtʁɛfn̩/",
        "meaning": "Menyentuh persoalan yang sangat peka",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan level C1 bernuansa menyentuh isu — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "einen Nerv treffen"
      },
      {
        "symbol": "den Grundstein legen",
        "reading": "/deːn ˈɡʁʊntʃtaɪ̯n ˈleːɡn̩/",
        "meaning": "Meletakkan batu pertama / fondasi",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan/kolokasi autentik level C1 untuk memperkaya argumen tulisan maupun presentasi Goethe C1.",
        "speakText": "den Grundstein legen"
      },
      {
        "symbol": "auf wackeligen Beinen stehen",
        "reading": "/aʊ̯f ˈvakəlɪɡn̩ ˈbaɪ̯nən ˈʃteːən/",
        "meaning": "Berdiri di atas dasar yang lemah",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan level C1 bernuansa rapuh — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "auf wackeligen Beinen stehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-006",
      "title": "Menyatakan Aksi Tuntas & Dugaan Masa Lalu",
      "formula": "[Subjekt] + werden (Posisi 2) + ... + [Partizip II] + [haben / sein di Akhir]",
      "formulaReading": "Bis Ende des Jahres werden wir das Modul abgeschlossen haben.",
      "explanation": "Menyatakan tindakan yang akan sudah tuntas pada titik waktu depan, atau dugaan kuat tentang kejadian masa lampau.",
      "examples": [
        {
          "jp": "Bis nächsten Monat wird das Team die Migration vollständig abgeschlossen haben.",
          "reading": "/vɪʁt das tiːm diː miɡʁaˈtsi̯oːn ˈapɡəʃlɔsn̩ ˈhaːbn̩/",
          "id": "Menjelang bulan depan, tim akan telah merampungkan migrasi sepenuhnya."
        },
        {
          "jp": "Er wird den Zug wohl verpasst haben.",
          "reading": "/eːɐ̯ vɪʁt deːn tsuːk voːl fɛɐ̯ˈpast ˈhaːbn̩/",
          "id": "Dia kemungkinan besar tadi ketinggalan kereta."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Bis morgen werde ich den Bericht geschrieben.'; bentuk baku Jerman adalah 'Bis morgen werde ich den Bericht geschrieben haben.' — Futur II wajib ditutup oleh kata bantu Infinitiv 'haben' atau 'sein' setelah Partizip II."
  },
  "de-c1-u7-kosakata": {
    "headline": "Kolokasi Baku Jurnal & Penulisan Riset",
    "subtitle": "Pelajari pasangan kata kerja dan nomina baku dalam karya ilmiah Jerman untuk mengajukan tesis, mengemukakan bukti, menjalankan studi, dan menarik kesimpulan.",
    "items": [
      {
        "symbol": "eine These aufstellen",
        "reading": "/ˈaɪ̯nə ˈteːzə ˈaʊ̯fʃtɛlən/",
        "meaning": "Mengajukan tesis / hipotesis",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan/kolokasi autentik level C1 untuk memperkaya argumen tulisan maupun presentasi Goethe C1.",
        "speakText": "eine These aufstellen"
      },
      {
        "symbol": "einen Beleg anführen",
        "reading": "/ˈaɪ̯nən bəˈleːk ˈanfyːʁən/",
        "meaning": "Mengemukakan bukti pendukung",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Ungkapan level C1 bernuansa mengutip bukti — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "einen Beleg anführen"
      },
      {
        "symbol": "eine Studie durchführen",
        "reading": "/ˈaɪ̯nə ˈʃtuːdi̯ə ˈdʊʁçfyːʁən/",
        "meaning": "Melaksanakan sebuah studi",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Ungkapan level C1 bernuansa riset — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "eine Studie durchführen"
      },
      {
        "symbol": "Daten auswerten",
        "reading": "/ˈdaːtn̩ ˈaʊ̯sveːɐ̯tn̩/",
        "meaning": "Mengevaluasi / mengolah data",
        "mnemonic": "Ungkapan level C1 bernuansa analisis data — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "Daten auswerten"
      },
      {
        "symbol": "Schlüsse ziehen aus",
        "reading": "/ˈʃlʏsə ˈtsiːən aʊ̯s/",
        "meaning": "Menarik kesimpulan dari",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Ungkapan level C1 bernuansa menyimpulkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "Schlüsse ziehen aus"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-007",
      "title": "Mengelola Penunjuk Klausa Subjek & Objek",
      "formula": "Dass [Klausa], + [Verb] ... | Wir achten darauf, dass ... | Es ist erfreulich, dass ...",
      "formulaReading": "Es fällt auf, dass die Beteiligung gestiegen ist.",
      "explanation": "Menggunakan seluruh anak kalimat sebagai subjek/objek dengan pengelolaan kata penunjuk (Korrelat) 'es' atau 'da(r)-' yang akurat.",
      "examples": [
        {
          "jp": "Dass die Ergebnisse reproduzierbar sind, spricht für die hohe Qualität der Studie.",
          "reading": "/das diː ɛɐ̯ˈɡeːpnɪsə ʁepʁoduˈtsiːɐ̯baːɐ̯ zɪnt/",
          "id": "Bahwa hasil-hasilnya dapat direplikasi menunjukkan kualitas tinggi studi tersebut."
        },
        {
          "jp": "Wir weisen ausdrücklich darauf hin, dass die Frist am Freitag endet.",
          "reading": "/viːɐ̯ ˈvaɪ̯zn̩ ˈaʊ̯sdʁʏklɪç daˈʁaʊ̯f hɪn/",
          "id": "Kami menegaskan secara eksplisit bahwa tenggat waktu berakhir pada hari Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Dass er rechtzeitig kommt, es ist sehr wichtig.'; bentuk baku Jerman adalah 'Dass er rechtzeitig kommt, ist sehr wichtig.' — Ketika klausa subjek 'Dass...' sudah mengisi Posisi 1, korrelat 'es' harus dihapus dan langsung diikuti kata kerja 'ist'."
  },
  "de-c1-u7-tata-bahasa": {
    "headline": "Kelola Penunjuk Klausa Subjek & Objek",
    "subtitle": "Kuasai aturan penempatan dan penghapusan kata penunjuk 'es' saat anak kalimat subjek berada di depan atau belakang, serta padanan 'da(r)-' sebelum klausa objek.",
    "items": [
      {
        "symbol": "Es ist bemerkenswert, dass ...",
        "reading": "/ɛs ɪst bəˈmɛʁkn̩sveːɐ̯t das/",
        "meaning": "Patut dicatat bahwa ... ('es' penunjuk di posisi 1)",
        "mnemonic": "Saat anak kalimat subjek ('dass ...') berdiri di bagian belakang, kata 'Es' mengisi posisi pertama sebelum kata kerja.",
        "speakText": "Es ist bemerkenswert, dass die Studie neue Zusammenhänge aufzeigt.",
        "speakMode": "example"
      },
      {
        "symbol": "Dass ..., steht außer Zweifel.",
        "reading": "/das ʃteːt ˈaʊ̯sɐ ˈtsvaɪ̯fl̩/",
        "meaning": "Bahwa ..., berada di luar keraguan (tanpa 'es')",
        "mnemonic": "Aturan wajib C1: ketika anak kalimat subjek menempati posisi pertama, langsung diikuti kata kerja ('steht') — DILARANG menambah 'es'.",
        "speakText": "Dass die Daten sauber ausgewertet wurden, steht außer Zweifel.",
        "speakMode": "example"
      },
      {
        "symbol": "achtet darauf, dass ...",
        "reading": "/ˈaxtət daˈʁaʊ̯f das/",
        "meaning": "memperhatikan agar ... ('achten auf' → 'darauf')",
        "mnemonic": "Kata kerja berpasangan preposisi 'auf' memakai kata penunjuk 'darauf' di klausa utama sebelum anak kalimat 'dass ...'.",
        "speakText": "Die Gutachterin achtet streng darauf, dass alle Quellen zitiert werden.",
        "speakMode": "example"
      },
      {
        "symbol": "hängt davon ab, wie ...",
        "reading": "/hɛŋt daˈfɔn ap viː/",
        "meaning": "bergantung pada bagaimana ... ('abhängen von' → 'davon')",
        "mnemonic": "'abhängen von' menuntut kata penunjuk 'davon' tepat sebelum klausa tanya tidak langsung 'wie ...' atau 'ob ...'.",
        "speakText": "Die Aussagekraft hängt maßgeblich davon ab, wie die Stichprobe gewählt wurde.",
        "speakMode": "example"
      },
      {
        "symbol": "trägt dazu bei, ... zu verstehen",
        "reading": "/tʁɛːkt daˈtsuː baɪ̯/",
        "meaning": "berkontribusi membantu memahami ('beitragen zu' → 'dazu')",
        "mnemonic": "Setiap kata kerja dengan preposisi 'zu' (termasuk 'beitragen zu') memakai penunjuk 'dazu' sebelum klausa infinitif.",
        "speakText": "Diese Entdeckung trägt entscheidend dazu bei, das Phänomen zu verstehen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-007",
      "title": "Mengelola Penunjuk Klausa Subjek & Objek",
      "formula": "Dass [Klausa], + [Verb] ... | Wir achten darauf, dass ... | Es ist erfreulich, dass ...",
      "formulaReading": "Es fällt auf, dass die Beteiligung gestiegen ist.",
      "explanation": "Menggunakan seluruh anak kalimat sebagai subjek/objek dengan pengelolaan kata penunjuk (Korrelat) 'es' atau 'da(r)-' yang akurat.",
      "examples": [
        {
          "jp": "Dass die Ergebnisse reproduzierbar sind, spricht für die hohe Qualität der Studie.",
          "reading": "/das diː ɛɐ̯ˈɡeːpnɪsə ʁepʁoduˈtsiːɐ̯baːɐ̯ zɪnt/",
          "id": "Bahwa hasil-hasilnya dapat direplikasi menunjukkan kualitas tinggi studi tersebut."
        },
        {
          "jp": "Wir weisen ausdrücklich darauf hin, dass die Frist am Freitag endet.",
          "reading": "/viːɐ̯ ˈvaɪ̯zn̩ ˈaʊ̯sdʁʏklɪç daˈʁaʊ̯f hɪn/",
          "id": "Kami menegaskan secara eksplisit bahwa tenggat waktu berakhir pada hari Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Dass er rechtzeitig kommt, es ist sehr wichtig.'; bentuk baku Jerman adalah 'Dass er rechtzeitig kommt, ist sehr wichtig.' — Ketika klausa subjek 'Dass...' sudah mengisi Posisi 1, korrelat 'es' harus dihapus dan langsung diikuti kata kerja 'ist'."
  },
  "de-c1-u7-diskusi-goethe": {
    "headline": "Susun Argumen Riset & Rujukan Terarah",
    "subtitle": "Latih ungkapan akademik pembuka klausa serta kolokasi diskusi metodologi agar tulisan dan presentasi risetmu runtut dan berbobot.",
    "items": [
      {
        "symbol": "Maßstäbe setzen",
        "reading": "/ˈmaːsʃtɛːbə ˈzɛtsn̩/",
        "meaning": "Menetapkan tolok ukur baru",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Ungkapan level C1 bernuansa standar baru — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "Maßstäbe setzen"
      },
      {
        "symbol": "Bedenken äußern",
        "reading": "/bəˈdɛŋkn̩ ˈɔɪ̯sɐn/",
        "meaning": "Mengutarakan kekhawatiran",
        "mnemonic": "Huruf 'ß' selalu dibaca 's' tajam (bukan 'b'). Ungkapan/kolokasi autentik level C1 untuk memperkaya argumen tulisan maupun presentasi Goethe C1.",
        "speakText": "Bedenken äußern"
      },
      {
        "symbol": "im Mittelpunkt stehen",
        "reading": "/ɪm ˈmɪtl̩pʊŋkt ˈʃteːən/",
        "meaning": "Menjadi pusat perhatian",
        "mnemonic": "Ungkapan level C1 bernuansa pusat bahasan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "im Mittelpunkt stehen"
      },
      {
        "symbol": "einen Vergleich ziehen",
        "reading": "/ˈaɪ̯nən fɛɐ̯ˈɡlaɪ̯ç ˈtsiːən/",
        "meaning": "Membuat perbandingan",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Ungkapan level C1 bernuansa membandingkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "einen Vergleich ziehen"
      },
      {
        "symbol": "in Betracht kommen",
        "reading": "/ɪn bəˈtʁaxt ˈkɔmən/",
        "meaning": "Dapat dipertimbangkan",
        "mnemonic": "Ungkapan level C1 bernuansa layak dipertimbangkan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "in Betracht kommen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-007",
      "title": "Mengelola Penunjuk Klausa Subjek & Objek",
      "formula": "Dass [Klausa], + [Verb] ... | Wir achten darauf, dass ... | Es ist erfreulich, dass ...",
      "formulaReading": "Es fällt auf, dass die Beteiligung gestiegen ist.",
      "explanation": "Menggunakan seluruh anak kalimat sebagai subjek/objek dengan pengelolaan kata penunjuk (Korrelat) 'es' atau 'da(r)-' yang akurat.",
      "examples": [
        {
          "jp": "Dass die Ergebnisse reproduzierbar sind, spricht für die hohe Qualität der Studie.",
          "reading": "/das diː ɛɐ̯ˈɡeːpnɪsə ʁepʁoduˈtsiːɐ̯baːɐ̯ zɪnt/",
          "id": "Bahwa hasil-hasilnya dapat direplikasi menunjukkan kualitas tinggi studi tersebut."
        },
        {
          "jp": "Wir weisen ausdrücklich darauf hin, dass die Frist am Freitag endet.",
          "reading": "/viːɐ̯ ˈvaɪ̯zn̩ ˈaʊ̯sdʁʏklɪç daˈʁaʊ̯f hɪn/",
          "id": "Kami menegaskan secara eksplisit bahwa tenggat waktu berakhir pada hari Jumat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Dass er rechtzeitig kommt, es ist sehr wichtig.'; bentuk baku Jerman adalah 'Dass er rechtzeitig kommt, ist sehr wichtig.' — Ketika klausa subjek 'Dass...' sudah mengisi Posisi 1, korrelat 'es' harus dihapus dan langsung diikuti kata kerja 'ist'."
  },
  "de-c1-u8-kosakata": {
    "headline": "Istilah Metodologi Riset & Validitas",
    "subtitle": "Kuasai istilah inti metodologi riset seperti sampel penelitian, studi jangka panjang, hubungan sebab-akibat, daya bukti temuan, dan pendekatan kerja.",
    "items": [
      {
        "symbol": "die Stichprobe",
        "reading": "/diː ˈʃtɪçpʁoːbə/",
        "meaning": "Sampel penelitian",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Stichprobe"
      },
      {
        "symbol": "die Aussagekraft",
        "reading": "/diː ˈaʊ̯szaːɡəkʁaft/",
        "meaning": "Daya bukti / signifikansi data",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Aussagekraft"
      },
      {
        "symbol": "die Langzeitstudie",
        "reading": "/diː ˈlaŋtsaɪ̯tˌʃtuːdi̯ə/",
        "meaning": "Studi jangka panjang",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Langzeitstudie"
      },
      {
        "symbol": "die Herangehensweise",
        "reading": "/diː hɛˈʁanɡeːənsˌvaɪ̯zə/",
        "meaning": "Pendekatan / metodologi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Ingat diftong 'ei' selalu dibaca 'ai'.",
        "speakText": "die Herangehensweise"
      },
      {
        "symbol": "die Kausalität",
        "reading": "/diː kaʊ̯zaliˈtɛːt/",
        "meaning": "Hubungan sebab-akibat",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Kausalität"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-008",
      "title": "Merakit Kata Majemuk & Akhiran Ilmiah C1",
      "formula": "Komposita: [Penentu] + (Fugen-s) + [Kata Inti (menentukan gender!)] | Adjektiv: -bar, -fähig, -reich, -arm",
      "formulaReading": "die Wettbewerbsfähigkeit (/ˈvɛtbəvɛʁpsˌfɛːɪçkaɪ̯t/) • zukunftsfähig",
      "explanation": "Membedah dan membentuk kata majemuk panjang khas bahasa Jerman serta sufiks derivasi untuk memperkaya kosakata C1.",
      "examples": [
        {
          "jp": "Die Nachhaltigkeitsstrategie des Unternehmens gilt als zukunftsweisend.",
          "reading": "/diː ˈnaːxhaltɪçkaɪ̯tsˌʃtʁateɡiː/",
          "id": "Strategi keberlanjutan perusahaan tersebut dinilai visioner."
        },
        {
          "jp": "Ein datenschutzkonformes System ist für Kliniken unverzichtbar.",
          "reading": "/ˈdaːtn̩ʃʊtskɔnˌfɔʁməs zʏsˈteːm/",
          "id": "Sistem yang patuh perlindungan data mutlak diperlukan bagi klinik."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Arbeitsbedingungen-Vertrag (tidak alami)'; bentuk baku Jerman adalah 'Der Arbeitsvertrag / die Arbeitsbedingungen' — Bahasa Jerman menggabungkan kata benda langsung menjadi satu kata utuh; gender selalu mengikuti kata paling akhir."
  },
  "de-c1-u8-tata-bahasa": {
    "headline": "Rakit Kata Majemuk & Akhiran Ilmiah C1",
    "subtitle": "Pahami kaidah huruf sambung '-s-' di antara kata benda majemuk, penentuan artikel menurut kata terakhir, serta makna produktif akhiran '-keit', '-fähig', '-los', dan awalan 'miss-'.",
    "items": [
      {
        "symbol": "das Forschungsergebnis",
        "reading": "/das ˈfɔʁʃʊŋsʔɛɐ̯ˌɡeːpnɪs/",
        "meaning": "hasil penelitian (Fugen-s setelah '-ung' + 'das Ergebnis')",
        "mnemonic": "Kata benda berakhiran '-ung', '-heit', atau '-keit' selalu menyisipkan bunyi sambung '-s-' dan memakai artikel dari kata paling belakang ('das Ergebnis').",
        "speakText": "Das neue Forschungsergebnis überzeugt die gesamte Fachwelt.",
        "speakMode": "example"
      },
      {
        "symbol": "die Nachhaltigkeit",
        "reading": "/diː ˈnaːxhaltɪçkaɪ̯t/",
        "meaning": "keberlanjutan (akhiran '-keit' selalu feminin 'die')",
        "mnemonic": "Kata sifat berakhiran '-ig', '-lich', '-bar', atau '-sam' membentuk kata benda feminin berartikel 'die' dengan akhiran '-keit'.",
        "speakText": "Nachhaltigkeit spielt in der modernen Wirtschaftspolitik eine Hauptrolle.",
        "speakMode": "example"
      },
      {
        "symbol": "wettbewerbsfähig",
        "reading": "/ˈvɛtbəvɛʁpsˌfɛːɪç/",
        "meaning": "mampu bersaing / berdaya saing (akhiran '-fähig')",
        "mnemonic": "Gabungan nomina + '-fähig' membentuk kata sifat produktif bermakna 'mampu / layak untuk ...', sering disertai huruf sambung '-s-'.",
        "speakText": "Durch moderne Forschung bleibt der Standort international wettbewerbsfähig.",
        "speakMode": "example"
      },
      {
        "symbol": "das Missverständnis",
        "reading": "/das ˈmɪsfɛɐ̯ˌʃtɛntnɪs/",
        "meaning": "kesalahpahaman (awalan 'miss-' = gagal/keliru)",
        "mnemonic": "Awalan 'miss-' menandakan sesuatu yang keliru atau meleset, berbeda dari 'un-' yang menyatakan ketiadaan.",
        "speakText": "Ein solches Missverständnis lässt sich durch offene Kommunikation vermeiden.",
        "speakMode": "example"
      },
      {
        "symbol": "ergebnislos",
        "reading": "/ɛɐ̯ˈɡeːpnɪsloːs/",
        "meaning": "tanpa hasil ('-los' menggantikan 'ohne ...')",
        "mnemonic": "Akhiran '-los' memadatkan frasa 'ohne ...' secara ringkas, misalnya 'ergebnislos' (tanpa hasil) dan 'lückenlos' (tanpa celah).",
        "speakText": "Die ersten Verhandlungen blieben zunächst leider ergebnislos.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-008",
      "title": "Merakit Kata Majemuk & Akhiran Ilmiah C1",
      "formula": "Komposita: [Penentu] + (Fugen-s) + [Kata Inti (menentukan gender!)] | Adjektiv: -bar, -fähig, -reich, -arm",
      "formulaReading": "die Wettbewerbsfähigkeit (/ˈvɛtbəvɛʁpsˌfɛːɪçkaɪ̯t/) • zukunftsfähig",
      "explanation": "Membedah dan membentuk kata majemuk panjang khas bahasa Jerman serta sufiks derivasi untuk memperkaya kosakata C1.",
      "examples": [
        {
          "jp": "Die Nachhaltigkeitsstrategie des Unternehmens gilt als zukunftsweisend.",
          "reading": "/diː ˈnaːxhaltɪçkaɪ̯tsˌʃtʁateɡiː/",
          "id": "Strategi keberlanjutan perusahaan tersebut dinilai visioner."
        },
        {
          "jp": "Ein datenschutzkonformes System ist für Kliniken unverzichtbar.",
          "reading": "/ˈdaːtn̩ʃʊtskɔnˌfɔʁməs zʏsˈteːm/",
          "id": "Sistem yang patuh perlindungan data mutlak diperlukan bagi klinik."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Arbeitsbedingungen-Vertrag (tidak alami)'; bentuk baku Jerman adalah 'Der Arbeitsvertrag / die Arbeitsbedingungen' — Bahasa Jerman menggabungkan kata benda langsung menjadi satu kata utuh; gender selalu mengikuti kata paling akhir."
  },
  "de-c1-u8-diskusi-goethe": {
    "headline": "Evaluasi Validitas Riset & Sintesis Data",
    "subtitle": "Kuasai kata sifat dan kata kerja evaluatif C1 untuk menilai keterwakilan sampel, dokumentasi tanpa celah, serta batas penerapan hasil studi.",
    "items": [
      {
        "symbol": "empirisch",
        "reading": "/ɛmˈpiːʁɪʃ/",
        "meaning": "Empiris",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Kata Sifat level C1 bernuansa berbasis pengamatan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "empirisch"
      },
      {
        "symbol": "belastbar",
        "reading": "/bəˈlastbaːɐ̯/",
        "meaning": "Kuat / dapat dipertanggungjawabkan",
        "mnemonic": "Kata Sifat level C1 bernuansa data kuat — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "belastbar"
      },
      {
        "symbol": "signifikant",
        "reading": "/zɪɡnifiˈkant/",
        "meaning": "Signifikan secara statistik",
        "mnemonic": "Kata Sifat level C1 bernuansa bermakna — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "signifikant"
      },
      {
        "symbol": "übertragbar",
        "reading": "/yːbɐˈtʁaːkbaːɐ̯/",
        "meaning": "Dapat diterapkan pada konteks lain",
        "mnemonic": "Latih vokal 'ü': bibir bulat 'u', ucapkan 'i'. Kata Sifat level C1 bernuansa generalisasi — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "übertragbar"
      },
      {
        "symbol": "verifizieren",
        "reading": "/veʁifiˈtsiːʁən/",
        "meaning": "Memverifikasi kebenaran",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level C1 bernuansa membuktikan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "verifizieren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-008",
      "title": "Merakit Kata Majemuk & Akhiran Ilmiah C1",
      "formula": "Komposita: [Penentu] + (Fugen-s) + [Kata Inti (menentukan gender!)] | Adjektiv: -bar, -fähig, -reich, -arm",
      "formulaReading": "die Wettbewerbsfähigkeit (/ˈvɛtbəvɛʁpsˌfɛːɪçkaɪ̯t/) • zukunftsfähig",
      "explanation": "Membedah dan membentuk kata majemuk panjang khas bahasa Jerman serta sufiks derivasi untuk memperkaya kosakata C1.",
      "examples": [
        {
          "jp": "Die Nachhaltigkeitsstrategie des Unternehmens gilt als zukunftsweisend.",
          "reading": "/diː ˈnaːxhaltɪçkaɪ̯tsˌʃtʁateɡiː/",
          "id": "Strategi keberlanjutan perusahaan tersebut dinilai visioner."
        },
        {
          "jp": "Ein datenschutzkonformes System ist für Kliniken unverzichtbar.",
          "reading": "/ˈdaːtn̩ʃʊtskɔnˌfɔʁməs zʏsˈteːm/",
          "id": "Sistem yang patuh perlindungan data mutlak diperlukan bagi klinik."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Arbeitsbedingungen-Vertrag (tidak alami)'; bentuk baku Jerman adalah 'Der Arbeitsvertrag / die Arbeitsbedingungen' — Bahasa Jerman menggabungkan kata benda langsung menjadi satu kata utuh; gender selalu mengikuti kata paling akhir."
  },
  "de-c1-u9-kosakata": {
    "headline": "Wacana Seni, Sejarah & Humaniora C1",
    "subtitle": "Pelajari kosakata humaniora Goethe C1 mulai dari Abad Pencerahan, warisan budaya, aliran seni dan pemikiran, estetika, hingga era sejarah.",
    "items": [
      {
        "symbol": "die Epoche",
        "reading": "/diː eˈpɔxə/",
        "meaning": "Zaman / era sejarah",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Epoche"
      },
      {
        "symbol": "die Aufklärung",
        "reading": "/diː ˈaʊ̯fklɛːʁʊŋ/",
        "meaning": "Abad Pencerahan / edukasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Aufklärung"
      },
      {
        "symbol": "das Kulturerbe",
        "reading": "/das kʊlˈtuːɐ̯ʔɛʁbə/",
        "meaning": "Warisan budaya",
        "mnemonic": "Artikel netral 'das' — bentuk Nominativ dan Akkusativ-nya selalu sama. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "das Kulturerbe"
      },
      {
        "symbol": "die Ästhetik",
        "reading": "/diː ɛsˈteːtɪk/",
        "meaning": "Estetika",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'.",
        "speakText": "die Ästhetik"
      },
      {
        "symbol": "die Strömung",
        "reading": "/diː ˈʃtʁøːmʊŋ/",
        "meaning": "Aliran pemikiran / seni",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'.",
        "speakText": "die Strömung"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-009",
      "title": "Menyampaikan Kritik Halus & Sanggahan Kuat",
      "formula": "keineswegs / keinesfalls (sama sekali tidak) • kaum (hampir tidak) • nicht unproblematisch (litotes)",
      "formulaReading": "Diese Annahme ist keineswegs unumstritten (/ˈkaɪ̯nəsveːks ˈʊnʔʊmʃtʁɪtn̩/).",
      "explanation": "Mengekspresikan kritik ilmiah yang terukur, kehati-hatian epistemik (hedging), dan penyangkalan halus.",
      "examples": [
        {
          "jp": "Die vorgeschlagene Lösung ist durchaus praktikabel, jedoch nicht völlig unproblematisch.",
          "reading": "/ˈdʊʁçʔaʊ̯s pʁaktiˈkaːbl̩/",
          "id": "Solusi yang diusulkan cukup dapat diterapkan, namun tidak sepenuhnya bebas masalah."
        },
        {
          "jp": "Ohne belastbare Langzeitdaten lässt sich diese These kaum aufrechterhalten.",
          "reading": "/kaʊ̯m ˈaʊ̯fʁɛçtʔɛɐ̯ˌhaltn̩/",
          "id": "Tanpa data jangka panjang yang kuat, tesis ini hampir tidak dapat dipertahankan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ihre Idee ist komplett falsch.'; bentuk baku Jerman adalah 'Ihr Ansatz ist in dieser Form leider kaum umsetzbar.' — Hedging profesional ('in dieser Form', 'kaum umsetzbar') mengkritik gagasan secara objektif tanpa menyerang pribadi."
  },
  "de-c1-u9-tata-bahasa": {
    "headline": "Sampaikan Kritik Halus & Sanggahan Kuat",
    "subtitle": "Kuasai ungkapan penyangkalan tegas yang tetap santun ('keineswegs', 'keinesfalls'), pernyataan kehati-hatian ilmiah ('kaum', 'durchaus'), serta negasi ganda halus.",
    "items": [
      {
        "symbol": "keineswegs eindeutig",
        "reading": "/ˈkaɪ̯nəsveːks ˈaɪ̯ndɔɪ̯tɪç/",
        "meaning": "sama sekali tidak sejelas itu (sanggahan tegas namun santun)",
        "mnemonic": "'keineswegs' dipakai dalam diskusi dan resensi C1 untuk menolak klaim absolut secara diplomatis tapi tegas.",
        "speakText": "Diese Interpretation ist keineswegs so eindeutig, wie behauptet wird.",
        "speakMode": "example"
      },
      {
        "symbol": "nicht unbedeutend",
        "reading": "/nɪçt ˈʊnbədɔɪ̯tn̩t/",
        "meaning": "tidak kecil / cukup signifikan (negasi ganda halus)",
        "mnemonic": "Menggabungkan 'nicht' + kata bermakna negatif ('unbedeutend', 'unerheblich') menghasilkan penegasan positif yang bernuansa elegan.",
        "speakText": "Der Einfluss dieser Epoche auf die Gegenwart ist nicht unbedeutend.",
        "speakMode": "example"
      },
      {
        "symbol": "kaum vollständig erfassbar",
        "reading": "/kaʊ̯m ˈfɔlʃtɛndɪç ɛɐ̯ˈfasbaːɐ̯/",
        "meaning": "hampir tidak dapat dipahami utuh (kehati-hatian klaim)",
        "mnemonic": "'kaum' ('hampir tidak') melunakkan pernyataan ilmiah agar tidak terkesan terlalu mutlak atau menyamaratakan.",
        "speakText": "Ohne Kenntnis des Kontexts lässt sich das Werk kaum vollständig erfassen.",
        "speakMode": "example"
      },
      {
        "symbol": "keinesfalls bloß ..., sondern ...",
        "reading": "/ˈkaɪ̯nəsfals bloːs ˈzɔndɐn/",
        "meaning": "sama sekali bukan sekadar ..., melainkan ...",
        "mnemonic": "Pasangan kontras klasik C1 untuk menolak penyederhanaan makna sekaligus menonjolkan hakikat yang lebih dalam.",
        "speakText": "Das Bauwerk ist keinesfalls bloß ein Zweckbau, sondern ein kulturelles Symbol.",
        "speakMode": "example"
      },
      {
        "symbol": "durchaus plausibel",
        "reading": "/ˈdʊʁçʔaʊ̯s plaʊ̯ˈziːbl̩/",
        "meaning": "cukup masuk akal / sungguh beralasan",
        "mnemonic": "'durchaus' memberi pengakuan terukur atas kekuatan suatu tesis sebelum menambahkan catatan kritis dengan 'jedoch ...'.",
        "speakText": "Die These erscheint durchaus plausibel, bedarf jedoch historischer Differenzierung.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-009",
      "title": "Menyampaikan Kritik Halus & Sanggahan Kuat",
      "formula": "keineswegs / keinesfalls (sama sekali tidak) • kaum (hampir tidak) • nicht unproblematisch (litotes)",
      "formulaReading": "Diese Annahme ist keineswegs unumstritten (/ˈkaɪ̯nəsveːks ˈʊnʔʊmʃtʁɪtn̩/).",
      "explanation": "Mengekspresikan kritik ilmiah yang terukur, kehati-hatian epistemik (hedging), dan penyangkalan halus.",
      "examples": [
        {
          "jp": "Die vorgeschlagene Lösung ist durchaus praktikabel, jedoch nicht völlig unproblematisch.",
          "reading": "/ˈdʊʁçʔaʊ̯s pʁaktiˈkaːbl̩/",
          "id": "Solusi yang diusulkan cukup dapat diterapkan, namun tidak sepenuhnya bebas masalah."
        },
        {
          "jp": "Ohne belastbare Langzeitdaten lässt sich diese These kaum aufrechterhalten.",
          "reading": "/kaʊ̯m ˈaʊ̯fʁɛçtʔɛɐ̯ˌhaltn̩/",
          "id": "Tanpa data jangka panjang yang kuat, tesis ini hampir tidak dapat dipertahankan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ihre Idee ist komplett falsch.'; bentuk baku Jerman adalah 'Ihr Ansatz ist in dieser Form leider kaum umsetzbar.' — Hedging profesional ('in dieser Form', 'kaum umsetzbar') mengkritik gagasan secara objektif tanpa menyerang pribadi."
  },
  "de-c1-u9-diskusi-goethe": {
    "headline": "Kupas Resensi Seni & Sejarah Berimbang",
    "subtitle": "Siapkan kata kerja dan kata sifat kritis untuk mengulas karya seni kontemporer, pementasan budaya, serta menilai warisan sejarah secara objektif.",
    "items": [
      {
        "symbol": "zeitgenössisch",
        "reading": "/ˈtsaɪ̯tɡəˌnœsɪʃ/",
        "meaning": "Kontemporer / masa kini",
        "mnemonic": "Latih vokal 'ö': bibir bulat 'o', ucapkan 'e'. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "zeitgenössisch"
      },
      {
        "symbol": "tiefgreifend",
        "reading": "/ˈtiːfɡʁaɪ̯fn̩t/",
        "meaning": "Mendalam dan menyeluruh",
        "mnemonic": "Ingat diftong 'ei' selalu dibaca 'ai'. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "tiefgreifend"
      },
      {
        "symbol": "vielschichtig",
        "reading": "/ˈfiːlʃɪçtɪç/",
        "meaning": "Kompleks / berlapis makna",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "vielschichtig"
      },
      {
        "symbol": "widerspiegeln",
        "reading": "/ˈviːdɐʃpiːɡl̩n/",
        "meaning": "Mencerminkan",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "widerspiegeln"
      },
      {
        "symbol": "vermitteln",
        "reading": "/fɛɐ̯ˈmɪtl̩n/",
        "meaning": "Menyampaikan / menjembatani",
        "mnemonic": "Kata Kerja level C1 bernuansa menyampaikan nilai — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "vermitteln"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-009",
      "title": "Menyampaikan Kritik Halus & Sanggahan Kuat",
      "formula": "keineswegs / keinesfalls (sama sekali tidak) • kaum (hampir tidak) • nicht unproblematisch (litotes)",
      "formulaReading": "Diese Annahme ist keineswegs unumstritten (/ˈkaɪ̯nəsveːks ˈʊnʔʊmʃtʁɪtn̩/).",
      "explanation": "Mengekspresikan kritik ilmiah yang terukur, kehati-hatian epistemik (hedging), dan penyangkalan halus.",
      "examples": [
        {
          "jp": "Die vorgeschlagene Lösung ist durchaus praktikabel, jedoch nicht völlig unproblematisch.",
          "reading": "/ˈdʊʁçʔaʊ̯s pʁaktiˈkaːbl̩/",
          "id": "Solusi yang diusulkan cukup dapat diterapkan, namun tidak sepenuhnya bebas masalah."
        },
        {
          "jp": "Ohne belastbare Langzeitdaten lässt sich diese These kaum aufrechterhalten.",
          "reading": "/kaʊ̯m ˈaʊ̯fʁɛçtʔɛɐ̯ˌhaltn̩/",
          "id": "Tanpa data jangka panjang yang kuat, tesis ini hampir tidak dapat dipertahankan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ihre Idee ist komplett falsch.'; bentuk baku Jerman adalah 'Ihr Ansatz ist in dieser Form leider kaum umsetzbar.' — Hedging profesional ('in dieser Form', 'kaum umsetzbar') mengkritik gagasan secara objektif tanpa menyerang pribadi."
  },
  "de-c1-u10-kosakata": {
    "headline": "Wacana Ekonomi Makro, Inflasi & Energi",
    "subtitle": "Kenali kosakata wacana ekonomi Eropa C1 seperti inflasi, siklus konjungtur, ekonomi sirkular, transformasi struktural, dan subsidi negara.",
    "items": [
      {
        "symbol": "die Konjunktur",
        "reading": "/diː kɔnjʊŋkˈtuːɐ̯/",
        "meaning": "Situasi / siklus ekonomi makro",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Konjunktur"
      },
      {
        "symbol": "die Inflation",
        "reading": "/diː ɪnflaˈtsi̯oːn/",
        "meaning": "Inflasi",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Inflation"
      },
      {
        "symbol": "die Subvention",
        "reading": "/diː zʊpvɛnˈtsi̯oːn/",
        "meaning": "Subsidi pemerintah",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ.",
        "speakText": "die Subvention"
      },
      {
        "symbol": "der Strukturwandel",
        "reading": "/deːɐ̯ ʃtʁʊkˈtuːɐ̯vandl̩/",
        "meaning": "Transformasi struktural ekonomi",
        "mnemonic": "Artikel maskulin 'der' (berubah jadi 'den' saat jadi objek Akkusativ). Kata Benda level C1 bernuansa perubahan sektor — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "der Strukturwandel"
      },
      {
        "symbol": "die Kreislaufwirtschaft",
        "reading": "/diː ˈkʁaɪ̯slaʊ̯fˌvɪʁtʃaft/",
        "meaning": "Ekonomi sirkular",
        "mnemonic": "Artikel feminin/jamak 'die' — tetap 'die' pada Nominativ maupun Akkusativ. Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut.",
        "speakText": "die Kreislaufwirtschaft"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-010",
      "title": "Mengatur Urutan Keterangan & Fokus Kalimat",
      "formula": "Mittelfeld standar: Temporal (Kapan) → Kausal (Mengapa) → Modal (Bagaimana) → Lokal (Di mana)",
      "formulaReading": "Ich fahre morgen (T) wegen einer Konferenz (K) mit dem ICE (M) nach Frankfurt (L).",
      "explanation": "Mengatur urutan keterangan di tengah kalimat (Mittelfeld) dan menaruh informasi baru (Rhema) di posisi fokus akhir.",
      "examples": [
        {
          "jp": "Das Team reist nächste Woche aufgrund der Messe gemeinsam nach Hannover.",
          "reading": "/nɛːçstə ˈvɔxə aʊ̯fˈɡʁʊnt deːɐ̯ ˈmɛsə ɡəˈmaɪ̯nzaːm naːx haˈnoːfɐ/",
          "id": "Tim berangkat minggu depan karena pameran secara bersama-sama ke Hannover."
        },
        {
          "jp": "Gerade in diesem Punkt weichen die beiden Studien deutlich voneinander ab.",
          "reading": "/ɡəˈʁaːdə ɪn ˈdiːzm̩ pʊŋkt ˈvaɪ̯çn̩ diː ˈbaɪ̯dn̩ ˈʃtuːdi̯ən ap/",
          "id": "Tepat pada poin inilah kedua studi tersebut berbeda secara mencolok."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich fahre nach Berlin mit dem Zug morgen wegen der Arbeit.'; bentuk baku Jerman adalah 'Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin.' — Urutan alami Te-Ka-Mo-Lo menempatkan Temporal ('morgen') → Kausal ('wegen der Arbeit') → Modal ('mit dem Zug') → Lokal ('nach Berlin')."
  },
  "de-c1-u10-tata-bahasa": {
    "headline": "Atur Urutan Keterangan & Fokus Kalimat",
    "subtitle": "Kuasai kaidah urutan keterangan Waktu–Sebab–Cara–Tempat di tengah kalimat, urutan dua objek kata ganti maupun benda, serta penempatan fokus informasi baru.",
    "items": [
      {
        "symbol": "gestern wegen ... überraschend in Berlin",
        "reading": "/ˈɡɛstɐn ˈveːɡn̩ yːbɐˈʁaʃn̩t ɪn bɛɐ̯ˈliːn/",
        "meaning": "kemarin (Waktu) – karena (Sebab) – mengejutkan (Cara) – di Berlin (Tempat)",
        "mnemonic": "Urutan netral keterangan di tengah kalimat Jerman mengikuti pola tetap: Waktu dulu, lalu Sebab, Cara, dan Tempat paling belakang.",
        "speakText": "Die Regierung hat gestern wegen der Lage überraschend in Berlin ein Paket beschlossen.",
        "speakMode": "example"
      },
      {
        "symbol": "hat sie uns zugesagt",
        "reading": "/hat ziː ʊns ˈtsuːɡəzaːkt/",
        "meaning": "telah menjanjikannya kepada kami (dua kata ganti: Akkusativ dulu)",
        "mnemonic": "Jika kedua objek berupa kata ganti orang/benda ('es/sie' + 'uns/ihnen'), objek langsung (Akkusativ) selalu berdiri sebelum penerima (Dativ).",
        "speakText": "Das Ministerium hat sie uns rechtzeitig zugesagt.",
        "speakMode": "example"
      },
      {
        "symbol": "gewährt jungen Unternehmen Subventionen",
        "reading": "/ɡəˈvɛːɐ̯t ˈjʊŋən ʊntɐˈneːmən zʊpvɛnˈtsi̯oːnən/",
        "meaning": "memberi perusahaan muda subsidi (dua nomina: Dativ dulu)",
        "mnemonic": "Jika kedua objek berupa kata benda, penerima (Dativ: 'jungen Unternehmen') berdiri lebih dulu daripada barangnya (Akkusativ).",
        "speakText": "Der Staat gewährt jungen Unternehmen gezielte Subventionen.",
        "speakMode": "example"
      },
      {
        "symbol": "hat es den Journalisten erläutert",
        "reading": "/hat ɛs deːn ʒʊʁnaˈlɪstn̩ ɛɐ̯ˈlɔɪ̯tɐt/",
        "meaning": "menjelaskannya kepada para jurnalis (kata ganti sebelum kata benda)",
        "mnemonic": "Apabila satu objek berupa kata ganti ('es/sie') dan satunya kata benda ('den Journalisten'), kata ganti selalu mendahului.",
        "speakText": "Der Sprecher hat es den Journalisten ausführlich erläutert.",
        "speakMode": "example"
      },
      {
        "symbol": "Gerade der Strukturwandel ...",
        "reading": "/ɡəˈʁaːdə deːɐ̯ ˈʃtʁʊktuːɐ̯ˌvandl̩/",
        "meaning": "Terutama transformasi struktural ... (sorotan topik di awal)",
        "mnemonic": "Menaruh unsur kunci di posisi pertama menonjolkan topik (Thema), sementara informasi baru (Rhema) ditegaskan di akhir.",
        "speakText": "Gerade der Strukturwandel erfordert langfristige politische Weitsicht.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-010",
      "title": "Mengatur Urutan Keterangan & Fokus Kalimat",
      "formula": "Mittelfeld standar: Temporal (Kapan) → Kausal (Mengapa) → Modal (Bagaimana) → Lokal (Di mana)",
      "formulaReading": "Ich fahre morgen (T) wegen einer Konferenz (K) mit dem ICE (M) nach Frankfurt (L).",
      "explanation": "Mengatur urutan keterangan di tengah kalimat (Mittelfeld) dan menaruh informasi baru (Rhema) di posisi fokus akhir.",
      "examples": [
        {
          "jp": "Das Team reist nächste Woche aufgrund der Messe gemeinsam nach Hannover.",
          "reading": "/nɛːçstə ˈvɔxə aʊ̯fˈɡʁʊnt deːɐ̯ ˈmɛsə ɡəˈmaɪ̯nzaːm naːx haˈnoːfɐ/",
          "id": "Tim berangkat minggu depan karena pameran secara bersama-sama ke Hannover."
        },
        {
          "jp": "Gerade in diesem Punkt weichen die beiden Studien deutlich voneinander ab.",
          "reading": "/ɡəˈʁaːdə ɪn ˈdiːzm̩ pʊŋkt ˈvaɪ̯çn̩ diː ˈbaɪ̯dn̩ ˈʃtuːdi̯ən ap/",
          "id": "Tepat pada poin inilah kedua studi tersebut berbeda secara mencolok."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich fahre nach Berlin mit dem Zug morgen wegen der Arbeit.'; bentuk baku Jerman adalah 'Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin.' — Urutan alami Te-Ka-Mo-Lo menempatkan Temporal ('morgen') → Kausal ('wegen der Arbeit') → Modal ('mit dem Zug') → Lokal ('nach Berlin')."
  },
  "de-c1-u10-diskusi-goethe": {
    "headline": "Debat Kebijakan Ekonomi & Fokus Argumen",
    "subtitle": "Latih kosakata kebijakan publik dan teknik menyorot inti argumen agar penyampaian pandanganmu dalam debat ekonomi C1 terdengar runtut dan meyakinkan.",
    "items": [
      {
        "symbol": "subventionieren",
        "reading": "/zʊpvɛntsioˈniːʁən/",
        "meaning": "Mensubsidi",
        "mnemonic": "Kombinasi 'ie' dibaca 'i' panjang. Kata Kerja level C1 bernuansa memberi subsidi — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "subventionieren"
      },
      {
        "symbol": "dämpfen",
        "reading": "/ˈdɛmpfn̩/",
        "meaning": "Meredam (inflasi/dampak)",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Kerja level C1 bernuansa meredam dampak — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "dämpfen"
      },
      {
        "symbol": "verabschieden",
        "reading": "/fɛɐ̯ˈapʃiːdn̩/",
        "meaning": "Mengesahkan (undang-undang)",
        "mnemonic": "Trigraf 'sch' menyatu menjadi bunyi 'sy' lembut. Kata Kerja level C1 bernuansa mengesahkan UU — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "verabschieden"
      },
      {
        "symbol": "tragfähig",
        "reading": "/ˈtʁaːkfɛːɪç/",
        "meaning": "Layak bertahan jangka panjang",
        "mnemonic": "Huruf 'ä' dibaca 'e' terbuka seperti pada kata 'bebek'. Kata Sifat level C1 bernuansa berkelanjutan — sering dipakai dalam diskusi, laporan, atau ujian Goethe C1.",
        "speakText": "tragfähig"
      },
      {
        "symbol": "umfassend",
        "reading": "/ʊmˈfasn̩t/",
        "meaning": "Komprehensif / menyeluruh",
        "mnemonic": "Kosakata kunci level C1 yang sering muncul di bacaan resmi, dunia kerja, dan ujian Goethe C1.",
        "speakText": "umfassend"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C1-010",
      "title": "Mengatur Urutan Keterangan & Fokus Kalimat",
      "formula": "Mittelfeld standar: Temporal (Kapan) → Kausal (Mengapa) → Modal (Bagaimana) → Lokal (Di mana)",
      "formulaReading": "Ich fahre morgen (T) wegen einer Konferenz (K) mit dem ICE (M) nach Frankfurt (L).",
      "explanation": "Mengatur urutan keterangan di tengah kalimat (Mittelfeld) dan menaruh informasi baru (Rhema) di posisi fokus akhir.",
      "examples": [
        {
          "jp": "Das Team reist nächste Woche aufgrund der Messe gemeinsam nach Hannover.",
          "reading": "/nɛːçstə ˈvɔxə aʊ̯fˈɡʁʊnt deːɐ̯ ˈmɛsə ɡəˈmaɪ̯nzaːm naːx haˈnoːfɐ/",
          "id": "Tim berangkat minggu depan karena pameran secara bersama-sama ke Hannover."
        },
        {
          "jp": "Gerade in diesem Punkt weichen die beiden Studien deutlich voneinander ab.",
          "reading": "/ɡəˈʁaːdə ɪn ˈdiːzm̩ pʊŋkt ˈvaɪ̯çn̩ diː ˈbaɪ̯dn̩ ˈʃtuːdi̯ən ap/",
          "id": "Tepat pada poin inilah kedua studi tersebut berbeda secara mencolok."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich fahre nach Berlin mit dem Zug morgen wegen der Arbeit.'; bentuk baku Jerman adalah 'Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin.' — Urutan alami Te-Ka-Mo-Lo menempatkan Temporal ('morgen') → Kausal ('wegen der Arbeit') → Modal ('mit dem Zug') → Lokal ('nach Berlin')."
  },
  "de-c2-u1-kosakata": {
    "headline": "Tangkap Ironi, Makna Ganda & Understatement",
    "subtitle": "Pahami kosakata retoris seputar puncak gagasan tajam, makna ganda tersirat, ironi editorial, dan pernyataan merendah tingkat C2.",
    "items": [
      {
        "symbol": "die Pointe",
        "reading": "/diː ˈpo̯ɛ̃ːtə/",
        "meaning": "Puncak gagasan tajam / punchline",
        "mnemonic": "'die Pointe' — penekanan gaya tajam di akhir lelucon, esai, atau pidato ('auf den Punkt bringen').",
        "speakText": "die Pointe"
      },
      {
        "symbol": "die Doppelbödigkeit",
        "reading": "/diː ˈdɔpl̩bøːdɪçkaɪ̯t/",
        "meaning": "Makna ganda yang tersirat",
        "mnemonic": "'die Doppelbödigkeit' — gaya sastra berlapis: makna permukaan tampak polos, makna kedua menohok.",
        "speakText": "die Doppelbödigkeit"
      },
      {
        "symbol": "die Ironie",
        "reading": "/diː iʁoˈniː/",
        "meaning": "Ironi",
        "mnemonic": "'die Ironie' — kolokasi editorial khas: 'mit beißender Ironie' (dengan ironi yang tajam menusuk).",
        "speakText": "die Ironie"
      },
      {
        "symbol": "die Untertreibung",
        "reading": "/diː ʊntɐˈtʁaɪ̯bʊŋ/",
        "meaning": "Pernyataan merendah / understatement",
        "mnemonic": "'die Untertreibung' — meremehkan krisis besar seolah sepele ('eine maßlose Untertreibung').",
        "speakText": "die Untertreibung"
      },
      {
        "symbol": "der Unterton",
        "reading": "/deːɐ̯ ˈʊntɐtoːn/",
        "meaning": "Nada tersirat di balik ucapan",
        "mnemonic": "'der Unterton' — sering dipakai bersama 'mitschwingen': 'ein kritischer Unterton schwingt mit'.",
        "speakText": "der Unterton"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-001",
      "title": "Tempatkan Unsur Panjang di Luar Kurung",
      "formula": "[Vorfeld] + [Linke Klammer] + [Mittelfeld] + [Rechte Klammer] + [Nachfeld: Perbandingan / Frasa Panjang]",
      "formulaReading": "Man hat sich intensiver damit befasst als je zuvor.",
      "explanation": "Memindahkan unsur perbandingan atau frasa preposisional panjang ke luar kurung kalimat (Nachfeld) demi kejelasan ritme.",
      "examples": [
        {
          "jp": "Die Debatte hat weitaus größere Kreise gezogen als ursprünglich erwartet.",
          "reading": "/ˈvaɪ̯tʔaʊ̯s ˈɡʁøːsəʁə ˈkʁaɪ̯zə ɡəˈtsoːɡn̩ als ˈuːɐ̯ʃpʁʏŋlɪç ɛɐ̯ˈvaʁtət/",
          "id": "Perdebatan tersebut meluas jauh lebih besar daripada yang semula diperkirakan."
        },
        {
          "jp": "Der Ausschuss hat sich klar ausgesprochen für eine verbindliche europäische Regelung.",
          "reading": "/hat zɪç klaːɐ̯ ˈaʊ̯sɡəʃpʁɔxn̩ fyːɐ̯ ˈaɪ̯nə fɛɐ̯ˈbɪntlɪçə ˈʁeːɡəlʊŋ/",
          "id": "Komite telah menyatakan sikap tegas mendukung regulasi Eropa yang mengikat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er hat als alle anderen Bewerber aus der ganzen Region besser abgeschnitten.'; bentuk baku Jerman adalah 'Er hat besser abgeschnitten als alle anderen Bewerber aus der ganzen Region.' — Memindahkan frasa perbandingan panjang ke Nachfeld ('als alle anderen...') membuat kalimat jauh lebih jernih dan idiomatis."
  },
  "de-c2-u1-tata-bahasa": {
    "headline": "Tempatkan Unsur Panjang di Luar Kurung",
    "subtitle": "Kuasai penempatan perbandingan atau frasa preposisional panjang di luar kurung kalimat (Nachfeld) agar kalimat kompleks tetap mengalir jernih.",
    "items": [
      {
        "symbol": "hat weit mehr ausgelöst als erwartet",
        "reading": "/hat vaɪ̯t meːɐ̯ ˈaʊ̯sɡəˌløːst als ɛɐ̯ˈvaʁtət/",
        "meaning": "Perbandingan panjang pindah ke luar kurung kalimat",
        "mnemonic": "Letakkan frasa 'als ...' atau 'wie ...' di Nachfeld setelah Partizip II ('ausgelöst') agar kurung kalimat tidak menumpuk.",
        "speakText": "Der Vortrag hat weit mehr Kontroversen ausgelöst als ursprünglich erwartet.",
        "speakMode": "example"
      },
      {
        "symbol": "haben stundenlang diskutiert über die Folgen",
        "reading": "/ˈhaːbn̩ ˈʃtʊndn̩laŋ dɪskuˈtiːɐ̯t yːbɐ diː ˈfɔlɡn̩/",
        "meaning": "Frasa preposisional berat di belakang Partizip II",
        "mnemonic": "Frasa panjang dengan preposisi ('über die langfristigen Folgen ...') lebih jelas ditempatkan setelah kata kerja akhir.",
        "speakText": "Wir haben im Ausschuss stundenlang diskutiert über die langfristigen Folgen der neuen Medienregulierung.",
        "speakMode": "example"
      },
      {
        "symbol": "hätte niemals gerechnet mit einer Verschiebung",
        "reading": "/ˈhɛtə ˈniːmaːls ɡəˈʁɛçnət mɪt ˈaɪ̯nɐ fɛɐ̯ˈʃiːbʊŋ/",
        "meaning": "Penekanan klimaks retoris di akhir kalimat",
        "mnemonic": "Mengeluarkan objek preposisional panjang ('mit einer derart schnellen...') memberi tekanan dramatis gaya pidato.",
        "speakText": "Niemand hätte damals gerechnet mit einer derart schnellen Verschiebung der politischen Mehrheiten.",
        "speakMode": "example"
      },
      {
        "symbol": "sich nicht einschüchtern ließ von Angriffen",
        "reading": "/zɪç nɪçt ˈaɪ̯nʃʏçtɐn liːs fɔn ˈanɡʁɪfn̩/",
        "meaning": "Nachfeld juga sah sesudah verba akhir anak kalimat",
        "mnemonic": "Di anak kalimat ber-dass, frasa panjang ('von den scharfen Angriffen...') tetap boleh keluar ke kanan verba akhir ('ließ').",
        "speakText": "Es ist bemerkenswert, dass sie sich nicht einschüchtern ließ von den scharfen Angriffen in den sozialen Medien.",
        "speakMode": "example"
      },
      {
        "symbol": "Er hat das Buch gestern noch gründlich gelesen.",
        "reading": "/ˈdas buːx blaɪ̯pt ɪm ˈmɪtl̩fɛlt/",
        "meaning": "Batas wajib: objek singkat tanpa perluasan tetap di Mittelfeld (tidak dipindah ke Nachfeld)",
        "mnemonic": "Jangan keluarkan objek Akkusativ/Dativ pendek seperti 'das Buch' atau 'ihm' ke belakang Partizip II.",
        "speakText": "Er hat das Buch gestern noch gründlich gelesen."
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-001",
      "title": "Tempatkan Unsur Panjang di Luar Kurung",
      "formula": "[Vorfeld] + [Linke Klammer] + [Mittelfeld] + [Rechte Klammer] + [Nachfeld: Perbandingan / Frasa Panjang]",
      "formulaReading": "Man hat sich intensiver damit befasst als je zuvor.",
      "explanation": "Memindahkan unsur perbandingan atau frasa preposisional panjang ke luar kurung kalimat (Nachfeld) demi kejelasan ritme.",
      "examples": [
        {
          "jp": "Die Debatte hat weitaus größere Kreise gezogen als ursprünglich erwartet.",
          "reading": "/ˈvaɪ̯tʔaʊ̯s ˈɡʁøːsəʁə ˈkʁaɪ̯zə ɡəˈtsoːɡn̩ als ˈuːɐ̯ʃpʁʏŋlɪç ɛɐ̯ˈvaʁtət/",
          "id": "Perdebatan tersebut meluas jauh lebih besar daripada yang semula diperkirakan."
        },
        {
          "jp": "Der Ausschuss hat sich klar ausgesprochen für eine verbindliche europäische Regelung.",
          "reading": "/hat zɪç klaːɐ̯ ˈaʊ̯sɡəʃpʁɔxn̩ fyːɐ̯ ˈaɪ̯nə fɛɐ̯ˈbɪntlɪçə ˈʁeːɡəlʊŋ/",
          "id": "Komite telah menyatakan sikap tegas mendukung regulasi Eropa yang mengikat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er hat als alle anderen Bewerber aus der ganzen Region besser abgeschnitten.'; bentuk baku Jerman adalah 'Er hat besser abgeschnitten als alle anderen Bewerber aus der ganzen Region.' — Memindahkan frasa perbandingan panjang ke Nachfeld ('als alle anderen...') membuat kalimat jauh lebih jernih dan idiomatis."
  },
  "de-c2-u1-diskusi-goethe": {
    "headline": "Kupas Nada Kritis dalam Diskusi C2",
    "subtitle": "Asah kepekaan menangkap sindiran halus dan nada tersirat pembicara berbahasa Jerman sebelum memasuki diskusi tingkat Goethe C2.",
    "items": [
      {
        "symbol": "durchschauen",
        "reading": "/dʊʁçˈʃaʊ̯ən/",
        "meaning": "Menangkap maksud tersembunyi",
        "mnemonic": "'durchschauen' (tak terpisah bila bermakna kiasan) — langsung menembus dan membaca motif tersembunyi.",
        "speakText": "durchschauen"
      },
      {
        "symbol": "anklingen lassen",
        "reading": "/ˈanklɪŋən ˈlasn̩/",
        "meaning": "Menyiratkan secara halus",
        "mnemonic": "'anklingen lassen' — menyentil sebuah isu atau kritik secara halus tanpa menyebutnya gamblang.",
        "speakText": "anklingen lassen"
      },
      {
        "symbol": "süffisant",
        "reading": "/zʏfiˈzant/",
        "meaning": "Dengan nada menyindir halus",
        "mnemonic": "'süffisant' — sering dipasangkan dengan senyum atau komentar ('süffisantes Lächeln' / sindiran puas diri).",
        "speakText": "süffisant"
      },
      {
        "symbol": "hintergründig",
        "reading": "/ˈhɪntɐɡʁʏndɪç/",
        "meaning": "Penuh makna tersembunyi",
        "mnemonic": "'hintergründig' — humor atau kritik penuh lapisan makna yang menuntut pendengar membaca antarbaris.",
        "speakText": "hintergründig"
      },
      {
        "symbol": "pointiert",
        "reading": "/po̯ɛ̃ˈtiːɐ̯t/",
        "meaning": "Tajam, ringkas, dan tepat sasaran",
        "mnemonic": "'pointiert' — merumuskan gagasan rumit secara ringkas, tajam, dan berkesan dalam satu kalimat.",
        "speakText": "pointiert"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-001",
      "title": "Tempatkan Unsur Panjang di Luar Kurung",
      "formula": "[Vorfeld] + [Linke Klammer] + [Mittelfeld] + [Rechte Klammer] + [Nachfeld: Perbandingan / Frasa Panjang]",
      "formulaReading": "Man hat sich intensiver damit befasst als je zuvor.",
      "explanation": "Memindahkan unsur perbandingan atau frasa preposisional panjang ke luar kurung kalimat (Nachfeld) demi kejelasan ritme.",
      "examples": [
        {
          "jp": "Die Debatte hat weitaus größere Kreise gezogen als ursprünglich erwartet.",
          "reading": "/ˈvaɪ̯tʔaʊ̯s ˈɡʁøːsəʁə ˈkʁaɪ̯zə ɡəˈtsoːɡn̩ als ˈuːɐ̯ʃpʁʏŋlɪç ɛɐ̯ˈvaʁtət/",
          "id": "Perdebatan tersebut meluas jauh lebih besar daripada yang semula diperkirakan."
        },
        {
          "jp": "Der Ausschuss hat sich klar ausgesprochen für eine verbindliche europäische Regelung.",
          "reading": "/hat zɪç klaːɐ̯ ˈaʊ̯sɡəʃpʁɔxn̩ fyːɐ̯ ˈaɪ̯nə fɛɐ̯ˈbɪntlɪçə ˈʁeːɡəlʊŋ/",
          "id": "Komite telah menyatakan sikap tegas mendukung regulasi Eropa yang mengikat."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er hat als alle anderen Bewerber aus der ganzen Region besser abgeschnitten.'; bentuk baku Jerman adalah 'Er hat besser abgeschnitten als alle anderen Bewerber aus der ganzen Region.' — Memindahkan frasa perbandingan panjang ke Nachfeld ('als alle anderen...') membuat kalimat jauh lebih jernih dan idiomatis."
  },
  "de-c2-u2-kosakata": {
    "headline": "Esai Filsafat, Budaya & Semangat Zaman",
    "subtitle": "Kuasai istilah filsafat dan esai budaya seputar kedewasaan berpikir, keterasingan modern, kefanaan, dan semangat zaman.",
    "items": [
      {
        "symbol": "der Zeitgeist",
        "reading": "/deːɐ̯ ˈtsaɪ̯tɡaɪ̯st/",
        "meaning": "Semangat / kecenderungan zaman",
        "mnemonic": "'der Zeitgeist' — maskulin ('den Zeitgeist treffen/einfangen'); istilah Jerman yang juga diserap global.",
        "speakText": "der Zeitgeist"
      },
      {
        "symbol": "die Entfremdung",
        "reading": "/diː ɛntˈfʁɛmdʊŋ/",
        "meaning": "Keterasingan (alienasi)",
        "mnemonic": "'die Entfremdung' — berpasangan dengan 'von + Dativ': keterasingan individu dari kerja atau komunitas.",
        "speakText": "die Entfremdung"
      },
      {
        "symbol": "die Schnelllebigkeit",
        "reading": "/diː ˈʃnɛlːeːbɪçkaɪ̯t/",
        "meaning": "Ritme kehidupan yang serba cepat",
        "mnemonic": "'die Schnelllebigkeit' — ejaan tiga huruf 'l' berturut-turut ('schnell' + 'lebig' + '-keit').",
        "speakText": "die Schnelllebigkeit"
      },
      {
        "symbol": "die Vergänglichkeit",
        "reading": "/diː fɛɐ̯ˈɡɛŋlɪçkaɪ̯t/",
        "meaning": "Kefanaan / sifat sementara",
        "mnemonic": "'die Vergänglichkeit' — pasangan makna tradisional bersama 'Beständigkeit' (ketetapan/kelanggengan).",
        "speakText": "die Vergänglichkeit"
      },
      {
        "symbol": "die Mündigkeit",
        "reading": "/diː ˈmʏndɪçkaɪ̯t/",
        "meaning": "Kedewasaan berpikir mandiri",
        "mnemonic": "'die Mündigkeit' — konsep kunci Pencerahan Kant (lawan kata: 'Unmündigkeit' = ketidakdewasaan berpikir).",
        "speakText": "die Mündigkeit"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-002",
      "title": "Bedakan Kutipan Ilmiah & Jarak Skeptis",
      "formula": "Konjunktiv I murni (er möge, man nehme, es bleibe) • Skeptisisme halus via Konjunktiv II",
      "formulaReading": "Es sei dahingestellt, ob dieser Ansatz langfristig trägt.",
      "explanation": "Menguasai bentuk Konjunktiv I berkelas sastra/akademik serta pergantian sadar ke Konjunktiv II untuk menyiratkan keraguan.",
      "examples": [
        {
          "jp": "Es sei an dieser Stelle ausdrücklich darauf hingewiesen, dass die Stichprobe begrenzt bleibt.",
          "reading": "/ɛs zaɪ̯ an ˈdiːzɐ ˈʃtɛlə ˈaʊ̯sdʁʏklɪç daˈʁaʊ̯f ˈhɪnɡəviːzn̩/",
          "id": "Perlu ditegaskan pada bagian ini bahwa ukuran sampel tetap terbatas."
        },
        {
          "jp": "Der Gutachter merkte an, das Modell wäre nur unter Idealbedingungen tragfähig.",
          "reading": "/das moˈdɛl ˈvɛːʁə nuːɐ̯ ˈʊntɐ ideˈaːlbəˌdɪŋʊŋən ˈtʁaːkfɛːɪç/",
          "id": "Peninjau mencatat bahwa model tersebut (diragukan) hanya akan layak dalam kondisi ideal."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Es ist dahingestellt, ob das stimmt (kurang idiomatis).'; bentuk baku Jerman adalah 'Es sei dahingestellt, ob das zutrifft.' — Ungkapan akademik baku 'Es sei dahingestellt' selalu menggunakan Konjunktiv I 'sei'."
  },
  "de-c2-u2-tata-bahasa": {
    "headline": "Bedakan Kutipan Ilmiah & Jarak Skeptis",
    "subtitle": "Bedakan bentuk kutipan ilmiah netral dari bentuk pengandaian pengungkap skeptisisme saat merujuk gagasan penulis atau pemikir lain.",
    "items": [
      {
        "symbol": "die Moderne bringe Freiheit und Entfremdung",
        "reading": "/diː moˈdɛʁnə ˈbʁɪŋə ˈfʁaɪ̯haɪ̯t/",
        "meaning": "Kutipan netral 3. Sg. menjaga jarak objektif (akar + '-e')",
        "mnemonic": "Gunakan akhiran '-e' ('bringe', 'gehe', 'halte') agar berbeda jelas dari bentuk langsung 'bringt/geht/hält'.",
        "speakText": "Der Autor legt dar, die Moderne bringe den Menschen zugleich Freiheit und Entfremdung.",
        "speakMode": "example"
      },
      {
        "symbol": "die Technik könnte alle Fragen lösen",
        "reading": "/diː ˈtɛçnɪk ˈkœntə ˈalə ˈfʁaːɡn̩ ˈløːzn̩/",
        "meaning": "Pengandaian 'könnte/hätte' menyiratkan keraguan pembicara",
        "mnemonic": "Meski bentuk 'könne' sah, beralih ke 'könnte' menandakan penulis skeptis terhadap klaim tersebut (Distanzierung).",
        "speakText": "Der Kritiker behauptet, die Technik könnte allein alle Sinnfragen lösen.",
        "speakMode": "example"
      },
      {
        "symbol": "diese Deutung sei widerlegt worden",
        "reading": "/ˈdiːzə ˈdɔɪ̯tʊŋ zaɪ̯ viːdɐˈleːkt ˈvɔʁdn̩/",
        "meaning": "Laporan netral kala lampau pasif memakai 'sei ... worden'",
        "mnemonic": "Bentuk Perfekt Passiv dalam laporan akademik tidak memakai 'ist', melainkan 'sei' di posisi akhir/kedua.",
        "speakText": "Der Historiker verweist darauf, diese Deutung sei schon im neunzehnten Jahrhundert widerlegt worden.",
        "speakMode": "example"
      },
      {
        "symbol": "es gehe ihm um Mündigkeit",
        "reading": "/ɛs ˈɡeːə iːm ʊm ˈmʏndɪçkaɪ̯t/",
        "meaning": "Konstruksi referat tanpa 'dass' pada verba 'gehen'",
        "mnemonic": "Langsung rangkai verba laporan + koma + klausa kutipan dengan 'gehe' untuk alur akademik yang ringkas.",
        "speakText": "Der Philosoph schreibt, es gehe ihm nicht um bloße Nostalgie, sondern um Mündigkeit.",
        "speakMode": "example"
      },
      {
        "symbol": "wenn man Effizienz kennte, ginge Wesentliches verloren",
        "reading": "/ˈkɛntə ˈɡɪŋə fɛɐ̯ˈloːʁən/",
        "meaning": "Bentuk pengandaian sintetis bergaya sastra tanpa 'würde'",
        "mnemonic": "Dalam esai C2, bentuk sintetis 'kennte', 'ginge', atau 'verfügte' lebih elegan daripada 'würde + Infinitiv'.",
        "speakText": "Wenn die Gesellschaft nur noch Effizienz kennte, ginge ihr menschlicher Kern verloren.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-002",
      "title": "Bedakan Kutipan Ilmiah & Jarak Skeptis",
      "formula": "Konjunktiv I murni (er möge, man nehme, es bleibe) • Skeptisisme halus via Konjunktiv II",
      "formulaReading": "Es sei dahingestellt, ob dieser Ansatz langfristig trägt.",
      "explanation": "Menguasai bentuk Konjunktiv I berkelas sastra/akademik serta pergantian sadar ke Konjunktiv II untuk menyiratkan keraguan.",
      "examples": [
        {
          "jp": "Es sei an dieser Stelle ausdrücklich darauf hingewiesen, dass die Stichprobe begrenzt bleibt.",
          "reading": "/ɛs zaɪ̯ an ˈdiːzɐ ˈʃtɛlə ˈaʊ̯sdʁʏklɪç daˈʁaʊ̯f ˈhɪnɡəviːzn̩/",
          "id": "Perlu ditegaskan pada bagian ini bahwa ukuran sampel tetap terbatas."
        },
        {
          "jp": "Der Gutachter merkte an, das Modell wäre nur unter Idealbedingungen tragfähig.",
          "reading": "/das moˈdɛl ˈvɛːʁə nuːɐ̯ ˈʊntɐ ideˈaːlbəˌdɪŋʊŋən ˈtʁaːkfɛːɪç/",
          "id": "Peninjau mencatat bahwa model tersebut (diragukan) hanya akan layak dalam kondisi ideal."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Es ist dahingestellt, ob das stimmt (kurang idiomatis).'; bentuk baku Jerman adalah 'Es sei dahingestellt, ob das zutrifft.' — Ungkapan akademik baku 'Es sei dahingestellt' selalu menggunakan Konjunktiv I 'sei'."
  },
  "de-c2-u2-diskusi-goethe": {
    "headline": "Kupas Kritik Budaya dalam Forum C2",
    "subtitle": "Siapkan verba dan adjektiva kritis untuk mengupas argumen filsafat, seni, dan masyarakat modern dalam diskusi Goethe C2.",
    "items": [
      {
        "symbol": "vergegenwärtigen",
        "reading": "/fɛɐ̯ˈɡeːɡn̩vɛʁtɪɡn̩/",
        "meaning": "Menyadari/membayangkan dengan jelas",
        "mnemonic": "'sich etwas (Acc) vergegenwärtigen' — menghadirkan sesuatu secara jernih dan sadar ke dalam pikiran.",
        "speakText": "vergegenwärtigen"
      },
      {
        "symbol": "entlarven",
        "reading": "/ɛntˈlaʁfn̩/",
        "meaning": "Membongkar kepalsuan/ilusi",
        "mnemonic": "'entlarven' — membongkar kepura-puraan atau ilusi retoris ('als Scheinargument entlarven').",
        "speakText": "entlarven"
      },
      {
        "symbol": "unabdingbar",
        "reading": "/ʊnʔapˈdɪŋbaːɐ̯/",
        "meaning": "Mutlak diperlukan",
        "mnemonic": "'unabdingbar' — lebih formal daripada 'unbedingt nötig'; lazim sebagai predikat atau atribut.",
        "speakText": "unabdingbar"
      },
      {
        "symbol": "flüchtig",
        "reading": "/ˈflʏçtɪç/",
        "meaning": "Singkat / mudah berlalu",
        "mnemonic": "'flüchtig' — dapat bermakna 'singkat berlalu' (momen fana) maupun 'sepintas lalu' (penilaian dangkal).",
        "speakText": "flüchtig"
      },
      {
        "symbol": "tiefsinnig",
        "reading": "/ˈtiːfzɪnɪç/",
        "meaning": "Berpemikiran mendalam",
        "mnemonic": "'tiefsinnig' — kontras langsung dengan 'oberflächlich' (dangkal) atau 'platt' dalam kritik budaya.",
        "speakText": "tiefsinnig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-002",
      "title": "Bedakan Kutipan Ilmiah & Jarak Skeptis",
      "formula": "Konjunktiv I murni (er möge, man nehme, es bleibe) • Skeptisisme halus via Konjunktiv II",
      "formulaReading": "Es sei dahingestellt, ob dieser Ansatz langfristig trägt.",
      "explanation": "Menguasai bentuk Konjunktiv I berkelas sastra/akademik serta pergantian sadar ke Konjunktiv II untuk menyiratkan keraguan.",
      "examples": [
        {
          "jp": "Es sei an dieser Stelle ausdrücklich darauf hingewiesen, dass die Stichprobe begrenzt bleibt.",
          "reading": "/ɛs zaɪ̯ an ˈdiːzɐ ˈʃtɛlə ˈaʊ̯sdʁʏklɪç daˈʁaʊ̯f ˈhɪnɡəviːzn̩/",
          "id": "Perlu ditegaskan pada bagian ini bahwa ukuran sampel tetap terbatas."
        },
        {
          "jp": "Der Gutachter merkte an, das Modell wäre nur unter Idealbedingungen tragfähig.",
          "reading": "/das moˈdɛl ˈvɛːʁə nuːɐ̯ ˈʊntɐ ideˈaːlbəˌdɪŋʊŋən ˈtʁaːkfɛːɪç/",
          "id": "Peninjau mencatat bahwa model tersebut (diragukan) hanya akan layak dalam kondisi ideal."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Es ist dahingestellt, ob das stimmt (kurang idiomatis).'; bentuk baku Jerman adalah 'Es sei dahingestellt, ob das zutrifft.' — Ungkapan akademik baku 'Es sei dahingestellt' selalu menggunakan Konjunktiv I 'sei'."
  },
  "de-c2-u3-kosakata": {
    "headline": "Istilah Direksi, Pengawasan & Krisis",
    "subtitle": "Kenali istilah inti tata kelola perusahaan dua tingkat (Vorstand, Aufsichtsrat), koordinasi utama, dampak jangka panjang, dan komunikasi krisis.",
    "items": [
      {
        "symbol": "der Vorstand",
        "reading": "/deːɐ̯ ˈfoːɐ̯ʃtant/",
        "meaning": "Dewan direksi eksekutif",
        "mnemonic": "'der Vorstand' — menjalankan operasional harian perusahaan (AG); diawasi oleh 'der Aufsichtsrat'.",
        "speakText": "der Vorstand"
      },
      {
        "symbol": "der Aufsichtsrat",
        "reading": "/deːɐ̯ ˈaʊ̯fzɪçtsʁaːt/",
        "meaning": "Dewan komisaris pengawas",
        "mnemonic": "'der Aufsichtsrat' — dewan komisaris dalam sistem dualistis Jerman yang mengawasi serta mengangkat direksi.",
        "speakText": "der Aufsichtsrat"
      },
      {
        "symbol": "die Krisenkommunikation",
        "reading": "/diː ˈkʁiːzn̩kɔmunikaˌtsi̯oːn/",
        "meaning": "Komunikasi penanganan krisis",
        "mnemonic": "'die Krisenkommunikation' — kolokasi eksekutif: 'eine besonnene Krisenkommunikation einleiten'.",
        "speakText": "die Krisenkommunikation"
      },
      {
        "symbol": "die Federführung",
        "reading": "/diː ˈfeːdɐfyːʁʊŋ/",
        "meaning": "Kepemimpinan / koordinasi utama",
        "mnemonic": "'die Federführung' — ungkapannya 'die Federführung übernehmen' atau 'unter der Federführung von ...'.",
        "speakText": "die Federführung"
      },
      {
        "symbol": "die Tragweite",
        "reading": "/diː ˈtʁaːkvaɪ̯tə/",
        "meaning": "Cakupan dampak jangka panjang",
        "mnemonic": "'die Tragweite' — kolokasi tinggi: 'die volle Tragweite einer Entscheidung erfassen' (memahami dampak penuh).",
        "speakText": "die Tragweite"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-003",
      "title": "Rumuskan Konsesi & Syarat Tegas Eksekutif",
      "formula": "Wie [Adj] + [Subjekt] + auch (immer) + [Verb] | Mag + [Subjekt] + noch so [Adj] + sein",
      "formulaReading": "So verlockend das Angebot auch klingen mag, birgt es erhebliche Risiken.",
      "explanation": "Membentuk konsesi bernuansa retoris tinggi dan syarat hipotetis formal dalam debat tingkat eksekutif dan sastra.",
      "examples": [
        {
          "jp": "Wie überzeugend die Zahlen auf den ersten Blick auch erscheinen mögen, bedürfen sie einer Prüfung.",
          "reading": "/viː yːbɐˈtsɔɪ̯ɡn̩t diː ˈtsaːln̩ aʊ̯x ɛɐ̯ˈʃaɪ̯nən ˈmøːɡn̩/",
          "id": "Betapa pun meyakinkannya angka-angka itu sekilas, semuanya tetap memerlukan verifikasi."
        },
        {
          "jp": "Gesetzt den Fall, die Verhandlungen scheitern, benötigen wir eine Rückfalloption.",
          "reading": "/ɡəˈzɛtst deːn fal diː fɛɐ̯ˈhandlʊŋən ˈʃaɪ̯tɐn/",
          "id": "Andaikan negosiasi mengalami kebuntuan, kita memerlukan opsi cadangan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wie gut die Idee auch ist, aber sie kostet zu viel.'; bentuk baku Jerman adalah 'So gut die Idee auch sein mag, sie ist kaum finanzierbar.' — Setelah klausa konsesif 'So ... auch' / 'Wie ... auch', jangan menambahkan 'aber' yang berlebihan di klausa utama."
  },
  "de-c2-u3-tata-bahasa": {
    "headline": "Rumuskan Konsesi & Syarat Tegas Eksekutif",
    "subtitle": "Pelajari pola konsesi emfatik ('wie ... auch immer', 'mag ... noch so') dan syarat hukum formal ('sofern', 'es sei denn', 'für den Fall, dass').",
    "items": [
      {
        "symbol": "Wie die Verhandlungen auch immer verlaufen",
        "reading": "/viː diː fɛɐ̯ˈhandlʊŋən aʊ̯x ˈɪmɐ fɛɐ̯ˈlaʊ̯fn̩/",
        "meaning": "Bagaimanapun jalannya perundingan (konsesi terbuka)",
        "mnemonic": "Polanya 'Wie / Welche + ... + auch immer + [verba di akhir]'; hindari menambahkan 'aber' pada klausa utama.",
        "speakText": "Wie die Verhandlungen auch immer verlaufen, wir bleiben gesprächsbereit.",
        "speakMode": "example"
      },
      {
        "symbol": "Mag der Druck noch so groß sein",
        "reading": "/maːk deːɐ̯ dʁʊk nɔx zoː ɡʁoːs zaɪ̯n/",
        "meaning": "Betapapun besarnya tekanan pasar (gaya retoris eksekutif)",
        "mnemonic": "Bentuk terbalik 'Mag + Subjek + noch so + Adjektiv + sein' langsung menonjolkan skala hambatan.",
        "speakText": "Mag der Druck der Märkte noch so groß sein, der Vorstand hält an seinen Prinzipien fest.",
        "speakMode": "example"
      },
      {
        "symbol": "sofern alle Arbeitsplätze erhalten bleiben",
        "reading": "/zoˈfɛʁn ˈalə ˈaʁbaɪ̯tsplɛtsə ɛɐ̯ˈhaltn̩ ˈblaɪ̯bn̩/",
        "meaning": "Asalkan / dengan syarat tegas (+ verba di akhir)",
        "mnemonic": "'sofern' sepadan dengan 'unter der Bedingung, dass' dan menuntut posisi kata kerja akhir di anak kalimat.",
        "speakText": "Wir unterstützen die Fusion, sofern alle Arbeitsplätze am Standort erhalten bleiben.",
        "speakMode": "example"
      },
      {
        "symbol": "es sei denn, er wird gekündigt",
        "reading": "/ɛs zaɪ̯ dɛn eːɐ̯ vɪʁt ɡəˈkʏndɪçt/",
        "meaning": "Kecuali jika (+ susunan kalimat induk V2)",
        "mnemonic": "Sesudah 'es sei denn,' ikuti urutan kalimat utama dengan verba konjugasi di posisi ke-2 ('er wird ...').",
        "speakText": "Der Vertrag verlängert sich automatisch, es sei denn, er wird fristgerecht gekündigt.",
        "speakMode": "example"
      },
      {
        "symbol": "Für den Fall, dass Verhandlungen scheitern",
        "reading": "/fyːɐ̯ deːn fal das fɛɐ̯ˈhandlʊŋən ˈʃaɪ̯tɐn/",
        "meaning": "Sekiranya terjadi skenario darurat tertentu",
        "mnemonic": "Ungkapan kontrak dan manajemen krisis untuk memetakan rencana cadangan apabila negosiasi buntu.",
        "speakText": "Für den Fall, dass die Verhandlungen scheitern, liegt bereits ein Notfallplan bereit.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-003",
      "title": "Rumuskan Konsesi & Syarat Tegas Eksekutif",
      "formula": "Wie [Adj] + [Subjekt] + auch (immer) + [Verb] | Mag + [Subjekt] + noch so [Adj] + sein",
      "formulaReading": "So verlockend das Angebot auch klingen mag, birgt es erhebliche Risiken.",
      "explanation": "Membentuk konsesi bernuansa retoris tinggi dan syarat hipotetis formal dalam debat tingkat eksekutif dan sastra.",
      "examples": [
        {
          "jp": "Wie überzeugend die Zahlen auf den ersten Blick auch erscheinen mögen, bedürfen sie einer Prüfung.",
          "reading": "/viː yːbɐˈtsɔɪ̯ɡn̩t diː ˈtsaːln̩ aʊ̯x ɛɐ̯ˈʃaɪ̯nən ˈmøːɡn̩/",
          "id": "Betapa pun meyakinkannya angka-angka itu sekilas, semuanya tetap memerlukan verifikasi."
        },
        {
          "jp": "Gesetzt den Fall, die Verhandlungen scheitern, benötigen wir eine Rückfalloption.",
          "reading": "/ɡəˈzɛtst deːn fal diː fɛɐ̯ˈhandlʊŋən ˈʃaɪ̯tɐn/",
          "id": "Andaikan negosiasi mengalami kebuntuan, kita memerlukan opsi cadangan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wie gut die Idee auch ist, aber sie kostet zu viel.'; bentuk baku Jerman adalah 'So gut die Idee auch sein mag, sie ist kaum finanzierbar.' — Setelah klausa konsesif 'So ... auch' / 'Wie ... auch', jangan menambahkan 'aber' yang berlebihan di klausa utama."
  },
  "de-c2-u3-diskusi-goethe": {
    "headline": "Pimpin Sidang Direksi & Negosiasi Krisis",
    "subtitle": "Kuasai diksi kepemimpinan strategis untuk memimpin rapat direksi, mengendalikan krisis, dan berdiplomasi di forum tingkat tinggi.",
    "items": [
      {
        "symbol": "konsolidieren",
        "reading": "/kɔnzoliˈdiːʁən/",
        "meaning": "Mengkonsolidasikan",
        "mnemonic": "'konsolidieren' — menyatukan atau memperkuat posisi finansial maupun aliansi setelah ekspansi/krisis.",
        "speakText": "konsolidieren"
      },
      {
        "symbol": "verantworten",
        "reading": "/fɛɐ̯ˈantvɔʁtn̩/",
        "meaning": "Mempertanggungjawabkan penuh",
        "mnemonic": "'etwas verantworten' — tanpa preposisi berarti menanggung akuntabilitas penuh atas suatu kebijakan.",
        "speakText": "verantworten"
      },
      {
        "symbol": "eindämmen",
        "reading": "/ˈaɪ̯ndɛmən/",
        "meaning": "Membendung / mengendalikan krisis",
        "mnemonic": "'eindämmen' — membendung risiko atau krisis ('Risiken frühzeitig eindämmen') sebelum meluas.",
        "speakText": "eindämmen"
      },
      {
        "symbol": "federführend",
        "reading": "/ˈfeːdɐfyːʁənt/",
        "meaning": "Memimpin koordinasi utama",
        "mnemonic": "'federführend' — dipakai sebagai adjektiva/adverbia: 'federführend an der Reform mitwirken'.",
        "speakText": "federführend"
      },
      {
        "symbol": "weitsichtig",
        "reading": "/ˈvaɪ̯tzɪçtɪç/",
        "meaning": "Berpandangan jauh ke depan",
        "mnemonic": "'weitsichtig' — menggambarkan pemimpin berwawasan jauh ke depan ('eine weitsichtige Entscheidung').",
        "speakText": "weitsichtig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-003",
      "title": "Rumuskan Konsesi & Syarat Tegas Eksekutif",
      "formula": "Wie [Adj] + [Subjekt] + auch (immer) + [Verb] | Mag + [Subjekt] + noch so [Adj] + sein",
      "formulaReading": "So verlockend das Angebot auch klingen mag, birgt es erhebliche Risiken.",
      "explanation": "Membentuk konsesi bernuansa retoris tinggi dan syarat hipotetis formal dalam debat tingkat eksekutif dan sastra.",
      "examples": [
        {
          "jp": "Wie überzeugend die Zahlen auf den ersten Blick auch erscheinen mögen, bedürfen sie einer Prüfung.",
          "reading": "/viː yːbɐˈtsɔɪ̯ɡn̩t diː ˈtsaːln̩ aʊ̯x ɛɐ̯ˈʃaɪ̯nən ˈmøːɡn̩/",
          "id": "Betapa pun meyakinkannya angka-angka itu sekilas, semuanya tetap memerlukan verifikasi."
        },
        {
          "jp": "Gesetzt den Fall, die Verhandlungen scheitern, benötigen wir eine Rückfalloption.",
          "reading": "/ɡəˈzɛtst deːn fal diː fɛɐ̯ˈhandlʊŋən ˈʃaɪ̯tɐn/",
          "id": "Andaikan negosiasi mengalami kebuntuan, kita memerlukan opsi cadangan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Wie gut die Idee auch ist, aber sie kostet zu viel.'; bentuk baku Jerman adalah 'So gut die Idee auch sein mag, sie ist kaum finanzierbar.' — Setelah klausa konsesif 'So ... auch' / 'Wie ... auch', jangan menambahkan 'aber' yang berlebihan di klausa utama."
  },
  "de-c2-u4-kosakata": {
    "headline": "Hukum Kontrak, Liabilitas & Hak Cipta",
    "subtitle": "Pahami istilah kunci kontrak bisnis dan regulasi mengenai landasan hukum, klausul, kewajiban kerahasiaan, hak cipta, dan liabilitas.",
    "items": [
      {
        "symbol": "die Rechtsgrundlage",
        "reading": "/diː ˈʁɛçtsɡʁʊntˌlaːɡə/",
        "meaning": "Landasan hukum",
        "mnemonic": "'die Rechtsgrundlage' — sering muncul dalam formulasi negatif: 'ohne eindeutige Rechtsgrundlage'.",
        "speakText": "die Rechtsgrundlage"
      },
      {
        "symbol": "die Haftung",
        "reading": "/diː ˈhaftʊŋ/",
        "meaning": "Tanggung jawab hukum (liabilitas)",
        "mnemonic": "'die Haftung' — kolokasi kontrak baku: 'die Haftung ausschließen' atau 'Haftung übernehmen'.",
        "speakText": "die Haftung"
      },
      {
        "symbol": "das Urheberrecht",
        "reading": "/das ˈuːɐ̯heːbɐʁɛçt/",
        "meaning": "Hak cipta",
        "mnemonic": "'das Urheberrecht' — berjenis netral ('das')! Bedakan dari 'das Patentrecht' atau 'das Markenrecht'.",
        "speakText": "das Urheberrecht"
      },
      {
        "symbol": "die Verschwiegenheitspflicht",
        "reading": "/diː fɛɐ̯ˈʃviːɡn̩haɪ̯tspflɪçt/",
        "meaning": "Kewajiban kerahasiaan (NDA)",
        "mnemonic": "'die Verschwiegenheitspflicht' — padanan Jerman untuk NDA; berpasangan dengan 'unterliegen (+ Dativ)'.",
        "speakText": "die Verschwiegenheitspflicht"
      },
      {
        "symbol": "die Klausel",
        "reading": "/diː ˈklaʊ̯zl̩/",
        "meaning": "Klausul perjanjian",
        "mnemonic": "'die Klausel' — dapat dicoret sebelum penandatanganan ('eine Klausel streichen lassen / anfechten').",
        "speakText": "die Klausel"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-004",
      "title": "Padukan Verba-Nomina Resmi ala Hukum",
      "formula": "in Abrede stellen • Rechnung tragen (+ Dat) • Folge leisten (+ Dat) • zum Ausdruck bringen",
      "formulaReading": "Wir müssen den demografischen Veränderungen Rechnung tragen.",
      "explanation": "Menguasai ungkapan verba-nomina tingkat C2 untuk bahasa hukum, diplomasi, direksi, dan karya ilmiah.",
      "examples": [
        {
          "jp": "Niemand stellt ernsthaft in Abrede, dass strukturelle Reformen notwendig sind.",
          "reading": "/ˈniːmant ʃtɛlt ˈɛʁnsthaft ɪn ˈapʁeːdə/",
          "id": "Tidak seorang pun secara serius menyangkal bahwa reformasi struktural diperlukan."
        },
        {
          "jp": "Der neue Lehrplan trägt den Anforderungen der Digitalisierung Rechnung.",
          "reading": "/tʁɛːkt deːn ˈanfɔʁdəʁʊŋən ˈʁɛçnʊŋ/",
          "id": "Kurikulum baru tersebut mengakomodasi tuntutan digitalisasi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Plan trägt die Risiken Rechnung.'; bentuk baku Jerman adalah 'Der Plan trägt den Risiken Rechnung.' — 'Rechnung tragen' selalu menuntut kasus Dativ ('den Risiken', bukan Akkusativ 'die Risiken')."
  },
  "de-c2-u4-tata-bahasa": {
    "headline": "Padukan Verba-Nomina Resmi ala Hukum",
    "subtitle": "Kuasai pasangan verba-nomina resmi khas hukum, kontrak, dan birokrasi Jerman agar tulisan maupun ucapan terdengar otoritatif.",
    "items": [
      {
        "symbol": "Vorwürfe entschieden in Abrede stellen",
        "reading": "/ˈfoːɐ̯vʏʁfə ɪn ˈapʁeːdə ˈʃtɛln̩/",
        "meaning": "Menyangkal atau membantah tuduhan secara resmi",
        "mnemonic": "Padanan formal C2 untuk 'bestreiten'; pasangan kata tetapnya selalu memakai preposisi 'in Abrede'.",
        "speakText": "Der Beklagte stellte sämtliche Vorwürfe entschieden in Abrede.",
        "speakMode": "example"
      },
      {
        "symbol": "den Bedenken rechtlich Rechnung tragen",
        "reading": "/deːn bəˈdɛŋkn̩ ˈʁɛçnʊŋ ˈtʁaːɡn̩/",
        "meaning": "Memperhitungkan atau mengakomodasi keberatan (+ Dativ)",
        "mnemonic": "Objek yang diakomodasi wajib berbentuk Dativ ('den Bedenken', 'der Entwicklung'), bukan Akkusativ.",
        "speakText": "Der neue Gesetzentwurf trägt den Bedenken der Datenschützer Rechnung.",
        "speakMode": "example"
      },
      {
        "symbol": "das Urteil ist in Rechtskraft erwachsen",
        "reading": "/das ˈʊʁtaɪ̯l ɪst ɪn ˈʁɛçtskʁaft ɛɐ̯ˈvaksn̩/",
        "meaning": "Putusan telah berkekuatan hukum tetap",
        "mnemonic": "Menggunakan kata bantu 'sein' ('ist ... erwachsen') ketika tenggat banding berakhir tanpa sanggahan.",
        "speakText": "Das Gerichtsurteil ist nach Ablauf der Frist in Rechtskraft erwachsen.",
        "speakMode": "example"
      },
      {
        "symbol": "gerichtlichen Rechtsschutz in Anspruch nehmen",
        "reading": "/ˈʁɛçtʃʊts ɪn ˈanʃpʁʊx ˈneːmən/",
        "meaning": "Menggunakan atau menempuh perlindungan hukum",
        "mnemonic": "'in Anspruch nehmen' berarti memanfaatkan hak atau layanan resmi yang dijamin oleh undang-undang.",
        "speakText": "Der Lizenznehmer kann im Streitfall gerichtlichen Rechtsschutz in Anspruch nehmen.",
        "speakMode": "example"
      },
      {
        "symbol": "die alte Verordnung tritt außer Kraft",
        "reading": "/tʁɪt ˈaʊ̯sɐ kʁaft/",
        "meaning": "Peraturan lama berhenti berlaku resmi",
        "mnemonic": "Lawan kata resminya adalah 'in Kraft treten' (mulai berlaku) dan 'außer Kraft setzen' (mencabut secara aktif).",
        "speakText": "Mit dem Inkrafttreten der Neuregelung tritt die alte Verordnung außer Kraft.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-004",
      "title": "Padukan Verba-Nomina Resmi ala Hukum",
      "formula": "in Abrede stellen • Rechnung tragen (+ Dat) • Folge leisten (+ Dat) • zum Ausdruck bringen",
      "formulaReading": "Wir müssen den demografischen Veränderungen Rechnung tragen.",
      "explanation": "Menguasai ungkapan verba-nomina tingkat C2 untuk bahasa hukum, diplomasi, direksi, dan karya ilmiah.",
      "examples": [
        {
          "jp": "Niemand stellt ernsthaft in Abrede, dass strukturelle Reformen notwendig sind.",
          "reading": "/ˈniːmant ʃtɛlt ˈɛʁnsthaft ɪn ˈapʁeːdə/",
          "id": "Tidak seorang pun secara serius menyangkal bahwa reformasi struktural diperlukan."
        },
        {
          "jp": "Der neue Lehrplan trägt den Anforderungen der Digitalisierung Rechnung.",
          "reading": "/tʁɛːkt deːn ˈanfɔʁdəʁʊŋən ˈʁɛçnʊŋ/",
          "id": "Kurikulum baru tersebut mengakomodasi tuntutan digitalisasi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Plan trägt die Risiken Rechnung.'; bentuk baku Jerman adalah 'Der Plan trägt den Risiken Rechnung.' — 'Rechnung tragen' selalu menuntut kasus Dativ ('den Risiken', bukan Akkusativ 'die Risiken')."
  },
  "de-c2-u4-diskusi-goethe": {
    "headline": "Telaah Sengketa & Klausul Perjanjian C2",
    "subtitle": "Latih kosakata kepatuhan hukum untuk menilai keabsahan kontrak, pembatalan klausul, dan mekanisme penyelesaian sengketa.",
    "items": [
      {
        "symbol": "anfechten",
        "reading": "/ˈanfɛçtn̩/",
        "meaning": "Menggugat keabsahan keputusan",
        "mnemonic": "'anfechten' (ficht an, focht an, angefochten) — menggugat sahnya kontrak, klausul, atau putusan secara hukum.",
        "speakText": "anfechten"
      },
      {
        "symbol": "gewähren",
        "reading": "/ɡəˈvɛːʁən/",
        "meaning": "Memberikan / mengabulkan hak",
        "mnemonic": "'gewähren' — mengabulkan atau memberikan hak/jangka waktu ('Frist / Akteneinsicht gewähren').",
        "speakText": "gewähren"
      },
      {
        "symbol": "untersagen",
        "reading": "/ʊntɐˈzaːɡn̩/",
        "meaning": "Melarang secara hukum",
        "mnemonic": "'untersagen' — larangan formal bernada yuridis yang lebih kuat daripada sekadar 'verbieten'.",
        "speakText": "untersagen"
      },
      {
        "symbol": "rechtskräftig",
        "reading": "/ˈʁɛçtskʁɛftɪç/",
        "meaning": "Berkekuatan hukum tetap",
        "mnemonic": "'rechtskräftig' — putusan telah final dan tidak dapat dibanding lagi ('rechtskräftiges Urteil').",
        "speakText": "rechtskräftig"
      },
      {
        "symbol": "nichtig",
        "reading": "/ˈnɪçtɪç/",
        "meaning": "Batal demi hukum / tidak sah",
        "mnemonic": "'nichtig' — batal demi hukum sejak awal ('von Anfang an nichtig'), lebih mutlak daripada 'unwirksam'.",
        "speakText": "nichtig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-004",
      "title": "Padukan Verba-Nomina Resmi ala Hukum",
      "formula": "in Abrede stellen • Rechnung tragen (+ Dat) • Folge leisten (+ Dat) • zum Ausdruck bringen",
      "formulaReading": "Wir müssen den demografischen Veränderungen Rechnung tragen.",
      "explanation": "Menguasai ungkapan verba-nomina tingkat C2 untuk bahasa hukum, diplomasi, direksi, dan karya ilmiah.",
      "examples": [
        {
          "jp": "Niemand stellt ernsthaft in Abrede, dass strukturelle Reformen notwendig sind.",
          "reading": "/ˈniːmant ʃtɛlt ˈɛʁnsthaft ɪn ˈapʁeːdə/",
          "id": "Tidak seorang pun secara serius menyangkal bahwa reformasi struktural diperlukan."
        },
        {
          "jp": "Der neue Lehrplan trägt den Anforderungen der Digitalisierung Rechnung.",
          "reading": "/tʁɛːkt deːn ˈanfɔʁdəʁʊŋən ˈʁɛçnʊŋ/",
          "id": "Kurikulum baru tersebut mengakomodasi tuntutan digitalisasi."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Der Plan trägt die Risiken Rechnung.'; bentuk baku Jerman adalah 'Der Plan trägt den Risiken Rechnung.' — 'Rechnung tragen' selalu menuntut kasus Dativ ('den Risiken', bukan Akkusativ 'die Risiken')."
  },
  "de-c2-u5-kosakata": {
    "headline": "Idiom Negosiasi, Standar Ganda & Politik",
    "subtitle": "Kuasai idiom eksekutif dan politik seputar penentu keseimbangan, standar ganda, posisi tawar, serta sanggahan resmi.",
    "items": [
      {
        "symbol": "in Abrede stellen",
        "reading": "/ɪn ˈapʁeːdə ˈʃtɛlən/",
        "meaning": "Menyangkal secara resmi",
        "mnemonic": "'in Abrede stellen' — padanan hukum/formal C2 untuk 'bestreiten'; objeknya berada dalam Akkusativ.",
        "speakText": "in Abrede stellen"
      },
      {
        "symbol": "Rechnung tragen",
        "reading": "/ˈʁɛçnʊŋ ˈtʁaːɡn̩/",
        "meaning": "Memperhitungkan / mengakomodasi",
        "mnemonic": "'Rechnung tragen (+ Dativ)' — selalu menuntut kasus Dativ ('den Risiken Rechnung tragen', bukan 'die').",
        "speakText": "Rechnung tragen"
      },
      {
        "symbol": "den Kürzeren ziehen",
        "reading": "/deːn ˈkʏʁtsəʁən ˈtsiːən/",
        "meaning": "Berada di pihak yang dirugikan",
        "mnemonic": "'den Kürzeren ziehen' — berada di pihak yang kalah/terdesak dalam tawar-menawar atau kompetisi.",
        "speakText": "den Kürzeren ziehen"
      },
      {
        "symbol": "das Zünglein an der Waage sein",
        "reading": "/ˈtsʏŋlaɪ̯n an deːɐ̯ ˈvaːɡə/",
        "meaning": "Menjadi penentu akhir keseimbangan",
        "mnemonic": "'das Zünglein an der Waage sein/bilden' — fraksi atau faktor kecil yang menentukan arah akhir keseimbangan.",
        "speakText": "das Zünglein an der Waage sein"
      },
      {
        "symbol": "mit zweierlei Maß messen",
        "reading": "/mɪt ˈtsvaɪ̯ɐlaɪ̯ maːs ˈmɛsn̩/",
        "meaning": "Menerapkan standar ganda",
        "mnemonic": "'mit zweierlei Maß messen' — berlaku curang karena menilai pihak berbeda dengan tolok ukur berbeda.",
        "speakText": "mit zweierlei Maß messen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-005",
      "title": "Padatkan Kalimat Pakai Klausa Partisip",
      "formula": "[Partizip II / I + Keterangan], + [Verb di Posisi 2 / Subjekt] ... | [Akkusativ Absolut]",
      "formulaReading": "Genau genommen handelt es sich um ein strukturelles Defizit.",
      "explanation": "Menggunakan konstruksi partisip lepas dan absolut di awal kalimat untuk kompresi gaya bahasa esai dan sastra.",
      "examples": [
        {
          "jp": "Von den kurzfristigen Schwankungen abgesehen, weist der Markt eine stabile Entwicklung auf.",
          "reading": "/fɔn deːn ˈkʊʁtsfʁɪstɪɡn̩ ˈʃvaŋkʊŋən ˈapɡəzeːən/",
          "id": "Terlepas dari fluktuasi jangka pendek, pasar menunjukkan perkembangan yang stabil."
        },
        {
          "jp": "Den Blick fest auf das Ziel gerichtet, setzte das Forschungsteam die Versuchsreihe fort.",
          "reading": "/deːn blɪk fɛst aʊ̯f das tsiːl ɡəˈʁɪçtət/",
          "id": "Dengan pandangan tertuju mantap pada tujuan, tim riset melanjutkan rangkaian percobaan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Abgesehen von den Kosten, aber das Konzept überzeugt.'; bentuk baku Jerman adalah 'Abgesehen von den Kosten überzeugt das Konzept vollends.' — Setelah frasa partisip di awal kalimat, langsung lanjutkan dengan kata kerja Posisi 2 tanpa 'aber'."
  },
  "de-c2-u5-tata-bahasa": {
    "headline": "Padatkan Kalimat Pakai Klausa Partisip",
    "subtitle": "Padatkan keterangan sebab, waktu, syarat, dan konsesi menjadi klausa partisip lepas atau konstruksi absolut bergaya esai C2.",
    "items": [
      {
        "symbol": "Von den Forderungen überrumpelt, zog man ab",
        "reading": "/fɔn deːn ˈfɔʁdəʁʊŋən yːbɐˈʁʊmpl̩t/",
        "meaning": "Partizip II lepas pasif menggantikan anak kalimat sebab",
        "mnemonic": "Pastikan subjek yang dikenai Partizip II ('überrumpelt') sama dengan subjek klausa utama sesudah koma.",
        "speakText": "Von den Forderungen der Gegenseite überrumpelt, zog sich der Konzern überraschend zurück.",
        "speakMode": "example"
      },
      {
        "symbol": "Die Zahlen im Kopf behaltend, betrat sie",
        "reading": "/diː ˈtsaːln̩ ɪm kɔpf bəˈhaltənt/",
        "meaning": "Partizip I tanpa akhiran deklinasi untuk aksi bersamaan",
        "mnemonic": "Partizip I ('behaltend') tidak mendapat '-e' maupun '-en' bila dipakai bebas sebagai klausa partisip di awal kalimat.",
        "speakText": "Die wichtigsten Zahlen souverän im Kopf behaltend, betrat die Verhandlungsführerin den Saal.",
        "speakMode": "example"
      },
      {
        "symbol": "Alle Risiken sorgfältig abgewogen, stimmte man zu",
        "reading": "/ˈalə ˈʁiːzɪkn̩ ˈzɔʁkfɛltɪç ˈapɡəvoːɡn̩/",
        "meaning": "Konstruksi absolut (Akkusativ + Partizip II)",
        "mnemonic": "Subjek implisit Partizip II ('Risiken') berbeda dari subjek utama ('Aufsichtsrat') dan memadatkan makna 'nachdem...'.",
        "speakText": "Alle Risiken sorgfältig abgewogen, stimmte der Aufsichtsrat dem Entwurf schließlich zu.",
        "speakMode": "example"
      },
      {
        "symbol": "Richtig umgesetzt, verspricht es Synergieeffekte",
        "reading": "/ˈʁɪçtɪç ˈʊmɡəzɛtst/",
        "meaning": "Klausa partisip singkat bernuansa syarat ('Jika diterapkan...')",
        "mnemonic": "Kompresi kondisional bergaya laporan direksi untuk menyingkat 'Wenn sie richtig umgesetzt wird'.",
        "speakText": "Richtig umgesetzt, verspricht die neue Allianz erhebliche Synergieeffekte.",
        "speakMode": "example"
      },
      {
        "symbol": "Heftig kritisiert, bewahrte er Gelassenheit",
        "reading": "/ˈhɛftɪç kʁitiˈziːɐ̯t/",
        "meaning": "Klausa partisip konsesif ('Meskipun dikritik tajam')",
        "mnemonic": "Memadatkan 'Obwohl er heftig kritisiert wurde' menjadi pembuka kalimat dramatis dua kata saja.",
        "speakText": "Heftig kritisiert, verlor der Diplomat keinen Augenblick seine Gelassenheit.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-005",
      "title": "Padatkan Kalimat Pakai Klausa Partisip",
      "formula": "[Partizip II / I + Keterangan], + [Verb di Posisi 2 / Subjekt] ... | [Akkusativ Absolut]",
      "formulaReading": "Genau genommen handelt es sich um ein strukturelles Defizit.",
      "explanation": "Menggunakan konstruksi partisip lepas dan absolut di awal kalimat untuk kompresi gaya bahasa esai dan sastra.",
      "examples": [
        {
          "jp": "Von den kurzfristigen Schwankungen abgesehen, weist der Markt eine stabile Entwicklung auf.",
          "reading": "/fɔn deːn ˈkʊʁtsfʁɪstɪɡn̩ ˈʃvaŋkʊŋən ˈapɡəzeːən/",
          "id": "Terlepas dari fluktuasi jangka pendek, pasar menunjukkan perkembangan yang stabil."
        },
        {
          "jp": "Den Blick fest auf das Ziel gerichtet, setzte das Forschungsteam die Versuchsreihe fort.",
          "reading": "/deːn blɪk fɛst aʊ̯f das tsiːl ɡəˈʁɪçtət/",
          "id": "Dengan pandangan tertuju mantap pada tujuan, tim riset melanjutkan rangkaian percobaan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Abgesehen von den Kosten, aber das Konzept überzeugt.'; bentuk baku Jerman adalah 'Abgesehen von den Kosten überzeugt das Konzept vollends.' — Setelah frasa partisip di awal kalimat, langsung lanjutkan dengan kata kerja Posisi 2 tanpa 'aber'."
  },
  "de-c2-u5-diskusi-goethe": {
    "headline": "Negosiasi C2 dengan Idiom Eksekutif",
    "subtitle": "Terapkan idiom tingkat pimpinan untuk menyatakan sikap tegas, memicu kesepakatan, dan membaca dinamika negosiasi tingkat C2.",
    "items": [
      {
        "symbol": "über jeden Zweifel erhaben",
        "reading": "/ˈyːbɐ ˈjeːdn̩ ˈtsvaɪ̯fl̩ ɛɐ̯ˈhaːbn̩/",
        "meaning": "Tidak diragukan lagi integritasnya",
        "mnemonic": "'über jeden Zweifel erhaben' — integritas atau kredibilitas yang sama sekali tidak patut diragukan.",
        "speakText": "über jeden Zweifel erhaben"
      },
      {
        "symbol": "den Stein ins Rollen bringen",
        "reading": "/deːn ʃtaɪ̯n ɪns ˈʁɔlən ˈbʁɪŋən/",
        "meaning": "Memicu rangkaian peristiwa besar",
        "mnemonic": "'den Stein ins Rollen bringen' — memicu rantai peristiwa besar lewat satu keputusan atau pengungkapan awal.",
        "speakText": "den Stein ins Rollen bringen"
      },
      {
        "symbol": "in trockenen Tüchern sein",
        "reading": "/ɪn ˈtʁɔkənən ˈtyːçɐn zaɪ̯n/",
        "meaning": "Sudah aman dan pasti tercapai",
        "mnemonic": "'in trockenen Tüchern sein' — kesepakatan sudah beres, aman, dan tuntas secara meyakinkan.",
        "speakText": "in trockenen Tüchern sein"
      },
      {
        "symbol": "keinen Hehl machen aus",
        "reading": "/ˈkaɪ̯nən heːl ˈmaxn̩ aʊ̯s/",
        "meaning": "Tidak menyembunyikan sikapnya tentang",
        "mnemonic": "'keinen Hehl machen aus (+ Dativ)' — menyatakan secara terbuka tanpa ditutup-tutupi sedikit pun.",
        "speakText": "keinen Hehl machen aus"
      },
      {
        "symbol": "Farbe bekennen",
        "reading": "/ˈfaʁbə bəˈkɛnən/",
        "meaning": "Menyatakan pendirian dengan tegas",
        "mnemonic": "'Farbe bekennen' — keluar dari posisi abu-abu dan berani mengambil sikap jelas dalam rapat/debat.",
        "speakText": "Farbe bekennen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-005",
      "title": "Padatkan Kalimat Pakai Klausa Partisip",
      "formula": "[Partizip II / I + Keterangan], + [Verb di Posisi 2 / Subjekt] ... | [Akkusativ Absolut]",
      "formulaReading": "Genau genommen handelt es sich um ein strukturelles Defizit.",
      "explanation": "Menggunakan konstruksi partisip lepas dan absolut di awal kalimat untuk kompresi gaya bahasa esai dan sastra.",
      "examples": [
        {
          "jp": "Von den kurzfristigen Schwankungen abgesehen, weist der Markt eine stabile Entwicklung auf.",
          "reading": "/fɔn deːn ˈkʊʁtsfʁɪstɪɡn̩ ˈʃvaŋkʊŋən ˈapɡəzeːən/",
          "id": "Terlepas dari fluktuasi jangka pendek, pasar menunjukkan perkembangan yang stabil."
        },
        {
          "jp": "Den Blick fest auf das Ziel gerichtet, setzte das Forschungsteam die Versuchsreihe fort.",
          "reading": "/deːn blɪk fɛst aʊ̯f das tsiːl ɡəˈʁɪçtət/",
          "id": "Dengan pandangan tertuju mantap pada tujuan, tim riset melanjutkan rangkaian percobaan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Abgesehen von den Kosten, aber das Konzept überzeugt.'; bentuk baku Jerman adalah 'Abgesehen von den Kosten überzeugt das Konzept vollends.' — Setelah frasa partisip di awal kalimat, langsung lanjutkan dengan kata kerja Posisi 2 tanpa 'aber'."
  },
  "de-c2-u6-kosakata": {
    "headline": "Verba Prefiks Ganda & Makna Kiasan",
    "subtitle": "Kuasai pasangan verba berprefiks ganda (umgehen, unterstellen, übergehen, durchbrechen) beserta perbedaan makna konkret dan kiasannya.",
    "items": [
      {
        "symbol": "umgehen (menghindari)",
        "reading": "/ʊmˈɡeːən/",
        "meaning": "Menghindari atau mengakali aturan",
        "mnemonic": "Tekanan pada akar '-geh-': tak terpisah ('er umgeht', 'umgangen', 'zu umgehen').",
        "speakText": "eine Vorschrift geschickt umgehen",
        "speakMode": "example"
      },
      {
        "symbol": "umgehen mit (menangani)",
        "reading": "/ˈʊmɡeːən mɪt/",
        "meaning": "Menangani atau berinteraksi dengan",
        "mnemonic": "Tekanan pada prefiks 'um-': terpisah ('er geht damit um', 'umgegangen', 'umzugehen').",
        "speakText": "mit berechtigter Kritik konstruktiv umgehen",
        "speakMode": "example"
      },
      {
        "symbol": "unterstellen (menuduh)",
        "reading": "/ʊntɐˈʃtɛlən/",
        "meaning": "Menuduhkan niat atau asumsi buruk",
        "mnemonic": "Tak terpisah bila bermakna kiasan ('hat unterstellt'); bila terpisah ('untergestellt') = menaruh di bawah atap.",
        "speakText": "jemandem unlautere Motive unterstellen",
        "speakMode": "example"
      },
      {
        "symbol": "übergehen (mengabaikan)",
        "reading": "/yːbɐˈɡeːən/",
        "meaning": "Mengabaikan atau melewatkan poin/orang",
        "mnemonic": "Tak terpisah tanpa '-ge-' ('übergangen'); bila terpisah + 'zu' ('ging über zu') = beralih topik.",
        "speakText": "einen zentralen Einwand schlicht übergehen",
        "speakMode": "example"
      },
      {
        "symbol": "durchbrechen (memutus)",
        "reading": "/dʊʁçˈbʁɛçən/",
        "meaning": "Memutus siklus atau menembus batas",
        "mnemonic": "Tak terpisah pada makna abstrak ('hat durchbrochen'), mis. 'den Kreislauf durchbrechen'.",
        "speakText": "den Kreislauf sozialer Benachteiligung durchbrechen",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-006",
      "title": "Kendalikan Nada lewat Partikel Nuansa",
      "formula": "immerhin (setidaknya) • ohnehin (memang sudah) • schließlich (bagaimanapun juga) • wohl kaum (hampir mustahil)",
      "formulaReading": "Das Verfahren ist ohnehin überholt (/ˈoːnəhɪn yːbɐˈhoːlt/).",
      "explanation": "Mengendalikan nada argumentasi, presisi pragmatik, dan asumsi bersama lewat partikel nuansa tingkat C2.",
      "examples": [
        {
          "jp": "Immerhin konnte trotz knapper Mittel ein tragfähiger Kompromiss erzielt werden.",
          "reading": "/ˈɪmɐhɪn ˈkɔntə aɪ̯n ˈtʁaːkfɛːɪɡɐ kɔmpʁoˈmɪs ɛɐ̯ˈtsiːlt ˈveːɐ̯dn̩/",
          "id": "Setidaknya, meski dana terbatas, kompromi yang layak berhasil dicapai."
        },
        {
          "jp": "Ohne belastbare Belege wird sich dieser Einwand wohl kaum halten lassen.",
          "reading": "/voːl kaʊ̯m ˈhaltn̩ ˈlasn̩/",
          "id": "Tanpa bukti yang kuat, keberatan ini hampir mustahil dapat dipertahankan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das ist sowieso immerhin besser (tumpang tindih partikel).'; bentuk baku Jerman adalah 'Immerhin ist dieser Ansatz deutlich transparenter als der bisherige.' — Pilih satu partikel nuansa yang tepat sasaran sesuai niat pragmatik ('immerhin' = setidaknya ada kemajuan)."
  },
  "de-c2-u6-tata-bahasa": {
    "headline": "Kendalikan Nada lewat Partikel Nuansa",
    "subtitle": "Kendalikan nada pengakuan, penolakan retoris, dan pengingat argumen dengan partikel nuansa C2 ('immerhin', 'ohnehin', 'schließlich', 'etwa', 'eben').",
    "items": [
      {
        "symbol": "immerhin eine tragfähige Grundlage",
        "reading": "/ˈɪmɐhɪn ˈaɪ̯nə ˈtʁaːkfɛːɪɡə ˈɡʁʊntlaːɡə/",
        "meaning": "'immerhin' memberi pengakuan positif terbatas ('setidaknya')",
        "mnemonic": "Kerap berpasangan dengan 'zwar ..., immerhin aber ...' untuk mengakui capaian di tengah kritik.",
        "speakText": "Der Entwurf ist noch nicht perfekt, bietet aber immerhin eine tragfähige Grundlage.",
        "speakMode": "example"
      },
      {
        "symbol": "die Server ohnehin austauschen",
        "reading": "/ˈoːnəhɪn ˈaʊ̯sˌtaʊ̯ʃn̩/",
        "meaning": "'ohnehin' = padanan formal 'sowieso' ('toh memang sudah')",
        "mnemonic": "Berdiri di Mittelfeld sebelum keterangan waktu atau negasi ('ohnehin nicht mehr').",
        "speakText": "Wir müssen die Server ohnehin nächstes Jahr austauschen.",
        "speakMode": "example"
      },
      {
        "symbol": "es geht schließlich um Sicherheit",
        "reading": "/ɛs ɡeːt ˈʃliːslɪç ʊm ˈzɪçɐhaɪ̯t/",
        "meaning": "'schließlich' mengingatkan lawan bicara pada alasan pokok",
        "mnemonic": "Sebagai partikel modal, maknanya bukan 'akhirnya', melainkan 'lagipula / bagaimanapun juga'.",
        "speakText": "Wir können dieses Risiko nicht ignorieren; es geht hier schließlich um Sicherheit.",
        "speakMode": "example"
      },
      {
        "symbol": "Wollen Sie etwa behaupten...?",
        "reading": "/ˈvɔln̩ ziː ˈɛtva bəˈhaʊ̯ptn̩/",
        "meaning": "'etwa' menandai pertanyaan retoris penuh ketidaksetujuan",
        "mnemonic": "Hanya muncul di pertanyaan tertutup ya/tidak untuk menyiratkan jawaban yang diharapkan adalah 'tidak'.",
        "speakText": "Wollen Sie etwa behaupten, diese Studie sei ohne Rechtsgrundlage entstanden?",
        "speakMode": "example"
      },
      {
        "symbol": "lässt sich eben nicht auflösen",
        "reading": "/ˈeːbn̩ nɪçt ˈaʊ̯fløːzn̩/",
        "meaning": "'eben' menyatakan penerimaan realistis di ragam formal",
        "mnemonic": "Lebih sopan dan bernada tulis daripada partikel percakapan 'halt' pada situasi diskusi resmi.",
        "speakText": "Manche Zielkonflikte lassen sich eben nicht vollständig auflösen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-006",
      "title": "Kendalikan Nada lewat Partikel Nuansa",
      "formula": "immerhin (setidaknya) • ohnehin (memang sudah) • schließlich (bagaimanapun juga) • wohl kaum (hampir mustahil)",
      "formulaReading": "Das Verfahren ist ohnehin überholt (/ˈoːnəhɪn yːbɐˈhoːlt/).",
      "explanation": "Mengendalikan nada argumentasi, presisi pragmatik, dan asumsi bersama lewat partikel nuansa tingkat C2.",
      "examples": [
        {
          "jp": "Immerhin konnte trotz knapper Mittel ein tragfähiger Kompromiss erzielt werden.",
          "reading": "/ˈɪmɐhɪn ˈkɔntə aɪ̯n ˈtʁaːkfɛːɪɡɐ kɔmpʁoˈmɪs ɛɐ̯ˈtsiːlt ˈveːɐ̯dn̩/",
          "id": "Setidaknya, meski dana terbatas, kompromi yang layak berhasil dicapai."
        },
        {
          "jp": "Ohne belastbare Belege wird sich dieser Einwand wohl kaum halten lassen.",
          "reading": "/voːl kaʊ̯m ˈhaltn̩ ˈlasn̩/",
          "id": "Tanpa bukti yang kuat, keberatan ini hampir mustahil dapat dipertahankan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das ist sowieso immerhin besser (tumpang tindih partikel).'; bentuk baku Jerman adalah 'Immerhin ist dieser Ansatz deutlich transparenter als der bisherige.' — Pilih satu partikel nuansa yang tepat sasaran sesuai niat pragmatik ('immerhin' = setidaknya ada kemajuan)."
  },
  "de-c2-u6-diskusi-goethe": {
    "headline": "Tangkap Partikel Nuansa dalam Debat C2",
    "subtitle": "Siapkan verba analitis berpreposisi untuk memilah penyebab, mengesampingkan faktor sekunder, dan menyoroti pola inti dalam debat C2.",
    "items": [
      {
        "symbol": "herauskristallisieren",
        "reading": "/hɛˈʁaʊ̯skʁɪstaliˌziːʁən/",
        "meaning": "Muncul jelas sebagai pola utama",
        "mnemonic": "'sich herauskristallisieren' — gagasan atau pola utama perlahan muncul makin jelas dari diskusi/data.",
        "speakText": "herauskristallisieren"
      },
      {
        "symbol": "zurückführen auf",
        "reading": "/tsuˈʁʏkfyːʁən aʊ̯f/",
        "meaning": "Mengaitkan penyebabnya pada",
        "mnemonic": "'zurückführen auf (+ Akkusativ)' — menelusuri suatu gejala kembali ke penyebab utamanya.",
        "speakText": "zurückführen auf"
      },
      {
        "symbol": "hinwegsehen über",
        "reading": "/hɪnˈvɛkzeːən ˈyːbɐ/",
        "meaning": "Mengabaikan / memaklumi kekurangan",
        "mnemonic": "'hinwegsehen über (+ Akkusativ)' — dengan sadar memaklumi atau mengabaikan kekurangan kecil.",
        "speakText": "hinwegsehen über"
      },
      {
        "symbol": "absehen von",
        "reading": "/ˈapzeːən fɔn/",
        "meaning": "Mengurungkan niat / mengecualikan",
        "mnemonic": "'absehen von (+ Dativ)' — mengecualikan sesuatu atau mengurungkan langkah tertentu ('abgesehen von...').",
        "speakText": "absehen von"
      },
      {
        "symbol": "entgegenstehen",
        "reading": "/ɛntˈɡeːɡn̩ʃteːən/",
        "meaning": "Bertentangan / menghalangi",
        "mnemonic": "'entgegenstehen (+ Dativ)' — menghalangi atau bertentangan langsung dengan rencana ('Dem Vorhaben steht ... entgegen').",
        "speakText": "entgegenstehen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-006",
      "title": "Kendalikan Nada lewat Partikel Nuansa",
      "formula": "immerhin (setidaknya) • ohnehin (memang sudah) • schließlich (bagaimanapun juga) • wohl kaum (hampir mustahil)",
      "formulaReading": "Das Verfahren ist ohnehin überholt (/ˈoːnəhɪn yːbɐˈhoːlt/).",
      "explanation": "Mengendalikan nada argumentasi, presisi pragmatik, dan asumsi bersama lewat partikel nuansa tingkat C2.",
      "examples": [
        {
          "jp": "Immerhin konnte trotz knapper Mittel ein tragfähiger Kompromiss erzielt werden.",
          "reading": "/ˈɪmɐhɪn ˈkɔntə aɪ̯n ˈtʁaːkfɛːɪɡɐ kɔmpʁoˈmɪs ɛɐ̯ˈtsiːlt ˈveːɐ̯dn̩/",
          "id": "Setidaknya, meski dana terbatas, kompromi yang layak berhasil dicapai."
        },
        {
          "jp": "Ohne belastbare Belege wird sich dieser Einwand wohl kaum halten lassen.",
          "reading": "/voːl kaʊ̯m ˈhaltn̩ ˈlasn̩/",
          "id": "Tanpa bukti yang kuat, keberatan ini hampir mustahil dapat dipertahankan."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Das ist sowieso immerhin besser (tumpang tindih partikel).'; bentuk baku Jerman adalah 'Immerhin ist dieser Ansatz deutlich transparenter als der bisherige.' — Pilih satu partikel nuansa yang tepat sasaran sesuai niat pragmatik ('immerhin' = setidaknya ada kemajuan)."
  },
  "de-c2-u7-kosakata": {
    "headline": "Kolokasi Presisi Tajuk Rencana & Pidato",
    "subtitle": "Pahami kolokasi formal tajuk rencana dan pidato resmi seperti 'zum Ausdruck bringen', 'außer Zweifel stehen', dan 'Abhilfe schaffen'.",
    "items": [
      {
        "symbol": "zum Ausdruck bringen",
        "reading": "/tsʊm ˈaʊ̯sdʁʊk ˈbʁɪŋən/",
        "meaning": "Mengungkapkan secara tegas",
        "mnemonic": "'etwas zum Ausdruck bringen' — ungkapan resmi pidato dan tajuk rencana untuk 'mengungkapkan tegas'.",
        "speakText": "zum Ausdruck bringen"
      },
      {
        "symbol": "Folge leisten",
        "reading": "/ˈfɔlɡə ˈlaɪ̯stn̩/",
        "meaning": "Mematuhi (perintah/undangan)",
        "mnemonic": "'einer Sache (Dativ) Folge leisten' — Perfekt selalu dengan 'haben' ('Wir haben der Einladung Folge geleistet').",
        "speakText": "Folge leisten"
      },
      {
        "symbol": "außer Zweifel stehen",
        "reading": "/ˈaʊ̯sɐ ˈtsvaɪ̯fl̩ ˈʃteːən/",
        "meaning": "Tidak diragukan lagi",
        "mnemonic": "'außer Zweifel stehen' — selalu memakai verba 'stehen' untuk menyatakan hal yang mutlak pasti.",
        "speakText": "außer Zweifel stehen"
      },
      {
        "symbol": "in Mitleidenschaft ziehen",
        "reading": "/ɪn ˈmɪtlaɪ̯dn̩ʃaft ˈtsiːən/",
        "meaning": "Ikut terdampak rugi / rusak",
        "mnemonic": "'etwas in Mitleidenschaft ziehen' — membuat sektor atau pihak lain ikut menderita kerugian/kerusakan.",
        "speakText": "in Mitleidenschaft ziehen"
      },
      {
        "symbol": "Abhilfe schaffen",
        "reading": "/ˈaphɪlfə ˈʃafn̩/",
        "meaning": "Memberikan solusi perbaikan",
        "mnemonic": "'Abhilfe schaffen' — menghadirkan langkah perbaikan konkret ('bei Problemen nachhaltig Abhilfe schaffen').",
        "speakText": "Abhilfe schaffen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-007",
      "title": "Bedakan Verba Prefiks Terpisah & Melekat",
      "formula": "Trennbar (tekanan di prefiks → makna konkret) vs. Untrennbar (tekanan di akar → makna kiasan/abstrak)",
      "formulaReading": "Úmgehen (memutar / berinteraksi) vs. umgéhen (menghindari aturan/masalah)",
      "explanation": "Membedakan pasangan verba kembar (durch-, über-, um-, unter-, wieder-) yang berubah makna dan bentuk Perfekt-nya berdasarkan tekanan suku kata.",
      "examples": [
        {
          "jp": "Das Unternehmen darf geltende Umweltauflagen nicht einfach umgehen.",
          "reading": "/ʊmˈɡeːən/ (untrennbar: menghindari)",
          "id": "Perusahaan tidak boleh begitu saja menghindari regulasi lingkungan yang berlaku."
        },
        {
          "jp": "Er hat den gesamten Fachtext präzise ins Deutsche übersetzt.",
          "reading": "/yːbɐˈzɛtst/ (untrennbar: menerjemahkan)",
          "id": "Dia telah menerjemahkan seluruh teks teknis tersebut secara presisi ke dalam bahasa Jerman."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er hat die Vorschrift umgegangen.'; bentuk baku Jerman adalah 'Er hat die Vorschrift umgangen.' — 'umgehen' bermakna 'menghindari aturan' adalah untrennbar (tekanan di '-gehen'), sehingga Partizip II-nya tanpa '-ge-': 'umgangen'."
  },
  "de-c2-u7-tata-bahasa": {
    "headline": "Bedakan Verba Prefiks Terpisah & Melekat",
    "subtitle": "Bedakan pasangan verba kembar yang berubah pemisahan, tekanan suku kata, serta Partizip II-nya antara arti harfiah dan arti kiasan.",
    "items": [
      {
        "symbol": "ins Deutsche übersetzt (tak terpisah)",
        "reading": "/yːbɐˈzɛtst/",
        "meaning": "Tekanan di akar verb ('-setzt') = menerjemahkan (tanpa '-ge-')",
        "mnemonic": "Makna abstrak/kiasan tidak memakai '-ge-' pada Partizip II ('hat ins Deutsche übersetzt').",
        "speakText": "Sie hat den gesamten Vertrag präzise ins Deutsche übersetzt.",
        "speakMode": "example"
      },
      {
        "symbol": "ans Ufer übergesetzt (terpisah)",
        "reading": "/ˈyːbɐɡəˌzɛtst/",
        "meaning": "Tekanan di prefiks ('über-') = menyeberangkan (memakai '-ge-')",
        "mnemonic": "Makna spasial konkret selalu terpisah dan menyisipkan '-ge-' serta '-zu-' ('überzusetzen').",
        "speakText": "Die Fähre hat die Reisenden sicher ans andere Ufer übergesetzt.",
        "speakMode": "example"
      },
      {
        "symbol": "den Stau geschickt umfahren",
        "reading": "/deːn ʃtaʊ̯ ʊmˈfaːʁən/",
        "meaning": "Tak terpisah = mengitari macet; terpisah ('umgefahren') = menabrak!",
        "mnemonic": "Kesalahan tekanan pada 'umfahren' mengubah arti total antara 'menghindari' dan 'menabrak roboh'.",
        "speakText": "Zum Glück hat der Fahrer den Stau geschickt umfahren.",
        "speakMode": "example"
      },
      {
        "symbol": "seine Warnung wiederholt (tak terpisah)",
        "reading": "/viːdɐˈhoːlt/",
        "meaning": "'mengulang' (tak terpisah) vs. 'wiedergeholt' (mengambil kembali)",
        "mnemonic": "Dalam pidato dan berita C2, 'wiederholen' bermakna 'mengulang' selalu menyatu ('wiederholte').",
        "speakText": "Der Sprecher wiederholte seine Warnung vor der Presse zweimal.",
        "speakMode": "example"
      },
      {
        "symbol": "zum Kernthema übergehen (terpisah)",
        "reading": "/ˈyːbɐˌɡeːən/",
        "meaning": "'beralih ke topik baru' (+ zu) vs. 'mengabaikan' (tak terpisah)",
        "mnemonic": "'ging zum Kernthema über' = beralih topik; 'überging die Frage' = sengaja melewatkan pertanyaan.",
        "speakText": "Der Redner ging nach einer kurzen Einleitung zum eigentlichen Kernthema über.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-007",
      "title": "Bedakan Verba Prefiks Terpisah & Melekat",
      "formula": "Trennbar (tekanan di prefiks → makna konkret) vs. Untrennbar (tekanan di akar → makna kiasan/abstrak)",
      "formulaReading": "Úmgehen (memutar / berinteraksi) vs. umgéhen (menghindari aturan/masalah)",
      "explanation": "Membedakan pasangan verba kembar (durch-, über-, um-, unter-, wieder-) yang berubah makna dan bentuk Perfekt-nya berdasarkan tekanan suku kata.",
      "examples": [
        {
          "jp": "Das Unternehmen darf geltende Umweltauflagen nicht einfach umgehen.",
          "reading": "/ʊmˈɡeːən/ (untrennbar: menghindari)",
          "id": "Perusahaan tidak boleh begitu saja menghindari regulasi lingkungan yang berlaku."
        },
        {
          "jp": "Er hat den gesamten Fachtext präzise ins Deutsche übersetzt.",
          "reading": "/yːbɐˈzɛtst/ (untrennbar: menerjemahkan)",
          "id": "Dia telah menerjemahkan seluruh teks teknis tersebut secara presisi ke dalam bahasa Jerman."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er hat die Vorschrift umgegangen.'; bentuk baku Jerman adalah 'Er hat die Vorschrift umgangen.' — 'umgehen' bermakna 'menghindari aturan' adalah untrennbar (tekanan di '-gehen'), sehingga Partizip II-nya tanpa '-ge-': 'umgangen'."
  },
  "de-c2-u7-diskusi-goethe": {
    "headline": "Ulas Editorial & Makna Verba Kembar",
    "subtitle": "Perkaya ungkapan editorial dan diplomasi untuk menyatakan keberlakuan aturan, menjaga kerahasiaan, dan menutup sengketa secara elegan.",
    "items": [
      {
        "symbol": "zu Buche schlagen",
        "reading": "/tsu ˈbuːxə ˈʃlaːɡn̩/",
        "meaning": "Berdampak besar pada biaya/hasil",
        "mnemonic": "'zu Buche schlagen' — berdampak nyata pada angka biaya atau hasil akhir (biasanya bersama 'stark/erheblich').",
        "speakText": "zu Buche schlagen"
      },
      {
        "symbol": "in Kraft setzen",
        "reading": "/ɪn kʁaft ˈzɛtsn̩/",
        "meaning": "Memberlakukan secara resmi",
        "mnemonic": "'in Kraft setzen' — memberlakukan undang-undang/aturan secara aktif (antonim: 'außer Kraft setzen').",
        "speakText": "in Kraft setzen"
      },
      {
        "symbol": "einen Schlussstrich ziehen",
        "reading": "/ˈaɪ̯nən ˈʃlʊsʃtʁɪç ˈtsiːən/",
        "meaning": "Menutup bab persoalan secara tuntas",
        "mnemonic": "'einen Schlussstrich ziehen (unter + Akk)' — menutup tuntas sengketa atau babak masa lalu.",
        "speakText": "einen Schlussstrich ziehen"
      },
      {
        "symbol": "Gehör finden",
        "reading": "/ɡəˈhøːɐ̯ ˈfɪndn̩/",
        "meaning": "Didengarkan dan diperhatikan",
        "mnemonic": "'Gehör finden (bei + Dat)' — suara atau kritik yang akhirnya benar-benar didengarkan dan diperhatikan.",
        "speakText": "Gehör finden"
      },
      {
        "symbol": "Stillschweigen bewahren",
        "reading": "/ˈʃtɪlʃvaɪ̯ɡn̩ bəˈvaːʁən/",
        "meaning": "Menjaga kerahasiaan / tetap diam",
        "mnemonic": "'Stillschweigen bewahren (über + Akk)' — menjaga kerahasiaan mutlak dalam negosiasi atau proses hukum.",
        "speakText": "Stillschweigen bewahren"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-007",
      "title": "Bedakan Verba Prefiks Terpisah & Melekat",
      "formula": "Trennbar (tekanan di prefiks → makna konkret) vs. Untrennbar (tekanan di akar → makna kiasan/abstrak)",
      "formulaReading": "Úmgehen (memutar / berinteraksi) vs. umgéhen (menghindari aturan/masalah)",
      "explanation": "Membedakan pasangan verba kembar (durch-, über-, um-, unter-, wieder-) yang berubah makna dan bentuk Perfekt-nya berdasarkan tekanan suku kata.",
      "examples": [
        {
          "jp": "Das Unternehmen darf geltende Umweltauflagen nicht einfach umgehen.",
          "reading": "/ʊmˈɡeːən/ (untrennbar: menghindari)",
          "id": "Perusahaan tidak boleh begitu saja menghindari regulasi lingkungan yang berlaku."
        },
        {
          "jp": "Er hat den gesamten Fachtext präzise ins Deutsche übersetzt.",
          "reading": "/yːbɐˈzɛtst/ (untrennbar: menerjemahkan)",
          "id": "Dia telah menerjemahkan seluruh teks teknis tersebut secara presisi ke dalam bahasa Jerman."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er hat die Vorschrift umgegangen.'; bentuk baku Jerman adalah 'Er hat die Vorschrift umgangen.' — 'umgehen' bermakna 'menghindari aturan' adalah untrennbar (tekanan di '-gehen'), sehingga Partizip II-nya tanpa '-ge-': 'umgangen'."
  },
  "de-c2-u8-kosakata": {
    "headline": "Epistemologi, Premis & Ketajaman Logika",
    "subtitle": "Kuasai istilah filsafat ilmu dan penulisan akademik tingkat GDS mengenai epistemologi, premis, sesat pikir, kelogisan, dan konsistensi alur argumen.",
    "items": [
      {
        "symbol": "die Erkenntnistheorie",
        "reading": "/diː ɛɐ̯ˈkɛntnɪsteoˌʁiː/",
        "meaning": "Epistemologi / teori pengetahuan",
        "mnemonic": "'die Erkenntnistheorie' — cabang filsafat tentang sumber, struktur, dan batas keabsahan pengetahuan.",
        "speakText": "die Erkenntnistheorie"
      },
      {
        "symbol": "die Prämisse",
        "reading": "/diː pʁɛˈmɪsə/",
        "meaning": "Premis argumen",
        "mnemonic": "'die Prämisse' — asumsi awal pembangun argumen ('auf einer ungeprüften Prämisse beruhen').",
        "speakText": "die Prämisse"
      },
      {
        "symbol": "der Trugschluss",
        "reading": "/deːɐ̯ ˈtʁuːkʃlʊs/",
        "meaning": "Kesalahan logika (fallacy)",
        "mnemonic": "'der Trugschluss' — maskulin ('ein falscher Analogieschluss ist ein häufiger Trugschluss').",
        "speakText": "der Trugschluss"
      },
      {
        "symbol": "die Plausibilität",
        "reading": "/diː plaʊ̯zibiliˈtɛːt/",
        "meaning": "Plausibilitas / kelogisan",
        "mnemonic": "'die Plausibilität' — kolokasi ilmiah: 'an Plausibilität gewinnen / verlieren'.",
        "speakText": "die Plausibilität"
      },
      {
        "symbol": "die Stringenz",
        "reading": "/diː ʃtʁɪŋˈɡɛnts/",
        "meaning": "Kekuatan & konsistensi alur logika",
        "mnemonic": "'die Stringenz' — ketajaman dan kekokohan logika tanpa lompatan nalar ('gedankliche Stringenz').",
        "speakText": "die Stringenz"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-008",
      "title": "Batasi Klaim Riset & Eskalasi Argumen",
      "formula": "inwiefern / inwieweit (sejauh mana) • ungeachtet dessen, dass • geschweige denn (apalagi)",
      "formulaReading": "Es bleibt zu klären, inwieweit die Befunde übertragbar sind.",
      "explanation": "Merumuskan pertanyaan riset, membatasi generalisasi klaim, dan membangun eskalasi argumen ('geschweige denn').",
      "examples": [
        {
          "jp": "Die Studie untersucht, inwiefern digitale Lehrmittel die Langzeitmotivation beeinflussen.",
          "reading": "/ɪnˈviːfɛʁn diɡiˈtaːlə ˈleːɐ̯mɪtl̩/",
          "id": "Studi ini meneliti sejauh mana media ajar digital memengaruhi motivasi jangka panjang."
        },
        {
          "jp": "Die Frist reichte kaum für eine grobe Durchsicht, geschweige denn für eine umfassende Revision.",
          "reading": "/ɡəˈʃvaɪ̯ɡə dɛn/",
          "id": "Tenggat itu bahkan nyaris tak cukup untuk peninjauan kasar, apalagi untuk revisi menyeluruh."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er spricht sehr gut Englisch, geschweige denn Deutsch.'; bentuk baku Jerman adalah 'Er spricht kaum Englisch, geschweige denn Deutsch.' — 'geschweige denn' (apalagi) hanya boleh mengikuti konteks negatif atau sangat terbatas ('nicht / kaum / selten')."
  },
  "de-c2-u8-tata-bahasa": {
    "headline": "Batasi Klaim Riset & Eskalasi Argumen",
    "subtitle": "Rumuskan pertanyaan riset terukur ('inwieweit', 'inwiefern'), batasi generalisasi ('soweit'), dan bangun eskalasi argumen ('geschweige denn').",
    "items": [
      {
        "symbol": "untersucht, inwieweit die Plattformen wirken",
        "reading": "/ɪnˈviːvaɪ̯t/",
        "meaning": "'inwieweit' = sampai batas sejauh mana (mengukur jangkauan)",
        "mnemonic": "Menuntut susunan anak kalimat (verba di akhir) sebagai pertanyaan tak langsung dalam riset.",
        "speakText": "Die Studie untersucht, inwieweit digitale Lernplattformen die Chancengleichheit verbessern.",
        "speakMode": "example"
      },
      {
        "symbol": "nicht einmal grob, geschweige denn verlässlich",
        "reading": "/ɡəˈʃvaɪ̯ɡə dɛn/",
        "meaning": "'apalagi' setelah negasi 'nicht einmal / kaum'",
        "mnemonic": "Hanya boleh mengikuti klausa bernada negatif atau sangat minim; klausa setelahnya sejajar struktur.",
        "speakText": "Die Daten reichen nicht einmal für eine Schätzung aus, geschweige denn für eine Prognose.",
        "speakMode": "example"
      },
      {
        "symbol": "klären, inwiefern das übertragbar ist",
        "reading": "/ɪnˈviːfɛʁn/",
        "meaning": "'inwiefern' = dari segi / aspek apa sesuatu berlaku",
        "mnemonic": "Sedikit lebih menekankan aspek kualitatif dibandingkan 'inwieweit' yang menekankan kadar kuantitatif.",
        "speakText": "Es bleibt zu klären, inwiefern diese Prämisse auf andere Kontexte übertragbar ist.",
        "speakMode": "example"
      },
      {
        "symbol": "Ungeachtet dessen, dass es klein war",
        "reading": "/ˈʊnɡəˌaxtət ˈdɛsn̩ das/",
        "meaning": "Konsesi ilmiah tinggi: 'terlepas dari kenyataan bahwa'",
        "mnemonic": "Menekankan fakta tandingan tanpa meniadakan kebenaran klausa anak kalimat sesudah 'dass'.",
        "speakText": "Ungeachtet dessen, dass die Stichprobe klein war, lieferte die Analyse klare Muster.",
        "speakMode": "example"
      },
      {
        "symbol": "Soweit sich rekonstruieren lässt",
        "reading": "/zoˈvaɪ̯t zɪç ʁekɔnstʁuˈiːʁən lɛst/",
        "meaning": "Pembatas epistemik: 'sejauh yang dapat diketahui/direkonstruksi'",
        "mnemonic": "Rumus wajib penulisan akademik C2 agar peneliti tidak melampaui batas bukti datanya.",
        "speakText": "Soweit sich aus den Quellen rekonstruieren lässt, war der Entwurf keine Endfassung.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-008",
      "title": "Batasi Klaim Riset & Eskalasi Argumen",
      "formula": "inwiefern / inwieweit (sejauh mana) • ungeachtet dessen, dass • geschweige denn (apalagi)",
      "formulaReading": "Es bleibt zu klären, inwieweit die Befunde übertragbar sind.",
      "explanation": "Merumuskan pertanyaan riset, membatasi generalisasi klaim, dan membangun eskalasi argumen ('geschweige denn').",
      "examples": [
        {
          "jp": "Die Studie untersucht, inwiefern digitale Lehrmittel die Langzeitmotivation beeinflussen.",
          "reading": "/ɪnˈviːfɛʁn diɡiˈtaːlə ˈleːɐ̯mɪtl̩/",
          "id": "Studi ini meneliti sejauh mana media ajar digital memengaruhi motivasi jangka panjang."
        },
        {
          "jp": "Die Frist reichte kaum für eine grobe Durchsicht, geschweige denn für eine umfassende Revision.",
          "reading": "/ɡəˈʃvaɪ̯ɡə dɛn/",
          "id": "Tenggat itu bahkan nyaris tak cukup untuk peninjauan kasar, apalagi untuk revisi menyeluruh."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er spricht sehr gut Englisch, geschweige denn Deutsch.'; bentuk baku Jerman adalah 'Er spricht kaum Englisch, geschweige denn Deutsch.' — 'geschweige denn' (apalagi) hanya boleh mengikuti konteks negatif atau sangat terbatas ('nicht / kaum / selten')."
  },
  "de-c2-u8-diskusi-goethe": {
    "headline": "Bedah Kelemahan Logika & Premis Riset",
    "subtitle": "Siapkan verba dan adjektiva evaluasi ilmiah untuk membongkar premis lemah dan menguji kekokohan argumen dalam kolokium C2.",
    "items": [
      {
        "symbol": "postulieren",
        "reading": "/pɔstuˈliːʁən/",
        "meaning": "Mendalilkan / mengemukakan aksioma",
        "mnemonic": "'postulieren' — mengajukan suatu dalil atau aksioma dasar yang masih perlu diuji pembuktiannya.",
        "speakText": "postulieren"
      },
      {
        "symbol": "falsifizieren",
        "reading": "/falzifiˈtsiːʁən/",
        "meaning": "Memfalsifikasi / menguji bantahan",
        "mnemonic": "'falsifizieren' — menguji dan membuktikan kesalahan sebuah hipotesis lewat bukti tandingan (Popper).",
        "speakText": "falsifizieren"
      },
      {
        "symbol": "konstatieren",
        "reading": "/kɔnstaˈtiːʁən/",
        "meaning": "Menyatakan sebagai fakta temuan",
        "mnemonic": "'konstatieren' — menyatakan sesuatu sebagai temuan fakta yang teramati secara netral dan dingin.",
        "speakText": "konstatieren"
      },
      {
        "symbol": "schlüssig",
        "reading": "/ˈʃlʏsɪç/",
        "meaning": "Logis dan runtut tanpa celah",
        "mnemonic": "'schlüssig' — pasangan erat 'schlüssig und nachvollziehbar': alur penalaran rapat tanpa kontradiksi.",
        "speakText": "schlüssig"
      },
      {
        "symbol": "stichhaltig",
        "reading": "/ˈʃtɪçhaltɪç/",
        "meaning": "Kuat dan tahan uji kritik",
        "mnemonic": "'stichhaltig' — argumen atau bukti yang kokoh dan tahan uji kritik ('keine stichhaltigen Gegenargumente').",
        "speakText": "stichhaltig"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-008",
      "title": "Batasi Klaim Riset & Eskalasi Argumen",
      "formula": "inwiefern / inwieweit (sejauh mana) • ungeachtet dessen, dass • geschweige denn (apalagi)",
      "formulaReading": "Es bleibt zu klären, inwieweit die Befunde übertragbar sind.",
      "explanation": "Merumuskan pertanyaan riset, membatasi generalisasi klaim, dan membangun eskalasi argumen ('geschweige denn').",
      "examples": [
        {
          "jp": "Die Studie untersucht, inwiefern digitale Lehrmittel die Langzeitmotivation beeinflussen.",
          "reading": "/ɪnˈviːfɛʁn diɡiˈtaːlə ˈleːɐ̯mɪtl̩/",
          "id": "Studi ini meneliti sejauh mana media ajar digital memengaruhi motivasi jangka panjang."
        },
        {
          "jp": "Die Frist reichte kaum für eine grobe Durchsicht, geschweige denn für eine umfassende Revision.",
          "reading": "/ɡəˈʃvaɪ̯ɡə dɛn/",
          "id": "Tenggat itu bahkan nyaris tak cukup untuk peninjauan kasar, apalagi untuk revisi menyeluruh."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Er spricht sehr gut Englisch, geschweige denn Deutsch.'; bentuk baku Jerman adalah 'Er spricht kaum Englisch, geschweige denn Deutsch.' — 'geschweige denn' (apalagi) hanya boleh mengikuti konteks negatif atau sangat terbatas ('nicht / kaum / selten')."
  },
  "de-c2-u9-kosakata": {
    "headline": "Adjektiva & Verba Evaluasi Tingkat C2",
    "subtitle": "Kuasai kata sifat dan keterangan presisi tinggi ('unverzichtbar', 'unerlässlich', 'hinlänglich', 'maßgeblich', 'nachvollziehbar') untuk soal nuansa Goethe C2.",
    "items": [
      {
        "symbol": "unverzichtbar",
        "reading": "/ʊnfɛɐ̯ˈtsɪçtbaːɐ̯/",
        "meaning": "Mutlak tak dapat ditiadakan",
        "mnemonic": "'unverzichtbar (für + Akk)' — mutlak tidak boleh absen agar suatu sistem tetap berjalan.",
        "speakText": "unverzichtbar"
      },
      {
        "symbol": "unerlässlich",
        "reading": "/ʊnʔɛɐ̯ˈlɛslɪç/",
        "meaning": "Sangat esensial / wajib ada",
        "mnemonic": "'unerlässlich (für + Akk)' — sangat esensial sebagai syarat mutlak ('unerlässliche Voraussetzung').",
        "speakText": "unerlässlich"
      },
      {
        "symbol": "hinlänglich",
        "reading": "/ˈhɪnlɛŋlɪç/",
        "meaning": "Sudah cukup memadai / dikenal luas",
        "mnemonic": "'hinlänglich' — paling sering muncul dalam pasangan tetap 'hinlänglich bekannt' atau 'hinlänglich dokumentiert'.",
        "speakText": "hinlänglich"
      },
      {
        "symbol": "maßgeblich",
        "reading": "/ˈmaːsɡeːplɪç/",
        "meaning": "Berperan paling menentukan",
        "mnemonic": "'maßgeblich' — berkolokasi dengan 'beteiligt sein an (+ Dativ)' atau 'dazu beitragen' (berperan kunci).",
        "speakText": "maßgeblich"
      },
      {
        "symbol": "nachvollziehbar",
        "reading": "/ˈnaːxfɔltsiːbaːɐ̯/",
        "meaning": "Dapat diikuti dan dipahami logikanya",
        "mnemonic": "'nachvollziehbar' — tolok ukur objektivitas diskusi C2: logika yang bisa dimengerti meski kita tak sependapat.",
        "speakText": "nachvollziehbar"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-009",
      "title": "Pasangkan Kasus Tepat setelah Kata Sifat",
      "formula": "sich [Gen] bewusst sein • [Gen] mächtig sein • [Dat] gewachsen sein • imstande sein + zu",
      "formulaReading": "Wir sind uns der Tragweite dieser Entscheidung voll bewusst.",
      "explanation": "Menggunakan adjektiva dan frasa predikatif yang menuntut kasus Genitiv atau Dativ secara presisi.",
      "examples": [
        {
          "jp": "Die neue Leitung ist den komplexen Herausforderungen durchaus gewachsen.",
          "reading": "/deːn kɔmˈplɛksn̩ hɛˈʁaʊ̯sfɔʁdəʁʊŋən ɡəˈvaksn̩/",
          "id": "Kepemimpinan baru tersebut sungguh mampu menghadapi tantangan-tantangan yang kompleks."
        },
        {
          "jp": "Sie war sich der möglichen Konsequenzen von Anfang an bewusst.",
          "reading": "/vaːɐ̯ zɪç deːɐ̯ ˈmøːklɪçn̩ kɔnzeˈkvɛntsn̩ bəˈvʊst/",
          "id": "Dia menyadari kemungkinan konsekuensinya sejak awal."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich bin mir das Risiko bewusst.'; bentuk baku Jerman adalah 'Ich bin mir des Risikos bewusst.' — 'sich (Dat) + [Genitiv] + bewusst sein' menuntut kasus Genitiv ('des Risikos')."
  },
  "de-c2-u9-tata-bahasa": {
    "headline": "Pasangkan Kasus Tepat setelah Kata Sifat",
    "subtitle": "Pastikan pasangan kasus Genitiv, Dativ, atau infinitif yang tepat sesudah adjektiva dan frasa predikatif berregister tinggi.",
    "items": [
      {
        "symbol": "sich der Tragweite bewusst sein",
        "reading": "/deːɐ̯ ˈtʁaːkvaɪ̯tə bəˈvʊst zaɪ̯n/",
        "meaning": "'sich (Dat) + Genitiv + bewusst sein' = menyadari sepenuhnya",
        "mnemonic": "Selalu pasang kata ganti refleksif Dativ ('sich / mir / uns') disertai objek Genitiv.",
        "speakText": "Der Vorstand ist sich der Tragweite dieser Entscheidung voll bewusst.",
        "speakMode": "example"
      },
      {
        "symbol": "vierer Sprachen fließend mächtig sein",
        "reading": "/ˈfiːʁɐ ˈʃpʁaːxn̩ ˈmɛçtɪç zaɪ̯n/",
        "meaning": "'Genitiv + mächtig sein' = menguasai dengan mahir",
        "mnemonic": "Kata sifat 'mächtig' dan angka 'zwei/drei/vier' mengambil akhiran Genitiv '-er' tanpa artikel.",
        "speakText": "Die Diplomatin ist vierer Sprachen fließend mächtig.",
        "speakMode": "example"
      },
      {
        "symbol": "eines Kurswechsels fähig sein",
        "reading": "/ˈaɪ̯nəs ˈkʊʁsvɛksl̩s ˈfɛːɪç zaɪ̯n/",
        "meaning": "'Genitiv + fähig sein' = mampu melakukan (gaya tulis C2)",
        "mnemonic": "Lebih terpelajar dan ringkas dibanding pola sehari-hari 'zu einem Kurswechsel fähig sein'.",
        "speakText": "Nur wenige Institutionen sind eines radikalen Kurswechsels fähig.",
        "speakMode": "example"
      },
      {
        "symbol": "der Methode deutlich überlegen sein",
        "reading": "/deːɐ̯ meˈtoːdə yːbɐˈleːɡn̩ zaɪ̯n/",
        "meaning": "'Dativ + überlegen sein' = lebih unggul daripada ...",
        "mnemonic": "Seperti 'gewachsen sein' dan 'ebenbürtig sein', kata perbandingan ini menuntut kasus Dativ.",
        "speakText": "Das neue Verfahren ist der bisherigen Methode deutlich überlegen.",
        "speakMode": "example"
      },
      {
        "symbol": "nicht imstande sein, zu prüfen",
        "reading": "/nɪçt ɪmˈʃtandə zaɪ̯n/",
        "meaning": "'imstande sein + zu Infinitiv' = sanggup melakukan sesuatu",
        "mnemonic": "Pisahkan konstruksi infinitif panjang sesudah 'imstande' dengan koma ('nicht imstande, alles zu prüfen').",
        "speakText": "Die Behörde war nicht imstande, sämtliche Anträge fristgerecht zu prüfen.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-009",
      "title": "Pasangkan Kasus Tepat setelah Kata Sifat",
      "formula": "sich [Gen] bewusst sein • [Gen] mächtig sein • [Dat] gewachsen sein • imstande sein + zu",
      "formulaReading": "Wir sind uns der Tragweite dieser Entscheidung voll bewusst.",
      "explanation": "Menggunakan adjektiva dan frasa predikatif yang menuntut kasus Genitiv atau Dativ secara presisi.",
      "examples": [
        {
          "jp": "Die neue Leitung ist den komplexen Herausforderungen durchaus gewachsen.",
          "reading": "/deːn kɔmˈplɛksn̩ hɛˈʁaʊ̯sfɔʁdəʁʊŋən ɡəˈvaksn̩/",
          "id": "Kepemimpinan baru tersebut sungguh mampu menghadapi tantangan-tantangan yang kompleks."
        },
        {
          "jp": "Sie war sich der möglichen Konsequenzen von Anfang an bewusst.",
          "reading": "/vaːɐ̯ zɪç deːɐ̯ ˈmøːklɪçn̩ kɔnzeˈkvɛntsn̩ bəˈvʊst/",
          "id": "Dia menyadari kemungkinan konsekuensinya sejak awal."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich bin mir das Risiko bewusst.'; bentuk baku Jerman adalah 'Ich bin mir des Risikos bewusst.' — 'sich (Dat) + [Genitiv] + bewusst sein' menuntut kasus Genitiv ('des Risikos')."
  },
  "de-c2-u9-diskusi-goethe": {
    "headline": "Uji Nuansa Adjektiva dalam Wacana C2",
    "subtitle": "Latih kata kerja analitis tingkat C2 untuk menggambarkan keterkaitan fenomena, indikasi tren, dan kekurangan dasar pembuktian.",
    "items": [
      {
        "symbol": "einhergehen mit",
        "reading": "/aɪ̯nˈheːɐ̯ɡeːən mɪt/",
        "meaning": "Berjalan beriringan dengan",
        "mnemonic": "'einhergehen mit (+ Dativ)' — suatu fenomena berjalan beriringan atau membawa dampak ikutan tertentu.",
        "speakText": "einhergehen mit"
      },
      {
        "symbol": "sich abzeichnen",
        "reading": "/zɪç ˈaptsaɪ̯çnən/",
        "meaning": "Mulai terlihat tandanya",
        "mnemonic": "'sich abzeichnen' — tren, konflik, atau kesepakatan mulai tampak jelas tanda-tandanya.",
        "speakText": "sich abzeichnen"
      },
      {
        "symbol": "herausstellen",
        "reading": "/hɛˈʁaʊ̯sʃtɛlən/",
        "meaning": "Terbukti / menonjolkan",
        "mnemonic": "'sich herausstellen (als ...)' — pada akhirnya terbukti sebagai suatu fakta; bila transitif = menonjolkan.",
        "speakText": "herausstellen"
      },
      {
        "symbol": "entbehren",
        "reading": "/ɛntˈbeːʁən/",
        "meaning": "Tidak memiliki (mis. dasar fakta)",
        "mnemonic": "'entbehren (+ Genitiv)' — gaya sastra/yuridis bermakna 'sama sekali tidak memiliki', mis. 'entbehrt jeder Grundlage'.",
        "speakText": "entbehren"
      },
      {
        "symbol": "bedingen",
        "reading": "/bəˈdɪŋən/",
        "meaning": "Saling mensyaratkan / menyebabkan",
        "mnemonic": "'etwas (Akk) bedingen' — satu faktor saling mensyaratkan atau menimbulkan faktor lain secara timbal balik.",
        "speakText": "bedingen"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-009",
      "title": "Pasangkan Kasus Tepat setelah Kata Sifat",
      "formula": "sich [Gen] bewusst sein • [Gen] mächtig sein • [Dat] gewachsen sein • imstande sein + zu",
      "formulaReading": "Wir sind uns der Tragweite dieser Entscheidung voll bewusst.",
      "explanation": "Menggunakan adjektiva dan frasa predikatif yang menuntut kasus Genitiv atau Dativ secara presisi.",
      "examples": [
        {
          "jp": "Die neue Leitung ist den komplexen Herausforderungen durchaus gewachsen.",
          "reading": "/deːn kɔmˈplɛksn̩ hɛˈʁaʊ̯sfɔʁdəʁʊŋən ɡəˈvaksn̩/",
          "id": "Kepemimpinan baru tersebut sungguh mampu menghadapi tantangan-tantangan yang kompleks."
        },
        {
          "jp": "Sie war sich der möglichen Konsequenzen von Anfang an bewusst.",
          "reading": "/vaːɐ̯ zɪç deːɐ̯ ˈmøːklɪçn̩ kɔnzeˈkvɛntsn̩ bəˈvʊst/",
          "id": "Dia menyadari kemungkinan konsekuensinya sejak awal."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Ich bin mir das Risiko bewusst.'; bentuk baku Jerman adalah 'Ich bin mir des Risikos bewusst.' — 'sich (Dat) + [Genitiv] + bewusst sein' menuntut kasus Genitiv ('des Risikos')."
  },
  "de-c2-u10-kosakata": {
    "headline": "Sains Mutakhir, AI, Kuantum & Bioetika",
    "subtitle": "Pahami kosakata riset mutakhir mengenai kecerdasan buatan, jaringan saraf tiruan, bioetika, rekayasa genetika, dan komputasi kuantum.",
    "items": [
      {
        "symbol": "die künstliche Intelligenz",
        "reading": "/ˈkʏnstlɪçə ɪntɛliˈɡɛnts/",
        "meaning": "Kecerdasan buatan (AI)",
        "mnemonic": "'die künstliche Intelligenz' — perhatikan deklinasi tanpa artikel sesudah 'von': 'Anwendungen von künstlicher Intelligenz'.",
        "speakText": "die künstliche Intelligenz"
      },
      {
        "symbol": "das neuronale Netz",
        "reading": "/nɔɪ̯ʁoˈnaːlə nɛts/",
        "meaning": "Jaringan saraf tiruan",
        "mnemonic": "'das neuronale Netz' — netral ('ein tiefes neuronales Netz'), jamak: 'die neuronalen Netze'.",
        "speakText": "das neuronale Netz"
      },
      {
        "symbol": "die Bioethik",
        "reading": "/diː ˈbiːoʔeːtɪk/",
        "meaning": "Bioetika",
        "mnemonic": "'die Bioethik' — feminim tanpa bentuk jamak lazim ('in der Bioethik geht es um die Menschenwürde').",
        "speakText": "die Bioethik"
      },
      {
        "symbol": "die Gentechnik",
        "reading": "/diː ˈɡeːntɛçnɪk/",
        "meaning": "Rekayasa genetika",
        "mnemonic": "'die Gentechnik' — mengacu pada teknologi penyuntingan gen seperti CRISPR dalam medis dan etika.",
        "speakText": "die Gentechnik"
      },
      {
        "symbol": "die Quanteninformatik",
        "reading": "/diː ˈkvantn̩ʔɪnfɔʁmaˌtiːk/",
        "meaning": "Komputasi kuantum",
        "mnemonic": "'die Quanteninformatik' — sering dipasangkan dengan 'Rechenleistung' dan 'Verschlüsselungsverfahren'.",
        "speakText": "die Quanteninformatik"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-010",
      "title": "Selaraskan Ragam Bahasa Terpelajar & Kohesi",
      "formula": "Antitesis: nicht etwa A, sondern vielmehr B | Penekanan: eben jene / geradezu / gewissermaßen",
      "formulaReading": "Es geht nicht etwa um bloße Effizienz, sondern vielmehr um langfristige Resilienz.",
      "explanation": "Menyelaraskan register bahasa (Umgangssprache vs. Fach-/Bildungssprache), paralelisme retoris, dan kohesi teks utuh.",
      "examples": [
        {
          "jp": "Es handelt sich hierbei nicht etwa um ein Randphänomen, sondern vielmehr um einen tiefgreifenden Wandel.",
          "reading": "/nɪçt ˈɛtva ʊm aɪ̯n ˈʁantfɛnoˌmeːn ˈzɔndɐn ˈfiːlmeːɐ̯/",
          "id": "Hal ini sama sekali bukan sekadar fenomena pinggiran, melainkan perubahan yang mendalam."
        },
        {
          "jp": "Gerade darin liegt die eigentliche Pointe seiner Argumentation.",
          "reading": "/ɡəˈʁaːdə daˈʁɪn liːkt diː ˈaɪ̯ɡn̩tlɪçə ˈpo̯ɛ̃ːtə/",
          "id": "Justru di situlah letak inti tajam dari argumentasinya."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die Studie ist mega wichtig für die ganze Wissenschaft.'; bentuk baku Jerman adalah 'Die Studie besitzt für die gesamte Fachwelt richtungsweisende Bedeutung.' — Menyelaraskan diksi ('mega wichtig' = kolokial → 'richtungsweisende Bedeutung' = Bildungssprache) adalah kunci C2."
  },
  "de-c2-u10-tata-bahasa": {
    "headline": "Selaraskan Ragam Bahasa Terpelajar & Kohesi",
    "subtitle": "Selaraskan kalimat lisan menjadi ragam tulis terpelajar C2 dengan paralelisme retoris, rujukan balik presisi, dan konektor antarkalimat tingkat tinggi.",
    "items": [
      {
        "symbol": "Dies wirft erhebliche Probleme auf",
        "reading": "/diːs vɪʁft ɛɐ̯ˈheːplɪçə pʁoˈbleːmə aʊ̯f/",
        "meaning": "Alih ragam: 'macht Ärger' → 'wirft erhebliche Probleme auf'",
        "mnemonic": "'aufwerfen' adalah kata kerja andalan Bildungssprache untuk memunculkan isu, pertanyaan, atau masalah.",
        "speakText": "Diese technologische Entwicklung wirft erhebliche ethische Probleme auf.",
        "speakMode": "example"
      },
      {
        "symbol": "Neugier, Verantwortung und Augenmaß",
        "reading": "/ˈnɔɪ̯ɡiːɐ̯ fɛɐ̯ˈʔantvɔʁtʊŋ ʊnt ˈaʊ̯ɡn̩maːs/",
        "meaning": "Trikolon: tiga nomina sejajar untuk klimaks retoris pidato",
        "mnemonic": "Jaga kesetaraan kelas kata pada ketiga unsur agar ritme kalimat terdengar mantap dan berwibawa.",
        "speakText": "Fortschritt braucht Neugier, Verantwortung und Augenmaß.",
        "speakMode": "example"
      },
      {
        "symbol": "Ebendiese Risiken nicht ignorieren",
        "reading": "/ˈeːbn̩ˌdiːzə ˈʁiːzɪkn̩/",
        "meaning": "'ebendies-' merujuk balik secara presisi tinggi ('tepat hal itu')",
        "mnemonic": "Berubah akhiran mengikuti jenis & kasus nomina (mis. Dativ 'ebendieser Forderung', Jamak 'ebendiese').",
        "speakText": "Die Studie belegt klare Risiken; ebendiese darf die Politik nicht ignorieren.",
        "speakMode": "example"
      },
      {
        "symbol": "Nicht A, sondern B weist den Weg",
        "reading": "/nɪçt ˈblɪndə ˈzɔndɐn ˈkʁiːtɪʃə/",
        "meaning": "Antitesis tegas 'Nicht ..., sondern ...' membingkai posisi argumen",
        "mnemonic": "Gunakan 'sondern' (bukan 'aber') setelah negasi untuk membenturkan dua gagasan secara berlawanan.",
        "speakText": "Nicht blinde Technikfeindlichkeit, sondern kritische Gestaltungskompetenz weist den Weg.",
        "speakMode": "example"
      },
      {
        "symbol": "demgegenüber hinkt das Gesetz hinterher",
        "reading": "/ˈdeːmɡeːɡn̩ˌyːbɐ/",
        "meaning": "Konektor kontras C2 antarkalimat ('sebaliknya / berhadapan')",
        "mnemonic": "Letakkan di posisi 1 klausa utama (langsung diikuti verba Posisi 2) atau pakai titik koma di depannya.",
        "speakText": "Die Rechenleistung wächst exponentiell; demgegenüber hinkt die Gesetzgebung hinterher.",
        "speakMode": "example"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-010",
      "title": "Selaraskan Ragam Bahasa Terpelajar & Kohesi",
      "formula": "Antitesis: nicht etwa A, sondern vielmehr B | Penekanan: eben jene / geradezu / gewissermaßen",
      "formulaReading": "Es geht nicht etwa um bloße Effizienz, sondern vielmehr um langfristige Resilienz.",
      "explanation": "Menyelaraskan register bahasa (Umgangssprache vs. Fach-/Bildungssprache), paralelisme retoris, dan kohesi teks utuh.",
      "examples": [
        {
          "jp": "Es handelt sich hierbei nicht etwa um ein Randphänomen, sondern vielmehr um einen tiefgreifenden Wandel.",
          "reading": "/nɪçt ˈɛtva ʊm aɪ̯n ˈʁantfɛnoˌmeːn ˈzɔndɐn ˈfiːlmeːɐ̯/",
          "id": "Hal ini sama sekali bukan sekadar fenomena pinggiran, melainkan perubahan yang mendalam."
        },
        {
          "jp": "Gerade darin liegt die eigentliche Pointe seiner Argumentation.",
          "reading": "/ɡəˈʁaːdə daˈʁɪn liːkt diː ˈaɪ̯ɡn̩tlɪçə ˈpo̯ɛ̃ːtə/",
          "id": "Justru di situlah letak inti tajam dari argumentasinya."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die Studie ist mega wichtig für die ganze Wissenschaft.'; bentuk baku Jerman adalah 'Die Studie besitzt für die gesamte Fachwelt richtungsweisende Bedeutung.' — Menyelaraskan diksi ('mega wichtig' = kolokial → 'richtungsweisende Bedeutung' = Bildungssprache) adalah kunci C2."
  },
  "de-c2-u10-diskusi-goethe": {
    "headline": "Debat Etika AI & Retorika Pidato C2",
    "subtitle": "Kuasai verba dan kata sifat visioner untuk membahas inovasi teknologi, batas moral riset, dan dampak peradaban dalam pidato C2.",
    "items": [
      {
        "symbol": "modellieren",
        "reading": "/modeˈliːʁən/",
        "meaning": "Memodelkan secara matematis",
        "mnemonic": "'modellieren' — memetakan sistem rumit (iklim, epidemi, ekonomi) secara matematis dalam riset.",
        "speakText": "modellieren"
      },
      {
        "symbol": "entschlüsseln",
        "reading": "/ɛntˈʃlʏsl̩n/",
        "meaning": "Memecahkan kode / mengurai mekanisme",
        "mnemonic": "'entschlüsseln' — memecahkan kode biologis (genom) atau membongkar makna tersirat sebuah wacana.",
        "speakText": "entschlüsseln"
      },
      {
        "symbol": "skalieren",
        "reading": "/skaˈliːʁən/",
        "meaning": "Menskalakan sistem",
        "mnemonic": "'skalieren' — memperluas kapasitas solusi atau model dari skala uji coba menjadi skala masif.",
        "speakText": "skalieren"
      },
      {
        "symbol": "bahnbrechend",
        "reading": "/ˈbaːnbʁɛçn̩t/",
        "meaning": "Menciptakan terobosan besar",
        "mnemonic": "'bahnbrechend' — menggambarkan temuan atau studi yang benar-benar membuka era baru di bidangnya.",
        "speakText": "bahnbrechend"
      },
      {
        "symbol": "zukunftsweisend",
        "reading": "/ˈtsuːkʊnftsvaɪ̯zn̩t/",
        "meaning": "Membuka jalan masa depan",
        "mnemonic": "'zukunftsweisend' — bermakna visioner dan menentukan arah perkembangan dekade mendatang.",
        "speakText": "zukunftsweisend"
      }
    ],
    "grammarSummary": {
      "code": "GP-DE-C2-010",
      "title": "Selaraskan Ragam Bahasa Terpelajar & Kohesi",
      "formula": "Antitesis: nicht etwa A, sondern vielmehr B | Penekanan: eben jene / geradezu / gewissermaßen",
      "formulaReading": "Es geht nicht etwa um bloße Effizienz, sondern vielmehr um langfristige Resilienz.",
      "explanation": "Menyelaraskan register bahasa (Umgangssprache vs. Fach-/Bildungssprache), paralelisme retoris, dan kohesi teks utuh.",
      "examples": [
        {
          "jp": "Es handelt sich hierbei nicht etwa um ein Randphänomen, sondern vielmehr um einen tiefgreifenden Wandel.",
          "reading": "/nɪçt ˈɛtva ʊm aɪ̯n ˈʁantfɛnoˌmeːn ˈzɔndɐn ˈfiːlmeːɐ̯/",
          "id": "Hal ini sama sekali bukan sekadar fenomena pinggiran, melainkan perubahan yang mendalam."
        },
        {
          "jp": "Gerade darin liegt die eigentliche Pointe seiner Argumentation.",
          "reading": "/ɡəˈʁaːdə daˈʁɪn liːkt diː ˈaɪ̯ɡn̩tlɪçə ˈpo̯ɛ̃ːtə/",
          "id": "Justru di situlah letak inti tajam dari argumentasinya."
        }
      ]
    },
    "contrastiveTip": "Hindari 'Die Studie ist mega wichtig für die ganze Wissenschaft.'; bentuk baku Jerman adalah 'Die Studie besitzt für die gesamte Fachwelt richtungsweisende Bedeutung.' — Menyelaraskan diksi ('mega wichtig' = kolokial → 'richtungsweisende Bedeutung' = Bildungssprache) adalah kunci C2."
  }
}
