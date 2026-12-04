export type GermanPhonicsCategory = 'special' | 'tricky_az' | 'combinations'

export interface GermanPhonicsExample {
  word: string
  ipa: string
  friendlyReading: string
  meaning: string
}

export interface GermanPhonicsItem {
  id: string
  category: GermanPhonicsCategory
  symbol: string
  label: string
  ipa: string
  friendlySound: string
  typingFallback?: string
  mouthTip: string
  speakSample: string
  examples: [GermanPhonicsExample, GermanPhonicsExample]
}

export interface GermanPhonicsQuizItem {
  id: string
  prompt: string
  audioText: string
  answerId: string
  optionIds: [string, string, string, string]
  explanation: string
}

export const GERMAN_PHONICS_TABS: ReadonlyArray<{
  key: GermanPhonicsCategory
  label: string
  countLabel: string
  subtitle: string
}> = [
  {
    key: 'special',
    label: '4 Huruf Khusus',
    countLabel: 'Ä Ö Ü ß',
    subtitle: '3 huruf Umlaut + Eszett yang tidak ada di abjad Indonesia.',
  },
  {
    key: 'tricky_az',
    label: 'Huruf A–Z Jebakan',
    countLabel: '10 Huruf',
    subtitle: 'Huruf Latin yang bunyinya berbeda jauh dari Inggris maupun Indonesia.',
  },
  {
    key: 'combinations',
    label: 'Gabungan Bunyi',
    countLabel: '8 Pola',
    subtitle: 'Pasangan huruf khas Jerman yang menentukan cara baca kata pemula.',
  },
]

