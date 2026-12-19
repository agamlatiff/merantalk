import type { LessonIntroDeck } from './lessonIntroCards'

/**
 * French (fr) DELF A1 Lesson Intro Decks (Unit 0 – Unit 29) synced with SQL exercises.
 */
export const LESSON_INTRO_DECKS_FR_A1: Record<string, LessonIntroDeck> = {
  "fr-a1-u0-alfabet-aksen": {
    "headline": "Kenali Abjad Prancis dan Lima Aksen",
    "subtitle": "Pelajari perbedaan bunyi é, è, ê, à, ç, dan ù beserta nama ejaan abjad dasar Prancis.",
    "items": [
      {
        "symbol": "é (café)",
        "reading": "/ka.fe/",
        "meaning": "e tertutup tajam (Accent aigu)",
        "mnemonic": "Miring naik ke kanan: baca 'e' tajam seperti 'sate'. Contoh: café, étudiant.",
        "speakText": "café",
        "speakMode": "example"
      },
      {
        "symbol": "è (frère)",
        "reading": "/fʁɛʁ/",
        "meaning": "e terbuka lebar (Accent grave)",
        "mnemonic": "Miring turun ke kiri: buka rahang seperti 'bebek'. Contoh: frère, très.",
        "speakText": "frère",
        "speakMode": "example"
      },
      {
        "symbol": "ç (français)",
        "reading": "/fʁɑ̃.sɛ/",
        "meaning": "C berekor dibaca 's' sebelum a/o/u",
        "mnemonic": "Tanpa ekor c+a dibaca 'k', dengan cédille 'ç' berbunyi 's' lembut.",
        "speakText": "français",
        "speakMode": "example"
      },
      {
        "symbol": "où / à",
        "reading": "/u/ • /a/",
        "meaning": "où = di mana • à = di/ke/pada",
        "mnemonic": "Aksen turun pada 'à' dan 'où' tidak mengubah bunyi, tapi membedakan arti!",
        "speakText": "où, à"
      },
      {
        "symbol": "sœur (œ)",
        "reading": "/sœʁ/",
        "meaning": "saudara perempuan (ligatur œ)",
        "mnemonic": "Huruf o+e menyatu: bibir bulat 'o', lidah ucapkan 'e'.",
        "speakText": "sœur"
      }
    ],
    "zeroBeginnerGuide": {
      "title": "Baru Belajar Bahasa Prancis dari 0? Pahami 3 Kunci Ini",
      "cards": [
        {
          "badge": "Kunci 1",
          "heading": "5 Tanda Aksen Menentukan Lafal & Arti",
          "description": "Tanda é, è, ê, à, ù, dan ç bukan hiasan! é berbunyi 'e' tajam (café), è terbuka (frère), sedangkan à/où membedakan arti kata.",
          "example": "é (enak) vs è (bebek) • à (di/ke) vs a (punya) • ç = s lembut"
        },
        {
          "badge": "Kunci 2",
          "heading": "Huruf Akhir Sering Bisu, Kecuali CaReFuL",
          "description": "Huruf s, t, d, x, z, p di ujung kata umumnya TIDAK diucapkan! Konsonan C, R, F, L umumnya masih terbaca kecuali akhiran -er.",
          "example": "Paris → pa-RI • salut → sa-LÜ • beaucoup → bo-KU"
        },
        {
          "badge": "Kunci 3",
          "heading": "Élision (’) & Liaison Sambung Kata",
          "description": "Agar kalimat mengalir mulus tanpa terputus vokal, le/je/ce disingkat (l'hôtel, j'aime), dan konsonan bisu disambung ke vokal berikutnya.",
          "example": "le hôtel ✗ → l’hôtel ✓ • les‿amis → le-za-MI"
        }
      ]
    }
  },
  "fr-a1-u0-vokal-nasal": {
    "headline": "Bedakan Vokal U dan Bunyi Sengau",
    "subtitle": "Latih perbedaan penting 'u' vs 'ou' serta 3 kelompok vokal nasal: on, an/en, dan in/un.",
    "items": [
      {
        "symbol": "tu (u /y/) vs tout (ou /u/)",
        "reading": "/ty/ vs /tu/",
        "meaning": "kamu vs semua",
        "mnemonic": "Huruf 'u' bibir maju kecil mengucap i ('tü'); 'ou' bibir normal mengucap 'u' ('tu').",
        "speakText": "tu, tout",
        "speakMode": "example"
      },
      {
        "symbol": "bonjour (on /ɔ̃/)",
        "reading": "/bɔ̃.ʒuʁ/",
        "meaning": "halo (vokal nasal o)",
        "mnemonic": "Alirkan bunyi 'o' lewat hidung saat mengucap 'bon-' tanpa menyentuhkan huruf n!",
        "speakText": "bonjour"
      },
      {
        "symbol": "France (an/en /ɑ̃/)",
        "reading": "/fʁɑ̃s/",
        "meaning": "Prancis (vokal nasal a)",
        "mnemonic": "Pola an, am, en, em di akhir suku kata semuanya berbunyi 'a' sengau mantap.",
        "speakText": "France"
      },
      {
        "symbol": "matin (in/ain /ɛ̃/)",
        "reading": "/ma.tɛ̃/",
        "meaning": "pagi (vokal nasal e depan)",
        "mnemonic": "Pola in, im, ain, ein, un menarik sudut bibir ringan sambil mendengung.",
        "speakText": "matin"
      },
      {
        "symbol": "vous",
        "reading": "/vu/",
        "meaning": "Anda / kalian",
        "mnemonic": "Kombinasi 'ou' selalu bunyi 'u' Indonesia, sedangkan huruf akhir 's' tidak dibaca.",
        "speakText": "vous"
      }
    ]
  },
  "fr-a1-u0-gabungan-huruf": {
    "headline": "Baca Kombinasi Oi, Eau dan Ai",
    "subtitle": "Jangan baca ejaan Inggris! Pahami bahwa oi = 'wa', au/eau = 'o', ai/ei = 'e', dan eu/œu = 'eu'.",
    "items": [
      {
        "symbol": "moi / croissant (oi)",
        "reading": "/mwa/ • /kʁwa.sɑ̃/",
        "meaning": "saya / croissant (oi = wa)",
        "mnemonic": "Begitu melihat pasangan huruf 'oi', langsung baca 'wa'! Contoh: moi, toi, trois.",
        "speakText": "croissant",
        "speakMode": "example"
      },
      {
        "symbol": "eau / beaucoup",
        "reading": "/o/ • /bo.ku/",
        "meaning": "air / banyak (eau = o)",
        "mnemonic": "Tiga huruf e-a-u sekaligus berbunyi SATU huruf 'o' bulat!",
        "speakText": "eau, beaucoup"
      },
      {
        "symbol": "maison (ai / ei)",
        "reading": "/mɛ.zɔ̃/",
        "meaning": "rumah (ai = e)",
        "mnemonic": "Perangkap pemula: 'ai' dibaca 'e' (me-ZONG), BUKAN 'mai-son'!",
        "speakText": "maison"
      },
      {
        "symbol": "deux (eu)",
        "reading": "/dø/",
        "meaning": "dua (eu bulat)",
        "mnemonic": "Bulatkan bibir lembut saat mengucap 'eu' pada deux, jeudi, fleur.",
        "speakText": "deux"
      },
      {
        "symbol": "au revoir",
        "reading": "/o ʁə.vwaʁ/",
        "meaning": "sampai jumpa lagi",
        "mnemonic": "Gabungan dua aturan sekaligus: 'au' = o, lalu 'oi' = wa -> 'o re-VWAR'!",
        "speakText": "au revoir"
      }
    ]
  },
  "fr-a1-u0-konsonan-khas": {
    "headline": "Lafalkan Ch, Gn, Qu dan R Prancis",
    "subtitle": "Taklukkan bunyi ch ('sy'), gn ('ny'), qu ('k'), R tenggorokan, -ill ('y'), dan akhiran -tion.",
    "items": [
      {
        "symbol": "chocolat (ch = sy)",
        "reading": "/ʃɔ.kɔ.la/",
        "meaning": "cokelat (ch = sy)",
        "mnemonic": "Berbeda dari bahasa Inggris, 'ch' Prancis selalu lembut seperti 'syukur'!",
        "speakText": "chocolat"
      },
      {
        "symbol": "montagne (gn = ny)",
        "reading": "/mɔ̃.taɲ/",
        "meaning": "gunung (gn = ny)",
        "mnemonic": "Mirip persis huruf 'ny' bahasa Indonesia ('nyaman')!",
        "speakText": "montagne"
      },
      {
        "symbol": "qui / question (qu = k)",
        "reading": "/ki/ • /kɛs.tjɔ̃/",
        "meaning": "siapa / pertanyaan (u bisu)",
        "mnemonic": "Jangan ucapkan 'kwi'! Huruf 'u' setelah 'q' hanya penjaga bunyi 'k'.",
        "speakText": "question",
        "speakMode": "example"
      },
      {
        "symbol": "rue (R /ʁ/)",
        "reading": "/ʁy/",
        "meaning": "jalan (R tenggorokan)",
        "mnemonic": "Getarkan lembut pangkal tenggorokan belakang tanpa menggetarkan ujung lidah.",
        "speakText": "rue"
      },
      {
        "symbol": "station / famille (-tion / -ill)",
        "reading": "/sta.sjɔ̃/ • /fa.mij/",
        "meaning": "stasiun / keluarga",
        "mnemonic": "'-tion' selalu dibaca 'syong', sedangkan '-ille' pada famille mencair jadi 'y'.",
        "speakText": "famille",
        "speakMode": "example"
      }
    ]
  },
  "fr-a1-u0-huruf-bisu": {
    "headline": "Kenali Huruf Akhir Bisu dan CaReFuL",
    "subtitle": "Ketahui konsonan mana yang hilang di akhir kata vs huruf CaReFuL (C, R, F, L) yang tetap terdengar.",
    "items": [
      {
        "symbol": "salut / billet",
        "reading": "/sa.ly/ • /bi.jɛ/",
        "meaning": "hai / tiket (t akhir bisu)",
        "mnemonic": "T di ujung kata Prancis hampir selalu tidak diucapkan: 'salut' = sa-LÜ.",
        "speakText": "salut, billet"
      },
      {
        "symbol": "Paris / trois",
        "reading": "/pa.ʁi/ • /tʁwa/",
        "meaning": "Paris / tiga (s akhir bisu)",
        "mnemonic": "Huruf 's' penanda jamak dan akhir kata (les, chats, trois) selalu BISU di akhir!",
        "speakText": "Paris, trois"
      },
      {
        "symbol": "parler / parlez (-er/-ez)",
        "reading": "/paʁ.le/",
        "meaning": "berbicara / bicaralah",
        "mnemonic": "Meskipun ditulis -er atau -ez di akhir verba, r dan z BISU -> berbunyi 'e' tajam!",
        "speakText": "parler",
        "speakMode": "example"
      },
      {
        "symbol": "hôtel / sac (CaReFuL)",
        "reading": "/o.tɛl/ • /sak/",
        "meaning": "hotel / tas (C/R/F/L hidup)",
        "mnemonic": "Ingat rumus CaReFuL: akhiran C, R, F, L umumnya TETAP dibaca (sac, pour, chef, hôtel)!",
        "speakText": "hôtel",
        "speakMode": "example"
      },
      {
        "symbol": "grand / temps",
        "reading": "/ɡʁɑ̃/ • /tɑ̃/",
        "meaning": "besar / waktu",
        "mnemonic": "Pada 'temps', dua huruf akhir 'p' dan 's' bisu sekaligus!",
        "speakText": "grand, temps"
      }
    ]
  },
  "fr-a1-u0-liaison-elision": {
    "headline": "Sambung Kata dengan Liaison dan Élision",
    "subtitle": "Buat ucapan Prancis terdengar mengalir alami lewat pemendekan apostrof (’) dan jembatan bunyi antar kata.",
    "items": [
      {
        "symbol": "l’hôtel / l’école",
        "reading": "/lo.tɛl/ • /le.kɔl/",
        "meaning": "hotel / sekolah (élision le/la -> l’)",
        "mnemonic": "Di depan huruf vokal atau H bisu, vokal e/a pada le/la gugur jadi tanda petik l’!",
        "speakText": "l’hôtel, l’école"
      },
      {
        "symbol": "j’aime / j’habite",
        "reading": "/ʒɛm/ • /ʒa.bit/",
        "meaning": "saya suka / saya tinggal (je -> j’)",
        "mnemonic": "Tidak boleh bilang *je aime*! Singkat langsung menjadi j’aime / j’habite.",
        "speakText": "j’aime, j’habite"
      },
      {
        "symbol": "c’est",
        "reading": "/sɛ/",
        "meaning": "ini adalah (ce + est)",
        "mnemonic": "Frasa penunjuk paling sering di Prancis: ce + est melebur jadi 'c’est' (/sɛ/).",
        "speakText": "c’est"
      },
      {
        "symbol": "les‿amis",
        "reading": "/le.za.mi/",
        "meaning": "teman-teman (s liaison menjadi z)",
        "mnemonic": "Saat bertemu vokal, huruf s yang biasanya bisu hidup kembali menjadi bunyi 'z'!",
        "speakText": "les amis"
      },
      {
        "symbol": "un‿ami / vous‿avez",
        "reading": "/œ̃.na.mi/ • /vu.za.ve/",
        "meaning": "seorang teman / Anda punya",
        "mnemonic": "Liaison wajib antara penanda jumlah/subjek dengan kata benda atau kata kerjanya!",
        "speakText": "un‿ami, vous‿avez"
      }
    ]
  },
  "fr-a1-u1-kosakata-dasar": {
    "headline": "Menyapa Orang di Pagi hingga Sore",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Sapaan Hangat & Memperkenalkan Diri' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "bonjour",
        "reading": "/bɔ̃.ʒuʁ/",
        "meaning": "halo / selamat pagi–siang",
        "mnemonic": "Bunyi 'on' (/ɔ̃/) sengau seperti 'ong', dan huruf r di ujung lembut di tenggorokan.",
        "speakText": "bonjour",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "bonsoir",
        "reading": "/bɔ̃.swaʁ/",
        "meaning": "selamat sore–malam",
        "mnemonic": "Dipakai saat mulai gelap atau menyapa pelayan restoran di malam hari.",
        "speakText": "bonsoir",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "salut",
        "reading": "/sa.ly/",
        "meaning": "hai / dadah (akrab)",
        "mnemonic": "Huruf 't' di akhir senyap dan vokal 'u' diucapkan memonyongkan bibir (/y/).",
        "speakText": "salut",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Bonjour, je m’appelle Claire et je suis française.",
        "reading": "/bɔ̃.ʒuʁ ʒə ma.pɛl klɛʁ e ʒə sɥi fʁɑ̃.sɛz/",
        "meaning": "Halo, nama saya Claire dan saya orang Prancis.",
        "mnemonic": "Perkenalkan nama dengan je m’appelle + sifat kewarganegaraan.",
        "speakText": "Bonjour, je m’appelle Claire et je suis française.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "enchanté",
        "reading": "/ɑ̃.ʃɑ̃.te/",
        "meaning": "senang berkenalan",
        "mnemonic": "Ada dua huruf 'en/an' yang berbunyi nasal /ɑ̃/; tambah 'e' (enchantée) jika pembicara perempuan.",
        "speakText": "enchanté",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-001",
      "title": "Kata Kerja être (adalah) & s’appeler (bernama)",
      "formula": "Je suis / Tu es / Il est / Nous sommes  •  Je m’appelle [Nama]",
      "formulaReading": "/ʒə sɥi/ • /ʒə ma.pɛl/",
      "explanation": "Gunakan kata kerja tak beraturan 'être' untuk menyebut identitas, asal, dan kondisi, serta 's’appeler' saat memperkenalkan nama diri.",
      "examples": [
        {
          "jp": "Bonjour, je suis étudiant à Paris.",
          "reading": "/bɔ̃.ʒuʁ ʒə sɥi.ze.ty.djɑ̃ a pa.ʁi/",
          "id": "Halo, saya mahasiswa di Paris."
        },
        {
          "jp": "Je m’appelle Nadia et je suis indonésienne.",
          "reading": "/ʒə ma.pɛl na.dja e ʒə sɥi.zɛ̃.dɔ.ne.zjɛn/",
          "id": "Nama saya Nadia dan saya orang Indonesia."
        }
      ]
    }
  },
  "fr-a1-u1-kosakata-konteks": {
    "headline": "Menyebut Nama, Profesi & Asal",
    "subtitle": "Perluas kosakata 'Sapaan Hangat & Memperkenalkan Diri' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "étudiant",
        "reading": "/e.ty.djɑ̃/",
        "meaning": "mahasiswa (laki-laki)",
        "mnemonic": "Bentuk femininnya 'étudiante' (/e.ty.djɑ̃t/); tanpa artikel langsung sesudah 'je suis'.",
        "speakText": "étudiant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "professeur",
        "reading": "/pʁɔ.fɛ.sœʁ/",
        "meaning": "guru / dosen",
        "mnemonic": "Profesi tetap memakai être tanpa 'un/une': cukup katakan 'Elle est professeur'.",
        "speakText": "professeur",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "indonésien",
        "reading": "/ɛ̃.dɔ.ne.zjɛ̃/",
        "meaning": "orang / warga negara Indonesia",
        "mnemonic": "Akhiran '-ien' berbunyi sengau /jɛ̃/; bentuk perempuannya '-ienne' (/jɛn/).",
        "speakText": "indonésien",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vous êtes professeur ou étudiant à Paris ?",
        "reading": "/vu.zɛt pʁɔ.fɛ.sœʁ u e.ty.djɑ̃ a pa.ʁi/",
        "meaning": "Apakah Anda seorang guru atau mahasiswa di Paris?",
        "mnemonic": "Ingat liaison 'vous êtes' (/vu.zɛt/) tanpa artikel sebelum profesi.",
        "speakText": "Vous êtes professeur ou étudiant à Paris ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au revoir",
        "reading": "/o ʁə.vwaʁ/",
        "meaning": "sampai jumpa lagi",
        "mnemonic": "Secara harfiah berarti 'sampai bertemu kembali'; selalu sopan di toko atau kelas.",
        "speakText": "au revoir",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-001",
      "title": "Kata Kerja être (adalah) & s’appeler (bernama)",
      "formula": "Je suis / Tu es / Il est / Nous sommes  •  Je m’appelle [Nama]",
      "formulaReading": "/ʒə sɥi/ • /ʒə ma.pɛl/",
      "explanation": "Gunakan kata kerja tak beraturan 'être' untuk menyebut identitas, asal, dan kondisi, serta 's’appeler' saat memperkenalkan nama diri.",
      "examples": [
        {
          "jp": "Bonjour, je suis étudiant à Paris.",
          "reading": "/bɔ̃.ʒuʁ ʒə sɥi.ze.ty.djɑ̃ a pa.ʁi/",
          "id": "Halo, saya mahasiswa di Paris."
        },
        {
          "jp": "Je m’appelle Nadia et je suis indonésienne.",
          "reading": "/ʒə ma.pɛl na.dja e ʒə sɥi.zɛ̃.dɔ.ne.zjɛn/",
          "id": "Nama saya Nadia dan saya orang Indonesia."
        }
      ]
    }
  },
  "fr-a1-u1-pola-utama": {
    "headline": "Memperkenalkan Diri dengan être",
    "subtitle": "Pahami rumus GP-FR-A1-001 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Tu t’appelles comment et tu es d’où ?",
        "reading": "/ty ta.pɛl kɔ.mɑ̃ e ty ɛ du/",
        "meaning": "Siapa namamu dan dari mana asalmu?",
        "mnemonic": "Pertanyaan santai antar teman sebaya atau mahasiswa.",
        "speakText": "Tu t’appelles comment et tu es d’où ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous sommes amis et nous sommes très contents.",
        "reading": "/nu sɔm.za.mi e nu sɔm tʁɛ kɔ̃.tɑ̃/",
        "meaning": "Kami berteman dan kami sangat senang.",
        "mnemonic": "'Nous sommes' selalu diikuti bentuk jamak.",
        "speakText": "Nous sommes amis et nous sommes très contents.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bonjour",
        "reading": "/bɔ̃.ʒuʁ/",
        "meaning": "halo / selamat pagi–siang",
        "mnemonic": "Bunyi 'on' (/ɔ̃/) sengau seperti 'ong', dan huruf r di ujung lembut di tenggorokan.",
        "speakText": "bonjour",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "salut",
        "reading": "/sa.ly/",
        "meaning": "hai / dadah (akrab)",
        "mnemonic": "Huruf 't' di akhir senyap dan vokal 'u' diucapkan memonyongkan bibir (/y/).",
        "speakText": "salut",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-001",
      "title": "Kata Kerja être (adalah) & s’appeler (bernama)",
      "formula": "Je suis / Tu es / Il est / Nous sommes  •  Je m’appelle [Nama]",
      "formulaReading": "/ʒə sɥi/ • /ʒə ma.pɛl/",
      "explanation": "Gunakan kata kerja tak beraturan 'être' untuk menyebut identitas, asal, dan kondisi, serta 's’appeler' saat memperkenalkan nama diri.",
      "examples": [
        {
          "jp": "Bonjour, je suis étudiant à Paris.",
          "reading": "/bɔ̃.ʒuʁ ʒə sɥi.ze.ty.djɑ̃ a pa.ʁi/",
          "id": "Halo, saya mahasiswa di Paris."
        },
        {
          "jp": "Je m’appelle Nadia et je suis indonésienne.",
          "reading": "/ʒə ma.pɛl na.dja e ʒə sɥi.zɛ̃.dɔ.ne.zjɛn/",
          "id": "Nama saya Nadia dan saya orang Indonesia."
        }
      ]
    }
  },
  "fr-a1-u1-pola-terapan": {
    "headline": "Menanyakan Nama Lawan Bicara",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-001 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Il s’appelle Thomas et il est ingénieur.",
        "reading": "/il sa.pɛl tɔ.ma e i.lɛ.tɛ̃.ʒe.njœʁ/",
        "meaning": "Namanya Thomas dan dia seorang insinyur.",
        "mnemonic": "Profesi langsung diletakkan sesudah 'est' tanpa 'un'.",
        "speakText": "Il s’appelle Thomas et il est ingénieur.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Elles sont étudiantes en architecture à Bordeaux.",
        "reading": "/ɛl sɔ̃.te.ty.djɑ̃t ɑ̃.naʁ.ʃi.tɛk.tyʁ/",
        "meaning": "Mereka mahasiswi arsitektur di Bordeaux.",
        "mnemonic": "'Elles' merujuk kelompok perempuan atau kata benda feminin jamak.",
        "speakText": "Elles sont étudiantes en architecture à Bordeaux.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bonsoir",
        "reading": "/bɔ̃.swaʁ/",
        "meaning": "selamat sore–malam",
        "mnemonic": "Dipakai saat mulai gelap atau menyapa pelayan restoran di malam hari.",
        "speakText": "bonsoir",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "professeur",
        "reading": "/pʁɔ.fɛ.sœʁ/",
        "meaning": "guru / dosen",
        "mnemonic": "Profesi tetap memakai être tanpa 'un/une': cukup katakan 'Elle est professeur'.",
        "speakText": "professeur",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-001",
      "title": "Kata Kerja être (adalah) & s’appeler (bernama)",
      "formula": "Je suis / Tu es / Il est / Nous sommes  •  Je m’appelle [Nama]",
      "formulaReading": "/ʒə sɥi/ • /ʒə ma.pɛl/",
      "explanation": "Gunakan kata kerja tak beraturan 'être' untuk menyebut identitas, asal, dan kondisi, serta 's’appeler' saat memperkenalkan nama diri.",
      "examples": [
        {
          "jp": "Bonjour, je suis étudiant à Paris.",
          "reading": "/bɔ̃.ʒuʁ ʒə sɥi.ze.ty.djɑ̃ a pa.ʁi/",
          "id": "Halo, saya mahasiswa di Paris."
        },
        {
          "jp": "Je m’appelle Nadia et je suis indonésienne.",
          "reading": "/ʒə ma.pɛl na.dja e ʒə sɥi.zɛ̃.dɔ.ne.zjɛn/",
          "id": "Nama saya Nadia dan saya orang Indonesia."
        }
      ]
    }
  },
  "fr-a1-u1-dengar-baca": {
    "headline": "Memahami Audio Perkenalan di Kelas Baru",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Bonjour, je m’appelle Claire et je suis française.",
        "reading": "/bɔ̃.ʒuʁ ʒə ma.pɛl klɛʁ e ʒə sɥi fʁɑ̃.sɛz/",
        "meaning": "Halo, nama saya Claire dan saya orang Prancis.",
        "mnemonic": "Perkenalkan nama dengan je m’appelle + sifat kewarganegaraan.",
        "speakText": "Bonjour, je m’appelle Claire et je suis française.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "salut",
        "reading": "/sa.ly/",
        "meaning": "hai / dadah (akrab)",
        "mnemonic": "Huruf 't' di akhir senyap dan vokal 'u' diucapkan memonyongkan bibir (/y/).",
        "speakText": "salut",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "étudiant",
        "reading": "/e.ty.djɑ̃/",
        "meaning": "mahasiswa (laki-laki)",
        "mnemonic": "Bentuk femininnya 'étudiante' (/e.ty.djɑ̃t/); tanpa artikel langsung sesudah 'je suis'.",
        "speakText": "étudiant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "bonsoir",
        "reading": "/bɔ̃.swaʁ/",
        "meaning": "selamat sore–malam",
        "mnemonic": "Dipakai saat mulai gelap atau menyapa pelayan restoran di malam hari.",
        "speakText": "bonsoir",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au revoir",
        "reading": "/o ʁə.vwaʁ/",
        "meaning": "sampai jumpa lagi",
        "mnemonic": "Secara harfiah berarti 'sampai bertemu kembali'; selalu sopan di toko atau kelas.",
        "speakText": "au revoir",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-001",
      "title": "Kata Kerja être (adalah) & s’appeler (bernama)",
      "formula": "Je suis / Tu es / Il est / Nous sommes  •  Je m’appelle [Nama]",
      "formulaReading": "/ʒə sɥi/ • /ʒə ma.pɛl/",
      "explanation": "Gunakan kata kerja tak beraturan 'être' untuk menyebut identitas, asal, dan kondisi, serta 's’appeler' saat memperkenalkan nama diri.",
      "examples": [
        {
          "jp": "Bonjour, je suis étudiant à Paris.",
          "reading": "/bɔ̃.ʒuʁ ʒə sɥi.ze.ty.djɑ̃ a pa.ʁi/",
          "id": "Halo, saya mahasiswa di Paris."
        },
        {
          "jp": "Je m’appelle Nadia et je suis indonésienne.",
          "reading": "/ʒə ma.pɛl na.dja e ʒə sɥi.zɛ̃.dɔ.ne.zjɛn/",
          "id": "Nama saya Nadia dan saya orang Indonesia."
        }
      ]
    }
  },
  "fr-a1-u1-bicara-rakit": {
    "headline": "Berkenalan dengan Teman di Paris",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Sapaan Hangat & Memperkenalkan Diri'.",
    "items": [
      {
        "symbol": "Bonjour, je m’appelle Claire et je suis française.",
        "reading": "/bɔ̃.ʒuʁ ʒə ma.pɛl klɛʁ e ʒə sɥi fʁɑ̃.sɛz/",
        "meaning": "Halo, nama saya Claire dan saya orang Prancis.",
        "mnemonic": "Perkenalkan nama dengan je m’appelle + sifat kewarganegaraan.",
        "speakText": "Bonjour, je m’appelle Claire et je suis française.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "enchanté",
        "reading": "/ɑ̃.ʃɑ̃.te/",
        "meaning": "senang berkenalan",
        "mnemonic": "Ada dua huruf 'en/an' yang berbunyi nasal /ɑ̃/; tambah 'e' (enchantée) jika pembicara perempuan.",
        "speakText": "enchanté",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Elles sont étudiantes en architecture à Bordeaux.",
        "reading": "/ɛl sɔ̃.te.ty.djɑ̃t ɑ̃.naʁ.ʃi.tɛk.tyʁ/",
        "meaning": "Mereka mahasiswi arsitektur di Bordeaux.",
        "mnemonic": "'Elles' merujuk kelompok perempuan atau kata benda feminin jamak.",
        "speakText": "Elles sont étudiantes en architecture à Bordeaux.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "bonjour",
        "reading": "/bɔ̃.ʒuʁ/",
        "meaning": "halo / selamat pagi–siang",
        "mnemonic": "Bunyi 'on' (/ɔ̃/) sengau seperti 'ong', dan huruf r di ujung lembut di tenggorokan.",
        "speakText": "bonjour",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "indonésien",
        "reading": "/ɛ̃.dɔ.ne.zjɛ̃/",
        "meaning": "orang / warga negara Indonesia",
        "mnemonic": "Akhiran '-ien' berbunyi sengau /jɛ̃/; bentuk perempuannya '-ienne' (/jɛn/).",
        "speakText": "indonésien",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-001",
      "title": "Kata Kerja être (adalah) & s’appeler (bernama)",
      "formula": "Je suis / Tu es / Il est / Nous sommes  •  Je m’appelle [Nama]",
      "formulaReading": "/ʒə sɥi/ • /ʒə ma.pɛl/",
      "explanation": "Gunakan kata kerja tak beraturan 'être' untuk menyebut identitas, asal, dan kondisi, serta 's’appeler' saat memperkenalkan nama diri.",
      "examples": [
        {
          "jp": "Bonjour, je suis étudiant à Paris.",
          "reading": "/bɔ̃.ʒuʁ ʒə sɥi.ze.ty.djɑ̃ a pa.ʁi/",
          "id": "Halo, saya mahasiswa di Paris."
        },
        {
          "jp": "Je m’appelle Nadia et je suis indonésienne.",
          "reading": "/ʒə ma.pɛl na.dja e ʒə sɥi.zɛ̃.dɔ.ne.zjɛn/",
          "id": "Nama saya Nadia dan saya orang Indonesia."
        }
      ]
    }
  },
  "fr-a1-u2-kosakata-dasar": {
    "headline": "Mengenal Kata Sangkal Dasar",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menyangkal & Mengoreksi Informasi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "non",
        "reading": "/nɔ̃/",
        "meaning": "tidak / bukan",
        "mnemonic": "Vokal 'on' diucapkan sengau penuh tanpa menyentuhkan ujung lidah ke langit-langit.",
        "speakText": "non",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "oui",
        "reading": "/wi/",
        "meaning": "ya / benar",
        "mnemonic": "Diucapkan satu suku kata cepat /wi/; jawaban standar menyetujui pernyataan positif.",
        "speakText": "oui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "jamais",
        "reading": "/ʒa.mɛ/",
        "meaning": "tidak pernah",
        "mnemonic": "Menggantikan posisi 'pas' di belakang kata kerja: ne ... jamais berarti tidak pernah.",
        "speakText": "jamais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je ne parle pas italien, je parle indonésien.",
        "reading": "/ʒə nə paʁl pɑ.zi.ta.ljɛ̃/",
        "meaning": "Saya tidak berbicara bahasa Italia, saya berbahasa Indonesia.",
        "mnemonic": "Apitan baku: ne + verba konsonan + pas.",
        "speakText": "Je ne parle pas italien, je parle indonésien.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "rien",
        "reading": "/ʁjɛ̃/",
        "meaning": "tidak ada apa pun",
        "mnemonic": "Sering dipakai singkat di percakapan maupun apitan 'ne ... rien' (tidak tahu/beli apa-apa).",
        "speakText": "rien",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-002",
      "title": "Menyangkal Kalimat dengan ne ... pas",
      "formula": "Subjek + ne / n’ + Verb + pas (+ Pelengkap)",
      "formulaReading": "/ʒə nə paʁl pɑ/ • /il nɛ pɑ/",
      "explanation": "Untuk menyatakan 'tidak' atau 'bukan' dalam bahasa Prancis, apit kata kerja terkonjugasi di antara 'ne' dan 'pas'. Ubah 'ne' menjadi 'n’' di depan huruf vokal atau H bisu.",
      "examples": [
        {
          "jp": "Je ne parle pas espagnol.",
          "reading": "/ʒə nə paʁl pɑ ɛs.pa.ɲɔl/",
          "id": "Saya tidak berbicara bahasa Spanyol."
        },
        {
          "jp": "Il n’est pas à la maison ce matin.",
          "reading": "/il nɛ pɑ.za la mɛ.zɔ̃ sə ma.tɛ̃/",
          "id": "Dia tidak berada di rumah pagi ini."
        }
      ]
    }
  },
  "fr-a1-u2-kosakata-konteks": {
    "headline": "Menggunakan Elision di Depan Vokal",
    "subtitle": "Perluas kosakata 'Menyangkal & Mengoreksi Informasi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "désolé",
        "reading": "/de.zɔ.le/",
        "meaning": "maaf / turut menyesal",
        "mnemonic": "Lebih personal dari 'pardon'; dipakai saat tidak bisa memenuhi permintaan orang lain.",
        "speakText": "désolé",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "encore",
        "reading": "/ɑ̃.kɔʁ/",
        "meaning": "masih / lagi",
        "mnemonic": "Dalam apitan 'ne ... plus' berarti sudah tidak lagi; dengan kata positif 'encore' berarti masih.",
        "speakText": "encore",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "libre",
        "reading": "/libʁ/",
        "meaning": "luang / kosong",
        "mnemonic": "Cocok untuk menanyakan meja kosong di kafe atau jadwal waktu luang seseorang.",
        "speakText": "libre",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nous n’habitons pas dans le centre de Paris.",
        "reading": "/nu na.bi.tɔ̃ pɑ dɑ̃ lə sɑ̃tʁ/",
        "meaning": "Kami tidak tinggal di pusat kota Paris.",
        "mnemonic": "Wajib elision n’ di depan vokal maupun h muet.",
        "speakText": "Nous n’habitons pas dans le centre de Paris.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ouvert",
        "reading": "/u.vɛʁ/",
        "meaning": "buka / terbuka",
        "mnemonic": "Lawan katanya adalah 'fermé' (tutup); huruf 't' di akhir tidak dilafalkan pada bentuk maskulin.",
        "speakText": "ouvert",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-002",
      "title": "Menyangkal Kalimat dengan ne ... pas",
      "formula": "Subjek + ne / n’ + Verb + pas (+ Pelengkap)",
      "formulaReading": "/ʒə nə paʁl pɑ/ • /il nɛ pɑ/",
      "explanation": "Untuk menyatakan 'tidak' atau 'bukan' dalam bahasa Prancis, apit kata kerja terkonjugasi di antara 'ne' dan 'pas'. Ubah 'ne' menjadi 'n’' di depan huruf vokal atau H bisu.",
      "examples": [
        {
          "jp": "Je ne parle pas espagnol.",
          "reading": "/ʒə nə paʁl pɑ ɛs.pa.ɲɔl/",
          "id": "Saya tidak berbicara bahasa Spanyol."
        },
        {
          "jp": "Il n’est pas à la maison ce matin.",
          "reading": "/il nɛ pɑ.za la mɛ.zɔ̃ sə ma.tɛ̃/",
          "id": "Dia tidak berada di rumah pagi ini."
        }
      ]
    }
  },
  "fr-a1-u2-pola-utama": {
    "headline": "Mengapit Kata Kerja dengan ne...pas",
    "subtitle": "Pahami rumus GP-FR-A1-002 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Elle n’est pas fatiguée ce matin.",
        "reading": "/ɛl nɛ pɑ fa.ti.ɡe sə ma.tɛ̃/",
        "meaning": "Dia tidak merasa lelah pagi ini.",
        "mnemonic": "Perhatikan akhiran '-ée' menyesuaikan subjek perempuan 'Elle'.",
        "speakText": "Elle n’est pas fatiguée ce matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Tu ne travailles pas aujourd’hui ?",
        "reading": "/ty nə tʁa.vaj pɑ o.ʒuʁ.dɥi/",
        "meaning": "Apakah kamu tidak bekerja hari ini?",
        "mnemonic": "Gunakan nada bertanya di ujung kalimat.",
        "speakText": "Tu ne travailles pas aujourd’hui ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "non",
        "reading": "/nɔ̃/",
        "meaning": "tidak / bukan",
        "mnemonic": "Vokal 'on' diucapkan sengau penuh tanpa menyentuhkan ujung lidah ke langit-langit.",
        "speakText": "non",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "jamais",
        "reading": "/ʒa.mɛ/",
        "meaning": "tidak pernah",
        "mnemonic": "Menggantikan posisi 'pas' di belakang kata kerja: ne ... jamais berarti tidak pernah.",
        "speakText": "jamais",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-002",
      "title": "Menyangkal Kalimat dengan ne ... pas",
      "formula": "Subjek + ne / n’ + Verb + pas (+ Pelengkap)",
      "formulaReading": "/ʒə nə paʁl pɑ/ • /il nɛ pɑ/",
      "explanation": "Untuk menyatakan 'tidak' atau 'bukan' dalam bahasa Prancis, apit kata kerja terkonjugasi di antara 'ne' dan 'pas'. Ubah 'ne' menjadi 'n’' di depan huruf vokal atau H bisu.",
      "examples": [
        {
          "jp": "Je ne parle pas espagnol.",
          "reading": "/ʒə nə paʁl pɑ ɛs.pa.ɲɔl/",
          "id": "Saya tidak berbicara bahasa Spanyol."
        },
        {
          "jp": "Il n’est pas à la maison ce matin.",
          "reading": "/il nɛ pɑ.za la mɛ.zɔ̃ sə ma.tɛ̃/",
          "id": "Dia tidak berada di rumah pagi ini."
        }
      ]
    }
  },
  "fr-a1-u2-pola-terapan": {
    "headline": "Memperjelas Informasi Keliru",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-002 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ce restaurant n’est jamais fermé le week-end.",
        "reading": "/sə ʁɛs.to.ʁɑ̃ nɛ ʒa.mɛ fɛʁ.me/",
        "meaning": "Restoran ini tidak pernah tutup pada akhir pekan.",
        "mnemonic": "Jangan menggabungkan 'pas' dan 'jamais' dalam satu verba.",
        "speakText": "Ce restaurant n’est jamais fermé le week-end.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ils n’ont pas de billets pour le train de huit heures.",
        "reading": "/il nɔ̃ pɑ də bi.jɛ/",
        "meaning": "Mereka tidak mempunyai tiket untuk kereta pukul delapan.",
        "mnemonic": "'un/des' berubah menjadi 'de' sesudah 'ne ... pas'.",
        "speakText": "Ils n’ont pas de billets pour le train de huit heures.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "oui",
        "reading": "/wi/",
        "meaning": "ya / benar",
        "mnemonic": "Diucapkan satu suku kata cepat /wi/; jawaban standar menyetujui pernyataan positif.",
        "speakText": "oui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "encore",
        "reading": "/ɑ̃.kɔʁ/",
        "meaning": "masih / lagi",
        "mnemonic": "Dalam apitan 'ne ... plus' berarti sudah tidak lagi; dengan kata positif 'encore' berarti masih.",
        "speakText": "encore",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-002",
      "title": "Menyangkal Kalimat dengan ne ... pas",
      "formula": "Subjek + ne / n’ + Verb + pas (+ Pelengkap)",
      "formulaReading": "/ʒə nə paʁl pɑ/ • /il nɛ pɑ/",
      "explanation": "Untuk menyatakan 'tidak' atau 'bukan' dalam bahasa Prancis, apit kata kerja terkonjugasi di antara 'ne' dan 'pas'. Ubah 'ne' menjadi 'n’' di depan huruf vokal atau H bisu.",
      "examples": [
        {
          "jp": "Je ne parle pas espagnol.",
          "reading": "/ʒə nə paʁl pɑ ɛs.pa.ɲɔl/",
          "id": "Saya tidak berbicara bahasa Spanyol."
        },
        {
          "jp": "Il n’est pas à la maison ce matin.",
          "reading": "/il nɛ pɑ.za la mɛ.zɔ̃ sə ma.tɛ̃/",
          "id": "Dia tidak berada di rumah pagi ini."
        }
      ]
    }
  },
  "fr-a1-u2-dengar-baca": {
    "headline": "Memahami Audio Koreksi saat Percakapan",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je ne parle pas italien, je parle indonésien.",
        "reading": "/ʒə nə paʁl pɑ.zi.ta.ljɛ̃/",
        "meaning": "Saya tidak berbicara bahasa Italia, saya berbahasa Indonesia.",
        "mnemonic": "Apitan baku: ne + verba konsonan + pas.",
        "speakText": "Je ne parle pas italien, je parle indonésien.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "jamais",
        "reading": "/ʒa.mɛ/",
        "meaning": "tidak pernah",
        "mnemonic": "Menggantikan posisi 'pas' di belakang kata kerja: ne ... jamais berarti tidak pernah.",
        "speakText": "jamais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "désolé",
        "reading": "/de.zɔ.le/",
        "meaning": "maaf / turut menyesal",
        "mnemonic": "Lebih personal dari 'pardon'; dipakai saat tidak bisa memenuhi permintaan orang lain.",
        "speakText": "désolé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "oui",
        "reading": "/wi/",
        "meaning": "ya / benar",
        "mnemonic": "Diucapkan satu suku kata cepat /wi/; jawaban standar menyetujui pernyataan positif.",
        "speakText": "oui",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ouvert",
        "reading": "/u.vɛʁ/",
        "meaning": "buka / terbuka",
        "mnemonic": "Lawan katanya adalah 'fermé' (tutup); huruf 't' di akhir tidak dilafalkan pada bentuk maskulin.",
        "speakText": "ouvert",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-002",
      "title": "Menyangkal Kalimat dengan ne ... pas",
      "formula": "Subjek + ne / n’ + Verb + pas (+ Pelengkap)",
      "formulaReading": "/ʒə nə paʁl pɑ/ • /il nɛ pɑ/",
      "explanation": "Untuk menyatakan 'tidak' atau 'bukan' dalam bahasa Prancis, apit kata kerja terkonjugasi di antara 'ne' dan 'pas'. Ubah 'ne' menjadi 'n’' di depan huruf vokal atau H bisu.",
      "examples": [
        {
          "jp": "Je ne parle pas espagnol.",
          "reading": "/ʒə nə paʁl pɑ ɛs.pa.ɲɔl/",
          "id": "Saya tidak berbicara bahasa Spanyol."
        },
        {
          "jp": "Il n’est pas à la maison ce matin.",
          "reading": "/il nɛ pɑ.za la mɛ.zɔ̃ sə ma.tɛ̃/",
          "id": "Dia tidak berada di rumah pagi ini."
        }
      ]
    }
  },
  "fr-a1-u2-bicara-rakit": {
    "headline": "Menolak Halus dengan Kalimat Baku",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menyangkal & Mengoreksi Informasi'.",
    "items": [
      {
        "symbol": "Je ne parle pas italien, je parle indonésien.",
        "reading": "/ʒə nə paʁl pɑ.zi.ta.ljɛ̃/",
        "meaning": "Saya tidak berbicara bahasa Italia, saya berbahasa Indonesia.",
        "mnemonic": "Apitan baku: ne + verba konsonan + pas.",
        "speakText": "Je ne parle pas italien, je parle indonésien.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "rien",
        "reading": "/ʁjɛ̃/",
        "meaning": "tidak ada apa pun",
        "mnemonic": "Sering dipakai singkat di percakapan maupun apitan 'ne ... rien' (tidak tahu/beli apa-apa).",
        "speakText": "rien",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ils n’ont pas de billets pour le train de huit heures.",
        "reading": "/il nɔ̃ pɑ də bi.jɛ/",
        "meaning": "Mereka tidak mempunyai tiket untuk kereta pukul delapan.",
        "mnemonic": "'un/des' berubah menjadi 'de' sesudah 'ne ... pas'.",
        "speakText": "Ils n’ont pas de billets pour le train de huit heures.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "non",
        "reading": "/nɔ̃/",
        "meaning": "tidak / bukan",
        "mnemonic": "Vokal 'on' diucapkan sengau penuh tanpa menyentuhkan ujung lidah ke langit-langit.",
        "speakText": "non",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "libre",
        "reading": "/libʁ/",
        "meaning": "luang / kosong",
        "mnemonic": "Cocok untuk menanyakan meja kosong di kafe atau jadwal waktu luang seseorang.",
        "speakText": "libre",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-002",
      "title": "Menyangkal Kalimat dengan ne ... pas",
      "formula": "Subjek + ne / n’ + Verb + pas (+ Pelengkap)",
      "formulaReading": "/ʒə nə paʁl pɑ/ • /il nɛ pɑ/",
      "explanation": "Untuk menyatakan 'tidak' atau 'bukan' dalam bahasa Prancis, apit kata kerja terkonjugasi di antara 'ne' dan 'pas'. Ubah 'ne' menjadi 'n’' di depan huruf vokal atau H bisu.",
      "examples": [
        {
          "jp": "Je ne parle pas espagnol.",
          "reading": "/ʒə nə paʁl pɑ ɛs.pa.ɲɔl/",
          "id": "Saya tidak berbicara bahasa Spanyol."
        },
        {
          "jp": "Il n’est pas à la maison ce matin.",
          "reading": "/il nɛ pɑ.za la mɛ.zɔ̃ sə ma.tɛ̃/",
          "id": "Dia tidak berada di rumah pagi ini."
        }
      ]
    }
  },
  "fr-a1-u3-kosakata-dasar": {
    "headline": "Mengenal Benda di Meja Belajar",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Benda Kelas, Tas & Artikel Gender' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "un livre",
        "reading": "/œ̃ livʁ/",
        "meaning": "sebuah buku",
        "mnemonic": "Walaupun berakhiran '-e', 'livre' (buku) adalah kata benda maskulin -> pakai un/le.",
        "speakText": "un livre",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "une table",
        "reading": "/yn tabl/",
        "meaning": "sebuah meja",
        "mnemonic": "Sebagian besar benda berakhiran '-e' seperti 'table' dan 'chaise' bergender feminin.",
        "speakText": "une table",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un stylo",
        "reading": "/œ̃ sti.lo/",
        "meaning": "sebatang pulpen",
        "mnemonic": "Kata benda serapan atau berakhiran '-o' hampir selalu maskulin (un stylo, un vélo).",
        "speakText": "un stylo",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici un crayon et une gomme pour l’examen.",
        "reading": "/vwa.si œ̃ kʁɛ.jɔ̃ e yn ɡɔm/",
        "meaning": "Ini sebatang pensil dan sebuah penghapus untuk ujian.",
        "mnemonic": "Hafalkan benda baru selalu bersama artikel un/une.",
        "speakText": "Voici un crayon et une gomme pour l’examen.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une chaise",
        "reading": "/yn ʃɛz/",
        "meaning": "sebuah kursi",
        "mnemonic": "Bunyi 'ch' di Prancis lembut seperti 'sy' (/ʃ/), bukan 'c'.",
        "speakText": "une chaise",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-003",
      "title": "Artikel Benda Maskulin & Feminin: un/une & le/la/les",
      "formula": "un / le / l’ (Maskulin)  •  une / la / l’ (Feminin)  •  des / les (Jamak)",
      "formulaReading": "/œ̃/ • /yn/ • /lə/ • /la/ • /le/",
      "explanation": "Setiap kata benda dalam bahasa Prancis memiliki gender gramatikal maskulin atau feminin. Gunakan un/une/des untuk menyebut benda secara umum ('sebuah'), dan le/la/l’/les untuk benda yang spesifik atau konsep umum.",
      "examples": [
        {
          "jp": "J’ai un livre et une carte de la ville.",
          "reading": "/ʒɛ œ̃ livʁ e yn kaʁt də la vil/",
          "id": "Saya punya sebuah buku dan sebuah peta kota."
        },
        {
          "jp": "Le métro est rapide, mais les bus sont pratiques aussi.",
          "reading": "/lə me.tʁo ɛ ʁa.pid/",
          "id": "Metro itu cepat, tetapi bus-bus juga praktis."
        }
      ]
    }
  },
  "fr-a1-u3-kosakata-konteks": {
    "headline": "Membedakan Artikel Khusus & Jamak",
    "subtitle": "Perluas kosakata 'Benda Kelas, Tas & Artikel Gender' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "l’ordinateur",
        "reading": "/lɔʁ.di.na.tœʁ/",
        "meaning": "komputer / laptop",
        "mnemonic": "Berawalan huruf vokal 'o', jadi le + ordinateur dipangkas menjadi l’ordinateur.",
        "speakText": "l’ordinateur",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la clé",
        "reading": "/la kle/",
        "meaning": "kunci (pintu/kamar)",
        "mnemonic": "Kata feminin pendek ini selalu hadir dengan 'la clé' atau bentuk jamaknya 'les clés'.",
        "speakText": "la clé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "les cahiers",
        "reading": "/le ka.je/",
        "meaning": "buku-buku catatan",
        "mnemonic": "Huruf '-s' jamak di akhir 'cahiers' tidak berbunyi; tanda jamaknya terdengar pada artikel 'les' (/le/).",
        "speakText": "les cahiers",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "L’école commence à huit heures et demie.",
        "reading": "/le.kɔl kɔ.mɑ̃s a ɥi.tœʁ e də.mi/",
        "meaning": "Sekolah dimulai pukul setengah sembilan.",
        "mnemonic": "Artikel l’ berlaku untuk maskulin maupun feminin yang berawalan vokal/h muet.",
        "speakText": "L’école commence à huit heures et demie.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un sac",
        "reading": "/œ̃ sak/",
        "meaning": "sebuah tas",
        "mnemonic": "Huruf 'c' di akhir 'sac' dilafalkan jelas (/sak/). Benda maskulin berpasangan dengan 'un' atau 'le'.",
        "speakText": "un sac",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-003",
      "title": "Artikel Benda Maskulin & Feminin: un/une & le/la/les",
      "formula": "un / le / l’ (Maskulin)  •  une / la / l’ (Feminin)  •  des / les (Jamak)",
      "formulaReading": "/œ̃/ • /yn/ • /lə/ • /la/ • /le/",
      "explanation": "Setiap kata benda dalam bahasa Prancis memiliki gender gramatikal maskulin atau feminin. Gunakan un/une/des untuk menyebut benda secara umum ('sebuah'), dan le/la/l’/les untuk benda yang spesifik atau konsep umum.",
      "examples": [
        {
          "jp": "J’ai un livre et une carte de la ville.",
          "reading": "/ʒɛ œ̃ livʁ e yn kaʁt də la vil/",
          "id": "Saya punya sebuah buku dan sebuah peta kota."
        },
        {
          "jp": "Le métro est rapide, mais les bus sont pratiques aussi.",
          "reading": "/lə me.tʁo ɛ ʁa.pid/",
          "id": "Metro itu cepat, tetapi bus-bus juga praktis."
        }
      ]
    }
  },
  "fr-a1-u3-pola-utama": {
    "headline": "Memilih un, une atau des dengan Tepat",
    "subtitle": "Pahami rumus GP-FR-A1-003 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "J’achète des croissants chauds à la boulangerie.",
        "reading": "/ʒa.ʃɛt de kʁwa.sɑ̃ ʃo/",
        "meaning": "Saya membeli beberapa roti croissant hangat di toko roti.",
        "mnemonic": "Gunakan 'des' untuk benda jamak yang belum spesifik.",
        "speakText": "J’achète des croissants chauds à la boulangerie.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le téléphone de Marc sonne dans la cuisine.",
        "reading": "/lə te.le.fɔn də maʁk sɔn/",
        "meaning": "Ponsel milik Marc berdering di dapur.",
        "mnemonic": "Benda tertentu/spesifik memakai le/la/l’/les.",
        "speakText": "Le téléphone de Marc sonne dans la cuisine.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un livre",
        "reading": "/œ̃ livʁ/",
        "meaning": "sebuah buku",
        "mnemonic": "Walaupun berakhiran '-e', 'livre' (buku) adalah kata benda maskulin -> pakai un/le.",
        "speakText": "un livre",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "un stylo",
        "reading": "/œ̃ sti.lo/",
        "meaning": "sebatang pulpen",
        "mnemonic": "Kata benda serapan atau berakhiran '-o' hampir selalu maskulin (un stylo, un vélo).",
        "speakText": "un stylo",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-003",
      "title": "Artikel Benda Maskulin & Feminin: un/une & le/la/les",
      "formula": "un / le / l’ (Maskulin)  •  une / la / l’ (Feminin)  •  des / les (Jamak)",
      "formulaReading": "/œ̃/ • /yn/ • /lə/ • /la/ • /le/",
      "explanation": "Setiap kata benda dalam bahasa Prancis memiliki gender gramatikal maskulin atau feminin. Gunakan un/une/des untuk menyebut benda secara umum ('sebuah'), dan le/la/l’/les untuk benda yang spesifik atau konsep umum.",
      "examples": [
        {
          "jp": "J’ai un livre et une carte de la ville.",
          "reading": "/ʒɛ œ̃ livʁ e yn kaʁt də la vil/",
          "id": "Saya punya sebuah buku dan sebuah peta kota."
        },
        {
          "jp": "Le métro est rapide, mais les bus sont pratiques aussi.",
          "reading": "/lə me.tʁo ɛ ʁa.pid/",
          "id": "Metro itu cepat, tetapi bus-bus juga praktis."
        }
      ]
    }
  },
  "fr-a1-u3-pola-terapan": {
    "headline": "Menyebut Benda Spesifik dengan le & la",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-003 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Les étudiants cherchent la salle numéro quatre.",
        "reading": "/le.ze.ty.djɑ̃ ʃɛʁʃ la sal/",
        "meaning": "Para mahasiswa mencari ruang nomor empat.",
        "mnemonic": "'Les' selalu menghubungkan bunyi /z/ dengan vokal sesudahnya.",
        "speakText": "Les étudiants cherchent la salle numéro quatre.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Elle ferme la porte et ouvre les fenêtres.",
        "reading": "/ɛl fɛʁm la pɔʁt e uvʁ le fə.nɛtʁ/",
        "meaning": "Dia menutup pintu dan membuka jendela-jendela.",
        "mnemonic": "Lawan makna: fermer (menutup) vs ouvrir (membuka).",
        "speakText": "Elle ferme la porte et ouvre les fenêtres.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une table",
        "reading": "/yn tabl/",
        "meaning": "sebuah meja",
        "mnemonic": "Sebagian besar benda berakhiran '-e' seperti 'table' dan 'chaise' bergender feminin.",
        "speakText": "une table",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la clé",
        "reading": "/la kle/",
        "meaning": "kunci (pintu/kamar)",
        "mnemonic": "Kata feminin pendek ini selalu hadir dengan 'la clé' atau bentuk jamaknya 'les clés'.",
        "speakText": "la clé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-003",
      "title": "Artikel Benda Maskulin & Feminin: un/une & le/la/les",
      "formula": "un / le / l’ (Maskulin)  •  une / la / l’ (Feminin)  •  des / les (Jamak)",
      "formulaReading": "/œ̃/ • /yn/ • /lə/ • /la/ • /le/",
      "explanation": "Setiap kata benda dalam bahasa Prancis memiliki gender gramatikal maskulin atau feminin. Gunakan un/une/des untuk menyebut benda secara umum ('sebuah'), dan le/la/l’/les untuk benda yang spesifik atau konsep umum.",
      "examples": [
        {
          "jp": "J’ai un livre et une carte de la ville.",
          "reading": "/ʒɛ œ̃ livʁ e yn kaʁt də la vil/",
          "id": "Saya punya sebuah buku dan sebuah peta kota."
        },
        {
          "jp": "Le métro est rapide, mais les bus sont pratiques aussi.",
          "reading": "/lə me.tʁo ɛ ʁa.pid/",
          "id": "Metro itu cepat, tetapi bus-bus juga praktis."
        }
      ]
    }
  },
  "fr-a1-u3-dengar-baca": {
    "headline": "Memahami Audio Isi Tas Mahasiswa",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Voici un crayon et une gomme pour l’examen.",
        "reading": "/vwa.si œ̃ kʁɛ.jɔ̃ e yn ɡɔm/",
        "meaning": "Ini sebatang pensil dan sebuah penghapus untuk ujian.",
        "mnemonic": "Hafalkan benda baru selalu bersama artikel un/une.",
        "speakText": "Voici un crayon et une gomme pour l’examen.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un stylo",
        "reading": "/œ̃ sti.lo/",
        "meaning": "sebatang pulpen",
        "mnemonic": "Kata benda serapan atau berakhiran '-o' hampir selalu maskulin (un stylo, un vélo).",
        "speakText": "un stylo",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "l’ordinateur",
        "reading": "/lɔʁ.di.na.tœʁ/",
        "meaning": "komputer / laptop",
        "mnemonic": "Berawalan huruf vokal 'o', jadi le + ordinateur dipangkas menjadi l’ordinateur.",
        "speakText": "l’ordinateur",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "une table",
        "reading": "/yn tabl/",
        "meaning": "sebuah meja",
        "mnemonic": "Sebagian besar benda berakhiran '-e' seperti 'table' dan 'chaise' bergender feminin.",
        "speakText": "une table",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un sac",
        "reading": "/œ̃ sak/",
        "meaning": "sebuah tas",
        "mnemonic": "Huruf 'c' di akhir 'sac' dilafalkan jelas (/sak/). Benda maskulin berpasangan dengan 'un' atau 'le'.",
        "speakText": "un sac",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-003",
      "title": "Artikel Benda Maskulin & Feminin: un/une & le/la/les",
      "formula": "un / le / l’ (Maskulin)  •  une / la / l’ (Feminin)  •  des / les (Jamak)",
      "formulaReading": "/œ̃/ • /yn/ • /lə/ • /la/ • /le/",
      "explanation": "Setiap kata benda dalam bahasa Prancis memiliki gender gramatikal maskulin atau feminin. Gunakan un/une/des untuk menyebut benda secara umum ('sebuah'), dan le/la/l’/les untuk benda yang spesifik atau konsep umum.",
      "examples": [
        {
          "jp": "J’ai un livre et une carte de la ville.",
          "reading": "/ʒɛ œ̃ livʁ e yn kaʁt də la vil/",
          "id": "Saya punya sebuah buku dan sebuah peta kota."
        },
        {
          "jp": "Le métro est rapide, mais les bus sont pratiques aussi.",
          "reading": "/lə me.tʁo ɛ ʁa.pid/",
          "id": "Metro itu cepat, tetapi bus-bus juga praktis."
        }
      ]
    }
  },
  "fr-a1-u3-bicara-rakit": {
    "headline": "Menanyakan Pemilik Barang di Kelas",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Benda Kelas, Tas & Artikel Gender'.",
    "items": [
      {
        "symbol": "Voici un crayon et une gomme pour l’examen.",
        "reading": "/vwa.si œ̃ kʁɛ.jɔ̃ e yn ɡɔm/",
        "meaning": "Ini sebatang pensil dan sebuah penghapus untuk ujian.",
        "mnemonic": "Hafalkan benda baru selalu bersama artikel un/une.",
        "speakText": "Voici un crayon et une gomme pour l’examen.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "une chaise",
        "reading": "/yn ʃɛz/",
        "meaning": "sebuah kursi",
        "mnemonic": "Bunyi 'ch' di Prancis lembut seperti 'sy' (/ʃ/), bukan 'c'.",
        "speakText": "une chaise",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Elle ferme la porte et ouvre les fenêtres.",
        "reading": "/ɛl fɛʁm la pɔʁt e uvʁ le fə.nɛtʁ/",
        "meaning": "Dia menutup pintu dan membuka jendela-jendela.",
        "mnemonic": "Lawan makna: fermer (menutup) vs ouvrir (membuka).",
        "speakText": "Elle ferme la porte et ouvre les fenêtres.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "un livre",
        "reading": "/œ̃ livʁ/",
        "meaning": "sebuah buku",
        "mnemonic": "Walaupun berakhiran '-e', 'livre' (buku) adalah kata benda maskulin -> pakai un/le.",
        "speakText": "un livre",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "les cahiers",
        "reading": "/le ka.je/",
        "meaning": "buku-buku catatan",
        "mnemonic": "Huruf '-s' jamak di akhir 'cahiers' tidak berbunyi; tanda jamaknya terdengar pada artikel 'les' (/le/).",
        "speakText": "les cahiers",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-003",
      "title": "Artikel Benda Maskulin & Feminin: un/une & le/la/les",
      "formula": "un / le / l’ (Maskulin)  •  une / la / l’ (Feminin)  •  des / les (Jamak)",
      "formulaReading": "/œ̃/ • /yn/ • /lə/ • /la/ • /le/",
      "explanation": "Setiap kata benda dalam bahasa Prancis memiliki gender gramatikal maskulin atau feminin. Gunakan un/une/des untuk menyebut benda secara umum ('sebuah'), dan le/la/l’/les untuk benda yang spesifik atau konsep umum.",
      "examples": [
        {
          "jp": "J’ai un livre et une carte de la ville.",
          "reading": "/ʒɛ œ̃ livʁ e yn kaʁt də la vil/",
          "id": "Saya punya sebuah buku dan sebuah peta kota."
        },
        {
          "jp": "Le métro est rapide, mais les bus sont pratiques aussi.",
          "reading": "/lə me.tʁo ɛ ʁa.pid/",
          "id": "Metro itu cepat, tetapi bus-bus juga praktis."
        }
      ]
    }
  },
  "fr-a1-u4-kosakata-dasar": {
    "headline": "Menyebut Usia dengan avoir",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Usia, Kepemilikan & Kondisi Fisik' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "faim",
        "reading": "/fɛ̃/",
        "meaning": "rasa lapar (j’ai faim)",
        "mnemonic": "Orang Prancis tidak bilang 'saya adalah lapar', melainkan 'saya mempunyai lapar' (j’ai faim).",
        "speakText": "J’ai faim",
        "speakMode": "example",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "soif",
        "reading": "/swaf/",
        "meaning": "rasa haus (j’ai soif)",
        "mnemonic": "Gabungan 'oi' dibaca /wa/ -> soif (/swaf/); pakailah dengan 'j’ai soif'.",
        "speakText": "Nous avons soif",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "froid",
        "reading": "/fʁwa/",
        "meaning": "rasa kedinginan (j’ai froid)",
        "mnemonic": "Huruf 'd' di ujung 'froid' bisu! Cukup bunyikan /fʁwa/.",
        "speakText": "froid",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "J’ai vingt-deux ans et j’ai un frère à Bandung.",
        "reading": "/ʒe vɛ̃t.dø.zɑ̃ e ʒe œ̃ fʁɛʁ/",
        "meaning": "Saya berumur dua puluh dua tahun dan punya seorang saudara laki-laki di Bandung.",
        "mnemonic": "Elision je + ai selalu menjadi j’ai (/ʒe/).",
        "speakText": "J’ai vingt-deux ans et j’ai un frère à Bandung.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "chaud",
        "reading": "/ʃo/",
        "meaning": "rasa kepanasan (j’ai chaud)",
        "mnemonic": "Huruf 'd' di akhir 'chaud' juga bisu (/ʃo/), persis kebalikan dari 'froid'.",
        "speakText": "chaud",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-004",
      "title": "Kata Kerja avoir (Punya) & Ungkapan Umur/Rasa",
      "formula": "J’ai / Tu as / Il a / Nous avons / Vous avez / Ils ont",
      "formulaReading": "/ʒe/ • /ty a/ • /nu.za.vɔ̃/",
      "explanation": "Kata kerja 'avoir' berarti memiliki, sekaligus wajib dipakai dalam bahasa Prancis untuk menyebutkan usia ('avoir ... ans') serta rasa lapar, haus, panas, atau dingin.",
      "examples": [
        {
          "jp": "J’ai vingt-deux ans et j’ai un chat.",
          "reading": "/ʒɛ vɛ̃t.dø.zɑ̃ e ʒɛ œ̃ ʃa/",
          "id": "Saya berumur 22 tahun dan punya seekor kucing."
        },
        {
          "jp": "Vous avez faim ou vous avez soif ?",
          "reading": "/vu.za.ve fɛ̃ u vu.za.ve swaf/",
          "id": "Apakah Anda lapar atau haus?"
        }
      ]
    }
  },
  "fr-a1-u4-kosakata-konteks": {
    "headline": "Mengungkapkan Lapar, Haus & Panas",
    "subtitle": "Perluas kosakata 'Usia, Kepemilikan & Kondisi Fisik' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "sommeil",
        "reading": "/sɔ.mɛj/",
        "meaning": "rasa mengantuk (j’ai sommeil)",
        "mnemonic": "Akhiran '-eil' berbunyi lembut seperti '-ey' (/sɔ.mɛj/).",
        "speakText": "sommeil",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "vingt ans",
        "reading": "/vɛ̃.tɑ̃/",
        "meaning": "dua puluh tahun",
        "mnemonic": "Selalu sertakan kata 'ans' setelah angka saat menyebut umur seseorang.",
        "speakText": "J’ai vingt ans",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un passeport",
        "reading": "/œ̃ pas.pɔʁ/",
        "meaning": "sebuah paspor",
        "mnemonic": "Huruf 't' di ujung senyap (/pas.pɔʁ/); barang wajib saat mengurus dokumen atau terbang.",
        "speakText": "un passeport",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Quel âge avez-vous et où travaillez-vous ?",
        "reading": "/kɛ.laʒ a.ve vu/",
        "meaning": "Berapa umur Anda dan di mana Anda bekerja?",
        "mnemonic": "Avez-vous menghubungkan bunyi z: /a.ve.vu/.",
        "speakText": "Quel âge avez-vous et où travaillez-vous ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "besoin",
        "reading": "/bə.zwɛ̃/",
        "meaning": "kebutuhan (avoir besoin de)",
        "mnemonic": "Ungkapan sangat berguna di loket/toko: 'J’ai besoin d’un plan de métro'.",
        "speakText": "J’ai besoin d’aide",
        "speakMode": "example",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-004",
      "title": "Kata Kerja avoir (Punya) & Ungkapan Umur/Rasa",
      "formula": "J’ai / Tu as / Il a / Nous avons / Vous avez / Ils ont",
      "formulaReading": "/ʒe/ • /ty a/ • /nu.za.vɔ̃/",
      "explanation": "Kata kerja 'avoir' berarti memiliki, sekaligus wajib dipakai dalam bahasa Prancis untuk menyebutkan usia ('avoir ... ans') serta rasa lapar, haus, panas, atau dingin.",
      "examples": [
        {
          "jp": "J’ai vingt-deux ans et j’ai un chat.",
          "reading": "/ʒɛ vɛ̃t.dø.zɑ̃ e ʒɛ œ̃ ʃa/",
          "id": "Saya berumur 22 tahun dan punya seekor kucing."
        },
        {
          "jp": "Vous avez faim ou vous avez soif ?",
          "reading": "/vu.za.ve fɛ̃ u vu.za.ve swaf/",
          "id": "Apakah Anda lapar atau haus?"
        }
      ]
    }
  },
  "fr-a1-u4-pola-utama": {
    "headline": "Memilih Bentuk avoir Sesuai Subjek",
    "subtitle": "Pahami rumus GP-FR-A1-004 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Tu as faim ? On peut déjeuner maintenant.",
        "reading": "/ty a fɛ̃ ɔ̃ pø de.ʒø.ne/",
        "meaning": "Kamu lapar? Kita bisa makan siang sekarang.",
        "mnemonic": "Huruf -s pada 'as' berbunyi senyap kecuali saat liaison.",
        "speakText": "Tu as faim ? On peut déjeuner maintenant.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous avez besoin d’une carte de transport ?",
        "reading": "/vu.za.ve bə.zwɛ̃ dyn kaʁt/",
        "meaning": "Apakah Anda membutuhkan kartu transportasi?",
        "mnemonic": "Perhatikan liaison wajib 'vous avez' (/vu.za.ve/).",
        "speakText": "Vous avez besoin d’une carte de transport ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "faim",
        "reading": "/fɛ̃/",
        "meaning": "rasa lapar (j’ai faim)",
        "mnemonic": "Orang Prancis tidak bilang 'saya adalah lapar', melainkan 'saya mempunyai lapar' (j’ai faim).",
        "speakText": "J’ai faim",
        "speakMode": "example",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "froid",
        "reading": "/fʁwa/",
        "meaning": "rasa kedinginan (j’ai froid)",
        "mnemonic": "Huruf 'd' di ujung 'froid' bisu! Cukup bunyikan /fʁwa/.",
        "speakText": "froid",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-004",
      "title": "Kata Kerja avoir (Punya) & Ungkapan Umur/Rasa",
      "formula": "J’ai / Tu as / Il a / Nous avons / Vous avez / Ils ont",
      "formulaReading": "/ʒe/ • /ty a/ • /nu.za.vɔ̃/",
      "explanation": "Kata kerja 'avoir' berarti memiliki, sekaligus wajib dipakai dalam bahasa Prancis untuk menyebutkan usia ('avoir ... ans') serta rasa lapar, haus, panas, atau dingin.",
      "examples": [
        {
          "jp": "J’ai vingt-deux ans et j’ai un chat.",
          "reading": "/ʒɛ vɛ̃t.dø.zɑ̃ e ʒɛ œ̃ ʃa/",
          "id": "Saya berumur 22 tahun dan punya seekor kucing."
        },
        {
          "jp": "Vous avez faim ou vous avez soif ?",
          "reading": "/vu.za.ve fɛ̃ u vu.za.ve swaf/",
          "id": "Apakah Anda lapar atau haus?"
        }
      ]
    }
  },
  "fr-a1-u4-pola-terapan": {
    "headline": "Menceritakan Kebutuhan & Kepemilikan",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-004 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Les voyageurs ont très soif en été.",
        "reading": "/le vwa.ja.ʒœʁ ɔ̃ tʁɛ swaf/",
        "meaning": "Para pelancong sangat kehausan pada musim panas.",
        "mnemonic": "Bedakan 'ont' (punya) vs 'sont' (adalah/berada).",
        "speakText": "Les voyageurs ont très soif en été.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il n’a pas froid parce qu’il porte un manteau.",
        "reading": "/il na pɑ fʁwa/",
        "meaning": "Dia tidak kedinginan karena dia memakai mantel.",
        "mnemonic": "Apitan n’...pas selalu menempel pada 'a'.",
        "speakText": "Il n’a pas froid parce qu’il porte un manteau.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "soif",
        "reading": "/swaf/",
        "meaning": "rasa haus (j’ai soif)",
        "mnemonic": "Gabungan 'oi' dibaca /wa/ -> soif (/swaf/); pakailah dengan 'j’ai soif'.",
        "speakText": "Nous avons soif",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "vingt ans",
        "reading": "/vɛ̃.tɑ̃/",
        "meaning": "dua puluh tahun",
        "mnemonic": "Selalu sertakan kata 'ans' setelah angka saat menyebut umur seseorang.",
        "speakText": "J’ai vingt ans",
        "speakMode": "example",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-004",
      "title": "Kata Kerja avoir (Punya) & Ungkapan Umur/Rasa",
      "formula": "J’ai / Tu as / Il a / Nous avons / Vous avez / Ils ont",
      "formulaReading": "/ʒe/ • /ty a/ • /nu.za.vɔ̃/",
      "explanation": "Kata kerja 'avoir' berarti memiliki, sekaligus wajib dipakai dalam bahasa Prancis untuk menyebutkan usia ('avoir ... ans') serta rasa lapar, haus, panas, atau dingin.",
      "examples": [
        {
          "jp": "J’ai vingt-deux ans et j’ai un chat.",
          "reading": "/ʒɛ vɛ̃t.dø.zɑ̃ e ʒɛ œ̃ ʃa/",
          "id": "Saya berumur 22 tahun dan punya seekor kucing."
        },
        {
          "jp": "Vous avez faim ou vous avez soif ?",
          "reading": "/vu.za.ve fɛ̃ u vu.za.ve swaf/",
          "id": "Apakah Anda lapar atau haus?"
        }
      ]
    }
  },
  "fr-a1-u4-dengar-baca": {
    "headline": "Memahami Audio Kondisi Teman & Usia",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "J’ai vingt-deux ans et j’ai un frère à Bandung.",
        "reading": "/ʒe vɛ̃t.dø.zɑ̃ e ʒe œ̃ fʁɛʁ/",
        "meaning": "Saya berumur dua puluh dua tahun dan punya seorang saudara laki-laki di Bandung.",
        "mnemonic": "Elision je + ai selalu menjadi j’ai (/ʒe/).",
        "speakText": "J’ai vingt-deux ans et j’ai un frère à Bandung.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "froid",
        "reading": "/fʁwa/",
        "meaning": "rasa kedinginan (j’ai froid)",
        "mnemonic": "Huruf 'd' di ujung 'froid' bisu! Cukup bunyikan /fʁwa/.",
        "speakText": "froid",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sommeil",
        "reading": "/sɔ.mɛj/",
        "meaning": "rasa mengantuk (j’ai sommeil)",
        "mnemonic": "Akhiran '-eil' berbunyi lembut seperti '-ey' (/sɔ.mɛj/).",
        "speakText": "sommeil",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "soif",
        "reading": "/swaf/",
        "meaning": "rasa haus (j’ai soif)",
        "mnemonic": "Gabungan 'oi' dibaca /wa/ -> soif (/swaf/); pakailah dengan 'j’ai soif'.",
        "speakText": "Nous avons soif",
        "speakMode": "example",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "besoin",
        "reading": "/bə.zwɛ̃/",
        "meaning": "kebutuhan (avoir besoin de)",
        "mnemonic": "Ungkapan sangat berguna di loket/toko: 'J’ai besoin d’un plan de métro'.",
        "speakText": "J’ai besoin d’aide",
        "speakMode": "example",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-004",
      "title": "Kata Kerja avoir (Punya) & Ungkapan Umur/Rasa",
      "formula": "J’ai / Tu as / Il a / Nous avons / Vous avez / Ils ont",
      "formulaReading": "/ʒe/ • /ty a/ • /nu.za.vɔ̃/",
      "explanation": "Kata kerja 'avoir' berarti memiliki, sekaligus wajib dipakai dalam bahasa Prancis untuk menyebutkan usia ('avoir ... ans') serta rasa lapar, haus, panas, atau dingin.",
      "examples": [
        {
          "jp": "J’ai vingt-deux ans et j’ai un chat.",
          "reading": "/ʒɛ vɛ̃t.dø.zɑ̃ e ʒɛ œ̃ ʃa/",
          "id": "Saya berumur 22 tahun dan punya seekor kucing."
        },
        {
          "jp": "Vous avez faim ou vous avez soif ?",
          "reading": "/vu.za.ve fɛ̃ u vu.za.ve swaf/",
          "id": "Apakah Anda lapar atau haus?"
        }
      ]
    }
  },
  "fr-a1-u4-bicara-rakit": {
    "headline": "Menanyakan Umur & Kabar Fisik",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Usia, Kepemilikan & Kondisi Fisik'.",
    "items": [
      {
        "symbol": "J’ai vingt-deux ans et j’ai un frère à Bandung.",
        "reading": "/ʒe vɛ̃t.dø.zɑ̃ e ʒe œ̃ fʁɛʁ/",
        "meaning": "Saya berumur dua puluh dua tahun dan punya seorang saudara laki-laki di Bandung.",
        "mnemonic": "Elision je + ai selalu menjadi j’ai (/ʒe/).",
        "speakText": "J’ai vingt-deux ans et j’ai un frère à Bandung.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "chaud",
        "reading": "/ʃo/",
        "meaning": "rasa kepanasan (j’ai chaud)",
        "mnemonic": "Huruf 'd' di akhir 'chaud' juga bisu (/ʃo/), persis kebalikan dari 'froid'.",
        "speakText": "chaud",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il n’a pas froid parce qu’il porte un manteau.",
        "reading": "/il na pɑ fʁwa/",
        "meaning": "Dia tidak kedinginan karena dia memakai mantel.",
        "mnemonic": "Apitan n’...pas selalu menempel pada 'a'.",
        "speakText": "Il n’a pas froid parce qu’il porte un manteau.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "faim",
        "reading": "/fɛ̃/",
        "meaning": "rasa lapar (j’ai faim)",
        "mnemonic": "Orang Prancis tidak bilang 'saya adalah lapar', melainkan 'saya mempunyai lapar' (j’ai faim).",
        "speakText": "J’ai faim",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "un passeport",
        "reading": "/œ̃ pas.pɔʁ/",
        "meaning": "sebuah paspor",
        "mnemonic": "Huruf 't' di ujung senyap (/pas.pɔʁ/); barang wajib saat mengurus dokumen atau terbang.",
        "speakText": "un passeport",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-004",
      "title": "Kata Kerja avoir (Punya) & Ungkapan Umur/Rasa",
      "formula": "J’ai / Tu as / Il a / Nous avons / Vous avez / Ils ont",
      "formulaReading": "/ʒe/ • /ty a/ • /nu.za.vɔ̃/",
      "explanation": "Kata kerja 'avoir' berarti memiliki, sekaligus wajib dipakai dalam bahasa Prancis untuk menyebutkan usia ('avoir ... ans') serta rasa lapar, haus, panas, atau dingin.",
      "examples": [
        {
          "jp": "J’ai vingt-deux ans et j’ai un chat.",
          "reading": "/ʒɛ vɛ̃t.dø.zɑ̃ e ʒɛ œ̃ ʃa/",
          "id": "Saya berumur 22 tahun dan punya seekor kucing."
        },
        {
          "jp": "Vous avez faim ou vous avez soif ?",
          "reading": "/vu.za.ve fɛ̃ u vu.za.ve swaf/",
          "id": "Apakah Anda lapar atau haus?"
        }
      ]
    }
  },
  "fr-a1-u5-kosakata-dasar": {
    "headline": "Mengenal Aktivitas Kerja & Bahasa",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Rutinitas Kerja, Bahasa & Kegemaran' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "parler",
        "reading": "/paʁ.le/",
        "meaning": "berbicara / bercakap",
        "mnemonic": "Hampir 90% kata kerja Prancis berakhiran -er seperti 'parler' (/paʁ.le/).",
        "speakText": "parler",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "habiter",
        "reading": "/a.bi.te/",
        "meaning": "tinggal / menetap",
        "mnemonic": "Huruf h bisu: 'je habite' wajib disingkat menjadi 'j’habite'.",
        "speakText": "habiter",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "travailler",
        "reading": "/tʁa.va.je/",
        "meaning": "bekerja",
        "mnemonic": "Gugus 'ill' sesudah huruf a meluncur menjadi bunyi 'y' (/tʁa.va.je/).",
        "speakText": "travailler",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "J’habite à Marseille et je travaille dans une banque.",
        "reading": "/ʒa.bit a maʁ.sɛj e ʒə tʁa.vaj/",
        "meaning": "Saya tinggal di Marseille dan bekerja di sebuah bank.",
        "mnemonic": "Ingat j’habite memakai elision karena huruf h muet.",
        "speakText": "J’habite à Marseille et je travaille dans une banque.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "étudier",
        "reading": "/e.ty.dje/",
        "meaning": "belajar / berkuliah",
        "mnemonic": "Diakhiri -er dengan bunyi 'e' di ujung (/e.ty.dje/) pada bentuk kamusnya.",
        "speakText": "étudier",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-005",
      "title": "Akhiran Kata Kerja Beraturan -er (parler, habiter)",
      "formula": "Akar Kata + [-e / -es / -e / -ons / -ez / -ent]",
      "formulaReading": "/paʁl/ • /paʁ.lɔ̃/ • /paʁ.le/",
      "explanation": "Lebih dari 80% kata kerja Prancis berakhiran '-er' dan mengikuti pola perubahan yang seragam. Hapus '-er' untuk mendapat akar katanya, lalu tempelkan akhiran sesuai subjek.",
      "examples": [
        {
          "jp": "J’habite à Jakarta et je travaille dans une banque.",
          "reading": "/ʒa.bit a dʒa.kaʁ.ta/",
          "id": "Saya tinggal di Jakarta dan bekerja di sebuah bank."
        },
        {
          "jp": "Vous parlez français très vite !",
          "reading": "/vu paʁ.le fʁɑ̃.sɛ tʁɛ vit/",
          "id": "Anda berbicara bahasa Prancis dengan sangat cepat!"
        }
      ]
    }
  },
  "fr-a1-u5-kosakata-konteks": {
    "headline": "Membahas Kegemaran & Tempat Tinggal",
    "subtitle": "Perluas kosakata 'Rutinitas Kerja, Bahasa & Kegemaran' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "aimer",
        "reading": "/ɛ.me/",
        "meaning": "menyukai / mencintai",
        "mnemonic": "Dengan 'j’aime + kata benda', gunakan selalu artikel definitif (le, la, les).",
        "speakText": "J’aime la musique",
        "speakMode": "example",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "écouter",
        "reading": "/e.ku.te/",
        "meaning": "mendengarkan",
        "mnemonic": "Dipakai langsung tanpa preposisi 'to': écouter la radio, écouter un podcast.",
        "speakText": "écouter",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "regarder",
        "reading": "/ʁə.ɡaʁ.de/",
        "meaning": "menonton / melihat",
        "mnemonic": "Juga langsung bertemu objek tanpa preposisi: regarder un film, regarder la télé.",
        "speakText": "regarder",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu parles trois langues étrangères avec aisance.",
        "reading": "/ty paʁl tʁwa lɑ̃ɡ/",
        "meaning": "Kamu berbicara tiga bahasa asing dengan lancar.",
        "mnemonic": "Jangan lupa huruf 's' untuk subjek 'tu' saat menulis.",
        "speakText": "Tu parles trois langues étrangères avec aisance.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "chercher",
        "reading": "/ʃɛʁ.ʃe/",
        "meaning": "mencari",
        "mnemonic": "Artinya sudah mencakup 'mencari' ('pour' tidak dibutuhkan setelah chercher).",
        "speakText": "chercher",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-005",
      "title": "Akhiran Kata Kerja Beraturan -er (parler, habiter)",
      "formula": "Akar Kata + [-e / -es / -e / -ons / -ez / -ent]",
      "formulaReading": "/paʁl/ • /paʁ.lɔ̃/ • /paʁ.le/",
      "explanation": "Lebih dari 80% kata kerja Prancis berakhiran '-er' dan mengikuti pola perubahan yang seragam. Hapus '-er' untuk mendapat akar katanya, lalu tempelkan akhiran sesuai subjek.",
      "examples": [
        {
          "jp": "J’habite à Jakarta et je travaille dans une banque.",
          "reading": "/ʒa.bit a dʒa.kaʁ.ta/",
          "id": "Saya tinggal di Jakarta dan bekerja di sebuah bank."
        },
        {
          "jp": "Vous parlez français très vite !",
          "reading": "/vu paʁ.le fʁɑ̃.sɛ tʁɛ vit/",
          "id": "Anda berbicara bahasa Prancis dengan sangat cepat!"
        }
      ]
    }
  },
  "fr-a1-u5-pola-utama": {
    "headline": "Memasang Akhiran Kata Kerja -er",
    "subtitle": "Pahami rumus GP-FR-A1-005 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous écoutons des chansons françaises en cuisinant.",
        "reading": "/nu.ze.ku.tɔ̃ de ʃɑ̃.sɔ̃/",
        "meaning": "Kami mendengarkan lagu-lagu Prancis sambil memasak.",
        "mnemonic": "Liaison /z/ terjadi di 'nous écoutons'.",
        "speakText": "Nous écoutons des chansons françaises en cuisinant.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous cherchez la sortie principale de la gare ?",
        "reading": "/vu ʃɛʁ.ʃe la sɔʁ.ti/",
        "meaning": "Apakah Anda mencari pintu keluar utama stasiun?",
        "mnemonic": "'Vous ...-ez' sama bunyinya dengan bentuk dasar '-er'.",
        "speakText": "Vous cherchez la sortie principale de la gare ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "parler",
        "reading": "/paʁ.le/",
        "meaning": "berbicara / bercakap",
        "mnemonic": "Hampir 90% kata kerja Prancis berakhiran -er seperti 'parler' (/paʁ.le/).",
        "speakText": "parler",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "travailler",
        "reading": "/tʁa.va.je/",
        "meaning": "bekerja",
        "mnemonic": "Gugus 'ill' sesudah huruf a meluncur menjadi bunyi 'y' (/tʁa.va.je/).",
        "speakText": "travailler",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-005",
      "title": "Akhiran Kata Kerja Beraturan -er (parler, habiter)",
      "formula": "Akar Kata + [-e / -es / -e / -ons / -ez / -ent]",
      "formulaReading": "/paʁl/ • /paʁ.lɔ̃/ • /paʁ.le/",
      "explanation": "Lebih dari 80% kata kerja Prancis berakhiran '-er' dan mengikuti pola perubahan yang seragam. Hapus '-er' untuk mendapat akar katanya, lalu tempelkan akhiran sesuai subjek.",
      "examples": [
        {
          "jp": "J’habite à Jakarta et je travaille dans une banque.",
          "reading": "/ʒa.bit a dʒa.kaʁ.ta/",
          "id": "Saya tinggal di Jakarta dan bekerja di sebuah bank."
        },
        {
          "jp": "Vous parlez français très vite !",
          "reading": "/vu paʁ.le fʁɑ̃.sɛ tʁɛ vit/",
          "id": "Anda berbicara bahasa Prancis dengan sangat cepat!"
        }
      ]
    }
  },
  "fr-a1-u5-pola-terapan": {
    "headline": "Menghindari Akhiran Jamak yang Membingungkan",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-005 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Mes collègues déjeunent souvent dans ce bistrot.",
        "reading": "/me kɔ.lɛɡ de.ʒœn/",
        "meaning": "Rekan-rekan kerja saya sering makan siang di bistro ini.",
        "mnemonic": "Aturan emas: akhiran '-ent' pada kata kerja selalu bisu.",
        "speakText": "Mes collègues déjeunent souvent dans ce bistrot.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "On regarde un film français ce soir ?",
        "reading": "/ɔ̃ ʁə.ɡaʁd œ̃ film fʁɑ̃.sɛ/",
        "meaning": "Bagaimana kalau kita menonton film Prancis malam ini?",
        "mnemonic": "'on' = makna kami, tetapi kata kerjanya bentuk tunggal!",
        "speakText": "On regarde un film français ce soir ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "habiter",
        "reading": "/a.bi.te/",
        "meaning": "tinggal / menetap",
        "mnemonic": "Huruf h bisu: 'je habite' wajib disingkat menjadi 'j’habite'.",
        "speakText": "habiter",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "écouter",
        "reading": "/e.ku.te/",
        "meaning": "mendengarkan",
        "mnemonic": "Dipakai langsung tanpa preposisi 'to': écouter la radio, écouter un podcast.",
        "speakText": "écouter",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-005",
      "title": "Akhiran Kata Kerja Beraturan -er (parler, habiter)",
      "formula": "Akar Kata + [-e / -es / -e / -ons / -ez / -ent]",
      "formulaReading": "/paʁl/ • /paʁ.lɔ̃/ • /paʁ.le/",
      "explanation": "Lebih dari 80% kata kerja Prancis berakhiran '-er' dan mengikuti pola perubahan yang seragam. Hapus '-er' untuk mendapat akar katanya, lalu tempelkan akhiran sesuai subjek.",
      "examples": [
        {
          "jp": "J’habite à Jakarta et je travaille dans une banque.",
          "reading": "/ʒa.bit a dʒa.kaʁ.ta/",
          "id": "Saya tinggal di Jakarta dan bekerja di sebuah bank."
        },
        {
          "jp": "Vous parlez français très vite !",
          "reading": "/vu paʁ.le fʁɑ̃.sɛ tʁɛ vit/",
          "id": "Anda berbicara bahasa Prancis dengan sangat cepat!"
        }
      ]
    }
  },
  "fr-a1-u5-dengar-baca": {
    "headline": "Memahami Audio Profil Kehidupan Sehari-hari",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "J’habite à Marseille et je travaille dans une banque.",
        "reading": "/ʒa.bit a maʁ.sɛj e ʒə tʁa.vaj/",
        "meaning": "Saya tinggal di Marseille dan bekerja di sebuah bank.",
        "mnemonic": "Ingat j’habite memakai elision karena huruf h muet.",
        "speakText": "J’habite à Marseille et je travaille dans une banque.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "travailler",
        "reading": "/tʁa.va.je/",
        "meaning": "bekerja",
        "mnemonic": "Gugus 'ill' sesudah huruf a meluncur menjadi bunyi 'y' (/tʁa.va.je/).",
        "speakText": "travailler",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aimer",
        "reading": "/ɛ.me/",
        "meaning": "menyukai / mencintai",
        "mnemonic": "Dengan 'j’aime + kata benda', gunakan selalu artikel definitif (le, la, les).",
        "speakText": "J’aime la musique",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "habiter",
        "reading": "/a.bi.te/",
        "meaning": "tinggal / menetap",
        "mnemonic": "Huruf h bisu: 'je habite' wajib disingkat menjadi 'j’habite'.",
        "speakText": "habiter",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "chercher",
        "reading": "/ʃɛʁ.ʃe/",
        "meaning": "mencari",
        "mnemonic": "Artinya sudah mencakup 'mencari' ('pour' tidak dibutuhkan setelah chercher).",
        "speakText": "chercher",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-005",
      "title": "Akhiran Kata Kerja Beraturan -er (parler, habiter)",
      "formula": "Akar Kata + [-e / -es / -e / -ons / -ez / -ent]",
      "formulaReading": "/paʁl/ • /paʁ.lɔ̃/ • /paʁ.le/",
      "explanation": "Lebih dari 80% kata kerja Prancis berakhiran '-er' dan mengikuti pola perubahan yang seragam. Hapus '-er' untuk mendapat akar katanya, lalu tempelkan akhiran sesuai subjek.",
      "examples": [
        {
          "jp": "J’habite à Jakarta et je travaille dans une banque.",
          "reading": "/ʒa.bit a dʒa.kaʁ.ta/",
          "id": "Saya tinggal di Jakarta dan bekerja di sebuah bank."
        },
        {
          "jp": "Vous parlez français très vite !",
          "reading": "/vu paʁ.le fʁɑ̃.sɛ tʁɛ vit/",
          "id": "Anda berbicara bahasa Prancis dengan sangat cepat!"
        }
      ]
    }
  },
  "fr-a1-u5-bicara-rakit": {
    "headline": "Menceritakan Bahasa & Kesibukanmu",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Rutinitas Kerja, Bahasa & Kegemaran'.",
    "items": [
      {
        "symbol": "J’habite à Marseille et je travaille dans une banque.",
        "reading": "/ʒa.bit a maʁ.sɛj e ʒə tʁa.vaj/",
        "meaning": "Saya tinggal di Marseille dan bekerja di sebuah bank.",
        "mnemonic": "Ingat j’habite memakai elision karena huruf h muet.",
        "speakText": "J’habite à Marseille et je travaille dans une banque.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "étudier",
        "reading": "/e.ty.dje/",
        "meaning": "belajar / berkuliah",
        "mnemonic": "Diakhiri -er dengan bunyi 'e' di ujung (/e.ty.dje/) pada bentuk kamusnya.",
        "speakText": "étudier",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "On regarde un film français ce soir ?",
        "reading": "/ɔ̃ ʁə.ɡaʁd œ̃ film fʁɑ̃.sɛ/",
        "meaning": "Bagaimana kalau kita menonton film Prancis malam ini?",
        "mnemonic": "'on' = makna kami, tetapi kata kerjanya bentuk tunggal!",
        "speakText": "On regarde un film français ce soir ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "parler",
        "reading": "/paʁ.le/",
        "meaning": "berbicara / bercakap",
        "mnemonic": "Hampir 90% kata kerja Prancis berakhiran -er seperti 'parler' (/paʁ.le/).",
        "speakText": "parler",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "regarder",
        "reading": "/ʁə.ɡaʁ.de/",
        "meaning": "menonton / melihat",
        "mnemonic": "Juga langsung bertemu objek tanpa preposisi: regarder un film, regarder la télé.",
        "speakText": "regarder",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-005",
      "title": "Akhiran Kata Kerja Beraturan -er (parler, habiter)",
      "formula": "Akar Kata + [-e / -es / -e / -ons / -ez / -ent]",
      "formulaReading": "/paʁl/ • /paʁ.lɔ̃/ • /paʁ.le/",
      "explanation": "Lebih dari 80% kata kerja Prancis berakhiran '-er' dan mengikuti pola perubahan yang seragam. Hapus '-er' untuk mendapat akar katanya, lalu tempelkan akhiran sesuai subjek.",
      "examples": [
        {
          "jp": "J’habite à Jakarta et je travaille dans une banque.",
          "reading": "/ʒa.bit a dʒa.kaʁ.ta/",
          "id": "Saya tinggal di Jakarta dan bekerja di sebuah bank."
        },
        {
          "jp": "Vous parlez français très vite !",
          "reading": "/vu paʁ.le fʁɑ̃.sɛ tʁɛ vit/",
          "id": "Anda berbicara bahasa Prancis dengan sangat cepat!"
        }
      ]
    }
  },
  "fr-a1-u6-kosakata-dasar": {
    "headline": "Mengenal Nama Negara & Ibu Kota",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Negara, Kota & Asal Perjalanan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "la France",
        "reading": "/la fʁɑ̃s/",
        "meaning": "Prancis (feminin)",
        "mnemonic": "Berakhiran '-e' sehingga feminin: berada di Prancis adalah 'en France'.",
        "speakText": "en France",
        "speakMode": "example",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "le Japon",
        "reading": "/lə ʒa.pɔ̃/",
        "meaning": "Jepang (maskulin)",
        "mnemonic": "Tidak berakhiran '-e' -> maskulin! Ke atau di Jepang memakai 'au Japon'.",
        "speakText": "au Japon",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "les États-Unis",
        "reading": "/le.ze.ta.zy.ni/",
        "meaning": "Amerika Serikat (jamak)",
        "mnemonic": "Negara jamak selalu memakai 'aux États-Unis' dengan bunyi liaison /o.ze.ta.zy.ni/.",
        "speakText": "aux États-Unis",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "J’habite à Surabaya et je vais voyager en France.",
        "reading": "/ʒa.bit a su.ʁa.ba.ja e ʒə vɛ ɑ̃ fʁɑ̃s/",
        "meaning": "Saya tinggal di Surabaya dan akan bepergian ke Prancis.",
        "mnemonic": "'à' untuk kota; 'en' untuk negara feminin.",
        "speakText": "J’habite à Surabaya et je vais voyager en France.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "l’Indonésie",
        "reading": "/lɛ̃.dɔ.ne.zi/",
        "meaning": "Indonesia (feminin vokal)",
        "mnemonic": "Negara feminin berakhiran '-e' dan vokal memakai 'en Indonésie'.",
        "speakText": "en Indonésie",
        "speakMode": "example",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-006",
      "title": "Menyebut Negara, Kota & Asal: en, au, aux, à & de",
      "formula": "à + Kota  •  en + Negara Feminin/Vokal  •  au + Negara Maskulin  •  aux + Jamak",
      "formulaReading": "/ɑ̃ fʁɑ̃s/ • /o ʒa.pɔ̃/ • /a pa.ʁi/",
      "explanation": "Pemilihan preposisi lokasi negara di Prancis bergantung pada gender dan jumlah nama negara. Untuk semua nama kota, selalu pakai 'à' (di/ke) dan 'de' (dari).",
      "examples": [
        {
          "jp": "Je viens d’Indonésie et j’habite maintenant en France.",
          "reading": "/ʒə vjɛ̃ dɛ̃.dɔ.ne.zi/",
          "id": "Saya berasal dari Indonesia dan sekarang tinggal di Prancis."
        },
        {
          "jp": "Il travaille à Tokyo, au Japon.",
          "reading": "/il tʁa.vaj a to.kjo o ʒa.pɔ̃/",
          "id": "Dia bekerja di Tokyo, Jepang."
        }
      ]
    }
  },
  "fr-a1-u6-kosakata-konteks": {
    "headline": "Mengenal Bahasa Asing & Tujuan Wisata",
    "subtitle": "Perluas kosakata 'Negara, Kota & Asal Perjalanan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "le Canada",
        "reading": "/lə ka.na.da/",
        "meaning": "Kanada (maskulin)",
        "mnemonic": "Berakhiran '-a' (bukan '-e'), jadi maskulin: 'au Canada'.",
        "speakText": "au Canada",
        "speakMode": "example",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "l’Allemagne",
        "reading": "/lal.maɲ/",
        "meaning": "Jerman (feminin vokal)",
        "mnemonic": "Gugus 'gn' dibaca 'ny' (/al.maɲ/); berasal dari Jerman: 'd’Allemagne'.",
        "speakText": "en Allemagne",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "une ville",
        "reading": "/yn vil/",
        "meaning": "sebuah kota",
        "mnemonic": "Perhatian pengucapan! Meski dieja -ll-, 'ville' diucapkan /vil/ (tidak luluh menjadi 'viy').",
        "speakText": "une ville",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Mes cousins travaillent au Maroc depuis deux ans.",
        "reading": "/me ku.zɛ̃ tʁa.vaj o ma.ʁɔk/",
        "meaning": "Sepupu-sepupu saya bekerja di Maroko selama dua tahun.",
        "mnemonic": "Maskulin + konsonan -> au (au Maroc, au Japon).",
        "speakText": "Mes cousins travaillent au Maroc depuis deux ans.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un pays",
        "reading": "/œ̃ pe.i/",
        "meaning": "sebuah negara",
        "mnemonic": "Dieja p-a-y-s dan diucapkan dua suku kata /pe.i/ tanpa huruf s di akhir.",
        "speakText": "un pays",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-006",
      "title": "Menyebut Negara, Kota & Asal: en, au, aux, à & de",
      "formula": "à + Kota  •  en + Negara Feminin/Vokal  •  au + Negara Maskulin  •  aux + Jamak",
      "formulaReading": "/ɑ̃ fʁɑ̃s/ • /o ʒa.pɔ̃/ • /a pa.ʁi/",
      "explanation": "Pemilihan preposisi lokasi negara di Prancis bergantung pada gender dan jumlah nama negara. Untuk semua nama kota, selalu pakai 'à' (di/ke) dan 'de' (dari).",
      "examples": [
        {
          "jp": "Je viens d’Indonésie et j’habite maintenant en France.",
          "reading": "/ʒə vjɛ̃ dɛ̃.dɔ.ne.zi/",
          "id": "Saya berasal dari Indonesia dan sekarang tinggal di Prancis."
        },
        {
          "jp": "Il travaille à Tokyo, au Japon.",
          "reading": "/il tʁa.vaj a to.kjo o ʒa.pɔ̃/",
          "id": "Dia bekerja di Tokyo, Jepang."
        }
      ]
    }
  },
  "fr-a1-u6-pola-utama": {
    "headline": "Memilih en, au, aux untuk Negara",
    "subtitle": "Pahami rumus GP-FR-A1-006 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous partons aux Pays-Bas pour une conférence.",
        "reading": "/nu paʁ.tɔ̃ o pe.i.ba/",
        "meaning": "Kami berangkat ke Belanda untuk menghadiri sebuah konferensi.",
        "mnemonic": "Pays-Bas & États-Unis selalu berbentuk jamak (aux).",
        "speakText": "Nous partons aux Pays-Bas pour une conférence.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ce colis vient du Brésil et arrive aujourd’hui.",
        "reading": "/sə kɔ.li vjɛ̃ dy bʁe.zil/",
        "meaning": "Paket ini datang dari Brasil dan tiba hari ini.",
        "mnemonic": "Asal: du (+ maskulin konsonan), de/d’ (+ feminin/vokal).",
        "speakText": "Ce colis vient du Brésil et arrive aujourd’hui.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la France",
        "reading": "/la fʁɑ̃s/",
        "meaning": "Prancis (feminin)",
        "mnemonic": "Berakhiran '-e' sehingga feminin: berada di Prancis adalah 'en France'.",
        "speakText": "en France",
        "speakMode": "example",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "les États-Unis",
        "reading": "/le.ze.ta.zy.ni/",
        "meaning": "Amerika Serikat (jamak)",
        "mnemonic": "Negara jamak selalu memakai 'aux États-Unis' dengan bunyi liaison /o.ze.ta.zy.ni/.",
        "speakText": "aux États-Unis",
        "speakMode": "example",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-006",
      "title": "Menyebut Negara, Kota & Asal: en, au, aux, à & de",
      "formula": "à + Kota  •  en + Negara Feminin/Vokal  •  au + Negara Maskulin  •  aux + Jamak",
      "formulaReading": "/ɑ̃ fʁɑ̃s/ • /o ʒa.pɔ̃/ • /a pa.ʁi/",
      "explanation": "Pemilihan preposisi lokasi negara di Prancis bergantung pada gender dan jumlah nama negara. Untuk semua nama kota, selalu pakai 'à' (di/ke) dan 'de' (dari).",
      "examples": [
        {
          "jp": "Je viens d’Indonésie et j’habite maintenant en France.",
          "reading": "/ʒə vjɛ̃ dɛ̃.dɔ.ne.zi/",
          "id": "Saya berasal dari Indonesia dan sekarang tinggal di Prancis."
        },
        {
          "jp": "Il travaille à Tokyo, au Japon.",
          "reading": "/il tʁa.vaj a to.kjo o ʒa.pɔ̃/",
          "id": "Dia bekerja di Tokyo, Jepang."
        }
      ]
    }
  },
  "fr-a1-u6-pola-terapan": {
    "headline": "Menyebut Kota & Negara Asal",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-006 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Elle rentre d’Italie avec plein de photos.",
        "reading": "/ɛl ʁɑ̃tʁ di.ta.li/",
        "meaning": "Dia pulang dari Italia membawa banyak sekali foto.",
        "mnemonic": "Di depan nama negara feminin vokal, 'de' disingkat jadi 'd’'.",
        "speakText": "Elle rentre d’Italie avec plein de photos.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous allez en Suisse ou en Belgique cet hiver ?",
        "reading": "/vu.za.le ɑ̃ sɥis u ɑ̃ bɛl.ʒik/",
        "meaning": "Apakah Anda pergi ke Swiss atau ke Belgia musim dingin ini?",
        "mnemonic": "Mayoritas negara di Eropa berakhiran -e dan memakai 'en'.",
        "speakText": "Vous allez en Suisse ou en Belgique cet hiver ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le Japon",
        "reading": "/lə ʒa.pɔ̃/",
        "meaning": "Jepang (maskulin)",
        "mnemonic": "Tidak berakhiran '-e' -> maskulin! Ke atau di Jepang memakai 'au Japon'.",
        "speakText": "au Japon",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "l’Allemagne",
        "reading": "/lal.maɲ/",
        "meaning": "Jerman (feminin vokal)",
        "mnemonic": "Gugus 'gn' dibaca 'ny' (/al.maɲ/); berasal dari Jerman: 'd’Allemagne'.",
        "speakText": "en Allemagne",
        "speakMode": "example",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-006",
      "title": "Menyebut Negara, Kota & Asal: en, au, aux, à & de",
      "formula": "à + Kota  •  en + Negara Feminin/Vokal  •  au + Negara Maskulin  •  aux + Jamak",
      "formulaReading": "/ɑ̃ fʁɑ̃s/ • /o ʒa.pɔ̃/ • /a pa.ʁi/",
      "explanation": "Pemilihan preposisi lokasi negara di Prancis bergantung pada gender dan jumlah nama negara. Untuk semua nama kota, selalu pakai 'à' (di/ke) dan 'de' (dari).",
      "examples": [
        {
          "jp": "Je viens d’Indonésie et j’habite maintenant en France.",
          "reading": "/ʒə vjɛ̃ dɛ̃.dɔ.ne.zi/",
          "id": "Saya berasal dari Indonesia dan sekarang tinggal di Prancis."
        },
        {
          "jp": "Il travaille à Tokyo, au Japon.",
          "reading": "/il tʁa.vaj a to.kjo o ʒa.pɔ̃/",
          "id": "Dia bekerja di Tokyo, Jepang."
        }
      ]
    }
  },
  "fr-a1-u6-dengar-baca": {
    "headline": "Memahami Audio Rencana Perjalanan Internasional",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "J’habite à Surabaya et je vais voyager en France.",
        "reading": "/ʒa.bit a su.ʁa.ba.ja e ʒə vɛ ɑ̃ fʁɑ̃s/",
        "meaning": "Saya tinggal di Surabaya dan akan bepergian ke Prancis.",
        "mnemonic": "'à' untuk kota; 'en' untuk negara feminin.",
        "speakText": "J’habite à Surabaya et je vais voyager en France.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "les États-Unis",
        "reading": "/le.ze.ta.zy.ni/",
        "meaning": "Amerika Serikat (jamak)",
        "mnemonic": "Negara jamak selalu memakai 'aux États-Unis' dengan bunyi liaison /o.ze.ta.zy.ni/.",
        "speakText": "aux États-Unis",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "le Canada",
        "reading": "/lə ka.na.da/",
        "meaning": "Kanada (maskulin)",
        "mnemonic": "Berakhiran '-a' (bukan '-e'), jadi maskulin: 'au Canada'.",
        "speakText": "au Canada",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "le Japon",
        "reading": "/lə ʒa.pɔ̃/",
        "meaning": "Jepang (maskulin)",
        "mnemonic": "Tidak berakhiran '-e' -> maskulin! Ke atau di Jepang memakai 'au Japon'.",
        "speakText": "au Japon",
        "speakMode": "example",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un pays",
        "reading": "/œ̃ pe.i/",
        "meaning": "sebuah negara",
        "mnemonic": "Dieja p-a-y-s dan diucapkan dua suku kata /pe.i/ tanpa huruf s di akhir.",
        "speakText": "un pays",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-006",
      "title": "Menyebut Negara, Kota & Asal: en, au, aux, à & de",
      "formula": "à + Kota  •  en + Negara Feminin/Vokal  •  au + Negara Maskulin  •  aux + Jamak",
      "formulaReading": "/ɑ̃ fʁɑ̃s/ • /o ʒa.pɔ̃/ • /a pa.ʁi/",
      "explanation": "Pemilihan preposisi lokasi negara di Prancis bergantung pada gender dan jumlah nama negara. Untuk semua nama kota, selalu pakai 'à' (di/ke) dan 'de' (dari).",
      "examples": [
        {
          "jp": "Je viens d’Indonésie et j’habite maintenant en France.",
          "reading": "/ʒə vjɛ̃ dɛ̃.dɔ.ne.zi/",
          "id": "Saya berasal dari Indonesia dan sekarang tinggal di Prancis."
        },
        {
          "jp": "Il travaille à Tokyo, au Japon.",
          "reading": "/il tʁa.vaj a to.kjo o ʒa.pɔ̃/",
          "id": "Dia bekerja di Tokyo, Jepang."
        }
      ]
    }
  },
  "fr-a1-u6-bicara-rakit": {
    "headline": "Menceritakan Negara Asal & Impianmu",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Negara, Kota & Asal Perjalanan'.",
    "items": [
      {
        "symbol": "J’habite à Surabaya et je vais voyager en France.",
        "reading": "/ʒa.bit a su.ʁa.ba.ja e ʒə vɛ ɑ̃ fʁɑ̃s/",
        "meaning": "Saya tinggal di Surabaya dan akan bepergian ke Prancis.",
        "mnemonic": "'à' untuk kota; 'en' untuk negara feminin.",
        "speakText": "J’habite à Surabaya et je vais voyager en France.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "l’Indonésie",
        "reading": "/lɛ̃.dɔ.ne.zi/",
        "meaning": "Indonesia (feminin vokal)",
        "mnemonic": "Negara feminin berakhiran '-e' dan vokal memakai 'en Indonésie'.",
        "speakText": "en Indonésie",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Vous allez en Suisse ou en Belgique cet hiver ?",
        "reading": "/vu.za.le ɑ̃ sɥis u ɑ̃ bɛl.ʒik/",
        "meaning": "Apakah Anda pergi ke Swiss atau ke Belgia musim dingin ini?",
        "mnemonic": "Mayoritas negara di Eropa berakhiran -e dan memakai 'en'.",
        "speakText": "Vous allez en Suisse ou en Belgique cet hiver ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "la France",
        "reading": "/la fʁɑ̃s/",
        "meaning": "Prancis (feminin)",
        "mnemonic": "Berakhiran '-e' sehingga feminin: berada di Prancis adalah 'en France'.",
        "speakText": "en France",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "une ville",
        "reading": "/yn vil/",
        "meaning": "sebuah kota",
        "mnemonic": "Perhatian pengucapan! Meski dieja -ll-, 'ville' diucapkan /vil/ (tidak luluh menjadi 'viy').",
        "speakText": "une ville",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-006",
      "title": "Menyebut Negara, Kota & Asal: en, au, aux, à & de",
      "formula": "à + Kota  •  en + Negara Feminin/Vokal  •  au + Negara Maskulin  •  aux + Jamak",
      "formulaReading": "/ɑ̃ fʁɑ̃s/ • /o ʒa.pɔ̃/ • /a pa.ʁi/",
      "explanation": "Pemilihan preposisi lokasi negara di Prancis bergantung pada gender dan jumlah nama negara. Untuk semua nama kota, selalu pakai 'à' (di/ke) dan 'de' (dari).",
      "examples": [
        {
          "jp": "Je viens d’Indonésie et j’habite maintenant en France.",
          "reading": "/ʒə vjɛ̃ dɛ̃.dɔ.ne.zi/",
          "id": "Saya berasal dari Indonesia dan sekarang tinggal di Prancis."
        },
        {
          "jp": "Il travaille à Tokyo, au Japon.",
          "reading": "/il tʁa.vaj a to.kjo o ʒa.pɔ̃/",
          "id": "Dia bekerja di Tokyo, Jepang."
        }
      ]
    }
  },
  "fr-a1-u7-kosakata-dasar": {
    "headline": "Mengenal Kata Tanya Dasar di Kota",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Bertanya Informasi di Tempat Umum' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "où",
        "reading": "/u/",
        "meaning": "di mana / ke mana",
        "mnemonic": "Selalu bertanda aksen grave (ù) agar berbeda tulisan dari kata 'ou' (atau).",
        "speakText": "où",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "quand",
        "reading": "/kɑ̃/",
        "meaning": "kapan",
        "mnemonic": "Huruf 'd' di ujung tidak dibaca kecuali saat liaison dengan vokal ('quand il').",
        "speakText": "quand",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qui",
        "reading": "/ki/",
        "meaning": "siapa",
        "mnemonic": "Menanyakan orang (subjek maupun objek); tidak pernah disingkat menjadi qu’.",
        "speakText": "qui",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Est-ce que la poste est ouverte aujourd’hui ?",
        "reading": "/ɛs kə la pɔst ɛ.tu.vɛʁt/",
        "meaning": "Apakah kantor pos buka hari ini?",
        "mnemonic": "Jangan terjemahkan 'est-ce que' kata per kata; anggap sebagai pembuka tanya.",
        "speakText": "Est-ce que la poste est ouverte aujourd’hui ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "comment",
        "reading": "/kɔ.mɑ̃/",
        "meaning": "bagaimana",
        "mnemonic": "Digunakan untuk menanyakan nama (Comment vous appelez-vous ?), kabar, atau cara menuju lokasi.",
        "speakText": "comment",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-007",
      "title": "Mengajukan Pertanyaan (Est-ce que & Kata Tanya)",
      "formula": "Est-ce que + Kalimat ?  •  Kata Tanya (Où / Quand / Qui / Comment) + est-ce que ... ?",
      "formulaReading": "/ɛs kə/ • /kɔ.mɑ̃/ • /kã/ • /u/",
      "explanation": "Bahasa Prancis memiliki tiga tingkat cara bertanya yang semuanya resmi: menaikkan nada akhir kalimat (santai), menambah 'Est-ce que' di depan (standar aman DELF), atau membalik subjek (formal).",
      "examples": [
        {
          "jp": "Est-ce que vous parlez anglais ?",
          "reading": "/ɛs kə vu paʁ.le.zɑ̃.ɡlɛ/",
          "id": "Apakah Anda berbicara bahasa Inggris?"
        },
        {
          "jp": "Où est-ce que tu habites maintenant ?",
          "reading": "/u ɛs kə ty a.bit mɛ̃t.nɑ̃/",
          "id": "Di mana sekarang kamu tinggal?"
        }
      ]
    }
  },
  "fr-a1-u7-kosakata-konteks": {
    "headline": "Menanyakan Lokasi, Jam & Alasan",
    "subtitle": "Perluas kosakata 'Bertanya Informasi di Tempat Umum' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "pourquoi",
        "reading": "/puʁ.kwa/",
        "meaning": "mengapa / kenapa",
        "mnemonic": "Gabungan 'pour' + 'quoi'; jawabannya biasanya diawali dengan 'parce que' (karena).",
        "speakText": "pourquoi",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "combien",
        "reading": "/kɔ̃.bjɛ̃/",
        "meaning": "berapa (banyak/harga)",
        "mnemonic": "Pakai berdiri sendiri atau diikuti 'de' saat menanyakan jumlah benda (combien de billets).",
        "speakText": "combien",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "quelle",
        "reading": "/kɛl/",
        "meaning": "yang mana / apa (feminin)",
        "mnemonic": "Menyesuaikan gender benda sesudahnya: quel (M), quelle (F), quels/quelles (jamak).",
        "speakText": "quelle",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Où est-ce que vous habitez à Toulouse ?",
        "reading": "/u ɛs kə vu.za.bi.te/",
        "meaning": "Di mana Anda tinggal di Toulouse?",
        "mnemonic": "Urutan baku: Kata Tanya + est-ce que + Subjek + Kata Kerja.",
        "speakText": "Où est-ce que vous habitez à Toulouse ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "l’information",
        "reading": "/lɛ̃.fɔʁ.ma.sjɔ̃/",
        "meaning": "informasi / loket keterangan",
        "mnemonic": "Kata berakhiran '-tion' hampir semuanya feminin (une information) dan dibaca /-sjɔ̃/.",
        "speakText": "l’information",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-007",
      "title": "Mengajukan Pertanyaan (Est-ce que & Kata Tanya)",
      "formula": "Est-ce que + Kalimat ?  •  Kata Tanya (Où / Quand / Qui / Comment) + est-ce que ... ?",
      "formulaReading": "/ɛs kə/ • /kɔ.mɑ̃/ • /kã/ • /u/",
      "explanation": "Bahasa Prancis memiliki tiga tingkat cara bertanya yang semuanya resmi: menaikkan nada akhir kalimat (santai), menambah 'Est-ce que' di depan (standar aman DELF), atau membalik subjek (formal).",
      "examples": [
        {
          "jp": "Est-ce que vous parlez anglais ?",
          "reading": "/ɛs kə vu paʁ.le.zɑ̃.ɡlɛ/",
          "id": "Apakah Anda berbicara bahasa Inggris?"
        },
        {
          "jp": "Où est-ce que tu habites maintenant ?",
          "reading": "/u ɛs kə ty a.bit mɛ̃t.nɑ̃/",
          "id": "Di mana sekarang kamu tinggal?"
        }
      ]
    }
  },
  "fr-a1-u7-pola-utama": {
    "headline": "Memakai Pembuka Pertanyaan Est-ce que",
    "subtitle": "Pahami rumus GP-FR-A1-007 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "À quelle heure part le premier métro ?",
        "reading": "/a kɛ.lœʁ paʁ lə pʁə.mje/",
        "meaning": "Pada pukul berapa kereta metro pertama berangkat?",
        "mnemonic": "Ingat preposisi 'À' di depan jam tanya: À quelle heure...?",
        "speakText": "À quelle heure part le premier métro ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Est-ce qu’il y a du wifi gratuit ici ?",
        "reading": "/ɛs ki.lja dy wi.fi/",
        "meaning": "Apakah ada wifi gratis di sini?",
        "mnemonic": "Wajib elision: que + il -> qu’il.",
        "speakText": "Est-ce qu’il y a du wifi gratuit ici ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "où",
        "reading": "/u/",
        "meaning": "di mana / ke mana",
        "mnemonic": "Selalu bertanda aksen grave (ù) agar berbeda tulisan dari kata 'ou' (atau).",
        "speakText": "où",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "qui",
        "reading": "/ki/",
        "meaning": "siapa",
        "mnemonic": "Menanyakan orang (subjek maupun objek); tidak pernah disingkat menjadi qu’.",
        "speakText": "qui",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-007",
      "title": "Mengajukan Pertanyaan (Est-ce que & Kata Tanya)",
      "formula": "Est-ce que + Kalimat ?  •  Kata Tanya (Où / Quand / Qui / Comment) + est-ce que ... ?",
      "formulaReading": "/ɛs kə/ • /kɔ.mɑ̃/ • /kã/ • /u/",
      "explanation": "Bahasa Prancis memiliki tiga tingkat cara bertanya yang semuanya resmi: menaikkan nada akhir kalimat (santai), menambah 'Est-ce que' di depan (standar aman DELF), atau membalik subjek (formal).",
      "examples": [
        {
          "jp": "Est-ce que vous parlez anglais ?",
          "reading": "/ɛs kə vu paʁ.le.zɑ̃.ɡlɛ/",
          "id": "Apakah Anda berbicara bahasa Inggris?"
        },
        {
          "jp": "Où est-ce que tu habites maintenant ?",
          "reading": "/u ɛs kə ty a.bit mɛ̃t.nɑ̃/",
          "id": "Di mana sekarang kamu tinggal?"
        }
      ]
    }
  },
  "fr-a1-u7-pola-terapan": {
    "headline": "Menggabungkan Kata Tanya & Est-ce que",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-007 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Combien coûte ce billet aller-retour pour Nice ?",
        "reading": "/kɔ̃.bjɛ̃ kut sə bi.jɛ/",
        "meaning": "Berapa harga tiket pulang-pergi ini ke Nice?",
        "mnemonic": "Jika benda jamak, gunakan 'Combien coûtent...'.",
        "speakText": "Combien coûte ce billet aller-retour pour Nice ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Pourquoi tu apprends le français cette année ?",
        "reading": "/puʁ.kwa ty a.pʁɑ̃ lə fʁɑ̃.sɛ/",
        "meaning": "Mengapa kamu belajar bahasa Prancis tahun ini?",
        "mnemonic": "Bentuk akrab: Pourquoi + Subjek + Verba ?",
        "speakText": "Pourquoi tu apprends le français cette année ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "quand",
        "reading": "/kɑ̃/",
        "meaning": "kapan",
        "mnemonic": "Huruf 'd' di ujung tidak dibaca kecuali saat liaison dengan vokal ('quand il').",
        "speakText": "quand",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "combien",
        "reading": "/kɔ̃.bjɛ̃/",
        "meaning": "berapa (banyak/harga)",
        "mnemonic": "Pakai berdiri sendiri atau diikuti 'de' saat menanyakan jumlah benda (combien de billets).",
        "speakText": "combien",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-007",
      "title": "Mengajukan Pertanyaan (Est-ce que & Kata Tanya)",
      "formula": "Est-ce que + Kalimat ?  •  Kata Tanya (Où / Quand / Qui / Comment) + est-ce que ... ?",
      "formulaReading": "/ɛs kə/ • /kɔ.mɑ̃/ • /kã/ • /u/",
      "explanation": "Bahasa Prancis memiliki tiga tingkat cara bertanya yang semuanya resmi: menaikkan nada akhir kalimat (santai), menambah 'Est-ce que' di depan (standar aman DELF), atau membalik subjek (formal).",
      "examples": [
        {
          "jp": "Est-ce que vous parlez anglais ?",
          "reading": "/ɛs kə vu paʁ.le.zɑ̃.ɡlɛ/",
          "id": "Apakah Anda berbicara bahasa Inggris?"
        },
        {
          "jp": "Où est-ce que tu habites maintenant ?",
          "reading": "/u ɛs kə ty a.bit mɛ̃t.nɑ̃/",
          "id": "Di mana sekarang kamu tinggal?"
        }
      ]
    }
  },
  "fr-a1-u7-dengar-baca": {
    "headline": "Memahami Audio Percakapan di Meja Informasi",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Est-ce que la poste est ouverte aujourd’hui ?",
        "reading": "/ɛs kə la pɔst ɛ.tu.vɛʁt/",
        "meaning": "Apakah kantor pos buka hari ini?",
        "mnemonic": "Jangan terjemahkan 'est-ce que' kata per kata; anggap sebagai pembuka tanya.",
        "speakText": "Est-ce que la poste est ouverte aujourd’hui ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qui",
        "reading": "/ki/",
        "meaning": "siapa",
        "mnemonic": "Menanyakan orang (subjek maupun objek); tidak pernah disingkat menjadi qu’.",
        "speakText": "qui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "pourquoi",
        "reading": "/puʁ.kwa/",
        "meaning": "mengapa / kenapa",
        "mnemonic": "Gabungan 'pour' + 'quoi'; jawabannya biasanya diawali dengan 'parce que' (karena).",
        "speakText": "pourquoi",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "quand",
        "reading": "/kɑ̃/",
        "meaning": "kapan",
        "mnemonic": "Huruf 'd' di ujung tidak dibaca kecuali saat liaison dengan vokal ('quand il').",
        "speakText": "quand",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "l’information",
        "reading": "/lɛ̃.fɔʁ.ma.sjɔ̃/",
        "meaning": "informasi / loket keterangan",
        "mnemonic": "Kata berakhiran '-tion' hampir semuanya feminin (une information) dan dibaca /-sjɔ̃/.",
        "speakText": "l’information",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-007",
      "title": "Mengajukan Pertanyaan (Est-ce que & Kata Tanya)",
      "formula": "Est-ce que + Kalimat ?  •  Kata Tanya (Où / Quand / Qui / Comment) + est-ce que ... ?",
      "formulaReading": "/ɛs kə/ • /kɔ.mɑ̃/ • /kã/ • /u/",
      "explanation": "Bahasa Prancis memiliki tiga tingkat cara bertanya yang semuanya resmi: menaikkan nada akhir kalimat (santai), menambah 'Est-ce que' di depan (standar aman DELF), atau membalik subjek (formal).",
      "examples": [
        {
          "jp": "Est-ce que vous parlez anglais ?",
          "reading": "/ɛs kə vu paʁ.le.zɑ̃.ɡlɛ/",
          "id": "Apakah Anda berbicara bahasa Inggris?"
        },
        {
          "jp": "Où est-ce que tu habites maintenant ?",
          "reading": "/u ɛs kə ty a.bit mɛ̃t.nɑ̃/",
          "id": "Di mana sekarang kamu tinggal?"
        }
      ]
    }
  },
  "fr-a1-u7-bicara-rakit": {
    "headline": "Bertanya Cepat kepada Petugas Stasiun",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Bertanya Informasi di Tempat Umum'.",
    "items": [
      {
        "symbol": "Est-ce que la poste est ouverte aujourd’hui ?",
        "reading": "/ɛs kə la pɔst ɛ.tu.vɛʁt/",
        "meaning": "Apakah kantor pos buka hari ini?",
        "mnemonic": "Jangan terjemahkan 'est-ce que' kata per kata; anggap sebagai pembuka tanya.",
        "speakText": "Est-ce que la poste est ouverte aujourd’hui ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "comment",
        "reading": "/kɔ.mɑ̃/",
        "meaning": "bagaimana",
        "mnemonic": "Digunakan untuk menanyakan nama (Comment vous appelez-vous ?), kabar, atau cara menuju lokasi.",
        "speakText": "comment",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Pourquoi tu apprends le français cette année ?",
        "reading": "/puʁ.kwa ty a.pʁɑ̃ lə fʁɑ̃.sɛ/",
        "meaning": "Mengapa kamu belajar bahasa Prancis tahun ini?",
        "mnemonic": "Bentuk akrab: Pourquoi + Subjek + Verba ?",
        "speakText": "Pourquoi tu apprends le français cette année ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "où",
        "reading": "/u/",
        "meaning": "di mana / ke mana",
        "mnemonic": "Selalu bertanda aksen grave (ù) agar berbeda tulisan dari kata 'ou' (atau).",
        "speakText": "où",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "quelle",
        "reading": "/kɛl/",
        "meaning": "yang mana / apa (feminin)",
        "mnemonic": "Menyesuaikan gender benda sesudahnya: quel (M), quelle (F), quels/quelles (jamak).",
        "speakText": "quelle",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-007",
      "title": "Mengajukan Pertanyaan (Est-ce que & Kata Tanya)",
      "formula": "Est-ce que + Kalimat ?  •  Kata Tanya (Où / Quand / Qui / Comment) + est-ce que ... ?",
      "formulaReading": "/ɛs kə/ • /kɔ.mɑ̃/ • /kã/ • /u/",
      "explanation": "Bahasa Prancis memiliki tiga tingkat cara bertanya yang semuanya resmi: menaikkan nada akhir kalimat (santai), menambah 'Est-ce que' di depan (standar aman DELF), atau membalik subjek (formal).",
      "examples": [
        {
          "jp": "Est-ce que vous parlez anglais ?",
          "reading": "/ɛs kə vu paʁ.le.zɑ̃.ɡlɛ/",
          "id": "Apakah Anda berbicara bahasa Inggris?"
        },
        {
          "jp": "Où est-ce que tu habites maintenant ?",
          "reading": "/u ɛs kə ty a.bit mɛ̃t.nɑ̃/",
          "id": "Di mana sekarang kamu tinggal?"
        }
      ]
    }
  },
  "fr-a1-u8-kosakata-dasar": {
    "headline": "Mengenal Fasilitas Penting di Sekitar",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Fasilitas Kota, Ruang & Letak Benda' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "la boulangerie",
        "reading": "/la bu.lɑ̃ʒ.ʁi/",
        "meaning": "toko roti",
        "mnemonic": "Ikon kota Prancis yang menjual baguette segar; akhiran '-erie' selalu feminin.",
        "speakText": "la boulangerie",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la pharmacie",
        "reading": "/la faʁ.ma.si/",
        "meaning": "apotek",
        "mnemonic": "Huruf 'ph' selalu berbunyi /f/; bertanda salib hijau menyala di Prancis.",
        "speakText": "la pharmacie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la gare",
        "reading": "/la ɡaʁ/",
        "meaning": "stasiun kereta",
        "mnemonic": "Jangan tertukar dengan bahasa Inggris; di Prancis kereta berangkat dari 'la gare'.",
        "speakText": "la gare",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Il y a une petite pharmacie au bout de la rue.",
        "reading": "/i.lja yn pə.tit faʁ.ma.si/",
        "meaning": "Ada sebuah apotek kecil di ujung jalan.",
        "mnemonic": "'Il y a' tidak berubah bentuk walau bendanya jamak.",
        "speakText": "Il y a une petite pharmacie au bout de la rue.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à côté de",
        "reading": "/a ko.te də/",
        "meaning": "di sebelah / di samping",
        "mnemonic": "Selalu butuh 'de' sebelum nama tempat; 'de + le' melebur menjadi 'du'.",
        "speakText": "à côté de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-008",
      "title": "Menunjuk Keberadaan Benda & Tempat dengan il y a",
      "formula": "Il y a + un/une/des + Benda  •  Il n’y a pas de + Benda  •  dans / sur / devant / à côté de",
      "formulaReading": "/i.lja/ • /il nja pɑ də/",
      "explanation": "Gunakan bentuk tetap 'il y a' (dibaca menyatu /i.lja/) untuk menyatakan 'ada...' baik untuk satu benda maupun banyak benda sekaligus, dilengkapi kata penunjuk posisi seperti sur, sous, dan devant.",
      "examples": [
        {
          "jp": "Il y a une pharmacie juste en face de la gare.",
          "reading": "/i.lja yn faʁ.ma.si/",
          "id": "Ada sebuah apotek tepat di seberang stasiun."
        },
        {
          "jp": "Il n’y a pas de métro dans cette petite ville.",
          "reading": "/il nja pɑ də me.tʁo/",
          "id": "Tidak ada kereta metro di kota kecil ini."
        }
      ]
    }
  },
  "fr-a1-u8-kosakata-konteks": {
    "headline": "Menyebut Letak Depan, Samping & Atas",
    "subtitle": "Perluas kosakata 'Fasilitas Kota, Ruang & Letak Benda' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "devant",
        "reading": "/də.vɑ̃/",
        "meaning": "di depan",
        "mnemonic": "Lawan katanya adalah 'derrière' (di belakang); tidak memerlukan kata 'de'.",
        "speakText": "devant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en face de",
        "reading": "/ɑ̃ fas də/",
        "meaning": "di seberang / berhadapan dengan",
        "mnemonic": "Selalu menggunakan 'de' di akhir frasa; contoh: en face de l’école.",
        "speakText": "en face de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "entre",
        "reading": "/ɑ̃tʁ/",
        "meaning": "di antara dua objek",
        "mnemonic": "Selalu menyebut dua batas dihubungkan oleh 'et': entre la poste et la librairie.",
        "speakText": "entre",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Dans notre village, il n’y a pas de cinéma.",
        "reading": "/il nja pɑ də si.ne.ma/",
        "meaning": "Di desa kami, tidak ada bioskop.",
        "mnemonic": "Rumus negatif: Il n’y a pas de + kata benda (tanpa un/une).",
        "speakText": "Dans notre village, il n’y a pas de cinéma.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un appartement",
        "reading": "/œ̃.na.paʁ.tə.mɑ̃/",
        "meaning": "sebuah apartemen",
        "mnemonic": "Dieja double p, satu t, dan berakhiran sengau /-mɑ̃/.",
        "speakText": "un appartement",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-008",
      "title": "Menunjuk Keberadaan Benda & Tempat dengan il y a",
      "formula": "Il y a + un/une/des + Benda  •  Il n’y a pas de + Benda  •  dans / sur / devant / à côté de",
      "formulaReading": "/i.lja/ • /il nja pɑ də/",
      "explanation": "Gunakan bentuk tetap 'il y a' (dibaca menyatu /i.lja/) untuk menyatakan 'ada...' baik untuk satu benda maupun banyak benda sekaligus, dilengkapi kata penunjuk posisi seperti sur, sous, dan devant.",
      "examples": [
        {
          "jp": "Il y a une pharmacie juste en face de la gare.",
          "reading": "/i.lja yn faʁ.ma.si/",
          "id": "Ada sebuah apotek tepat di seberang stasiun."
        },
        {
          "jp": "Il n’y a pas de métro dans cette petite ville.",
          "reading": "/il nja pɑ də me.tʁo/",
          "id": "Tidak ada kereta metro di kota kecil ini."
        }
      ]
    }
  },
  "fr-a1-u8-pola-utama": {
    "headline": "Memakai il y a untuk Menunjuk Benda",
    "subtitle": "Pahami rumus GP-FR-A1-008 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Les clés sont sur la table, à côté du journal.",
        "reading": "/le kle sɔ̃ syʁ la tabl/",
        "meaning": "Kunci-kunci ada di atas meja, di samping koran.",
        "mnemonic": "Perhatikan bunyi /y/ pada 'sur' vs /u/ pada 'sous'.",
        "speakText": "Les clés sont sur la table, à côté du journal.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il y a trois chaises et un grand bureau dans la salle.",
        "reading": "/i.lja tʁwa ʃɛz e œ̃ ɡʁɑ̃ by.ʁo/",
        "meaning": "Ada tiga kursi dan satu meja kerja besar di ruangan ini.",
        "mnemonic": "Preposisi 'dans' berarti 'di dalam'.",
        "speakText": "Il y a trois chaises et un grand bureau dans la salle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la boulangerie",
        "reading": "/la bu.lɑ̃ʒ.ʁi/",
        "meaning": "toko roti",
        "mnemonic": "Ikon kota Prancis yang menjual baguette segar; akhiran '-erie' selalu feminin.",
        "speakText": "la boulangerie",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "la gare",
        "reading": "/la ɡaʁ/",
        "meaning": "stasiun kereta",
        "mnemonic": "Jangan tertukar dengan bahasa Inggris; di Prancis kereta berangkat dari 'la gare'.",
        "speakText": "la gare",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-008",
      "title": "Menunjuk Keberadaan Benda & Tempat dengan il y a",
      "formula": "Il y a + un/une/des + Benda  •  Il n’y a pas de + Benda  •  dans / sur / devant / à côté de",
      "formulaReading": "/i.lja/ • /il nja pɑ də/",
      "explanation": "Gunakan bentuk tetap 'il y a' (dibaca menyatu /i.lja/) untuk menyatakan 'ada...' baik untuk satu benda maupun banyak benda sekaligus, dilengkapi kata penunjuk posisi seperti sur, sous, dan devant.",
      "examples": [
        {
          "jp": "Il y a une pharmacie juste en face de la gare.",
          "reading": "/i.lja yn faʁ.ma.si/",
          "id": "Ada sebuah apotek tepat di seberang stasiun."
        },
        {
          "jp": "Il n’y a pas de métro dans cette petite ville.",
          "reading": "/il nja pɑ də me.tʁo/",
          "id": "Tidak ada kereta metro di kota kecil ini."
        }
      ]
    }
  },
  "fr-a1-u8-pola-terapan": {
    "headline": "Menyangkal Keberadaan dengan pas de",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-008 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Le parc municipal est en face de l’école.",
        "reading": "/ɑ̃ fas də le.kɔl/",
        "meaning": "Taman kota berada tepat di seberang sekolah.",
        "mnemonic": "'en face de' berarti berhadapan lintas jalan.",
        "speakText": "Le parc municipal est en face de l’école.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mon vélo est garé derrière le bâtiment vert.",
        "reading": "/dɛʁ.jɛʁ lə ba.ti.mɑ̃/",
        "meaning": "Sepedaku terparkir di belakang gedung hijau itu.",
        "mnemonic": "Lawan katanya adalah 'devant' (di depan).",
        "speakText": "Mon vélo est garé derrière le bâtiment vert.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la pharmacie",
        "reading": "/la faʁ.ma.si/",
        "meaning": "apotek",
        "mnemonic": "Huruf 'ph' selalu berbunyi /f/; bertanda salib hijau menyala di Prancis.",
        "speakText": "la pharmacie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en face de",
        "reading": "/ɑ̃ fas də/",
        "meaning": "di seberang / berhadapan dengan",
        "mnemonic": "Selalu menggunakan 'de' di akhir frasa; contoh: en face de l’école.",
        "speakText": "en face de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-008",
      "title": "Menunjuk Keberadaan Benda & Tempat dengan il y a",
      "formula": "Il y a + un/une/des + Benda  •  Il n’y a pas de + Benda  •  dans / sur / devant / à côté de",
      "formulaReading": "/i.lja/ • /il nja pɑ də/",
      "explanation": "Gunakan bentuk tetap 'il y a' (dibaca menyatu /i.lja/) untuk menyatakan 'ada...' baik untuk satu benda maupun banyak benda sekaligus, dilengkapi kata penunjuk posisi seperti sur, sous, dan devant.",
      "examples": [
        {
          "jp": "Il y a une pharmacie juste en face de la gare.",
          "reading": "/i.lja yn faʁ.ma.si/",
          "id": "Ada sebuah apotek tepat di seberang stasiun."
        },
        {
          "jp": "Il n’y a pas de métro dans cette petite ville.",
          "reading": "/il nja pɑ də me.tʁo/",
          "id": "Tidak ada kereta metro di kota kecil ini."
        }
      ]
    }
  },
  "fr-a1-u8-dengar-baca": {
    "headline": "Memahami Audio Deskripsi Kamar & Lingkungan",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Il y a une petite pharmacie au bout de la rue.",
        "reading": "/i.lja yn pə.tit faʁ.ma.si/",
        "meaning": "Ada sebuah apotek kecil di ujung jalan.",
        "mnemonic": "'Il y a' tidak berubah bentuk walau bendanya jamak.",
        "speakText": "Il y a une petite pharmacie au bout de la rue.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la gare",
        "reading": "/la ɡaʁ/",
        "meaning": "stasiun kereta",
        "mnemonic": "Jangan tertukar dengan bahasa Inggris; di Prancis kereta berangkat dari 'la gare'.",
        "speakText": "la gare",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "devant",
        "reading": "/də.vɑ̃/",
        "meaning": "di depan",
        "mnemonic": "Lawan katanya adalah 'derrière' (di belakang); tidak memerlukan kata 'de'.",
        "speakText": "devant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la pharmacie",
        "reading": "/la faʁ.ma.si/",
        "meaning": "apotek",
        "mnemonic": "Huruf 'ph' selalu berbunyi /f/; bertanda salib hijau menyala di Prancis.",
        "speakText": "la pharmacie",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un appartement",
        "reading": "/œ̃.na.paʁ.tə.mɑ̃/",
        "meaning": "sebuah apartemen",
        "mnemonic": "Dieja double p, satu t, dan berakhiran sengau /-mɑ̃/.",
        "speakText": "un appartement",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-008",
      "title": "Menunjuk Keberadaan Benda & Tempat dengan il y a",
      "formula": "Il y a + un/une/des + Benda  •  Il n’y a pas de + Benda  •  dans / sur / devant / à côté de",
      "formulaReading": "/i.lja/ • /il nja pɑ də/",
      "explanation": "Gunakan bentuk tetap 'il y a' (dibaca menyatu /i.lja/) untuk menyatakan 'ada...' baik untuk satu benda maupun banyak benda sekaligus, dilengkapi kata penunjuk posisi seperti sur, sous, dan devant.",
      "examples": [
        {
          "jp": "Il y a une pharmacie juste en face de la gare.",
          "reading": "/i.lja yn faʁ.ma.si/",
          "id": "Ada sebuah apotek tepat di seberang stasiun."
        },
        {
          "jp": "Il n’y a pas de métro dans cette petite ville.",
          "reading": "/il nja pɑ də me.tʁo/",
          "id": "Tidak ada kereta metro di kota kecil ini."
        }
      ]
    }
  },
  "fr-a1-u8-bicara-rakit": {
    "headline": "Mendeskripsikan Isi Ruangan di Rumah",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Fasilitas Kota, Ruang & Letak Benda'.",
    "items": [
      {
        "symbol": "Il y a une petite pharmacie au bout de la rue.",
        "reading": "/i.lja yn pə.tit faʁ.ma.si/",
        "meaning": "Ada sebuah apotek kecil di ujung jalan.",
        "mnemonic": "'Il y a' tidak berubah bentuk walau bendanya jamak.",
        "speakText": "Il y a une petite pharmacie au bout de la rue.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à côté de",
        "reading": "/a ko.te də/",
        "meaning": "di sebelah / di samping",
        "mnemonic": "Selalu butuh 'de' sebelum nama tempat; 'de + le' melebur menjadi 'du'.",
        "speakText": "à côté de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Mon vélo est garé derrière le bâtiment vert.",
        "reading": "/dɛʁ.jɛʁ lə ba.ti.mɑ̃/",
        "meaning": "Sepedaku terparkir di belakang gedung hijau itu.",
        "mnemonic": "Lawan katanya adalah 'devant' (di depan).",
        "speakText": "Mon vélo est garé derrière le bâtiment vert.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "la boulangerie",
        "reading": "/la bu.lɑ̃ʒ.ʁi/",
        "meaning": "toko roti",
        "mnemonic": "Ikon kota Prancis yang menjual baguette segar; akhiran '-erie' selalu feminin.",
        "speakText": "la boulangerie",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "entre",
        "reading": "/ɑ̃tʁ/",
        "meaning": "di antara dua objek",
        "mnemonic": "Selalu menyebut dua batas dihubungkan oleh 'et': entre la poste et la librairie.",
        "speakText": "entre",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-008",
      "title": "Menunjuk Keberadaan Benda & Tempat dengan il y a",
      "formula": "Il y a + un/une/des + Benda  •  Il n’y a pas de + Benda  •  dans / sur / devant / à côté de",
      "formulaReading": "/i.lja/ • /il nja pɑ də/",
      "explanation": "Gunakan bentuk tetap 'il y a' (dibaca menyatu /i.lja/) untuk menyatakan 'ada...' baik untuk satu benda maupun banyak benda sekaligus, dilengkapi kata penunjuk posisi seperti sur, sous, dan devant.",
      "examples": [
        {
          "jp": "Il y a une pharmacie juste en face de la gare.",
          "reading": "/i.lja yn faʁ.ma.si/",
          "id": "Ada sebuah apotek tepat di seberang stasiun."
        },
        {
          "jp": "Il n’y a pas de métro dans cette petite ville.",
          "reading": "/il nja pɑ də me.tʁo/",
          "id": "Tidak ada kereta metro di kota kecil ini."
        }
      ]
    }
  },
  "fr-a1-u9-kosakata-dasar": {
    "headline": "Mengenal Tempat Umum Populer Kota",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Destinasi Kota & Kepemilikan Tempat' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "au cinéma",
        "reading": "/o si.ne.ma/",
        "meaning": "ke / di bioskop",
        "mnemonic": "Karena 'le cinéma' maskulin, à + le wajib melebur menjadi 'au cinéma'.",
        "speakText": "au cinéma",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au musée",
        "reading": "/o my.ze/",
        "meaning": "ke / di museum",
        "mnemonic": "Walaupun berujung huruf -e, 'le musée' bergender maskulin -> 'au musée'.",
        "speakText": "au musée",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à la bibliothèque",
        "reading": "/a la bi.bli.jɔ.tɛk/",
        "meaning": "ke / di perpustakaan",
        "mnemonic": "Karena 'la bibliothèque' feminin, 'à la' tetap terpisah dan tidak melebur.",
        "speakText": "à la bibliothèque",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Dimanche matin, je vais au marché avec ma mère.",
        "reading": "/di.mɑ̃ʃ ma.tɛ̃ ʒə vɛ o maʁ.ʃe/",
        "meaning": "Minggu pagi, saya pergi ke pasar bersama ibu saya.",
        "mnemonic": "Pantangan keras pemula: jangan pernah menulis 'à le'!",
        "speakText": "Dimanche matin, je vais au marché avec ma mère.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à l’hôpital",
        "reading": "/a lɔ.pi.tal/",
        "meaning": "ke / di rumah sakit",
        "mnemonic": "Berawalan h muet: à + l’ tidak melebur -> tetap ditulis 'à l’hôpital'.",
        "speakText": "à l’hôpital",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-009",
      "title": "Gabungan Preposisi & Artikel: au, aux, du, des",
      "formula": "à + le = au  •  à + les = aux  |  de + le = du  •  de + les = des",
      "formulaReading": "/o/ • /dy/ • /de/",
      "explanation": "Dalam bahasa Prancis, preposisi 'à' (ke/di) dan 'de' (dari/milik) DILARANG bersebelahan langsung dengan 'le' atau 'les': keduanya wajib melebur menjadi bentuk pendek au/aux dan du/des.",
      "examples": [
        {
          "jp": "Je vais au supermarché avec ma mère.",
          "reading": "/ʒə vɛ o sy.pɛʁ.maʁ.ʃe/",
          "id": "Saya pergi ke supermarket bersama ibu saya."
        },
        {
          "jp": "La porte du bureau est en face des toilettes.",
          "reading": "/la pɔʁt dy by.ʁo/",
          "id": "Pintu kantor berada di seberang toilet."
        }
      ]
    }
  },
  "fr-a1-u9-kosakata-konteks": {
    "headline": "Menyebut Tujuan Khusus & Arah Tempat",
    "subtitle": "Perluas kosakata 'Destinasi Kota & Kepemilikan Tempat' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "aux toilettes",
        "reading": "/o twa.lɛt/",
        "meaning": "ke / di toilet",
        "mnemonic": "Di Prancis 'toilettes' selalu berbentuk jamak (les toilettes), sehingga menjadi 'aux toilettes'.",
        "speakText": "aux toilettes",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "du bureau",
        "reading": "/dy by.ʁo/",
        "meaning": "dari / milik kantor",
        "mnemonic": "Gabungan 'de + le bureau' melebur menjadi 'du bureau' (maskulin tunggal).",
        "speakText": "du bureau",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "de la poste",
        "reading": "/də la pɔst/",
        "meaning": "dari / milik kantor pos",
        "mnemonic": "'la poste' bergender feminin sehingga tidak melebur: tetap 'de la poste'.",
        "speakText": "de la poste",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vous parlez souvent aux clients en français ?",
        "reading": "/vu paʁ.le su.vɑ̃ o kli.jɑ̃/",
        "meaning": "Apakah Anda sering berbicara kepada para pelanggan dalam bahasa Prancis?",
        "mnemonic": "'à + les' untuk semua kata benda jamak berubah menjadi 'aux'.",
        "speakText": "Vous parlez souvent aux clients en français ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "des enfants",
        "reading": "/de.zɑ̃.fɑ̃/",
        "meaning": "milik / dari anak-anak",
        "mnemonic": "Gabungan 'de + les enfants' menghasilkan 'des enfants' dengan bunyi liaison /z/.",
        "speakText": "des enfants",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-009",
      "title": "Gabungan Preposisi & Artikel: au, aux, du, des",
      "formula": "à + le = au  •  à + les = aux  |  de + le = du  •  de + les = des",
      "formulaReading": "/o/ • /dy/ • /de/",
      "explanation": "Dalam bahasa Prancis, preposisi 'à' (ke/di) dan 'de' (dari/milik) DILARANG bersebelahan langsung dengan 'le' atau 'les': keduanya wajib melebur menjadi bentuk pendek au/aux dan du/des.",
      "examples": [
        {
          "jp": "Je vais au supermarché avec ma mère.",
          "reading": "/ʒə vɛ o sy.pɛʁ.maʁ.ʃe/",
          "id": "Saya pergi ke supermarket bersama ibu saya."
        },
        {
          "jp": "La porte du bureau est en face des toilettes.",
          "reading": "/la pɔʁt dy by.ʁo/",
          "id": "Pintu kantor berada di seberang toilet."
        }
      ]
    }
  },
  "fr-a1-u9-pola-utama": {
    "headline": "Menggabung à menjadi au & aux",
    "subtitle": "Pahami rumus GP-FR-A1-009 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "La porte du restaurant donne sur une jolie place.",
        "reading": "/la pɔʁt dy ʁɛs.to.ʁɑ̃/",
        "meaning": "Pintu restoran mengarah ke alun-alun kecil yang cantik.",
        "mnemonic": "Bentuk terpisah 'de le' tidak ada dalam bahasa Prancis modern.",
        "speakText": "La porte du restaurant donne sur une jolie place.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous revenons à l’hôtel avant le dîner.",
        "reading": "/nu ʁə.və.nɔ̃ a lɔ.tɛl/",
        "meaning": "Kami kembali ke hotel sebelum makan malam.",
        "mnemonic": "'à l’' tidak mengalami peleburan di depan vokal atau h muet.",
        "speakText": "Nous revenons à l’hôtel avant le dîner.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au cinéma",
        "reading": "/o si.ne.ma/",
        "meaning": "ke / di bioskop",
        "mnemonic": "Karena 'le cinéma' maskulin, à + le wajib melebur menjadi 'au cinéma'.",
        "speakText": "au cinéma",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "à la bibliothèque",
        "reading": "/a la bi.bli.jɔ.tɛk/",
        "meaning": "ke / di perpustakaan",
        "mnemonic": "Karena 'la bibliothèque' feminin, 'à la' tetap terpisah dan tidak melebur.",
        "speakText": "à la bibliothèque",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-009",
      "title": "Gabungan Preposisi & Artikel: au, aux, du, des",
      "formula": "à + le = au  •  à + les = aux  |  de + le = du  •  de + les = des",
      "formulaReading": "/o/ • /dy/ • /de/",
      "explanation": "Dalam bahasa Prancis, preposisi 'à' (ke/di) dan 'de' (dari/milik) DILARANG bersebelahan langsung dengan 'le' atau 'les': keduanya wajib melebur menjadi bentuk pendek au/aux dan du/des.",
      "examples": [
        {
          "jp": "Je vais au supermarché avec ma mère.",
          "reading": "/ʒə vɛ o sy.pɛʁ.maʁ.ʃe/",
          "id": "Saya pergi ke supermarket bersama ibu saya."
        },
        {
          "jp": "La porte du bureau est en face des toilettes.",
          "reading": "/la pɔʁt dy by.ʁo/",
          "id": "Pintu kantor berada di seberang toilet."
        }
      ]
    }
  },
  "fr-a1-u9-pola-terapan": {
    "headline": "Menggabung de menjadi du & des",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-009 dalam konteks nyata.",
    "items": [
      {
        "symbol": "C’est l’entrée des étudiants et des visiteurs.",
        "reading": "/sɛ lɑ̃.tʁe de.ze.ty.djɑ̃/",
        "meaning": "Ini adalah pintu masuk mahasiswa dan para pengunjung.",
        "mnemonic": "Liaison wajib /z/: des étudiants (/de.ze.ty.djɑ̃/).",
        "speakText": "C’est l’entrée des étudiants et des visiteurs.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Je téléphone à la réception de l’immeuble.",
        "reading": "/ʒə te.le.fɔn a la ʁe.sɛp.sjɔ̃/",
        "meaning": "Saya menelepon ke bagian resepsionis gedung.",
        "mnemonic": "Hanya 'à le' dan 'à les' yang melebur; 'à la' tetap utuh.",
        "speakText": "Je téléphone à la réception de l’immeuble.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au musée",
        "reading": "/o my.ze/",
        "meaning": "ke / di museum",
        "mnemonic": "Walaupun berujung huruf -e, 'le musée' bergender maskulin -> 'au musée'.",
        "speakText": "au musée",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "du bureau",
        "reading": "/dy by.ʁo/",
        "meaning": "dari / milik kantor",
        "mnemonic": "Gabungan 'de + le bureau' melebur menjadi 'du bureau' (maskulin tunggal).",
        "speakText": "du bureau",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-009",
      "title": "Gabungan Preposisi & Artikel: au, aux, du, des",
      "formula": "à + le = au  •  à + les = aux  |  de + le = du  •  de + les = des",
      "formulaReading": "/o/ • /dy/ • /de/",
      "explanation": "Dalam bahasa Prancis, preposisi 'à' (ke/di) dan 'de' (dari/milik) DILARANG bersebelahan langsung dengan 'le' atau 'les': keduanya wajib melebur menjadi bentuk pendek au/aux dan du/des.",
      "examples": [
        {
          "jp": "Je vais au supermarché avec ma mère.",
          "reading": "/ʒə vɛ o sy.pɛʁ.maʁ.ʃe/",
          "id": "Saya pergi ke supermarket bersama ibu saya."
        },
        {
          "jp": "La porte du bureau est en face des toilettes.",
          "reading": "/la pɔʁt dy by.ʁo/",
          "id": "Pintu kantor berada di seberang toilet."
        }
      ]
    }
  },
  "fr-a1-u9-dengar-baca": {
    "headline": "Memahami Audio Percakapan Arah ke Museum",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Dimanche matin, je vais au marché avec ma mère.",
        "reading": "/di.mɑ̃ʃ ma.tɛ̃ ʒə vɛ o maʁ.ʃe/",
        "meaning": "Minggu pagi, saya pergi ke pasar bersama ibu saya.",
        "mnemonic": "Pantangan keras pemula: jangan pernah menulis 'à le'!",
        "speakText": "Dimanche matin, je vais au marché avec ma mère.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à la bibliothèque",
        "reading": "/a la bi.bli.jɔ.tɛk/",
        "meaning": "ke / di perpustakaan",
        "mnemonic": "Karena 'la bibliothèque' feminin, 'à la' tetap terpisah dan tidak melebur.",
        "speakText": "à la bibliothèque",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aux toilettes",
        "reading": "/o twa.lɛt/",
        "meaning": "ke / di toilet",
        "mnemonic": "Di Prancis 'toilettes' selalu berbentuk jamak (les toilettes), sehingga menjadi 'aux toilettes'.",
        "speakText": "aux toilettes",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "au musée",
        "reading": "/o my.ze/",
        "meaning": "ke / di museum",
        "mnemonic": "Walaupun berujung huruf -e, 'le musée' bergender maskulin -> 'au musée'.",
        "speakText": "au musée",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "des enfants",
        "reading": "/de.zɑ̃.fɑ̃/",
        "meaning": "milik / dari anak-anak",
        "mnemonic": "Gabungan 'de + les enfants' menghasilkan 'des enfants' dengan bunyi liaison /z/.",
        "speakText": "des enfants",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-009",
      "title": "Gabungan Preposisi & Artikel: au, aux, du, des",
      "formula": "à + le = au  •  à + les = aux  |  de + le = du  •  de + les = des",
      "formulaReading": "/o/ • /dy/ • /de/",
      "explanation": "Dalam bahasa Prancis, preposisi 'à' (ke/di) dan 'de' (dari/milik) DILARANG bersebelahan langsung dengan 'le' atau 'les': keduanya wajib melebur menjadi bentuk pendek au/aux dan du/des.",
      "examples": [
        {
          "jp": "Je vais au supermarché avec ma mère.",
          "reading": "/ʒə vɛ o sy.pɛʁ.maʁ.ʃe/",
          "id": "Saya pergi ke supermarket bersama ibu saya."
        },
        {
          "jp": "La porte du bureau est en face des toilettes.",
          "reading": "/la pɔʁt dy by.ʁo/",
          "id": "Pintu kantor berada di seberang toilet."
        }
      ]
    }
  },
  "fr-a1-u9-bicara-rakit": {
    "headline": "Mengajak Teman Mengunjungi Lokasi Kota",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Destinasi Kota & Kepemilikan Tempat'.",
    "items": [
      {
        "symbol": "Dimanche matin, je vais au marché avec ma mère.",
        "reading": "/di.mɑ̃ʃ ma.tɛ̃ ʒə vɛ o maʁ.ʃe/",
        "meaning": "Minggu pagi, saya pergi ke pasar bersama ibu saya.",
        "mnemonic": "Pantangan keras pemula: jangan pernah menulis 'à le'!",
        "speakText": "Dimanche matin, je vais au marché avec ma mère.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à l’hôpital",
        "reading": "/a lɔ.pi.tal/",
        "meaning": "ke / di rumah sakit",
        "mnemonic": "Berawalan h muet: à + l’ tidak melebur -> tetap ditulis 'à l’hôpital'.",
        "speakText": "à l’hôpital",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Je téléphone à la réception de l’immeuble.",
        "reading": "/ʒə te.le.fɔn a la ʁe.sɛp.sjɔ̃/",
        "meaning": "Saya menelepon ke bagian resepsionis gedung.",
        "mnemonic": "Hanya 'à le' dan 'à les' yang melebur; 'à la' tetap utuh.",
        "speakText": "Je téléphone à la réception de l’immeuble.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "au cinéma",
        "reading": "/o si.ne.ma/",
        "meaning": "ke / di bioskop",
        "mnemonic": "Karena 'le cinéma' maskulin, à + le wajib melebur menjadi 'au cinéma'.",
        "speakText": "au cinéma",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "de la poste",
        "reading": "/də la pɔst/",
        "meaning": "dari / milik kantor pos",
        "mnemonic": "'la poste' bergender feminin sehingga tidak melebur: tetap 'de la poste'.",
        "speakText": "de la poste",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-009",
      "title": "Gabungan Preposisi & Artikel: au, aux, du, des",
      "formula": "à + le = au  •  à + les = aux  |  de + le = du  •  de + les = des",
      "formulaReading": "/o/ • /dy/ • /de/",
      "explanation": "Dalam bahasa Prancis, preposisi 'à' (ke/di) dan 'de' (dari/milik) DILARANG bersebelahan langsung dengan 'le' atau 'les': keduanya wajib melebur menjadi bentuk pendek au/aux dan du/des.",
      "examples": [
        {
          "jp": "Je vais au supermarché avec ma mère.",
          "reading": "/ʒə vɛ o sy.pɛʁ.maʁ.ʃe/",
          "id": "Saya pergi ke supermarket bersama ibu saya."
        },
        {
          "jp": "La porte du bureau est en face des toilettes.",
          "reading": "/la pɔʁt dy by.ʁo/",
          "id": "Pintu kantor berada di seberang toilet."
        }
      ]
    }
  },
  "fr-a1-u10-kosakata-dasar": {
    "headline": "Mengenal Moda Transportasi Harian",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Bepergian, Arah Gerak & Janji Temu' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "en métro",
        "reading": "/ɑ̃ me.tʁo/",
        "meaning": "naik kereta metro",
        "mnemonic": "Transportasi tertutup tempat kita masuk di dalamnya (en métro, en bus, en train, en voiture) pakai 'en'.",
        "speakText": "en métro",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en train",
        "reading": "/ɑ̃ tʁɛ̃/",
        "meaning": "naik kereta api antarkota",
        "mnemonic": "Gugus 'ain' di ujung diucapkan sengau /ɛ̃/ seperti pada kata 'pain'.",
        "speakText": "en train",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à pied",
        "reading": "/a pje/",
        "meaning": "berjalan kaki",
        "mnemonic": "Untuk moda gerak terbuka (à pied, à vélo), bahasa Prancis memakai preposisi 'à', bukan 'en'!",
        "speakText": "à pied",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je vais au centre-ville en bus avec Paul.",
        "reading": "/ʒə vɛ o sɑ̃tʁ vil ɑ̃ bys/",
        "meaning": "Saya pergi ke pusat kota naik bus bersama Paul.",
        "mnemonic": "Hafalkan: je vais (/ʒə vɛ/).",
        "speakText": "Je vais au centre-ville en bus avec Paul.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à vélo",
        "reading": "/a ve.lo/",
        "meaning": "bersepeda",
        "mnemonic": "Naik kendaraan yang kita tunggangi di atasnya (à vélo, à moto) memakai 'à'.",
        "speakText": "à vélo",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-010",
      "title": "Kata Kerja Pergi (aller) & Datang (venir)",
      "formula": "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont  •  venir: je viens, nous venons",
      "formulaReading": "/ʒə vɛ/ • /ʒə vjɛ̃/ • /vu.za.le/",
      "explanation": "'aller' (pergi / kondisi kabar) dan 'venir' (datang / berasal dari) adalah dua kata kerja tak beraturan terpenting DELF A1. Perhatikan pasangan preposisinya: 'aller à' (menuju ke) vs 'venir de' (datang/berasal dari).",
      "examples": [
        {
          "jp": "Comment allez-vous ? — Je vais très bien, merci.",
          "reading": "/kɔ.mɑ̃.ta.le vu/",
          "id": "Apa kabar Anda? — Saya sangat baik, terima kasih."
        },
        {
          "jp": "Je viens d’arriver à la gare et je vais au bureau.",
          "reading": "/ʒə vjɛ̃ da.ʁi.ve/",
          "id": "Saya baru saja tiba di stasiun dan sekarang menuju ke kantor."
        }
      ]
    }
  },
  "fr-a1-u10-kosakata-konteks": {
    "headline": "Mengungkapkan Waktu & Arah Kedatangan",
    "subtitle": "Perluas kosakata 'Bepergian, Arah Gerak & Janji Temu' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "maintenant",
        "reading": "/mɛ̃t.nɑ̃/",
        "meaning": "sekarang",
        "mnemonic": "Huruf 'e' tengah sering dilafalkan sangat singkat; kata wajib untuk aksi saat ini.",
        "speakText": "maintenant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "demain",
        "reading": "/də.mɛ̃/",
        "meaning": "besok",
        "mnemonic": "Akhiran '-ain' dibaca nasal /ɛ̃/; cocok bersama aller maupun venir untuk rencana dekat.",
        "speakText": "demain",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "chez moi",
        "reading": "/ʃe mwa/",
        "meaning": "di / ke rumah saya",
        "mnemonic": "'chez' selalu diikuti orang atau kata ganti (chez moi, chez Paul, chez le médecin) = tempat orang itu.",
        "speakText": "chez moi",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Comment allez-vous aujourd’hui, Madame Duval ?",
        "reading": "/kɔ.mɑ̃.ta.le vu o.ʒuʁ.dɥi/",
        "meaning": "Bagaimana kabar Anda hari ini, Nyonya Duval?",
        "mnemonic": "'aller' juga dipakai untuk menanyakan kabar: Ça va !",
        "speakText": "Comment allez-vous aujourd’hui, Madame Duval ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ensemble",
        "reading": "/ɑ̃.sɑ̃bl/",
        "meaning": "bersama-sama",
        "mnemonic": "Dua bunyi nasal 'en' + 'em' (/ɑ̃/) berturutan; sangat sering hadir saat janjian.",
        "speakText": "ensemble",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-010",
      "title": "Kata Kerja Pergi (aller) & Datang (venir)",
      "formula": "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont  •  venir: je viens, nous venons",
      "formulaReading": "/ʒə vɛ/ • /ʒə vjɛ̃/ • /vu.za.le/",
      "explanation": "'aller' (pergi / kondisi kabar) dan 'venir' (datang / berasal dari) adalah dua kata kerja tak beraturan terpenting DELF A1. Perhatikan pasangan preposisinya: 'aller à' (menuju ke) vs 'venir de' (datang/berasal dari).",
      "examples": [
        {
          "jp": "Comment allez-vous ? — Je vais très bien, merci.",
          "reading": "/kɔ.mɑ̃.ta.le vu/",
          "id": "Apa kabar Anda? — Saya sangat baik, terima kasih."
        },
        {
          "jp": "Je viens d’arriver à la gare et je vais au bureau.",
          "reading": "/ʒə vjɛ̃ da.ʁi.ve/",
          "id": "Saya baru saja tiba di stasiun dan sekarang menuju ke kantor."
        }
      ]
    }
  },
  "fr-a1-u10-pola-utama": {
    "headline": "Mengonjugasi Kata Kerja Pergi aller",
    "subtitle": "Pahami rumus GP-FR-A1-010 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Les étudiants vont à la cantine à midi.",
        "reading": "/le.ze.ty.djɑ̃ vɔ̃ a la kɑ̃.tin/",
        "meaning": "Para mahasiswa pergi ke kantin pada siang hari.",
        "mnemonic": "vont = pergi, sont = adalah/berada, ont = punya.",
        "speakText": "Les étudiants vont à la cantine à midi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Je viens de la bibliothèque et je rentre chez moi.",
        "reading": "/ʒə vjɛ̃ də la bi.bli.jɔ.tɛk/",
        "meaning": "Saya datang dari perpustakaan dan pulang ke rumah.",
        "mnemonic": "'venir de' selalu menunjukkan titik asal kedatangan.",
        "speakText": "Je viens de la bibliothèque et je rentre chez moi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en métro",
        "reading": "/ɑ̃ me.tʁo/",
        "meaning": "naik kereta metro",
        "mnemonic": "Transportasi tertutup tempat kita masuk di dalamnya (en métro, en bus, en train, en voiture) pakai 'en'.",
        "speakText": "en métro",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "à pied",
        "reading": "/a pje/",
        "meaning": "berjalan kaki",
        "mnemonic": "Untuk moda gerak terbuka (à pied, à vélo), bahasa Prancis memakai preposisi 'à', bukan 'en'!",
        "speakText": "à pied",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-010",
      "title": "Kata Kerja Pergi (aller) & Datang (venir)",
      "formula": "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont  •  venir: je viens, nous venons",
      "formulaReading": "/ʒə vɛ/ • /ʒə vjɛ̃/ • /vu.za.le/",
      "explanation": "'aller' (pergi / kondisi kabar) dan 'venir' (datang / berasal dari) adalah dua kata kerja tak beraturan terpenting DELF A1. Perhatikan pasangan preposisinya: 'aller à' (menuju ke) vs 'venir de' (datang/berasal dari).",
      "examples": [
        {
          "jp": "Comment allez-vous ? — Je vais très bien, merci.",
          "reading": "/kɔ.mɑ̃.ta.le vu/",
          "id": "Apa kabar Anda? — Saya sangat baik, terima kasih."
        },
        {
          "jp": "Je viens d’arriver à la gare et je vais au bureau.",
          "reading": "/ʒə vjɛ̃ da.ʁi.ve/",
          "id": "Saya baru saja tiba di stasiun dan sekarang menuju ke kantor."
        }
      ]
    }
  },
  "fr-a1-u10-pola-terapan": {
    "headline": "Memasang Kata Kerja Datang venir",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-010 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Vous venez à notre fête samedi soir ?",
        "reading": "/vu və.ne a nɔtʁ fɛt/",
        "meaning": "Apakah Anda datang ke pesta kami Sabtu malam?",
        "mnemonic": "Perhatikan tidak ada huruf 'i' pada 'vous venez'.",
        "speakText": "Vous venez à notre fête samedi soir ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mes parents viennent de Jakarta ce soir.",
        "reading": "/me pa.ʁɑ̃ vjɛn də ʒa.kaʁ.ta/",
        "meaning": "Orang tua saya tiba dari Jakarta malam ini.",
        "mnemonic": "Huruf '-ent' di ujung tetap tidak dilafalkan (/vjɛn/).",
        "speakText": "Mes parents viennent de Jakarta ce soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en train",
        "reading": "/ɑ̃ tʁɛ̃/",
        "meaning": "naik kereta api antarkota",
        "mnemonic": "Gugus 'ain' di ujung diucapkan sengau /ɛ̃/ seperti pada kata 'pain'.",
        "speakText": "en train",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "demain",
        "reading": "/də.mɛ̃/",
        "meaning": "besok",
        "mnemonic": "Akhiran '-ain' dibaca nasal /ɛ̃/; cocok bersama aller maupun venir untuk rencana dekat.",
        "speakText": "demain",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-010",
      "title": "Kata Kerja Pergi (aller) & Datang (venir)",
      "formula": "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont  •  venir: je viens, nous venons",
      "formulaReading": "/ʒə vɛ/ • /ʒə vjɛ̃/ • /vu.za.le/",
      "explanation": "'aller' (pergi / kondisi kabar) dan 'venir' (datang / berasal dari) adalah dua kata kerja tak beraturan terpenting DELF A1. Perhatikan pasangan preposisinya: 'aller à' (menuju ke) vs 'venir de' (datang/berasal dari).",
      "examples": [
        {
          "jp": "Comment allez-vous ? — Je vais très bien, merci.",
          "reading": "/kɔ.mɑ̃.ta.le vu/",
          "id": "Apa kabar Anda? — Saya sangat baik, terima kasih."
        },
        {
          "jp": "Je viens d’arriver à la gare et je vais au bureau.",
          "reading": "/ʒə vjɛ̃ da.ʁi.ve/",
          "id": "Saya baru saja tiba di stasiun dan sekarang menuju ke kantor."
        }
      ]
    }
  },
  "fr-a1-u10-dengar-baca": {
    "headline": "Memahami Audio Kabar Perjalanan Sahabat",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je vais au centre-ville en bus avec Paul.",
        "reading": "/ʒə vɛ o sɑ̃tʁ vil ɑ̃ bys/",
        "meaning": "Saya pergi ke pusat kota naik bus bersama Paul.",
        "mnemonic": "Hafalkan: je vais (/ʒə vɛ/).",
        "speakText": "Je vais au centre-ville en bus avec Paul.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à pied",
        "reading": "/a pje/",
        "meaning": "berjalan kaki",
        "mnemonic": "Untuk moda gerak terbuka (à pied, à vélo), bahasa Prancis memakai preposisi 'à', bukan 'en'!",
        "speakText": "à pied",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "maintenant",
        "reading": "/mɛ̃t.nɑ̃/",
        "meaning": "sekarang",
        "mnemonic": "Huruf 'e' tengah sering dilafalkan sangat singkat; kata wajib untuk aksi saat ini.",
        "speakText": "maintenant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "en train",
        "reading": "/ɑ̃ tʁɛ̃/",
        "meaning": "naik kereta api antarkota",
        "mnemonic": "Gugus 'ain' di ujung diucapkan sengau /ɛ̃/ seperti pada kata 'pain'.",
        "speakText": "en train",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ensemble",
        "reading": "/ɑ̃.sɑ̃bl/",
        "meaning": "bersama-sama",
        "mnemonic": "Dua bunyi nasal 'en' + 'em' (/ɑ̃/) berturutan; sangat sering hadir saat janjian.",
        "speakText": "ensemble",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-010",
      "title": "Kata Kerja Pergi (aller) & Datang (venir)",
      "formula": "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont  •  venir: je viens, nous venons",
      "formulaReading": "/ʒə vɛ/ • /ʒə vjɛ̃/ • /vu.za.le/",
      "explanation": "'aller' (pergi / kondisi kabar) dan 'venir' (datang / berasal dari) adalah dua kata kerja tak beraturan terpenting DELF A1. Perhatikan pasangan preposisinya: 'aller à' (menuju ke) vs 'venir de' (datang/berasal dari).",
      "examples": [
        {
          "jp": "Comment allez-vous ? — Je vais très bien, merci.",
          "reading": "/kɔ.mɑ̃.ta.le vu/",
          "id": "Apa kabar Anda? — Saya sangat baik, terima kasih."
        },
        {
          "jp": "Je viens d’arriver à la gare et je vais au bureau.",
          "reading": "/ʒə vjɛ̃ da.ʁi.ve/",
          "id": "Saya baru saja tiba di stasiun dan sekarang menuju ke kantor."
        }
      ]
    }
  },
  "fr-a1-u10-bicara-rakit": {
    "headline": "Membuat Janji Bertemu di Akhir Pekan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Bepergian, Arah Gerak & Janji Temu'.",
    "items": [
      {
        "symbol": "Je vais au centre-ville en bus avec Paul.",
        "reading": "/ʒə vɛ o sɑ̃tʁ vil ɑ̃ bys/",
        "meaning": "Saya pergi ke pusat kota naik bus bersama Paul.",
        "mnemonic": "Hafalkan: je vais (/ʒə vɛ/).",
        "speakText": "Je vais au centre-ville en bus avec Paul.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à vélo",
        "reading": "/a ve.lo/",
        "meaning": "bersepeda",
        "mnemonic": "Naik kendaraan yang kita tunggangi di atasnya (à vélo, à moto) memakai 'à'.",
        "speakText": "à vélo",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Mes parents viennent de Jakarta ce soir.",
        "reading": "/me pa.ʁɑ̃ vjɛn də ʒa.kaʁ.ta/",
        "meaning": "Orang tua saya tiba dari Jakarta malam ini.",
        "mnemonic": "Huruf '-ent' di ujung tetap tidak dilafalkan (/vjɛn/).",
        "speakText": "Mes parents viennent de Jakarta ce soir.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "en métro",
        "reading": "/ɑ̃ me.tʁo/",
        "meaning": "naik kereta metro",
        "mnemonic": "Transportasi tertutup tempat kita masuk di dalamnya (en métro, en bus, en train, en voiture) pakai 'en'.",
        "speakText": "en métro",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "chez moi",
        "reading": "/ʃe mwa/",
        "meaning": "di / ke rumah saya",
        "mnemonic": "'chez' selalu diikuti orang atau kata ganti (chez moi, chez Paul, chez le médecin) = tempat orang itu.",
        "speakText": "chez moi",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-010",
      "title": "Kata Kerja Pergi (aller) & Datang (venir)",
      "formula": "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont  •  venir: je viens, nous venons",
      "formulaReading": "/ʒə vɛ/ • /ʒə vjɛ̃/ • /vu.za.le/",
      "explanation": "'aller' (pergi / kondisi kabar) dan 'venir' (datang / berasal dari) adalah dua kata kerja tak beraturan terpenting DELF A1. Perhatikan pasangan preposisinya: 'aller à' (menuju ke) vs 'venir de' (datang/berasal dari).",
      "examples": [
        {
          "jp": "Comment allez-vous ? — Je vais très bien, merci.",
          "reading": "/kɔ.mɑ̃.ta.le vu/",
          "id": "Apa kabar Anda? — Saya sangat baik, terima kasih."
        },
        {
          "jp": "Je viens d’arriver à la gare et je vais au bureau.",
          "reading": "/ʒə vjɛ̃ da.ʁi.ve/",
          "id": "Saya baru saja tiba di stasiun dan sekarang menuju ke kantor."
        }
      ]
    }
  },
  "fr-a1-u11-kosakata-dasar": {
    "headline": "Mengenal Menu Sarapan & Kafe Prancis",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Memesan Makanan & Minuman di Kafe' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "un croissant",
        "reading": "/œ̃ kʁwa.sɑ̃/",
        "meaning": "sebuah roti croissant",
        "mnemonic": "Pelafalan autentik: bukan 'kroy-san', melainkan /kʁwa.sɑ̃/ ('oi' = wa, 'an' nasal).",
        "speakText": "un croissant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un café crème",
        "reading": "/œ̃ ka.fe kʁɛm/",
        "meaning": "kopi susu / latte kafe",
        "mnemonic": "Menu sarapan klasik kafe Prancis selain 'un espresso' atau 'un café allongé'.",
        "speakText": "un café crème",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "une carafe d’eau",
        "reading": "/yn ka.ʁaf do/",
        "meaning": "sebotol air putih gratis",
        "mnemonic": "Di restoran Prancis, memesan 'une carafe d’eau' memberi Anda air keran minum gratis!",
        "speakText": "une carafe d’eau",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je voudrais un jus d’orange frais, s’il vous plaît.",
        "reading": "/ʒə vu.dʁɛ œ̃ ʒy dɔ.ʁɑ̃ʒ/",
        "meaning": "Saya ingin memesan satu jus jeruk segar, silakan.",
        "mnemonic": "'Je voudrais' berasal dari verba vouloir dalam bentuk sopan.",
        "speakText": "Je voudrais un jus d’orange frais, s’il vous plaît.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le menu du jour",
        "reading": "/lə mə.ny dy ʒuʁ/",
        "meaning": "paket menu hari ini",
        "mnemonic": "Biasanya paling hemat dan berisi makanan pembuka + utama (entrée + plat).",
        "speakText": "le menu du jour",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-011",
      "title": "Memesan Sopan dengan je voudrais & prendre",
      "formula": "Je voudrais [Pesanan], s’il vous plaît.  •  prendre: je prends, nous prenons, ils prennent",
      "formulaReading": "/ʒə vu.dʁɛ/ • /ʒə pʁɑ̃/",
      "explanation": "Jangan menggunakan 'je veux' (saya mau) secara langsung kepada pelayan toko atau staf di Prancis karena terdengar terlalu menuntut. Selalu gunakan 'Je voudrais' (saya ingin/hendak memesan) atau kata kerja 'prendre' (mengambil/memesan menu).",
      "examples": [
        {
          "jp": "Bonjour, je voudrais une carafe d’eau et un menu, s’il vous plaît.",
          "reading": "/ʒə vu.dʁɛ yn ka.ʁaf do/",
          "id": "Halo, saya ingin memesan satu teko air dan daftar menu, silakan."
        },
        {
          "jp": "Qu’est-ce que vous prenez comme plat principal ?",
          "reading": "/kɛs kə vu pʁə.ne/",
          "id": "Apa yang Anda pesan sebagai hidangan utama?"
        }
      ]
    }
  },
  "fr-a1-u11-kosakata-konteks": {
    "headline": "Menyebut Minuman & Tagihan Restoran",
    "subtitle": "Perluas kosakata 'Memesan Makanan & Minuman di Kafe' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "l’addition",
        "reading": "/la.di.sjɔ̃/",
        "meaning": "tagihan / bon pembayaran",
        "mnemonic": "Jangan memanggil pelayan dengan 'garçon'; ucapkan 'L’addition, s’il vous plaît !'.",
        "speakText": "l’addition",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la carte",
        "reading": "/la kaʁt/",
        "meaning": "daftar menu lengkap",
        "mnemonic": "Berbeda dari 'le menu' (paket), 'la carte' berarti buku daftar seluruh hidangan.",
        "speakText": "la carte",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "s’il vous plaît",
        "reading": "/sil vu plɛ/",
        "meaning": "tolong / silakan (resmi)",
        "mnemonic": "Frasa wajib di ujung setiap permintaan atau pesanan; singkatannya SVP.",
        "speakText": "s’il vous plaît",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Qu’est-ce que vous prenez pour le petit déjeuner ?",
        "reading": "/kɛs kə vu pʁə.ne/",
        "meaning": "Apa yang Anda pesan untuk sarapan pagi?",
        "mnemonic": "Huruf 'd' hilang pada nous prenons & vous prenez.",
        "speakText": "Qu’est-ce que vous prenez pour le petit déjeuner ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bon appétit",
        "reading": "/bɔ.na.pe.ti/",
        "meaning": "selamat makan",
        "mnemonic": "Huruf '-t' di ujung 'appétit' senyap, namun terjadi liaison di tengah: /bɔ.na.pe.ti/.",
        "speakText": "bon appétit",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-011",
      "title": "Memesan Sopan dengan je voudrais & prendre",
      "formula": "Je voudrais [Pesanan], s’il vous plaît.  •  prendre: je prends, nous prenons, ils prennent",
      "formulaReading": "/ʒə vu.dʁɛ/ • /ʒə pʁɑ̃/",
      "explanation": "Jangan menggunakan 'je veux' (saya mau) secara langsung kepada pelayan toko atau staf di Prancis karena terdengar terlalu menuntut. Selalu gunakan 'Je voudrais' (saya ingin/hendak memesan) atau kata kerja 'prendre' (mengambil/memesan menu).",
      "examples": [
        {
          "jp": "Bonjour, je voudrais une carafe d’eau et un menu, s’il vous plaît.",
          "reading": "/ʒə vu.dʁɛ yn ka.ʁaf do/",
          "id": "Halo, saya ingin memesan satu teko air dan daftar menu, silakan."
        },
        {
          "jp": "Qu’est-ce que vous prenez comme plat principal ?",
          "reading": "/kɛs kə vu pʁə.ne/",
          "id": "Apa yang Anda pesan sebagai hidangan utama?"
        }
      ]
    }
  },
  "fr-a1-u11-pola-utama": {
    "headline": "Memesan dengan Santun Memakai je voudrais",
    "subtitle": "Pahami rumus GP-FR-A1-011 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Je prends une salade niçoise et un verre d’eau.",
        "reading": "/ʒə pʁɑ̃ yn sa.lad/",
        "meaning": "Saya memesan satu salad niçoise dan segelas air putih.",
        "mnemonic": "'d' dan 's' di ujung 'prends' senyap: /ʒə pʁɑ̃/.",
        "speakText": "Je prends une salade niçoise et un verre d’eau.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous prenons la formule avec dessert et café.",
        "reading": "/nu pʁə.nɔ̃ la fɔʁ.myl/",
        "meaning": "Kami memilih paket makan lengkap dengan penutup dan kopi.",
        "mnemonic": "Paket makan hemat di Prancis disebut 'une formule'.",
        "speakText": "Nous prenons la formule avec dessert et café.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un croissant",
        "reading": "/œ̃ kʁwa.sɑ̃/",
        "meaning": "sebuah roti croissant",
        "mnemonic": "Pelafalan autentik: bukan 'kroy-san', melainkan /kʁwa.sɑ̃/ ('oi' = wa, 'an' nasal).",
        "speakText": "un croissant",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "une carafe d’eau",
        "reading": "/yn ka.ʁaf do/",
        "meaning": "sebotol air putih gratis",
        "mnemonic": "Di restoran Prancis, memesan 'une carafe d’eau' memberi Anda air keran minum gratis!",
        "speakText": "une carafe d’eau",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-011",
      "title": "Memesan Sopan dengan je voudrais & prendre",
      "formula": "Je voudrais [Pesanan], s’il vous plaît.  •  prendre: je prends, nous prenons, ils prennent",
      "formulaReading": "/ʒə vu.dʁɛ/ • /ʒə pʁɑ̃/",
      "explanation": "Jangan menggunakan 'je veux' (saya mau) secara langsung kepada pelayan toko atau staf di Prancis karena terdengar terlalu menuntut. Selalu gunakan 'Je voudrais' (saya ingin/hendak memesan) atau kata kerja 'prendre' (mengambil/memesan menu).",
      "examples": [
        {
          "jp": "Bonjour, je voudrais une carafe d’eau et un menu, s’il vous plaît.",
          "reading": "/ʒə vu.dʁɛ yn ka.ʁaf do/",
          "id": "Halo, saya ingin memesan satu teko air dan daftar menu, silakan."
        },
        {
          "jp": "Qu’est-ce que vous prenez comme plat principal ?",
          "reading": "/kɛs kə vu pʁə.ne/",
          "id": "Apa yang Anda pesan sebagai hidangan utama?"
        }
      ]
    }
  },
  "fr-a1-u11-pola-terapan": {
    "headline": "Mengonjugasi Kata Kerja prendre",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-011 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ils prennent toujours un dessert au chocolat.",
        "reading": "/il pʁɛn tu.ʒuʁ/",
        "meaning": "Mereka selalu memesan hidangan penutup cokelat.",
        "mnemonic": "Bandingkan: il prend (/pʁɑ̃/) vs ils prennent (/pʁɛn/).",
        "speakText": "Ils prennent toujours un dessert au chocolat.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous voudriez payer par carte ou en espèces ?",
        "reading": "/vu vu.dʁi.je pɛ.je/",
        "meaning": "Apakah Anda ingin membayar dengan kartu atau uang tunai?",
        "mnemonic": "Pertanyaan klasik kasir dan pelayan di Prancis.",
        "speakText": "Vous voudriez payer par carte ou en espèces ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un café crème",
        "reading": "/œ̃ ka.fe kʁɛm/",
        "meaning": "kopi susu / latte kafe",
        "mnemonic": "Menu sarapan klasik kafe Prancis selain 'un espresso' atau 'un café allongé'.",
        "speakText": "un café crème",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la carte",
        "reading": "/la kaʁt/",
        "meaning": "daftar menu lengkap",
        "mnemonic": "Berbeda dari 'le menu' (paket), 'la carte' berarti buku daftar seluruh hidangan.",
        "speakText": "la carte",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-011",
      "title": "Memesan Sopan dengan je voudrais & prendre",
      "formula": "Je voudrais [Pesanan], s’il vous plaît.  •  prendre: je prends, nous prenons, ils prennent",
      "formulaReading": "/ʒə vu.dʁɛ/ • /ʒə pʁɑ̃/",
      "explanation": "Jangan menggunakan 'je veux' (saya mau) secara langsung kepada pelayan toko atau staf di Prancis karena terdengar terlalu menuntut. Selalu gunakan 'Je voudrais' (saya ingin/hendak memesan) atau kata kerja 'prendre' (mengambil/memesan menu).",
      "examples": [
        {
          "jp": "Bonjour, je voudrais une carafe d’eau et un menu, s’il vous plaît.",
          "reading": "/ʒə vu.dʁɛ yn ka.ʁaf do/",
          "id": "Halo, saya ingin memesan satu teko air dan daftar menu, silakan."
        },
        {
          "jp": "Qu’est-ce que vous prenez comme plat principal ?",
          "reading": "/kɛs kə vu pʁə.ne/",
          "id": "Apa yang Anda pesan sebagai hidangan utama?"
        }
      ]
    }
  },
  "fr-a1-u11-dengar-baca": {
    "headline": "Memahami Audio Pesanan di Kafe Paris",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je voudrais un jus d’orange frais, s’il vous plaît.",
        "reading": "/ʒə vu.dʁɛ œ̃ ʒy dɔ.ʁɑ̃ʒ/",
        "meaning": "Saya ingin memesan satu jus jeruk segar, silakan.",
        "mnemonic": "'Je voudrais' berasal dari verba vouloir dalam bentuk sopan.",
        "speakText": "Je voudrais un jus d’orange frais, s’il vous plaît.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "une carafe d’eau",
        "reading": "/yn ka.ʁaf do/",
        "meaning": "sebotol air putih gratis",
        "mnemonic": "Di restoran Prancis, memesan 'une carafe d’eau' memberi Anda air keran minum gratis!",
        "speakText": "une carafe d’eau",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "l’addition",
        "reading": "/la.di.sjɔ̃/",
        "meaning": "tagihan / bon pembayaran",
        "mnemonic": "Jangan memanggil pelayan dengan 'garçon'; ucapkan 'L’addition, s’il vous plaît !'.",
        "speakText": "l’addition",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "un café crème",
        "reading": "/œ̃ ka.fe kʁɛm/",
        "meaning": "kopi susu / latte kafe",
        "mnemonic": "Menu sarapan klasik kafe Prancis selain 'un espresso' atau 'un café allongé'.",
        "speakText": "un café crème",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bon appétit",
        "reading": "/bɔ.na.pe.ti/",
        "meaning": "selamat makan",
        "mnemonic": "Huruf '-t' di ujung 'appétit' senyap, namun terjadi liaison di tengah: /bɔ.na.pe.ti/.",
        "speakText": "bon appétit",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-011",
      "title": "Memesan Sopan dengan je voudrais & prendre",
      "formula": "Je voudrais [Pesanan], s’il vous plaît.  •  prendre: je prends, nous prenons, ils prennent",
      "formulaReading": "/ʒə vu.dʁɛ/ • /ʒə pʁɑ̃/",
      "explanation": "Jangan menggunakan 'je veux' (saya mau) secara langsung kepada pelayan toko atau staf di Prancis karena terdengar terlalu menuntut. Selalu gunakan 'Je voudrais' (saya ingin/hendak memesan) atau kata kerja 'prendre' (mengambil/memesan menu).",
      "examples": [
        {
          "jp": "Bonjour, je voudrais une carafe d’eau et un menu, s’il vous plaît.",
          "reading": "/ʒə vu.dʁɛ yn ka.ʁaf do/",
          "id": "Halo, saya ingin memesan satu teko air dan daftar menu, silakan."
        },
        {
          "jp": "Qu’est-ce que vous prenez comme plat principal ?",
          "reading": "/kɛs kə vu pʁə.ne/",
          "id": "Apa yang Anda pesan sebagai hidangan utama?"
        }
      ]
    }
  },
  "fr-a1-u11-bicara-rakit": {
    "headline": "Berperan sebagai Pembeli Sopan di Bistro",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Memesan Makanan & Minuman di Kafe'.",
    "items": [
      {
        "symbol": "Je voudrais un jus d’orange frais, s’il vous plaît.",
        "reading": "/ʒə vu.dʁɛ œ̃ ʒy dɔ.ʁɑ̃ʒ/",
        "meaning": "Saya ingin memesan satu jus jeruk segar, silakan.",
        "mnemonic": "'Je voudrais' berasal dari verba vouloir dalam bentuk sopan.",
        "speakText": "Je voudrais un jus d’orange frais, s’il vous plaît.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "le menu du jour",
        "reading": "/lə mə.ny dy ʒuʁ/",
        "meaning": "paket menu hari ini",
        "mnemonic": "Biasanya paling hemat dan berisi makanan pembuka + utama (entrée + plat).",
        "speakText": "le menu du jour",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Vous voudriez payer par carte ou en espèces ?",
        "reading": "/vu vu.dʁi.je pɛ.je/",
        "meaning": "Apakah Anda ingin membayar dengan kartu atau uang tunai?",
        "mnemonic": "Pertanyaan klasik kasir dan pelayan di Prancis.",
        "speakText": "Vous voudriez payer par carte ou en espèces ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "un croissant",
        "reading": "/œ̃ kʁwa.sɑ̃/",
        "meaning": "sebuah roti croissant",
        "mnemonic": "Pelafalan autentik: bukan 'kroy-san', melainkan /kʁwa.sɑ̃/ ('oi' = wa, 'an' nasal).",
        "speakText": "un croissant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "s’il vous plaît",
        "reading": "/sil vu plɛ/",
        "meaning": "tolong / silakan (resmi)",
        "mnemonic": "Frasa wajib di ujung setiap permintaan atau pesanan; singkatannya SVP.",
        "speakText": "s’il vous plaît",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-011",
      "title": "Memesan Sopan dengan je voudrais & prendre",
      "formula": "Je voudrais [Pesanan], s’il vous plaît.  •  prendre: je prends, nous prenons, ils prennent",
      "formulaReading": "/ʒə vu.dʁɛ/ • /ʒə pʁɑ̃/",
      "explanation": "Jangan menggunakan 'je veux' (saya mau) secara langsung kepada pelayan toko atau staf di Prancis karena terdengar terlalu menuntut. Selalu gunakan 'Je voudrais' (saya ingin/hendak memesan) atau kata kerja 'prendre' (mengambil/memesan menu).",
      "examples": [
        {
          "jp": "Bonjour, je voudrais une carafe d’eau et un menu, s’il vous plaît.",
          "reading": "/ʒə vu.dʁɛ yn ka.ʁaf do/",
          "id": "Halo, saya ingin memesan satu teko air dan daftar menu, silakan."
        },
        {
          "jp": "Qu’est-ce que vous prenez comme plat principal ?",
          "reading": "/kɛs kə vu pʁə.ne/",
          "id": "Apa yang Anda pesan sebagai hidangan utama?"
        }
      ]
    }
  },
  "fr-a1-u12-kosakata-dasar": {
    "headline": "Mengenal Bahan Dapur di Toko Pangan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Belanja Bahan Makanan & Minuman' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "du pain",
        "reading": "/dy pɛ̃/",
        "meaning": "roti (sebagian)",
        "mnemonic": "Kata benda 'le pain' maskulin dan tidak dihitung per butir -> du pain.",
        "speakText": "du pain",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "du fromage",
        "reading": "/dy fʁɔ.maʒ/",
        "meaning": "keju (sebagian)",
        "mnemonic": "Meski berakhiran '-e', semua benda '-age' (le fromage, le voyage) hampir selalu maskulin!",
        "speakText": "du fromage",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "de la viande",
        "reading": "/də la vjɑ̃d/",
        "meaning": "daging",
        "mnemonic": "'la viande' bergender feminin -> memakai artikel partitif 'de la'.",
        "speakText": "de la viande",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Pour le déjeuner, je prépare du riz et du poulet.",
        "reading": "/ʒə pʁe.paʁ dy ʁi e dy pu.lɛ/",
        "meaning": "Untuk makan siang, saya menyiapkan nasi dan daging ayam.",
        "mnemonic": "Partitif menyebut sebagian jumlah dari bahan yang tak dihitung satu-satu.",
        "speakText": "Pour le déjeuner, je prépare du riz et du poulet.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "de l’eau",
        "reading": "/də lo/",
        "meaning": "air minum",
        "mnemonic": "Gabungan e-a-u dibaca satu vokal panjang /o/, dan karena berawalan vokal memakai 'de l’'.",
        "speakText": "de l’eau",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-012",
      "title": "Artikel Jumlah Tak Terhitung (Partitif): du, de la, de l’, pas de",
      "formula": "du (+ Maskulin)  •  de la (+ Feminin)  •  de l’ (+ Vokal/H)  •  pas de (+ Negatif)",
      "formulaReading": "/dy/ • /də la/ • /də l/ • /pɑ də/",
      "explanation": "Saat makan atau minum sesuatu dalam jumlah yang tidak dihitung satu-satu (nasi, air, daging, mentega, keju, roti iris), bahasa Prancis mewajibkan artikel partitif 'du / de la / de l’' yang berarti 'sebagian / sedikit'.",
      "examples": [
        {
          "jp": "Au petit déjeuner, je mange du pain avec de la confiture.",
          "reading": "/dy pɛ̃ a.vɛk də la kɔ̃.fi.tyʁ/",
          "id": "Saat sarapan, saya makan roti dengan selai."
        },
        {
          "jp": "Je ne bois pas de lait, je préfère de l’eau.",
          "reading": "/ʒə nə bwa pɑ də lɛ/",
          "id": "Saya tidak minum susu, saya lebih memilih air."
        }
      ]
    }
  },
  "fr-a1-u12-kosakata-konteks": {
    "headline": "Memesan Minuman & Produk Segar",
    "subtitle": "Perluas kosakata 'Belanja Bahan Makanan & Minuman' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "du beurre",
        "reading": "/dy bœʁ/",
        "meaning": "mentega",
        "mnemonic": "'le beurre' maskulin dan bahan wajib pengoles croissant maupun tartine.",
        "speakText": "du beurre",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "du poisson",
        "reading": "/dy pwa.sɔ̃/",
        "meaning": "ikan (hidangan)",
        "mnemonic": "Hati-hati huruf double s: 'poisson' (/pwa.sɔ̃/) = ikan; satu s 'poison' (/pwa.zɔ̃/) = racun!",
        "speakText": "du poisson",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "des légumes",
        "reading": "/de le.ɡym/",
        "meaning": "sayur-sayuran",
        "mnemonic": "Sayuran dan buah saat dibeli biasanya jamak sehingga memakai artikel jamak 'des'.",
        "speakText": "des légumes",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu veux de la confiture de fraises ou du miel ?",
        "reading": "/ty vø də la kɔ̃.fi.tyʁ/",
        "meaning": "Kamu mau selai stroberi atau madu?",
        "mnemonic": "Untuk kesukaan umum pakai le/la, saat makan/membeli sebagian pakai du/de la!",
        "speakText": "Tu veux de la confiture de fraises ou du miel ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "du sucre",
        "reading": "/dy sykʁ/",
        "meaning": "gula",
        "mnemonic": "Bahan bubuk tak terhitung maskulin -> du sucre; jika tidak ada menjadi 'pas de sucre'.",
        "speakText": "du sucre",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-012",
      "title": "Artikel Jumlah Tak Terhitung (Partitif): du, de la, de l’, pas de",
      "formula": "du (+ Maskulin)  •  de la (+ Feminin)  •  de l’ (+ Vokal/H)  •  pas de (+ Negatif)",
      "formulaReading": "/dy/ • /də la/ • /də l/ • /pɑ də/",
      "explanation": "Saat makan atau minum sesuatu dalam jumlah yang tidak dihitung satu-satu (nasi, air, daging, mentega, keju, roti iris), bahasa Prancis mewajibkan artikel partitif 'du / de la / de l’' yang berarti 'sebagian / sedikit'.",
      "examples": [
        {
          "jp": "Au petit déjeuner, je mange du pain avec de la confiture.",
          "reading": "/dy pɛ̃ a.vɛk də la kɔ̃.fi.tyʁ/",
          "id": "Saat sarapan, saya makan roti dengan selai."
        },
        {
          "jp": "Je ne bois pas de lait, je préfère de l’eau.",
          "reading": "/ʒə nə bwa pɑ də lɛ/",
          "id": "Saya tidak minum susu, saya lebih memilih air."
        }
      ]
    }
  },
  "fr-a1-u12-pola-utama": {
    "headline": "Memakai du, de la, atau de l’",
    "subtitle": "Pahami rumus GP-FR-A1-012 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le matin, elle boit toujours de l’eau chaude au citron.",
        "reading": "/ɛl bwa de lo ʃod/",
        "meaning": "Pagi hari, dia selalu minum air hangat dengan lemon.",
        "mnemonic": "'eau' meski bunyinya /o/ pendek berjenis feminin: de l’eau chaude.",
        "speakText": "Le matin, elle boit toujours de l’eau chaude au citron.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il n’y a plus de lait dans le réfrigérateur.",
        "reading": "/il nja ply də lɛ/",
        "meaning": "Sudah tidak ada susu lagi di dalam kulkas.",
        "mnemonic": "Hukum emas DELF A1: negatif + kata benda selalu 'pas de'!",
        "speakText": "Il n’y a plus de lait dans le réfrigérateur.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "du pain",
        "reading": "/dy pɛ̃/",
        "meaning": "roti (sebagian)",
        "mnemonic": "Kata benda 'le pain' maskulin dan tidak dihitung per butir -> du pain.",
        "speakText": "du pain",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "de la viande",
        "reading": "/də la vjɑ̃d/",
        "meaning": "daging",
        "mnemonic": "'la viande' bergender feminin -> memakai artikel partitif 'de la'.",
        "speakText": "de la viande",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-012",
      "title": "Artikel Jumlah Tak Terhitung (Partitif): du, de la, de l’, pas de",
      "formula": "du (+ Maskulin)  •  de la (+ Feminin)  •  de l’ (+ Vokal/H)  •  pas de (+ Negatif)",
      "formulaReading": "/dy/ • /də la/ • /də l/ • /pɑ də/",
      "explanation": "Saat makan atau minum sesuatu dalam jumlah yang tidak dihitung satu-satu (nasi, air, daging, mentega, keju, roti iris), bahasa Prancis mewajibkan artikel partitif 'du / de la / de l’' yang berarti 'sebagian / sedikit'.",
      "examples": [
        {
          "jp": "Au petit déjeuner, je mange du pain avec de la confiture.",
          "reading": "/dy pɛ̃ a.vɛk də la kɔ̃.fi.tyʁ/",
          "id": "Saat sarapan, saya makan roti dengan selai."
        },
        {
          "jp": "Je ne bois pas de lait, je préfère de l’eau.",
          "reading": "/ʒə nə bwa pɑ də lɛ/",
          "id": "Saya tidak minum susu, saya lebih memilih air."
        }
      ]
    }
  },
  "fr-a1-u12-pola-terapan": {
    "headline": "Mengubah Artikel Menjadi pas de",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-012 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Vous voulez des pommes rouges ou des oranges ?",
        "reading": "/vu vu.le de pɔm ʁuʒ/",
        "meaning": "Apakah Anda ingin apel merah atau jeruk?",
        "mnemonic": "Pengecualian: dengan verba kesukaan (j’aime), tetap pakai 'les pommes'.",
        "speakText": "Vous voulez des pommes rouges ou des oranges ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Non merci, je ne mange pas de viande le soir.",
        "reading": "/ʒə nə mɑ̃ʒ pɑ də vjɑ̃d/",
        "meaning": "Tidak terima kasih, saya tidak makan daging pada malam hari.",
        "mnemonic": "Awas! Jangan tertukar memakai 'de la' sesudah 'pas'.",
        "speakText": "Non merci, je ne mange pas de viande le soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "du fromage",
        "reading": "/dy fʁɔ.maʒ/",
        "meaning": "keju (sebagian)",
        "mnemonic": "Meski berakhiran '-e', semua benda '-age' (le fromage, le voyage) hampir selalu maskulin!",
        "speakText": "du fromage",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "du poisson",
        "reading": "/dy pwa.sɔ̃/",
        "meaning": "ikan (hidangan)",
        "mnemonic": "Hati-hati huruf double s: 'poisson' (/pwa.sɔ̃/) = ikan; satu s 'poison' (/pwa.zɔ̃/) = racun!",
        "speakText": "du poisson",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-012",
      "title": "Artikel Jumlah Tak Terhitung (Partitif): du, de la, de l’, pas de",
      "formula": "du (+ Maskulin)  •  de la (+ Feminin)  •  de l’ (+ Vokal/H)  •  pas de (+ Negatif)",
      "formulaReading": "/dy/ • /də la/ • /də l/ • /pɑ də/",
      "explanation": "Saat makan atau minum sesuatu dalam jumlah yang tidak dihitung satu-satu (nasi, air, daging, mentega, keju, roti iris), bahasa Prancis mewajibkan artikel partitif 'du / de la / de l’' yang berarti 'sebagian / sedikit'.",
      "examples": [
        {
          "jp": "Au petit déjeuner, je mange du pain avec de la confiture.",
          "reading": "/dy pɛ̃ a.vɛk də la kɔ̃.fi.tyʁ/",
          "id": "Saat sarapan, saya makan roti dengan selai."
        },
        {
          "jp": "Je ne bois pas de lait, je préfère de l’eau.",
          "reading": "/ʒə nə bwa pɑ də lɛ/",
          "id": "Saya tidak minum susu, saya lebih memilih air."
        }
      ]
    }
  },
  "fr-a1-u12-dengar-baca": {
    "headline": "Memahami Audio Daftar Belanja Harian",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Pour le déjeuner, je prépare du riz et du poulet.",
        "reading": "/ʒə pʁe.paʁ dy ʁi e dy pu.lɛ/",
        "meaning": "Untuk makan siang, saya menyiapkan nasi dan daging ayam.",
        "mnemonic": "Partitif menyebut sebagian jumlah dari bahan yang tak dihitung satu-satu.",
        "speakText": "Pour le déjeuner, je prépare du riz et du poulet.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de la viande",
        "reading": "/də la vjɑ̃d/",
        "meaning": "daging",
        "mnemonic": "'la viande' bergender feminin -> memakai artikel partitif 'de la'.",
        "speakText": "de la viande",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "du beurre",
        "reading": "/dy bœʁ/",
        "meaning": "mentega",
        "mnemonic": "'le beurre' maskulin dan bahan wajib pengoles croissant maupun tartine.",
        "speakText": "du beurre",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "du fromage",
        "reading": "/dy fʁɔ.maʒ/",
        "meaning": "keju (sebagian)",
        "mnemonic": "Meski berakhiran '-e', semua benda '-age' (le fromage, le voyage) hampir selalu maskulin!",
        "speakText": "du fromage",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "du sucre",
        "reading": "/dy sykʁ/",
        "meaning": "gula",
        "mnemonic": "Bahan bubuk tak terhitung maskulin -> du sucre; jika tidak ada menjadi 'pas de sucre'.",
        "speakText": "du sucre",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-012",
      "title": "Artikel Jumlah Tak Terhitung (Partitif): du, de la, de l’, pas de",
      "formula": "du (+ Maskulin)  •  de la (+ Feminin)  •  de l’ (+ Vokal/H)  •  pas de (+ Negatif)",
      "formulaReading": "/dy/ • /də la/ • /də l/ • /pɑ də/",
      "explanation": "Saat makan atau minum sesuatu dalam jumlah yang tidak dihitung satu-satu (nasi, air, daging, mentega, keju, roti iris), bahasa Prancis mewajibkan artikel partitif 'du / de la / de l’' yang berarti 'sebagian / sedikit'.",
      "examples": [
        {
          "jp": "Au petit déjeuner, je mange du pain avec de la confiture.",
          "reading": "/dy pɛ̃ a.vɛk də la kɔ̃.fi.tyʁ/",
          "id": "Saat sarapan, saya makan roti dengan selai."
        },
        {
          "jp": "Je ne bois pas de lait, je préfère de l’eau.",
          "reading": "/ʒə nə bwa pɑ də lɛ/",
          "id": "Saya tidak minum susu, saya lebih memilih air."
        }
      ]
    }
  },
  "fr-a1-u12-bicara-rakit": {
    "headline": "Berbelanja Kebutuhan Dapur di Pasar",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Belanja Bahan Makanan & Minuman'.",
    "items": [
      {
        "symbol": "Pour le déjeuner, je prépare du riz et du poulet.",
        "reading": "/ʒə pʁe.paʁ dy ʁi e dy pu.lɛ/",
        "meaning": "Untuk makan siang, saya menyiapkan nasi dan daging ayam.",
        "mnemonic": "Partitif menyebut sebagian jumlah dari bahan yang tak dihitung satu-satu.",
        "speakText": "Pour le déjeuner, je prépare du riz et du poulet.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de l’eau",
        "reading": "/də lo/",
        "meaning": "air minum",
        "mnemonic": "Gabungan e-a-u dibaca satu vokal panjang /o/, dan karena berawalan vokal memakai 'de l’'.",
        "speakText": "de l’eau",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Non merci, je ne mange pas de viande le soir.",
        "reading": "/ʒə nə mɑ̃ʒ pɑ də vjɑ̃d/",
        "meaning": "Tidak terima kasih, saya tidak makan daging pada malam hari.",
        "mnemonic": "Awas! Jangan tertukar memakai 'de la' sesudah 'pas'.",
        "speakText": "Non merci, je ne mange pas de viande le soir.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "du pain",
        "reading": "/dy pɛ̃/",
        "meaning": "roti (sebagian)",
        "mnemonic": "Kata benda 'le pain' maskulin dan tidak dihitung per butir -> du pain.",
        "speakText": "du pain",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "des légumes",
        "reading": "/de le.ɡym/",
        "meaning": "sayur-sayuran",
        "mnemonic": "Sayuran dan buah saat dibeli biasanya jamak sehingga memakai artikel jamak 'des'.",
        "speakText": "des légumes",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-012",
      "title": "Artikel Jumlah Tak Terhitung (Partitif): du, de la, de l’, pas de",
      "formula": "du (+ Maskulin)  •  de la (+ Feminin)  •  de l’ (+ Vokal/H)  •  pas de (+ Negatif)",
      "formulaReading": "/dy/ • /də la/ • /də l/ • /pɑ də/",
      "explanation": "Saat makan atau minum sesuatu dalam jumlah yang tidak dihitung satu-satu (nasi, air, daging, mentega, keju, roti iris), bahasa Prancis mewajibkan artikel partitif 'du / de la / de l’' yang berarti 'sebagian / sedikit'.",
      "examples": [
        {
          "jp": "Au petit déjeuner, je mange du pain avec de la confiture.",
          "reading": "/dy pɛ̃ a.vɛk də la kɔ̃.fi.tyʁ/",
          "id": "Saat sarapan, saya makan roti dengan selai."
        },
        {
          "jp": "Je ne bois pas de lait, je préfère de l’eau.",
          "reading": "/ʒə nə bwa pɑ də lɛ/",
          "id": "Saya tidak minum susu, saya lebih memilih air."
        }
      ]
    }
  },
  "fr-a1-u13-kosakata-dasar": {
    "headline": "Mengenal Anggota Keluarga Dekat",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Keluarga & Kepemilikan Benda Pribadi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "mon père",
        "reading": "/mɔ̃ pɛʁ/",
        "meaning": "ayah saya",
        "mnemonic": "Anggota keluarga maskulin tunggal memakai 'mon', sedangkan jamak semua memakai 'mes'.",
        "speakText": "mon père",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ma mère",
        "reading": "/ma mɛʁ/",
        "meaning": "ibu saya",
        "mnemonic": "Anggota keluarga feminin berawalan konsonan memakai 'ma' (ma mère, ma sœur).",
        "speakText": "ma mère",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "mon frère",
        "reading": "/mɔ̃ fʁɛʁ/",
        "meaning": "saudara laki-laki saya",
        "mnemonic": "Meskipun berakhiran '-e', 'frère' maskulin -> mon frère (tunggal), mes frères (jamak).",
        "speakText": "mon frère",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici ma famille : mon père, ma mère et mes deux sœurs.",
        "reading": "/vwa.si ma fa.mij/",
        "meaning": "Inilah keluarga saya: ayah saya, ibu saya, dan kedua saudara perempuan saya.",
        "mnemonic": "Pemilik tunggal 'je' memakai mon/ma/mes.",
        "speakText": "Voici ma famille : mon père, ma mère et mes deux sœurs.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ma sœur",
        "reading": "/ma sœʁ/",
        "meaning": "saudara perempuan saya",
        "mnemonic": "Gabungan 'œu' diucapkan membulatkan bibir seperti /œ/ -> /sœʁ/.",
        "speakText": "ma sœur",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-013",
      "title": "Kata Ganti Milik Keluarga & Benda: mon, ma, mes, son, votre",
      "formula": "mon / ma / mes (Milikku)  •  ton / ta / tes (Milikmu)  •  son / sa / ses (Miliknya)  •  notre/nos, votre/vos",
      "formulaReading": "/mɔ̃ ma me/ • /sɔ̃ sa se/",
      "explanation": "Dalam bahasa Prancis, kata milik (mon/ma, son/sa) TIDAK mengikuti jenis kelamin si pemilik, melainkan mengikuti GENDER KATA BENDANYA! Selain itu, kata feminin berawalan vokal tetap memakai mon/ton/son.",
      "examples": [
        {
          "jp": "Voici mon père, ma mère et mes deux sœurs.",
          "reading": "/vwa.si mɔ̃ pɛʁ ma mɛʁ/",
          "id": "Ini ayah saya, ibu saya, dan dua saudara perempuan saya."
        },
        {
          "jp": "Paul présente son amie Léa et votre collègue.",
          "reading": "/sɔ̃.na.mi/",
          "id": "Paul memperkenalkan teman perempuannya Léa dan rekan kerja Anda."
        }
      ]
    }
  },
  "fr-a1-u13-kosakata-konteks": {
    "headline": "Menyebut Benda Pribadi & Alamat",
    "subtitle": "Perluas kosakata 'Keluarga & Kepemilikan Benda Pribadi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "mon amie",
        "reading": "/mɔ̃.na.mi/",
        "meaning": "teman perempuan saya",
        "mnemonic": "Pengecualian emas! Meski 'amie' feminin, karena berawalan vokal memakai 'mon' (bukan 'ma amie')!",
        "speakText": "mon amie",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "mes parents",
        "reading": "/me pa.ʁɑ̃/",
        "meaning": "orang tua saya",
        "mnemonic": "'mes/tes/ses/nos/vos' sama saja untuk maskulin maupun feminin jamak!",
        "speakText": "mes parents",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "votre adresse",
        "reading": "/vɔtʁ a.dʁɛs/",
        "meaning": "alamat Anda",
        "mnemonic": "'votre' melayani kata benda tunggal maskulin maupun feminin; jamaknya adalah 'vos'.",
        "speakText": "votre adresse",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ton adresse e-mail est sur ta carte de visite ?",
        "reading": "/tɔ̃.na.dʁɛs i.mɛl/",
        "meaning": "Apakah alamat emailmu ada di kartu namamu?",
        "mnemonic": "Aturan bunyi halus: mon/ton/son dipakai juga untuk kata feminin berawalan vokal.",
        "speakText": "Ton adresse e-mail est sur ta carte de visite ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "leur maison",
        "reading": "/lœʁ mɛ.zɔ̃/",
        "meaning": "rumah mereka",
        "mnemonic": "Kepemilikan kelompok 'mereka' untuk satu benda memakai 'leur'; jika banyak benda memakai 'leurs'.",
        "speakText": "leur maison",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-013",
      "title": "Kata Ganti Milik Keluarga & Benda: mon, ma, mes, son, votre",
      "formula": "mon / ma / mes (Milikku)  •  ton / ta / tes (Milikmu)  •  son / sa / ses (Miliknya)  •  notre/nos, votre/vos",
      "formulaReading": "/mɔ̃ ma me/ • /sɔ̃ sa se/",
      "explanation": "Dalam bahasa Prancis, kata milik (mon/ma, son/sa) TIDAK mengikuti jenis kelamin si pemilik, melainkan mengikuti GENDER KATA BENDANYA! Selain itu, kata feminin berawalan vokal tetap memakai mon/ton/son.",
      "examples": [
        {
          "jp": "Voici mon père, ma mère et mes deux sœurs.",
          "reading": "/vwa.si mɔ̃ pɛʁ ma mɛʁ/",
          "id": "Ini ayah saya, ibu saya, dan dua saudara perempuan saya."
        },
        {
          "jp": "Paul présente son amie Léa et votre collègue.",
          "reading": "/sɔ̃.na.mi/",
          "id": "Paul memperkenalkan teman perempuannya Léa dan rekan kerja Anda."
        }
      ]
    }
  },
  "fr-a1-u13-pola-utama": {
    "headline": "Memilih mon, ma & mes dengan Tepat",
    "subtitle": "Pahami rumus GP-FR-A1-013 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Paul range son téléphone dans son sac à dos.",
        "reading": "/pɔl ʁɑ̃ʒ sɔ̃ te.le.fɔn/",
        "meaning": "Paul menyimpan ponselnya di dalam tas ranselnya.",
        "mnemonic": "Gender kata ganti milik ditentukan oleh BENDANYA, bukan jenis kelamin pemilik!",
        "speakText": "Paul range son téléphone dans son sac à dos.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Sophie cherche sa clé et ses lunettes.",
        "reading": "/sɔ.fi ʃɛʁʃ sa kle/",
        "meaning": "Sophie sedang mencari kuncinya dan kacamatanya.",
        "mnemonic": "'lunettes' (kacamata) selalu berstatus jamak.",
        "speakText": "Sophie cherche sa clé et ses lunettes.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "mon père",
        "reading": "/mɔ̃ pɛʁ/",
        "meaning": "ayah saya",
        "mnemonic": "Anggota keluarga maskulin tunggal memakai 'mon', sedangkan jamak semua memakai 'mes'.",
        "speakText": "mon père",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "mon frère",
        "reading": "/mɔ̃ fʁɛʁ/",
        "meaning": "saudara laki-laki saya",
        "mnemonic": "Meskipun berakhiran '-e', 'frère' maskulin -> mon frère (tunggal), mes frères (jamak).",
        "speakText": "mon frère",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-013",
      "title": "Kata Ganti Milik Keluarga & Benda: mon, ma, mes, son, votre",
      "formula": "mon / ma / mes (Milikku)  •  ton / ta / tes (Milikmu)  •  son / sa / ses (Miliknya)  •  notre/nos, votre/vos",
      "formulaReading": "/mɔ̃ ma me/ • /sɔ̃ sa se/",
      "explanation": "Dalam bahasa Prancis, kata milik (mon/ma, son/sa) TIDAK mengikuti jenis kelamin si pemilik, melainkan mengikuti GENDER KATA BENDANYA! Selain itu, kata feminin berawalan vokal tetap memakai mon/ton/son.",
      "examples": [
        {
          "jp": "Voici mon père, ma mère et mes deux sœurs.",
          "reading": "/vwa.si mɔ̃ pɛʁ ma mɛʁ/",
          "id": "Ini ayah saya, ibu saya, dan dua saudara perempuan saya."
        },
        {
          "jp": "Paul présente son amie Léa et votre collègue.",
          "reading": "/sɔ̃.na.mi/",
          "id": "Paul memperkenalkan teman perempuannya Léa dan rekan kerja Anda."
        }
      ]
    }
  },
  "fr-a1-u13-pola-terapan": {
    "headline": "Menghubungkan Benda Milik Orang Lain",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-013 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Notre professeur explique bien la leçon aujourd’hui.",
        "reading": "/nɔtʁ pʁɔ.fɛ.sœʁ/",
        "meaning": "Guru kami menjelaskan pelajaran dengan baik hari ini.",
        "mnemonic": "Satu guru milik kami bersama = Notre professeur.",
        "speakText": "Notre professeur explique bien la leçon aujourd’hui.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "N’oubliez pas vos billets et votre passeport !",
        "reading": "/nu.bli.je pɑ vo bi.jɛ/",
        "meaning": "Jangan lupakan tiket-tiket dan paspor Anda!",
        "mnemonic": "Pasangan formal: votre (tunggal) vs vos (jamak).",
        "speakText": "N’oubliez pas vos billets et votre passeport !",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ma mère",
        "reading": "/ma mɛʁ/",
        "meaning": "ibu saya",
        "mnemonic": "Anggota keluarga feminin berawalan konsonan memakai 'ma' (ma mère, ma sœur).",
        "speakText": "ma mère",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "mes parents",
        "reading": "/me pa.ʁɑ̃/",
        "meaning": "orang tua saya",
        "mnemonic": "'mes/tes/ses/nos/vos' sama saja untuk maskulin maupun feminin jamak!",
        "speakText": "mes parents",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-013",
      "title": "Kata Ganti Milik Keluarga & Benda: mon, ma, mes, son, votre",
      "formula": "mon / ma / mes (Milikku)  •  ton / ta / tes (Milikmu)  •  son / sa / ses (Miliknya)  •  notre/nos, votre/vos",
      "formulaReading": "/mɔ̃ ma me/ • /sɔ̃ sa se/",
      "explanation": "Dalam bahasa Prancis, kata milik (mon/ma, son/sa) TIDAK mengikuti jenis kelamin si pemilik, melainkan mengikuti GENDER KATA BENDANYA! Selain itu, kata feminin berawalan vokal tetap memakai mon/ton/son.",
      "examples": [
        {
          "jp": "Voici mon père, ma mère et mes deux sœurs.",
          "reading": "/vwa.si mɔ̃ pɛʁ ma mɛʁ/",
          "id": "Ini ayah saya, ibu saya, dan dua saudara perempuan saya."
        },
        {
          "jp": "Paul présente son amie Léa et votre collègue.",
          "reading": "/sɔ̃.na.mi/",
          "id": "Paul memperkenalkan teman perempuannya Léa dan rekan kerja Anda."
        }
      ]
    }
  },
  "fr-a1-u13-dengar-baca": {
    "headline": "Memahami Audio Cerita Tentang Keluarga Besar",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Voici ma famille : mon père, ma mère et mes deux sœurs.",
        "reading": "/vwa.si ma fa.mij/",
        "meaning": "Inilah keluarga saya: ayah saya, ibu saya, dan kedua saudara perempuan saya.",
        "mnemonic": "Pemilik tunggal 'je' memakai mon/ma/mes.",
        "speakText": "Voici ma famille : mon père, ma mère et mes deux sœurs.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "mon frère",
        "reading": "/mɔ̃ fʁɛʁ/",
        "meaning": "saudara laki-laki saya",
        "mnemonic": "Meskipun berakhiran '-e', 'frère' maskulin -> mon frère (tunggal), mes frères (jamak).",
        "speakText": "mon frère",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "mon amie",
        "reading": "/mɔ̃.na.mi/",
        "meaning": "teman perempuan saya",
        "mnemonic": "Pengecualian emas! Meski 'amie' feminin, karena berawalan vokal memakai 'mon' (bukan 'ma amie')!",
        "speakText": "mon amie",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "ma mère",
        "reading": "/ma mɛʁ/",
        "meaning": "ibu saya",
        "mnemonic": "Anggota keluarga feminin berawalan konsonan memakai 'ma' (ma mère, ma sœur).",
        "speakText": "ma mère",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "leur maison",
        "reading": "/lœʁ mɛ.zɔ̃/",
        "meaning": "rumah mereka",
        "mnemonic": "Kepemilikan kelompok 'mereka' untuk satu benda memakai 'leur'; jika banyak benda memakai 'leurs'.",
        "speakText": "leur maison",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-013",
      "title": "Kata Ganti Milik Keluarga & Benda: mon, ma, mes, son, votre",
      "formula": "mon / ma / mes (Milikku)  •  ton / ta / tes (Milikmu)  •  son / sa / ses (Miliknya)  •  notre/nos, votre/vos",
      "formulaReading": "/mɔ̃ ma me/ • /sɔ̃ sa se/",
      "explanation": "Dalam bahasa Prancis, kata milik (mon/ma, son/sa) TIDAK mengikuti jenis kelamin si pemilik, melainkan mengikuti GENDER KATA BENDANYA! Selain itu, kata feminin berawalan vokal tetap memakai mon/ton/son.",
      "examples": [
        {
          "jp": "Voici mon père, ma mère et mes deux sœurs.",
          "reading": "/vwa.si mɔ̃ pɛʁ ma mɛʁ/",
          "id": "Ini ayah saya, ibu saya, dan dua saudara perempuan saya."
        },
        {
          "jp": "Paul présente son amie Léa et votre collègue.",
          "reading": "/sɔ̃.na.mi/",
          "id": "Paul memperkenalkan teman perempuannya Léa dan rekan kerja Anda."
        }
      ]
    }
  },
  "fr-a1-u13-bicara-rakit": {
    "headline": "Memperkenalkan Anggota Keluarga Sendiri",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Keluarga & Kepemilikan Benda Pribadi'.",
    "items": [
      {
        "symbol": "Voici ma famille : mon père, ma mère et mes deux sœurs.",
        "reading": "/vwa.si ma fa.mij/",
        "meaning": "Inilah keluarga saya: ayah saya, ibu saya, dan kedua saudara perempuan saya.",
        "mnemonic": "Pemilik tunggal 'je' memakai mon/ma/mes.",
        "speakText": "Voici ma famille : mon père, ma mère et mes deux sœurs.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ma sœur",
        "reading": "/ma sœʁ/",
        "meaning": "saudara perempuan saya",
        "mnemonic": "Gabungan 'œu' diucapkan membulatkan bibir seperti /œ/ -> /sœʁ/.",
        "speakText": "ma sœur",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "N’oubliez pas vos billets et votre passeport !",
        "reading": "/nu.bli.je pɑ vo bi.jɛ/",
        "meaning": "Jangan lupakan tiket-tiket dan paspor Anda!",
        "mnemonic": "Pasangan formal: votre (tunggal) vs vos (jamak).",
        "speakText": "N’oubliez pas vos billets et votre passeport !",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "mon père",
        "reading": "/mɔ̃ pɛʁ/",
        "meaning": "ayah saya",
        "mnemonic": "Anggota keluarga maskulin tunggal memakai 'mon', sedangkan jamak semua memakai 'mes'.",
        "speakText": "mon père",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "votre adresse",
        "reading": "/vɔtʁ a.dʁɛs/",
        "meaning": "alamat Anda",
        "mnemonic": "'votre' melayani kata benda tunggal maskulin maupun feminin; jamaknya adalah 'vos'.",
        "speakText": "votre adresse",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-013",
      "title": "Kata Ganti Milik Keluarga & Benda: mon, ma, mes, son, votre",
      "formula": "mon / ma / mes (Milikku)  •  ton / ta / tes (Milikmu)  •  son / sa / ses (Miliknya)  •  notre/nos, votre/vos",
      "formulaReading": "/mɔ̃ ma me/ • /sɔ̃ sa se/",
      "explanation": "Dalam bahasa Prancis, kata milik (mon/ma, son/sa) TIDAK mengikuti jenis kelamin si pemilik, melainkan mengikuti GENDER KATA BENDANYA! Selain itu, kata feminin berawalan vokal tetap memakai mon/ton/son.",
      "examples": [
        {
          "jp": "Voici mon père, ma mère et mes deux sœurs.",
          "reading": "/vwa.si mɔ̃ pɛʁ ma mɛʁ/",
          "id": "Ini ayah saya, ibu saya, dan dua saudara perempuan saya."
        },
        {
          "jp": "Paul présente son amie Léa et votre collègue.",
          "reading": "/sɔ̃.na.mi/",
          "id": "Paul memperkenalkan teman perempuannya Léa dan rekan kerja Anda."
        }
      ]
    }
  },
  "fr-a1-u14-kosakata-dasar": {
    "headline": "Mengenal Kata Sifat Ukuran & Usia",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Mendeskripsikan Orang, Benda & Warna' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "grand",
        "reading": "/ɡʁɑ̃/",
        "meaning": "besar / luas (maskulin)",
        "mnemonic": "Termasuk kelompok pendek BAGS di DEPAN kata benda; bentuk femininnya 'grande' (/ɡʁɑ̃d/).",
        "speakText": "grand",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "petit",
        "reading": "/pə.ti/",
        "meaning": "kecil / mungil (maskulin)",
        "mnemonic": "Pada maskulin huruf 't' senyap (/pə.ti/); saat ditambah '-e' (petite) huruf 't' ikut berbunyi (/pə.tit/).",
        "speakText": "petit",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nouvelle",
        "reading": "/nu.vɛl/",
        "meaning": "baru (feminin)",
        "mnemonic": "Maskulinnya 'nouveau' (/nu.vo/), namun di depan vokal maskulin menjadi 'nouvel', feminin menjadi 'nouvelle'.",
        "speakText": "nouvelle",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Claire porte une jolie robe bleue ce soir.",
        "reading": "/klɛʁ pɔʁt yn ʒɔ.li ʁɔb blø/",
        "meaning": "Claire mengenakan gaun biru yang cantik malam ini.",
        "mnemonic": "'jolie' di depan (sifat BAGS), 'bleue' di belakang (warna).",
        "speakText": "Claire porte une jolie robe bleue ce soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bonne",
        "reading": "/bɔn/",
        "meaning": "bagus / baik / enak (feminin)",
        "mnemonic": "Bunyi nasal pada 'bon' (/bɔ̃/) berubah hilang di bentuk feminin 'bonne' (/bɔn/).",
        "speakText": "bonne",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-014",
      "title": "Posisi & Perubahan Gender Kata Sifat (grand / grande)",
      "formula": "[Artikel + Kata Benda + Kata Sifat]  •  Pengecualian BAGS di depan benda",
      "formulaReading": "/œ̃ ɡʁɑ̃ paʁk/ • /yn vil mo.dɛʁn/",
      "explanation": "Kata sifat dalam bahasa Prancis umumnya diletakkan SESUDAH kata benda dan menyesuaikan gender (+e untuk feminin) serta jumlah (+s untuk jamak) benda yang dijelaskan.",
      "examples": [
        {
          "jp": "Nous visitons une ville moderne et très animée.",
          "reading": "/yn vil mɔ.dɛʁn/",
          "id": "Kami mengunjungi kota yang modern dan sangat ramai."
        },
        {
          "jp": "J’habite dans un petit appartement avec un grand balcon.",
          "reading": "/pə.ti.ta.paʁ.tə.mɑ̃/",
          "id": "Saya tinggal di apartemen kecil dengan balkon besar."
        }
      ]
    }
  },
  "fr-a1-u14-kosakata-konteks": {
    "headline": "Memahami Warna & Kesan Tempat",
    "subtitle": "Perluas kosakata 'Mendeskripsikan Orang, Benda & Warna' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "françaises",
        "reading": "/fʁɑ̃.sɛz/",
        "meaning": "berasal dari Prancis (feminin jamak)",
        "mnemonic": "Kata sifat kebangsaan selalu ditulis dengan huruf kecil dan berada di BELAKANG benda jamak.",
        "speakText": "françaises",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "chers",
        "reading": "/ʃɛʁ/",
        "meaning": "mahal (maskulin jamak)",
        "mnemonic": "Bermakna ganda! Di belakang benda berarti mahal ('trop chers'); sebelum nama di surat berarti 'yang terhormat'.",
        "speakText": "chers",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "verte",
        "reading": "/vɛʁt/",
        "meaning": "berwarna hijau (feminin)",
        "mnemonic": "Maskulinnya 'vert' (/vɛʁ/); semua kata warna selalu ditempatkan di BELAKANG kata benda.",
        "speakText": "verte",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nous avons visité un beau village historique.",
        "reading": "/nu.za.vɔ̃ vi.zi.te œ̃ bo vi.laʒ/",
        "meaning": "Kami mengunjungi sebuah desa bersejarah yang indah.",
        "mnemonic": "Pasangan indah: beau (M) / bel (M vokal) / belle (F).",
        "speakText": "Nous avons visité un beau village historique.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "sympathiques",
        "reading": "/sɛ̃.pa.tik/",
        "meaning": "ramah / menyenangkan (jamak)",
        "mnemonic": "Kata sifat berujung '-e' seperti sympathique tetap sama di maskulin dan feminin, cukup tambah -s jika jamak.",
        "speakText": "sympathiques",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-014",
      "title": "Posisi & Perubahan Gender Kata Sifat (grand / grande)",
      "formula": "[Artikel + Kata Benda + Kata Sifat]  •  Pengecualian BAGS di depan benda",
      "formulaReading": "/œ̃ ɡʁɑ̃ paʁk/ • /yn vil mo.dɛʁn/",
      "explanation": "Kata sifat dalam bahasa Prancis umumnya diletakkan SESUDAH kata benda dan menyesuaikan gender (+e untuk feminin) serta jumlah (+s untuk jamak) benda yang dijelaskan.",
      "examples": [
        {
          "jp": "Nous visitons une ville moderne et très animée.",
          "reading": "/yn vil mɔ.dɛʁn/",
          "id": "Kami mengunjungi kota yang modern dan sangat ramai."
        },
        {
          "jp": "J’habite dans un petit appartement avec un grand balcon.",
          "reading": "/pə.ti.ta.paʁ.tə.mɑ̃/",
          "id": "Saya tinggal di apartemen kecil dengan balkon besar."
        }
      ]
    }
  },
  "fr-a1-u14-pola-utama": {
    "headline": "Menyelaraskan Akhiran Feminin & Jamak",
    "subtitle": "Pahami rumus GP-FR-A1-014 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ce restaurant italien sert de bonnes pizzas.",
        "reading": "/sə ʁɛs.to.ʁɑ̃ i.ta.ljɛ̃/",
        "meaning": "Restoran Italia ini menyajikan piza-piza yang lezat.",
        "mnemonic": "Ingat! 'des' menyusut menjadi 'de' bila ada kata sifat jamak mendahului benda.",
        "speakText": "Ce restaurant italien sert de bonnes pizzas.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mon cousin achète un nouvel ordinateur portable.",
        "reading": "/œ̃ nu.vɛ.lɔʁ.di.na.tœʁ/",
        "meaning": "Sepupu saya membeli sebuah laptop baru.",
        "mnemonic": "Contoh lain: un bel appartement, un vieil hôtel.",
        "speakText": "Mon cousin achète un nouvel ordinateur portable.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "grand",
        "reading": "/ɡʁɑ̃/",
        "meaning": "besar / luas (maskulin)",
        "mnemonic": "Termasuk kelompok pendek BAGS di DEPAN kata benda; bentuk femininnya 'grande' (/ɡʁɑ̃d/).",
        "speakText": "grand",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "nouvelle",
        "reading": "/nu.vɛl/",
        "meaning": "baru (feminin)",
        "mnemonic": "Maskulinnya 'nouveau' (/nu.vo/), namun di depan vokal maskulin menjadi 'nouvel', feminin menjadi 'nouvelle'.",
        "speakText": "nouvelle",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-014",
      "title": "Posisi & Perubahan Gender Kata Sifat (grand / grande)",
      "formula": "[Artikel + Kata Benda + Kata Sifat]  •  Pengecualian BAGS di depan benda",
      "formulaReading": "/œ̃ ɡʁɑ̃ paʁk/ • /yn vil mo.dɛʁn/",
      "explanation": "Kata sifat dalam bahasa Prancis umumnya diletakkan SESUDAH kata benda dan menyesuaikan gender (+e untuk feminin) serta jumlah (+s untuk jamak) benda yang dijelaskan.",
      "examples": [
        {
          "jp": "Nous visitons une ville moderne et très animée.",
          "reading": "/yn vil mɔ.dɛʁn/",
          "id": "Kami mengunjungi kota yang modern dan sangat ramai."
        },
        {
          "jp": "J’habite dans un petit appartement avec un grand balcon.",
          "reading": "/pə.ti.ta.paʁ.tə.mɑ̃/",
          "id": "Saya tinggal di apartemen kecil dengan balkon besar."
        }
      ]
    }
  },
  "fr-a1-u14-pola-terapan": {
    "headline": "Menempatkan Kata Sifat di Posisi Tepat",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-014 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Les voitures blanches sont populaires en ville.",
        "reading": "/le vwa.tyʁ blɑ̃ʃ/",
        "meaning": "Mobil-mobil berwarna putih populer di kota.",
        "mnemonic": "Pola berulang: blanc -> blanche -> blanches.",
        "speakText": "Les voitures blanches sont populaires en ville.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Voici une grande table carrée pour six personnes.",
        "reading": "/yn ɡʁɑ̃d tabl ka.ʁe/",
        "meaning": "Ini meja persegi besar untuk enam orang.",
        "mnemonic": "Gabungan alami: sifat BAGS di depan, ukuran/bentuk khusus di belakang.",
        "speakText": "Voici une grande table carrée pour six personnes.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "petit",
        "reading": "/pə.ti/",
        "meaning": "kecil / mungil (maskulin)",
        "mnemonic": "Pada maskulin huruf 't' senyap (/pə.ti/); saat ditambah '-e' (petite) huruf 't' ikut berbunyi (/pə.tit/).",
        "speakText": "petit",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "chers",
        "reading": "/ʃɛʁ/",
        "meaning": "mahal (maskulin jamak)",
        "mnemonic": "Bermakna ganda! Di belakang benda berarti mahal ('trop chers'); sebelum nama di surat berarti 'yang terhormat'.",
        "speakText": "chers",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-014",
      "title": "Posisi & Perubahan Gender Kata Sifat (grand / grande)",
      "formula": "[Artikel + Kata Benda + Kata Sifat]  •  Pengecualian BAGS di depan benda",
      "formulaReading": "/œ̃ ɡʁɑ̃ paʁk/ • /yn vil mo.dɛʁn/",
      "explanation": "Kata sifat dalam bahasa Prancis umumnya diletakkan SESUDAH kata benda dan menyesuaikan gender (+e untuk feminin) serta jumlah (+s untuk jamak) benda yang dijelaskan.",
      "examples": [
        {
          "jp": "Nous visitons une ville moderne et très animée.",
          "reading": "/yn vil mɔ.dɛʁn/",
          "id": "Kami mengunjungi kota yang modern dan sangat ramai."
        },
        {
          "jp": "J’habite dans un petit appartement avec un grand balcon.",
          "reading": "/pə.ti.ta.paʁ.tə.mɑ̃/",
          "id": "Saya tinggal di apartemen kecil dengan balkon besar."
        }
      ]
    }
  },
  "fr-a1-u14-dengar-baca": {
    "headline": "Memahami Audio Ciri Teman & Apartemen Baru",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Claire porte une jolie robe bleue ce soir.",
        "reading": "/klɛʁ pɔʁt yn ʒɔ.li ʁɔb blø/",
        "meaning": "Claire mengenakan gaun biru yang cantik malam ini.",
        "mnemonic": "'jolie' di depan (sifat BAGS), 'bleue' di belakang (warna).",
        "speakText": "Claire porte une jolie robe bleue ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nouvelle",
        "reading": "/nu.vɛl/",
        "meaning": "baru (feminin)",
        "mnemonic": "Maskulinnya 'nouveau' (/nu.vo/), namun di depan vokal maskulin menjadi 'nouvel', feminin menjadi 'nouvelle'.",
        "speakText": "nouvelle",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "françaises",
        "reading": "/fʁɑ̃.sɛz/",
        "meaning": "berasal dari Prancis (feminin jamak)",
        "mnemonic": "Kata sifat kebangsaan selalu ditulis dengan huruf kecil dan berada di BELAKANG benda jamak.",
        "speakText": "françaises",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "petit",
        "reading": "/pə.ti/",
        "meaning": "kecil / mungil (maskulin)",
        "mnemonic": "Pada maskulin huruf 't' senyap (/pə.ti/); saat ditambah '-e' (petite) huruf 't' ikut berbunyi (/pə.tit/).",
        "speakText": "petit",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "sympathiques",
        "reading": "/sɛ̃.pa.tik/",
        "meaning": "ramah / menyenangkan (jamak)",
        "mnemonic": "Kata sifat berujung '-e' seperti sympathique tetap sama di maskulin dan feminin, cukup tambah -s jika jamak.",
        "speakText": "sympathiques",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-014",
      "title": "Posisi & Perubahan Gender Kata Sifat (grand / grande)",
      "formula": "[Artikel + Kata Benda + Kata Sifat]  •  Pengecualian BAGS di depan benda",
      "formulaReading": "/œ̃ ɡʁɑ̃ paʁk/ • /yn vil mo.dɛʁn/",
      "explanation": "Kata sifat dalam bahasa Prancis umumnya diletakkan SESUDAH kata benda dan menyesuaikan gender (+e untuk feminin) serta jumlah (+s untuk jamak) benda yang dijelaskan.",
      "examples": [
        {
          "jp": "Nous visitons une ville moderne et très animée.",
          "reading": "/yn vil mɔ.dɛʁn/",
          "id": "Kami mengunjungi kota yang modern dan sangat ramai."
        },
        {
          "jp": "J’habite dans un petit appartement avec un grand balcon.",
          "reading": "/pə.ti.ta.paʁ.tə.mɑ̃/",
          "id": "Saya tinggal di apartemen kecil dengan balkon besar."
        }
      ]
    }
  },
  "fr-a1-u14-bicara-rakit": {
    "headline": "Menggambarkan Barang & Pakaian Favorit",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Mendeskripsikan Orang, Benda & Warna'.",
    "items": [
      {
        "symbol": "Claire porte une jolie robe bleue ce soir.",
        "reading": "/klɛʁ pɔʁt yn ʒɔ.li ʁɔb blø/",
        "meaning": "Claire mengenakan gaun biru yang cantik malam ini.",
        "mnemonic": "'jolie' di depan (sifat BAGS), 'bleue' di belakang (warna).",
        "speakText": "Claire porte une jolie robe bleue ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "bonne",
        "reading": "/bɔn/",
        "meaning": "bagus / baik / enak (feminin)",
        "mnemonic": "Bunyi nasal pada 'bon' (/bɔ̃/) berubah hilang di bentuk feminin 'bonne' (/bɔn/).",
        "speakText": "bonne",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Voici une grande table carrée pour six personnes.",
        "reading": "/yn ɡʁɑ̃d tabl ka.ʁe/",
        "meaning": "Ini meja persegi besar untuk enam orang.",
        "mnemonic": "Gabungan alami: sifat BAGS di depan, ukuran/bentuk khusus di belakang.",
        "speakText": "Voici une grande table carrée pour six personnes.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "grand",
        "reading": "/ɡʁɑ̃/",
        "meaning": "besar / luas (maskulin)",
        "mnemonic": "Termasuk kelompok pendek BAGS di DEPAN kata benda; bentuk femininnya 'grande' (/ɡʁɑ̃d/).",
        "speakText": "grand",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "verte",
        "reading": "/vɛʁt/",
        "meaning": "berwarna hijau (feminin)",
        "mnemonic": "Maskulinnya 'vert' (/vɛʁ/); semua kata warna selalu ditempatkan di BELAKANG kata benda.",
        "speakText": "verte",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-014",
      "title": "Posisi & Perubahan Gender Kata Sifat (grand / grande)",
      "formula": "[Artikel + Kata Benda + Kata Sifat]  •  Pengecualian BAGS di depan benda",
      "formulaReading": "/œ̃ ɡʁɑ̃ paʁk/ • /yn vil mo.dɛʁn/",
      "explanation": "Kata sifat dalam bahasa Prancis umumnya diletakkan SESUDAH kata benda dan menyesuaikan gender (+e untuk feminin) serta jumlah (+s untuk jamak) benda yang dijelaskan.",
      "examples": [
        {
          "jp": "Nous visitons une ville moderne et très animée.",
          "reading": "/yn vil mɔ.dɛʁn/",
          "id": "Kami mengunjungi kota yang modern dan sangat ramai."
        },
        {
          "jp": "J’habite dans un petit appartement avec un grand balcon.",
          "reading": "/pə.ti.ta.paʁ.tə.mɑ̃/",
          "id": "Saya tinggal di apartemen kecil dengan balkon besar."
        }
      ]
    }
  },
  "fr-a1-u15-kosakata-dasar": {
    "headline": "Menyebut Angka & Mata Uang Euro",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Angka, Harga Belanja & Takaran Porsi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "soixante-dix",
        "reading": "/swa.sɑ̃t dis/",
        "meaning": "tujuh puluh (60+10)",
        "mnemonic": "Sistem hitung unik Prancis! 70 disebut 'enam puluh sepuluh' (60 + 10).",
        "speakText": "soixante-dix",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "quatre-vingts",
        "reading": "/ka.tʁə.vɛ̃/",
        "meaning": "delapan puluh (4×20)",
        "mnemonic": "Delapan puluh dibentuk sebagai 'empat kali dua puluh'! Huruf -s muncul bila berdiri sendiri.",
        "speakText": "quatre-vingts",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "cent",
        "reading": "/sɑ̃/",
        "meaning": "seratus (100)",
        "mnemonic": "Huruf -t di akhir tidak dibunyikan (/sɑ̃/); seribu disebut 'mille' (/mil/).",
        "speakText": "cent",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Deux croissants et une baguette, ça fait trois euros quarante.",
        "reading": "/sa fɛ tʁwa.zø.ʁo ka.ʁɑ̃t/",
        "meaning": "Dua croissant dan satu roti baguette, totalnya tiga Euro empat puluh sen.",
        "mnemonic": "Sen (€0,40) cukup disebut angkanya di akhir sesudah kata 'euros'.",
        "speakText": "Deux croissants et une baguette, ça fait trois euros quarante.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "beaucoup de",
        "reading": "/bo.ku də/",
        "meaning": "banyak sekali (+ benda)",
        "mnemonic": "Hukum ketat! Setelah kata takaran seperti 'beaucoup', selalu pakai 'de' polos (jangan 'des')!",
        "speakText": "beaucoup de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-015",
      "title": "Angka 0–1000, Harga Euro & Kuantitas (beaucoup de)",
      "formula": "C’est / Ça coûte [Angka] euros  •  beaucoup de / un peu de / trop de + Kata Benda",
      "formulaReading": "/kɔ̃.bjɛ̃ sɑ ka.tʁə.vɛ̃/ • /bo.ku də/",
      "explanation": "Kuasai logika penyebutan angka Prancis dari nol hingga seribu (termasuk pola 70 = 60+10 dan 80 = 4×20), cara bertanya harga, serta aturan memakai 'de' tanpa artikel setelah kata jumlah.",
      "examples": [
        {
          "jp": "Ces deux kilos de pommes coûtent six euros quatre-vingts.",
          "reading": "/si.zø.ʁo ka.tʁə.vɛ̃/",
          "id": "Dua kilo apel ini harganya 6 Euro 80 sen."
        },
        {
          "jp": "Il y a beaucoup de clients aujourd’hui au marché.",
          "reading": "/bo.ku də kli.jɑ̃/",
          "id": "Ada banyak pelanggan hari ini di pasar."
        }
      ]
    }
  },
  "fr-a1-u15-kosakata-konteks": {
    "headline": "Mengenal Ungkapan Banyak & Sedikit",
    "subtitle": "Perluas kosakata 'Angka, Harga Belanja & Takaran Porsi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "un peu de",
        "reading": "/œ̃ pø də/",
        "meaning": "sedikit (+ benda)",
        "mnemonic": "Jangan keliru dengan 'petit' (ukuran); untuk porsi/jumlah gunakan 'un peu de'.",
        "speakText": "un peu de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "trop de",
        "reading": "/tʁo də/",
        "meaning": "terlalu banyak (+ benda)",
        "mnemonic": "Huruf 'p' di akhir 'trop' bisu; bernada keluhan ('kebanyakan ...').",
        "speakText": "trop de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "assez de",
        "reading": "/a.se də/",
        "meaning": "cukup (+ benda)",
        "mnemonic": "Dapat menyatakan jumlah sudah memadai ('cukup banyak'), tetap wajib pakai 'de' polos.",
        "speakText": "assez de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce manteau d’hiver coûte quatre-vingt-quinze euros.",
        "reading": "/kut ka.tʁə.vɛ̃.kɛ̃.zø.ʁo/",
        "meaning": "Mantel musim dingin ini seharga sembilan puluh lima Euro.",
        "mnemonic": "70=60+10, 80=4×20, 90=4×20+10.",
        "speakText": "Ce manteau d’hiver coûte quatre-vingt-quinze euros.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un kilo de",
        "reading": "/œ̃ ki.lo də/",
        "meaning": "satu kilogram (+ benda)",
        "mnemonic": "Satuan berat atau kemasan (un litre de, une boîte de, un kilo de) juga memakai 'de' tanpa artikel.",
        "speakText": "un kilo de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-015",
      "title": "Angka 0–1000, Harga Euro & Kuantitas (beaucoup de)",
      "formula": "C’est / Ça coûte [Angka] euros  •  beaucoup de / un peu de / trop de + Kata Benda",
      "formulaReading": "/kɔ̃.bjɛ̃ sɑ ka.tʁə.vɛ̃/ • /bo.ku də/",
      "explanation": "Kuasai logika penyebutan angka Prancis dari nol hingga seribu (termasuk pola 70 = 60+10 dan 80 = 4×20), cara bertanya harga, serta aturan memakai 'de' tanpa artikel setelah kata jumlah.",
      "examples": [
        {
          "jp": "Ces deux kilos de pommes coûtent six euros quatre-vingts.",
          "reading": "/si.zø.ʁo ka.tʁə.vɛ̃/",
          "id": "Dua kilo apel ini harganya 6 Euro 80 sen."
        },
        {
          "jp": "Il y a beaucoup de clients aujourd’hui au marché.",
          "reading": "/bo.ku də kli.jɑ̃/",
          "id": "Ada banyak pelanggan hari ini di pasar."
        }
      ]
    }
  },
  "fr-a1-u15-pola-utama": {
    "headline": "Menanyakan dan Menyebutkan Harga",
    "subtitle": "Pahami rumus GP-FR-A1-015 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Il y a beaucoup de monde dans le métro à huit heures.",
        "reading": "/bo.ku də mɔ̃d/",
        "meaning": "Ada banyak sekali orang di dalam metro pada jam delapan.",
        "mnemonic": "'monde' berarti keramaian orang banyak di satu tempat.",
        "speakText": "Il y a beaucoup de monde dans le métro à huit heures.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Je voudrais cinq cents grammes de tomates mûres.",
        "reading": "/sɛ̃k sɑ̃ ɡʁam də tɔ.mat/",
        "meaning": "Saya ingin lima ratus gram tomat yang matang.",
        "mnemonic": "Perhatikan 'cents' diberi -s saat menutup jumlah ratusan penuh.",
        "speakText": "Je voudrais cinq cents grammes de tomates mûres.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "soixante-dix",
        "reading": "/swa.sɑ̃t dis/",
        "meaning": "tujuh puluh (60+10)",
        "mnemonic": "Sistem hitung unik Prancis! 70 disebut 'enam puluh sepuluh' (60 + 10).",
        "speakText": "soixante-dix",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "cent",
        "reading": "/sɑ̃/",
        "meaning": "seratus (100)",
        "mnemonic": "Huruf -t di akhir tidak dibunyikan (/sɑ̃/); seribu disebut 'mille' (/mil/).",
        "speakText": "cent",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-015",
      "title": "Angka 0–1000, Harga Euro & Kuantitas (beaucoup de)",
      "formula": "C’est / Ça coûte [Angka] euros  •  beaucoup de / un peu de / trop de + Kata Benda",
      "formulaReading": "/kɔ̃.bjɛ̃ sɑ ka.tʁə.vɛ̃/ • /bo.ku də/",
      "explanation": "Kuasai logika penyebutan angka Prancis dari nol hingga seribu (termasuk pola 70 = 60+10 dan 80 = 4×20), cara bertanya harga, serta aturan memakai 'de' tanpa artikel setelah kata jumlah.",
      "examples": [
        {
          "jp": "Ces deux kilos de pommes coûtent six euros quatre-vingts.",
          "reading": "/si.zø.ʁo ka.tʁə.vɛ̃/",
          "id": "Dua kilo apel ini harganya 6 Euro 80 sen."
        },
        {
          "jp": "Il y a beaucoup de clients aujourd’hui au marché.",
          "reading": "/bo.ku də kli.jɑ̃/",
          "id": "Ada banyak pelanggan hari ini di pasar."
        }
      ]
    }
  },
  "fr-a1-u15-pola-terapan": {
    "headline": "Memasang Kata Kuantitas + de Polos",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-015 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Nous n’avons pas assez d’eau pour toute la journée.",
        "reading": "/nu na.vɔ̃ pɑ.za.se do/",
        "meaning": "Kita tidak punya cukup air untuk sepanjang hari ini.",
        "mnemonic": "Elision wajib berlaku di setiap ungkapan takaran + vokal.",
        "speakText": "Nous n’avons pas assez d’eau pour toute la journée.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ces chaussures en cuir coûtent deux mille cent euros ?",
        "reading": "/kut dø mil sɑ̃.tø.ʁo/",
        "meaning": "Apakah sepatu kulit ini berharga dua ribu seratus Euro?",
        "mnemonic": "Catatan: kata 'mille' (ribu) tidak pernah ditambah huruf -s!",
        "speakText": "Ces chaussures en cuir coûtent deux mille cent euros ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "quatre-vingts",
        "reading": "/ka.tʁə.vɛ̃/",
        "meaning": "delapan puluh (4×20)",
        "mnemonic": "Delapan puluh dibentuk sebagai 'empat kali dua puluh'! Huruf -s muncul bila berdiri sendiri.",
        "speakText": "quatre-vingts",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "trop de",
        "reading": "/tʁo də/",
        "meaning": "terlalu banyak (+ benda)",
        "mnemonic": "Huruf 'p' di akhir 'trop' bisu; bernada keluhan ('kebanyakan ...').",
        "speakText": "trop de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-015",
      "title": "Angka 0–1000, Harga Euro & Kuantitas (beaucoup de)",
      "formula": "C’est / Ça coûte [Angka] euros  •  beaucoup de / un peu de / trop de + Kata Benda",
      "formulaReading": "/kɔ̃.bjɛ̃ sɑ ka.tʁə.vɛ̃/ • /bo.ku də/",
      "explanation": "Kuasai logika penyebutan angka Prancis dari nol hingga seribu (termasuk pola 70 = 60+10 dan 80 = 4×20), cara bertanya harga, serta aturan memakai 'de' tanpa artikel setelah kata jumlah.",
      "examples": [
        {
          "jp": "Ces deux kilos de pommes coûtent six euros quatre-vingts.",
          "reading": "/si.zø.ʁo ka.tʁə.vɛ̃/",
          "id": "Dua kilo apel ini harganya 6 Euro 80 sen."
        },
        {
          "jp": "Il y a beaucoup de clients aujourd’hui au marché.",
          "reading": "/bo.ku də kli.jɑ̃/",
          "id": "Ada banyak pelanggan hari ini di pasar."
        }
      ]
    }
  },
  "fr-a1-u15-dengar-baca": {
    "headline": "Memahami Audio Transaksi Kasir Toko Roti",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Deux croissants et une baguette, ça fait trois euros quarante.",
        "reading": "/sa fɛ tʁwa.zø.ʁo ka.ʁɑ̃t/",
        "meaning": "Dua croissant dan satu roti baguette, totalnya tiga Euro empat puluh sen.",
        "mnemonic": "Sen (€0,40) cukup disebut angkanya di akhir sesudah kata 'euros'.",
        "speakText": "Deux croissants et une baguette, ça fait trois euros quarante.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "cent",
        "reading": "/sɑ̃/",
        "meaning": "seratus (100)",
        "mnemonic": "Huruf -t di akhir tidak dibunyikan (/sɑ̃/); seribu disebut 'mille' (/mil/).",
        "speakText": "cent",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un peu de",
        "reading": "/œ̃ pø də/",
        "meaning": "sedikit (+ benda)",
        "mnemonic": "Jangan keliru dengan 'petit' (ukuran); untuk porsi/jumlah gunakan 'un peu de'.",
        "speakText": "un peu de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "quatre-vingts",
        "reading": "/ka.tʁə.vɛ̃/",
        "meaning": "delapan puluh (4×20)",
        "mnemonic": "Delapan puluh dibentuk sebagai 'empat kali dua puluh'! Huruf -s muncul bila berdiri sendiri.",
        "speakText": "quatre-vingts",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un kilo de",
        "reading": "/œ̃ ki.lo də/",
        "meaning": "satu kilogram (+ benda)",
        "mnemonic": "Satuan berat atau kemasan (un litre de, une boîte de, un kilo de) juga memakai 'de' tanpa artikel.",
        "speakText": "un kilo de",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-015",
      "title": "Angka 0–1000, Harga Euro & Kuantitas (beaucoup de)",
      "formula": "C’est / Ça coûte [Angka] euros  •  beaucoup de / un peu de / trop de + Kata Benda",
      "formulaReading": "/kɔ̃.bjɛ̃ sɑ ka.tʁə.vɛ̃/ • /bo.ku də/",
      "explanation": "Kuasai logika penyebutan angka Prancis dari nol hingga seribu (termasuk pola 70 = 60+10 dan 80 = 4×20), cara bertanya harga, serta aturan memakai 'de' tanpa artikel setelah kata jumlah.",
      "examples": [
        {
          "jp": "Ces deux kilos de pommes coûtent six euros quatre-vingts.",
          "reading": "/si.zø.ʁo ka.tʁə.vɛ̃/",
          "id": "Dua kilo apel ini harganya 6 Euro 80 sen."
        },
        {
          "jp": "Il y a beaucoup de clients aujourd’hui au marché.",
          "reading": "/bo.ku də kli.jɑ̃/",
          "id": "Ada banyak pelanggan hari ini di pasar."
        }
      ]
    }
  },
  "fr-a1-u15-bicara-rakit": {
    "headline": "Tawar-Menawar & Menyebut Jumlah Belanja",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Angka, Harga Belanja & Takaran Porsi'.",
    "items": [
      {
        "symbol": "Deux croissants et une baguette, ça fait trois euros quarante.",
        "reading": "/sa fɛ tʁwa.zø.ʁo ka.ʁɑ̃t/",
        "meaning": "Dua croissant dan satu roti baguette, totalnya tiga Euro empat puluh sen.",
        "mnemonic": "Sen (€0,40) cukup disebut angkanya di akhir sesudah kata 'euros'.",
        "speakText": "Deux croissants et une baguette, ça fait trois euros quarante.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "beaucoup de",
        "reading": "/bo.ku də/",
        "meaning": "banyak sekali (+ benda)",
        "mnemonic": "Hukum ketat! Setelah kata takaran seperti 'beaucoup', selalu pakai 'de' polos (jangan 'des')!",
        "speakText": "beaucoup de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ces chaussures en cuir coûtent deux mille cent euros ?",
        "reading": "/kut dø mil sɑ̃.tø.ʁo/",
        "meaning": "Apakah sepatu kulit ini berharga dua ribu seratus Euro?",
        "mnemonic": "Catatan: kata 'mille' (ribu) tidak pernah ditambah huruf -s!",
        "speakText": "Ces chaussures en cuir coûtent deux mille cent euros ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "soixante-dix",
        "reading": "/swa.sɑ̃t dis/",
        "meaning": "tujuh puluh (60+10)",
        "mnemonic": "Sistem hitung unik Prancis! 70 disebut 'enam puluh sepuluh' (60 + 10).",
        "speakText": "soixante-dix",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "assez de",
        "reading": "/a.se də/",
        "meaning": "cukup (+ benda)",
        "mnemonic": "Dapat menyatakan jumlah sudah memadai ('cukup banyak'), tetap wajib pakai 'de' polos.",
        "speakText": "assez de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-015",
      "title": "Angka 0–1000, Harga Euro & Kuantitas (beaucoup de)",
      "formula": "C’est / Ça coûte [Angka] euros  •  beaucoup de / un peu de / trop de + Kata Benda",
      "formulaReading": "/kɔ̃.bjɛ̃ sɑ ka.tʁə.vɛ̃/ • /bo.ku də/",
      "explanation": "Kuasai logika penyebutan angka Prancis dari nol hingga seribu (termasuk pola 70 = 60+10 dan 80 = 4×20), cara bertanya harga, serta aturan memakai 'de' tanpa artikel setelah kata jumlah.",
      "examples": [
        {
          "jp": "Ces deux kilos de pommes coûtent six euros quatre-vingts.",
          "reading": "/si.zø.ʁo ka.tʁə.vɛ̃/",
          "id": "Dua kilo apel ini harganya 6 Euro 80 sen."
        },
        {
          "jp": "Il y a beaucoup de clients aujourd’hui au marché.",
          "reading": "/bo.ku də kli.jɑ̃/",
          "id": "Ada banyak pelanggan hari ini di pasar."
        }
      ]
    }
  },
  "fr-a1-u16-kosakata-dasar": {
    "headline": "Mengenal Nama Hari & Bulan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menyebut Jam, Jadwal & Kalender' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "lundi",
        "reading": "/lœ̃.di/",
        "meaning": "hari Senin",
        "mnemonic": "Semua nama hari dan bulan dalam bahasa Prancis ditulis dengan huruf kecil, tanpa kapital!",
        "speakText": "lundi",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "aujourd’hui",
        "reading": "/o.ʒuʁ.dɥi/",
        "meaning": "hari ini",
        "mnemonic": "Gabungan klasik bahasa Prancis yang berarti 'pada hari ini'; selalu pakai tanda apostrof.",
        "speakText": "aujourd’hui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "et quart",
        "reading": "/e kaʁ/",
        "meaning": "lewat lima belas menit (seperempat)",
        "mnemonic": "Dipakai langsung setelah jam bulat: il est huit heures et quart.",
        "speakText": "et quart",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Excusez-moi, il est huit heures et demie ?",
        "reading": "/i.lɛ ɥi.tœʁ e də.mi/",
        "meaning": "Permisi, apakah sekarang pukul setengah sembilan?",
        "mnemonic": "'il est' khusus untuk jam; 'nous sommes le...' untuk tanggal.",
        "speakText": "Excusez-moi, il est huit heures et demie ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "et demie",
        "reading": "/e də.mi/",
        "meaning": "lewat tiga puluh menit (setengah)",
        "mnemonic": "Sesudah 'heure' (feminin), 'demie' mendapat tambahan '-e'; sesudah 'midi/minuit' cukup 'et demi'.",
        "speakText": "et demie",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-016",
      "title": "Menyebut Jam, Hari, Bulan & Tanggal (il est ... heures)",
      "formula": "Il est [Angka] heure(s) (+ et quart / et demie / moins le quart)  •  le + [Tanggal] + [Bulan]",
      "formulaReading": "/i.lɛ ɥi.tœʁ e də.mi/ • /lə ka.tɔʁz ʒɥi.jɛ/",
      "explanation": "Untuk menyebutkan jam dalam bahasa Prancis selalu pakai kata bantu tetap 'Il est ... heure(s)'. Hari dan bulan selalu ditulis dengan huruf kecil dan tidak memakai preposisi 'di/pada' sebelum nama hari!",
      "examples": [
        {
          "jp": "Il est neuf heures et demie, la réunion commence bientôt.",
          "reading": "/i.lɛ nœ.vœʁ e də.mi/",
          "id": "Sekarang pukul setengah sepuluh (09.30), rapat segera mulai."
        },
        {
          "jp": "Le rendez-vous est mardi 14 mai à quatorze heures.",
          "reading": "/maʁ.di ka.tɔʁz mɛ/",
          "id": "Janji temu kita hari Selasa tanggal 14 Mei pukul 14.00."
        }
      ]
    }
  },
  "fr-a1-u16-kosakata-konteks": {
    "headline": "Membaca Jam dan Bagian Seperempat",
    "subtitle": "Perluas kosakata 'Menyebut Jam, Jadwal & Kalender' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "moins le quart",
        "reading": "/mwɛ̃ lə kaʁ/",
        "meaning": "kurang lima belas menit",
        "mnemonic": "Untuk menit 45, kurangkan seperempat dari jam berikutnya: 08.45 = neuf heures moins le quart.",
        "speakText": "moins le quart",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "midi",
        "reading": "/mi.di/",
        "meaning": "pukul 12 siang tepat",
        "mnemonic": "Orang Prancis tidak berkata 'douze heures' dalam obrolan biasa; siang memakai 'midi', malam 'minuit'.",
        "speakText": "midi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "le matin",
        "reading": "/lə ma.tɛ̃/",
        "meaning": "di pagi hari",
        "mnemonic": "Di Prancis jadwal resmi memakai sistem 24 jam, namun percakapan biasa menambah 'du matin / de l’après-midi / du soir'.",
        "speakText": "le matin",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Notre vol part à minuit vingt de l’aéroport.",
        "reading": "/a mi.nɥi vɛ̃/",
        "meaning": "Penerbangan kita berangkat pukul dua belas lewat dua puluh malam dari bandara.",
        "mnemonic": "'minuit' = 00.00 tengah malam tanpa menambah kata 'heure'.",
        "speakText": "Notre vol part à minuit vingt de l’aéroport.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "juillet",
        "reading": "/ʒɥi.jɛ/",
        "meaning": "bulan Juli",
        "mnemonic": "Gugus 'll' setelah huruf 'i' menjadi lembut /ʒɥi.jɛ/, sedangkan huruf 't' akhir tidak dibunyikan.",
        "speakText": "juillet",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-016",
      "title": "Menyebut Jam, Hari, Bulan & Tanggal (il est ... heures)",
      "formula": "Il est [Angka] heure(s) (+ et quart / et demie / moins le quart)  •  le + [Tanggal] + [Bulan]",
      "formulaReading": "/i.lɛ ɥi.tœʁ e də.mi/ • /lə ka.tɔʁz ʒɥi.jɛ/",
      "explanation": "Untuk menyebutkan jam dalam bahasa Prancis selalu pakai kata bantu tetap 'Il est ... heure(s)'. Hari dan bulan selalu ditulis dengan huruf kecil dan tidak memakai preposisi 'di/pada' sebelum nama hari!",
      "examples": [
        {
          "jp": "Il est neuf heures et demie, la réunion commence bientôt.",
          "reading": "/i.lɛ nœ.vœʁ e də.mi/",
          "id": "Sekarang pukul setengah sepuluh (09.30), rapat segera mulai."
        },
        {
          "jp": "Le rendez-vous est mardi 14 mai à quatorze heures.",
          "reading": "/maʁ.di ka.tɔʁz mɛ/",
          "id": "Janji temu kita hari Selasa tanggal 14 Mei pukul 14.00."
        }
      ]
    }
  },
  "fr-a1-u16-pola-utama": {
    "headline": "Menyebut Pukul Saat Ini dengan Tepat",
    "subtitle": "Pahami rumus GP-FR-A1-016 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le cours de français a lieu le mercredi soir.",
        "reading": "/lə mɛʁ.kʁə.di swaʁ/",
        "meaning": "Kelas bahasa Prancis berlangsung setiap Rabu malam.",
        "mnemonic": "'mercredi' = Rabu ini; 'le mercredi' = setiap hari Rabu.",
        "speakText": "Le cours de français a lieu le mercredi soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mon anniversaire est le premier mai.",
        "reading": "/lə pʁə.mje mɛ/",
        "meaning": "Ulang tahun saya adalah tanggal satu Mei.",
        "mnemonic": "Hanya tanggal 1 yang memakai 'premier'; tanggal 2–31 memakai angka biasa (le deux, le quatorze).",
        "speakText": "Mon anniversaire est le premier mai.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "lundi",
        "reading": "/lœ̃.di/",
        "meaning": "hari Senin",
        "mnemonic": "Semua nama hari dan bulan dalam bahasa Prancis ditulis dengan huruf kecil, tanpa kapital!",
        "speakText": "lundi",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "et quart",
        "reading": "/e kaʁ/",
        "meaning": "lewat lima belas menit (seperempat)",
        "mnemonic": "Dipakai langsung setelah jam bulat: il est huit heures et quart.",
        "speakText": "et quart",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-016",
      "title": "Menyebut Jam, Hari, Bulan & Tanggal (il est ... heures)",
      "formula": "Il est [Angka] heure(s) (+ et quart / et demie / moins le quart)  •  le + [Tanggal] + [Bulan]",
      "formulaReading": "/i.lɛ ɥi.tœʁ e də.mi/ • /lə ka.tɔʁz ʒɥi.jɛ/",
      "explanation": "Untuk menyebutkan jam dalam bahasa Prancis selalu pakai kata bantu tetap 'Il est ... heure(s)'. Hari dan bulan selalu ditulis dengan huruf kecil dan tidak memakai preposisi 'di/pada' sebelum nama hari!",
      "examples": [
        {
          "jp": "Il est neuf heures et demie, la réunion commence bientôt.",
          "reading": "/i.lɛ nœ.vœʁ e də.mi/",
          "id": "Sekarang pukul setengah sepuluh (09.30), rapat segera mulai."
        },
        {
          "jp": "Le rendez-vous est mardi 14 mai à quatorze heures.",
          "reading": "/maʁ.di ka.tɔʁz mɛ/",
          "id": "Janji temu kita hari Selasa tanggal 14 Mei pukul 14.00."
        }
      ]
    }
  },
  "fr-a1-u16-pola-terapan": {
    "headline": "Menulis Tanggal Janji & Acara Resmi",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-016 dalam konteks nyata.",
    "items": [
      {
        "symbol": "La bibliothèque est ouverte du lundi au vendredi.",
        "reading": "/dy lœ̃.di o vɑ̃.dʁə.di/",
        "meaning": "Perpustakaan buka dari hari Senin sampai hari Jumat.",
        "mnemonic": "Pasangan rentang hari baku: du ... au ...!",
        "speakText": "La bibliothèque est ouverte du lundi au vendredi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "En août, beaucoup de boutiques ferment pour les vacances.",
        "reading": "/ɑ̃.nut/",
        "meaning": "Pada bulan Agustus, banyak toko tutup untuk liburan.",
        "mnemonic": "Bentuk lain yang setara: au mois d’août.",
        "speakText": "En août, beaucoup de boutiques ferment pour les vacances.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "aujourd’hui",
        "reading": "/o.ʒuʁ.dɥi/",
        "meaning": "hari ini",
        "mnemonic": "Gabungan klasik bahasa Prancis yang berarti 'pada hari ini'; selalu pakai tanda apostrof.",
        "speakText": "aujourd’hui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "midi",
        "reading": "/mi.di/",
        "meaning": "pukul 12 siang tepat",
        "mnemonic": "Orang Prancis tidak berkata 'douze heures' dalam obrolan biasa; siang memakai 'midi', malam 'minuit'.",
        "speakText": "midi",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-016",
      "title": "Menyebut Jam, Hari, Bulan & Tanggal (il est ... heures)",
      "formula": "Il est [Angka] heure(s) (+ et quart / et demie / moins le quart)  •  le + [Tanggal] + [Bulan]",
      "formulaReading": "/i.lɛ ɥi.tœʁ e də.mi/ • /lə ka.tɔʁz ʒɥi.jɛ/",
      "explanation": "Untuk menyebutkan jam dalam bahasa Prancis selalu pakai kata bantu tetap 'Il est ... heure(s)'. Hari dan bulan selalu ditulis dengan huruf kecil dan tidak memakai preposisi 'di/pada' sebelum nama hari!",
      "examples": [
        {
          "jp": "Il est neuf heures et demie, la réunion commence bientôt.",
          "reading": "/i.lɛ nœ.vœʁ e də.mi/",
          "id": "Sekarang pukul setengah sepuluh (09.30), rapat segera mulai."
        },
        {
          "jp": "Le rendez-vous est mardi 14 mai à quatorze heures.",
          "reading": "/maʁ.di ka.tɔʁz mɛ/",
          "id": "Janji temu kita hari Selasa tanggal 14 Mei pukul 14.00."
        }
      ]
    }
  },
  "fr-a1-u16-dengar-baca": {
    "headline": "Memahami Audio Pengumuman Jadwal Kereta",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Excusez-moi, il est huit heures et demie ?",
        "reading": "/i.lɛ ɥi.tœʁ e də.mi/",
        "meaning": "Permisi, apakah sekarang pukul setengah sembilan?",
        "mnemonic": "'il est' khusus untuk jam; 'nous sommes le...' untuk tanggal.",
        "speakText": "Excusez-moi, il est huit heures et demie ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "et quart",
        "reading": "/e kaʁ/",
        "meaning": "lewat lima belas menit (seperempat)",
        "mnemonic": "Dipakai langsung setelah jam bulat: il est huit heures et quart.",
        "speakText": "et quart",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "moins le quart",
        "reading": "/mwɛ̃ lə kaʁ/",
        "meaning": "kurang lima belas menit",
        "mnemonic": "Untuk menit 45, kurangkan seperempat dari jam berikutnya: 08.45 = neuf heures moins le quart.",
        "speakText": "moins le quart",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "aujourd’hui",
        "reading": "/o.ʒuʁ.dɥi/",
        "meaning": "hari ini",
        "mnemonic": "Gabungan klasik bahasa Prancis yang berarti 'pada hari ini'; selalu pakai tanda apostrof.",
        "speakText": "aujourd’hui",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "juillet",
        "reading": "/ʒɥi.jɛ/",
        "meaning": "bulan Juli",
        "mnemonic": "Gugus 'll' setelah huruf 'i' menjadi lembut /ʒɥi.jɛ/, sedangkan huruf 't' akhir tidak dibunyikan.",
        "speakText": "juillet",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-016",
      "title": "Menyebut Jam, Hari, Bulan & Tanggal (il est ... heures)",
      "formula": "Il est [Angka] heure(s) (+ et quart / et demie / moins le quart)  •  le + [Tanggal] + [Bulan]",
      "formulaReading": "/i.lɛ ɥi.tœʁ e də.mi/ • /lə ka.tɔʁz ʒɥi.jɛ/",
      "explanation": "Untuk menyebutkan jam dalam bahasa Prancis selalu pakai kata bantu tetap 'Il est ... heure(s)'. Hari dan bulan selalu ditulis dengan huruf kecil dan tidak memakai preposisi 'di/pada' sebelum nama hari!",
      "examples": [
        {
          "jp": "Il est neuf heures et demie, la réunion commence bientôt.",
          "reading": "/i.lɛ nœ.vœʁ e də.mi/",
          "id": "Sekarang pukul setengah sepuluh (09.30), rapat segera mulai."
        },
        {
          "jp": "Le rendez-vous est mardi 14 mai à quatorze heures.",
          "reading": "/maʁ.di ka.tɔʁz mɛ/",
          "id": "Janji temu kita hari Selasa tanggal 14 Mei pukul 14.00."
        }
      ]
    }
  },
  "fr-a1-u16-bicara-rakit": {
    "headline": "Menanyakan dan Mengatur Jadwal Temu",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menyebut Jam, Jadwal & Kalender'.",
    "items": [
      {
        "symbol": "Excusez-moi, il est huit heures et demie ?",
        "reading": "/i.lɛ ɥi.tœʁ e də.mi/",
        "meaning": "Permisi, apakah sekarang pukul setengah sembilan?",
        "mnemonic": "'il est' khusus untuk jam; 'nous sommes le...' untuk tanggal.",
        "speakText": "Excusez-moi, il est huit heures et demie ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "et demie",
        "reading": "/e də.mi/",
        "meaning": "lewat tiga puluh menit (setengah)",
        "mnemonic": "Sesudah 'heure' (feminin), 'demie' mendapat tambahan '-e'; sesudah 'midi/minuit' cukup 'et demi'.",
        "speakText": "et demie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "En août, beaucoup de boutiques ferment pour les vacances.",
        "reading": "/ɑ̃.nut/",
        "meaning": "Pada bulan Agustus, banyak toko tutup untuk liburan.",
        "mnemonic": "Bentuk lain yang setara: au mois d’août.",
        "speakText": "En août, beaucoup de boutiques ferment pour les vacances.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "lundi",
        "reading": "/lœ̃.di/",
        "meaning": "hari Senin",
        "mnemonic": "Semua nama hari dan bulan dalam bahasa Prancis ditulis dengan huruf kecil, tanpa kapital!",
        "speakText": "lundi",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "le matin",
        "reading": "/lə ma.tɛ̃/",
        "meaning": "di pagi hari",
        "mnemonic": "Di Prancis jadwal resmi memakai sistem 24 jam, namun percakapan biasa menambah 'du matin / de l’après-midi / du soir'.",
        "speakText": "le matin",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-016",
      "title": "Menyebut Jam, Hari, Bulan & Tanggal (il est ... heures)",
      "formula": "Il est [Angka] heure(s) (+ et quart / et demie / moins le quart)  •  le + [Tanggal] + [Bulan]",
      "formulaReading": "/i.lɛ ɥi.tœʁ e də.mi/ • /lə ka.tɔʁz ʒɥi.jɛ/",
      "explanation": "Untuk menyebutkan jam dalam bahasa Prancis selalu pakai kata bantu tetap 'Il est ... heure(s)'. Hari dan bulan selalu ditulis dengan huruf kecil dan tidak memakai preposisi 'di/pada' sebelum nama hari!",
      "examples": [
        {
          "jp": "Il est neuf heures et demie, la réunion commence bientôt.",
          "reading": "/i.lɛ nœ.vœʁ e də.mi/",
          "id": "Sekarang pukul setengah sepuluh (09.30), rapat segera mulai."
        },
        {
          "jp": "Le rendez-vous est mardi 14 mai à quatorze heures.",
          "reading": "/maʁ.di ka.tɔʁz mɛ/",
          "id": "Janji temu kita hari Selasa tanggal 14 Mei pukul 14.00."
        }
      ]
    }
  },
  "fr-a1-u17-kosakata-dasar": {
    "headline": "Mengenal Barang di Toko Pakaian",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Memilih Barang di Toko & Butik' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "ce pull",
        "reading": "/sə pyl/",
        "meaning": "sweter ini (maskulin konsonan)",
        "mnemonic": "Kata benda maskulin tunggal berawalan konsonan memakai 'ce' -> ce pull, ce sac.",
        "speakText": "ce pull",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "cet anorak",
        "reading": "/sɛ.ta.nɔ.ʁak/",
        "meaning": "jaket parka ini (maskulin vokal)",
        "mnemonic": "Khusus kata maskulin tunggal berawalan vokal atau h muet, 'ce' berubah menjadi 'cet' agar mudah disambung!",
        "speakText": "cet anorak",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "cette chemise",
        "reading": "/sɛt ʃə.miz/",
        "meaning": "kemeja ini (feminin)",
        "mnemonic": "Semua kata benda feminin tunggal (vokal maupun konsonan) selalu memakai 'cette' (/sɛt/).",
        "speakText": "cette chemise",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Combien coûte ce manteau gris en vitrine ?",
        "reading": "/kut sə mɑ̃.to ɡʁi/",
        "meaning": "Berapa harga mantel abu-abu di etalase ini?",
        "mnemonic": "ce (+ M konsonan), cet (+ M vokal/h), cette (+ F).",
        "speakText": "Combien coûte ce manteau gris en vitrine ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ces baskets",
        "reading": "/se bas.kɛt/",
        "meaning": "sepatu kets ini (jamak)",
        "mnemonic": "Untuk benda jamak (baik maskulin maupun feminin), selalu cukup pakai 'ces' (/se/).",
        "speakText": "ces baskets",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-017",
      "title": "Kata Tunjuk Dekat/Jauh saat Belanja: ce, cet, cette, ces",
      "formula": "ce (+ M Konsonan)  •  cet (+ M Vokal/H)  •  cette (+ F Tunggal)  •  ces (+ Jamak)",
      "formulaReading": "/sə/ • /sɛt/ • /se/",
      "explanation": "Saat menunjuk barang yang ingin dibeli atau dilihat di toko, ganti artikel biasa dengan 'ini/itu': ce, cet, cette, atau ces. Untuk membedakan jarak lebih jauh, tambahkan akhiran '-ci' (ini) atau '-là' (itu).",
      "examples": [
        {
          "jp": "Combien coûte ce manteau bleu et cette écharpe ?",
          "reading": "/sə mɑ̃.to e sɛ.te.ʃaʁp/",
          "id": "Berapa harga mantel biru ini dan syal ini?"
        },
        {
          "jp": "J’aime beaucoup cet hôtel et ces chaussures noires.",
          "reading": "/sɛ.to.tɛl e se ʃo.syʁ/",
          "id": "Saya sangat suka hotel ini dan sepatu hitam ini."
        }
      ]
    }
  },
  "fr-a1-u17-kosakata-konteks": {
    "headline": "Membedakan Warna & Bahan Favorit",
    "subtitle": "Perluas kosakata 'Memilih Barang di Toko & Butik' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "la taille",
        "reading": "/la taj/",
        "meaning": "ukuran (pakaian)",
        "mnemonic": "Di Prancis ukuran baju disebut 'la taille', sedangkan ukuran sepatu disebut 'la pointure'!",
        "speakText": "la taille",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "essayer",
        "reading": "/e.sɛ.je/",
        "meaning": "mencoba (pakaian / makanan)",
        "mnemonic": "Berguna di kamar pas ('la cabine d’essayage'): Est-ce que je peux l’essayer ?",
        "speakText": "essayer",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un cadeau",
        "reading": "/œ̃ ka.do/",
        "meaning": "sebuah hadiah",
        "mnemonic": "Akhiran '-eau' dibaca satu vokal panjang /o/, dan jamaknya ditambah huruf -x (des cadeaux).",
        "speakText": "un cadeau",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cet hôtel moderne se trouve juste devant la gare.",
        "reading": "/sɛ.tɔ.tɛl mɔ.dɛʁn/",
        "meaning": "Hotel modern ini terletak tepat di depan stasiun.",
        "mnemonic": "'ce hôtel' mustahil diucap mulus -> wajib 'cet hôtel'.",
        "speakText": "Cet hôtel moderne se trouve juste devant la gare.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une écharpe",
        "reading": "/yn e.ʃaʁp/",
        "meaning": "sehelai syal leher",
        "mnemonic": "Meskipun feminin berawalan vokal, feminin tetap selalu memakai 'cette écharpe', bukan 'cet'!",
        "speakText": "une écharpe",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-017",
      "title": "Kata Tunjuk Dekat/Jauh saat Belanja: ce, cet, cette, ces",
      "formula": "ce (+ M Konsonan)  •  cet (+ M Vokal/H)  •  cette (+ F Tunggal)  •  ces (+ Jamak)",
      "formulaReading": "/sə/ • /sɛt/ • /se/",
      "explanation": "Saat menunjuk barang yang ingin dibeli atau dilihat di toko, ganti artikel biasa dengan 'ini/itu': ce, cet, cette, atau ces. Untuk membedakan jarak lebih jauh, tambahkan akhiran '-ci' (ini) atau '-là' (itu).",
      "examples": [
        {
          "jp": "Combien coûte ce manteau bleu et cette écharpe ?",
          "reading": "/sə mɑ̃.to e sɛ.te.ʃaʁp/",
          "id": "Berapa harga mantel biru ini dan syal ini?"
        },
        {
          "jp": "J’aime beaucoup cet hôtel et ces chaussures noires.",
          "reading": "/sɛ.to.tɛl e se ʃo.syʁ/",
          "id": "Saya sangat suka hotel ini dan sepatu hitam ini."
        }
      ]
    }
  },
  "fr-a1-u17-pola-utama": {
    "headline": "Memilih ce atau cet Sebelum Benda",
    "subtitle": "Pahami rumus GP-FR-A1-017 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "J’aime beaucoup cette veste en cuir noir.",
        "reading": "/sɛt vɛst ɑ̃ kɥiʁ/",
        "meaning": "Saya sangat suka jaket kulit hitam ini.",
        "mnemonic": "Untuk sifat bahan pakaian dipakai preposisi 'en' (en cuir, en coton).",
        "speakText": "J’aime beaucoup cette veste en cuir noir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ces lunettes de soleil vont très bien avec ton chapeau.",
        "reading": "/se ly.nɛt də sɔ.lɛj/",
        "meaning": "Kacamata hitam ini sangat serasi dengan topimu.",
        "mnemonic": "Jangan tertukar 'ces' (ini jamak) dengan 'ses' (miliknya jamak).",
        "speakText": "Ces lunettes de soleil vont très bien avec ton chapeau.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce pull",
        "reading": "/sə pyl/",
        "meaning": "sweter ini (maskulin konsonan)",
        "mnemonic": "Kata benda maskulin tunggal berawalan konsonan memakai 'ce' -> ce pull, ce sac.",
        "speakText": "ce pull",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "cette chemise",
        "reading": "/sɛt ʃə.miz/",
        "meaning": "kemeja ini (feminin)",
        "mnemonic": "Semua kata benda feminin tunggal (vokal maupun konsonan) selalu memakai 'cette' (/sɛt/).",
        "speakText": "cette chemise",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-017",
      "title": "Kata Tunjuk Dekat/Jauh saat Belanja: ce, cet, cette, ces",
      "formula": "ce (+ M Konsonan)  •  cet (+ M Vokal/H)  •  cette (+ F Tunggal)  •  ces (+ Jamak)",
      "formulaReading": "/sə/ • /sɛt/ • /se/",
      "explanation": "Saat menunjuk barang yang ingin dibeli atau dilihat di toko, ganti artikel biasa dengan 'ini/itu': ce, cet, cette, atau ces. Untuk membedakan jarak lebih jauh, tambahkan akhiran '-ci' (ini) atau '-là' (itu).",
      "examples": [
        {
          "jp": "Combien coûte ce manteau bleu et cette écharpe ?",
          "reading": "/sə mɑ̃.to e sɛ.te.ʃaʁp/",
          "id": "Berapa harga mantel biru ini dan syal ini?"
        },
        {
          "jp": "J’aime beaucoup cet hôtel et ces chaussures noires.",
          "reading": "/sɛ.to.tɛl e se ʃo.syʁ/",
          "id": "Saya sangat suka hotel ini dan sepatu hitam ini."
        }
      ]
    }
  },
  "fr-a1-u17-pola-terapan": {
    "headline": "Menunjuk Benda Feminin & Jamak",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-017 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ce téléphone-ci est plus rapide que celui-là.",
        "reading": "/sə te.le.fɔn si/",
        "meaning": "Ponsel yang ini lebih cepat daripada yang itu.",
        "mnemonic": "Trik toko praktis: ce sac-ci (tas ini) vs ce sac-là (tas itu).",
        "speakText": "Ce téléphone-ci est plus rapide que celui-là.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Cet appartement clair a une vue magnifique.",
        "reading": "/sɛ.ta.paʁ.tə.mɑ̃/",
        "meaning": "Apartemen yang terang ini memiliki pemandangan menakjubkan.",
        "mnemonic": "Setiap kata '-ment' maskulin dan berawalan vokal memakai 'cet'.",
        "speakText": "Cet appartement clair a une vue magnifique.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "cet anorak",
        "reading": "/sɛ.ta.nɔ.ʁak/",
        "meaning": "jaket parka ini (maskulin vokal)",
        "mnemonic": "Khusus kata maskulin tunggal berawalan vokal atau h muet, 'ce' berubah menjadi 'cet' agar mudah disambung!",
        "speakText": "cet anorak",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "essayer",
        "reading": "/e.sɛ.je/",
        "meaning": "mencoba (pakaian / makanan)",
        "mnemonic": "Berguna di kamar pas ('la cabine d’essayage'): Est-ce que je peux l’essayer ?",
        "speakText": "essayer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-017",
      "title": "Kata Tunjuk Dekat/Jauh saat Belanja: ce, cet, cette, ces",
      "formula": "ce (+ M Konsonan)  •  cet (+ M Vokal/H)  •  cette (+ F Tunggal)  •  ces (+ Jamak)",
      "formulaReading": "/sə/ • /sɛt/ • /se/",
      "explanation": "Saat menunjuk barang yang ingin dibeli atau dilihat di toko, ganti artikel biasa dengan 'ini/itu': ce, cet, cette, atau ces. Untuk membedakan jarak lebih jauh, tambahkan akhiran '-ci' (ini) atau '-là' (itu).",
      "examples": [
        {
          "jp": "Combien coûte ce manteau bleu et cette écharpe ?",
          "reading": "/sə mɑ̃.to e sɛ.te.ʃaʁp/",
          "id": "Berapa harga mantel biru ini dan syal ini?"
        },
        {
          "jp": "J’aime beaucoup cet hôtel et ces chaussures noires.",
          "reading": "/sɛ.to.tɛl e se ʃo.syʁ/",
          "id": "Saya sangat suka hotel ini dan sepatu hitam ini."
        }
      ]
    }
  },
  "fr-a1-u17-dengar-baca": {
    "headline": "Memahami Audio Percakapan di Kamar Pas",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Combien coûte ce manteau gris en vitrine ?",
        "reading": "/kut sə mɑ̃.to ɡʁi/",
        "meaning": "Berapa harga mantel abu-abu di etalase ini?",
        "mnemonic": "ce (+ M konsonan), cet (+ M vokal/h), cette (+ F).",
        "speakText": "Combien coûte ce manteau gris en vitrine ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "cette chemise",
        "reading": "/sɛt ʃə.miz/",
        "meaning": "kemeja ini (feminin)",
        "mnemonic": "Semua kata benda feminin tunggal (vokal maupun konsonan) selalu memakai 'cette' (/sɛt/).",
        "speakText": "cette chemise",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la taille",
        "reading": "/la taj/",
        "meaning": "ukuran (pakaian)",
        "mnemonic": "Di Prancis ukuran baju disebut 'la taille', sedangkan ukuran sepatu disebut 'la pointure'!",
        "speakText": "la taille",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "cet anorak",
        "reading": "/sɛ.ta.nɔ.ʁak/",
        "meaning": "jaket parka ini (maskulin vokal)",
        "mnemonic": "Khusus kata maskulin tunggal berawalan vokal atau h muet, 'ce' berubah menjadi 'cet' agar mudah disambung!",
        "speakText": "cet anorak",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une écharpe",
        "reading": "/yn e.ʃaʁp/",
        "meaning": "sehelai syal leher",
        "mnemonic": "Meskipun feminin berawalan vokal, feminin tetap selalu memakai 'cette écharpe', bukan 'cet'!",
        "speakText": "une écharpe",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-017",
      "title": "Kata Tunjuk Dekat/Jauh saat Belanja: ce, cet, cette, ces",
      "formula": "ce (+ M Konsonan)  •  cet (+ M Vokal/H)  •  cette (+ F Tunggal)  •  ces (+ Jamak)",
      "formulaReading": "/sə/ • /sɛt/ • /se/",
      "explanation": "Saat menunjuk barang yang ingin dibeli atau dilihat di toko, ganti artikel biasa dengan 'ini/itu': ce, cet, cette, atau ces. Untuk membedakan jarak lebih jauh, tambahkan akhiran '-ci' (ini) atau '-là' (itu).",
      "examples": [
        {
          "jp": "Combien coûte ce manteau bleu et cette écharpe ?",
          "reading": "/sə mɑ̃.to e sɛ.te.ʃaʁp/",
          "id": "Berapa harga mantel biru ini dan syal ini?"
        },
        {
          "jp": "J’aime beaucoup cet hôtel et ces chaussures noires.",
          "reading": "/sɛ.to.tɛl e se ʃo.syʁ/",
          "id": "Saya sangat suka hotel ini dan sepatu hitam ini."
        }
      ]
    }
  },
  "fr-a1-u17-bicara-rakit": {
    "headline": "Memilih Oleh-Oleh Bersama Penjual",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Memilih Barang di Toko & Butik'.",
    "items": [
      {
        "symbol": "Combien coûte ce manteau gris en vitrine ?",
        "reading": "/kut sə mɑ̃.to ɡʁi/",
        "meaning": "Berapa harga mantel abu-abu di etalase ini?",
        "mnemonic": "ce (+ M konsonan), cet (+ M vokal/h), cette (+ F).",
        "speakText": "Combien coûte ce manteau gris en vitrine ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ces baskets",
        "reading": "/se bas.kɛt/",
        "meaning": "sepatu kets ini (jamak)",
        "mnemonic": "Untuk benda jamak (baik maskulin maupun feminin), selalu cukup pakai 'ces' (/se/).",
        "speakText": "ces baskets",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Cet appartement clair a une vue magnifique.",
        "reading": "/sɛ.ta.paʁ.tə.mɑ̃/",
        "meaning": "Apartemen yang terang ini memiliki pemandangan menakjubkan.",
        "mnemonic": "Setiap kata '-ment' maskulin dan berawalan vokal memakai 'cet'.",
        "speakText": "Cet appartement clair a une vue magnifique.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ce pull",
        "reading": "/sə pyl/",
        "meaning": "sweter ini (maskulin konsonan)",
        "mnemonic": "Kata benda maskulin tunggal berawalan konsonan memakai 'ce' -> ce pull, ce sac.",
        "speakText": "ce pull",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "un cadeau",
        "reading": "/œ̃ ka.do/",
        "meaning": "sebuah hadiah",
        "mnemonic": "Akhiran '-eau' dibaca satu vokal panjang /o/, dan jamaknya ditambah huruf -x (des cadeaux).",
        "speakText": "un cadeau",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-017",
      "title": "Kata Tunjuk Dekat/Jauh saat Belanja: ce, cet, cette, ces",
      "formula": "ce (+ M Konsonan)  •  cet (+ M Vokal/H)  •  cette (+ F Tunggal)  •  ces (+ Jamak)",
      "formulaReading": "/sə/ • /sɛt/ • /se/",
      "explanation": "Saat menunjuk barang yang ingin dibeli atau dilihat di toko, ganti artikel biasa dengan 'ini/itu': ce, cet, cette, atau ces. Untuk membedakan jarak lebih jauh, tambahkan akhiran '-ci' (ini) atau '-là' (itu).",
      "examples": [
        {
          "jp": "Combien coûte ce manteau bleu et cette écharpe ?",
          "reading": "/sə mɑ̃.to e sɛ.te.ʃaʁp/",
          "id": "Berapa harga mantel biru ini dan syal ini?"
        },
        {
          "jp": "J’aime beaucoup cet hôtel et ces chaussures noires.",
          "reading": "/sɛ.to.tɛl e se ʃo.syʁ/",
          "id": "Saya sangat suka hotel ini dan sepatu hitam ini."
        }
      ]
    }
  },
  "fr-a1-u18-kosakata-dasar": {
    "headline": "Meminta Izin Secara Sopan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Izin, Keinginan & Keharusan Harian' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "je peux",
        "reading": "/ʒə pø/",
        "meaning": "saya bisa / boleh",
        "mnemonic": "Mengungkapkan kemampuan maupun izin sopan: Est-ce que je peux entrer ?",
        "speakText": "je peux",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "voulons",
        "reading": "/vu.lɔ̃/",
        "meaning": "kami ingin / mau",
        "mnemonic": "Konjugasi langsung untuk saya: je veux (/ʒə vø/); bentuk lebih sopannya 'je voudrais'.",
        "speakText": "voulons",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je dois",
        "reading": "/ʒə dwa/",
        "meaning": "saya harus / wajib",
        "mnemonic": "Menyatakan keharusan atau tugas penting: je dois, tu dois, il doit, nous devons.",
        "speakText": "je dois",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Est-ce que je peux payer par carte sans contact ?",
        "reading": "/ʒə pø pɛ.je/",
        "meaning": "Bolehkah saya membayar dengan kartu nirkontak?",
        "mnemonic": "Aturan dua verba berturutan: Verba 1 terkonjugasi + Verba 2 utuh!",
        "speakText": "Est-ce que je peux payer par carte sans contact ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pouvez",
        "reading": "/pu.ve/",
        "meaning": "Anda dapat / boleh",
        "mnemonic": "Kalimat permintaan bantuan paling umum kepada orang dewasa: Vous pouvez m’aider ?",
        "speakText": "pouvez",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-018",
      "title": "Kata Kerja Modal A1: pouvoir, vouloir, devoir + Infinitif",
      "formula": "Subjek + [pouvoir / vouloir / devoir] + Kata Kerja Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə pø/ • /ʒə vø/ • /ʒə dwa/",
      "explanation": "Ketiga kata kerja bantu utama ('pouvoir' = bisa/boleh, 'vouloir' = mau, 'devoir' = harus) selalu langsung diikuti oleh kata kerja bentuk dasar (infinitif) tanpa disisipi 'à' maupun 'de'.",
      "examples": [
        {
          "jp": "Est-ce que je peux ouvrir la fenêtre, s’il vous plaît ?",
          "reading": "/ɛs kə ʒə pø u.vʁiʁ/",
          "id": "Bolehkah saya membuka jendela, silakan?"
        },
        {
          "jp": "Nous devons finir ce rapport avant cinq heures.",
          "reading": "/nu də.vɔ̃ fi.niʁ/",
          "id": "Kami harus menyelesaikan laporan ini sebelum pukul lima."
        }
      ]
    }
  },
  "fr-a1-u18-kosakata-konteks": {
    "headline": "Menyatakan Keharusan & Rencana Kerja",
    "subtitle": "Perluas kosakata 'Izin, Keinginan & Keharusan Harian' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "doivent",
        "reading": "/dwav/",
        "meaning": "mereka harus",
        "mnemonic": "Perubahan huruf vokal pada bentuk jamak orang ketiga: ils/elles doivent (/dwav/).",
        "speakText": "doivent",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "aider",
        "reading": "/e.de/",
        "meaning": "membantu / menolong",
        "mnemonic": "Diikuti langsung oleh orangnya tanpa preposisi: m’aider, vous aider, aider Paul.",
        "speakText": "aider",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "choisir",
        "reading": "/ʃwa.ziʁ/",
        "meaning": "memilih",
        "mnemonic": "Kata kerja berakhiran -ir; setelah verba modal tetap berbentuk dasar 'choisir'.",
        "speakText": "choisir",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nous devons arriver à la gare quinze minutes avant le départ.",
        "reading": "/nu də.vɔ̃.za.ʁi.ve/",
        "meaning": "Kami harus tiba di stasiun lima belas menit sebelum keberangkatan.",
        "mnemonic": "Jaga ketepatan waktu di stasiun SNCF Prancis!",
        "speakText": "Nous devons arriver à la gare quinze minutes avant le départ.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "partir",
        "reading": "/paʁ.tiʁ/",
        "meaning": "berangkat / meninggalkan",
        "mnemonic": "Biasanya bertemu kata tempat dengan 'de' (berangkat dari) atau 'pour' (tujuan).",
        "speakText": "partir",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-018",
      "title": "Kata Kerja Modal A1: pouvoir, vouloir, devoir + Infinitif",
      "formula": "Subjek + [pouvoir / vouloir / devoir] + Kata Kerja Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə pø/ • /ʒə vø/ • /ʒə dwa/",
      "explanation": "Ketiga kata kerja bantu utama ('pouvoir' = bisa/boleh, 'vouloir' = mau, 'devoir' = harus) selalu langsung diikuti oleh kata kerja bentuk dasar (infinitif) tanpa disisipi 'à' maupun 'de'.",
      "examples": [
        {
          "jp": "Est-ce que je peux ouvrir la fenêtre, s’il vous plaît ?",
          "reading": "/ɛs kə ʒə pø u.vʁiʁ/",
          "id": "Bolehkah saya membuka jendela, silakan?"
        },
        {
          "jp": "Nous devons finir ce rapport avant cinq heures.",
          "reading": "/nu də.vɔ̃ fi.niʁ/",
          "id": "Kami harus menyelesaikan laporan ini sebelum pukul lima."
        }
      ]
    }
  },
  "fr-a1-u18-pola-utama": {
    "headline": "Mengatur Pola pouvoir & vouloir",
    "subtitle": "Pahami rumus GP-FR-A1-018 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Tu veux boire quelque chose avant de travailler ?",
        "reading": "/ty vø bwaʁ/",
        "meaning": "Apakah kamu mau minum sesuatu sebelum bekerja?",
        "mnemonic": "Unik di Prancis: je veux, tu veux, je peux, tu peux diakhiri huruf -x.",
        "speakText": "Tu veux boire quelque chose avant de travailler ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ils ne peuvent pas venir à la réunion cet après-midi.",
        "reading": "/il nə pœv pɑ və.niʁ/",
        "meaning": "Mereka tidak dapat datang ke rapat siang ini.",
        "mnemonic": "Hati-hati huruf '-ent' pada 'peuvent' tidak diucap (/pœv/).",
        "speakText": "Ils ne peuvent pas venir à la réunion cet après-midi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je peux",
        "reading": "/ʒə pø/",
        "meaning": "saya bisa / boleh",
        "mnemonic": "Mengungkapkan kemampuan maupun izin sopan: Est-ce que je peux entrer ?",
        "speakText": "je peux",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je dois",
        "reading": "/ʒə dwa/",
        "meaning": "saya harus / wajib",
        "mnemonic": "Menyatakan keharusan atau tugas penting: je dois, tu dois, il doit, nous devons.",
        "speakText": "je dois",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-018",
      "title": "Kata Kerja Modal A1: pouvoir, vouloir, devoir + Infinitif",
      "formula": "Subjek + [pouvoir / vouloir / devoir] + Kata Kerja Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə pø/ • /ʒə vø/ • /ʒə dwa/",
      "explanation": "Ketiga kata kerja bantu utama ('pouvoir' = bisa/boleh, 'vouloir' = mau, 'devoir' = harus) selalu langsung diikuti oleh kata kerja bentuk dasar (infinitif) tanpa disisipi 'à' maupun 'de'.",
      "examples": [
        {
          "jp": "Est-ce que je peux ouvrir la fenêtre, s’il vous plaît ?",
          "reading": "/ɛs kə ʒə pø u.vʁiʁ/",
          "id": "Bolehkah saya membuka jendela, silakan?"
        },
        {
          "jp": "Nous devons finir ce rapport avant cinq heures.",
          "reading": "/nu də.vɔ̃ fi.niʁ/",
          "id": "Kami harus menyelesaikan laporan ini sebelum pukul lima."
        }
      ]
    }
  },
  "fr-a1-u18-pola-terapan": {
    "headline": "Menggunakan devoir + Kata Kerja Dasar",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-018 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Vous voulez réserver une table pour quatre personnes ?",
        "reading": "/vu vu.le ʁe.zɛʁ.ve/",
        "meaning": "Apakah Anda ingin memesan satu meja untuk empat orang?",
        "mnemonic": "Jawab ramah: 'Oui, avec plaisir !' atau 'Non merci'.",
        "speakText": "Vous voulez réserver une table pour quatre personnes ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "On doit acheter les billets en ligne dès maintenant.",
        "reading": "/ɔ̃ dwa.taʃ.te/",
        "meaning": "Kita harus membeli tiket secara daring sekarang juga.",
        "mnemonic": "'en ligne' berarti daring/online.",
        "speakText": "On doit acheter les billets en ligne dès maintenant.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "voulons",
        "reading": "/vu.lɔ̃/",
        "meaning": "kami ingin / mau",
        "mnemonic": "Konjugasi langsung untuk saya: je veux (/ʒə vø/); bentuk lebih sopannya 'je voudrais'.",
        "speakText": "voulons",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aider",
        "reading": "/e.de/",
        "meaning": "membantu / menolong",
        "mnemonic": "Diikuti langsung oleh orangnya tanpa preposisi: m’aider, vous aider, aider Paul.",
        "speakText": "aider",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-018",
      "title": "Kata Kerja Modal A1: pouvoir, vouloir, devoir + Infinitif",
      "formula": "Subjek + [pouvoir / vouloir / devoir] + Kata Kerja Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə pø/ • /ʒə vø/ • /ʒə dwa/",
      "explanation": "Ketiga kata kerja bantu utama ('pouvoir' = bisa/boleh, 'vouloir' = mau, 'devoir' = harus) selalu langsung diikuti oleh kata kerja bentuk dasar (infinitif) tanpa disisipi 'à' maupun 'de'.",
      "examples": [
        {
          "jp": "Est-ce que je peux ouvrir la fenêtre, s’il vous plaît ?",
          "reading": "/ɛs kə ʒə pø u.vʁiʁ/",
          "id": "Bolehkah saya membuka jendela, silakan?"
        },
        {
          "jp": "Nous devons finir ce rapport avant cinq heures.",
          "reading": "/nu də.vɔ̃ fi.niʁ/",
          "id": "Kami harus menyelesaikan laporan ini sebelum pukul lima."
        }
      ]
    }
  },
  "fr-a1-u18-dengar-baca": {
    "headline": "Memahami Audio Kesibukan & Izin Kantor",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Est-ce que je peux payer par carte sans contact ?",
        "reading": "/ʒə pø pɛ.je/",
        "meaning": "Bolehkah saya membayar dengan kartu nirkontak?",
        "mnemonic": "Aturan dua verba berturutan: Verba 1 terkonjugasi + Verba 2 utuh!",
        "speakText": "Est-ce que je peux payer par carte sans contact ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je dois",
        "reading": "/ʒə dwa/",
        "meaning": "saya harus / wajib",
        "mnemonic": "Menyatakan keharusan atau tugas penting: je dois, tu dois, il doit, nous devons.",
        "speakText": "je dois",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "doivent",
        "reading": "/dwav/",
        "meaning": "mereka harus",
        "mnemonic": "Perubahan huruf vokal pada bentuk jamak orang ketiga: ils/elles doivent (/dwav/).",
        "speakText": "doivent",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "voulons",
        "reading": "/vu.lɔ̃/",
        "meaning": "kami ingin / mau",
        "mnemonic": "Konjugasi langsung untuk saya: je veux (/ʒə vø/); bentuk lebih sopannya 'je voudrais'.",
        "speakText": "voulons",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "partir",
        "reading": "/paʁ.tiʁ/",
        "meaning": "berangkat / meninggalkan",
        "mnemonic": "Biasanya bertemu kata tempat dengan 'de' (berangkat dari) atau 'pour' (tujuan).",
        "speakText": "partir",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-018",
      "title": "Kata Kerja Modal A1: pouvoir, vouloir, devoir + Infinitif",
      "formula": "Subjek + [pouvoir / vouloir / devoir] + Kata Kerja Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə pø/ • /ʒə vø/ • /ʒə dwa/",
      "explanation": "Ketiga kata kerja bantu utama ('pouvoir' = bisa/boleh, 'vouloir' = mau, 'devoir' = harus) selalu langsung diikuti oleh kata kerja bentuk dasar (infinitif) tanpa disisipi 'à' maupun 'de'.",
      "examples": [
        {
          "jp": "Est-ce que je peux ouvrir la fenêtre, s’il vous plaît ?",
          "reading": "/ɛs kə ʒə pø u.vʁiʁ/",
          "id": "Bolehkah saya membuka jendela, silakan?"
        },
        {
          "jp": "Nous devons finir ce rapport avant cinq heures.",
          "reading": "/nu də.vɔ̃ fi.niʁ/",
          "id": "Kami harus menyelesaikan laporan ini sebelum pukul lima."
        }
      ]
    }
  },
  "fr-a1-u18-bicara-rakit": {
    "headline": "Menegosiasikan Jadwal & Permintaan Tolong",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Izin, Keinginan & Keharusan Harian'.",
    "items": [
      {
        "symbol": "Est-ce que je peux payer par carte sans contact ?",
        "reading": "/ʒə pø pɛ.je/",
        "meaning": "Bolehkah saya membayar dengan kartu nirkontak?",
        "mnemonic": "Aturan dua verba berturutan: Verba 1 terkonjugasi + Verba 2 utuh!",
        "speakText": "Est-ce que je peux payer par carte sans contact ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pouvez",
        "reading": "/pu.ve/",
        "meaning": "Anda dapat / boleh",
        "mnemonic": "Kalimat permintaan bantuan paling umum kepada orang dewasa: Vous pouvez m’aider ?",
        "speakText": "pouvez",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "On doit acheter les billets en ligne dès maintenant.",
        "reading": "/ɔ̃ dwa.taʃ.te/",
        "meaning": "Kita harus membeli tiket secara daring sekarang juga.",
        "mnemonic": "'en ligne' berarti daring/online.",
        "speakText": "On doit acheter les billets en ligne dès maintenant.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je peux",
        "reading": "/ʒə pø/",
        "meaning": "saya bisa / boleh",
        "mnemonic": "Mengungkapkan kemampuan maupun izin sopan: Est-ce que je peux entrer ?",
        "speakText": "je peux",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "choisir",
        "reading": "/ʃwa.ziʁ/",
        "meaning": "memilih",
        "mnemonic": "Kata kerja berakhiran -ir; setelah verba modal tetap berbentuk dasar 'choisir'.",
        "speakText": "choisir",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-018",
      "title": "Kata Kerja Modal A1: pouvoir, vouloir, devoir + Infinitif",
      "formula": "Subjek + [pouvoir / vouloir / devoir] + Kata Kerja Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə pø/ • /ʒə vø/ • /ʒə dwa/",
      "explanation": "Ketiga kata kerja bantu utama ('pouvoir' = bisa/boleh, 'vouloir' = mau, 'devoir' = harus) selalu langsung diikuti oleh kata kerja bentuk dasar (infinitif) tanpa disisipi 'à' maupun 'de'.",
      "examples": [
        {
          "jp": "Est-ce que je peux ouvrir la fenêtre, s’il vous plaît ?",
          "reading": "/ɛs kə ʒə pø u.vʁiʁ/",
          "id": "Bolehkah saya membuka jendela, silakan?"
        },
        {
          "jp": "Nous devons finir ce rapport avant cinq heures.",
          "reading": "/nu də.vɔ̃ fi.niʁ/",
          "id": "Kami harus menyelesaikan laporan ini sebelum pukul lima."
        }
      ]
    }
  },
  "fr-a1-u19-kosakata-dasar": {
    "headline": "Mengenal Kebiasaan Pagi hingga Malam",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Rutinitas Pagi hingga Malam Hari' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "me réveille",
        "reading": "/mə ʁe.vɛj/",
        "meaning": "terbangun (je me réveille)",
        "mnemonic": "Baru membuka mata ('se réveiller') berbeda dari beranjak dari kasur ('se lever').",
        "speakText": "me réveille",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "te lèves",
        "reading": "/tə lɛv/",
        "meaning": "bangun (tu te lèves)",
        "mnemonic": "Pada 'je, tu, il, ils', vokal e tengah mendapat aksen grave (lève) agar terdengar jelas.",
        "speakText": "te lèves",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "se douche",
        "reading": "/sə duʃ/",
        "meaning": "mandi (il se douche)",
        "mnemonic": "Kata kerja berakhiran -er yang memakai pasangan me/te/se di depan kata kerjanya.",
        "speakText": "se douche",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je me réveille vers six heures et quart chaque matin.",
        "reading": "/ʒə mə ʁe.vɛj vɛʁ si.zœʁ/",
        "meaning": "Saya terbangun sekitar pukul enam lewat seperempat setiap pagi.",
        "mnemonic": "Gunakan me -> je, te -> tu, se -> il/elle/on.",
        "speakText": "Je me réveille vers six heures et quart chaque matin.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’habille",
        "reading": "/sa.bij/",
        "meaning": "berpakaian (elle s’habille)",
        "mnemonic": "Huruf h bisu menyebabkan 'se + habiller' menyatu memakai apostrof: 'je m’habille', 'il s’habille'.",
        "speakText": "s’habille",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-019",
      "title": "Verba Refleksif Rutinitas (se lever, se coucher)",
      "formula": "Subjek + [me / te / se / nous / vous / se] + Kata Kerja",
      "formulaReading": "/ʒə mə lɛv/ • /nu nu ku.ʃɔ̃/",
      "explanation": "Kegiatan harian yang mengenai diri sendiri (bangun, mandi, berpakaian, tidur) diungkapkan memakai verba refleksif: selalu sertakan kata ganti me/te/se/nous/vous tepat di depan kata kerjanya.",
      "examples": [
        {
          "jp": "En semaine, je me réveille à six heures et demie.",
          "reading": "/ʒə mə ʁe.vɛj/",
          "id": "Pada hari kerja, saya bangun (terjaga) pukul setengah tujuh."
        },
        {
          "jp": "À quelle heure vous couchez-vous le week-end ?",
          "reading": "/vu vu ku.ʃe/",
          "id": "Pukul berapa Anda tidur pada akhir pekan?"
        }
      ]
    }
  },
  "fr-a1-u19-kosakata-konteks": {
    "headline": "Menceritakan Persiapan Kerja & Sekolah",
    "subtitle": "Perluas kosakata 'Rutinitas Pagi hingga Malam Hari' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "me brosse",
        "reading": "/mə bʁɔs/",
        "meaning": "menggosok (je me brosse)",
        "mnemonic": "Tubuh memakai artikel definitif 'les dents', bukan 'mes dents', karena 'me/te/se' sudah mewakili pemiliknya!",
        "speakText": "me brosse",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous préparons",
        "reading": "/nu pʁe.pa.ʁɔ̃/",
        "meaning": "kami bersiap-siap",
        "mnemonic": "Berlaku umum untuk bersiap berangkat ke kantor, kuliah, maupun acara malam.",
        "speakText": "nous préparons",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous promenons",
        "reading": "/nu pʁɔm.nɔ̃/",
        "meaning": "kami berjalan-jalan santai",
        "mnemonic": "Paling populer di akhir pekan: berjalan santai di taman atau tepi sungai Seine.",
        "speakText": "nous promenons",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vous vous reposez un peu après le travail ?",
        "reading": "/vu vu ʁə.po.ze/",
        "meaning": "Apakah Anda beristirahat sebentar sesudah bekerja?",
        "mnemonic": "Bentuk gandanya normal: nous nous levons, vous vous levez.",
        "speakText": "Vous vous reposez un peu après le travail ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "me couche",
        "reading": "/mə kuʃ/",
        "meaning": "pergi tidur (je me couche)",
        "mnemonic": "Lawan dari 'se lever'; menandakan akhir rutinitas harian sebelum terlelap.",
        "speakText": "me couche",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-019",
      "title": "Verba Refleksif Rutinitas (se lever, se coucher)",
      "formula": "Subjek + [me / te / se / nous / vous / se] + Kata Kerja",
      "formulaReading": "/ʒə mə lɛv/ • /nu nu ku.ʃɔ̃/",
      "explanation": "Kegiatan harian yang mengenai diri sendiri (bangun, mandi, berpakaian, tidur) diungkapkan memakai verba refleksif: selalu sertakan kata ganti me/te/se/nous/vous tepat di depan kata kerjanya.",
      "examples": [
        {
          "jp": "En semaine, je me réveille à six heures et demie.",
          "reading": "/ʒə mə ʁe.vɛj/",
          "id": "Pada hari kerja, saya bangun (terjaga) pukul setengah tujuh."
        },
        {
          "jp": "À quelle heure vous couchez-vous le week-end ?",
          "reading": "/vu vu ku.ʃe/",
          "id": "Pukul berapa Anda tidur pada akhir pekan?"
        }
      ]
    }
  },
  "fr-a1-u19-pola-utama": {
    "headline": "Memasang Kata Ganti me, te & se",
    "subtitle": "Pahami rumus GP-FR-A1-019 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Elle ne se maquille pas quand elle reste à la maison.",
        "reading": "/ɛl nə sə ma.kij pɑ/",
        "meaning": "Dia tidak merias diri ketika tinggal di rumah.",
        "mnemonic": "Posisi ne...pas membungkus kata ganti sekaligus verba utamanya.",
        "speakText": "Elle ne se maquille pas quand elle reste à la maison.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Tu t’habilles comment pour l’entretien d’embauche ?",
        "reading": "/ty ta.bij kɔ.mɑ̃/",
        "meaning": "Bagaimana cara kamu berpakaian untuk wawancara kerja?",
        "mnemonic": "Elision berlaku pada me/te/se: m’, t’, s’ di depan vokal/h bisu.",
        "speakText": "Tu t’habilles comment pour l’entretien d’embauche ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "me réveille",
        "reading": "/mə ʁe.vɛj/",
        "meaning": "terbangun (je me réveille)",
        "mnemonic": "Baru membuka mata ('se réveiller') berbeda dari beranjak dari kasur ('se lever').",
        "speakText": "me réveille",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "se douche",
        "reading": "/sə duʃ/",
        "meaning": "mandi (il se douche)",
        "mnemonic": "Kata kerja berakhiran -er yang memakai pasangan me/te/se di depan kata kerjanya.",
        "speakText": "se douche",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-019",
      "title": "Verba Refleksif Rutinitas (se lever, se coucher)",
      "formula": "Subjek + [me / te / se / nous / vous / se] + Kata Kerja",
      "formulaReading": "/ʒə mə lɛv/ • /nu nu ku.ʃɔ̃/",
      "explanation": "Kegiatan harian yang mengenai diri sendiri (bangun, mandi, berpakaian, tidur) diungkapkan memakai verba refleksif: selalu sertakan kata ganti me/te/se/nous/vous tepat di depan kata kerjanya.",
      "examples": [
        {
          "jp": "En semaine, je me réveille à six heures et demie.",
          "reading": "/ʒə mə ʁe.vɛj/",
          "id": "Pada hari kerja, saya bangun (terjaga) pukul setengah tujuh."
        },
        {
          "jp": "À quelle heure vous couchez-vous le week-end ?",
          "reading": "/vu vu ku.ʃe/",
          "id": "Pukul berapa Anda tidur pada akhir pekan?"
        }
      ]
    }
  },
  "fr-a1-u19-pola-terapan": {
    "headline": "Menyangkal Rutinitas dengan Posisi Tepat",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-019 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Mes enfants se couchent toujours à vingt et une heures.",
        "reading": "/me.zɑ̃.fɑ̃ sə kuʃ/",
        "meaning": "Anak-anak saya selalu tidur pada pukul sembilan malam.",
        "mnemonic": "21.00 = vingt et une heures.",
        "speakText": "Mes enfants se couchent toujours à vingt et une heures.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "On doit se dépêcher si on veut prendre le train de huit heures.",
        "reading": "/ɔ̃ dwa sə de.pɛ.ʃe/",
        "meaning": "Kita harus bergegas kalau mau mengejar kereta jam delapan.",
        "mnemonic": "Untuk subjek 'je dois...', kata ganti berubah: je dois me dépêcher!",
        "speakText": "On doit se dépêcher si on veut prendre le train de huit heures.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "te lèves",
        "reading": "/tə lɛv/",
        "meaning": "bangun (tu te lèves)",
        "mnemonic": "Pada 'je, tu, il, ils', vokal e tengah mendapat aksen grave (lève) agar terdengar jelas.",
        "speakText": "te lèves",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous préparons",
        "reading": "/nu pʁe.pa.ʁɔ̃/",
        "meaning": "kami bersiap-siap",
        "mnemonic": "Berlaku umum untuk bersiap berangkat ke kantor, kuliah, maupun acara malam.",
        "speakText": "nous préparons",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-019",
      "title": "Verba Refleksif Rutinitas (se lever, se coucher)",
      "formula": "Subjek + [me / te / se / nous / vous / se] + Kata Kerja",
      "formulaReading": "/ʒə mə lɛv/ • /nu nu ku.ʃɔ̃/",
      "explanation": "Kegiatan harian yang mengenai diri sendiri (bangun, mandi, berpakaian, tidur) diungkapkan memakai verba refleksif: selalu sertakan kata ganti me/te/se/nous/vous tepat di depan kata kerjanya.",
      "examples": [
        {
          "jp": "En semaine, je me réveille à six heures et demie.",
          "reading": "/ʒə mə ʁe.vɛj/",
          "id": "Pada hari kerja, saya bangun (terjaga) pukul setengah tujuh."
        },
        {
          "jp": "À quelle heure vous couchez-vous le week-end ?",
          "reading": "/vu vu ku.ʃe/",
          "id": "Pukul berapa Anda tidur pada akhir pekan?"
        }
      ]
    }
  },
  "fr-a1-u19-dengar-baca": {
    "headline": "Memahami Audio Jadwal Harian Pekerja Paris",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je me réveille vers six heures et quart chaque matin.",
        "reading": "/ʒə mə ʁe.vɛj vɛʁ si.zœʁ/",
        "meaning": "Saya terbangun sekitar pukul enam lewat seperempat setiap pagi.",
        "mnemonic": "Gunakan me -> je, te -> tu, se -> il/elle/on.",
        "speakText": "Je me réveille vers six heures et quart chaque matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se douche",
        "reading": "/sə duʃ/",
        "meaning": "mandi (il se douche)",
        "mnemonic": "Kata kerja berakhiran -er yang memakai pasangan me/te/se di depan kata kerjanya.",
        "speakText": "se douche",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "me brosse",
        "reading": "/mə bʁɔs/",
        "meaning": "menggosok (je me brosse)",
        "mnemonic": "Tubuh memakai artikel definitif 'les dents', bukan 'mes dents', karena 'me/te/se' sudah mewakili pemiliknya!",
        "speakText": "me brosse",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "te lèves",
        "reading": "/tə lɛv/",
        "meaning": "bangun (tu te lèves)",
        "mnemonic": "Pada 'je, tu, il, ils', vokal e tengah mendapat aksen grave (lève) agar terdengar jelas.",
        "speakText": "te lèves",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "me couche",
        "reading": "/mə kuʃ/",
        "meaning": "pergi tidur (je me couche)",
        "mnemonic": "Lawan dari 'se lever'; menandakan akhir rutinitas harian sebelum terlelap.",
        "speakText": "me couche",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-019",
      "title": "Verba Refleksif Rutinitas (se lever, se coucher)",
      "formula": "Subjek + [me / te / se / nous / vous / se] + Kata Kerja",
      "formulaReading": "/ʒə mə lɛv/ • /nu nu ku.ʃɔ̃/",
      "explanation": "Kegiatan harian yang mengenai diri sendiri (bangun, mandi, berpakaian, tidur) diungkapkan memakai verba refleksif: selalu sertakan kata ganti me/te/se/nous/vous tepat di depan kata kerjanya.",
      "examples": [
        {
          "jp": "En semaine, je me réveille à six heures et demie.",
          "reading": "/ʒə mə ʁe.vɛj/",
          "id": "Pada hari kerja, saya bangun (terjaga) pukul setengah tujuh."
        },
        {
          "jp": "À quelle heure vous couchez-vous le week-end ?",
          "reading": "/vu vu ku.ʃe/",
          "id": "Pukul berapa Anda tidur pada akhir pekan?"
        }
      ]
    }
  },
  "fr-a1-u19-bicara-rakit": {
    "headline": "Menceritakan Keseharianmu Secara Urut",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Rutinitas Pagi hingga Malam Hari'.",
    "items": [
      {
        "symbol": "Je me réveille vers six heures et quart chaque matin.",
        "reading": "/ʒə mə ʁe.vɛj vɛʁ si.zœʁ/",
        "meaning": "Saya terbangun sekitar pukul enam lewat seperempat setiap pagi.",
        "mnemonic": "Gunakan me -> je, te -> tu, se -> il/elle/on.",
        "speakText": "Je me réveille vers six heures et quart chaque matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "s’habille",
        "reading": "/sa.bij/",
        "meaning": "berpakaian (elle s’habille)",
        "mnemonic": "Huruf h bisu menyebabkan 'se + habiller' menyatu memakai apostrof: 'je m’habille', 'il s’habille'.",
        "speakText": "s’habille",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "On doit se dépêcher si on veut prendre le train de huit heures.",
        "reading": "/ɔ̃ dwa sə de.pɛ.ʃe/",
        "meaning": "Kita harus bergegas kalau mau mengejar kereta jam delapan.",
        "mnemonic": "Untuk subjek 'je dois...', kata ganti berubah: je dois me dépêcher!",
        "speakText": "On doit se dépêcher si on veut prendre le train de huit heures.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "me réveille",
        "reading": "/mə ʁe.vɛj/",
        "meaning": "terbangun (je me réveille)",
        "mnemonic": "Baru membuka mata ('se réveiller') berbeda dari beranjak dari kasur ('se lever').",
        "speakText": "me réveille",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "nous promenons",
        "reading": "/nu pʁɔm.nɔ̃/",
        "meaning": "kami berjalan-jalan santai",
        "mnemonic": "Paling populer di akhir pekan: berjalan santai di taman atau tepi sungai Seine.",
        "speakText": "nous promenons",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-019",
      "title": "Verba Refleksif Rutinitas (se lever, se coucher)",
      "formula": "Subjek + [me / te / se / nous / vous / se] + Kata Kerja",
      "formulaReading": "/ʒə mə lɛv/ • /nu nu ku.ʃɔ̃/",
      "explanation": "Kegiatan harian yang mengenai diri sendiri (bangun, mandi, berpakaian, tidur) diungkapkan memakai verba refleksif: selalu sertakan kata ganti me/te/se/nous/vous tepat di depan kata kerjanya.",
      "examples": [
        {
          "jp": "En semaine, je me réveille à six heures et demie.",
          "reading": "/ʒə mə ʁe.vɛj/",
          "id": "Pada hari kerja, saya bangun (terjaga) pukul setengah tujuh."
        },
        {
          "jp": "À quelle heure vous couchez-vous le week-end ?",
          "reading": "/vu vu ku.ʃe/",
          "id": "Pukul berapa Anda tidur pada akhir pekan?"
        }
      ]
    }
  },
  "fr-a1-u20-kosakata-dasar": {
    "headline": "Mengenal Ungkapan Sopan Sehari-hari",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Sapaan Resmi vs Akrab di Masyarakat' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "Monsieur",
        "reading": "/mə.sjø/",
        "meaning": "Tuan / Bapak (sapaan hormat)",
        "mnemonic": "Ejaan unik M-o-n-s-i-e-u-r tetapi diucapkan persis /mə.sjø/! Selalu menyapa pria dewasa tanpa menyebut nama belakang.",
        "speakText": "Monsieur",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Madame",
        "reading": "/ma.dam/",
        "meaning": "Nyonya / Ibu (sapaan hormat)",
        "mnemonic": "Di Prancis modern semua wanita dewasa disapa 'Madame', tidak memandang sudah menikah atau belum.",
        "speakText": "Madame",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Excusez-moi",
        "reading": "/ɛks.ky.ze mwa/",
        "meaning": "Permisi / Maaf menyela (resmi)",
        "mnemonic": "Dipakai saat menanyakan arah kepada orang asing atau menarik perhatian pelayan dengan sopan.",
        "speakText": "Excusez-moi",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Bonjour Madame, vous avez une table pour trois personnes ?",
        "reading": "/bɔ̃.ʒuʁ ma.dam vu.za.ve/",
        "meaning": "Selamat siang Bu, apakah Anda punya meja untuk tiga orang?",
        "mnemonic": "Memulai tanpa 'Bonjour' sering dianggap kurang sopan di Prancis!",
        "speakText": "Bonjour Madame, vous avez une table pour trois personnes ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "Pardon",
        "reading": "/paʁ.dɔ̃/",
        "meaning": "Maaf (sengaja/tidak sengaja menyenggol)",
        "mnemonic": "Pendek dan praktis di keramaian metro atau antrean saat lewat di depan orang lain.",
        "speakText": "Pardon",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-020",
      "title": "Kesopanan Sapaan Resmi: vous vs tu",
      "formula": "vous + Verb (-ez) [Formal / Jamak]  •  tu + Verb (-s/-es) [Akrab Tunggal]",
      "formulaReading": "/vu/ vs /ty/ • /sil vu plɛ/",
      "explanation": "Bahasa Prancis membedakan ketat situasi sosial lewat 'tu' (akrab untuk teman sebaya, keluarga, anak kecil) dan 'vous' (resmi/sopan untuk orang asing, kasir, dosen, atasan, atau lebih dari satu orang).",
      "examples": [
        {
          "jp": "Bonjour Monsieur, est-ce que vous pouvez m’aider ?",
          "reading": "/vu pu.ve me.de/",
          "id": "Halo Pak, apakah Anda bisa membantu saya?"
        },
        {
          "jp": "Salut Paul, tu viens prendre un café avec nous ?",
          "reading": "/sa.ly pɔl ty vjɛ̃/",
          "id": "Hai Paul, kamu mau ikut minum kopi bersama kami?"
        }
      ]
    }
  },
  "fr-a1-u20-kosakata-konteks": {
    "headline": "Memahami Aturan Sosial di Prancis",
    "subtitle": "Perluas kosakata 'Sapaan Resmi vs Akrab di Masyarakat' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "Je vous en prie",
        "reading": "/ʒə vu.zɑ̃ pʁi/",
        "meaning": "Sama-sama / Silakan (resmi)",
        "mnemonic": "Jawaban balasan sangat sopan atas ucapan 'Merci'; versi akrabnya kepada teman adalah 'De rien'.",
        "speakText": "Je vous en prie",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Avec plaisir",
        "reading": "/a.vɛk plɛ.ziʁ/",
        "meaning": "Dengan senang hati",
        "mnemonic": "Cara ramah menjawab ajakan, undangan makan malam, maupun ucapan terima kasih.",
        "speakText": "Avec plaisir",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Bonne journée",
        "reading": "/bɔn ʒuʁ.ne/",
        "meaning": "Semoga hari Anda menyenangkan",
        "mnemonic": "Salam perpisahan hangat sepanjang siang hari saat meninggalkan toko atau kantor pos.",
        "speakText": "Bonne journée",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Salut Marc, tu as passé une bonne semaine à Nice ?",
        "reading": "/sa.ly maʁk ty a pa.se/",
        "meaning": "Hai Marc, apakah minggu ini menyenangkan bagimu di Nice?",
        "mnemonic": "'Salut' dan 'tu' selalu berjalan beriringan antar sahabat.",
        "speakText": "Salut Marc, tu as passé une bonne semaine à Nice ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "Tout à fait",
        "reading": "/tu.ta.fɛ/",
        "meaning": "Tepat sekali / Setuju sekali",
        "mnemonic": "Respons elegan dalam dialog maupun rapat resmi untuk membenarkan lawan bicara.",
        "speakText": "Tout à fait",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-020",
      "title": "Kesopanan Sapaan Resmi: vous vs tu",
      "formula": "vous + Verb (-ez) [Formal / Jamak]  •  tu + Verb (-s/-es) [Akrab Tunggal]",
      "formulaReading": "/vu/ vs /ty/ • /sil vu plɛ/",
      "explanation": "Bahasa Prancis membedakan ketat situasi sosial lewat 'tu' (akrab untuk teman sebaya, keluarga, anak kecil) dan 'vous' (resmi/sopan untuk orang asing, kasir, dosen, atasan, atau lebih dari satu orang).",
      "examples": [
        {
          "jp": "Bonjour Monsieur, est-ce que vous pouvez m’aider ?",
          "reading": "/vu pu.ve me.de/",
          "id": "Halo Pak, apakah Anda bisa membantu saya?"
        },
        {
          "jp": "Salut Paul, tu viens prendre un café avec nous ?",
          "reading": "/sa.ly pɔl ty vjɛ̃/",
          "id": "Hai Paul, kamu mau ikut minum kopi bersama kami?"
        }
      ]
    }
  },
  "fr-a1-u20-pola-utama": {
    "headline": "Memilih vous atau tu Sesuai Situasi",
    "subtitle": "Pahami rumus GP-FR-A1-020 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "On peut se tutoyer si vous êtes d’accord ?",
        "reading": "/ɔ̃ pø sə ty.twa.je/",
        "meaning": "Bolehkah kita saling menyapa memakai 'tu' jika Anda setuju?",
        "mnemonic": "tutoyer = menyapa pakai tu; vouvoyer = menyapa pakai vous.",
        "speakText": "On peut se tutoyer si vous êtes d’accord ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Excusez-moi de vous déranger, quelle heure est-il ?",
        "reading": "/ɛks.ky.ze mwa də vu de.ʁɑ̃.ʒe/",
        "meaning": "Maaf mengganggu Anda, jam berapa sekarang?",
        "mnemonic": "Ungkapan sopan tingkat A1 untuk menyela dengan anggun.",
        "speakText": "Excusez-moi de vous déranger, quelle heure est-il ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "Monsieur",
        "reading": "/mə.sjø/",
        "meaning": "Tuan / Bapak (sapaan hormat)",
        "mnemonic": "Ejaan unik M-o-n-s-i-e-u-r tetapi diucapkan persis /mə.sjø/! Selalu menyapa pria dewasa tanpa menyebut nama belakang.",
        "speakText": "Monsieur",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "Excusez-moi",
        "reading": "/ɛks.ky.ze mwa/",
        "meaning": "Permisi / Maaf menyela (resmi)",
        "mnemonic": "Dipakai saat menanyakan arah kepada orang asing atau menarik perhatian pelayan dengan sopan.",
        "speakText": "Excusez-moi",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-020",
      "title": "Kesopanan Sapaan Resmi: vous vs tu",
      "formula": "vous + Verb (-ez) [Formal / Jamak]  •  tu + Verb (-s/-es) [Akrab Tunggal]",
      "formulaReading": "/vu/ vs /ty/ • /sil vu plɛ/",
      "explanation": "Bahasa Prancis membedakan ketat situasi sosial lewat 'tu' (akrab untuk teman sebaya, keluarga, anak kecil) dan 'vous' (resmi/sopan untuk orang asing, kasir, dosen, atasan, atau lebih dari satu orang).",
      "examples": [
        {
          "jp": "Bonjour Monsieur, est-ce que vous pouvez m’aider ?",
          "reading": "/vu pu.ve me.de/",
          "id": "Halo Pak, apakah Anda bisa membantu saya?"
        },
        {
          "jp": "Salut Paul, tu viens prendre un café avec nous ?",
          "reading": "/sa.ly pɔl ty vjɛ̃/",
          "id": "Hai Paul, kamu mau ikut minum kopi bersama kami?"
        }
      ]
    }
  },
  "fr-a1-u20-pola-terapan": {
    "headline": "Memakai Sapaan Pembuka yang Tepat",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-020 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Je vous remercie infiniment pour votre accueil chaleureux.",
        "reading": "/ʒə vu ʁə.mɛʁ.si/",
        "meaning": "Saya berterima kasih sebesar-besarnya atas sambutan hangat Anda.",
        "mnemonic": "Kata benda 'accueil' bermakna penyambutan/keramahan.",
        "speakText": "Je vous remercie infiniment pour votre accueil chaleureux.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Bonne soirée à vous deux et à demain matin !",
        "reading": "/bɔn swa.ʁe a vu dø/",
        "meaning": "Selamat menikmati malam bagi kalian berdua dan sampai jumpa besok pagi!",
        "mnemonic": "Ingat: Bonjour (datang) -> Bonne journée (pulang); Bonsoir (datang) -> Bonne soirée (pulang).",
        "speakText": "Bonne soirée à vous deux et à demain matin !",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "Madame",
        "reading": "/ma.dam/",
        "meaning": "Nyonya / Ibu (sapaan hormat)",
        "mnemonic": "Di Prancis modern semua wanita dewasa disapa 'Madame', tidak memandang sudah menikah atau belum.",
        "speakText": "Madame",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Avec plaisir",
        "reading": "/a.vɛk plɛ.ziʁ/",
        "meaning": "Dengan senang hati",
        "mnemonic": "Cara ramah menjawab ajakan, undangan makan malam, maupun ucapan terima kasih.",
        "speakText": "Avec plaisir",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-020",
      "title": "Kesopanan Sapaan Resmi: vous vs tu",
      "formula": "vous + Verb (-ez) [Formal / Jamak]  •  tu + Verb (-s/-es) [Akrab Tunggal]",
      "formulaReading": "/vu/ vs /ty/ • /sil vu plɛ/",
      "explanation": "Bahasa Prancis membedakan ketat situasi sosial lewat 'tu' (akrab untuk teman sebaya, keluarga, anak kecil) dan 'vous' (resmi/sopan untuk orang asing, kasir, dosen, atasan, atau lebih dari satu orang).",
      "examples": [
        {
          "jp": "Bonjour Monsieur, est-ce que vous pouvez m’aider ?",
          "reading": "/vu pu.ve me.de/",
          "id": "Halo Pak, apakah Anda bisa membantu saya?"
        },
        {
          "jp": "Salut Paul, tu viens prendre un café avec nous ?",
          "reading": "/sa.ly pɔl ty vjɛ̃/",
          "id": "Hai Paul, kamu mau ikut minum kopi bersama kami?"
        }
      ]
    }
  },
  "fr-a1-u20-dengar-baca": {
    "headline": "Memahami Audio Percakapan Resmi & Santai",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Bonjour Madame, vous avez une table pour trois personnes ?",
        "reading": "/bɔ̃.ʒuʁ ma.dam vu.za.ve/",
        "meaning": "Selamat siang Bu, apakah Anda punya meja untuk tiga orang?",
        "mnemonic": "Memulai tanpa 'Bonjour' sering dianggap kurang sopan di Prancis!",
        "speakText": "Bonjour Madame, vous avez une table pour trois personnes ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Excusez-moi",
        "reading": "/ɛks.ky.ze mwa/",
        "meaning": "Permisi / Maaf menyela (resmi)",
        "mnemonic": "Dipakai saat menanyakan arah kepada orang asing atau menarik perhatian pelayan dengan sopan.",
        "speakText": "Excusez-moi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Je vous en prie",
        "reading": "/ʒə vu.zɑ̃ pʁi/",
        "meaning": "Sama-sama / Silakan (resmi)",
        "mnemonic": "Jawaban balasan sangat sopan atas ucapan 'Merci'; versi akrabnya kepada teman adalah 'De rien'.",
        "speakText": "Je vous en prie",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Madame",
        "reading": "/ma.dam/",
        "meaning": "Nyonya / Ibu (sapaan hormat)",
        "mnemonic": "Di Prancis modern semua wanita dewasa disapa 'Madame', tidak memandang sudah menikah atau belum.",
        "speakText": "Madame",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "Tout à fait",
        "reading": "/tu.ta.fɛ/",
        "meaning": "Tepat sekali / Setuju sekali",
        "mnemonic": "Respons elegan dalam dialog maupun rapat resmi untuk membenarkan lawan bicara.",
        "speakText": "Tout à fait",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-020",
      "title": "Kesopanan Sapaan Resmi: vous vs tu",
      "formula": "vous + Verb (-ez) [Formal / Jamak]  •  tu + Verb (-s/-es) [Akrab Tunggal]",
      "formulaReading": "/vu/ vs /ty/ • /sil vu plɛ/",
      "explanation": "Bahasa Prancis membedakan ketat situasi sosial lewat 'tu' (akrab untuk teman sebaya, keluarga, anak kecil) dan 'vous' (resmi/sopan untuk orang asing, kasir, dosen, atasan, atau lebih dari satu orang).",
      "examples": [
        {
          "jp": "Bonjour Monsieur, est-ce que vous pouvez m’aider ?",
          "reading": "/vu pu.ve me.de/",
          "id": "Halo Pak, apakah Anda bisa membantu saya?"
        },
        {
          "jp": "Salut Paul, tu viens prendre un café avec nous ?",
          "reading": "/sa.ly pɔl ty vjɛ̃/",
          "id": "Hai Paul, kamu mau ikut minum kopi bersama kami?"
        }
      ]
    }
  },
  "fr-a1-u20-bicara-rakit": {
    "headline": "Menghadapi Situasi Baru dengan Santun",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Sapaan Resmi vs Akrab di Masyarakat'.",
    "items": [
      {
        "symbol": "Bonjour Madame, vous avez une table pour trois personnes ?",
        "reading": "/bɔ̃.ʒuʁ ma.dam vu.za.ve/",
        "meaning": "Selamat siang Bu, apakah Anda punya meja untuk tiga orang?",
        "mnemonic": "Memulai tanpa 'Bonjour' sering dianggap kurang sopan di Prancis!",
        "speakText": "Bonjour Madame, vous avez une table pour trois personnes ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Pardon",
        "reading": "/paʁ.dɔ̃/",
        "meaning": "Maaf (sengaja/tidak sengaja menyenggol)",
        "mnemonic": "Pendek dan praktis di keramaian metro atau antrean saat lewat di depan orang lain.",
        "speakText": "Pardon",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Bonne soirée à vous deux et à demain matin !",
        "reading": "/bɔn swa.ʁe a vu dø/",
        "meaning": "Selamat menikmati malam bagi kalian berdua dan sampai jumpa besok pagi!",
        "mnemonic": "Ingat: Bonjour (datang) -> Bonne journée (pulang); Bonsoir (datang) -> Bonne soirée (pulang).",
        "speakText": "Bonne soirée à vous deux et à demain matin !",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "Monsieur",
        "reading": "/mə.sjø/",
        "meaning": "Tuan / Bapak (sapaan hormat)",
        "mnemonic": "Ejaan unik M-o-n-s-i-e-u-r tetapi diucapkan persis /mə.sjø/! Selalu menyapa pria dewasa tanpa menyebut nama belakang.",
        "speakText": "Monsieur",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Bonne journée",
        "reading": "/bɔn ʒuʁ.ne/",
        "meaning": "Semoga hari Anda menyenangkan",
        "mnemonic": "Salam perpisahan hangat sepanjang siang hari saat meninggalkan toko atau kantor pos.",
        "speakText": "Bonne journée",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-020",
      "title": "Kesopanan Sapaan Resmi: vous vs tu",
      "formula": "vous + Verb (-ez) [Formal / Jamak]  •  tu + Verb (-s/-es) [Akrab Tunggal]",
      "formulaReading": "/vu/ vs /ty/ • /sil vu plɛ/",
      "explanation": "Bahasa Prancis membedakan ketat situasi sosial lewat 'tu' (akrab untuk teman sebaya, keluarga, anak kecil) dan 'vous' (resmi/sopan untuk orang asing, kasir, dosen, atasan, atau lebih dari satu orang).",
      "examples": [
        {
          "jp": "Bonjour Monsieur, est-ce que vous pouvez m’aider ?",
          "reading": "/vu pu.ve me.de/",
          "id": "Halo Pak, apakah Anda bisa membantu saya?"
        },
        {
          "jp": "Salut Paul, tu viens prendre un café avec nous ?",
          "reading": "/sa.ly pɔl ty vjɛ̃/",
          "id": "Hai Paul, kamu mau ikut minum kopi bersama kami?"
        }
      ]
    }
  },
  "fr-a1-u21-kosakata-dasar": {
    "headline": "Mengenal Hobi Olahraga & Seni",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Olahraga, Musik, Hobi & Prakiraan Cuaca' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "fais du sport",
        "reading": "/fɛ dy spɔʁ/",
        "meaning": "berolahraga (je fais du sport)",
        "mnemonic": "Setiap kegiatan olahraga dan aktivitas fisik umum selalu memakai 'faire de' -> faire du sport, faire du vélo.",
        "speakText": "fais du sport",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de la natation",
        "reading": "/də la na.ta.sjɔ̃/",
        "meaning": "olahraga berenang",
        "mnemonic": "'natation' bergender feminin (akhiran -tion) -> faire de la natation.",
        "speakText": "de la natation",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "au football",
        "reading": "/o fut.bɔl/",
        "meaning": "bermain sepak bola",
        "mnemonic": "Permainan bola atau gim menggunakan aturan memakai 'jouer à' -> au football, au tennis, aux échecs!",
        "speakText": "au football",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Le samedi matin, je fais du vélo avec des amis.",
        "reading": "/ʒə fɛ dy ve.lo/",
        "meaning": "Pada Sabtu pagi, saya bersepeda bersama teman-teman.",
        "mnemonic": "Konjugasi faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font.",
        "speakText": "Le samedi matin, je fais du vélo avec des amis.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "du piano",
        "reading": "/dy pja.no/",
        "meaning": "bermain piano (alat musik)",
        "mnemonic": "Hati-hati! Memainkan alat musik memakai 'jouer de' (jouer du piano, de la guitare), bukan 'à'!",
        "speakText": "du piano",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-021",
      "title": "Kata Kerja faire (Membuat/Cuaca) & Hobi (du / à la)",
      "formula": "faire du/de la [Aktivitas/Olahraga]  •  jouer à la/au [Permainan]  •  Il fait beau/chaud",
      "formulaReading": "/ʒə fɛ dy spɔʁ/ • /il fɛ bo/",
      "explanation": "'faire' (melakukan/membuat) adalah kata kerja serbaguna untuk menceritakan hobi, olahraga, tugas rumah tangga, serta kondisi cuaca hari ini ('Il fait chaud / beau / froid').",
      "examples": [
        {
          "jp": "Le samedi matin, je fais du vélo ou de la natation.",
          "reading": "/ʒə fɛ dy ve.lo/",
          "id": "Pada Sabtu pagi, saya bersepeda atau berenang."
        },
        {
          "jp": "Aujourd’hui, il fait très beau et il fait vingt-cinq degrés.",
          "reading": "/il fɛ tʁɛ bo/",
          "id": "Hari ini, cuacanya sangat cerah dan suhunya 25 derajat."
        }
      ]
    }
  },
  "fr-a1-u21-kosakata-konteks": {
    "headline": "Menyebut Cuaca Cerah, Hujan & Dingin",
    "subtitle": "Perluas kosakata 'Olahraga, Musik, Hobi & Prakiraan Cuaca' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "il fait beau",
        "reading": "/il fɛ bo/",
        "meaning": "cuacanya cerah / bagus",
        "mnemonic": "Melaporkan kondisi cuaca secara umum memakai rumus baku 'il fait + kata sifat': il fait beau, il fait chaud.",
        "speakText": "il fait beau",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il pleut",
        "reading": "/il plø/",
        "meaning": "hari sedang hujan",
        "mnemonic": "Verba cuaca tak berorang yang unik dari 'pleuvoir': cukup katakan 'Il pleut !' tanpa benda.",
        "speakText": "il pleut",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la cuisine",
        "reading": "/la kɥi.zin/",
        "meaning": "memasak / dapur",
        "mnemonic": "Ungkapan 'faire la cuisine' artinya memasak makanan, sedangkan ruangan dapur disebut 'la cuisine'.",
        "speakText": "la cuisine",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Est-ce que vous jouez souvent aux jeux vidéo ?",
        "reading": "/vu ʒu.e su.vɑ̃ o ʒø vi.de.o/",
        "meaning": "Apakah Anda sering bermain gim video?",
        "mnemonic": "Ingat! 'jouer au/aux' = olahraga tim/gim; 'jouer du/de la' = alat musik!",
        "speakText": "Est-ce que vous jouez souvent aux jeux vidéo ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le printemps",
        "reading": "/lə pʁɛ̃.tɑ̃/",
        "meaning": "musim semi",
        "mnemonic": "Empat musim Prancis: le printemps (di + au -> au printemps!), l’été (en été), l’automne (en automne), l’hiver (en hiver).",
        "speakText": "le printemps",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-021",
      "title": "Kata Kerja faire (Membuat/Cuaca) & Hobi (du / à la)",
      "formula": "faire du/de la [Aktivitas/Olahraga]  •  jouer à la/au [Permainan]  •  Il fait beau/chaud",
      "formulaReading": "/ʒə fɛ dy spɔʁ/ • /il fɛ bo/",
      "explanation": "'faire' (melakukan/membuat) adalah kata kerja serbaguna untuk menceritakan hobi, olahraga, tugas rumah tangga, serta kondisi cuaca hari ini ('Il fait chaud / beau / froid').",
      "examples": [
        {
          "jp": "Le samedi matin, je fais du vélo ou de la natation.",
          "reading": "/ʒə fɛ dy ve.lo/",
          "id": "Pada Sabtu pagi, saya bersepeda atau berenang."
        },
        {
          "jp": "Aujourd’hui, il fait très beau et il fait vingt-cinq degrés.",
          "reading": "/il fɛ tʁɛ bo/",
          "id": "Hari ini, cuacanya sangat cerah dan suhunya 25 derajat."
        }
      ]
    }
  },
  "fr-a1-u21-pola-utama": {
    "headline": "Membedakan faire du dan jouer à",
    "subtitle": "Pahami rumus GP-FR-A1-021 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ma cousine joue de la guitare acoustique très bien.",
        "reading": "/ʒu də la ɡi.taʁ/",
        "meaning": "Sepupu perempuan saya bermain gitar akustik dengan sangat baik.",
        "mnemonic": "'de la musique', 'de la guitare', 'du violon'.",
        "speakText": "Ma cousine joue de la guitare acoustique très bien.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "En hiver, il fait très froid et parfois il neige à Lyon.",
        "reading": "/il fɛ tʁɛ fʁwa e il nɛʒ/",
        "meaning": "Pada musim dingin, udaranya sangat dingin dan terkadang turun salju di Lyon.",
        "mnemonic": "'il fait froid' = cuaca dingin; 'j’ai froid' = saya kedinginan!",
        "speakText": "En hiver, il fait très froid et parfois il neige à Lyon.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "fais du sport",
        "reading": "/fɛ dy spɔʁ/",
        "meaning": "berolahraga (je fais du sport)",
        "mnemonic": "Setiap kegiatan olahraga dan aktivitas fisik umum selalu memakai 'faire de' -> faire du sport, faire du vélo.",
        "speakText": "fais du sport",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "au football",
        "reading": "/o fut.bɔl/",
        "meaning": "bermain sepak bola",
        "mnemonic": "Permainan bola atau gim menggunakan aturan memakai 'jouer à' -> au football, au tennis, aux échecs!",
        "speakText": "au football",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-021",
      "title": "Kata Kerja faire (Membuat/Cuaca) & Hobi (du / à la)",
      "formula": "faire du/de la [Aktivitas/Olahraga]  •  jouer à la/au [Permainan]  •  Il fait beau/chaud",
      "formulaReading": "/ʒə fɛ dy spɔʁ/ • /il fɛ bo/",
      "explanation": "'faire' (melakukan/membuat) adalah kata kerja serbaguna untuk menceritakan hobi, olahraga, tugas rumah tangga, serta kondisi cuaca hari ini ('Il fait chaud / beau / froid').",
      "examples": [
        {
          "jp": "Le samedi matin, je fais du vélo ou de la natation.",
          "reading": "/ʒə fɛ dy ve.lo/",
          "id": "Pada Sabtu pagi, saya bersepeda atau berenang."
        },
        {
          "jp": "Aujourd’hui, il fait très beau et il fait vingt-cinq degrés.",
          "reading": "/il fɛ tʁɛ bo/",
          "id": "Hari ini, cuacanya sangat cerah dan suhunya 25 derajat."
        }
      ]
    }
  },
  "fr-a1-u21-pola-terapan": {
    "headline": "Membahas Alat Musik dengan jouer de",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-021 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Les étudiants font leurs courses au supermarché le soir.",
        "reading": "/fɔ̃ lœʁ kuʁs/",
        "meaning": "Para mahasiswa berbelanja kebutuhan sehari-hari di supermarket pada malam hari.",
        "mnemonic": "'faire les courses' = belanja bahan pangan harian.",
        "speakText": "Les étudiants font leurs courses au supermarché le soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Qu’est-ce que vous faites pendant vos loisirs ?",
        "reading": "/kɛs kə vu fɛt/",
        "meaning": "Apa yang Anda lakukan selama waktu luang Anda?",
        "mnemonic": "Tiga bentuk penting A1 yang tidak pakai -ez: vous êtes, vous faites, vous dites.",
        "speakText": "Qu’est-ce que vous faites pendant vos loisirs ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "de la natation",
        "reading": "/də la na.ta.sjɔ̃/",
        "meaning": "olahraga berenang",
        "mnemonic": "'natation' bergender feminin (akhiran -tion) -> faire de la natation.",
        "speakText": "de la natation",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il pleut",
        "reading": "/il plø/",
        "meaning": "hari sedang hujan",
        "mnemonic": "Verba cuaca tak berorang yang unik dari 'pleuvoir': cukup katakan 'Il pleut !' tanpa benda.",
        "speakText": "il pleut",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-021",
      "title": "Kata Kerja faire (Membuat/Cuaca) & Hobi (du / à la)",
      "formula": "faire du/de la [Aktivitas/Olahraga]  •  jouer à la/au [Permainan]  •  Il fait beau/chaud",
      "formulaReading": "/ʒə fɛ dy spɔʁ/ • /il fɛ bo/",
      "explanation": "'faire' (melakukan/membuat) adalah kata kerja serbaguna untuk menceritakan hobi, olahraga, tugas rumah tangga, serta kondisi cuaca hari ini ('Il fait chaud / beau / froid').",
      "examples": [
        {
          "jp": "Le samedi matin, je fais du vélo ou de la natation.",
          "reading": "/ʒə fɛ dy ve.lo/",
          "id": "Pada Sabtu pagi, saya bersepeda atau berenang."
        },
        {
          "jp": "Aujourd’hui, il fait très beau et il fait vingt-cinq degrés.",
          "reading": "/il fɛ tʁɛ bo/",
          "id": "Hari ini, cuacanya sangat cerah dan suhunya 25 derajat."
        }
      ]
    }
  },
  "fr-a1-u21-dengar-baca": {
    "headline": "Pahami Laporan Cuaca & Rencana Harian",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Le samedi matin, je fais du vélo avec des amis.",
        "reading": "/ʒə fɛ dy ve.lo/",
        "meaning": "Pada Sabtu pagi, saya bersepeda bersama teman-teman.",
        "mnemonic": "Konjugasi faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font.",
        "speakText": "Le samedi matin, je fais du vélo avec des amis.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au football",
        "reading": "/o fut.bɔl/",
        "meaning": "bermain sepak bola",
        "mnemonic": "Permainan bola atau gim menggunakan aturan memakai 'jouer à' -> au football, au tennis, aux échecs!",
        "speakText": "au football",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il fait beau",
        "reading": "/il fɛ bo/",
        "meaning": "cuacanya cerah / bagus",
        "mnemonic": "Melaporkan kondisi cuaca secara umum memakai rumus baku 'il fait + kata sifat': il fait beau, il fait chaud.",
        "speakText": "il fait beau",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "de la natation",
        "reading": "/də la na.ta.sjɔ̃/",
        "meaning": "olahraga berenang",
        "mnemonic": "'natation' bergender feminin (akhiran -tion) -> faire de la natation.",
        "speakText": "de la natation",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le printemps",
        "reading": "/lə pʁɛ̃.tɑ̃/",
        "meaning": "musim semi",
        "mnemonic": "Empat musim Prancis: le printemps (di + au -> au printemps!), l’été (en été), l’automne (en automne), l’hiver (en hiver).",
        "speakText": "le printemps",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-021",
      "title": "Kata Kerja faire (Membuat/Cuaca) & Hobi (du / à la)",
      "formula": "faire du/de la [Aktivitas/Olahraga]  •  jouer à la/au [Permainan]  •  Il fait beau/chaud",
      "formulaReading": "/ʒə fɛ dy spɔʁ/ • /il fɛ bo/",
      "explanation": "'faire' (melakukan/membuat) adalah kata kerja serbaguna untuk menceritakan hobi, olahraga, tugas rumah tangga, serta kondisi cuaca hari ini ('Il fait chaud / beau / froid').",
      "examples": [
        {
          "jp": "Le samedi matin, je fais du vélo ou de la natation.",
          "reading": "/ʒə fɛ dy ve.lo/",
          "id": "Pada Sabtu pagi, saya bersepeda atau berenang."
        },
        {
          "jp": "Aujourd’hui, il fait très beau et il fait vingt-cinq degrés.",
          "reading": "/il fɛ tʁɛ bo/",
          "id": "Hari ini, cuacanya sangat cerah dan suhunya 25 derajat."
        }
      ]
    }
  },
  "fr-a1-u21-bicara-rakit": {
    "headline": "Bercerita tentang Hobi & Musim Favorit",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Olahraga, Musik, Hobi & Prakiraan Cuaca'.",
    "items": [
      {
        "symbol": "Le samedi matin, je fais du vélo avec des amis.",
        "reading": "/ʒə fɛ dy ve.lo/",
        "meaning": "Pada Sabtu pagi, saya bersepeda bersama teman-teman.",
        "mnemonic": "Konjugasi faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font.",
        "speakText": "Le samedi matin, je fais du vélo avec des amis.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "du piano",
        "reading": "/dy pja.no/",
        "meaning": "bermain piano (alat musik)",
        "mnemonic": "Hati-hati! Memainkan alat musik memakai 'jouer de' (jouer du piano, de la guitare), bukan 'à'!",
        "speakText": "du piano",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Qu’est-ce que vous faites pendant vos loisirs ?",
        "reading": "/kɛs kə vu fɛt/",
        "meaning": "Apa yang Anda lakukan selama waktu luang Anda?",
        "mnemonic": "Tiga bentuk penting A1 yang tidak pakai -ez: vous êtes, vous faites, vous dites.",
        "speakText": "Qu’est-ce que vous faites pendant vos loisirs ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "fais du sport",
        "reading": "/fɛ dy spɔʁ/",
        "meaning": "berolahraga (je fais du sport)",
        "mnemonic": "Setiap kegiatan olahraga dan aktivitas fisik umum selalu memakai 'faire de' -> faire du sport, faire du vélo.",
        "speakText": "fais du sport",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la cuisine",
        "reading": "/la kɥi.zin/",
        "meaning": "memasak / dapur",
        "mnemonic": "Ungkapan 'faire la cuisine' artinya memasak makanan, sedangkan ruangan dapur disebut 'la cuisine'.",
        "speakText": "la cuisine",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-021",
      "title": "Kata Kerja faire (Membuat/Cuaca) & Hobi (du / à la)",
      "formula": "faire du/de la [Aktivitas/Olahraga]  •  jouer à la/au [Permainan]  •  Il fait beau/chaud",
      "formulaReading": "/ʒə fɛ dy spɔʁ/ • /il fɛ bo/",
      "explanation": "'faire' (melakukan/membuat) adalah kata kerja serbaguna untuk menceritakan hobi, olahraga, tugas rumah tangga, serta kondisi cuaca hari ini ('Il fait chaud / beau / froid').",
      "examples": [
        {
          "jp": "Le samedi matin, je fais du vélo ou de la natation.",
          "reading": "/ʒə fɛ dy ve.lo/",
          "id": "Pada Sabtu pagi, saya bersepeda atau berenang."
        },
        {
          "jp": "Aujourd’hui, il fait très beau et il fait vingt-cinq degrés.",
          "reading": "/il fɛ tʁɛ bo/",
          "id": "Hari ini, cuacanya sangat cerah dan suhunya 25 derajat."
        }
      ]
    }
  },
  "fr-a1-u22-kosakata-dasar": {
    "headline": "Mengenal Keterangan Waktu Masa Depan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merencanakan Liburan & Agenda Dekat' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "ce week-end",
        "reading": "/sə wi.kɛnd/",
        "meaning": "akhir pekan ini",
        "mnemonic": "Kata serapan maskulin populer; selalu memicu penggunaan rencana masa depan dekat.",
        "speakText": "ce week-end",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la semaine prochaine",
        "reading": "/la sə.mɛn pʁɔ.ʃɛn/",
        "meaning": "minggu depan",
        "mnemonic": "'semaine' berjenis feminin -> menggunakan 'prochaine' (-e di akhir).",
        "speakText": "la semaine prochaine",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "bientôt",
        "reading": "/bjɛ̃.to/",
        "meaning": "segera / tidak lama lagi",
        "mnemonic": "Huruf 't' akhir dan tanda topi pada 'ô' membuat vokal terdengar bundar /bjɛ̃.to/.",
        "speakText": "bientôt",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce soir, je vais dîner dans un nouveau bistrot.",
        "reading": "/ʒə vɛ di.ne/",
        "meaning": "Malam ini, saya akan makan malam di sebuah bistro baru.",
        "mnemonic": "Rumus: Subjek + vais/vas/va/allons/allez/vont + Verba Dasar.",
        "speakText": "Ce soir, je vais dîner dans un nouveau bistrot.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "voyager",
        "reading": "/vwa.ja.ʒe/",
        "meaning": "melakukan perjalanan / berwisata",
        "mnemonic": "Gugus 'oy' diucapkan seperti 'wa-y' (/vwa.ja.ʒe/).",
        "speakText": "voyager",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-022",
      "title": "Rencana Masa Depan Dekat: aller + Kata Kerja Dasar",
      "formula": "Subjek + [vais / vas / va / allons / allez / vont] + Verb Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə vɛ paʁ.tiʁ/ • /nu.za.lɔ̃ vi.zi.te/",
      "explanation": "Untuk menceritakan rencana akhir pekan, jadwal besok, atau kejadian yang sebentar lagi berlangsung, gunakan Futur Proche: gabungkan 'aller' terkonjugasi dengan kata kerja bentuk dasar.",
      "examples": [
        {
          "jp": "Demain matin, je vais prendre le train pour Strasbourg.",
          "reading": "/ʒə vɛ pʁɑ̃dʁ lə tʁɛ̃/",
          "id": "Besok pagi, saya akan naik kereta menuju Strasbourg."
        },
        {
          "jp": "Nous allons déménager dans un appartement plus grand.",
          "reading": "/nu.za.lɔ̃ de.me.na.ʒe/",
          "id": "Kami akan pindah ke apartemen yang lebih besar."
        }
      ]
    }
  },
  "fr-a1-u22-kosakata-konteks": {
    "headline": "Membahas Rencana Liburan & Acara",
    "subtitle": "Perluas kosakata 'Merencanakan Liburan & Agenda Dekat' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "inviter",
        "reading": "/ɛ̃.vi.te/",
        "meaning": "mengundang",
        "mnemonic": "Pola standar: inviter quelqu’un à + acara / kata kerja dasar.",
        "speakText": "inviter",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "déménager",
        "reading": "/de.me.na.ʒe/",
        "meaning": "pindah rumah / apartemen",
        "mnemonic": "Kata sangat umum di DELF A1 saat membahas perubahan kota atau pekerjaan.",
        "speakText": "déménager",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "préparer",
        "reading": "/pʁe.pa.ʁe/",
        "meaning": "menyiapkan / mempersiapkan",
        "mnemonic": "Bisa dipakai untuk menyiapkan makan malam, koper perjalanan, maupun ujian bahasa.",
        "speakText": "préparer",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu vas prendre quel train pour aller à Marseille ?",
        "reading": "/ty va pʁɑ̃dʁ kɛl tʁɛ̃/",
        "meaning": "Kamu akan naik kereta yang mana untuk pergi ke Marseille?",
        "mnemonic": "Bentuk dasar tetap dipakai di belakang kata kerja bantu aller.",
        "speakText": "Tu vas prendre quel train pour aller à Marseille ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se reposer",
        "reading": "/sə ʁə.po.ze/",
        "meaning": "beristirahat",
        "mnemonic": "Saat masuk rumus rencana masa depan, 'se' tetap menyesuaikan subjek: je vais me reposer!",
        "speakText": "se reposer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-022",
      "title": "Rencana Masa Depan Dekat: aller + Kata Kerja Dasar",
      "formula": "Subjek + [vais / vas / va / allons / allez / vont] + Verb Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə vɛ paʁ.tiʁ/ • /nu.za.lɔ̃ vi.zi.te/",
      "explanation": "Untuk menceritakan rencana akhir pekan, jadwal besok, atau kejadian yang sebentar lagi berlangsung, gunakan Futur Proche: gabungkan 'aller' terkonjugasi dengan kata kerja bentuk dasar.",
      "examples": [
        {
          "jp": "Demain matin, je vais prendre le train pour Strasbourg.",
          "reading": "/ʒə vɛ pʁɑ̃dʁ lə tʁɛ̃/",
          "id": "Besok pagi, saya akan naik kereta menuju Strasbourg."
        },
        {
          "jp": "Nous allons déménager dans un appartement plus grand.",
          "reading": "/nu.za.lɔ̃ de.me.na.ʒe/",
          "id": "Kami akan pindah ke apartemen yang lebih besar."
        }
      ]
    }
  },
  "fr-a1-u22-pola-utama": {
    "headline": "Menyusun Kalimat dengan aller + Verba",
    "subtitle": "Pahami rumus GP-FR-A1-022 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Il ne va pas pleuvoir demain d’après la météo.",
        "reading": "/il nə va pɑ plø.vwaʁ/",
        "meaning": "Besok tidak akan hujan menurut prakiraan cuaca.",
        "mnemonic": "Posisi: Subjek + ne + aller + pas + Kata Kerja Dasar.",
        "speakText": "Il ne va pas pleuvoir demain d’après la météo.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous allons fêter la réussite de notre équipe samedi.",
        "reading": "/nu.za.lɔ̃ fe.te/",
        "meaning": "Kami akan merayakan keberhasilan tim kita pada hari Sabtu.",
        "mnemonic": "'fêter' berarti merayakan.",
        "speakText": "Nous allons fêter la réussite de notre équipe samedi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce week-end",
        "reading": "/sə wi.kɛnd/",
        "meaning": "akhir pekan ini",
        "mnemonic": "Kata serapan maskulin populer; selalu memicu penggunaan rencana masa depan dekat.",
        "speakText": "ce week-end",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "bientôt",
        "reading": "/bjɛ̃.to/",
        "meaning": "segera / tidak lama lagi",
        "mnemonic": "Huruf 't' akhir dan tanda topi pada 'ô' membuat vokal terdengar bundar /bjɛ̃.to/.",
        "speakText": "bientôt",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-022",
      "title": "Rencana Masa Depan Dekat: aller + Kata Kerja Dasar",
      "formula": "Subjek + [vais / vas / va / allons / allez / vont] + Verb Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə vɛ paʁ.tiʁ/ • /nu.za.lɔ̃ vi.zi.te/",
      "explanation": "Untuk menceritakan rencana akhir pekan, jadwal besok, atau kejadian yang sebentar lagi berlangsung, gunakan Futur Proche: gabungkan 'aller' terkonjugasi dengan kata kerja bentuk dasar.",
      "examples": [
        {
          "jp": "Demain matin, je vais prendre le train pour Strasbourg.",
          "reading": "/ʒə vɛ pʁɑ̃dʁ lə tʁɛ̃/",
          "id": "Besok pagi, saya akan naik kereta menuju Strasbourg."
        },
        {
          "jp": "Nous allons déménager dans un appartement plus grand.",
          "reading": "/nu.za.lɔ̃ de.me.na.ʒe/",
          "id": "Kami akan pindah ke apartemen yang lebih besar."
        }
      ]
    }
  },
  "fr-a1-u22-pola-terapan": {
    "headline": "Menyangkal Rencana dengan Posisi Tepat",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-022 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Qu’est-ce que vous allez faire pendant les vacances ?",
        "reading": "/vu.za.le fɛʁ/",
        "meaning": "Apa yang akan Anda lakukan selama masa liburan?",
        "mnemonic": "Ingat bunyi sambung /vu.za.le.fɛʁ/.",
        "speakText": "Qu’est-ce que vous allez faire pendant les vacances ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mes parents vont venir me rendre visite en octobre.",
        "reading": "/me pa.ʁɑ̃ vɔ̃ və.niʁ/",
        "meaning": "Orang tua saya akan datang menjenguk saya pada bulan Oktober.",
        "mnemonic": "Mengunjungi seseorang = rendre visite à + orang (bukan visiter orang!).",
        "speakText": "Mes parents vont venir me rendre visite en octobre.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la semaine prochaine",
        "reading": "/la sə.mɛn pʁɔ.ʃɛn/",
        "meaning": "minggu depan",
        "mnemonic": "'semaine' berjenis feminin -> menggunakan 'prochaine' (-e di akhir).",
        "speakText": "la semaine prochaine",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "déménager",
        "reading": "/de.me.na.ʒe/",
        "meaning": "pindah rumah / apartemen",
        "mnemonic": "Kata sangat umum di DELF A1 saat membahas perubahan kota atau pekerjaan.",
        "speakText": "déménager",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-022",
      "title": "Rencana Masa Depan Dekat: aller + Kata Kerja Dasar",
      "formula": "Subjek + [vais / vas / va / allons / allez / vont] + Verb Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə vɛ paʁ.tiʁ/ • /nu.za.lɔ̃ vi.zi.te/",
      "explanation": "Untuk menceritakan rencana akhir pekan, jadwal besok, atau kejadian yang sebentar lagi berlangsung, gunakan Futur Proche: gabungkan 'aller' terkonjugasi dengan kata kerja bentuk dasar.",
      "examples": [
        {
          "jp": "Demain matin, je vais prendre le train pour Strasbourg.",
          "reading": "/ʒə vɛ pʁɑ̃dʁ lə tʁɛ̃/",
          "id": "Besok pagi, saya akan naik kereta menuju Strasbourg."
        },
        {
          "jp": "Nous allons déménager dans un appartement plus grand.",
          "reading": "/nu.za.lɔ̃ de.me.na.ʒe/",
          "id": "Kami akan pindah ke apartemen yang lebih besar."
        }
      ]
    }
  },
  "fr-a1-u22-dengar-baca": {
    "headline": "Memahami Audio Agenda Akhir Pekan Sahabat",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce soir, je vais dîner dans un nouveau bistrot.",
        "reading": "/ʒə vɛ di.ne/",
        "meaning": "Malam ini, saya akan makan malam di sebuah bistro baru.",
        "mnemonic": "Rumus: Subjek + vais/vas/va/allons/allez/vont + Verba Dasar.",
        "speakText": "Ce soir, je vais dîner dans un nouveau bistrot.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "bientôt",
        "reading": "/bjɛ̃.to/",
        "meaning": "segera / tidak lama lagi",
        "mnemonic": "Huruf 't' akhir dan tanda topi pada 'ô' membuat vokal terdengar bundar /bjɛ̃.to/.",
        "speakText": "bientôt",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "inviter",
        "reading": "/ɛ̃.vi.te/",
        "meaning": "mengundang",
        "mnemonic": "Pola standar: inviter quelqu’un à + acara / kata kerja dasar.",
        "speakText": "inviter",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la semaine prochaine",
        "reading": "/la sə.mɛn pʁɔ.ʃɛn/",
        "meaning": "minggu depan",
        "mnemonic": "'semaine' berjenis feminin -> menggunakan 'prochaine' (-e di akhir).",
        "speakText": "la semaine prochaine",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se reposer",
        "reading": "/sə ʁə.po.ze/",
        "meaning": "beristirahat",
        "mnemonic": "Saat masuk rumus rencana masa depan, 'se' tetap menyesuaikan subjek: je vais me reposer!",
        "speakText": "se reposer",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-022",
      "title": "Rencana Masa Depan Dekat: aller + Kata Kerja Dasar",
      "formula": "Subjek + [vais / vas / va / allons / allez / vont] + Verb Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə vɛ paʁ.tiʁ/ • /nu.za.lɔ̃ vi.zi.te/",
      "explanation": "Untuk menceritakan rencana akhir pekan, jadwal besok, atau kejadian yang sebentar lagi berlangsung, gunakan Futur Proche: gabungkan 'aller' terkonjugasi dengan kata kerja bentuk dasar.",
      "examples": [
        {
          "jp": "Demain matin, je vais prendre le train pour Strasbourg.",
          "reading": "/ʒə vɛ pʁɑ̃dʁ lə tʁɛ̃/",
          "id": "Besok pagi, saya akan naik kereta menuju Strasbourg."
        },
        {
          "jp": "Nous allons déménager dans un appartement plus grand.",
          "reading": "/nu.za.lɔ̃ de.me.na.ʒe/",
          "id": "Kami akan pindah ke apartemen yang lebih besar."
        }
      ]
    }
  },
  "fr-a1-u22-bicara-rakit": {
    "headline": "Menceritakan Rencana Liburan Mendatang",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merencanakan Liburan & Agenda Dekat'.",
    "items": [
      {
        "symbol": "Ce soir, je vais dîner dans un nouveau bistrot.",
        "reading": "/ʒə vɛ di.ne/",
        "meaning": "Malam ini, saya akan makan malam di sebuah bistro baru.",
        "mnemonic": "Rumus: Subjek + vais/vas/va/allons/allez/vont + Verba Dasar.",
        "speakText": "Ce soir, je vais dîner dans un nouveau bistrot.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "voyager",
        "reading": "/vwa.ja.ʒe/",
        "meaning": "melakukan perjalanan / berwisata",
        "mnemonic": "Gugus 'oy' diucapkan seperti 'wa-y' (/vwa.ja.ʒe/).",
        "speakText": "voyager",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Mes parents vont venir me rendre visite en octobre.",
        "reading": "/me pa.ʁɑ̃ vɔ̃ və.niʁ/",
        "meaning": "Orang tua saya akan datang menjenguk saya pada bulan Oktober.",
        "mnemonic": "Mengunjungi seseorang = rendre visite à + orang (bukan visiter orang!).",
        "speakText": "Mes parents vont venir me rendre visite en octobre.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ce week-end",
        "reading": "/sə wi.kɛnd/",
        "meaning": "akhir pekan ini",
        "mnemonic": "Kata serapan maskulin populer; selalu memicu penggunaan rencana masa depan dekat.",
        "speakText": "ce week-end",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "préparer",
        "reading": "/pʁe.pa.ʁe/",
        "meaning": "menyiapkan / mempersiapkan",
        "mnemonic": "Bisa dipakai untuk menyiapkan makan malam, koper perjalanan, maupun ujian bahasa.",
        "speakText": "préparer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-022",
      "title": "Rencana Masa Depan Dekat: aller + Kata Kerja Dasar",
      "formula": "Subjek + [vais / vas / va / allons / allez / vont] + Verb Dasar (-er/-ir/-re)",
      "formulaReading": "/ʒə vɛ paʁ.tiʁ/ • /nu.za.lɔ̃ vi.zi.te/",
      "explanation": "Untuk menceritakan rencana akhir pekan, jadwal besok, atau kejadian yang sebentar lagi berlangsung, gunakan Futur Proche: gabungkan 'aller' terkonjugasi dengan kata kerja bentuk dasar.",
      "examples": [
        {
          "jp": "Demain matin, je vais prendre le train pour Strasbourg.",
          "reading": "/ʒə vɛ pʁɑ̃dʁ lə tʁɛ̃/",
          "id": "Besok pagi, saya akan naik kereta menuju Strasbourg."
        },
        {
          "jp": "Nous allons déménager dans un appartement plus grand.",
          "reading": "/nu.za.lɔ̃ de.me.na.ʒe/",
          "id": "Kami akan pindah ke apartemen yang lebih besar."
        }
      ]
    }
  },
  "fr-a1-u23-kosakata-dasar": {
    "headline": "Mengenal Arah Kanan, Kiri & Lurus",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Petunjuk Arah, Ajakan & Instruksi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "tout droit",
        "reading": "/tu dʁwa/",
        "meaning": "lurus terus ke depan",
        "mnemonic": "Huruf 't' pada tout dan 't' pada droit sama-sama senyap: /tu dʁwa/.",
        "speakText": "tout droit",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à gauche",
        "reading": "/a ɡoʃ/",
        "meaning": "di / ke sebelah kiri",
        "mnemonic": "Kata perintah standar: Tournez à gauche au feu rouge (Belok kiri di lampu merah).",
        "speakText": "à gauche",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à droite",
        "reading": "/a dʁwat/",
        "meaning": "di / ke sebelah kanan",
        "mnemonic": "Jangan lupa menambahkan huruf '-e' berbunyi /t/ di akhir kata 'droite'.",
        "speakText": "à droite",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Continuez tout droit jusqu’à la place centrale !",
        "reading": "/kɔ̃.ti.nɥe tu dʁwa/",
        "meaning": "Lanjutkan lurus terus sampai ke alun-alun pusat!",
        "mnemonic": "Tanpa subjek di depan, kata kerja langsung menjadi kalimat perintah sopan.",
        "speakText": "Continuez tout droit jusqu’à la place centrale !",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "traverser",
        "reading": "/tʁa.vɛʁ.se/",
        "meaning": "menyeberangi (jalan/jembatan)",
        "mnemonic": "Bertemu langsung dengan objek tanpa preposisi: traverser la place, traverser le pont.",
        "speakText": "traverser",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-023",
      "title": "Kalimat Perintah & Petunjuk Arah (Impératif)",
      "formula": "Bentuk Tu (tanpa -s untuk -er!)  •  Bentuk Vous (-ez)  •  Bentuk Nous (-ons = Ayo...)",
      "formulaReading": "/tuʁ.ne a dʁwat/ • /pʁə.nɔ̃ lə tʁɛ̃/",
      "explanation": "Gunakan kalimat perintah (tanpa menulis subjek tu/nous/vous!) untuk memberikan petunjuk arah di jalan, instruksi ujian DELF, saran sopan, atau mengajak teman melakukan kegiatan bersama.",
      "examples": [
        {
          "jp": "Prenez la deuxième rue à gauche, puis traversez le pont.",
          "reading": "/pʁə.ne la dø.zjɛm ʁy a ɡoʃ/",
          "id": "Ambil jalan kedua ke kiri, lalu seberangi jembatan itu."
        },
        {
          "jp": "Regarde ce panneau et écoute bien la consigne !",
          "reading": "/ʁə.ɡaʁd sə pa.no/",
          "id": "Lihat papan ini dan dengarkan instruksinya baik-baik!"
        }
      ]
    }
  },
  "fr-a1-u23-kosakata-konteks": {
    "headline": "Mengenal Penanda Jalan di Kota",
    "subtitle": "Perluas kosakata 'Petunjuk Arah, Ajakan & Instruksi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "le feu rouge",
        "reading": "/lə fø ʁuʒ/",
        "meaning": "lampu lalu lintas (merah)",
        "mnemonic": "Kata 'feu' (/fø/) bermakna api atau lampu lalu lintas; au feu rouge = di lampu merah.",
        "speakText": "le feu rouge",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "le carrefour",
        "reading": "/lə kaʁ.fuʁ/",
        "meaning": "persimpangan jalan / perempatan",
        "mnemonic": "Titik pertemuan jalan raya utama; sering disebut saat warga menjelaskan arah.",
        "speakText": "le carrefour",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "écoutez",
        "reading": "/e.ku.te/",
        "meaning": "dengarkanlah (instruksi resmi)",
        "mnemonic": "Kalimat perintah untuk orang asing/kelas memakai bentuk 'vous' tanpa menuliskan kata 'vous'!",
        "speakText": "écoutez",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tourne à gauche devant la poste et traverse la rue.",
        "reading": "/tuʁn a ɡoʃ/",
        "meaning": "Beloklah ke kiri di depan kantor pos dan seberangi jalan itu.",
        "mnemonic": "Hukum penting DELF A1: Parle ! Regarde ! Tourne ! (tanpa -s).",
        "speakText": "Tourne à gauche devant la poste et traverse la rue.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "allons-y",
        "reading": "/a.lɔ̃.zi/",
        "meaning": "ayo kita berangkat / mari mulai!",
        "mnemonic": "Ajakan seru dan praktis menggunakan bentuk 'nous' tanpa menulis subjek 'nous'.",
        "speakText": "allons-y",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-023",
      "title": "Kalimat Perintah & Petunjuk Arah (Impératif)",
      "formula": "Bentuk Tu (tanpa -s untuk -er!)  •  Bentuk Vous (-ez)  •  Bentuk Nous (-ons = Ayo...)",
      "formulaReading": "/tuʁ.ne a dʁwat/ • /pʁə.nɔ̃ lə tʁɛ̃/",
      "explanation": "Gunakan kalimat perintah (tanpa menulis subjek tu/nous/vous!) untuk memberikan petunjuk arah di jalan, instruksi ujian DELF, saran sopan, atau mengajak teman melakukan kegiatan bersama.",
      "examples": [
        {
          "jp": "Prenez la deuxième rue à gauche, puis traversez le pont.",
          "reading": "/pʁə.ne la dø.zjɛm ʁy a ɡoʃ/",
          "id": "Ambil jalan kedua ke kiri, lalu seberangi jembatan itu."
        },
        {
          "jp": "Regarde ce panneau et écoute bien la consigne !",
          "reading": "/ʁə.ɡaʁd sə pa.no/",
          "id": "Lihat papan ini dan dengarkan instruksinya baik-baik!"
        }
      ]
    }
  },
  "fr-a1-u23-pola-utama": {
    "headline": "Memberi Instruksi Tanpa Subjek",
    "subtitle": "Pahami rumus GP-FR-A1-023 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Prenons le métro ligne quatre pour aller plus vite.",
        "reading": "/pʁə.nɔ̃ lə me.tʁo/",
        "meaning": "Mari kita naik metro jalur empat supaya lebih cepat.",
        "mnemonic": "Ajakan inklusif A1: Prenons..., Allons..., Mangeons...!",
        "speakText": "Prenons le métro ligne quatre pour aller plus vite.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "N’oubliez pas de valider votre ticket dans le bus.",
        "reading": "/nu.bli.je pɑ də va.li.de/",
        "meaning": "Jangan lupa memvalidasi tiket Anda di dalam bus.",
        "mnemonic": "Di Prancis, tiket bus/tram wajib ditempel/dicetak saat naik!",
        "speakText": "N’oubliez pas de valider votre ticket dans le bus.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "tout droit",
        "reading": "/tu dʁwa/",
        "meaning": "lurus terus ke depan",
        "mnemonic": "Huruf 't' pada tout dan 't' pada droit sama-sama senyap: /tu dʁwa/.",
        "speakText": "tout droit",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "à droite",
        "reading": "/a dʁwat/",
        "meaning": "di / ke sebelah kanan",
        "mnemonic": "Jangan lupa menambahkan huruf '-e' berbunyi /t/ di akhir kata 'droite'.",
        "speakText": "à droite",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-023",
      "title": "Kalimat Perintah & Petunjuk Arah (Impératif)",
      "formula": "Bentuk Tu (tanpa -s untuk -er!)  •  Bentuk Vous (-ez)  •  Bentuk Nous (-ons = Ayo...)",
      "formulaReading": "/tuʁ.ne a dʁwat/ • /pʁə.nɔ̃ lə tʁɛ̃/",
      "explanation": "Gunakan kalimat perintah (tanpa menulis subjek tu/nous/vous!) untuk memberikan petunjuk arah di jalan, instruksi ujian DELF, saran sopan, atau mengajak teman melakukan kegiatan bersama.",
      "examples": [
        {
          "jp": "Prenez la deuxième rue à gauche, puis traversez le pont.",
          "reading": "/pʁə.ne la dø.zjɛm ʁy a ɡoʃ/",
          "id": "Ambil jalan kedua ke kiri, lalu seberangi jembatan itu."
        },
        {
          "jp": "Regarde ce panneau et écoute bien la consigne !",
          "reading": "/ʁə.ɡaʁd sə pa.no/",
          "id": "Lihat papan ini dan dengarkan instruksinya baik-baik!"
        }
      ]
    }
  },
  "fr-a1-u23-pola-terapan": {
    "headline": "Menghilangkan Huruf s pada Kata Kerja -er",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-023 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Regarde le plan sur ton téléphone avant de partir.",
        "reading": "/ʁə.ɡaʁd lə plɑ̃/",
        "meaning": "Lihatlah peta di ponselmu sebelum berangkat.",
        "mnemonic": "Untuk kata kerja selain -er (seperti 'prends', 'viens'), huruf -s tetap dipakai pada bentuk 'tu'!",
        "speakText": "Regarde le plan sur ton téléphone avant de partir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Soyez prudent en traversant le grand boulevard.",
        "reading": "/swa.je pʁy.dɑ̃/",
        "meaning": "Berhati-hatilah saat menyeberangi bulevar besar tersebut.",
        "mnemonic": "3 kata kerja dengan perintah unik: être (sois/soyez), avoir (aie/ayez), aller (va/allez).",
        "speakText": "Soyez prudent en traversant le grand boulevard.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à gauche",
        "reading": "/a ɡoʃ/",
        "meaning": "di / ke sebelah kiri",
        "mnemonic": "Kata perintah standar: Tournez à gauche au feu rouge (Belok kiri di lampu merah).",
        "speakText": "à gauche",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "le carrefour",
        "reading": "/lə kaʁ.fuʁ/",
        "meaning": "persimpangan jalan / perempatan",
        "mnemonic": "Titik pertemuan jalan raya utama; sering disebut saat warga menjelaskan arah.",
        "speakText": "le carrefour",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-023",
      "title": "Kalimat Perintah & Petunjuk Arah (Impératif)",
      "formula": "Bentuk Tu (tanpa -s untuk -er!)  •  Bentuk Vous (-ez)  •  Bentuk Nous (-ons = Ayo...)",
      "formulaReading": "/tuʁ.ne a dʁwat/ • /pʁə.nɔ̃ lə tʁɛ̃/",
      "explanation": "Gunakan kalimat perintah (tanpa menulis subjek tu/nous/vous!) untuk memberikan petunjuk arah di jalan, instruksi ujian DELF, saran sopan, atau mengajak teman melakukan kegiatan bersama.",
      "examples": [
        {
          "jp": "Prenez la deuxième rue à gauche, puis traversez le pont.",
          "reading": "/pʁə.ne la dø.zjɛm ʁy a ɡoʃ/",
          "id": "Ambil jalan kedua ke kiri, lalu seberangi jembatan itu."
        },
        {
          "jp": "Regarde ce panneau et écoute bien la consigne !",
          "reading": "/ʁə.ɡaʁd sə pa.no/",
          "id": "Lihat papan ini dan dengarkan instruksinya baik-baik!"
        }
      ]
    }
  },
  "fr-a1-u23-dengar-baca": {
    "headline": "Memahami Audio Arahan Menuju Alun-Alun",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Continuez tout droit jusqu’à la place centrale !",
        "reading": "/kɔ̃.ti.nɥe tu dʁwa/",
        "meaning": "Lanjutkan lurus terus sampai ke alun-alun pusat!",
        "mnemonic": "Tanpa subjek di depan, kata kerja langsung menjadi kalimat perintah sopan.",
        "speakText": "Continuez tout droit jusqu’à la place centrale !",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à droite",
        "reading": "/a dʁwat/",
        "meaning": "di / ke sebelah kanan",
        "mnemonic": "Jangan lupa menambahkan huruf '-e' berbunyi /t/ di akhir kata 'droite'.",
        "speakText": "à droite",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "le feu rouge",
        "reading": "/lə fø ʁuʒ/",
        "meaning": "lampu lalu lintas (merah)",
        "mnemonic": "Kata 'feu' (/fø/) bermakna api atau lampu lalu lintas; au feu rouge = di lampu merah.",
        "speakText": "le feu rouge",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à gauche",
        "reading": "/a ɡoʃ/",
        "meaning": "di / ke sebelah kiri",
        "mnemonic": "Kata perintah standar: Tournez à gauche au feu rouge (Belok kiri di lampu merah).",
        "speakText": "à gauche",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "allons-y",
        "reading": "/a.lɔ̃.zi/",
        "meaning": "ayo kita berangkat / mari mulai!",
        "mnemonic": "Ajakan seru dan praktis menggunakan bentuk 'nous' tanpa menulis subjek 'nous'.",
        "speakText": "allons-y",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-023",
      "title": "Kalimat Perintah & Petunjuk Arah (Impératif)",
      "formula": "Bentuk Tu (tanpa -s untuk -er!)  •  Bentuk Vous (-ez)  •  Bentuk Nous (-ons = Ayo...)",
      "formulaReading": "/tuʁ.ne a dʁwat/ • /pʁə.nɔ̃ lə tʁɛ̃/",
      "explanation": "Gunakan kalimat perintah (tanpa menulis subjek tu/nous/vous!) untuk memberikan petunjuk arah di jalan, instruksi ujian DELF, saran sopan, atau mengajak teman melakukan kegiatan bersama.",
      "examples": [
        {
          "jp": "Prenez la deuxième rue à gauche, puis traversez le pont.",
          "reading": "/pʁə.ne la dø.zjɛm ʁy a ɡoʃ/",
          "id": "Ambil jalan kedua ke kiri, lalu seberangi jembatan itu."
        },
        {
          "jp": "Regarde ce panneau et écoute bien la consigne !",
          "reading": "/ʁə.ɡaʁd sə pa.no/",
          "id": "Lihat papan ini dan dengarkan instruksinya baik-baik!"
        }
      ]
    }
  },
  "fr-a1-u23-bicara-rakit": {
    "headline": "Memandu Wisatawan ke Lokasi Wisata",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Petunjuk Arah, Ajakan & Instruksi'.",
    "items": [
      {
        "symbol": "Continuez tout droit jusqu’à la place centrale !",
        "reading": "/kɔ̃.ti.nɥe tu dʁwa/",
        "meaning": "Lanjutkan lurus terus sampai ke alun-alun pusat!",
        "mnemonic": "Tanpa subjek di depan, kata kerja langsung menjadi kalimat perintah sopan.",
        "speakText": "Continuez tout droit jusqu’à la place centrale !",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "traverser",
        "reading": "/tʁa.vɛʁ.se/",
        "meaning": "menyeberangi (jalan/jembatan)",
        "mnemonic": "Bertemu langsung dengan objek tanpa preposisi: traverser la place, traverser le pont.",
        "speakText": "traverser",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Soyez prudent en traversant le grand boulevard.",
        "reading": "/swa.je pʁy.dɑ̃/",
        "meaning": "Berhati-hatilah saat menyeberangi bulevar besar tersebut.",
        "mnemonic": "3 kata kerja dengan perintah unik: être (sois/soyez), avoir (aie/ayez), aller (va/allez).",
        "speakText": "Soyez prudent en traversant le grand boulevard.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "tout droit",
        "reading": "/tu dʁwa/",
        "meaning": "lurus terus ke depan",
        "mnemonic": "Huruf 't' pada tout dan 't' pada droit sama-sama senyap: /tu dʁwa/.",
        "speakText": "tout droit",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "écoutez",
        "reading": "/e.ku.te/",
        "meaning": "dengarkanlah (instruksi resmi)",
        "mnemonic": "Kalimat perintah untuk orang asing/kelas memakai bentuk 'vous' tanpa menuliskan kata 'vous'!",
        "speakText": "écoutez",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-023",
      "title": "Kalimat Perintah & Petunjuk Arah (Impératif)",
      "formula": "Bentuk Tu (tanpa -s untuk -er!)  •  Bentuk Vous (-ez)  •  Bentuk Nous (-ons = Ayo...)",
      "formulaReading": "/tuʁ.ne a dʁwat/ • /pʁə.nɔ̃ lə tʁɛ̃/",
      "explanation": "Gunakan kalimat perintah (tanpa menulis subjek tu/nous/vous!) untuk memberikan petunjuk arah di jalan, instruksi ujian DELF, saran sopan, atau mengajak teman melakukan kegiatan bersama.",
      "examples": [
        {
          "jp": "Prenez la deuxième rue à gauche, puis traversez le pont.",
          "reading": "/pʁə.ne la dø.zjɛm ʁy a ɡoʃ/",
          "id": "Ambil jalan kedua ke kiri, lalu seberangi jembatan itu."
        },
        {
          "jp": "Regarde ce panneau et écoute bien la consigne !",
          "reading": "/ʁə.ɡaʁd sə pa.no/",
          "id": "Lihat papan ini dan dengarkan instruksinya baik-baik!"
        }
      ]
    }
  },
  "fr-a1-u24-kosakata-dasar": {
    "headline": "Mengungkapkan Tujuan Kerja & Studi",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menjelaskan Alasan & Tujuan Tindakan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "parce que",
        "reading": "/paʁs kə/",
        "meaning": "karena (+ subjek & kata kerja)",
        "mnemonic": "Hanya 'parce que' yang bisa diikuti kalimat lengkap (Subjek + Kata Kerja); menyingkat jadi parce qu’ di depan vokal.",
        "speakText": "parce que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pour",
        "reading": "/puʁ/",
        "meaning": "untuk / supaya (+ kata kerja dasar / benda)",
        "mnemonic": "Saat diikuti langsung oleh kata kerja dasar atau orang/benda tanpa kata kerja, gunakan 'pour'!",
        "speakText": "pour",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "car",
        "reading": "/kaʁ/",
        "meaning": "sebab / karena (lebih ringkas)",
        "mnemonic": "Sering dipakai di tengah kalimat tulisan (email/pesan) sebagai sinonim singkat 'parce que'.",
        "speakText": "car",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je reste à la maison parce que je suis malade.",
        "reading": "/paʁs kə ʒə sɥi ma.lad/",
        "meaning": "Saya tinggal di rumah karena saya sedang sakit.",
        "mnemonic": "'parce que' menjawab sebab dari situasi di klausa utama.",
        "speakText": "Je reste à la maison parce que je suis malade.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un rendez-vous",
        "reading": "/œ̃ ʁɑ̃.de.vu/",
        "meaning": "sebuah janji temu",
        "mnemonic": "Sangat umum bersama 'pour': J’ai un rendez-vous chez le médecin pour mon contrôle.",
        "speakText": "un rendez-vous",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-024",
      "title": "Menjawab Alasan & Tujuan: parce que vs pour + Infinitif",
      "formula": "[Aksi] + parce que + [Subjek + Kata Kerja]  |  [Aksi] + pour + [Verb Dasar / Benda]",
      "formulaReading": "/paʁ.skə/ • /puʁ/",
      "explanation": "Gunakan 'parce que' untuk menjelaskan SEBAB terjadinya sesuatu (diikuti kalimat penuh S+V), dan gunakan 'pour' untuk menyatakan TUJUAN atau kegunaan (diikuti kata benda atau kata kerja bentuk dasar).",
      "examples": [
        {
          "jp": "J’apprends le français parce que je veux étudier à Paris.",
          "reading": "/paʁ.skə ʒə vø/",
          "id": "Saya belajar bahasa Prancis karena saya ingin kuliah di Paris."
        },
        {
          "jp": "Je vais au marché pour acheter des légumes frais.",
          "reading": "/puʁ aʃ.te/",
          "id": "Saya pergi ke pasar untuk membeli sayuran segar."
        }
      ]
    }
  },
  "fr-a1-u24-kosakata-konteks": {
    "headline": "Menyatakan Alasan Kondisi Pribadi",
    "subtitle": "Perluas kosakata 'Menjelaskan Alasan & Tujuan Tindakan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "progresser",
        "reading": "/pʁɔ.ɡʁɛ.se/",
        "meaning": "maju / meningkat kemampuannya",
        "mnemonic": "Salah satu tujuan klasik belajar bahasa: pour progresser en français.",
        "speakText": "progresser",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "trouver un emploi",
        "reading": "/tʁu.ve œ̃.nɑ̃.plwa/",
        "meaning": "mendapatkan pekerjaan",
        "mnemonic": "Frasa praktis saat ujian wawancara DELF A1 atau menulis surat lamaran kerja dasar.",
        "speakText": "trouver un emploi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en retard",
        "reading": "/ɑ̃ ʁə.taʁ/",
        "meaning": "terlambat",
        "mnemonic": "Dipasangkan dengan 'être' (Je suis en retard!); lawannya 'en avance' (lebih awal).",
        "speakText": "en retard",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nous économisons de l’argent pour voyager en Europe.",
        "reading": "/puʁ vwa.ja.ʒe/",
        "meaning": "Kami menabung uang untuk berwisata ke Eropa.",
        "mnemonic": "Ingat rumus pendek: pour + kata kerja dasar = tujuan.",
        "speakText": "Nous économisons de l’argent pour voyager en Europe.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "alors",
        "reading": "/a.lɔʁ/",
        "meaning": "jadi / maka dari itu",
        "mnemonic": "Menghubungkan akibat sesudah alasan disebutkan; antonim alur dari 'parce que'.",
        "speakText": "alors",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-024",
      "title": "Menjawab Alasan & Tujuan: parce que vs pour + Infinitif",
      "formula": "[Aksi] + parce que + [Subjek + Kata Kerja]  |  [Aksi] + pour + [Verb Dasar / Benda]",
      "formulaReading": "/paʁ.skə/ • /puʁ/",
      "explanation": "Gunakan 'parce que' untuk menjelaskan SEBAB terjadinya sesuatu (diikuti kalimat penuh S+V), dan gunakan 'pour' untuk menyatakan TUJUAN atau kegunaan (diikuti kata benda atau kata kerja bentuk dasar).",
      "examples": [
        {
          "jp": "J’apprends le français parce que je veux étudier à Paris.",
          "reading": "/paʁ.skə ʒə vø/",
          "id": "Saya belajar bahasa Prancis karena saya ingin kuliah di Paris."
        },
        {
          "jp": "Je vais au marché pour acheter des légumes frais.",
          "reading": "/puʁ aʃ.te/",
          "id": "Saya pergi ke pasar untuk membeli sayuran segar."
        }
      ]
    }
  },
  "fr-a1-u24-pola-utama": {
    "headline": "Menghubungkan Kalimat dengan parce que",
    "subtitle": "Pahami rumus GP-FR-A1-024 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Elle met un gros pull parce qu’il fait très froid.",
        "reading": "/paʁs kil fɛ tʁɛ fʁwa/",
        "meaning": "Dia memakai sweter tebal karena cuaca sangat dingin.",
        "mnemonic": "Elision sama berlaku sebelum 'elle': parce qu’elle.",
        "speakText": "Elle met un gros pull parce qu’il fait très froid.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Voici une grande boîte pour ranger tes vieux cahiers.",
        "reading": "/puʁ ʁɑ̃.ʒe/",
        "meaning": "Ini sebuah kotak besar untuk merapikan buku-buku catatan lamamu.",
        "mnemonic": "Gunakan 'pour' diikuti kata kerja bentuk utuh berujung -er/-ir/-re.",
        "speakText": "Voici une grande boîte pour ranger tes vieux cahiers.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "parce que",
        "reading": "/paʁs kə/",
        "meaning": "karena (+ subjek & kata kerja)",
        "mnemonic": "Hanya 'parce que' yang bisa diikuti kalimat lengkap (Subjek + Kata Kerja); menyingkat jadi parce qu’ di depan vokal.",
        "speakText": "parce que",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "car",
        "reading": "/kaʁ/",
        "meaning": "sebab / karena (lebih ringkas)",
        "mnemonic": "Sering dipakai di tengah kalimat tulisan (email/pesan) sebagai sinonim singkat 'parce que'.",
        "speakText": "car",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-024",
      "title": "Menjawab Alasan & Tujuan: parce que vs pour + Infinitif",
      "formula": "[Aksi] + parce que + [Subjek + Kata Kerja]  |  [Aksi] + pour + [Verb Dasar / Benda]",
      "formulaReading": "/paʁ.skə/ • /puʁ/",
      "explanation": "Gunakan 'parce que' untuk menjelaskan SEBAB terjadinya sesuatu (diikuti kalimat penuh S+V), dan gunakan 'pour' untuk menyatakan TUJUAN atau kegunaan (diikuti kata benda atau kata kerja bentuk dasar).",
      "examples": [
        {
          "jp": "J’apprends le français parce que je veux étudier à Paris.",
          "reading": "/paʁ.skə ʒə vø/",
          "id": "Saya belajar bahasa Prancis karena saya ingin kuliah di Paris."
        },
        {
          "jp": "Je vais au marché pour acheter des légumes frais.",
          "reading": "/puʁ aʃ.te/",
          "id": "Saya pergi ke pasar untuk membeli sayuran segar."
        }
      ]
    }
  },
  "fr-a1-u24-pola-terapan": {
    "headline": "Memilih pour atau parce que Sesuai Pola",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-024 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ils achètent ce cadeau pour leur professeur de musique.",
        "reading": "/puʁ lœʁ pʁɔ.fɛ.sœʁ/",
        "meaning": "Mereka membeli hadiah ini untuk guru musik mereka.",
        "mnemonic": "'pour' + orang/benda = bagi / untuk.",
        "speakText": "Ils achètent ce cadeau pour leur professeur de musique.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Pourquoi tu ne sors pas ? — Parce qu’on attend un colis.",
        "reading": "/paʁs kɔ̃.na.tɑ̃/",
        "meaning": "Kenapa kamu tidak keluar? — Karena kami sedang menunggu sebuah paket.",
        "mnemonic": "Elision que + on -> qu’on.",
        "speakText": "Pourquoi tu ne sors pas ? — Parce qu’on attend un colis.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pour",
        "reading": "/puʁ/",
        "meaning": "untuk / supaya (+ kata kerja dasar / benda)",
        "mnemonic": "Saat diikuti langsung oleh kata kerja dasar atau orang/benda tanpa kata kerja, gunakan 'pour'!",
        "speakText": "pour",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "trouver un emploi",
        "reading": "/tʁu.ve œ̃.nɑ̃.plwa/",
        "meaning": "mendapatkan pekerjaan",
        "mnemonic": "Frasa praktis saat ujian wawancara DELF A1 atau menulis surat lamaran kerja dasar.",
        "speakText": "trouver un emploi",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-024",
      "title": "Menjawab Alasan & Tujuan: parce que vs pour + Infinitif",
      "formula": "[Aksi] + parce que + [Subjek + Kata Kerja]  |  [Aksi] + pour + [Verb Dasar / Benda]",
      "formulaReading": "/paʁ.skə/ • /puʁ/",
      "explanation": "Gunakan 'parce que' untuk menjelaskan SEBAB terjadinya sesuatu (diikuti kalimat penuh S+V), dan gunakan 'pour' untuk menyatakan TUJUAN atau kegunaan (diikuti kata benda atau kata kerja bentuk dasar).",
      "examples": [
        {
          "jp": "J’apprends le français parce que je veux étudier à Paris.",
          "reading": "/paʁ.skə ʒə vø/",
          "id": "Saya belajar bahasa Prancis karena saya ingin kuliah di Paris."
        },
        {
          "jp": "Je vais au marché pour acheter des légumes frais.",
          "reading": "/puʁ aʃ.te/",
          "id": "Saya pergi ke pasar untuk membeli sayuran segar."
        }
      ]
    }
  },
  "fr-a1-u24-dengar-baca": {
    "headline": "Memahami Audio Wawancara Motivasi Belajar",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je reste à la maison parce que je suis malade.",
        "reading": "/paʁs kə ʒə sɥi ma.lad/",
        "meaning": "Saya tinggal di rumah karena saya sedang sakit.",
        "mnemonic": "'parce que' menjawab sebab dari situasi di klausa utama.",
        "speakText": "Je reste à la maison parce que je suis malade.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "car",
        "reading": "/kaʁ/",
        "meaning": "sebab / karena (lebih ringkas)",
        "mnemonic": "Sering dipakai di tengah kalimat tulisan (email/pesan) sebagai sinonim singkat 'parce que'.",
        "speakText": "car",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "progresser",
        "reading": "/pʁɔ.ɡʁɛ.se/",
        "meaning": "maju / meningkat kemampuannya",
        "mnemonic": "Salah satu tujuan klasik belajar bahasa: pour progresser en français.",
        "speakText": "progresser",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pour",
        "reading": "/puʁ/",
        "meaning": "untuk / supaya (+ kata kerja dasar / benda)",
        "mnemonic": "Saat diikuti langsung oleh kata kerja dasar atau orang/benda tanpa kata kerja, gunakan 'pour'!",
        "speakText": "pour",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "alors",
        "reading": "/a.lɔʁ/",
        "meaning": "jadi / maka dari itu",
        "mnemonic": "Menghubungkan akibat sesudah alasan disebutkan; antonim alur dari 'parce que'.",
        "speakText": "alors",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-024",
      "title": "Menjawab Alasan & Tujuan: parce que vs pour + Infinitif",
      "formula": "[Aksi] + parce que + [Subjek + Kata Kerja]  |  [Aksi] + pour + [Verb Dasar / Benda]",
      "formulaReading": "/paʁ.skə/ • /puʁ/",
      "explanation": "Gunakan 'parce que' untuk menjelaskan SEBAB terjadinya sesuatu (diikuti kalimat penuh S+V), dan gunakan 'pour' untuk menyatakan TUJUAN atau kegunaan (diikuti kata benda atau kata kerja bentuk dasar).",
      "examples": [
        {
          "jp": "J’apprends le français parce que je veux étudier à Paris.",
          "reading": "/paʁ.skə ʒə vø/",
          "id": "Saya belajar bahasa Prancis karena saya ingin kuliah di Paris."
        },
        {
          "jp": "Je vais au marché pour acheter des légumes frais.",
          "reading": "/puʁ aʃ.te/",
          "id": "Saya pergi ke pasar untuk membeli sayuran segar."
        }
      ]
    }
  },
  "fr-a1-u24-bicara-rakit": {
    "headline": "Menceritakan Alasan Belajar Bahasa Prancis",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menjelaskan Alasan & Tujuan Tindakan'.",
    "items": [
      {
        "symbol": "Je reste à la maison parce que je suis malade.",
        "reading": "/paʁs kə ʒə sɥi ma.lad/",
        "meaning": "Saya tinggal di rumah karena saya sedang sakit.",
        "mnemonic": "'parce que' menjawab sebab dari situasi di klausa utama.",
        "speakText": "Je reste à la maison parce que je suis malade.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un rendez-vous",
        "reading": "/œ̃ ʁɑ̃.de.vu/",
        "meaning": "sebuah janji temu",
        "mnemonic": "Sangat umum bersama 'pour': J’ai un rendez-vous chez le médecin pour mon contrôle.",
        "speakText": "un rendez-vous",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Pourquoi tu ne sors pas ? — Parce qu’on attend un colis.",
        "reading": "/paʁs kɔ̃.na.tɑ̃/",
        "meaning": "Kenapa kamu tidak keluar? — Karena kami sedang menunggu sebuah paket.",
        "mnemonic": "Elision que + on -> qu’on.",
        "speakText": "Pourquoi tu ne sors pas ? — Parce qu’on attend un colis.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "parce que",
        "reading": "/paʁs kə/",
        "meaning": "karena (+ subjek & kata kerja)",
        "mnemonic": "Hanya 'parce que' yang bisa diikuti kalimat lengkap (Subjek + Kata Kerja); menyingkat jadi parce qu’ di depan vokal.",
        "speakText": "parce que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "en retard",
        "reading": "/ɑ̃ ʁə.taʁ/",
        "meaning": "terlambat",
        "mnemonic": "Dipasangkan dengan 'être' (Je suis en retard!); lawannya 'en avance' (lebih awal).",
        "speakText": "en retard",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-024",
      "title": "Menjawab Alasan & Tujuan: parce que vs pour + Infinitif",
      "formula": "[Aksi] + parce que + [Subjek + Kata Kerja]  |  [Aksi] + pour + [Verb Dasar / Benda]",
      "formulaReading": "/paʁ.skə/ • /puʁ/",
      "explanation": "Gunakan 'parce que' untuk menjelaskan SEBAB terjadinya sesuatu (diikuti kalimat penuh S+V), dan gunakan 'pour' untuk menyatakan TUJUAN atau kegunaan (diikuti kata benda atau kata kerja bentuk dasar).",
      "examples": [
        {
          "jp": "J’apprends le français parce que je veux étudier à Paris.",
          "reading": "/paʁ.skə ʒə vø/",
          "id": "Saya belajar bahasa Prancis karena saya ingin kuliah di Paris."
        },
        {
          "jp": "Je vais au marché pour acheter des légumes frais.",
          "reading": "/puʁ aʃ.te/",
          "id": "Saya pergi ke pasar untuk membeli sayuran segar."
        }
      ]
    }
  },
  "fr-a1-u25-kosakata-dasar": {
    "headline": "Mengenal Keterangan Waktu Lampau",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menceritakan Kejadian Kemarin & Minggu Lalu' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "hier",
        "reading": "/jɛʁ/",
        "meaning": "kemarin",
        "mnemonic": "Penanda waktu lampau nomor satu DELF A1; diucapkan satu suku kata /jɛʁ/ dengan 'h' bisu.",
        "speakText": "hier",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’ai mangé",
        "reading": "/ʒe mɑ̃.ʒe/",
        "meaning": "saya sudah makan",
        "mnemonic": "Semua verba -er membentuk ujung lampaunya dengan '-é' (/e/): manger -> mangé, parler -> parlé.",
        "speakText": "j’ai mangé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’ai fini",
        "reading": "/ʒe fi.ni/",
        "meaning": "saya sudah menyelesaikan",
        "mnemonic": "Verba berakhiran -ir beraturan seperti finir, choisir cukup membuang huruf -r: fini, choisi!",
        "speakText": "j’ai fini",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Hier matin, j’ai préparé un bon petit déjeuner.",
        "reading": "/jɛʁ ma.tɛ̃ ʒe pʁe.pa.ʁe/",
        "meaning": "Kemarin pagi, saya menyiapkan sarapan pagi yang lezat.",
        "mnemonic": "Selalu bedakan bentuk dasar '-er' dengan bentuk lampau '-é'!",
        "speakText": "Hier matin, j’ai préparé un bon petit déjeuner.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’ai pris",
        "reading": "/ʒe pʁi/",
        "meaning": "saya sudah mengambil / memesan / naik",
        "mnemonic": "Bentuk lampau khusus wajib hafal! prendre -> pris (huruf s akhir bisu: /pʁi/).",
        "speakText": "j’ai pris",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-025",
      "title": "Bercerita Lampau (Passé Composé) dengan Kata Bantu avoir",
      "formula": "Subjek + [ai / as / a / avons / avez / ont] + Participe Passé (-é / -i / -u / tak beraturan)",
      "formulaReading": "/ʒe paʁ.le/ • /nu.za.vɔ̃ vy/",
      "explanation": "Untuk menceritakan hal yang sudah selesai dilakukan kemarin atau minggu lalu (makan, bekerja, menonton, membeli), pasangkan kata bantu 'avoir' sekarang dengan bentuk participe passé kata kerjanya.",
      "examples": [
        {
          "jp": "Hier, j’ai travaillé au bureau et j’ai acheté du pain.",
          "reading": "/jɛʁ ʒe tʁa.va.je/",
          "id": "Kemarin, saya bekerja di kantor dan membeli roti."
        },
        {
          "jp": "Est-ce que vous avez vu le dernier film français ?",
          "reading": "/vu.za.ve vy/",
          "id": "Apakah Anda sudah menonton film Prancis terbaru?"
        }
      ]
    }
  },
  "fr-a1-u25-kosakata-konteks": {
    "headline": "Mengenal Bentuk Aktivitas yang Sudah Usai",
    "subtitle": "Perluas kosakata 'Menceritakan Kejadian Kemarin & Minggu Lalu' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "j’ai fait",
        "reading": "/ʒe fɛ/",
        "meaning": "saya sudah melakukan / membuat",
        "mnemonic": "Dari kata kerja 'faire' -> bentuk lampau 'fait' (/fɛ/).",
        "speakText": "j’ai fait",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’ai vu",
        "reading": "/ʒe vy/",
        "meaning": "saya sudah melihat / menonton",
        "mnemonic": "Pendek dan padat! Dari 'voir' menjadi 'vu' (/vy/).",
        "speakText": "j’ai vu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la semaine dernière",
        "reading": "/la sə.mɛn dɛʁ.njɛʁ/",
        "meaning": "minggu lalu",
        "mnemonic": "Lawan dari 'la semaine prochaine'; bentuk maskulin untuk bulan/tahun adalah 'dernier' (le mois dernier).",
        "speakText": "la semaine dernière",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Est-ce que tu as déjà lu ce roman français ?",
        "reading": "/ty a de.ʒa ly/",
        "meaning": "Apakah kamu sudah pernah membaca novel Prancis ini?",
        "mnemonic": "Banyak verba -re/-oir berakhir bunyi /y/: lire->lu, voir->vu, boire->bu.",
        "speakText": "Est-ce que tu as déjà lu ce roman français ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’ai acheté",
        "reading": "/ʒe aʃ.te/",
        "meaning": "saya sudah membeli",
        "mnemonic": "Perhatian ejaan! Pada 'acheté', tidak ada aksen grave di tengah (berbeda dari 'j’achète').",
        "speakText": "j’ai acheté",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-025",
      "title": "Bercerita Lampau (Passé Composé) dengan Kata Bantu avoir",
      "formula": "Subjek + [ai / as / a / avons / avez / ont] + Participe Passé (-é / -i / -u / tak beraturan)",
      "formulaReading": "/ʒe paʁ.le/ • /nu.za.vɔ̃ vy/",
      "explanation": "Untuk menceritakan hal yang sudah selesai dilakukan kemarin atau minggu lalu (makan, bekerja, menonton, membeli), pasangkan kata bantu 'avoir' sekarang dengan bentuk participe passé kata kerjanya.",
      "examples": [
        {
          "jp": "Hier, j’ai travaillé au bureau et j’ai acheté du pain.",
          "reading": "/jɛʁ ʒe tʁa.va.je/",
          "id": "Kemarin, saya bekerja di kantor dan membeli roti."
        },
        {
          "jp": "Est-ce que vous avez vu le dernier film français ?",
          "reading": "/vu.za.ve vy/",
          "id": "Apakah Anda sudah menonton film Prancis terbaru?"
        }
      ]
    }
  },
  "fr-a1-u25-pola-utama": {
    "headline": "Merangkai Kejadian Kemarin dengan avoir",
    "subtitle": "Pahami rumus GP-FR-A1-025 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous avons pris beaucoup de photos pendant la promenade.",
        "reading": "/nu.za.vɔ̃ pʁi/",
        "meaning": "Kami mengambil banyak foto selama berjalan-jalan.",
        "mnemonic": "Bersama kata bantu 'avoir', bentuk lampau umumnya tetap sama untuk semua subjek!",
        "speakText": "Nous avons pris beaucoup de photos pendant la promenade.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous n’avez pas encore fini ce document important ?",
        "reading": "/vu na.ve pɑ.zɑ̃.kɔʁ fi.ni/",
        "meaning": "Apakah Anda belum juga menyelesaikan dokumen penting ini?",
        "mnemonic": "Urutan negatif: ne + avez + pas encore + fini.",
        "speakText": "Vous n’avez pas encore fini ce document important ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "hier",
        "reading": "/jɛʁ/",
        "meaning": "kemarin",
        "mnemonic": "Penanda waktu lampau nomor satu DELF A1; diucapkan satu suku kata /jɛʁ/ dengan 'h' bisu.",
        "speakText": "hier",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "j’ai fini",
        "reading": "/ʒe fi.ni/",
        "meaning": "saya sudah menyelesaikan",
        "mnemonic": "Verba berakhiran -ir beraturan seperti finir, choisir cukup membuang huruf -r: fini, choisi!",
        "speakText": "j’ai fini",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-025",
      "title": "Bercerita Lampau (Passé Composé) dengan Kata Bantu avoir",
      "formula": "Subjek + [ai / as / a / avons / avez / ont] + Participe Passé (-é / -i / -u / tak beraturan)",
      "formulaReading": "/ʒe paʁ.le/ • /nu.za.vɔ̃ vy/",
      "explanation": "Untuk menceritakan hal yang sudah selesai dilakukan kemarin atau minggu lalu (makan, bekerja, menonton, membeli), pasangkan kata bantu 'avoir' sekarang dengan bentuk participe passé kata kerjanya.",
      "examples": [
        {
          "jp": "Hier, j’ai travaillé au bureau et j’ai acheté du pain.",
          "reading": "/jɛʁ ʒe tʁa.va.je/",
          "id": "Kemarin, saya bekerja di kantor dan membeli roti."
        },
        {
          "jp": "Est-ce que vous avez vu le dernier film français ?",
          "reading": "/vu.za.ve vy/",
          "id": "Apakah Anda sudah menonton film Prancis terbaru?"
        }
      ]
    }
  },
  "fr-a1-u25-pola-terapan": {
    "headline": "Memasang Bentuk Lampau Khusus A1",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-025 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ils ont bu deux verres d’eau fraîche après le match.",
        "reading": "/il.zɔ̃ by/",
        "meaning": "Mereka meminum dua gelas air dingin sesudah pertandingan.",
        "mnemonic": "Hafalkan pasangan kilat: boire -> bu, vouloir -> voulu, pouvoir -> pu.",
        "speakText": "Ils ont bu deux verres d’eau fraîche après le match.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Elle a écrit un message clair à son professeur.",
        "reading": "/ɛ.la e.kʁi/",
        "meaning": "Dia menulis sebuah pesan yang jelas kepada gurunya.",
        "mnemonic": "Sama pola dengan 'dire' -> 'dit': Elle a dit merci.",
        "speakText": "Elle a écrit un message clair à son professeur.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’ai mangé",
        "reading": "/ʒe mɑ̃.ʒe/",
        "meaning": "saya sudah makan",
        "mnemonic": "Semua verba -er membentuk ujung lampaunya dengan '-é' (/e/): manger -> mangé, parler -> parlé.",
        "speakText": "j’ai mangé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’ai vu",
        "reading": "/ʒe vy/",
        "meaning": "saya sudah melihat / menonton",
        "mnemonic": "Pendek dan padat! Dari 'voir' menjadi 'vu' (/vy/).",
        "speakText": "j’ai vu",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-025",
      "title": "Bercerita Lampau (Passé Composé) dengan Kata Bantu avoir",
      "formula": "Subjek + [ai / as / a / avons / avez / ont] + Participe Passé (-é / -i / -u / tak beraturan)",
      "formulaReading": "/ʒe paʁ.le/ • /nu.za.vɔ̃ vy/",
      "explanation": "Untuk menceritakan hal yang sudah selesai dilakukan kemarin atau minggu lalu (makan, bekerja, menonton, membeli), pasangkan kata bantu 'avoir' sekarang dengan bentuk participe passé kata kerjanya.",
      "examples": [
        {
          "jp": "Hier, j’ai travaillé au bureau et j’ai acheté du pain.",
          "reading": "/jɛʁ ʒe tʁa.va.je/",
          "id": "Kemarin, saya bekerja di kantor dan membeli roti."
        },
        {
          "jp": "Est-ce que vous avez vu le dernier film français ?",
          "reading": "/vu.za.ve vy/",
          "id": "Apakah Anda sudah menonton film Prancis terbaru?"
        }
      ]
    }
  },
  "fr-a1-u25-dengar-baca": {
    "headline": "Memahami Audio Cerita Akhir Pekan Lalu",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Hier matin, j’ai préparé un bon petit déjeuner.",
        "reading": "/jɛʁ ma.tɛ̃ ʒe pʁe.pa.ʁe/",
        "meaning": "Kemarin pagi, saya menyiapkan sarapan pagi yang lezat.",
        "mnemonic": "Selalu bedakan bentuk dasar '-er' dengan bentuk lampau '-é'!",
        "speakText": "Hier matin, j’ai préparé un bon petit déjeuner.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’ai fini",
        "reading": "/ʒe fi.ni/",
        "meaning": "saya sudah menyelesaikan",
        "mnemonic": "Verba berakhiran -ir beraturan seperti finir, choisir cukup membuang huruf -r: fini, choisi!",
        "speakText": "j’ai fini",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’ai fait",
        "reading": "/ʒe fɛ/",
        "meaning": "saya sudah melakukan / membuat",
        "mnemonic": "Dari kata kerja 'faire' -> bentuk lampau 'fait' (/fɛ/).",
        "speakText": "j’ai fait",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "j’ai mangé",
        "reading": "/ʒe mɑ̃.ʒe/",
        "meaning": "saya sudah makan",
        "mnemonic": "Semua verba -er membentuk ujung lampaunya dengan '-é' (/e/): manger -> mangé, parler -> parlé.",
        "speakText": "j’ai mangé",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’ai acheté",
        "reading": "/ʒe aʃ.te/",
        "meaning": "saya sudah membeli",
        "mnemonic": "Perhatian ejaan! Pada 'acheté', tidak ada aksen grave di tengah (berbeda dari 'j’achète').",
        "speakText": "j’ai acheté",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-025",
      "title": "Bercerita Lampau (Passé Composé) dengan Kata Bantu avoir",
      "formula": "Subjek + [ai / as / a / avons / avez / ont] + Participe Passé (-é / -i / -u / tak beraturan)",
      "formulaReading": "/ʒe paʁ.le/ • /nu.za.vɔ̃ vy/",
      "explanation": "Untuk menceritakan hal yang sudah selesai dilakukan kemarin atau minggu lalu (makan, bekerja, menonton, membeli), pasangkan kata bantu 'avoir' sekarang dengan bentuk participe passé kata kerjanya.",
      "examples": [
        {
          "jp": "Hier, j’ai travaillé au bureau et j’ai acheté du pain.",
          "reading": "/jɛʁ ʒe tʁa.va.je/",
          "id": "Kemarin, saya bekerja di kantor dan membeli roti."
        },
        {
          "jp": "Est-ce que vous avez vu le dernier film français ?",
          "reading": "/vu.za.ve vy/",
          "id": "Apakah Anda sudah menonton film Prancis terbaru?"
        }
      ]
    }
  },
  "fr-a1-u25-bicara-rakit": {
    "headline": "Menceritakan Pengalaman Kemarin Sore",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menceritakan Kejadian Kemarin & Minggu Lalu'.",
    "items": [
      {
        "symbol": "Hier matin, j’ai préparé un bon petit déjeuner.",
        "reading": "/jɛʁ ma.tɛ̃ ʒe pʁe.pa.ʁe/",
        "meaning": "Kemarin pagi, saya menyiapkan sarapan pagi yang lezat.",
        "mnemonic": "Selalu bedakan bentuk dasar '-er' dengan bentuk lampau '-é'!",
        "speakText": "Hier matin, j’ai préparé un bon petit déjeuner.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’ai pris",
        "reading": "/ʒe pʁi/",
        "meaning": "saya sudah mengambil / memesan / naik",
        "mnemonic": "Bentuk lampau khusus wajib hafal! prendre -> pris (huruf s akhir bisu: /pʁi/).",
        "speakText": "j’ai pris",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Elle a écrit un message clair à son professeur.",
        "reading": "/ɛ.la e.kʁi/",
        "meaning": "Dia menulis sebuah pesan yang jelas kepada gurunya.",
        "mnemonic": "Sama pola dengan 'dire' -> 'dit': Elle a dit merci.",
        "speakText": "Elle a écrit un message clair à son professeur.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "hier",
        "reading": "/jɛʁ/",
        "meaning": "kemarin",
        "mnemonic": "Penanda waktu lampau nomor satu DELF A1; diucapkan satu suku kata /jɛʁ/ dengan 'h' bisu.",
        "speakText": "hier",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la semaine dernière",
        "reading": "/la sə.mɛn dɛʁ.njɛʁ/",
        "meaning": "minggu lalu",
        "mnemonic": "Lawan dari 'la semaine prochaine'; bentuk maskulin untuk bulan/tahun adalah 'dernier' (le mois dernier).",
        "speakText": "la semaine dernière",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-025",
      "title": "Bercerita Lampau (Passé Composé) dengan Kata Bantu avoir",
      "formula": "Subjek + [ai / as / a / avons / avez / ont] + Participe Passé (-é / -i / -u / tak beraturan)",
      "formulaReading": "/ʒe paʁ.le/ • /nu.za.vɔ̃ vy/",
      "explanation": "Untuk menceritakan hal yang sudah selesai dilakukan kemarin atau minggu lalu (makan, bekerja, menonton, membeli), pasangkan kata bantu 'avoir' sekarang dengan bentuk participe passé kata kerjanya.",
      "examples": [
        {
          "jp": "Hier, j’ai travaillé au bureau et j’ai acheté du pain.",
          "reading": "/jɛʁ ʒe tʁa.va.je/",
          "id": "Kemarin, saya bekerja di kantor dan membeli roti."
        },
        {
          "jp": "Est-ce que vous avez vu le dernier film français ?",
          "reading": "/vu.za.ve vy/",
          "id": "Apakah Anda sudah menonton film Prancis terbaru?"
        }
      ]
    }
  },
  "fr-a1-u26-kosakata-dasar": {
    "headline": "Mengenal Kata Kerja Gerak Utama",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menceritakan Perjalanan & Pergerakan Lalu' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "je suis allé",
        "reading": "/ʒə sɥi.za.le/",
        "meaning": "saya sudah pergi (ke)",
        "mnemonic": "Kata kerja 'aller' WAJIB memakai kata bantu 'être', bukan 'avoir'! Tambah 'e' jika pembicara perempuan: allée.",
        "speakText": "je suis allé",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "est arrivée",
        "reading": "/ɛ.ta.ʁi.ve/",
        "meaning": "dia (pr) sudah tiba",
        "mnemonic": "'arriver' memakai être! Karena subjeknya perempuan ('elle / ma tante'), bentuk lampau ditambah '-e' (arrivée).",
        "speakText": "est arrivée",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sont partis",
        "reading": "/sɔ̃ paʁ.ti/",
        "meaning": "mereka sudah berangkat",
        "mnemonic": "'partir' memakai être! Untuk kelompok pria/campuran ('mes frères'), bentuk lampau ditambah '-s' (partis).",
        "speakText": "sont partis",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nadia est allée à la pharmacie ce matin.",
        "reading": "/na.dja ɛ.ta.le/",
        "meaning": "Nadia sudah pergi ke apotek pagi tadi.",
        "mnemonic": "Bersama 'être', akhiran mengikuti subjek (+e feminin, +s jamak).",
        "speakText": "Nadia est allée à la pharmacie ce matin.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je suis resté",
        "reading": "/ʒə sɥi ʁɛs.te/",
        "meaning": "saya tinggal / menetap (lampau)",
        "mnemonic": "Unik! Meskipun tidak berpindah jauh, 'rester' (tetap tinggal) masuk keluarga être -> je suis resté!",
        "speakText": "je suis resté",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-026",
      "title": "Kejadian Lampau Gerakan & Refleksif dengan être",
      "formula": "Subjek + [suis / es / est / sommes / êtes / sont] + Participe Passé (+ e / s / es)",
      "formulaReading": "/ʒə sɥi.za.le/ • /ɛ.lɛ.ta.ʁi.ve/",
      "explanation": "Sebanyak 14 kata kerja perpindahan arah (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer, retourner) serta SEMUA verba refleksif memakai kata bantu 'être' di passé composé — dan ujungnya wajib cocok dengan gender & jumlah subjek!",
      "examples": [
        {
          "jp": "Hier, Marie est arrivée à Lyon à neuf heures.",
          "reading": "/ɛ.lɛ.ta.ʁi.ve/",
          "id": "Kemarin, Marie tiba di Lyon pukul sembilan."
        },
        {
          "jp": "Mes amis sont partis en vacances ce matin.",
          "reading": "/sɔ̃ paʁ.ti/",
          "id": "Teman-teman saya berangkat berlibur pagi ini."
        }
      ]
    }
  },
  "fr-a1-u26-kosakata-konteks": {
    "headline": "Menceritakan Perjalanan Masuk & Keluar",
    "subtitle": "Perluas kosakata 'Menceritakan Perjalanan & Pergerakan Lalu' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "sommes venus",
        "reading": "/sɔm və.ny/",
        "meaning": "kami sudah datang",
        "mnemonic": "'venir' menjadi 'venu' di bentuk lampau; bersama subjek jamak 'nous', tambah '-s' (venus).",
        "speakText": "sommes venus",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "est sortie",
        "reading": "/ɛ sɔʁ.ti/",
        "meaning": "dia (pr) sudah keluar",
        "mnemonic": "'sortir' memakai être saat tidak diikuti objek benda: Claire est sortie acheter du pain.",
        "speakText": "est sortie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "est née",
        "reading": "/ɛ ne/",
        "meaning": "dia (pr) dilahirkan",
        "mnemonic": "Dari kata kerja 'naître' -> bentuk lampau pendek 'né(e)'. Juga termasuk keluarga être!",
        "speakText": "est née",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Mes cousins sont venus chez nous dimanche dernier.",
        "reading": "/me ku.zɛ̃ sɔ̃ və.ny/",
        "meaning": "Sepupu-sepupu saya datang ke rumah kami Minggu lalu.",
        "mnemonic": "Bunyi 'venus' tetap /və.ny/; huruf -s hanya memengaruhi ejaan.",
        "speakText": "Mes cousins sont venus chez nous dimanche dernier.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "me suis levé",
        "reading": "/mə sɥi lə.ve/",
        "meaning": "saya bangun (lampau)",
        "mnemonic": "Semua kata kerja pronominal (me/te/se) otomatis selalu memakai 'être' saat lampau!",
        "speakText": "me suis levé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-026",
      "title": "Kejadian Lampau Gerakan & Refleksif dengan être",
      "formula": "Subjek + [suis / es / est / sommes / êtes / sont] + Participe Passé (+ e / s / es)",
      "formulaReading": "/ʒə sɥi.za.le/ • /ɛ.lɛ.ta.ʁi.ve/",
      "explanation": "Sebanyak 14 kata kerja perpindahan arah (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer, retourner) serta SEMUA verba refleksif memakai kata bantu 'être' di passé composé — dan ujungnya wajib cocok dengan gender & jumlah subjek!",
      "examples": [
        {
          "jp": "Hier, Marie est arrivée à Lyon à neuf heures.",
          "reading": "/ɛ.lɛ.ta.ʁi.ve/",
          "id": "Kemarin, Marie tiba di Lyon pukul sembilan."
        },
        {
          "jp": "Mes amis sont partis en vacances ce matin.",
          "reading": "/sɔ̃ paʁ.ti/",
          "id": "Teman-teman saya berangkat berlibur pagi ini."
        }
      ]
    }
  },
  "fr-a1-u26-pola-utama": {
    "headline": "Memilih Kata Bantu être dengan Tepat",
    "subtitle": "Pahami rumus GP-FR-A1-026 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous sommes descendus au deuxième arrêt de bus.",
        "reading": "/nu sɔm de.sɑ̃.dy/",
        "meaning": "Kami turun di halte bus kedua.",
        "mnemonic": "Pasangan gerak utama: monter/descendre, entrer/sortir, arriver/partir, aller/venir.",
        "speakText": "Nous sommes descendus au deuxième arrêt de bus.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Elles se sont promenées au jardin du Luxembourg.",
        "reading": "/ɛl sə sɔ̃ pʁɔm.ne/",
        "meaning": "Mereka (perempuan) berjalan-jalan di taman Luxembourg.",
        "mnemonic": "Urutan selalu: Subjek + kata ganti diri + être + Verba Lampau.",
        "speakText": "Elles se sont promenées au jardin du Luxembourg.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je suis allé",
        "reading": "/ʒə sɥi.za.le/",
        "meaning": "saya sudah pergi (ke)",
        "mnemonic": "Kata kerja 'aller' WAJIB memakai kata bantu 'être', bukan 'avoir'! Tambah 'e' jika pembicara perempuan: allée.",
        "speakText": "je suis allé",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "sont partis",
        "reading": "/sɔ̃ paʁ.ti/",
        "meaning": "mereka sudah berangkat",
        "mnemonic": "'partir' memakai être! Untuk kelompok pria/campuran ('mes frères'), bentuk lampau ditambah '-s' (partis).",
        "speakText": "sont partis",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-026",
      "title": "Kejadian Lampau Gerakan & Refleksif dengan être",
      "formula": "Subjek + [suis / es / est / sommes / êtes / sont] + Participe Passé (+ e / s / es)",
      "formulaReading": "/ʒə sɥi.za.le/ • /ɛ.lɛ.ta.ʁi.ve/",
      "explanation": "Sebanyak 14 kata kerja perpindahan arah (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer, retourner) serta SEMUA verba refleksif memakai kata bantu 'être' di passé composé — dan ujungnya wajib cocok dengan gender & jumlah subjek!",
      "examples": [
        {
          "jp": "Hier, Marie est arrivée à Lyon à neuf heures.",
          "reading": "/ɛ.lɛ.ta.ʁi.ve/",
          "id": "Kemarin, Marie tiba di Lyon pukul sembilan."
        },
        {
          "jp": "Mes amis sont partis en vacances ce matin.",
          "reading": "/sɔ̃ paʁ.ti/",
          "id": "Teman-teman saya berangkat berlibur pagi ini."
        }
      ]
    }
  },
  "fr-a1-u26-pola-terapan": {
    "headline": "Menyesuaikan Akhiran Gender & Jamak",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-026 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Paul n’est pas rentré tard hier soir.",
        "reading": "/pɔl nɛ pɑ ʁɑ̃.tʁe/",
        "meaning": "Paul tidak pulang terlambat kemarin malam.",
        "mnemonic": "'rentrer' berarti pulang kembali ke rumah/negara asal.",
        "speakText": "Paul n’est pas rentré tard hier soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Tu es monté dans le train juste avant la fermeture des portes ?",
        "reading": "/ty ɛ mɔ̃.te/",
        "meaning": "Apakah kamu naik ke dalam kereta tepat sebelum pintu ditutup?",
        "mnemonic": "Kata bantu être berpasangan dengan gerakan keluar-masuk dan naik-turun!",
        "speakText": "Tu es monté dans le train juste avant la fermeture des portes ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "est arrivée",
        "reading": "/ɛ.ta.ʁi.ve/",
        "meaning": "dia (pr) sudah tiba",
        "mnemonic": "'arriver' memakai être! Karena subjeknya perempuan ('elle / ma tante'), bentuk lampau ditambah '-e' (arrivée).",
        "speakText": "est arrivée",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "est sortie",
        "reading": "/ɛ sɔʁ.ti/",
        "meaning": "dia (pr) sudah keluar",
        "mnemonic": "'sortir' memakai être saat tidak diikuti objek benda: Claire est sortie acheter du pain.",
        "speakText": "est sortie",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-026",
      "title": "Kejadian Lampau Gerakan & Refleksif dengan être",
      "formula": "Subjek + [suis / es / est / sommes / êtes / sont] + Participe Passé (+ e / s / es)",
      "formulaReading": "/ʒə sɥi.za.le/ • /ɛ.lɛ.ta.ʁi.ve/",
      "explanation": "Sebanyak 14 kata kerja perpindahan arah (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer, retourner) serta SEMUA verba refleksif memakai kata bantu 'être' di passé composé — dan ujungnya wajib cocok dengan gender & jumlah subjek!",
      "examples": [
        {
          "jp": "Hier, Marie est arrivée à Lyon à neuf heures.",
          "reading": "/ɛ.lɛ.ta.ʁi.ve/",
          "id": "Kemarin, Marie tiba di Lyon pukul sembilan."
        },
        {
          "jp": "Mes amis sont partis en vacances ce matin.",
          "reading": "/sɔ̃ paʁ.ti/",
          "id": "Teman-teman saya berangkat berlibur pagi ini."
        }
      ]
    }
  },
  "fr-a1-u26-dengar-baca": {
    "headline": "Memahami Audio Kisah Liburan ke Pantai",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Nadia est allée à la pharmacie ce matin.",
        "reading": "/na.dja ɛ.ta.le/",
        "meaning": "Nadia sudah pergi ke apotek pagi tadi.",
        "mnemonic": "Bersama 'être', akhiran mengikuti subjek (+e feminin, +s jamak).",
        "speakText": "Nadia est allée à la pharmacie ce matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "sont partis",
        "reading": "/sɔ̃ paʁ.ti/",
        "meaning": "mereka sudah berangkat",
        "mnemonic": "'partir' memakai être! Untuk kelompok pria/campuran ('mes frères'), bentuk lampau ditambah '-s' (partis).",
        "speakText": "sont partis",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sommes venus",
        "reading": "/sɔm və.ny/",
        "meaning": "kami sudah datang",
        "mnemonic": "'venir' menjadi 'venu' di bentuk lampau; bersama subjek jamak 'nous', tambah '-s' (venus).",
        "speakText": "sommes venus",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "est arrivée",
        "reading": "/ɛ.ta.ʁi.ve/",
        "meaning": "dia (pr) sudah tiba",
        "mnemonic": "'arriver' memakai être! Karena subjeknya perempuan ('elle / ma tante'), bentuk lampau ditambah '-e' (arrivée).",
        "speakText": "est arrivée",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "me suis levé",
        "reading": "/mə sɥi lə.ve/",
        "meaning": "saya bangun (lampau)",
        "mnemonic": "Semua kata kerja pronominal (me/te/se) otomatis selalu memakai 'être' saat lampau!",
        "speakText": "me suis levé",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-026",
      "title": "Kejadian Lampau Gerakan & Refleksif dengan être",
      "formula": "Subjek + [suis / es / est / sommes / êtes / sont] + Participe Passé (+ e / s / es)",
      "formulaReading": "/ʒə sɥi.za.le/ • /ɛ.lɛ.ta.ʁi.ve/",
      "explanation": "Sebanyak 14 kata kerja perpindahan arah (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer, retourner) serta SEMUA verba refleksif memakai kata bantu 'être' di passé composé — dan ujungnya wajib cocok dengan gender & jumlah subjek!",
      "examples": [
        {
          "jp": "Hier, Marie est arrivée à Lyon à neuf heures.",
          "reading": "/ɛ.lɛ.ta.ʁi.ve/",
          "id": "Kemarin, Marie tiba di Lyon pukul sembilan."
        },
        {
          "jp": "Mes amis sont partis en vacances ce matin.",
          "reading": "/sɔ̃ paʁ.ti/",
          "id": "Teman-teman saya berangkat berlibur pagi ini."
        }
      ]
    }
  },
  "fr-a1-u26-bicara-rakit": {
    "headline": "Menceritakan Kunjungan ke Kota Lain",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menceritakan Perjalanan & Pergerakan Lalu'.",
    "items": [
      {
        "symbol": "Nadia est allée à la pharmacie ce matin.",
        "reading": "/na.dja ɛ.ta.le/",
        "meaning": "Nadia sudah pergi ke apotek pagi tadi.",
        "mnemonic": "Bersama 'être', akhiran mengikuti subjek (+e feminin, +s jamak).",
        "speakText": "Nadia est allée à la pharmacie ce matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je suis resté",
        "reading": "/ʒə sɥi ʁɛs.te/",
        "meaning": "saya tinggal / menetap (lampau)",
        "mnemonic": "Unik! Meskipun tidak berpindah jauh, 'rester' (tetap tinggal) masuk keluarga être -> je suis resté!",
        "speakText": "je suis resté",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Tu es monté dans le train juste avant la fermeture des portes ?",
        "reading": "/ty ɛ mɔ̃.te/",
        "meaning": "Apakah kamu naik ke dalam kereta tepat sebelum pintu ditutup?",
        "mnemonic": "Kata bantu être berpasangan dengan gerakan keluar-masuk dan naik-turun!",
        "speakText": "Tu es monté dans le train juste avant la fermeture des portes ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je suis allé",
        "reading": "/ʒə sɥi.za.le/",
        "meaning": "saya sudah pergi (ke)",
        "mnemonic": "Kata kerja 'aller' WAJIB memakai kata bantu 'être', bukan 'avoir'! Tambah 'e' jika pembicara perempuan: allée.",
        "speakText": "je suis allé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "est née",
        "reading": "/ɛ ne/",
        "meaning": "dia (pr) dilahirkan",
        "mnemonic": "Dari kata kerja 'naître' -> bentuk lampau pendek 'né(e)'. Juga termasuk keluarga être!",
        "speakText": "est née",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-026",
      "title": "Kejadian Lampau Gerakan & Refleksif dengan être",
      "formula": "Subjek + [suis / es / est / sommes / êtes / sont] + Participe Passé (+ e / s / es)",
      "formulaReading": "/ʒə sɥi.za.le/ • /ɛ.lɛ.ta.ʁi.ve/",
      "explanation": "Sebanyak 14 kata kerja perpindahan arah (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, passer, retourner) serta SEMUA verba refleksif memakai kata bantu 'être' di passé composé — dan ujungnya wajib cocok dengan gender & jumlah subjek!",
      "examples": [
        {
          "jp": "Hier, Marie est arrivée à Lyon à neuf heures.",
          "reading": "/ɛ.lɛ.ta.ʁi.ve/",
          "id": "Kemarin, Marie tiba di Lyon pukul sembilan."
        },
        {
          "jp": "Mes amis sont partis en vacances ce matin.",
          "reading": "/sɔ̃ paʁ.ti/",
          "id": "Teman-teman saya berangkat berlibur pagi ini."
        }
      ]
    }
  },
  "fr-a1-u27-kosakata-dasar": {
    "headline": "Mengenal Keahlian & Pengetahuan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Keahlian Diri vs Mengenal Orang & Tempat' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "savoir nager",
        "reading": "/sa.vwaʁ na.ʒe/",
        "meaning": "bisa / tahu cara berenang",
        "mnemonic": "Hanya 'savoir' yang bisa bertemu langsung kata kerja dasar (keahlian): je sais nager, il sait cuisiner.",
        "speakText": "Je sais nager",
        "speakMode": "example",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "connaître Paris",
        "reading": "/kɔ.nɛtʁ pa.ʁi/",
        "meaning": "mengenal kota Paris",
        "mnemonic": "Hanya 'connaître' yang bertemu langsung dengan nama kota, negara, atau orang!",
        "speakText": "connaître Paris",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je sais",
        "reading": "/ʒə sɛ/",
        "meaning": "saya tahu (fakta / informasi)",
        "mnemonic": "Bentuk tunggal 'je/tu/il' memakai vokal ai: je sais, tu sais, il sait (/sɛ/).",
        "speakText": "je sais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je sais parler trois langues et jouer du violon.",
        "reading": "/ʒə sɛ paʁ.le/",
        "meaning": "Saya bisa berbicara tiga bahasa dan bermain biola.",
        "mnemonic": "Jangan pernah memakai 'connaître' langsung di depan kata kerja!",
        "speakText": "Je sais parler trois langues et jouer du violon.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "nous savons",
        "reading": "/nu sa.vɔ̃/",
        "meaning": "kami tahu / bisa",
        "mnemonic": "Pada 'nous' dan 'vous', pangkalnya kembali memakai v: nous savons, vous savez.",
        "speakText": "nous savons",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-027",
      "title": "Membedakan Kata 'Tahu/Kenal': savoir vs connaître",
      "formula": "savoir + Infinitif / Kalimat (que...)  •  connaître + Orang / Tempat / Karya",
      "formulaReading": "/ʒə sɛ/ • /ʒə kɔ.nɛ/",
      "explanation": "Walaupun dalam bahasa Indonesia sama-sama diterjemahkan 'tahu' atau 'kenal', bahasa Prancis mewajibkan 'savoir' untuk keahlian dan informasi kalimat, sedangkan 'connaître' untuk mengenal orang, kota, dan tempat.",
      "examples": [
        {
          "jp": "Je sais parler un peu français, mais je ne sais pas cuisiner.",
          "reading": "/ʒə sɛ paʁ.le/",
          "id": "Saya bisa/tahu cara berbicara sedikit Prancis, tetapi saya tidak bisa memasak."
        },
        {
          "jp": "Est-ce que vous connaissez un bon restaurant dans ce quartier ?",
          "reading": "/vu kɔ.nɛ.se/",
          "id": "Apakah Anda tahu/mengenal restoran enak di lingkungan ini?"
        }
      ]
    }
  },
  "fr-a1-u27-kosakata-konteks": {
    "headline": "Membahas Tempat & Tokoh Terkenal",
    "subtitle": "Perluas kosakata 'Keahlian Diri vs Mengenal Orang & Tempat' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "je connais",
        "reading": "/ʒə kɔ.nɛ/",
        "meaning": "saya kenal / pernah mengunjungi",
        "mnemonic": "Dari 'connaître': huruf ^ tetap muncul sebelum t pada 'il connaît', lalu hilang pada 'je/tu connais'.",
        "speakText": "je connais",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "vous connaissez",
        "reading": "/vu kɔ.nɛ.se/",
        "meaning": "Anda mengenal / mengetahui",
        "mnemonic": "Bentuk jamak memakai dua huruf 's' (-ss-): nous connaissons, vous connaissez.",
        "speakText": "vous connaissez",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "cuisiner",
        "reading": "/kɥi.zi.ne/",
        "meaning": "memasak (keterampilan)",
        "mnemonic": "Keahlian memasak selalu memakai 'savoir': Est-ce que tu sais cuisiner ?",
        "speakText": "cuisiner",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu connais la directrice de cette école de langue ?",
        "reading": "/ty kɔ.nɛ la di.ʁɛk.tʁis/",
        "meaning": "Apakah kamu mengenal kepala sekolah bahasa ini?",
        "mnemonic": "connaître + Orang / Kota / Film / Lagu!",
        "speakText": "Tu connais la directrice de cette école de langue ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce quartier",
        "reading": "/sə kaʁ.tje/",
        "meaning": "kawasan / lingkungan kota ini",
        "mnemonic": "Objek tempat spesifik yang tidak butuh fakta kalimat, sehingga memakai 'connaître'!",
        "speakText": "ce quartier",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-027",
      "title": "Membedakan Kata 'Tahu/Kenal': savoir vs connaître",
      "formula": "savoir + Infinitif / Kalimat (que...)  •  connaître + Orang / Tempat / Karya",
      "formulaReading": "/ʒə sɛ/ • /ʒə kɔ.nɛ/",
      "explanation": "Walaupun dalam bahasa Indonesia sama-sama diterjemahkan 'tahu' atau 'kenal', bahasa Prancis mewajibkan 'savoir' untuk keahlian dan informasi kalimat, sedangkan 'connaître' untuk mengenal orang, kota, dan tempat.",
      "examples": [
        {
          "jp": "Je sais parler un peu français, mais je ne sais pas cuisiner.",
          "reading": "/ʒə sɛ paʁ.le/",
          "id": "Saya bisa/tahu cara berbicara sedikit Prancis, tetapi saya tidak bisa memasak."
        },
        {
          "jp": "Est-ce que vous connaissez un bon restaurant dans ce quartier ?",
          "reading": "/vu kɔ.nɛ.se/",
          "id": "Apakah Anda tahu/mengenal restoran enak di lingkungan ini?"
        }
      ]
    }
  },
  "fr-a1-u27-pola-utama": {
    "headline": "Memasang savoir untuk Keahlian & Fakta",
    "subtitle": "Pahami rumus GP-FR-A1-027 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Désolé, je ne sais pas où habite Monsieur Martin.",
        "reading": "/ʒə nə sɛ pɑ u a.bit/",
        "meaning": "Maaf, saya tidak tahu di mana Bapak Martin tinggal.",
        "mnemonic": "Ungkapan kunci A1: 'Je ne sais pas' (Saya tidak tahu)!",
        "speakText": "Désolé, je ne sais pas où habite Monsieur Martin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous connaissez le nouveau film avec Omar Sy ?",
        "reading": "/vu kɔ.nɛ.se lə nu.vo film/",
        "meaning": "Apakah Anda tahu/pernah menonton film baru bersama Omar Sy?",
        "mnemonic": "Perhatikan huruf double -ss- pada bentuk jamak connaître.",
        "speakText": "Vous connaissez le nouveau film avec Omar Sy ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "savoir nager",
        "reading": "/sa.vwaʁ na.ʒe/",
        "meaning": "bisa / tahu cara berenang",
        "mnemonic": "Hanya 'savoir' yang bisa bertemu langsung kata kerja dasar (keahlian): je sais nager, il sait cuisiner.",
        "speakText": "Je sais nager",
        "speakMode": "example",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je sais",
        "reading": "/ʒə sɛ/",
        "meaning": "saya tahu (fakta / informasi)",
        "mnemonic": "Bentuk tunggal 'je/tu/il' memakai vokal ai: je sais, tu sais, il sait (/sɛ/).",
        "speakText": "je sais",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-027",
      "title": "Membedakan Kata 'Tahu/Kenal': savoir vs connaître",
      "formula": "savoir + Infinitif / Kalimat (que...)  •  connaître + Orang / Tempat / Karya",
      "formulaReading": "/ʒə sɛ/ • /ʒə kɔ.nɛ/",
      "explanation": "Walaupun dalam bahasa Indonesia sama-sama diterjemahkan 'tahu' atau 'kenal', bahasa Prancis mewajibkan 'savoir' untuk keahlian dan informasi kalimat, sedangkan 'connaître' untuk mengenal orang, kota, dan tempat.",
      "examples": [
        {
          "jp": "Je sais parler un peu français, mais je ne sais pas cuisiner.",
          "reading": "/ʒə sɛ paʁ.le/",
          "id": "Saya bisa/tahu cara berbicara sedikit Prancis, tetapi saya tidak bisa memasak."
        },
        {
          "jp": "Est-ce que vous connaissez un bon restaurant dans ce quartier ?",
          "reading": "/vu kɔ.nɛ.se/",
          "id": "Apakah Anda tahu/mengenal restoran enak di lingkungan ini?"
        }
      ]
    }
  },
  "fr-a1-u27-pola-terapan": {
    "headline": "Mengenal Orang & Kota dengan connaître",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-027 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Mes collègues savent exactement quand le projet commence.",
        "reading": "/me kɔ.lɛɡ sav/",
        "meaning": "Rekan-rekan saya tahu persis kapan proyeknya dimulai.",
        "mnemonic": "Bandingkan: nous savons, vous savez, ils savent.",
        "speakText": "Mes collègues savent exactement quand le projet commence.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Oui, nous connaissons bien cette boulangerie traditionnelle.",
        "reading": "/nu kɔ.nɛ.sɔ̃/",
        "meaning": "Ya, kami mengenal baik toko roti tradisional ini.",
        "mnemonic": "Hanya satu orang/tempat sebagai objek langsung -> connaître.",
        "speakText": "Oui, nous connaissons bien cette boulangerie traditionnelle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "connaître Paris",
        "reading": "/kɔ.nɛtʁ pa.ʁi/",
        "meaning": "mengenal kota Paris",
        "mnemonic": "Hanya 'connaître' yang bertemu langsung dengan nama kota, negara, atau orang!",
        "speakText": "connaître Paris",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "vous connaissez",
        "reading": "/vu kɔ.nɛ.se/",
        "meaning": "Anda mengenal / mengetahui",
        "mnemonic": "Bentuk jamak memakai dua huruf 's' (-ss-): nous connaissons, vous connaissez.",
        "speakText": "vous connaissez",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-027",
      "title": "Membedakan Kata 'Tahu/Kenal': savoir vs connaître",
      "formula": "savoir + Infinitif / Kalimat (que...)  •  connaître + Orang / Tempat / Karya",
      "formulaReading": "/ʒə sɛ/ • /ʒə kɔ.nɛ/",
      "explanation": "Walaupun dalam bahasa Indonesia sama-sama diterjemahkan 'tahu' atau 'kenal', bahasa Prancis mewajibkan 'savoir' untuk keahlian dan informasi kalimat, sedangkan 'connaître' untuk mengenal orang, kota, dan tempat.",
      "examples": [
        {
          "jp": "Je sais parler un peu français, mais je ne sais pas cuisiner.",
          "reading": "/ʒə sɛ paʁ.le/",
          "id": "Saya bisa/tahu cara berbicara sedikit Prancis, tetapi saya tidak bisa memasak."
        },
        {
          "jp": "Est-ce que vous connaissez un bon restaurant dans ce quartier ?",
          "reading": "/vu kɔ.nɛ.se/",
          "id": "Apakah Anda tahu/mengenal restoran enak di lingkungan ini?"
        }
      ]
    }
  },
  "fr-a1-u27-dengar-baca": {
    "headline": "Memahami Audio Obrolan Pengalaman Kota",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je sais parler trois langues et jouer du violon.",
        "reading": "/ʒə sɛ paʁ.le/",
        "meaning": "Saya bisa berbicara tiga bahasa dan bermain biola.",
        "mnemonic": "Jangan pernah memakai 'connaître' langsung di depan kata kerja!",
        "speakText": "Je sais parler trois langues et jouer du violon.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je sais",
        "reading": "/ʒə sɛ/",
        "meaning": "saya tahu (fakta / informasi)",
        "mnemonic": "Bentuk tunggal 'je/tu/il' memakai vokal ai: je sais, tu sais, il sait (/sɛ/).",
        "speakText": "je sais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je connais",
        "reading": "/ʒə kɔ.nɛ/",
        "meaning": "saya kenal / pernah mengunjungi",
        "mnemonic": "Dari 'connaître': huruf ^ tetap muncul sebelum t pada 'il connaît', lalu hilang pada 'je/tu connais'.",
        "speakText": "je connais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "connaître Paris",
        "reading": "/kɔ.nɛtʁ pa.ʁi/",
        "meaning": "mengenal kota Paris",
        "mnemonic": "Hanya 'connaître' yang bertemu langsung dengan nama kota, negara, atau orang!",
        "speakText": "connaître Paris",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce quartier",
        "reading": "/sə kaʁ.tje/",
        "meaning": "kawasan / lingkungan kota ini",
        "mnemonic": "Objek tempat spesifik yang tidak butuh fakta kalimat, sehingga memakai 'connaître'!",
        "speakText": "ce quartier",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-027",
      "title": "Membedakan Kata 'Tahu/Kenal': savoir vs connaître",
      "formula": "savoir + Infinitif / Kalimat (que...)  •  connaître + Orang / Tempat / Karya",
      "formulaReading": "/ʒə sɛ/ • /ʒə kɔ.nɛ/",
      "explanation": "Walaupun dalam bahasa Indonesia sama-sama diterjemahkan 'tahu' atau 'kenal', bahasa Prancis mewajibkan 'savoir' untuk keahlian dan informasi kalimat, sedangkan 'connaître' untuk mengenal orang, kota, dan tempat.",
      "examples": [
        {
          "jp": "Je sais parler un peu français, mais je ne sais pas cuisiner.",
          "reading": "/ʒə sɛ paʁ.le/",
          "id": "Saya bisa/tahu cara berbicara sedikit Prancis, tetapi saya tidak bisa memasak."
        },
        {
          "jp": "Est-ce que vous connaissez un bon restaurant dans ce quartier ?",
          "reading": "/vu kɔ.nɛ.se/",
          "id": "Apakah Anda tahu/mengenal restoran enak di lingkungan ini?"
        }
      ]
    }
  },
  "fr-a1-u27-bicara-rakit": {
    "headline": "Memamerkan Keahlian & Tempat Favorit",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Keahlian Diri vs Mengenal Orang & Tempat'.",
    "items": [
      {
        "symbol": "Je sais parler trois langues et jouer du violon.",
        "reading": "/ʒə sɛ paʁ.le/",
        "meaning": "Saya bisa berbicara tiga bahasa dan bermain biola.",
        "mnemonic": "Jangan pernah memakai 'connaître' langsung di depan kata kerja!",
        "speakText": "Je sais parler trois langues et jouer du violon.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous savons",
        "reading": "/nu sa.vɔ̃/",
        "meaning": "kami tahu / bisa",
        "mnemonic": "Pada 'nous' dan 'vous', pangkalnya kembali memakai v: nous savons, vous savez.",
        "speakText": "nous savons",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Oui, nous connaissons bien cette boulangerie traditionnelle.",
        "reading": "/nu kɔ.nɛ.sɔ̃/",
        "meaning": "Ya, kami mengenal baik toko roti tradisional ini.",
        "mnemonic": "Hanya satu orang/tempat sebagai objek langsung -> connaître.",
        "speakText": "Oui, nous connaissons bien cette boulangerie traditionnelle.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "savoir nager",
        "reading": "/sa.vwaʁ na.ʒe/",
        "meaning": "bisa / tahu cara berenang",
        "mnemonic": "Hanya 'savoir' yang bisa bertemu langsung kata kerja dasar (keahlian): je sais nager, il sait cuisiner.",
        "speakText": "Je sais nager",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "cuisiner",
        "reading": "/kɥi.zi.ne/",
        "meaning": "memasak (keterampilan)",
        "mnemonic": "Keahlian memasak selalu memakai 'savoir': Est-ce que tu sais cuisiner ?",
        "speakText": "cuisiner",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-027",
      "title": "Membedakan Kata 'Tahu/Kenal': savoir vs connaître",
      "formula": "savoir + Infinitif / Kalimat (que...)  •  connaître + Orang / Tempat / Karya",
      "formulaReading": "/ʒə sɛ/ • /ʒə kɔ.nɛ/",
      "explanation": "Walaupun dalam bahasa Indonesia sama-sama diterjemahkan 'tahu' atau 'kenal', bahasa Prancis mewajibkan 'savoir' untuk keahlian dan informasi kalimat, sedangkan 'connaître' untuk mengenal orang, kota, dan tempat.",
      "examples": [
        {
          "jp": "Je sais parler un peu français, mais je ne sais pas cuisiner.",
          "reading": "/ʒə sɛ paʁ.le/",
          "id": "Saya bisa/tahu cara berbicara sedikit Prancis, tetapi saya tidak bisa memasak."
        },
        {
          "jp": "Est-ce que vous connaissez un bon restaurant dans ce quartier ?",
          "reading": "/vu kɔ.nɛ.se/",
          "id": "Apakah Anda tahu/mengenal restoran enak di lingkungan ini?"
        }
      ]
    }
  },
  "fr-a1-u28-kosakata-dasar": {
    "headline": "Mengenal Cara Mengenalkan Teman Baru",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Memperkenalkan Orang & Memberi Komentar' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "c’est",
        "reading": "/sɛ/",
        "meaning": "ini adalah / itu adalah (+ artikel / nama)",
        "mnemonic": "Dipakai setiap kali sesudahnya ada penentu (un, une, le, la, mon, ma) atau nama orang!",
        "speakText": "c’est",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ce sont",
        "reading": "/sə sɔ̃/",
        "meaning": "mereka adalah / ini adalah (jamak)",
        "mnemonic": "Bentuk jamak dari 'c’est' apabila memperkenalkan beberapa orang atau barang: Ce sont mes amis.",
        "speakText": "ce sont",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il est",
        "reading": "/i.lɛ/",
        "meaning": "dia (lk) adalah (+ sifat / profesi polos)",
        "mnemonic": "Begitu langsung bertemu kata sifat ('sympa, grand') atau profesi tanpa artikel ('ingénieur'), gunakan 'il est'!",
        "speakText": "il est",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici Nadine, c’est une collègue très compétente.",
        "reading": "/sɛ.tyn kɔ.lɛɡ/",
        "meaning": "Ini Nadine, dia adalah rekan kerja yang sangat kompeten.",
        "mnemonic": "Ingat pembeda mutlak: ada penentu (un/une/le/la/mon) -> c’est!",
        "speakText": "Voici Nadine, c’est une collègue très compétente.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "elle est",
        "reading": "/ɛ.lɛ/",
        "meaning": "dia (pr) adalah (+ sifat / profesi polos)",
        "mnemonic": "Gunakan langsung sebelum kewarganegaraan maupun profesi perempuan tanpa kata sandang: Elle est médecin.",
        "speakText": "elle est",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-028",
      "title": "Membedakan Penunjuk c’est vs il/elle est",
      "formula": "c’est / ce sont + [Artikel + Kata Benda / Nama]  •  il/elle est + [Sifat / Profesi Tanpa Artikel]",
      "formulaReading": "/sɛ.tœ̃/ vs /i.lɛ/",
      "explanation": "Keduanya sama-sama bisa berarti 'itu / dia adalah', namun pemakaiannya terpisah tegas: gunakan 'c’est' (atau jamak 'ce sont') bila diikuti artikel + kata benda/nama orang, dan gunakan 'il/elle est' bila diikuti kata sifat atau profesi murni.",
      "examples": [
        {
          "jp": "C’est un collègue très sympa. Il est ingénieur informatique.",
          "reading": "/sɛ.tœ̃ kɔ.lɛɡ/",
          "id": "Dia seorang rekan yang sangat baik. Dia insinyur informatika."
        },
        {
          "jp": "Regarde cette ville : c’est Lyon ! Elle est vraiment jolie.",
          "reading": "/sɛ ljɔ̃ ɛ.lɛ ʒɔ.li/",
          "id": "Lihat kota ini: itu Lyon! Kota itu benar-benar cantik."
        }
      ]
    }
  },
  "fr-a1-u28-kosakata-konteks": {
    "headline": "Memberi Pujian & Penilaian Situasi",
    "subtitle": "Perluas kosakata 'Memperkenalkan Orang & Memberi Komentar' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "c’est délicieux",
        "reading": "/sɛ de.li.sjø/",
        "meaning": "ini lezat sekali! (komentar umum)",
        "mnemonic": "Untuk memuji makanan, suasana, atau ide secara umum tanpa kata benda spesifik, pakai 'c’est + sifat maskulin'!",
        "speakText": "c’est délicieux",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "c’est dommage",
        "reading": "/sɛ dɔ.maʒ/",
        "meaning": "sayang sekali (ungkapan empati)",
        "mnemonic": "Respons alami ketika rencana batal, hujan turun, atau kabar kurang menggembirakan datang.",
        "speakText": "c’est dommage",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "formidable",
        "reading": "/fɔʁ.mi.dabl/",
        "meaning": "luar biasa / hebat",
        "mnemonic": "Tidak berubah bentuk antara maskulin maupun feminin; sangat antusias memuji ide/film/teman.",
        "speakText": "formidable",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Elle est comptable dans une grande entreprise à Paris.",
        "reading": "/ɛ.lɛ kɔ̃.tabl/",
        "meaning": "Dia seorang akuntan di sebuah perusahaan besar di Paris.",
        "mnemonic": "Bandingkan: Elle est comptable = C’est une comptable.",
        "speakText": "Elle est comptable dans une grande entreprise à Paris.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un voisin",
        "reading": "/œ̃ vwa.zɛ̃/",
        "meaning": "seorang tetangga (laki-laki)",
        "mnemonic": "Bentuk perempuannya 'une voisine' (/vwazin/); memperkenalkan tetangga memakai 'C’est un voisin'.",
        "speakText": "un voisin",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-028",
      "title": "Membedakan Penunjuk c’est vs il/elle est",
      "formula": "c’est / ce sont + [Artikel + Kata Benda / Nama]  •  il/elle est + [Sifat / Profesi Tanpa Artikel]",
      "formulaReading": "/sɛ.tœ̃/ vs /i.lɛ/",
      "explanation": "Keduanya sama-sama bisa berarti 'itu / dia adalah', namun pemakaiannya terpisah tegas: gunakan 'c’est' (atau jamak 'ce sont') bila diikuti artikel + kata benda/nama orang, dan gunakan 'il/elle est' bila diikuti kata sifat atau profesi murni.",
      "examples": [
        {
          "jp": "C’est un collègue très sympa. Il est ingénieur informatique.",
          "reading": "/sɛ.tœ̃ kɔ.lɛɡ/",
          "id": "Dia seorang rekan yang sangat baik. Dia insinyur informatika."
        },
        {
          "jp": "Regarde cette ville : c’est Lyon ! Elle est vraiment jolie.",
          "reading": "/sɛ ljɔ̃ ɛ.lɛ ʒɔ.li/",
          "id": "Lihat kota ini: itu Lyon! Kota itu benar-benar cantik."
        }
      ]
    }
  },
  "fr-a1-u28-pola-utama": {
    "headline": "Memasang c’est di Depan Benda & Nama",
    "subtitle": "Pahami rumus GP-FR-A1-028 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ce sont mes deux cousins qui habitent à Montréal.",
        "reading": "/sə sɔ̃ me dø ku.zɛ̃/",
        "meaning": "Mereka berdua adalah sepupu saya yang tinggal di Montreal.",
        "mnemonic": "'mes deux cousins' berpenentu ('mes'), sehingga pakai Ce sont.",
        "speakText": "Ce sont mes deux cousins qui habitent à Montréal.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "J’adore cette chanson, elle est vraiment belle.",
        "reading": "/ɛ.lɛ vʁɛ.mɑ̃ bɛl/",
        "meaning": "Saya suka sekali lagu ini, lagu ini sungguh indah.",
        "mnemonic": "Komentar benda spesifik: kata ganti benda (il/elle) + sifat.",
        "speakText": "J’adore cette chanson, elle est vraiment belle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "c’est",
        "reading": "/sɛ/",
        "meaning": "ini adalah / itu adalah (+ artikel / nama)",
        "mnemonic": "Dipakai setiap kali sesudahnya ada penentu (un, une, le, la, mon, ma) atau nama orang!",
        "speakText": "c’est",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "il est",
        "reading": "/i.lɛ/",
        "meaning": "dia (lk) adalah (+ sifat / profesi polos)",
        "mnemonic": "Begitu langsung bertemu kata sifat ('sympa, grand') atau profesi tanpa artikel ('ingénieur'), gunakan 'il est'!",
        "speakText": "il est",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-028",
      "title": "Membedakan Penunjuk c’est vs il/elle est",
      "formula": "c’est / ce sont + [Artikel + Kata Benda / Nama]  •  il/elle est + [Sifat / Profesi Tanpa Artikel]",
      "formulaReading": "/sɛ.tœ̃/ vs /i.lɛ/",
      "explanation": "Keduanya sama-sama bisa berarti 'itu / dia adalah', namun pemakaiannya terpisah tegas: gunakan 'c’est' (atau jamak 'ce sont') bila diikuti artikel + kata benda/nama orang, dan gunakan 'il/elle est' bila diikuti kata sifat atau profesi murni.",
      "examples": [
        {
          "jp": "C’est un collègue très sympa. Il est ingénieur informatique.",
          "reading": "/sɛ.tœ̃ kɔ.lɛɡ/",
          "id": "Dia seorang rekan yang sangat baik. Dia insinyur informatika."
        },
        {
          "jp": "Regarde cette ville : c’est Lyon ! Elle est vraiment jolie.",
          "reading": "/sɛ ljɔ̃ ɛ.lɛ ʒɔ.li/",
          "id": "Lihat kota ini: itu Lyon! Kota itu benar-benar cantik."
        }
      ]
    }
  },
  "fr-a1-u28-pola-terapan": {
    "headline": "Memasang il est untuk Sifat & Profesi",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-028 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Faire du vélo au bord du fleuve, c’est super agréable !",
        "reading": "/sɛ sy.pɛʁ a.ɡʁe.abl/",
        "meaning": "Bersepeda di tepi sungai, rasanya luar biasa menyenangkan!",
        "mnemonic": "Gagasan umum -> c’est génial / c’est intéressant / c’est facile.",
        "speakText": "Faire du vélo au bord du fleuve, c’est super agréable !",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Monsieur Dupont ? Oui, il est le directeur du centre.",
        "reading": "/i.lɛ lə di.ʁɛk.tœʁ/",
        "meaning": "Bapak Dupont? Ya, dialah direktur dari pusat ini.",
        "mnemonic": "Tanpa penentu -> il/elle est; dengan penentu -> c’est!",
        "speakText": "Monsieur Dupont ? Oui, il est le directeur du centre.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce sont",
        "reading": "/sə sɔ̃/",
        "meaning": "mereka adalah / ini adalah (jamak)",
        "mnemonic": "Bentuk jamak dari 'c’est' apabila memperkenalkan beberapa orang atau barang: Ce sont mes amis.",
        "speakText": "ce sont",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "c’est dommage",
        "reading": "/sɛ dɔ.maʒ/",
        "meaning": "sayang sekali (ungkapan empati)",
        "mnemonic": "Respons alami ketika rencana batal, hujan turun, atau kabar kurang menggembirakan datang.",
        "speakText": "c’est dommage",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-028",
      "title": "Membedakan Penunjuk c’est vs il/elle est",
      "formula": "c’est / ce sont + [Artikel + Kata Benda / Nama]  •  il/elle est + [Sifat / Profesi Tanpa Artikel]",
      "formulaReading": "/sɛ.tœ̃/ vs /i.lɛ/",
      "explanation": "Keduanya sama-sama bisa berarti 'itu / dia adalah', namun pemakaiannya terpisah tegas: gunakan 'c’est' (atau jamak 'ce sont') bila diikuti artikel + kata benda/nama orang, dan gunakan 'il/elle est' bila diikuti kata sifat atau profesi murni.",
      "examples": [
        {
          "jp": "C’est un collègue très sympa. Il est ingénieur informatique.",
          "reading": "/sɛ.tœ̃ kɔ.lɛɡ/",
          "id": "Dia seorang rekan yang sangat baik. Dia insinyur informatika."
        },
        {
          "jp": "Regarde cette ville : c’est Lyon ! Elle est vraiment jolie.",
          "reading": "/sɛ ljɔ̃ ɛ.lɛ ʒɔ.li/",
          "id": "Lihat kota ini: itu Lyon! Kota itu benar-benar cantik."
        }
      ]
    }
  },
  "fr-a1-u28-dengar-baca": {
    "headline": "Memahami Audio Perkenalan Rekan di Acara",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Voici Nadine, c’est une collègue très compétente.",
        "reading": "/sɛ.tyn kɔ.lɛɡ/",
        "meaning": "Ini Nadine, dia adalah rekan kerja yang sangat kompeten.",
        "mnemonic": "Ingat pembeda mutlak: ada penentu (un/une/le/la/mon) -> c’est!",
        "speakText": "Voici Nadine, c’est une collègue très compétente.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il est",
        "reading": "/i.lɛ/",
        "meaning": "dia (lk) adalah (+ sifat / profesi polos)",
        "mnemonic": "Begitu langsung bertemu kata sifat ('sympa, grand') atau profesi tanpa artikel ('ingénieur'), gunakan 'il est'!",
        "speakText": "il est",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "c’est délicieux",
        "reading": "/sɛ de.li.sjø/",
        "meaning": "ini lezat sekali! (komentar umum)",
        "mnemonic": "Untuk memuji makanan, suasana, atau ide secara umum tanpa kata benda spesifik, pakai 'c’est + sifat maskulin'!",
        "speakText": "c’est délicieux",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "ce sont",
        "reading": "/sə sɔ̃/",
        "meaning": "mereka adalah / ini adalah (jamak)",
        "mnemonic": "Bentuk jamak dari 'c’est' apabila memperkenalkan beberapa orang atau barang: Ce sont mes amis.",
        "speakText": "ce sont",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un voisin",
        "reading": "/œ̃ vwa.zɛ̃/",
        "meaning": "seorang tetangga (laki-laki)",
        "mnemonic": "Bentuk perempuannya 'une voisine' (/vwazin/); memperkenalkan tetangga memakai 'C’est un voisin'.",
        "speakText": "un voisin",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-028",
      "title": "Membedakan Penunjuk c’est vs il/elle est",
      "formula": "c’est / ce sont + [Artikel + Kata Benda / Nama]  •  il/elle est + [Sifat / Profesi Tanpa Artikel]",
      "formulaReading": "/sɛ.tœ̃/ vs /i.lɛ/",
      "explanation": "Keduanya sama-sama bisa berarti 'itu / dia adalah', namun pemakaiannya terpisah tegas: gunakan 'c’est' (atau jamak 'ce sont') bila diikuti artikel + kata benda/nama orang, dan gunakan 'il/elle est' bila diikuti kata sifat atau profesi murni.",
      "examples": [
        {
          "jp": "C’est un collègue très sympa. Il est ingénieur informatique.",
          "reading": "/sɛ.tœ̃ kɔ.lɛɡ/",
          "id": "Dia seorang rekan yang sangat baik. Dia insinyur informatika."
        },
        {
          "jp": "Regarde cette ville : c’est Lyon ! Elle est vraiment jolie.",
          "reading": "/sɛ ljɔ̃ ɛ.lɛ ʒɔ.li/",
          "id": "Lihat kota ini: itu Lyon! Kota itu benar-benar cantik."
        }
      ]
    }
  },
  "fr-a1-u28-bicara-rakit": {
    "headline": "Memperkenalkan Rekan & Memberi Kesan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Memperkenalkan Orang & Memberi Komentar'.",
    "items": [
      {
        "symbol": "Voici Nadine, c’est une collègue très compétente.",
        "reading": "/sɛ.tyn kɔ.lɛɡ/",
        "meaning": "Ini Nadine, dia adalah rekan kerja yang sangat kompeten.",
        "mnemonic": "Ingat pembeda mutlak: ada penentu (un/une/le/la/mon) -> c’est!",
        "speakText": "Voici Nadine, c’est une collègue très compétente.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "elle est",
        "reading": "/ɛ.lɛ/",
        "meaning": "dia (pr) adalah (+ sifat / profesi polos)",
        "mnemonic": "Gunakan langsung sebelum kewarganegaraan maupun profesi perempuan tanpa kata sandang: Elle est médecin.",
        "speakText": "elle est",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Monsieur Dupont ? Oui, il est le directeur du centre.",
        "reading": "/i.lɛ lə di.ʁɛk.tœʁ/",
        "meaning": "Bapak Dupont? Ya, dialah direktur dari pusat ini.",
        "mnemonic": "Tanpa penentu -> il/elle est; dengan penentu -> c’est!",
        "speakText": "Monsieur Dupont ? Oui, il est le directeur du centre.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "c’est",
        "reading": "/sɛ/",
        "meaning": "ini adalah / itu adalah (+ artikel / nama)",
        "mnemonic": "Dipakai setiap kali sesudahnya ada penentu (un, une, le, la, mon, ma) atau nama orang!",
        "speakText": "c’est",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "formidable",
        "reading": "/fɔʁ.mi.dabl/",
        "meaning": "luar biasa / hebat",
        "mnemonic": "Tidak berubah bentuk antara maskulin maupun feminin; sangat antusias memuji ide/film/teman.",
        "speakText": "formidable",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-028",
      "title": "Membedakan Penunjuk c’est vs il/elle est",
      "formula": "c’est / ce sont + [Artikel + Kata Benda / Nama]  •  il/elle est + [Sifat / Profesi Tanpa Artikel]",
      "formulaReading": "/sɛ.tœ̃/ vs /i.lɛ/",
      "explanation": "Keduanya sama-sama bisa berarti 'itu / dia adalah', namun pemakaiannya terpisah tegas: gunakan 'c’est' (atau jamak 'ce sont') bila diikuti artikel + kata benda/nama orang, dan gunakan 'il/elle est' bila diikuti kata sifat atau profesi murni.",
      "examples": [
        {
          "jp": "C’est un collègue très sympa. Il est ingénieur informatique.",
          "reading": "/sɛ.tœ̃ kɔ.lɛɡ/",
          "id": "Dia seorang rekan yang sangat baik. Dia insinyur informatika."
        },
        {
          "jp": "Regarde cette ville : c’est Lyon ! Elle est vraiment jolie.",
          "reading": "/sɛ ljɔ̃ ɛ.lɛ ʒɔ.li/",
          "id": "Lihat kota ini: itu Lyon! Kota itu benar-benar cantik."
        }
      ]
    }
  },
  "fr-a1-u29-kosakata-dasar": {
    "headline": "Mengenal Kata Ganti Ringkas Percakapan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merujuk Tempat & Jumlah Secara Alami' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "j’y vais",
        "reading": "/ʒi vɛ/",
        "meaning": "saya pergi ke sana",
        "mnemonic": "'y' (/i/) berdiri tepat sebelum kata kerja untuk mengganti seluruh frasa tempat: 'à Paris -> j’y vais'.",
        "speakText": "J’y vais",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’y suis",
        "reading": "/ʒi sɥi/",
        "meaning": "saya berada di sana",
        "mnemonic": "Tidak usah mengulang nama ruang atau kantor lagi: cukup ucapkan 'J’y suis !'.",
        "speakText": "j’y suis",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’en veux",
        "reading": "/ʒɑ̃ vø/",
        "meaning": "saya mau (barang itu) sebagian",
        "mnemonic": "'en' menggantikan benda yang didahului artikel partitif (du pain) atau jumlah (des pommes).",
        "speakText": "j’en veux",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vous allez souvent au marché le dimanche ? — Oui, j’y vais chaque semaine.",
        "reading": "/wi ʒi vɛ ʃak sə.mɛn/",
        "meaning": "Apakah Anda sering pergi ke pasar pada hari Minggu? — Ya, saya ke sana setiap minggu.",
        "mnemonic": "'y' menggantikan preposisi tempat (à, au, en, chez, dans...) + Tempat!",
        "speakText": "Vous allez souvent au marché le dimanche ? — Oui, j’y vais chaque semaine.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il y en a",
        "reading": "/i.ljɑ̃.na/",
        "meaning": "ada (barang tersebut)",
        "mnemonic": "Bentuk gabungan super sering diucapkan lokal: 'il y a + en' menjadi 'il y en a' (/i.ljɑ̃.na/)!",
        "speakText": "il y en a",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-029",
      "title": "Mengganti Tempat & Jumlah dengan Kata y & en Dasar",
      "formula": "Subjek + y + Verb [Pengganti 'di/ke tempat']  •  Subjek + en + Verb (+ Angka) [Pengganti benda/jumlah]",
      "formulaReading": "/ʒi vɛ/ • /ʒɑ̃ nɛ dø/",
      "explanation": "Agar tidak mengulang kata tempat atau kata benda makanan berulang kali dalam satu dialog, ganti lokasi dengan 'y' (ke sana / di sana) dan ganti benda berjumlah/partitif dengan 'en' — letakkan tepat SEBELUM kata kerja!",
      "examples": [
        {
          "jp": "Tu vas souvent au marché ? — Oui, j’y vais chaque samedi.",
          "reading": "/wi ʒi vɛ/",
          "id": "Kamu sering ke pasar? — Ya, saya pergi ke sana setiap Sabtu."
        },
        {
          "jp": "Vous avez des frères ? — Oui, j’en ai deux.",
          "reading": "/wi ʒɑ̃.nɛ dø/",
          "id": "Apakah Anda punya saudara laki-laki? — Ya, saya punya dua (orang)."
        }
      ]
    }
  },
  "fr-a1-u29-kosakata-konteks": {
    "headline": "Membalas Tanya Lokasi & Belanja",
    "subtitle": "Perluas kosakata 'Merujuk Tempat & Jumlah Secara Alami' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "j’en ai",
        "reading": "/ʒɑ̃.ne/",
        "meaning": "saya punya (benda itu)",
        "mnemonic": "Jika ada jumlah atau angka, angka tetap dipertahankan di belakang kalimat: J’en ai deux.",
        "speakText": "j’en ai",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "on y va",
        "reading": "/ɔ̃.ni va/",
        "meaning": "ayo kita ke sana / yuk jalan!",
        "mnemonic": "Salah satu frasa lisan paling terkenal di Prancis untuk mengajak berangkat bersama.",
        "speakText": "on y va",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "n’y va pas",
        "reading": "/ni va pɑ/",
        "meaning": "jangan pergi ke sana / tidak ke sana",
        "mnemonic": "Dalam bentuk negatif, 'ne' berdiri di depan 'y/en' dan 'pas' tetap di belakang verba!",
        "speakText": "n’y va pas",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu achètes des pommes ? — Oui, j’en achète six pour la tarte.",
        "reading": "/ʒɑ̃.na.ʃɛt sis/",
        "meaning": "Kamu beli apel? — Ya, saya membeli enam buah untuk membuat kue tar.",
        "mnemonic": "Saat ada jumlah pasti (un, deux, beaucoup, six), en mengganti bendanya saja.",
        "speakText": "Tu achètes des pommes ? — Oui, j’en achète six pour la tarte.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’en bois",
        "reading": "/ʒɑ̃ bwa/",
        "meaning": "saya minum (minuman itu)",
        "mnemonic": "Menggantikan minuman bermakna tak tentu seperti 'du thé', 'de l’eau', 'du café'.",
        "speakText": "j’en bois",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-029",
      "title": "Mengganti Tempat & Jumlah dengan Kata y & en Dasar",
      "formula": "Subjek + y + Verb [Pengganti 'di/ke tempat']  •  Subjek + en + Verb (+ Angka) [Pengganti benda/jumlah]",
      "formulaReading": "/ʒi vɛ/ • /ʒɑ̃ nɛ dø/",
      "explanation": "Agar tidak mengulang kata tempat atau kata benda makanan berulang kali dalam satu dialog, ganti lokasi dengan 'y' (ke sana / di sana) dan ganti benda berjumlah/partitif dengan 'en' — letakkan tepat SEBELUM kata kerja!",
      "examples": [
        {
          "jp": "Tu vas souvent au marché ? — Oui, j’y vais chaque samedi.",
          "reading": "/wi ʒi vɛ/",
          "id": "Kamu sering ke pasar? — Ya, saya pergi ke sana setiap Sabtu."
        },
        {
          "jp": "Vous avez des frères ? — Oui, j’en ai deux.",
          "reading": "/wi ʒɑ̃.nɛ dø/",
          "id": "Apakah Anda punya saudara laki-laki? — Ya, saya punya dua (orang)."
        }
      ]
    }
  },
  "fr-a1-u29-pola-utama": {
    "headline": "Mengganti Nama Tempat dengan y",
    "subtitle": "Pahami rumus GP-FR-A1-029 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous habitons à Nice depuis cinq ans et nous y sommes très heureux.",
        "reading": "/nu.zi sɔm/",
        "meaning": "Kami tinggal di Nice sejak lima tahun dan kami sangat bahagia di sana.",
        "mnemonic": "Tidak perlu mengulang 'à Nice' dua kali dalam satu percakapan!",
        "speakText": "Nous habitons à Nice depuis cinq ans et nous y sommes très heureux.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Tu veux un peu de sucre dans ton café ? — Non merci, je n’en prends pas.",
        "reading": "/ʒə nɑ̃ pʁɑ̃ pɑ/",
        "meaning": "Kamu mau sedikit gula di kopimu? — Tidak terima kasih, saya tidak memakainya.",
        "mnemonic": "Posisi selalu: ne/n’ + en + Verb + pas.",
        "speakText": "Tu veux un peu de sucre dans ton café ? — Non merci, je n’en prends pas.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’y vais",
        "reading": "/ʒi vɛ/",
        "meaning": "saya pergi ke sana",
        "mnemonic": "'y' (/i/) berdiri tepat sebelum kata kerja untuk mengganti seluruh frasa tempat: 'à Paris -> j’y vais'.",
        "speakText": "J’y vais",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "j’en veux",
        "reading": "/ʒɑ̃ vø/",
        "meaning": "saya mau (barang itu) sebagian",
        "mnemonic": "'en' menggantikan benda yang didahului artikel partitif (du pain) atau jumlah (des pommes).",
        "speakText": "j’en veux",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-029",
      "title": "Mengganti Tempat & Jumlah dengan Kata y & en Dasar",
      "formula": "Subjek + y + Verb [Pengganti 'di/ke tempat']  •  Subjek + en + Verb (+ Angka) [Pengganti benda/jumlah]",
      "formulaReading": "/ʒi vɛ/ • /ʒɑ̃ nɛ dø/",
      "explanation": "Agar tidak mengulang kata tempat atau kata benda makanan berulang kali dalam satu dialog, ganti lokasi dengan 'y' (ke sana / di sana) dan ganti benda berjumlah/partitif dengan 'en' — letakkan tepat SEBELUM kata kerja!",
      "examples": [
        {
          "jp": "Tu vas souvent au marché ? — Oui, j’y vais chaque samedi.",
          "reading": "/wi ʒi vɛ/",
          "id": "Kamu sering ke pasar? — Ya, saya pergi ke sana setiap Sabtu."
        },
        {
          "jp": "Vous avez des frères ? — Oui, j’en ai deux.",
          "reading": "/wi ʒɑ̃.nɛ dø/",
          "id": "Apakah Anda punya saudara laki-laki? — Ya, saya punya dua (orang)."
        }
      ]
    }
  },
  "fr-a1-u29-pola-terapan": {
    "headline": "Mengganti Benda & Angka dengan en",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A1-029 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Combien de billets reste-t-il pour le concert ? — Il en reste quatre.",
        "reading": "/i.lɑ̃ ʁɛst katʁ/",
        "meaning": "Berapa banyak tiket yang tersisa untuk konsernya? — Tersisa empat tiket.",
        "mnemonic": "'Il en reste...' adalah jawaban ringkas emas di loket maupun kasir!",
        "speakText": "Combien de billets reste-t-il pour le concert ? — Il en reste quatre.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous voulez du pain frais ? Nous allons en acheter maintenant.",
        "reading": "/nu.za.lɔ̃.zɑ̃.naʃ.te/",
        "meaning": "Apakah Anda ingin roti segar? Kami akan membelinya sekarang.",
        "mnemonic": "Urutan 2 verba: verba 1 + [y/en] + verba 2!",
        "speakText": "Vous voulez du pain frais ? Nous allons en acheter maintenant.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’y suis",
        "reading": "/ʒi sɥi/",
        "meaning": "saya berada di sana",
        "mnemonic": "Tidak usah mengulang nama ruang atau kantor lagi: cukup ucapkan 'J’y suis !'.",
        "speakText": "j’y suis",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "on y va",
        "reading": "/ɔ̃.ni va/",
        "meaning": "ayo kita ke sana / yuk jalan!",
        "mnemonic": "Salah satu frasa lisan paling terkenal di Prancis untuk mengajak berangkat bersama.",
        "speakText": "on y va",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-029",
      "title": "Mengganti Tempat & Jumlah dengan Kata y & en Dasar",
      "formula": "Subjek + y + Verb [Pengganti 'di/ke tempat']  •  Subjek + en + Verb (+ Angka) [Pengganti benda/jumlah]",
      "formulaReading": "/ʒi vɛ/ • /ʒɑ̃ nɛ dø/",
      "explanation": "Agar tidak mengulang kata tempat atau kata benda makanan berulang kali dalam satu dialog, ganti lokasi dengan 'y' (ke sana / di sana) dan ganti benda berjumlah/partitif dengan 'en' — letakkan tepat SEBELUM kata kerja!",
      "examples": [
        {
          "jp": "Tu vas souvent au marché ? — Oui, j’y vais chaque samedi.",
          "reading": "/wi ʒi vɛ/",
          "id": "Kamu sering ke pasar? — Ya, saya pergi ke sana setiap Sabtu."
        },
        {
          "jp": "Vous avez des frères ? — Oui, j’en ai deux.",
          "reading": "/wi ʒɑ̃.nɛ dø/",
          "id": "Apakah Anda punya saudara laki-laki? — Ya, saya punya dua (orang)."
        }
      ]
    }
  },
  "fr-a1-u29-dengar-baca": {
    "headline": "Memahami Audio Percakapan Singkat Alami",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Vous allez souvent au marché le dimanche ? — Oui, j’y vais chaque semaine.",
        "reading": "/wi ʒi vɛ ʃak sə.mɛn/",
        "meaning": "Apakah Anda sering pergi ke pasar pada hari Minggu? — Ya, saya ke sana setiap minggu.",
        "mnemonic": "'y' menggantikan preposisi tempat (à, au, en, chez, dans...) + Tempat!",
        "speakText": "Vous allez souvent au marché le dimanche ? — Oui, j’y vais chaque semaine.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’en veux",
        "reading": "/ʒɑ̃ vø/",
        "meaning": "saya mau (barang itu) sebagian",
        "mnemonic": "'en' menggantikan benda yang didahului artikel partitif (du pain) atau jumlah (des pommes).",
        "speakText": "j’en veux",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’en ai",
        "reading": "/ʒɑ̃.ne/",
        "meaning": "saya punya (benda itu)",
        "mnemonic": "Jika ada jumlah atau angka, angka tetap dipertahankan di belakang kalimat: J’en ai deux.",
        "speakText": "j’en ai",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "j’y suis",
        "reading": "/ʒi sɥi/",
        "meaning": "saya berada di sana",
        "mnemonic": "Tidak usah mengulang nama ruang atau kantor lagi: cukup ucapkan 'J’y suis !'.",
        "speakText": "j’y suis",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’en bois",
        "reading": "/ʒɑ̃ bwa/",
        "meaning": "saya minum (minuman itu)",
        "mnemonic": "Menggantikan minuman bermakna tak tentu seperti 'du thé', 'de l’eau', 'du café'.",
        "speakText": "j’en bois",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-029",
      "title": "Mengganti Tempat & Jumlah dengan Kata y & en Dasar",
      "formula": "Subjek + y + Verb [Pengganti 'di/ke tempat']  •  Subjek + en + Verb (+ Angka) [Pengganti benda/jumlah]",
      "formulaReading": "/ʒi vɛ/ • /ʒɑ̃ nɛ dø/",
      "explanation": "Agar tidak mengulang kata tempat atau kata benda makanan berulang kali dalam satu dialog, ganti lokasi dengan 'y' (ke sana / di sana) dan ganti benda berjumlah/partitif dengan 'en' — letakkan tepat SEBELUM kata kerja!",
      "examples": [
        {
          "jp": "Tu vas souvent au marché ? — Oui, j’y vais chaque samedi.",
          "reading": "/wi ʒi vɛ/",
          "id": "Kamu sering ke pasar? — Ya, saya pergi ke sana setiap Sabtu."
        },
        {
          "jp": "Vous avez des frères ? — Oui, j’en ai deux.",
          "reading": "/wi ʒɑ̃.nɛ dø/",
          "id": "Apakah Anda punya saudara laki-laki? — Ya, saya punya dua (orang)."
        }
      ]
    }
  },
  "fr-a1-u29-bicara-rakit": {
    "headline": "Meringkas Dialog Sehari-hari Seperti Lokal",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merujuk Tempat & Jumlah Secara Alami'.",
    "items": [
      {
        "symbol": "Vous allez souvent au marché le dimanche ? — Oui, j’y vais chaque semaine.",
        "reading": "/wi ʒi vɛ ʃak sə.mɛn/",
        "meaning": "Apakah Anda sering pergi ke pasar pada hari Minggu? — Ya, saya ke sana setiap minggu.",
        "mnemonic": "'y' menggantikan preposisi tempat (à, au, en, chez, dans...) + Tempat!",
        "speakText": "Vous allez souvent au marché le dimanche ? — Oui, j’y vais chaque semaine.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il y en a",
        "reading": "/i.ljɑ̃.na/",
        "meaning": "ada (barang tersebut)",
        "mnemonic": "Bentuk gabungan super sering diucapkan lokal: 'il y a + en' menjadi 'il y en a' (/i.ljɑ̃.na/)!",
        "speakText": "il y en a",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Vous voulez du pain frais ? Nous allons en acheter maintenant.",
        "reading": "/nu.za.lɔ̃.zɑ̃.naʃ.te/",
        "meaning": "Apakah Anda ingin roti segar? Kami akan membelinya sekarang.",
        "mnemonic": "Urutan 2 verba: verba 1 + [y/en] + verba 2!",
        "speakText": "Vous voulez du pain frais ? Nous allons en acheter maintenant.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "j’y vais",
        "reading": "/ʒi vɛ/",
        "meaning": "saya pergi ke sana",
        "mnemonic": "'y' (/i/) berdiri tepat sebelum kata kerja untuk mengganti seluruh frasa tempat: 'à Paris -> j’y vais'.",
        "speakText": "J’y vais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "n’y va pas",
        "reading": "/ni va pɑ/",
        "meaning": "jangan pergi ke sana / tidak ke sana",
        "mnemonic": "Dalam bentuk negatif, 'ne' berdiri di depan 'y/en' dan 'pas' tetap di belakang verba!",
        "speakText": "n’y va pas",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A1-029",
      "title": "Mengganti Tempat & Jumlah dengan Kata y & en Dasar",
      "formula": "Subjek + y + Verb [Pengganti 'di/ke tempat']  •  Subjek + en + Verb (+ Angka) [Pengganti benda/jumlah]",
      "formulaReading": "/ʒi vɛ/ • /ʒɑ̃ nɛ dø/",
      "explanation": "Agar tidak mengulang kata tempat atau kata benda makanan berulang kali dalam satu dialog, ganti lokasi dengan 'y' (ke sana / di sana) dan ganti benda berjumlah/partitif dengan 'en' — letakkan tepat SEBELUM kata kerja!",
      "examples": [
        {
          "jp": "Tu vas souvent au marché ? — Oui, j’y vais chaque samedi.",
          "reading": "/wi ʒi vɛ/",
          "id": "Kamu sering ke pasar? — Ya, saya pergi ke sana setiap Sabtu."
        },
        {
          "jp": "Vous avez des frères ? — Oui, j’en ai deux.",
          "reading": "/wi ʒɑ̃.nɛ dø/",
          "id": "Apakah Anda punya saudara laki-laki? — Ya, saya punya dua (orang)."
        }
      ]
    }
  }
}