export const GERMAN_PHONICS_ITEMS: ReadonlyArray<GermanPhonicsItem> = [
  // ── 1. 4 HURUF KHUSUS (Ä, Ö, Ü, ß) ──
  {
    id: 'ae',
    category: 'special',
    symbol: 'Ä ä',
    label: 'A-Umlaut',
    ipa: '/ɛː/ atau /ɛ/',
    friendlySound: 'Dibaca seperti "e" terbuka pada kata "bebek" atau "merah"',
    typingFallback: 'ae',
    mouthTip:
      'Buka mulut sedikit lebih lebar dari huruf "e" biasa. Bila tidak ada keyboard Jerman, ketik "ae" (misal: Maedchen).',
    speakSample: 'Äpfel, Mädchen',
    examples: [
      { word: 'Mädchen', ipa: '/ˈmɛːtçən/', friendlyReading: 'MET-khen', meaning: 'Anak perempuan' },
      { word: 'Äpfel', ipa: '/ˈɛpfəl/', friendlyReading: 'EP-fel', meaning: 'Apel (jamak)' },
    ],
  },
  {
    id: 'oe',
    category: 'special',
    symbol: 'Ö ö',
    label: 'O-Umlaut',
    ipa: '/øː/ atau /œ/',
    friendlySound: 'Bibir bulat seperti "o", lidah mengucapkan "e"',
    typingFallback: 'oe',
    mouthTip:
      'Trik paling gampang: bentuk bibir bulat seperti mau bilang "O", lalu tahan bibirnya sambil ucapkan "E" panjang.',
    speakSample: 'schön, öffnen',
    examples: [
      { word: 'schön', ipa: '/ʃøːn/', friendlyReading: 'syoen', meaning: 'Indah / bagus' },
      { word: 'öffnen', ipa: '/ˈœfnən/', friendlyReading: 'oef-nen', meaning: 'Membuka' },
    ],
  },
  {
    id: 'ue',
    category: 'special',
    symbol: 'Ü ü',
    label: 'U-Umlaut',
    ipa: '/yː/ atau /ʏ/',
    friendlySound: 'Bibir maju bulat seperti "u", lidah mengucapkan "i"',
    typingFallback: 'ue',
    mouthTip:
      'Bentuk bibir maju seperti mau bersiul / bilang "U", lalu tahan dan ucapkan "I". Wajib dikuasai untuk kata "Tschüss"!',
    speakSample: 'Tschüss, über',
    examples: [
      { word: 'Tschüss', ipa: '/tʃʏs/', friendlyReading: 'cyues', meaning: 'Dadah / sampai jumpa' },
      { word: 'üben', ipa: '/ˈyːbn̩/', friendlyReading: 'yue-ben', meaning: 'Berlatih' },
    ],
  },
  {
    id: 'ss',
    category: 'special',
    symbol: 'ß',
    label: 'Huruf ß (s tajam)',
    ipa: '/s/',
    friendlySound: 'Selalu dibaca "s" tajam & desis (bukan "B"!)',
    typingFallback: 'ss',
    mouthTip:
      'Bentuknya memang mirip huruf B, tapi bunyinya selalu "S" tajam setelah vokal panjang atau gabungan vokal. Jangan pernah dibaca "b".',
    speakSample: 'Straße, heißen',
    examples: [
      { word: 'heißen', ipa: '/ˈhaɪ̯sn̩/', friendlyReading: 'HAI-sen', meaning: 'Bernama' },
      { word: 'Straße', ipa: '/ˈʃtʁaːsə/', friendlyReading: 'SYTRA-se', meaning: 'Jalan' },
    ],
  },

  // ── 2. HURUF A-Z JEBAKAN ──
  {
    id: 'j',
    category: 'tricky_az',
    symbol: 'J j',
    label: 'Jot',
    ipa: '/j/',
    friendlySound: 'Dibaca "y" seperti pada kata "ya"',
    mouthTip: 'Tidak pernah dibaca "j" seperti di bahasa Indonesia atau Inggris. "Ja" dibaca "ya".',
    speakSample: 'Ja, Jahr',
    examples: [
      { word: 'Ja', ipa: '/jaː/', friendlyReading: 'ya', meaning: 'Ya' },
      { word: 'Jahr', ipa: '/jaːɐ̯/', friendlyReading: 'yar', meaning: 'Tahun' },
    ],
  },
  {
    id: 'w',
    category: 'tricky_az',
    symbol: 'W w',
    label: 'We',
    ipa: '/v/',
    friendlySound: 'Dibaca "v" (gigi atas menyentuh bibir bawah)',
    mouthTip: 'Bunyi W Jerman sama persis dengan huruf V dalam bahasa Inggris ("very"). "Wasser" dibaca "Vaser".',
    speakSample: 'Wasser, woher',
    examples: [
      { word: 'Wasser', ipa: '/ˈvasɐ/', friendlyReading: 'VA-ser', meaning: 'Air' },
      { word: 'woher', ipa: '/voˈheːɐ̯/', friendlyReading: 'vo-HER', meaning: 'Dari mana' },
    ],
  },
  {
    id: 'v',
    category: 'tricky_az',
    symbol: 'V v',
    label: 'Fau',
    ipa: '/f/',
    friendlySound: 'Pada kata asli Jerman dibaca "f"',
    mouthTip: 'Di mayoritas kata Jerman (Vater, vier, viel), V dibaca "F". Hanya pada kata serapan (Vase, Visum) dibaca "v".',
    speakSample: 'Vater, vier',
    examples: [
      { word: 'Vater', ipa: '/ˈfaːtɐ/', friendlyReading: 'FA-ter', meaning: 'Ayah' },
      { word: 'vier', ipa: '/fiːɐ̯/', friendlyReading: 'fir', meaning: 'Empat' },
    ],
  },
  {
    id: 'z',
    category: 'tricky_az',
    symbol: 'Z z',
    label: 'Zett',
    ipa: '/ts/',
    friendlySound: 'Dibaca "ts" tajam (seperti "ts" di "cats")',
    mouthTip: 'Jangan dibaca "z" bergetar! Tempelkan ujung lidah lalu lepaskan tajam menjadi "ts": "Zeit" = "Tsait".',
    speakSample: 'Zeit, Zug',
    examples: [
      { word: 'Zeit', ipa: '/tsaɪ̯t/', friendlyReading: 'tsait', meaning: 'Waktu' },
      { word: 'Zug', ipa: '/tsuːk/', friendlyReading: 'tsuk', meaning: 'Kereta api' },
    ],
  },
  {
    id: 's',
    category: 'tricky_az',
    symbol: 'S s',
    label: 'Es (awal vokal)',
    ipa: '/z/',
    friendlySound: 'Di awal kata sebelum vokal dibaca "z" lembut',
    mouthTip: 'Saat huruf S berdiri di depan vokal (Sie, Sonne, sieben), getarkan pita suara menjadi "z" halus ("Zi", "Zone").',
    speakSample: 'Sie, Sonne',
    examples: [
      { word: 'Sie', ipa: '/ziː/', friendlyReading: 'zi', meaning: 'Anda (formal)' },
      { word: 'Sonne', ipa: '/ˈzɔnə/', friendlyReading: 'ZO-ne', meaning: 'Matahari' },
    ],
  },
  {
    id: 'r',
    category: 'tricky_az',
    symbol: 'R r',
    label: 'Er',
    ipa: '/ʁ/ atau /ɐ/',
    friendlySound: 'Gesekan tenggorokan lembut; di akhir kata seperti "a" ringan',
    mouthTip: 'Di awal kata (rot) terasa gesekan halus di belakang tenggorokan; di akhir suku kata (Mutter, wir) melemah seperti "-a" ringan.',
    speakSample: 'rot, wir',
    examples: [
      { word: 'rot', ipa: '/ʁoːt/', friendlyReading: 'rot (tenggorokan)', meaning: 'Merah' },
      { word: 'Mutter', ipa: '/ˈmʊtɐ/', friendlyReading: 'MU-ta', meaning: 'Ibu' },
    ],
  },
  {
    id: 'h',
    category: 'tricky_az',
    symbol: 'H h',
    label: 'H pemanjang vokal',
    ipa: '/h/ atau senyap',
    friendlySound: 'Di awal kata bunyi "h"; di tengah setelah vokal = pemanjang vokal',
    mouthTip: 'Jika H muncul setelah vokal (wohnen, fahren), huruf H-nya TIDAK dibaca, tapi vokal di depannya dibaca lebih panjang.',
    speakSample: 'Hallo, wohnen',
    examples: [
      { word: 'Hallo', ipa: '/haˈloː/', friendlyReading: 'ha-LO', meaning: 'Halo' },
      { word: 'wohnen', ipa: '/ˈvoːnən/', friendlyReading: 'VO-nen (o panjang)', meaning: 'Tinggal' },
    ],
  },
  {
    id: 'q',
    category: 'tricky_az',
    symbol: 'Qu qu',
    label: 'Qu',
    ipa: '/kv/',
    friendlySound: 'Selalu berpasangan dengan u dan dibaca "kv"',
    mouthTip: 'Dalam bahasa Jerman, Q selalu diikuti U dan dibunyikan "kv" (bukan "kw"): "Quelle" = "Kvele".',
    speakSample: 'Quelle, bequem',
    examples: [
      { word: 'Quelle', ipa: '/ˈkvɛlə/', friendlyReading: 'KVE-le', meaning: 'Sumber' },
      { word: 'bequem', ipa: '/bəˈkveːm/', friendlyReading: 'be-KVEM', meaning: 'Nyaman' },
    ],
  },
  {
    id: 'c',
    category: 'tricky_az',
    symbol: 'C c',
    label: 'Ce',
    ipa: '/k/ atau /ts/',
    friendlySound: 'Jarang berdiri sendiri; dibaca "k" (Café) atau "ts" sebelum e/i',
    mouthTip: 'Huruf C paling sering muncul dalam gabungan "ch", "ck", atau "sch", atau di kata serapan seperti "Café" dan "Computer".',
    speakSample: 'Café, Computer',
    examples: [
      { word: 'Café', ipa: '/kaˈfeː/', friendlyReading: 'ka-FE', meaning: 'Kafe' },
      { word: 'Cent', ipa: '/sɛnt/', friendlyReading: 'sent', meaning: 'Sen (Euro)' },
    ],
  },
  {
    id: 'y',
    category: 'tricky_az',
    symbol: 'Y y',
    label: 'Ypsilon',
    ipa: '/ʏ/ atau /yː/',
    friendlySound: 'Sering dibaca mirip "ü" pada kata serapan Yunani',
    mouthTip: 'Di kata seperti "Typ" atau "System", huruf Y dibaca sama persis dengan Ü (bibir bulat "u", lidah "i").',
    speakSample: 'System, Typ',
    examples: [
      { word: 'System', ipa: '/zʏsˈteːm/', friendlyReading: 'zues-TEM', meaning: 'Sistem' },
      { word: 'Handy', ipa: '/ˈhɛndi/', friendlyReading: 'HEN-di', meaning: 'Ponsel / HP' },
    ],
  },

  // ── 3. GABUNGAN BUNYI KHAS JERMAN ──
  {
    id: 'ei',
    category: 'combinations',
    symbol: 'ei',
    label: 'Gabungan ei',
    ipa: '/aɪ̯/',
    friendlySound: 'Selalu dibaca "ai" (seperti "hai")',
    mouthTip: 'Aturan emas pemula: lihat "ei", langsung baca "AI"! Jangan tertukar dengan "ie".',
    speakSample: 'eins, heißen',
    examples: [
      { word: 'eins', ipa: '/aɪ̯ns/', friendlyReading: 'ains', meaning: 'Satu (1)' },
      { word: 'mein', ipa: '/maɪ̯n/', friendlyReading: 'main', meaning: 'Milik saya' },
    ],
  },
  {
    id: 'ie',
    category: 'combinations',
    symbol: 'ie',
    label: 'Gabungan ie',
    ipa: '/iː/',
    friendlySound: 'Selalu dibaca "i" panjang (bukan "i-e")',
    mouthTip: 'Ingat triknya: bunyinya mengikuti huruf KEDUA! "ei" → aI, "ie" → I panjang ("wie" = "vi").',
    speakSample: 'wie, Wiedersehen',
    examples: [
      { word: 'wie', ipa: '/viː/', friendlyReading: 'vi (panjang)', meaning: 'Bagaimana' },
      { word: 'Wiedersehen', ipa: '/ˈviːdɐzeːən/', friendlyReading: 'VI-da-ze-en', meaning: 'Sampai jumpa' },
    ],
  },
  {
    id: 'eu',
    category: 'combinations',
    symbol: 'eu / äu',
    label: 'Gabungan eu & äu',
    ipa: '/ɔɪ̯/',
    friendlySound: 'Keduanya dibaca "oi" (seperti "amboi")',
    mouthTip: 'Baik "eu" (Deutsch, Euro) maupun "äu" (Häuser) memiliki bunyi yang persis sama: "OI".',
    speakSample: 'Deutsch, Euro',
    examples: [
      { word: 'Deutsch', ipa: '/dɔɪ̯tʃ/', friendlyReading: 'doitc', meaning: 'Bahasa Jerman' },
      { word: 'Euro', ipa: '/ˈɔɪ̯ʁo/', friendlyReading: 'OI-ro', meaning: 'Euro' },
    ],
  },
  {
    id: 'sch',
    category: 'combinations',
    symbol: 'sch',
    label: 'Gabungan 3 huruf sch',
    ipa: '/ʃ/',
    friendlySound: 'Dibaca "sy" lembut seperti "sh" di "she"',
    mouthTip: 'Tiga huruf "s-c-h" menyatu jadi 1 bunyi saja ("sy"). Contoh: "Schule" = "SYU-le".',
    speakSample: 'Schule, schön',
    examples: [
      { word: 'Schule', ipa: '/ˈʃuːlə/', friendlyReading: 'SYU-le', meaning: 'Sekolah' },
      { word: 'Tisch', ipa: '/tɪʃ/', friendlyReading: 'tisy', meaning: 'Meja' },
    ],
  },
  {
    id: 'ch',
    category: 'combinations',
    symbol: 'ch',
    label: '2 cara baca ch',
    ipa: '/ç/ atau /x/',
    friendlySound: 'Setelah e/i/ä/ö/ü = desis halus ("ih"); setelah a/o/u = "kh" ("Bukh")',
    mouthTip: 'Perhatikan vokal sebelumnya: "ich" (desis halus di langit-langit depan), sedangkan "Buch / Nacht" memakai "kh" belakang.',
    speakSample: 'ich, Buch',
    examples: [
      { word: 'ich', ipa: '/ɪç/', friendlyReading: 'ikh (halus)', meaning: 'Saya' },
      { word: 'Buch', ipa: '/buːx/', friendlyReading: 'bukh', meaning: 'Buku' },
    ],
  },
  {
    id: 'sp_st',
    category: 'combinations',
    symbol: 'sp- / st-',
    label: 'Awal kata sp & st',
    ipa: '/ʃp/ & /ʃt/',
    friendlySound: 'Di awal kata dibaca "syp-" / "syt-"',
    mouthTip: 'Hanya di AWAL kata atau suku kata inti: "sprechen" dibaca "SYPRE-khen", "Student" dibaca "SYTU-dent".',
    speakSample: 'sprechen, Student',
    examples: [
      { word: 'sprechen', ipa: '/ˈʃpʁɛçn̩/', friendlyReading: 'SYPRE-khen', meaning: 'Berbicara' },
      { word: 'Student', ipa: '/ʃtuˈdɛnt/', friendlyReading: 'sytu-DENT', meaning: 'Mahasiswa' },
    ],
  },
  {
    id: 'pf',
    category: 'combinations',
    symbol: 'pf',
    label: 'Bunyi pf',
    ipa: '/pf/',
    friendlySound: 'Gabungan cepat "p" langsung ke "f" dalam satu hembusan',
    mouthTip: 'Tutup bibir untuk "p", lalu langsung hembuskan "f" tanpa jeda: "Apfel", "Pferd".',
    speakSample: 'Apfel, Kopf',
    examples: [
      { word: 'Apfel', ipa: '/ˈapfəl/', friendlyReading: 'AP-fel', meaning: 'Apel' },
      { word: 'Kopf', ipa: '/kɔpf/', friendlyReading: 'kopf', meaning: 'Kepala' },
    ],
  },
  {
    id: 'ng',
    category: 'combinations',
    symbol: 'ng',
    label: 'Bunyi ng',
    ipa: '/ŋ/',
    friendlySound: 'Dibaca "ng" murni seperti bahasa Indonesia (tanpa "g" keras di akhir)',
    mouthTip: 'Kabar baik untuk penutur Indonesia: bunyi "ng" Jerman sama persis dengan "ng" pada kata "siang"!',
    speakSample: 'Übung, Zeitung',
    examples: [
      { word: 'Übung', ipa: '/ˈyːbʊŋ/', friendlyReading: 'YUE-bung', meaning: 'Latihan' },
      { word: 'Zeitung', ipa: '/ˈtsaɪ̯tʊŋ/', friendlyReading: 'TSAI-tung', meaning: 'Koran' },
    ],
  },
]

export const GERMAN_PHONICS_QUIZ: ReadonlyArray<GermanPhonicsQuizItem> = [
  {
    id: 'q1',
    prompt: 'Dengarkan suara kata ini. Huruf khusus mana yang kamu dengar?',
    audioText: 'Tschüss',
    answerId: 'ue',
    optionIds: ['ue', 'oe', 'ae', 'ss'],
    explanation: '"Tschüss" memakai huruf Ü (U-Umlaut): bibir bulat seperti "u", lidah mengucapkan "i".',
  },
  {
    id: 'q2',
    prompt: 'Dengarkan kata ini. Gabungan vokal mana yang menghasilkan bunyi "ai"?',
    audioText: 'eins',
    answerId: 'ei',
    optionIds: ['ei', 'ie', 'eu', 'ae'],
    explanation: 'Dalam bahasa Jerman, "ei" selalu dibaca "ai" (eins = ains), sedangkan "ie" dibaca "i" panjang.',
  },
  {
    id: 'q3',
    prompt: 'Dengarkan kata ini. Huruf khusus mana yang berbunyi "s" tajam?',
    audioText: 'Straße',
    answerId: 'ss',
    optionIds: ['ss', 'z', 's', 'sch'],
    explanation: '"Straße" memakai Eszett (ß) yang selalu dibaca "s" tajam setelah vokal panjang.',
  },
  {
    id: 'q4',
    prompt: 'Dengarkan kata ini. Huruf awal mana yang dibaca "v" di bahasa Jerman?',
    audioText: 'Wasser',
    answerId: 'w',
    optionIds: ['w', 'v', 'j', 'z'],
    explanation: 'Huruf W dalam bahasa Jerman ("Wasser") selalu dibaca "v", sedangkan V umumnya dibaca "f".',
  },
  {
    id: 'q5',
    prompt: 'Dengarkan kata ini. Kombinasi mana yang berbunyi "oi"?',
    audioText: 'Deutsch',
    answerId: 'eu',
    optionIds: ['eu', 'ei', 'ie', 'oe'],
    explanation: 'Gabungan "eu" (seperti pada "Deutsch" dan "Euro") selalu dibaca "oi".',
  },
  {
    id: 'q6',
    prompt: 'Dengarkan kata ini. Huruf awal mana yang dibaca "ts" tajam?',
    audioText: 'Zeit',
    answerId: 'z',
    optionIds: ['z', 's', 'w', 'j'],
    explanation: 'Huruf Z di bahasa Jerman ("Zeit", "Zug") selalu dibaca "ts" tajam, bukan "z" bergetar.',
  },
]
