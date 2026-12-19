import type { LessonIntroDeck } from './lessonIntroCards'

/**
 * French (fr) DELF A2 & DELF B1 Lesson Intro Decks synced with SQL exercises.
 */
export const LESSON_INTRO_DECKS_FR_A2_B1: Record<string, LessonIntroDeck> = {
  "fr-a2-u1-kosakata-dasar": {
    "headline": "Mengenal Memori Sekolah & Desa",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Kebiasaan Masa Kecil & Suasana Dahulu' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "autrefois",
        "reading": "/o.tʁə.fwa/",
        "meaning": "pada zaman dahulu / dulu sekali",
        "mnemonic": "Penanda khas untuk membandingkan gaya hidup generasi lalu dengan sekarang.",
        "speakText": "autrefois",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’étais",
        "reading": "/ʒe.tɛ/",
        "meaning": "saya dulu (menjadi / berada)",
        "mnemonic": "Satu-satunya verba tak beraturan untuk kebiasaan lampau: ambil akar 'ét-' untuk être.",
        "speakText": "j’étais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous avions",
        "reading": "/nu.za.vjɔ̃/",
        "meaning": "kami dulu mempunyai",
        "mnemonic": "Dari 'nous avons', buang -ons menjadi 'av-' lalu tambahkan -ions (/nu.za.vjɔ̃/).",
        "speakText": "nous avions",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Quand j’étais petit, j’habitais près d’une grande forêt.",
        "reading": "/kɑ̃ ʒe.tɛ pə.ti ʒa.bi.tɛ/",
        "meaning": "Ketika saya masih kecil, saya tinggal di dekat sebuah hutan besar.",
        "mnemonic": "Akar 'nous habitons' -> habit- + -ais.",
        "speakText": "Quand j’étais petit, j’habitais près d’une grande forêt.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il faisait",
        "reading": "/il fə.zɛ/",
        "meaning": "cuaca dulu terasa / dia biasa melakukan",
        "mnemonic": "Akar berasal dari 'nous faisons' -> fais-! Berhati-hati diucap /fə.zɛ/ bukan /fɛzɛ/.",
        "speakText": "il faisait",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-001",
      "title": "Bentuk Lampau Berulang & Suasana Masa Lalu (Imparfait)",
      "formula": "Akar bentuk 'nous' + [-ais / -ais / -ait / -ions / -iez / -aient]  •  être → j’étais",
      "formulaReading": "/ʒə paʁ.lɛ/ • /ʒe.tɛ/",
      "explanation": "Gunakan bentuk lampau imparfait untuk menggambarkan kebiasaan rutin masa kecil, deskripsi tempat/orang dulu, dan suasana latar di masa lampau.",
      "examples": [
        {
          "jp": "Quand j’étais petit, j’habitais à Surabaya.",
          "reading": "/kɑ̃ ʒe.tɛ pə.ti/",
          "id": "Ketika saya kecil, saya dulu tinggal di Surabaya."
        },
        {
          "jp": "Avant, nous prenions le bus tous les matins.",
          "reading": "/nu pʁə.njɔ̃ lə bys/",
          "id": "Dahulu, kami terbiasa naik bus setiap pagi."
        }
      ]
    }
  },
  "fr-a2-u1-kosakata-konteks": {
    "headline": "Menggambarkan Suasana Rumah Dahulu",
    "subtitle": "Perluas kosakata 'Kebiasaan Masa Kecil & Suasana Dahulu' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "je lisais",
        "reading": "/ʒə li.zɛ/",
        "meaning": "saya terbiasa membaca",
        "mnemonic": "Dari 'nous lisons', akar 'lis-' menghasilkan 'je lisais', 'il lisait'.",
        "speakText": "je lisais",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous allions",
        "reading": "/nu.za.ljɔ̃/",
        "meaning": "kami terbiasa pergi",
        "mnemonic": "Meskipun 'aller' tak beraturan di masa sekarang, pada akar nous 'nous allons' ia 100% teratur -> all-ions!",
        "speakText": "nous allions",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à la campagne",
        "reading": "/a la kɑ̃.paɲ/",
        "meaning": "di pedesaan / kampung",
        "mnemonic": "Lawan dari 'en ville'; memakai 'à la', bukan 'en' (berbeda dari en ville).",
        "speakText": "à la campagne",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Avant, les étudiants écrivaient toutes leurs notes à la main.",
        "reading": "/a.vɑ̃ le.ze.ty.djɑ̃ e.kʁi.vɛ/",
        "meaning": "Dahulu, para mahasiswa menulis semua catatan mereka dengan tangan.",
        "mnemonic": "Selalu cek bentuk nous présent agar huruf konsonan tengah tidak hilang!",
        "speakText": "Avant, les étudiants écrivaient toutes leurs notes à la main.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "les souvenirs",
        "reading": "/le suv.niʁ/",
        "meaning": "kenangan masa lalu",
        "mnemonic": "Dapat merujuk ingatan masa lalu maupun oleh-oleh wisata.",
        "speakText": "les souvenirs",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-001",
      "title": "Bentuk Lampau Berulang & Suasana Masa Lalu (Imparfait)",
      "formula": "Akar bentuk 'nous' + [-ais / -ais / -ait / -ions / -iez / -aient]  •  être → j’étais",
      "formulaReading": "/ʒə paʁ.lɛ/ • /ʒe.tɛ/",
      "explanation": "Gunakan bentuk lampau imparfait untuk menggambarkan kebiasaan rutin masa kecil, deskripsi tempat/orang dulu, dan suasana latar di masa lampau.",
      "examples": [
        {
          "jp": "Quand j’étais petit, j’habitais à Surabaya.",
          "reading": "/kɑ̃ ʒe.tɛ pə.ti/",
          "id": "Ketika saya kecil, saya dulu tinggal di Surabaya."
        },
        {
          "jp": "Avant, nous prenions le bus tous les matins.",
          "reading": "/nu pʁə.njɔ̃ lə bys/",
          "id": "Dahulu, kami terbiasa naik bus setiap pagi."
        }
      ]
    }
  },
  "fr-a2-u1-pola-utama": {
    "headline": "Merangkai Kebiasaan Lama dari Akar Nous",
    "subtitle": "Pahami rumus GP-FR-A2-001 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous prenions le même train chaque matin pour aller au lycée.",
        "reading": "/nu pʁə.njɔ̃/",
        "meaning": "Kami biasa menaiki kereta yang sama setiap pagi untuk pergi ke SMA.",
        "mnemonic": "Dari 'nous prenons' -> pren- + -ions.",
        "speakText": "Nous prenions le même train chaque matin pour aller au lycée.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous finissiez souvent vos cours vers seize heures ?",
        "reading": "/vu fi.ni.sje/",
        "meaning": "Apakah Anda dulu sering selesai kelas sekitar pukul empat sore?",
        "mnemonic": "Akhiran '-iez' (/je/) ciri khas subjek 'vous' pada kebiasaan lampau.",
        "speakText": "Vous finissiez souvent vos cours vers seize heures ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "autrefois",
        "reading": "/o.tʁə.fwa/",
        "meaning": "pada zaman dahulu / dulu sekali",
        "mnemonic": "Penanda khas untuk membandingkan gaya hidup generasi lalu dengan sekarang.",
        "speakText": "autrefois",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "nous avions",
        "reading": "/nu.za.vjɔ̃/",
        "meaning": "kami dulu mempunyai",
        "mnemonic": "Dari 'nous avons', buang -ons menjadi 'av-' lalu tambahkan -ions (/nu.za.vjɔ̃/).",
        "speakText": "nous avions",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-001",
      "title": "Bentuk Lampau Berulang & Suasana Masa Lalu (Imparfait)",
      "formula": "Akar bentuk 'nous' + [-ais / -ais / -ait / -ions / -iez / -aient]  •  être → j’étais",
      "formulaReading": "/ʒə paʁ.lɛ/ • /ʒe.tɛ/",
      "explanation": "Gunakan bentuk lampau imparfait untuk menggambarkan kebiasaan rutin masa kecil, deskripsi tempat/orang dulu, dan suasana latar di masa lampau.",
      "examples": [
        {
          "jp": "Quand j’étais petit, j’habitais à Surabaya.",
          "reading": "/kɑ̃ ʒe.tɛ pə.ti/",
          "id": "Ketika saya kecil, saya dulu tinggal di Surabaya."
        },
        {
          "jp": "Avant, nous prenions le bus tous les matins.",
          "reading": "/nu pʁə.njɔ̃ lə bys/",
          "id": "Dahulu, kami terbiasa naik bus setiap pagi."
        }
      ]
    }
  },
  "fr-a2-u1-pola-terapan": {
    "headline": "Memakai Bentuk Khusus j’étais & Il faisait",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-001 dalam konteks nyata.",
    "items": [
      {
        "symbol": "La ville avait des tramways anciens très colorés.",
        "reading": "/la vil a.vɛ/",
        "meaning": "Kota itu dulu memiliki trem-trem tua yang sangat berwarna-warni.",
        "mnemonic": "Bentuk tunggal orang ketiga 'il/elle/la ville' memakai '-ait'.",
        "speakText": "La ville avait des tramways anciens très colorés.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mon père travaillait beaucoup mais gardait ses dimanches libres.",
        "reading": "/mɔ̃ pɛʁ tʁa.va.jɛ/",
        "meaning": "Ayah saya dulu bekerja keras tetapi selalu menyisihkan hari Minggu luang.",
        "mnemonic": "Bunyi 'travaillait' (/tʁa.va.jɛ/) dan 'gardait' (/ɡaʁ.dɛ/) sama lembutnya.",
        "speakText": "Mon père travaillait beaucoup mais gardait ses dimanches libres.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’étais",
        "reading": "/ʒe.tɛ/",
        "meaning": "saya dulu (menjadi / berada)",
        "mnemonic": "Satu-satunya verba tak beraturan untuk kebiasaan lampau: ambil akar 'ét-' untuk être.",
        "speakText": "j’étais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous allions",
        "reading": "/nu.za.ljɔ̃/",
        "meaning": "kami terbiasa pergi",
        "mnemonic": "Meskipun 'aller' tak beraturan di masa sekarang, pada akar nous 'nous allons' ia 100% teratur -> all-ions!",
        "speakText": "nous allions",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-001",
      "title": "Bentuk Lampau Berulang & Suasana Masa Lalu (Imparfait)",
      "formula": "Akar bentuk 'nous' + [-ais / -ais / -ait / -ions / -iez / -aient]  •  être → j’étais",
      "formulaReading": "/ʒə paʁ.lɛ/ • /ʒe.tɛ/",
      "explanation": "Gunakan bentuk lampau imparfait untuk menggambarkan kebiasaan rutin masa kecil, deskripsi tempat/orang dulu, dan suasana latar di masa lampau.",
      "examples": [
        {
          "jp": "Quand j’étais petit, j’habitais à Surabaya.",
          "reading": "/kɑ̃ ʒe.tɛ pə.ti/",
          "id": "Ketika saya kecil, saya dulu tinggal di Surabaya."
        },
        {
          "jp": "Avant, nous prenions le bus tous les matins.",
          "reading": "/nu pʁə.njɔ̃ lə bys/",
          "id": "Dahulu, kami terbiasa naik bus setiap pagi."
        }
      ]
    }
  },
  "fr-a2-u1-dengar-baca": {
    "headline": "Memahami Cerita Masa Kecil Sahabat",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Quand j’étais petit, j’habitais près d’une grande forêt.",
        "reading": "/kɑ̃ ʒe.tɛ pə.ti ʒa.bi.tɛ/",
        "meaning": "Ketika saya masih kecil, saya tinggal di dekat sebuah hutan besar.",
        "mnemonic": "Akar 'nous habitons' -> habit- + -ais.",
        "speakText": "Quand j’étais petit, j’habitais près d’une grande forêt.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous avions",
        "reading": "/nu.za.vjɔ̃/",
        "meaning": "kami dulu mempunyai",
        "mnemonic": "Dari 'nous avons', buang -ons menjadi 'av-' lalu tambahkan -ions (/nu.za.vjɔ̃/).",
        "speakText": "nous avions",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je lisais",
        "reading": "/ʒə li.zɛ/",
        "meaning": "saya terbiasa membaca",
        "mnemonic": "Dari 'nous lisons', akar 'lis-' menghasilkan 'je lisais', 'il lisait'.",
        "speakText": "je lisais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "j’étais",
        "reading": "/ʒe.tɛ/",
        "meaning": "saya dulu (menjadi / berada)",
        "mnemonic": "Satu-satunya verba tak beraturan untuk kebiasaan lampau: ambil akar 'ét-' untuk être.",
        "speakText": "j’étais",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "les souvenirs",
        "reading": "/le suv.niʁ/",
        "meaning": "kenangan masa lalu",
        "mnemonic": "Dapat merujuk ingatan masa lalu maupun oleh-oleh wisata.",
        "speakText": "les souvenirs",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-001",
      "title": "Bentuk Lampau Berulang & Suasana Masa Lalu (Imparfait)",
      "formula": "Akar bentuk 'nous' + [-ais / -ais / -ait / -ions / -iez / -aient]  •  être → j’étais",
      "formulaReading": "/ʒə paʁ.lɛ/ • /ʒe.tɛ/",
      "explanation": "Gunakan bentuk lampau imparfait untuk menggambarkan kebiasaan rutin masa kecil, deskripsi tempat/orang dulu, dan suasana latar di masa lampau.",
      "examples": [
        {
          "jp": "Quand j’étais petit, j’habitais à Surabaya.",
          "reading": "/kɑ̃ ʒe.tɛ pə.ti/",
          "id": "Ketika saya kecil, saya dulu tinggal di Surabaya."
        },
        {
          "jp": "Avant, nous prenions le bus tous les matins.",
          "reading": "/nu pʁə.njɔ̃ lə bys/",
          "id": "Dahulu, kami terbiasa naik bus setiap pagi."
        }
      ]
    }
  },
  "fr-a2-u1-bicara-rakit": {
    "headline": "Menceritakan Masa Kecilmu Sendiri",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Kebiasaan Masa Kecil & Suasana Dahulu'.",
    "items": [
      {
        "symbol": "Quand j’étais petit, j’habitais près d’une grande forêt.",
        "reading": "/kɑ̃ ʒe.tɛ pə.ti ʒa.bi.tɛ/",
        "meaning": "Ketika saya masih kecil, saya tinggal di dekat sebuah hutan besar.",
        "mnemonic": "Akar 'nous habitons' -> habit- + -ais.",
        "speakText": "Quand j’étais petit, j’habitais près d’une grande forêt.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il faisait",
        "reading": "/il fə.zɛ/",
        "meaning": "cuaca dulu terasa / dia biasa melakukan",
        "mnemonic": "Akar berasal dari 'nous faisons' -> fais-! Berhati-hati diucap /fə.zɛ/ bukan /fɛzɛ/.",
        "speakText": "il faisait",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Mon père travaillait beaucoup mais gardait ses dimanches libres.",
        "reading": "/mɔ̃ pɛʁ tʁa.va.jɛ/",
        "meaning": "Ayah saya dulu bekerja keras tetapi selalu menyisihkan hari Minggu luang.",
        "mnemonic": "Bunyi 'travaillait' (/tʁa.va.jɛ/) dan 'gardait' (/ɡaʁ.dɛ/) sama lembutnya.",
        "speakText": "Mon père travaillait beaucoup mais gardait ses dimanches libres.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "autrefois",
        "reading": "/o.tʁə.fwa/",
        "meaning": "pada zaman dahulu / dulu sekali",
        "mnemonic": "Penanda khas untuk membandingkan gaya hidup generasi lalu dengan sekarang.",
        "speakText": "autrefois",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à la campagne",
        "reading": "/a la kɑ̃.paɲ/",
        "meaning": "di pedesaan / kampung",
        "mnemonic": "Lawan dari 'en ville'; memakai 'à la', bukan 'en' (berbeda dari en ville).",
        "speakText": "à la campagne",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-001",
      "title": "Bentuk Lampau Berulang & Suasana Masa Lalu (Imparfait)",
      "formula": "Akar bentuk 'nous' + [-ais / -ais / -ait / -ions / -iez / -aient]  •  être → j’étais",
      "formulaReading": "/ʒə paʁ.lɛ/ • /ʒe.tɛ/",
      "explanation": "Gunakan bentuk lampau imparfait untuk menggambarkan kebiasaan rutin masa kecil, deskripsi tempat/orang dulu, dan suasana latar di masa lampau.",
      "examples": [
        {
          "jp": "Quand j’étais petit, j’habitais à Surabaya.",
          "reading": "/kɑ̃ ʒe.tɛ pə.ti/",
          "id": "Ketika saya kecil, saya dulu tinggal di Surabaya."
        },
        {
          "jp": "Avant, nous prenions le bus tous les matins.",
          "reading": "/nu pʁə.njɔ̃ lə bys/",
          "id": "Dahulu, kami terbiasa naik bus setiap pagi."
        }
      ]
    }
  },
  "fr-a2-u2-kosakata-dasar": {
    "headline": "Mengenal Kata Sinyal Kejadian Tiba-tiba",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Kisah Peristiwa Terputus & Kejadian Nyata' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "tout à coup",
        "reading": "/tu.ta ku/",
        "meaning": "tiba-tiba / sekonyong-konyong",
        "mnemonic": "Penanda paling jelas bahwa aksi baru mendadak muncul memotong kegiatan yang sedang berjalan!",
        "speakText": "tout à coup",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "soudain",
        "reading": "/su.dɛ̃/",
        "meaning": "mendadak / secara tiba-tiba",
        "mnemonic": "Sinonim lebih ringkas dari 'tout à coup', juga selalu diikuti bentuk lampau tuntas.",
        "speakText": "soudain",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "pendant que",
        "reading": "/pɑ̃.dɑ̃ kə/",
        "meaning": "sementara / sewaktu (bersamaan)",
        "mnemonic": "Menghubungkan dua peristiwa atau latar yang terjadi berbarengan.",
        "speakText": "pendant que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je dormais profondément quand le réveil a sonné.",
        "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə ʁe.vɛj a sɔ.ne/",
        "meaning": "Saya sedang tidur lelap ketika jam beker berdering.",
        "mnemonic": "Pola klasik A2: Latar (-ais/-ait) + quand + Kejadian pemotong.",
        "speakText": "Je dormais profondément quand le réveil a sonné.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a sonné",
        "reading": "/a sɔ.ne/",
        "meaning": "sudah berbunyi / berdering (mendadak)",
        "mnemonic": "Kata kerja 'sonner' melukiskan bel pintu, telepon, atau alarm yang berdering tiba-tiba.",
        "speakText": "a sonné",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-002",
      "title": "Memadukan Latar Lampau & Aksi Mendadak",
      "formula": "[Latar / Suasana (Imparfait)] + quand / soudain + [Aksi Selesai (Passé Composé)]",
      "formulaReading": "/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/",
      "explanation": "Padukan dua bentuk lampau sekaligus: imparfait melukiskan latar yang sedang berjalan, sedangkan passé composé memotong dengan peristiwa singkat.",
      "examples": [
        {
          "jp": "Je dormais quand le téléphone a sonné.",
          "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə te.le.fɔn a sɔ.ne/",
          "id": "Saya sedang tidur ketika telepon berdering."
        },
        {
          "jp": "Il pleuvait fort, alors nous avons pris un taxi.",
          "reading": "/il plø.vɛ fɔʁ/",
          "id": "Saat itu hujan deras, jadi kami naik taksi."
        }
      ]
    }
  },
  "fr-a2-u2-kosakata-konteks": {
    "headline": "Membedakan Suasana dan Tindakan Cepat",
    "subtitle": "Perluas kosakata 'Kisah Peristiwa Terputus & Kejadian Nyata' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "une panne",
        "reading": "/yn pan/",
        "meaning": "gangguan teknis / mogok mesin",
        "mnemonic": "Ungkapan sering terdengar di stasiun maupun kantor: 'une panne d’électricité / de métro'.",
        "speakText": "une panne",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en train de",
        "reading": "/ɑ̃ tʁɛ̃ də/",
        "meaning": "sedang dalam proses melakukan",
        "mnemonic": "Sangat efektif menegaskan bahwa sesuatu sedang berlangsung tepat di tengah kejadian lain ('être en train de').",
        "speakText": "en train de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "heureux",
        "reading": "/ø.ʁø/",
        "meaning": "merasa bahagia / gembira",
        "mnemonic": "Menggambarkan perasaan di masa lalu hampir selalu memakai kondisi latar ('j’étais heureux').",
        "speakText": "heureux",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nous attendions le bus quand il a commencé à pleuvoir.",
        "reading": "/nu.za.tɑ̃.djɔ̃/",
        "meaning": "Kami sedang menunggu bus ketika hujan mulai turun.",
        "mnemonic": "Perhatikan tanda cedille 'ç' tidak muncul di a commencé.",
        "speakText": "Nous attendions le bus quand il a commencé à pleuvoir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a décidé",
        "reading": "/a de.si.de/",
        "meaning": "telah memutuskan (keputusan jelas)",
        "mnemonic": "Keputusan konkret pada satu titik waktu selalu memakai bentuk selesai 'a décidé de'.",
        "speakText": "a décidé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-002",
      "title": "Memadukan Latar Lampau & Aksi Mendadak",
      "formula": "[Latar / Suasana (Imparfait)] + quand / soudain + [Aksi Selesai (Passé Composé)]",
      "formulaReading": "/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/",
      "explanation": "Padukan dua bentuk lampau sekaligus: imparfait melukiskan latar yang sedang berjalan, sedangkan passé composé memotong dengan peristiwa singkat.",
      "examples": [
        {
          "jp": "Je dormais quand le téléphone a sonné.",
          "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə te.le.fɔn a sɔ.ne/",
          "id": "Saya sedang tidur ketika telepon berdering."
        },
        {
          "jp": "Il pleuvait fort, alors nous avons pris un taxi.",
          "reading": "/il plø.vɛ fɔʁ/",
          "id": "Saat itu hujan deras, jadi kami naik taksi."
        }
      ]
    }
  },
  "fr-a2-u2-pola-utama": {
    "headline": "Memilih Latar yang Tepat Sebelum Kejadian",
    "subtitle": "Pahami rumus GP-FR-A2-002 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Hier, Paul est entré au café, a salué Claire et s’est assis.",
        "reading": "/ɛ.tɑ̃.tʁe a sa.lɥe/",
        "meaning": "Kemarin, Paul masuk ke kafe, menyapa Claire lalu duduk.",
        "mnemonic": "Aksi beruntun: semuanya memakai kata bantu avoir / être.",
        "speakText": "Hier, Paul est entré au café, a salué Claire et s’est assis.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Comme elle portait un sac lourd, je l’ai aidée à monter.",
        "reading": "/kɔm ɛl pɔʁ.tɛ/",
        "meaning": "Karena waktu itu dia membawa tas berat, saya membantunya naik.",
        "mnemonic": "Latar keadaan dijelaskan terlebih dulu, lalu tindakan bantuannya menyusul.",
        "speakText": "Comme elle portait un sac lourd, je l’ai aidée à monter.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "tout à coup",
        "reading": "/tu.ta ku/",
        "meaning": "tiba-tiba / sekonyong-konyong",
        "mnemonic": "Penanda paling jelas bahwa aksi baru mendadak muncul memotong kegiatan yang sedang berjalan!",
        "speakText": "tout à coup",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "pendant que",
        "reading": "/pɑ̃.dɑ̃ kə/",
        "meaning": "sementara / sewaktu (bersamaan)",
        "mnemonic": "Menghubungkan dua peristiwa atau latar yang terjadi berbarengan.",
        "speakText": "pendant que",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-002",
      "title": "Memadukan Latar Lampau & Aksi Mendadak",
      "formula": "[Latar / Suasana (Imparfait)] + quand / soudain + [Aksi Selesai (Passé Composé)]",
      "formulaReading": "/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/",
      "explanation": "Padukan dua bentuk lampau sekaligus: imparfait melukiskan latar yang sedang berjalan, sedangkan passé composé memotong dengan peristiwa singkat.",
      "examples": [
        {
          "jp": "Je dormais quand le téléphone a sonné.",
          "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə te.le.fɔn a sɔ.ne/",
          "id": "Saya sedang tidur ketika telepon berdering."
        },
        {
          "jp": "Il pleuvait fort, alors nous avons pris un taxi.",
          "reading": "/il plø.vɛ fɔʁ/",
          "id": "Saat itu hujan deras, jadi kami naik taksi."
        }
      ]
    }
  },
  "fr-a2-u2-pola-terapan": {
    "headline": "Menghubungkan Dua Peristiwa Kemarin",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-002 dalam konteks nyata.",
    "items": [
      {
        "symbol": "J’étais en train de lire mon mail quand mon chef m’a appelé.",
        "reading": "/ʒe.tɛ.zɑ̃ tʁɛ̃ də liʁ/",
        "meaning": "Saya sedang membaca email saya ketika atasan memanggil saya.",
        "mnemonic": "'être en train de' hanya berarti sedang melakukan, bukan naik kereta!",
        "speakText": "J’étais en train de lire mon mail quand mon chef m’a appelé.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il faisait nuit déjà quand nous sommes enfin arrivés à l’hôtel.",
        "reading": "/il fə.zɛ nɥi/",
        "meaning": "Hari sudah gelap malam ketika kami akhirnya tiba di hotel.",
        "mnemonic": "Jam & kondisi langit di cerita lalu memakai était / faisait.",
        "speakText": "Il faisait nuit déjà quand nous sommes enfin arrivés à l’hôtel.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "soudain",
        "reading": "/su.dɛ̃/",
        "meaning": "mendadak / secara tiba-tiba",
        "mnemonic": "Sinonim lebih ringkas dari 'tout à coup', juga selalu diikuti bentuk lampau tuntas.",
        "speakText": "soudain",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en train de",
        "reading": "/ɑ̃ tʁɛ̃ də/",
        "meaning": "sedang dalam proses melakukan",
        "mnemonic": "Sangat efektif menegaskan bahwa sesuatu sedang berlangsung tepat di tengah kejadian lain ('être en train de').",
        "speakText": "en train de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-002",
      "title": "Memadukan Latar Lampau & Aksi Mendadak",
      "formula": "[Latar / Suasana (Imparfait)] + quand / soudain + [Aksi Selesai (Passé Composé)]",
      "formulaReading": "/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/",
      "explanation": "Padukan dua bentuk lampau sekaligus: imparfait melukiskan latar yang sedang berjalan, sedangkan passé composé memotong dengan peristiwa singkat.",
      "examples": [
        {
          "jp": "Je dormais quand le téléphone a sonné.",
          "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə te.le.fɔn a sɔ.ne/",
          "id": "Saya sedang tidur ketika telepon berdering."
        },
        {
          "jp": "Il pleuvait fort, alors nous avons pris un taxi.",
          "reading": "/il plø.vɛ fɔʁ/",
          "id": "Saat itu hujan deras, jadi kami naik taksi."
        }
      ]
    }
  },
  "fr-a2-u2-dengar-baca": {
    "headline": "Memahami Cerita Insiden Perjalanan",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je dormais profondément quand le réveil a sonné.",
        "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə ʁe.vɛj a sɔ.ne/",
        "meaning": "Saya sedang tidur lelap ketika jam beker berdering.",
        "mnemonic": "Pola klasik A2: Latar (-ais/-ait) + quand + Kejadian pemotong.",
        "speakText": "Je dormais profondément quand le réveil a sonné.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pendant que",
        "reading": "/pɑ̃.dɑ̃ kə/",
        "meaning": "sementara / sewaktu (bersamaan)",
        "mnemonic": "Menghubungkan dua peristiwa atau latar yang terjadi berbarengan.",
        "speakText": "pendant que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "une panne",
        "reading": "/yn pan/",
        "meaning": "gangguan teknis / mogok mesin",
        "mnemonic": "Ungkapan sering terdengar di stasiun maupun kantor: 'une panne d’électricité / de métro'.",
        "speakText": "une panne",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "soudain",
        "reading": "/su.dɛ̃/",
        "meaning": "mendadak / secara tiba-tiba",
        "mnemonic": "Sinonim lebih ringkas dari 'tout à coup', juga selalu diikuti bentuk lampau tuntas.",
        "speakText": "soudain",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a décidé",
        "reading": "/a de.si.de/",
        "meaning": "telah memutuskan (keputusan jelas)",
        "mnemonic": "Keputusan konkret pada satu titik waktu selalu memakai bentuk selesai 'a décidé de'.",
        "speakText": "a décidé",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-002",
      "title": "Memadukan Latar Lampau & Aksi Mendadak",
      "formula": "[Latar / Suasana (Imparfait)] + quand / soudain + [Aksi Selesai (Passé Composé)]",
      "formulaReading": "/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/",
      "explanation": "Padukan dua bentuk lampau sekaligus: imparfait melukiskan latar yang sedang berjalan, sedangkan passé composé memotong dengan peristiwa singkat.",
      "examples": [
        {
          "jp": "Je dormais quand le téléphone a sonné.",
          "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə te.le.fɔn a sɔ.ne/",
          "id": "Saya sedang tidur ketika telepon berdering."
        },
        {
          "jp": "Il pleuvait fort, alors nous avons pris un taxi.",
          "reading": "/il plø.vɛ fɔʁ/",
          "id": "Saat itu hujan deras, jadi kami naik taksi."
        }
      ]
    }
  },
  "fr-a2-u2-bicara-rakit": {
    "headline": "Menceritakan Kejadian Tak Terduga Kemarin",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Kisah Peristiwa Terputus & Kejadian Nyata'.",
    "items": [
      {
        "symbol": "Je dormais profondément quand le réveil a sonné.",
        "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə ʁe.vɛj a sɔ.ne/",
        "meaning": "Saya sedang tidur lelap ketika jam beker berdering.",
        "mnemonic": "Pola klasik A2: Latar (-ais/-ait) + quand + Kejadian pemotong.",
        "speakText": "Je dormais profondément quand le réveil a sonné.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "a sonné",
        "reading": "/a sɔ.ne/",
        "meaning": "sudah berbunyi / berdering (mendadak)",
        "mnemonic": "Kata kerja 'sonner' melukiskan bel pintu, telepon, atau alarm yang berdering tiba-tiba.",
        "speakText": "a sonné",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il faisait nuit déjà quand nous sommes enfin arrivés à l’hôtel.",
        "reading": "/il fə.zɛ nɥi/",
        "meaning": "Hari sudah gelap malam ketika kami akhirnya tiba di hotel.",
        "mnemonic": "Jam & kondisi langit di cerita lalu memakai était / faisait.",
        "speakText": "Il faisait nuit déjà quand nous sommes enfin arrivés à l’hôtel.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "tout à coup",
        "reading": "/tu.ta ku/",
        "meaning": "tiba-tiba / sekonyong-konyong",
        "mnemonic": "Penanda paling jelas bahwa aksi baru mendadak muncul memotong kegiatan yang sedang berjalan!",
        "speakText": "tout à coup",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "heureux",
        "reading": "/ø.ʁø/",
        "meaning": "merasa bahagia / gembira",
        "mnemonic": "Menggambarkan perasaan di masa lalu hampir selalu memakai kondisi latar ('j’étais heureux').",
        "speakText": "heureux",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-002",
      "title": "Memadukan Latar Lampau & Aksi Mendadak",
      "formula": "[Latar / Suasana (Imparfait)] + quand / soudain + [Aksi Selesai (Passé Composé)]",
      "formulaReading": "/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/",
      "explanation": "Padukan dua bentuk lampau sekaligus: imparfait melukiskan latar yang sedang berjalan, sedangkan passé composé memotong dengan peristiwa singkat.",
      "examples": [
        {
          "jp": "Je dormais quand le téléphone a sonné.",
          "reading": "/ʒə dɔʁ.mɛ kɑ̃ lə te.le.fɔn a sɔ.ne/",
          "id": "Saya sedang tidur ketika telepon berdering."
        },
        {
          "jp": "Il pleuvait fort, alors nous avons pris un taxi.",
          "reading": "/il plø.vɛ fɔʁ/",
          "id": "Saat itu hujan deras, jadi kami naik taksi."
        }
      ]
    }
  },
  "fr-a2-u3-kosakata-dasar": {
    "headline": "Mengenal Kata Kerja Langsung Tanpa à",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merujuk Objek Langsung Tanpa Mengulang' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "je le vois",
        "reading": "/ʒə lə vwa/",
        "meaning": "saya melihatnya (benda/pria)",
        "mnemonic": "'voir' tidak memakai preposisi: 'Je vois ce film' -> 'Je le vois'.",
        "speakText": "je le vois",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je la connais",
        "reading": "/ʒə la kɔ.nɛ/",
        "meaning": "saya mengenalnya (wanita/kota)",
        "mnemonic": "'connaître' langsung objek! Untuk wanita/kota feminin pakai 'la' di depan kata kerja.",
        "speakText": "je la connais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je l’attends",
        "reading": "/ʒə la.tɑ̃/",
        "meaning": "saya menunggunya (vokal depan)",
        "mnemonic": "'attendre' dalam bahasa Prancis TIDAK butuh 'pour' atau 'à'! Langsung: j’attends Paul -> je l’attends.",
        "speakText": "je l’attends",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce nouveau roman est captivant ; je le lis chaque soir.",
        "reading": "/ʒə lə li/",
        "meaning": "Novel baru ini memikat; saya membacanya setiap malam.",
        "mnemonic": "Tanpa perlu menulis 'ce roman' dua kali.",
        "speakText": "Ce nouveau roman est captivant ; je le lis chaque soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je les achète",
        "reading": "/ʒə le.za.ʃɛt/",
        "meaning": "saya membelinya (jamak)",
        "mnemonic": "Jika bendanya banyak dan jelas spesifik ('ces pommes'), gantikan dengan 'les' + bunyi liaison /z/.",
        "speakText": "je les achète",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-003",
      "title": "Mengganti Benda & Orang Langsung (le, la, l’, les)",
      "formula": "Subjek + [me / te / le / la / l’ / nous / vous / les] + Kata Kerja",
      "formulaReading": "/ʒə lə vwa/ • /ʒə le.zaʃ.te/",
      "explanation": "Hindari mengulang nama barang atau orang berulang-ulang dengan menggantinya memakai kata ganti objek langsung le, la, l’, atau les tepat sebelum kata kerja.",
      "examples": [
        {
          "jp": "Ce livre est génial, je le lis tous les soirs.",
          "reading": "/ʒə lə li/",
          "id": "Buku ini keren, saya membacanya setiap malam."
        },
        {
          "jp": "Tes amis ? Oui, je les invite samedi.",
          "reading": "/ʒə le.zɛ̃.vit/",
          "id": "Teman-temanmu? Ya, saya mengundang mereka hari Sabtu."
        }
      ]
    }
  },
  "fr-a2-u3-kosakata-konteks": {
    "headline": "Memahami Posisi Pengganti Benda Spesifik",
    "subtitle": "Perluas kosakata 'Merujuk Objek Langsung Tanpa Mengulang' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "tu l’as lu",
        "reading": "/ty la ly/",
        "meaning": "kamu sudah membacanya",
        "mnemonic": "Dalam bentuk lampau, kata ganti selalu berdiri di depan kata bantu 'avoir': 'tu l’as lu'.",
        "speakText": "Je l’ai lu",
        "speakMode": "example",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "vérifier",
        "reading": "/ve.ʁi.fje/",
        "meaning": "memeriksa / mengecek langsung",
        "mnemonic": "Juga langsung ke objek: vérifier le billet -> le vérifier.",
        "speakText": "vérifier",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "retrouver",
        "reading": "/ʁə.tʁu.ve/",
        "meaning": "bertemu kembali / menemukan lagi",
        "mnemonic": "Dipakai saat bertemu teman sesuai janji: 'Je te retrouve au café'.",
        "speakText": "retrouver",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vous écoutez cette émission ? Oui, nous l’écoutons tous les lundis.",
        "reading": "/nu le.ku.tɔ̃/",
        "meaning": "Anda mendengarkan siaran ini? Ya, kami mendengarkannya setiap Senin.",
        "mnemonic": "Elision berlaku sama untuk le maupun la -> l’.",
        "speakText": "Vous écoutez cette émission ? Oui, nous l’écoutons tous les lundis.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je l’ai trouvée",
        "reading": "/ʒə le tʁu.ve/",
        "meaning": "saya sudah menemukannya (objek feminin)",
        "mnemonic": "Karena objek 'la clé' feminin berdiri di depan 'avoir', participe passé mendapat -e ekstra!",
        "speakText": "je l’ai trouvée",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-003",
      "title": "Mengganti Benda & Orang Langsung (le, la, l’, les)",
      "formula": "Subjek + [me / te / le / la / l’ / nous / vous / les] + Kata Kerja",
      "formulaReading": "/ʒə lə vwa/ • /ʒə le.zaʃ.te/",
      "explanation": "Hindari mengulang nama barang atau orang berulang-ulang dengan menggantinya memakai kata ganti objek langsung le, la, l’, atau les tepat sebelum kata kerja.",
      "examples": [
        {
          "jp": "Ce livre est génial, je le lis tous les soirs.",
          "reading": "/ʒə lə li/",
          "id": "Buku ini keren, saya membacanya setiap malam."
        },
        {
          "jp": "Tes amis ? Oui, je les invite samedi.",
          "reading": "/ʒə le.zɛ̃.vit/",
          "id": "Teman-temanmu? Ya, saya mengundang mereka hari Sabtu."
        }
      ]
    }
  },
  "fr-a2-u3-pola-utama": {
    "headline": "Memilih le, la, l’ atau les",
    "subtitle": "Pahami rumus GP-FR-A2-003 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ces dossiers urgents ? Le directeur les a signés ce matin.",
        "reading": "/lə di.ʁɛk.tœʁ le.za si.ɲe/",
        "meaning": "Berkas-berkas mendesak ini? Direktur sudah menandatanganinya pagi tadi.",
        "mnemonic": "Kesepakatan ejaan ini wajib dalam tulisan baku Prancis!",
        "speakText": "Ces dossiers urgents ? Le directeur les a signés ce matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ne jetez pas ces bouteilles en verre ; on peut les recycler.",
        "reading": "/ɔ̃ pø le ʁə.si.kle/",
        "meaning": "Jangan buang botol-botol kaca ini; kita bisa mendaur ulangnya.",
        "mnemonic": "Posisi: Verba 1 + [le/la/les] + Verba Dasar.",
        "speakText": "Ne jetez pas ces bouteilles en verre ; on peut les recycler.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je le vois",
        "reading": "/ʒə lə vwa/",
        "meaning": "saya melihatnya (benda/pria)",
        "mnemonic": "'voir' tidak memakai preposisi: 'Je vois ce film' -> 'Je le vois'.",
        "speakText": "je le vois",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je l’attends",
        "reading": "/ʒə la.tɑ̃/",
        "meaning": "saya menunggunya (vokal depan)",
        "mnemonic": "'attendre' dalam bahasa Prancis TIDAK butuh 'pour' atau 'à'! Langsung: j’attends Paul -> je l’attends.",
        "speakText": "je l’attends",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-003",
      "title": "Mengganti Benda & Orang Langsung (le, la, l’, les)",
      "formula": "Subjek + [me / te / le / la / l’ / nous / vous / les] + Kata Kerja",
      "formulaReading": "/ʒə lə vwa/ • /ʒə le.zaʃ.te/",
      "explanation": "Hindari mengulang nama barang atau orang berulang-ulang dengan menggantinya memakai kata ganti objek langsung le, la, l’, atau les tepat sebelum kata kerja.",
      "examples": [
        {
          "jp": "Ce livre est génial, je le lis tous les soirs.",
          "reading": "/ʒə lə li/",
          "id": "Buku ini keren, saya membacanya setiap malam."
        },
        {
          "jp": "Tes amis ? Oui, je les invite samedi.",
          "reading": "/ʒə le.zɛ̃.vit/",
          "id": "Teman-temanmu? Ya, saya mengundang mereka hari Sabtu."
        }
      ]
    }
  },
  "fr-a2-u3-pola-terapan": {
    "headline": "Menyelaraskan Akhiran Lampau Saat Objek Maju",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-003 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Non merci, je ne l’ai pas encore vue cette exposition.",
        "reading": "/ʒə nə le pɑ.zɑ̃.kɔʁ vy/",
        "meaning": "Tidak terima kasih, saya belum melihat pameran itu.",
        "mnemonic": "Urutan ketat: ne + [objek] + avoir/être + pas + lampau!",
        "speakText": "Non merci, je ne l’ai pas encore vue cette exposition.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "N’oublie pas ton passeport ; prends-le avec toi dès maintenant !",
        "reading": "/pʁɑ̃ lə a.vɛk twa/",
        "meaning": "Jangan lupa paspormu; bawalah benda itu bersamamu sekarang juga!",
        "mnemonic": "Pengecualian perintah positif: pakai tanda hubung! (Negatif: Ne le prends pas !).",
        "speakText": "N’oublie pas ton passeport ; prends-le avec toi dès maintenant !",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je la connais",
        "reading": "/ʒə la kɔ.nɛ/",
        "meaning": "saya mengenalnya (wanita/kota)",
        "mnemonic": "'connaître' langsung objek! Untuk wanita/kota feminin pakai 'la' di depan kata kerja.",
        "speakText": "je la connais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "vérifier",
        "reading": "/ve.ʁi.fje/",
        "meaning": "memeriksa / mengecek langsung",
        "mnemonic": "Juga langsung ke objek: vérifier le billet -> le vérifier.",
        "speakText": "vérifier",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-003",
      "title": "Mengganti Benda & Orang Langsung (le, la, l’, les)",
      "formula": "Subjek + [me / te / le / la / l’ / nous / vous / les] + Kata Kerja",
      "formulaReading": "/ʒə lə vwa/ • /ʒə le.zaʃ.te/",
      "explanation": "Hindari mengulang nama barang atau orang berulang-ulang dengan menggantinya memakai kata ganti objek langsung le, la, l’, atau les tepat sebelum kata kerja.",
      "examples": [
        {
          "jp": "Ce livre est génial, je le lis tous les soirs.",
          "reading": "/ʒə lə li/",
          "id": "Buku ini keren, saya membacanya setiap malam."
        },
        {
          "jp": "Tes amis ? Oui, je les invite samedi.",
          "reading": "/ʒə le.zɛ̃.vit/",
          "id": "Teman-temanmu? Ya, saya mengundang mereka hari Sabtu."
        }
      ]
    }
  },
  "fr-a2-u3-dengar-baca": {
    "headline": "Memahami Dialog Ringkas di Toko Buku",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce nouveau roman est captivant ; je le lis chaque soir.",
        "reading": "/ʒə lə li/",
        "meaning": "Novel baru ini memikat; saya membacanya setiap malam.",
        "mnemonic": "Tanpa perlu menulis 'ce roman' dua kali.",
        "speakText": "Ce nouveau roman est captivant ; je le lis chaque soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je l’attends",
        "reading": "/ʒə la.tɑ̃/",
        "meaning": "saya menunggunya (vokal depan)",
        "mnemonic": "'attendre' dalam bahasa Prancis TIDAK butuh 'pour' atau 'à'! Langsung: j’attends Paul -> je l’attends.",
        "speakText": "je l’attends",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "tu l’as lu",
        "reading": "/ty la ly/",
        "meaning": "kamu sudah membacanya",
        "mnemonic": "Dalam bentuk lampau, kata ganti selalu berdiri di depan kata bantu 'avoir': 'tu l’as lu'.",
        "speakText": "Je l’ai lu",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "je la connais",
        "reading": "/ʒə la kɔ.nɛ/",
        "meaning": "saya mengenalnya (wanita/kota)",
        "mnemonic": "'connaître' langsung objek! Untuk wanita/kota feminin pakai 'la' di depan kata kerja.",
        "speakText": "je la connais",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je l’ai trouvée",
        "reading": "/ʒə le tʁu.ve/",
        "meaning": "saya sudah menemukannya (objek feminin)",
        "mnemonic": "Karena objek 'la clé' feminin berdiri di depan 'avoir', participe passé mendapat -e ekstra!",
        "speakText": "je l’ai trouvée",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-003",
      "title": "Mengganti Benda & Orang Langsung (le, la, l’, les)",
      "formula": "Subjek + [me / te / le / la / l’ / nous / vous / les] + Kata Kerja",
      "formulaReading": "/ʒə lə vwa/ • /ʒə le.zaʃ.te/",
      "explanation": "Hindari mengulang nama barang atau orang berulang-ulang dengan menggantinya memakai kata ganti objek langsung le, la, l’, atau les tepat sebelum kata kerja.",
      "examples": [
        {
          "jp": "Ce livre est génial, je le lis tous les soirs.",
          "reading": "/ʒə lə li/",
          "id": "Buku ini keren, saya membacanya setiap malam."
        },
        {
          "jp": "Tes amis ? Oui, je les invite samedi.",
          "reading": "/ʒə le.zɛ̃.vit/",
          "id": "Teman-temanmu? Ya, saya mengundang mereka hari Sabtu."
        }
      ]
    }
  },
  "fr-a2-u3-bicara-rakit": {
    "headline": "Menjawab Pertanyaan Tanpa Mengulang Benda",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merujuk Objek Langsung Tanpa Mengulang'.",
    "items": [
      {
        "symbol": "Ce nouveau roman est captivant ; je le lis chaque soir.",
        "reading": "/ʒə lə li/",
        "meaning": "Novel baru ini memikat; saya membacanya setiap malam.",
        "mnemonic": "Tanpa perlu menulis 'ce roman' dua kali.",
        "speakText": "Ce nouveau roman est captivant ; je le lis chaque soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je les achète",
        "reading": "/ʒə le.za.ʃɛt/",
        "meaning": "saya membelinya (jamak)",
        "mnemonic": "Jika bendanya banyak dan jelas spesifik ('ces pommes'), gantikan dengan 'les' + bunyi liaison /z/.",
        "speakText": "je les achète",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "N’oublie pas ton passeport ; prends-le avec toi dès maintenant !",
        "reading": "/pʁɑ̃ lə a.vɛk twa/",
        "meaning": "Jangan lupa paspormu; bawalah benda itu bersamamu sekarang juga!",
        "mnemonic": "Pengecualian perintah positif: pakai tanda hubung! (Negatif: Ne le prends pas !).",
        "speakText": "N’oublie pas ton passeport ; prends-le avec toi dès maintenant !",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je le vois",
        "reading": "/ʒə lə vwa/",
        "meaning": "saya melihatnya (benda/pria)",
        "mnemonic": "'voir' tidak memakai preposisi: 'Je vois ce film' -> 'Je le vois'.",
        "speakText": "je le vois",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "retrouver",
        "reading": "/ʁə.tʁu.ve/",
        "meaning": "bertemu kembali / menemukan lagi",
        "mnemonic": "Dipakai saat bertemu teman sesuai janji: 'Je te retrouve au café'.",
        "speakText": "retrouver",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-003",
      "title": "Mengganti Benda & Orang Langsung (le, la, l’, les)",
      "formula": "Subjek + [me / te / le / la / l’ / nous / vous / les] + Kata Kerja",
      "formulaReading": "/ʒə lə vwa/ • /ʒə le.zaʃ.te/",
      "explanation": "Hindari mengulang nama barang atau orang berulang-ulang dengan menggantinya memakai kata ganti objek langsung le, la, l’, atau les tepat sebelum kata kerja.",
      "examples": [
        {
          "jp": "Ce livre est génial, je le lis tous les soirs.",
          "reading": "/ʒə lə li/",
          "id": "Buku ini keren, saya membacanya setiap malam."
        },
        {
          "jp": "Tes amis ? Oui, je les invite samedi.",
          "reading": "/ʒə le.zɛ̃.vit/",
          "id": "Teman-temanmu? Ya, saya mengundang mereka hari Sabtu."
        }
      ]
    }
  },
  "fr-a2-u4-kosakata-dasar": {
    "headline": "Mengenal Kata Kerja Berpasangan Kepada",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merujuk Penerima Pesan, Hadiah & Jawaban' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "téléphoner à",
        "reading": "/te.le.fɔ.ne a/",
        "meaning": "menelepon (kepada seseorang)",
        "mnemonic": "Hati-hati! Berbeda dengan Inggris, Prancis selalu memakai 'à' -> je lui téléphone!",
        "speakText": "téléphoner à",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je lui écris",
        "reading": "/ʒə lɥi e.kʁi/",
        "meaning": "saya menulis surat/pesan padanya",
        "mnemonic": "'écrire à quelqu’un' -> satu orang baik pria atau wanita selalu 'lui' (bukan 'elle'!).",
        "speakText": "je lui écris",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je leur parle",
        "reading": "/ʒə lœʁ paʁl/",
        "meaning": "saya berbicara kepada mereka",
        "mnemonic": "'parler à plusieurs personnes' -> 'leur' (tanpa huruf -s!) di depan kata kerja.",
        "speakText": "je leur parle",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Lucie attend ta réponse ; tu devrais lui téléphoner ce soir.",
        "reading": "/ty də.vʁɛ lɥi te.le.fɔ.ne/",
        "meaning": "Lucie menunggu jawabanmu; sebaiknya kamu meneleponnya malam ini.",
        "mnemonic": "'lui' tidak membedakan jenis kelamin saat mengganti penerima!",
        "speakText": "Lucie attend ta réponse ; tu devrais lui téléphoner ce soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "répondre à",
        "reading": "/ʁe.pɔ̃dʁ a/",
        "meaning": "menjawab / membalas kepada",
        "mnemonic": "Memerlukan 'à' sebelum penerima: répondre au client -> lui répondre.",
        "speakText": "répondre à",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-004",
      "title": "Mengganti Penerima Tindakan Orang (lui & leur)",
      "formula": "Subjek + [me / te / lui / nous / vous / leur] + Verba ber-'à' (parler à, donner à...)",
      "formulaReading": "/ʒə lɥi paʁl/ • /ʒə lœʁ e.kʁi/",
      "explanation": "Untuk kata kerja yang menyambung ke seseorang melalui preposisi 'à' (parler à, téléphoner à, écrire à, offrir à), gantikan si penerima memakai lui (tunggal) atau leur (jamak).",
      "examples": [
        {
          "jp": "Paul attend notre appel ; je lui téléphone tout de suite.",
          "reading": "/ʒə lɥi te.le.fɔn/",
          "id": "Paul menunggu panggilan kita; saya langsung meneleponnya."
        },
        {
          "jp": "Mes parents fêtent leur anniversaire ; je leur offre un voyage.",
          "reading": "/ʒə lœʁ ɔfʁ/",
          "id": "Orang tua saya merayakan ulang tahun; saya menghadiahi mereka wisata."
        }
      ]
    }
  },
  "fr-a2-u4-kosakata-konteks": {
    "headline": "Membedakan Kepada Satu atau Banyak Orang",
    "subtitle": "Perluas kosakata 'Merujuk Penerima Pesan, Hadiah & Jawaban' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "offrir",
        "reading": "/ɔ.fʁiʁ/",
        "meaning": "menghadiahi / memberi dengan tulus",
        "mnemonic": "Pola baku: offrir quelque chose à quelqu’un -> Je lui offre un livre.",
        "speakText": "offrir",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "conseiller",
        "reading": "/kɔ̃.sɛ.je/",
        "meaning": "menyarankan / menasihati kepada",
        "mnemonic": "Memakai penerima tak langsung: conseiller à quelqu’un de faire -> Je lui conseille...",
        "speakText": "conseiller",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "rendre visite à",
        "reading": "/ʁɑ̃dʁ vi.zit a/",
        "meaning": "menjenguk / bertamu ke seseorang",
        "mnemonic": "Untuk manusia WAJIB 'rendre visite à' (bukan 'visiter'!), sehingga diganti menjadi 'lui/leur rendre visite'!",
        "speakText": "rendre visite à",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nos clients posent des questions, et nous leur répondons vite.",
        "reading": "/nu lœʁ ʁe.pɔ̃.dɔ̃/",
        "meaning": "Para klien kami bertanya, dan kami membalas mereka dengan cepat.",
        "mnemonic": "'leur' kata ganti sebelum verba TIDAK PERNAH memakai huruf -s.",
        "speakText": "Nos clients posent des questions, et nous leur répondons vite.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "prêter",
        "reading": "/pʁɛ.te/",
        "meaning": "meminjamkan kepada",
        "mnemonic": "Meminjamkan ke teman = prêter à quelqu’un -> Tu peux lui prêter ton cahier ?",
        "speakText": "prêter",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-004",
      "title": "Mengganti Penerima Tindakan Orang (lui & leur)",
      "formula": "Subjek + [me / te / lui / nous / vous / leur] + Verba ber-'à' (parler à, donner à...)",
      "formulaReading": "/ʒə lɥi paʁl/ • /ʒə lœʁ e.kʁi/",
      "explanation": "Untuk kata kerja yang menyambung ke seseorang melalui preposisi 'à' (parler à, téléphoner à, écrire à, offrir à), gantikan si penerima memakai lui (tunggal) atau leur (jamak).",
      "examples": [
        {
          "jp": "Paul attend notre appel ; je lui téléphone tout de suite.",
          "reading": "/ʒə lɥi te.le.fɔn/",
          "id": "Paul menunggu panggilan kita; saya langsung meneleponnya."
        },
        {
          "jp": "Mes parents fêtent leur anniversaire ; je leur offre un voyage.",
          "reading": "/ʒə lœʁ ɔfʁ/",
          "id": "Orang tua saya merayakan ulang tahun; saya menghadiahi mereka wisata."
        }
      ]
    }
  },
  "fr-a2-u4-pola-utama": {
    "headline": "Memasang lui dan leur di Depan Verba",
    "subtitle": "Pahami rumus GP-FR-A2-004 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Je lui ai envoyé tous les documents par courriel hier.",
        "reading": "/ʒə lɥi e ɑ̃.vwa.je/",
        "meaning": "Saya sudah mengirimkan seluruh dokumen kepadanya via email kemarin.",
        "mnemonic": "Posisi: Je + lui + ai + envoyé.",
        "speakText": "Je lui ai envoyé tous les documents par courriel hier.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ces enfants ont faim ; leur mère leur prépare une bonne soupe.",
        "reading": "/lœʁ mɛʁ lœʁ pʁe.paʁ/",
        "meaning": "Anak-anak itu lapar; ibu mereka menyiapkan sup hangat untuk mereka.",
        "mnemonic": "'préparer un plat à quelqu’un' -> pakai leur.",
        "speakText": "Ces enfants ont faim ; leur mère leur prépare une bonne soupe.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "téléphoner à",
        "reading": "/te.le.fɔ.ne a/",
        "meaning": "menelepon (kepada seseorang)",
        "mnemonic": "Hati-hati! Berbeda dengan Inggris, Prancis selalu memakai 'à' -> je lui téléphone!",
        "speakText": "téléphoner à",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je leur parle",
        "reading": "/ʒə lœʁ paʁl/",
        "meaning": "saya berbicara kepada mereka",
        "mnemonic": "'parler à plusieurs personnes' -> 'leur' (tanpa huruf -s!) di depan kata kerja.",
        "speakText": "je leur parle",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-004",
      "title": "Mengganti Penerima Tindakan Orang (lui & leur)",
      "formula": "Subjek + [me / te / lui / nous / vous / leur] + Verba ber-'à' (parler à, donner à...)",
      "formulaReading": "/ʒə lɥi paʁl/ • /ʒə lœʁ e.kʁi/",
      "explanation": "Untuk kata kerja yang menyambung ke seseorang melalui preposisi 'à' (parler à, téléphoner à, écrire à, offrir à), gantikan si penerima memakai lui (tunggal) atau leur (jamak).",
      "examples": [
        {
          "jp": "Paul attend notre appel ; je lui téléphone tout de suite.",
          "reading": "/ʒə lɥi te.le.fɔn/",
          "id": "Paul menunggu panggilan kita; saya langsung meneleponnya."
        },
        {
          "jp": "Mes parents fêtent leur anniversaire ; je leur offre un voyage.",
          "reading": "/ʒə lœʁ ɔfʁ/",
          "id": "Orang tua saya merayakan ulang tahun; saya menghadiahi mereka wisata."
        }
      ]
    }
  },
  "fr-a2-u4-pola-terapan": {
    "headline": "Menyusun Pola Dua Kata Kerja berurutan",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-004 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ne lui dis pas encore le secret, c’est une surprise !",
        "reading": "/nə lɥi di pɑ/",
        "meaning": "Jangan beritahu dia rahasianya dulu, ini kejutan!",
        "mnemonic": "Pada bentuk positif: 'Dis-lui la vérité !'.",
        "speakText": "Ne lui dis pas encore le secret, c’est une surprise !",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous connaissez mes cousins ? Oui, nous leur avons rendu visite dimanche.",
        "reading": "/nu lœʁ a.vɔ̃ ʁɑ̃.dy vi.zit/",
        "meaning": "Anda kenal sepupu-sepupu saya? Ya, kami menjenguk mereka hari Minggu lalu.",
        "mnemonic": "Aturan emas: rendre visite À + orang -> leur!",
        "speakText": "Vous connaissez mes cousins ? Oui, nous leur avons rendu visite dimanche.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je lui écris",
        "reading": "/ʒə lɥi e.kʁi/",
        "meaning": "saya menulis surat/pesan padanya",
        "mnemonic": "'écrire à quelqu’un' -> satu orang baik pria atau wanita selalu 'lui' (bukan 'elle'!).",
        "speakText": "je lui écris",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "conseiller",
        "reading": "/kɔ̃.sɛ.je/",
        "meaning": "menyarankan / menasihati kepada",
        "mnemonic": "Memakai penerima tak langsung: conseiller à quelqu’un de faire -> Je lui conseille...",
        "speakText": "conseiller",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-004",
      "title": "Mengganti Penerima Tindakan Orang (lui & leur)",
      "formula": "Subjek + [me / te / lui / nous / vous / leur] + Verba ber-'à' (parler à, donner à...)",
      "formulaReading": "/ʒə lɥi paʁl/ • /ʒə lœʁ e.kʁi/",
      "explanation": "Untuk kata kerja yang menyambung ke seseorang melalui preposisi 'à' (parler à, téléphoner à, écrire à, offrir à), gantikan si penerima memakai lui (tunggal) atau leur (jamak).",
      "examples": [
        {
          "jp": "Paul attend notre appel ; je lui téléphone tout de suite.",
          "reading": "/ʒə lɥi te.le.fɔn/",
          "id": "Paul menunggu panggilan kita; saya langsung meneleponnya."
        },
        {
          "jp": "Mes parents fêtent leur anniversaire ; je leur offre un voyage.",
          "reading": "/ʒə lœʁ ɔfʁ/",
          "id": "Orang tua saya merayakan ulang tahun; saya menghadiahi mereka wisata."
        }
      ]
    }
  },
  "fr-a2-u4-dengar-baca": {
    "headline": "Memahami Percakapan Kirim Pesan & Kado",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Lucie attend ta réponse ; tu devrais lui téléphoner ce soir.",
        "reading": "/ty də.vʁɛ lɥi te.le.fɔ.ne/",
        "meaning": "Lucie menunggu jawabanmu; sebaiknya kamu meneleponnya malam ini.",
        "mnemonic": "'lui' tidak membedakan jenis kelamin saat mengganti penerima!",
        "speakText": "Lucie attend ta réponse ; tu devrais lui téléphoner ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je leur parle",
        "reading": "/ʒə lœʁ paʁl/",
        "meaning": "saya berbicara kepada mereka",
        "mnemonic": "'parler à plusieurs personnes' -> 'leur' (tanpa huruf -s!) di depan kata kerja.",
        "speakText": "je leur parle",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "offrir",
        "reading": "/ɔ.fʁiʁ/",
        "meaning": "menghadiahi / memberi dengan tulus",
        "mnemonic": "Pola baku: offrir quelque chose à quelqu’un -> Je lui offre un livre.",
        "speakText": "offrir",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "je lui écris",
        "reading": "/ʒə lɥi e.kʁi/",
        "meaning": "saya menulis surat/pesan padanya",
        "mnemonic": "'écrire à quelqu’un' -> satu orang baik pria atau wanita selalu 'lui' (bukan 'elle'!).",
        "speakText": "je lui écris",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "prêter",
        "reading": "/pʁɛ.te/",
        "meaning": "meminjamkan kepada",
        "mnemonic": "Meminjamkan ke teman = prêter à quelqu’un -> Tu peux lui prêter ton cahier ?",
        "speakText": "prêter",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-004",
      "title": "Mengganti Penerima Tindakan Orang (lui & leur)",
      "formula": "Subjek + [me / te / lui / nous / vous / leur] + Verba ber-'à' (parler à, donner à...)",
      "formulaReading": "/ʒə lɥi paʁl/ • /ʒə lœʁ e.kʁi/",
      "explanation": "Untuk kata kerja yang menyambung ke seseorang melalui preposisi 'à' (parler à, téléphoner à, écrire à, offrir à), gantikan si penerima memakai lui (tunggal) atau leur (jamak).",
      "examples": [
        {
          "jp": "Paul attend notre appel ; je lui téléphone tout de suite.",
          "reading": "/ʒə lɥi te.le.fɔn/",
          "id": "Paul menunggu panggilan kita; saya langsung meneleponnya."
        },
        {
          "jp": "Mes parents fêtent leur anniversaire ; je leur offre un voyage.",
          "reading": "/ʒə lœʁ ɔfʁ/",
          "id": "Orang tua saya merayakan ulang tahun; saya menghadiahi mereka wisata."
        }
      ]
    }
  },
  "fr-a2-u4-bicara-rakit": {
    "headline": "Berbicara Ringkas tentang Rekan & Keluarga",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merujuk Penerima Pesan, Hadiah & Jawaban'.",
    "items": [
      {
        "symbol": "Lucie attend ta réponse ; tu devrais lui téléphoner ce soir.",
        "reading": "/ty də.vʁɛ lɥi te.le.fɔ.ne/",
        "meaning": "Lucie menunggu jawabanmu; sebaiknya kamu meneleponnya malam ini.",
        "mnemonic": "'lui' tidak membedakan jenis kelamin saat mengganti penerima!",
        "speakText": "Lucie attend ta réponse ; tu devrais lui téléphoner ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "répondre à",
        "reading": "/ʁe.pɔ̃dʁ a/",
        "meaning": "menjawab / membalas kepada",
        "mnemonic": "Memerlukan 'à' sebelum penerima: répondre au client -> lui répondre.",
        "speakText": "répondre à",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Vous connaissez mes cousins ? Oui, nous leur avons rendu visite dimanche.",
        "reading": "/nu lœʁ a.vɔ̃ ʁɑ̃.dy vi.zit/",
        "meaning": "Anda kenal sepupu-sepupu saya? Ya, kami menjenguk mereka hari Minggu lalu.",
        "mnemonic": "Aturan emas: rendre visite À + orang -> leur!",
        "speakText": "Vous connaissez mes cousins ? Oui, nous leur avons rendu visite dimanche.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "téléphoner à",
        "reading": "/te.le.fɔ.ne a/",
        "meaning": "menelepon (kepada seseorang)",
        "mnemonic": "Hati-hati! Berbeda dengan Inggris, Prancis selalu memakai 'à' -> je lui téléphone!",
        "speakText": "téléphoner à",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "rendre visite à",
        "reading": "/ʁɑ̃dʁ vi.zit a/",
        "meaning": "menjenguk / bertamu ke seseorang",
        "mnemonic": "Untuk manusia WAJIB 'rendre visite à' (bukan 'visiter'!), sehingga diganti menjadi 'lui/leur rendre visite'!",
        "speakText": "rendre visite à",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-004",
      "title": "Mengganti Penerima Tindakan Orang (lui & leur)",
      "formula": "Subjek + [me / te / lui / nous / vous / leur] + Verba ber-'à' (parler à, donner à...)",
      "formulaReading": "/ʒə lɥi paʁl/ • /ʒə lœʁ e.kʁi/",
      "explanation": "Untuk kata kerja yang menyambung ke seseorang melalui preposisi 'à' (parler à, téléphoner à, écrire à, offrir à), gantikan si penerima memakai lui (tunggal) atau leur (jamak).",
      "examples": [
        {
          "jp": "Paul attend notre appel ; je lui téléphone tout de suite.",
          "reading": "/ʒə lɥi te.le.fɔn/",
          "id": "Paul menunggu panggilan kita; saya langsung meneleponnya."
        },
        {
          "jp": "Mes parents fêtent leur anniversaire ; je leur offre un voyage.",
          "reading": "/ʒə lœʁ ɔfʁ/",
          "id": "Orang tua saya merayakan ulang tahun; saya menghadiahi mereka wisata."
        }
      ]
    }
  },
  "fr-a2-u5-kosakata-dasar": {
    "headline": "Mengenal Kata Kerja Impian & Target Kerja",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merancang Karier & Impian Masa Depan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "l’année prochaine",
        "reading": "/la.ne pʁɔ.ʃɛn/",
        "meaning": "tahun depan",
        "mnemonic": "Keterangan waktu jarak jauh yang secara alami mengajak pemakaian futur simple.",
        "speakText": "l’année prochaine",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je serai",
        "reading": "/ʒə sə.ʁe/",
        "meaning": "saya akan menjadi / berada",
        "mnemonic": "Akar khusus 'être' -> 'ser-' untuk masa depan: je serai, tu seras, il sera.",
        "speakText": "je serai",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’aurai",
        "reading": "/ʒo.ʁe/",
        "meaning": "saya akan mempunyai / mendapatkan",
        "mnemonic": "Akar masa depan 'avoir' -> 'aur-': dibaca membulat /ʒo.ʁe/ (je), /ty o.ʁa/ (tu).",
        "speakText": "j’aurai",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Dans cinq ans, j’habiterai sûrement près de la mer.",
        "reading": "/ʒa.bi.tə.ʁe/",
        "meaning": "Dalam lima tahun ke depan, saya pasti akan tinggal di dekat laut.",
        "mnemonic": "Jangan membuang '-er' sebelum akhiran futur simple!",
        "speakText": "Dans cinq ans, j’habiterai sûrement près de la mer.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’irai",
        "reading": "/ʒi.ʁe/",
        "meaning": "saya akan pergi (ke)",
        "mnemonic": "Bentuk pendek & wajib hafal dari 'aller': j’irai (/ʒi.ʁe/), nous irons (/nu.zi.ʁɔ̃/).",
        "speakText": "j’irai",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-005",
      "title": "Merancang Masa Depan & Karier Jangka Panjang (Futur)",
      "formula": "Kata Kerja Dasar (-er / -ir / -r) + [-ai / -as / -a / -ons / -ez / -ont]",
      "formulaReading": "/ʒə paʁ.lə.ʁe/ • /ʒi.ʁe/ • /il sə.ʁa/",
      "explanation": "Gunakan futur simple untuk rencana jangka panjang, ramalan cuaca resmi, janji masa depan, maupun impian karier tahun-tahun mendatang.",
      "examples": [
        {
          "jp": "L’année prochaine, je finirai mes études et je travaillerai à Lyon.",
          "reading": "/ʒə fi.ni.ʁe/",
          "id": "Tahun depan saya akan menyelesaikan studi dan bekerja di Lyon."
        },
        {
          "jp": "Demain, il fera beau et nous irons à la plage.",
          "reading": "/il fə.ʁa bo e nu.zi.ʁɔ̃/",
          "id": "Besok cuaca akan cerah dan kita akan pergi ke pantai."
        }
      ]
    }
  },
  "fr-a2-u5-kosakata-konteks": {
    "headline": "Membahas Rencana Tahun Mendatang",
    "subtitle": "Perluas kosakata 'Merancang Karier & Impian Masa Depan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "il fera",
        "reading": "/il fə.ʁa/",
        "meaning": "cuacanya akan terasa / dia akan melakukan",
        "mnemonic": "Dari kata kerja 'faire' -> akar 'fer-': sangat lazim di prakiraan cuaca televisi Prancis!",
        "speakText": "il fera",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous viendrons",
        "reading": "/nu vjɛ̃.dʁɔ̃/",
        "meaning": "kami akan datang",
        "mnemonic": "Kata kerja 'venir' menyelipkan huruf 'd' pada akarnya: viendr-!",
        "speakText": "nous viendrons",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je prendrai",
        "reading": "/ʒə pʁɑ̃.dʁe/",
        "meaning": "saya akan mengambil / naik / memesan",
        "mnemonic": "Kata kerja berakhiran '-re' cukup menghilangkan huruf '-e' terakhir lalu ditempel '-ai': prendre -> prendrai.",
        "speakText": "je prendrai",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Si tu viens à Lyon, nous visiterons le vieux quartier ensemble.",
        "reading": "/nu vi.zi.tə.ʁɔ̃/",
        "meaning": "Jika kamu datang ke Lyon, kita akan mengunjungi kawasan kota tua bersama.",
        "mnemonic": "Ingat pasangan wajib: Si + présent -> futur!",
        "speakText": "Si tu viens à Lyon, nous visiterons le vieux quartier ensemble.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un diplôme",
        "reading": "/œ̃ di.plom/",
        "meaning": "ijazah / sertifikat gelar",
        "mnemonic": "Sangat identik dengan target pendidikan & kerja: obtenir un diplôme.",
        "speakText": "un diplôme",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-005",
      "title": "Merancang Masa Depan & Karier Jangka Panjang (Futur)",
      "formula": "Kata Kerja Dasar (-er / -ir / -r) + [-ai / -as / -a / -ons / -ez / -ont]",
      "formulaReading": "/ʒə paʁ.lə.ʁe/ • /ʒi.ʁe/ • /il sə.ʁa/",
      "explanation": "Gunakan futur simple untuk rencana jangka panjang, ramalan cuaca resmi, janji masa depan, maupun impian karier tahun-tahun mendatang.",
      "examples": [
        {
          "jp": "L’année prochaine, je finirai mes études et je travaillerai à Lyon.",
          "reading": "/ʒə fi.ni.ʁe/",
          "id": "Tahun depan saya akan menyelesaikan studi dan bekerja di Lyon."
        },
        {
          "jp": "Demain, il fera beau et nous irons à la plage.",
          "reading": "/il fə.ʁa bo e nu.zi.ʁɔ̃/",
          "id": "Besok cuaca akan cerah dan kita akan pergi ke pantai."
        }
      ]
    }
  },
  "fr-a2-u5-pola-utama": {
    "headline": "Merangkai Bentuk Masa Depan Teratur",
    "subtitle": "Pahami rumus GP-FR-A2-005 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Vous pourrez télécharger votre attestation dès lundi matin.",
        "reading": "/vu pu.ʁe/",
        "meaning": "Anda akan dapat mengunduh surat keterangan Anda mulai Senin pagi.",
        "mnemonic": "'pouvoir' punya akar ganda 'pourr-' untuk futur!",
        "speakText": "Vous pourrez télécharger votre attestation dès lundi matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Les travaux seront terminés avant le début de l’automne.",
        "reading": "/lə tʁa.vo sə.ʁɔ̃/",
        "meaning": "Pekerjaan perbaikan akan selesai sebelum awal musim gugur.",
        "mnemonic": "Bentuk jamak -ont (akan) berbeda dengan -ent di présent.",
        "speakText": "Les travaux seront terminés avant le début de l’automne.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "l’année prochaine",
        "reading": "/la.ne pʁɔ.ʃɛn/",
        "meaning": "tahun depan",
        "mnemonic": "Keterangan waktu jarak jauh yang secara alami mengajak pemakaian futur simple.",
        "speakText": "l’année prochaine",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "j’aurai",
        "reading": "/ʒo.ʁe/",
        "meaning": "saya akan mempunyai / mendapatkan",
        "mnemonic": "Akar masa depan 'avoir' -> 'aur-': dibaca membulat /ʒo.ʁe/ (je), /ty o.ʁa/ (tu).",
        "speakText": "j’aurai",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-005",
      "title": "Merancang Masa Depan & Karier Jangka Panjang (Futur)",
      "formula": "Kata Kerja Dasar (-er / -ir / -r) + [-ai / -as / -a / -ons / -ez / -ont]",
      "formulaReading": "/ʒə paʁ.lə.ʁe/ • /ʒi.ʁe/ • /il sə.ʁa/",
      "explanation": "Gunakan futur simple untuk rencana jangka panjang, ramalan cuaca resmi, janji masa depan, maupun impian karier tahun-tahun mendatang.",
      "examples": [
        {
          "jp": "L’année prochaine, je finirai mes études et je travaillerai à Lyon.",
          "reading": "/ʒə fi.ni.ʁe/",
          "id": "Tahun depan saya akan menyelesaikan studi dan bekerja di Lyon."
        },
        {
          "jp": "Demain, il fera beau et nous irons à la plage.",
          "reading": "/il fə.ʁa bo e nu.zi.ʁɔ̃/",
          "id": "Besok cuaca akan cerah dan kita akan pergi ke pantai."
        }
      ]
    }
  },
  "fr-a2-u5-pola-terapan": {
    "headline": "Mengenal Bentuk Khusus serai, aurai, irai",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-005 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Tu écriras souvent à tes parents depuis l’étranger ?",
        "reading": "/ty e.kʁi.ʁa/",
        "meaning": "Apakah kamu akan sering menyurati orang tuamu dari luar negeri?",
        "mnemonic": "Subjek 'tu' selalu memakai ujung '-as' pada masa depan.",
        "speakText": "Tu écriras souvent à tes parents depuis l’étranger ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Je ne ferai jamais la même erreur pendant le prochain examen.",
        "reading": "/ʒə nə fə.ʁe ʒa.mɛ/",
        "meaning": "Saya tidak akan pernah mengulangi kesalahan yang sama di ujian berikutnya.",
        "mnemonic": "Negatif mengapit kata kerja masa depan: ne ferai jamais.",
        "speakText": "Je ne ferai jamais la même erreur pendant le prochain examen.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je serai",
        "reading": "/ʒə sə.ʁe/",
        "meaning": "saya akan menjadi / berada",
        "mnemonic": "Akar khusus 'être' -> 'ser-' untuk masa depan: je serai, tu seras, il sera.",
        "speakText": "je serai",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous viendrons",
        "reading": "/nu vjɛ̃.dʁɔ̃/",
        "meaning": "kami akan datang",
        "mnemonic": "Kata kerja 'venir' menyelipkan huruf 'd' pada akarnya: viendr-!",
        "speakText": "nous viendrons",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-005",
      "title": "Merancang Masa Depan & Karier Jangka Panjang (Futur)",
      "formula": "Kata Kerja Dasar (-er / -ir / -r) + [-ai / -as / -a / -ons / -ez / -ont]",
      "formulaReading": "/ʒə paʁ.lə.ʁe/ • /ʒi.ʁe/ • /il sə.ʁa/",
      "explanation": "Gunakan futur simple untuk rencana jangka panjang, ramalan cuaca resmi, janji masa depan, maupun impian karier tahun-tahun mendatang.",
      "examples": [
        {
          "jp": "L’année prochaine, je finirai mes études et je travaillerai à Lyon.",
          "reading": "/ʒə fi.ni.ʁe/",
          "id": "Tahun depan saya akan menyelesaikan studi dan bekerja di Lyon."
        },
        {
          "jp": "Demain, il fera beau et nous irons à la plage.",
          "reading": "/il fə.ʁa bo e nu.zi.ʁɔ̃/",
          "id": "Besok cuaca akan cerah dan kita akan pergi ke pantai."
        }
      ]
    }
  },
  "fr-a2-u5-dengar-baca": {
    "headline": "Memahami Pengumuman Prediksi Cuaca Besok",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Dans cinq ans, j’habiterai sûrement près de la mer.",
        "reading": "/ʒa.bi.tə.ʁe/",
        "meaning": "Dalam lima tahun ke depan, saya pasti akan tinggal di dekat laut.",
        "mnemonic": "Jangan membuang '-er' sebelum akhiran futur simple!",
        "speakText": "Dans cinq ans, j’habiterai sûrement près de la mer.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’aurai",
        "reading": "/ʒo.ʁe/",
        "meaning": "saya akan mempunyai / mendapatkan",
        "mnemonic": "Akar masa depan 'avoir' -> 'aur-': dibaca membulat /ʒo.ʁe/ (je), /ty o.ʁa/ (tu).",
        "speakText": "j’aurai",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il fera",
        "reading": "/il fə.ʁa/",
        "meaning": "cuacanya akan terasa / dia akan melakukan",
        "mnemonic": "Dari kata kerja 'faire' -> akar 'fer-': sangat lazim di prakiraan cuaca televisi Prancis!",
        "speakText": "il fera",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "je serai",
        "reading": "/ʒə sə.ʁe/",
        "meaning": "saya akan menjadi / berada",
        "mnemonic": "Akar khusus 'être' -> 'ser-' untuk masa depan: je serai, tu seras, il sera.",
        "speakText": "je serai",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un diplôme",
        "reading": "/œ̃ di.plom/",
        "meaning": "ijazah / sertifikat gelar",
        "mnemonic": "Sangat identik dengan target pendidikan & kerja: obtenir un diplôme.",
        "speakText": "un diplôme",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-005",
      "title": "Merancang Masa Depan & Karier Jangka Panjang (Futur)",
      "formula": "Kata Kerja Dasar (-er / -ir / -r) + [-ai / -as / -a / -ons / -ez / -ont]",
      "formulaReading": "/ʒə paʁ.lə.ʁe/ • /ʒi.ʁe/ • /il sə.ʁa/",
      "explanation": "Gunakan futur simple untuk rencana jangka panjang, ramalan cuaca resmi, janji masa depan, maupun impian karier tahun-tahun mendatang.",
      "examples": [
        {
          "jp": "L’année prochaine, je finirai mes études et je travaillerai à Lyon.",
          "reading": "/ʒə fi.ni.ʁe/",
          "id": "Tahun depan saya akan menyelesaikan studi dan bekerja di Lyon."
        },
        {
          "jp": "Demain, il fera beau et nous irons à la plage.",
          "reading": "/il fə.ʁa bo e nu.zi.ʁɔ̃/",
          "id": "Besok cuaca akan cerah dan kita akan pergi ke pantai."
        }
      ]
    }
  },
  "fr-a2-u5-bicara-rakit": {
    "headline": "Menceritakan Target Karier dan Studimu",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merancang Karier & Impian Masa Depan'.",
    "items": [
      {
        "symbol": "Dans cinq ans, j’habiterai sûrement près de la mer.",
        "reading": "/ʒa.bi.tə.ʁe/",
        "meaning": "Dalam lima tahun ke depan, saya pasti akan tinggal di dekat laut.",
        "mnemonic": "Jangan membuang '-er' sebelum akhiran futur simple!",
        "speakText": "Dans cinq ans, j’habiterai sûrement près de la mer.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’irai",
        "reading": "/ʒi.ʁe/",
        "meaning": "saya akan pergi (ke)",
        "mnemonic": "Bentuk pendek & wajib hafal dari 'aller': j’irai (/ʒi.ʁe/), nous irons (/nu.zi.ʁɔ̃/).",
        "speakText": "j’irai",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Je ne ferai jamais la même erreur pendant le prochain examen.",
        "reading": "/ʒə nə fə.ʁe ʒa.mɛ/",
        "meaning": "Saya tidak akan pernah mengulangi kesalahan yang sama di ujian berikutnya.",
        "mnemonic": "Negatif mengapit kata kerja masa depan: ne ferai jamais.",
        "speakText": "Je ne ferai jamais la même erreur pendant le prochain examen.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "l’année prochaine",
        "reading": "/la.ne pʁɔ.ʃɛn/",
        "meaning": "tahun depan",
        "mnemonic": "Keterangan waktu jarak jauh yang secara alami mengajak pemakaian futur simple.",
        "speakText": "l’année prochaine",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "je prendrai",
        "reading": "/ʒə pʁɑ̃.dʁe/",
        "meaning": "saya akan mengambil / naik / memesan",
        "mnemonic": "Kata kerja berakhiran '-re' cukup menghilangkan huruf '-e' terakhir lalu ditempel '-ai': prendre -> prendrai.",
        "speakText": "je prendrai",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-005",
      "title": "Merancang Masa Depan & Karier Jangka Panjang (Futur)",
      "formula": "Kata Kerja Dasar (-er / -ir / -r) + [-ai / -as / -a / -ons / -ez / -ont]",
      "formulaReading": "/ʒə paʁ.lə.ʁe/ • /ʒi.ʁe/ • /il sə.ʁa/",
      "explanation": "Gunakan futur simple untuk rencana jangka panjang, ramalan cuaca resmi, janji masa depan, maupun impian karier tahun-tahun mendatang.",
      "examples": [
        {
          "jp": "L’année prochaine, je finirai mes études et je travaillerai à Lyon.",
          "reading": "/ʒə fi.ni.ʁe/",
          "id": "Tahun depan saya akan menyelesaikan studi dan bekerja di Lyon."
        },
        {
          "jp": "Demain, il fera beau et nous irons à la plage.",
          "reading": "/il fə.ʁa bo e nu.zi.ʁɔ̃/",
          "id": "Besok cuaca akan cerah dan kita akan pergi ke pantai."
        }
      ]
    }
  },
  "fr-a2-u6-kosakata-dasar": {
    "headline": "Mengenal Kata Penilai Kualitas & Harga",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Membandingkan Pilihan & Kualitas Terbaik' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "plus",
        "reading": "/ply/",
        "meaning": "lebih (... daripada)",
        "mnemonic": "Huruf 's' pada 'plus' tidak dibaca sebelum konsonan (/ply ɡʁɑ̃/), dan dibaca /z/ sebelum vokal (/ply.zɛ̃.te.ʁɛ.sɑ̃/).",
        "speakText": "plus",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "moins",
        "reading": "/mwɛ̃/",
        "meaning": "kurang / lebih sedikit (... daripada)",
        "mnemonic": "Membantu menilai keunggulan harga atau kelemahan produk tanpa terdengar kasar.",
        "speakText": "moins",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "meilleur",
        "reading": "/mɛ.jœʁ/",
        "meaning": "lebih baik / terbaik (untuk kata benda/sifat)",
        "mnemonic": "Jangan pernah mengucapkan *plus bon*! Wajib memakai 'meilleur(e)(s)'.",
        "speakText": "meilleur",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "L’avion est beaucoup plus cher que le train, mais plus rapide.",
        "reading": "/ply ʃɛʁ kə lə tʁɛ̃/",
        "meaning": "Pesawat jauh lebih mahal daripada kereta, tetapi lebih cepat.",
        "mnemonic": "Boleh ditambah 'beaucoup', tapi jangan pernah pakai 'très plus'!",
        "speakText": "L’avion est beaucoup plus cher que le train, mais plus rapide.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "mieux",
        "reading": "/mjø/",
        "meaning": "lebih baik / lebih lancar (untuk kata kerja)",
        "mnemonic": "Jika menerangkan kata kerja ('parler, travailler, dormir'), wajib pakai 'mieux'!",
        "speakText": "mieux",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-006",
      "title": "Membandingkan Kualitas, Jumlah & Pilihan Terbaik",
      "formula": "plus / moins / aussi + [Sifat] + que  •  meilleur (benda) vs mieux (cara/aksi)",
      "formulaReading": "/ply ɡʁɑ̃ kə/ • /lə mɛ.jœʁ/",
      "explanation": "Bandingkan kota, transportasi, restoran, atau harga memakai struktur perbandingan sifat, jumlah, serta bentuk khusus meilleur dan mieux.",
      "examples": [
        {
          "jp": "Le train est plus rapide que le bus, mais il est moins économique.",
          "reading": "/ply ʁa.pid kə/",
          "id": "Kereta lebih cepat daripada bus, namun kurang ekonomis."
        },
        {
          "jp": "Cette boulangerie fait les meilleurs croissants du quartier.",
          "reading": "/le mɛ.jœʁ kʁwa.sɑ̃/",
          "id": "Toko roti ini membuat croissant terbaik di kawasan ini."
        }
      ]
    }
  },
  "fr-a2-u6-kosakata-konteks": {
    "headline": "Memahami Perbedaan Kualitas Benda & Aksi",
    "subtitle": "Perluas kosakata 'Membandingkan Pilihan & Kualitas Terbaik' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "aussi",
        "reading": "/o.si/",
        "meaning": "sama (...-nya dengan)",
        "mnemonic": "Membandingkan dua hal setara kualitasnya memakai 'aussi + sifat + que'.",
        "speakText": "aussi",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "autant de",
        "reading": "/o.tɑ̃ də/",
        "meaning": "sama banyaknya (+ kata benda)",
        "mnemonic": "Begitu membandingkan jumlah benda, kata 'aussi' berubah menjadi 'autant de + benda + que'!",
        "speakText": "autant de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la meilleure",
        "reading": "/la mɛ.jœʁ/",
        "meaning": "yang terbaik (paling baik - feminin)",
        "mnemonic": "Dengan menambah 'le/la/les' di depan, perbandingan berubah menjadi puncak superlatif ('terbaik')!",
        "speakText": "la meilleure",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu dors beaucoup mieux quand la chambre est bien sombre.",
        "reading": "/ty dɔʁ bo.ku mjø/",
        "meaning": "Kamu tidur jauh lebih nyenyak ketika kamarnya cukup gelap.",
        "mnemonic": "Ingat pasangan: bon -> meilleur; bien -> mieux.",
        "speakText": "Tu dors beaucoup mieux quand la chambre est bien sombre.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pire",
        "reading": "/piʁ/",
        "meaning": "lebih buruk / terburuk (antonim meilleur)",
        "mnemonic": "Bentuk ringkas pengganti 'plus mauvais' saat menilai kondisi buruk atau cuaca terburuk.",
        "speakText": "pire",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-006",
      "title": "Membandingkan Kualitas, Jumlah & Pilihan Terbaik",
      "formula": "plus / moins / aussi + [Sifat] + que  •  meilleur (benda) vs mieux (cara/aksi)",
      "formulaReading": "/ply ɡʁɑ̃ kə/ • /lə mɛ.jœʁ/",
      "explanation": "Bandingkan kota, transportasi, restoran, atau harga memakai struktur perbandingan sifat, jumlah, serta bentuk khusus meilleur dan mieux.",
      "examples": [
        {
          "jp": "Le train est plus rapide que le bus, mais il est moins économique.",
          "reading": "/ply ʁa.pid kə/",
          "id": "Kereta lebih cepat daripada bus, namun kurang ekonomis."
        },
        {
          "jp": "Cette boulangerie fait les meilleurs croissants du quartier.",
          "reading": "/le mɛ.jœʁ kʁwa.sɑ̃/",
          "id": "Toko roti ini membuat croissant terbaik di kawasan ini."
        }
      ]
    }
  },
  "fr-a2-u6-pola-utama": {
    "headline": "Membandingkan Sifat dengan plus, moins, aussi",
    "subtitle": "Pahami rumus GP-FR-A2-006 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Cette nouvelle tablette coûte moins cher que l’ordinateur portable.",
        "reading": "/kut mwɛ̃ ʃɛʁ/",
        "meaning": "Tablet baru ini berharga lebih murah daripada laptop.",
        "mnemonic": "'coûter moins cher' = lebih murah harganya.",
        "speakText": "Cette nouvelle tablette coûte moins cher que l’ordinateur portable.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous lisons autant d’articles français que vous ce mois-ci.",
        "reading": "/o.tɑ̃ daʁ.tikl/",
        "meaning": "Kami membaca artikel Prancis sebanyak kalian bulan ini.",
        "mnemonic": "Setelah autant wajib menggunakan 'de/d’' tanpa des/du!",
        "speakText": "Nous lisons autant d’articles français que vous ce mois-ci.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "plus",
        "reading": "/ply/",
        "meaning": "lebih (... daripada)",
        "mnemonic": "Huruf 's' pada 'plus' tidak dibaca sebelum konsonan (/ply ɡʁɑ̃/), dan dibaca /z/ sebelum vokal (/ply.zɛ̃.te.ʁɛ.sɑ̃/).",
        "speakText": "plus",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "meilleur",
        "reading": "/mɛ.jœʁ/",
        "meaning": "lebih baik / terbaik (untuk kata benda/sifat)",
        "mnemonic": "Jangan pernah mengucapkan *plus bon*! Wajib memakai 'meilleur(e)(s)'.",
        "speakText": "meilleur",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-006",
      "title": "Membandingkan Kualitas, Jumlah & Pilihan Terbaik",
      "formula": "plus / moins / aussi + [Sifat] + que  •  meilleur (benda) vs mieux (cara/aksi)",
      "formulaReading": "/ply ɡʁɑ̃ kə/ • /lə mɛ.jœʁ/",
      "explanation": "Bandingkan kota, transportasi, restoran, atau harga memakai struktur perbandingan sifat, jumlah, serta bentuk khusus meilleur dan mieux.",
      "examples": [
        {
          "jp": "Le train est plus rapide que le bus, mais il est moins économique.",
          "reading": "/ply ʁa.pid kə/",
          "id": "Kereta lebih cepat daripada bus, namun kurang ekonomis."
        },
        {
          "jp": "Cette boulangerie fait les meilleurs croissants du quartier.",
          "reading": "/le mɛ.jœʁ kʁwa.sɑ̃/",
          "id": "Toko roti ini membuat croissant terbaik di kawasan ini."
        }
      ]
    }
  },
  "fr-a2-u6-pola-terapan": {
    "headline": "Memilih meilleur atau mieux Secara Akurat",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-006 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Le musée d’Orsay reste le musée le plus intéressant pour moi.",
        "reading": "/lə my.ze lə ply.zɛ̃.te.ʁɛ.sɑ̃/",
        "meaning": "Museum Orsay tetap merupakan museum paling menarik menurut saya.",
        "mnemonic": "Perhatikan pengulangan artikel jika sifat berada di belakang!",
        "speakText": "Le musée d’Orsay reste le musée le plus intéressant pour moi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est la meilleure décision que nous ayons prise pour l’équipe.",
        "reading": "/la mɛ.jœʁ de.si.zjɔ̃/",
        "meaning": "Ini adalah keputusan terbaik yang pernah kita ambil bagi tim.",
        "mnemonic": "'meilleur' menyesuaikan gender dan jamak (+e / +s).",
        "speakText": "C’est la meilleure décision que nous ayons prise pour l’équipe.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "moins",
        "reading": "/mwɛ̃/",
        "meaning": "kurang / lebih sedikit (... daripada)",
        "mnemonic": "Membantu menilai keunggulan harga atau kelemahan produk tanpa terdengar kasar.",
        "speakText": "moins",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "autant de",
        "reading": "/o.tɑ̃ də/",
        "meaning": "sama banyaknya (+ kata benda)",
        "mnemonic": "Begitu membandingkan jumlah benda, kata 'aussi' berubah menjadi 'autant de + benda + que'!",
        "speakText": "autant de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-006",
      "title": "Membandingkan Kualitas, Jumlah & Pilihan Terbaik",
      "formula": "plus / moins / aussi + [Sifat] + que  •  meilleur (benda) vs mieux (cara/aksi)",
      "formulaReading": "/ply ɡʁɑ̃ kə/ • /lə mɛ.jœʁ/",
      "explanation": "Bandingkan kota, transportasi, restoran, atau harga memakai struktur perbandingan sifat, jumlah, serta bentuk khusus meilleur dan mieux.",
      "examples": [
        {
          "jp": "Le train est plus rapide que le bus, mais il est moins économique.",
          "reading": "/ply ʁa.pid kə/",
          "id": "Kereta lebih cepat daripada bus, namun kurang ekonomis."
        },
        {
          "jp": "Cette boulangerie fait les meilleurs croissants du quartier.",
          "reading": "/le mɛ.jœʁ kʁwa.sɑ̃/",
          "id": "Toko roti ini membuat croissant terbaik di kawasan ini."
        }
      ]
    }
  },
  "fr-a2-u6-dengar-baca": {
    "headline": "Memahami Rekomendasi Restoran Terbaik",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "L’avion est beaucoup plus cher que le train, mais plus rapide.",
        "reading": "/ply ʃɛʁ kə lə tʁɛ̃/",
        "meaning": "Pesawat jauh lebih mahal daripada kereta, tetapi lebih cepat.",
        "mnemonic": "Boleh ditambah 'beaucoup', tapi jangan pernah pakai 'très plus'!",
        "speakText": "L’avion est beaucoup plus cher que le train, mais plus rapide.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "meilleur",
        "reading": "/mɛ.jœʁ/",
        "meaning": "lebih baik / terbaik (untuk kata benda/sifat)",
        "mnemonic": "Jangan pernah mengucapkan *plus bon*! Wajib memakai 'meilleur(e)(s)'.",
        "speakText": "meilleur",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aussi",
        "reading": "/o.si/",
        "meaning": "sama (...-nya dengan)",
        "mnemonic": "Membandingkan dua hal setara kualitasnya memakai 'aussi + sifat + que'.",
        "speakText": "aussi",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "moins",
        "reading": "/mwɛ̃/",
        "meaning": "kurang / lebih sedikit (... daripada)",
        "mnemonic": "Membantu menilai keunggulan harga atau kelemahan produk tanpa terdengar kasar.",
        "speakText": "moins",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pire",
        "reading": "/piʁ/",
        "meaning": "lebih buruk / terburuk (antonim meilleur)",
        "mnemonic": "Bentuk ringkas pengganti 'plus mauvais' saat menilai kondisi buruk atau cuaca terburuk.",
        "speakText": "pire",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-006",
      "title": "Membandingkan Kualitas, Jumlah & Pilihan Terbaik",
      "formula": "plus / moins / aussi + [Sifat] + que  •  meilleur (benda) vs mieux (cara/aksi)",
      "formulaReading": "/ply ɡʁɑ̃ kə/ • /lə mɛ.jœʁ/",
      "explanation": "Bandingkan kota, transportasi, restoran, atau harga memakai struktur perbandingan sifat, jumlah, serta bentuk khusus meilleur dan mieux.",
      "examples": [
        {
          "jp": "Le train est plus rapide que le bus, mais il est moins économique.",
          "reading": "/ply ʁa.pid kə/",
          "id": "Kereta lebih cepat daripada bus, namun kurang ekonomis."
        },
        {
          "jp": "Cette boulangerie fait les meilleurs croissants du quartier.",
          "reading": "/le mɛ.jœʁ kʁwa.sɑ̃/",
          "id": "Toko roti ini membuat croissant terbaik di kawasan ini."
        }
      ]
    }
  },
  "fr-a2-u6-bicara-rakit": {
    "headline": "Menimbang Dua Pilihan Belanja Harian",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Membandingkan Pilihan & Kualitas Terbaik'.",
    "items": [
      {
        "symbol": "L’avion est beaucoup plus cher que le train, mais plus rapide.",
        "reading": "/ply ʃɛʁ kə lə tʁɛ̃/",
        "meaning": "Pesawat jauh lebih mahal daripada kereta, tetapi lebih cepat.",
        "mnemonic": "Boleh ditambah 'beaucoup', tapi jangan pernah pakai 'très plus'!",
        "speakText": "L’avion est beaucoup plus cher que le train, mais plus rapide.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "mieux",
        "reading": "/mjø/",
        "meaning": "lebih baik / lebih lancar (untuk kata kerja)",
        "mnemonic": "Jika menerangkan kata kerja ('parler, travailler, dormir'), wajib pakai 'mieux'!",
        "speakText": "mieux",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "C’est la meilleure décision que nous ayons prise pour l’équipe.",
        "reading": "/la mɛ.jœʁ de.si.zjɔ̃/",
        "meaning": "Ini adalah keputusan terbaik yang pernah kita ambil bagi tim.",
        "mnemonic": "'meilleur' menyesuaikan gender dan jamak (+e / +s).",
        "speakText": "C’est la meilleure décision que nous ayons prise pour l’équipe.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "plus",
        "reading": "/ply/",
        "meaning": "lebih (... daripada)",
        "mnemonic": "Huruf 's' pada 'plus' tidak dibaca sebelum konsonan (/ply ɡʁɑ̃/), dan dibaca /z/ sebelum vokal (/ply.zɛ̃.te.ʁɛ.sɑ̃/).",
        "speakText": "plus",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la meilleure",
        "reading": "/la mɛ.jœʁ/",
        "meaning": "yang terbaik (paling baik - feminin)",
        "mnemonic": "Dengan menambah 'le/la/les' di depan, perbandingan berubah menjadi puncak superlatif ('terbaik')!",
        "speakText": "la meilleure",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-006",
      "title": "Membandingkan Kualitas, Jumlah & Pilihan Terbaik",
      "formula": "plus / moins / aussi + [Sifat] + que  •  meilleur (benda) vs mieux (cara/aksi)",
      "formulaReading": "/ply ɡʁɑ̃ kə/ • /lə mɛ.jœʁ/",
      "explanation": "Bandingkan kota, transportasi, restoran, atau harga memakai struktur perbandingan sifat, jumlah, serta bentuk khusus meilleur dan mieux.",
      "examples": [
        {
          "jp": "Le train est plus rapide que le bus, mais il est moins économique.",
          "reading": "/ply ʁa.pid kə/",
          "id": "Kereta lebih cepat daripada bus, namun kurang ekonomis."
        },
        {
          "jp": "Cette boulangerie fait les meilleurs croissants du quartier.",
          "reading": "/le mɛ.jœʁ kʁwa.sɑ̃/",
          "id": "Toko roti ini membuat croissant terbaik di kawasan ini."
        }
      ]
    }
  },
  "fr-a2-u7-kosakata-dasar": {
    "headline": "Menghubungkan Benda dan Orang di Sekitar",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merangkai Kalimat Penjelas Secara Mengalir' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "celui qui",
        "reading": "/sə.lɥi ki/",
        "meaning": "yang (orang/benda maskulin) ...",
        "mnemonic": "Sangat berguna di toko atau menunjuk orang: 'celui qui porte une veste bleue'.",
        "speakText": "celui qui",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ce que",
        "reading": "/sə kə/",
        "meaning": "apa yang ... (objek gagasan)",
        "mnemonic": "Jika tidak merujuk benda tertentu ('apa yang saya suka / apa yang dia beli'), gunakan 'ce que'!",
        "speakText": "ce que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ce qui",
        "reading": "/sə ki/",
        "meaning": "apa yang ... (subjek gagasan)",
        "mnemonic": "Jika diikuti kata kerja ('apa yang terjadi / apa yang penting'), gunakan 'ce qui'!",
        "speakText": "ce qui",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici mon voisin qui travaille dans le même immeuble que moi.",
        "reading": "/ki tʁa.vaj dɑ̃/",
        "meaning": "Inilah tetangga saya yang bekerja di gedung yang sama dengan saya.",
        "mnemonic": "'qui' diikuti langsung oleh kata kerja.",
        "speakText": "Voici mon voisin qui travaille dans le même immeuble que moi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la ville où",
        "reading": "/la vil u/",
        "meaning": "kota tempat / di mana ...",
        "mnemonic": "Untuk menjelaskan tempat atau waktu kejadian, penghubung alaminya adalah 'où' (tempat/saat di mana)!",
        "speakText": "la ville où",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-007",
      "title": "Menggabung Kalimat Penjelas dengan qui & que",
      "formula": "[Kata Benda] + qui + [Kata Kerja]  |  [Kata Benda] + que/qu’ + [Subjek + Kata Kerja]",
      "formulaReading": "/la pɛʁ.sɔn ki paʁl/ • /lə livʁ kə ʒə li/",
      "explanation": "Bangun kalimat lebih dewasa dan tidak terputus-putus dengan menggabungkan penjelas memakai qui (pengganti subjek) atau que/qu’ (pengganti objek).",
      "examples": [
        {
          "jp": "J’ai un collègue qui parle cinq langues couramment.",
          "reading": "/œ̃ kɔ.lɛɡ ki paʁl/",
          "id": "Saya punya rekan kerja yang berbicara lima bahasa dengan fasih."
        },
        {
          "jp": "Voici le rapport que j’ai préparé hier soir.",
          "reading": "/lə ʁa.pɔʁ kə ʒe pʁe.pa.ʁe/",
          "id": "Ini adalah laporan yang sudah saya siapkan kemarin malam."
        }
      ]
    }
  },
  "fr-a2-u7-kosakata-konteks": {
    "headline": "Menjelaskan Karya dan Benda Spesifik",
    "subtitle": "Perluas kosakata 'Merangkai Kalimat Penjelas Secara Mengalir' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "le jour où",
        "reading": "/lə ʒuʁ u/",
        "meaning": "hari ketika / saat ...",
        "mnemonic": "Bukan hanya tempat! Penghubung 'où' juga merujuk hari, bulan, atau tahun terjadinya momen penting.",
        "speakText": "le jour où",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’on",
        "reading": "/kɔ̃/",
        "meaning": "yang kita / orang ...",
        "mnemonic": "Elision alami saat 'que' diikuti subjek akrab 'on': le café qu’on aime.",
        "speakText": "qu’on",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qui cherche",
        "reading": "/ki ʃɛʁʃ/",
        "meaning": "yang sedang mencari",
        "mnemonic": "Contoh nyata penghubung subjek: jangan pernah menyingkat 'qui' sebelum vokal sekalipun!",
        "speakText": "qui cherche",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les billets que nous avons réservés sont sur mon téléphone.",
        "reading": "/kə nu.za.vɔ̃/",
        "meaning": "Tiket-tiket yang sudah kami pesan ada di ponsel saya.",
        "mnemonic": "Perhatikan tambahan '-s' pada 'réservés' mengikuti 'les billets'.",
        "speakText": "Les billets que nous avons réservés sont sur mon téléphone.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "expliquer",
        "reading": "/ɛks.pli.ke/",
        "meaning": "menjelaskan dengan rinci",
        "mnemonic": "Sangat sering hadir di klausa penjelas: l’article qui explique comment...",
        "speakText": "expliquer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-007",
      "title": "Menggabung Kalimat Penjelas dengan qui & que",
      "formula": "[Kata Benda] + qui + [Kata Kerja]  |  [Kata Benda] + que/qu’ + [Subjek + Kata Kerja]",
      "formulaReading": "/la pɛʁ.sɔn ki paʁl/ • /lə livʁ kə ʒə li/",
      "explanation": "Bangun kalimat lebih dewasa dan tidak terputus-putus dengan menggabungkan penjelas memakai qui (pengganti subjek) atau que/qu’ (pengganti objek).",
      "examples": [
        {
          "jp": "J’ai un collègue qui parle cinq langues couramment.",
          "reading": "/œ̃ kɔ.lɛɡ ki paʁl/",
          "id": "Saya punya rekan kerja yang berbicara lima bahasa dengan fasih."
        },
        {
          "jp": "Voici le rapport que j’ai préparé hier soir.",
          "reading": "/lə ʁa.pɔʁ kə ʒe pʁe.pa.ʁe/",
          "id": "Ini adalah laporan yang sudah saya siapkan kemarin malam."
        }
      ]
    }
  },
  "fr-a2-u7-pola-utama": {
    "headline": "Memilih qui atau que Sesudah Kata Benda",
    "subtitle": "Pahami rumus GP-FR-A2-007 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "L’actrice qui habite à côté de chez Paul parle trois langues.",
        "reading": "/ki a.bit a ko.te/",
        "meaning": "Aktris yang tinggal di sebelah rumah Paul berbicara tiga bahasa.",
        "mnemonic": "Hanya 'que' yang berubah menjadi 'qu’', 'qui' selalu utuh!",
        "speakText": "L’actrice qui habite à côté de chez Paul parle trois langues.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le restaurant où nous avons dîné vendredi était délicieux.",
        "reading": "/u nu.za.vɔ̃ di.ne/",
        "meaning": "Restoran tempat kami makan malam hari Jumat lalu lezat sekali.",
        "mnemonic": "Ingat bedakan: 'nous visitons le lieu' (que) vs 'nous mangeons dans ce lieu' (où)!",
        "speakText": "Le restaurant où nous avons dîné vendredi était délicieux.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "celui qui",
        "reading": "/sə.lɥi ki/",
        "meaning": "yang (orang/benda maskulin) ...",
        "mnemonic": "Sangat berguna di toko atau menunjuk orang: 'celui qui porte une veste bleue'.",
        "speakText": "celui qui",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ce qui",
        "reading": "/sə ki/",
        "meaning": "apa yang ... (subjek gagasan)",
        "mnemonic": "Jika diikuti kata kerja ('apa yang terjadi / apa yang penting'), gunakan 'ce qui'!",
        "speakText": "ce qui",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-007",
      "title": "Menggabung Kalimat Penjelas dengan qui & que",
      "formula": "[Kata Benda] + qui + [Kata Kerja]  |  [Kata Benda] + que/qu’ + [Subjek + Kata Kerja]",
      "formulaReading": "/la pɛʁ.sɔn ki paʁl/ • /lə livʁ kə ʒə li/",
      "explanation": "Bangun kalimat lebih dewasa dan tidak terputus-putus dengan menggabungkan penjelas memakai qui (pengganti subjek) atau que/qu’ (pengganti objek).",
      "examples": [
        {
          "jp": "J’ai un collègue qui parle cinq langues couramment.",
          "reading": "/œ̃ kɔ.lɛɡ ki paʁl/",
          "id": "Saya punya rekan kerja yang berbicara lima bahasa dengan fasih."
        },
        {
          "jp": "Voici le rapport que j’ai préparé hier soir.",
          "reading": "/lə ʁa.pɔʁ kə ʒe pʁe.pa.ʁe/",
          "id": "Ini adalah laporan yang sudah saya siapkan kemarin malam."
        }
      ]
    }
  },
  "fr-a2-u7-pola-terapan": {
    "headline": "Mengenal Penghubung Tempat dan Waktu",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-007 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Dis-moi franchement ce qui te plaît dans ce projet.",
        "reading": "/sə ki tə plɛ/",
        "meaning": "Katakan padaku terus terang apa yang membuatmu tertarik pada proyek ini.",
        "mnemonic": "'ce qui' berdiri sebagai subjek bagi kata kerjanya.",
        "speakText": "Dis-moi franchement ce qui te plaît dans ce projet.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "La recette qu’il a choisie est rapide et facile à cuisiner.",
        "reading": "/kil a ʃwa.zi/",
        "meaning": "Resep yang dia pilih sangat cepat dan mudah untuk dimasak.",
        "mnemonic": "Jangan pernah menuliskan 'que il' secara terpisah.",
        "speakText": "La recette qu’il a choisie est rapide et facile à cuisiner.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce que",
        "reading": "/sə kə/",
        "meaning": "apa yang ... (objek gagasan)",
        "mnemonic": "Jika tidak merujuk benda tertentu ('apa yang saya suka / apa yang dia beli'), gunakan 'ce que'!",
        "speakText": "ce que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qu’on",
        "reading": "/kɔ̃/",
        "meaning": "yang kita / orang ...",
        "mnemonic": "Elision alami saat 'que' diikuti subjek akrab 'on': le café qu’on aime.",
        "speakText": "qu’on",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-007",
      "title": "Menggabung Kalimat Penjelas dengan qui & que",
      "formula": "[Kata Benda] + qui + [Kata Kerja]  |  [Kata Benda] + que/qu’ + [Subjek + Kata Kerja]",
      "formulaReading": "/la pɛʁ.sɔn ki paʁl/ • /lə livʁ kə ʒə li/",
      "explanation": "Bangun kalimat lebih dewasa dan tidak terputus-putus dengan menggabungkan penjelas memakai qui (pengganti subjek) atau que/qu’ (pengganti objek).",
      "examples": [
        {
          "jp": "J’ai un collègue qui parle cinq langues couramment.",
          "reading": "/œ̃ kɔ.lɛɡ ki paʁl/",
          "id": "Saya punya rekan kerja yang berbicara lima bahasa dengan fasih."
        },
        {
          "jp": "Voici le rapport que j’ai préparé hier soir.",
          "reading": "/lə ʁa.pɔʁ kə ʒe pʁe.pa.ʁe/",
          "id": "Ini adalah laporan yang sudah saya siapkan kemarin malam."
        }
      ]
    }
  },
  "fr-a2-u7-dengar-baca": {
    "headline": "Memahami Deskripsi Produk dan Kota",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Voici mon voisin qui travaille dans le même immeuble que moi.",
        "reading": "/ki tʁa.vaj dɑ̃/",
        "meaning": "Inilah tetangga saya yang bekerja di gedung yang sama dengan saya.",
        "mnemonic": "'qui' diikuti langsung oleh kata kerja.",
        "speakText": "Voici mon voisin qui travaille dans le même immeuble que moi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ce qui",
        "reading": "/sə ki/",
        "meaning": "apa yang ... (subjek gagasan)",
        "mnemonic": "Jika diikuti kata kerja ('apa yang terjadi / apa yang penting'), gunakan 'ce qui'!",
        "speakText": "ce qui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "le jour où",
        "reading": "/lə ʒuʁ u/",
        "meaning": "hari ketika / saat ...",
        "mnemonic": "Bukan hanya tempat! Penghubung 'où' juga merujuk hari, bulan, atau tahun terjadinya momen penting.",
        "speakText": "le jour où",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "ce que",
        "reading": "/sə kə/",
        "meaning": "apa yang ... (objek gagasan)",
        "mnemonic": "Jika tidak merujuk benda tertentu ('apa yang saya suka / apa yang dia beli'), gunakan 'ce que'!",
        "speakText": "ce que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "expliquer",
        "reading": "/ɛks.pli.ke/",
        "meaning": "menjelaskan dengan rinci",
        "mnemonic": "Sangat sering hadir di klausa penjelas: l’article qui explique comment...",
        "speakText": "expliquer",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-007",
      "title": "Menggabung Kalimat Penjelas dengan qui & que",
      "formula": "[Kata Benda] + qui + [Kata Kerja]  |  [Kata Benda] + que/qu’ + [Subjek + Kata Kerja]",
      "formulaReading": "/la pɛʁ.sɔn ki paʁl/ • /lə livʁ kə ʒə li/",
      "explanation": "Bangun kalimat lebih dewasa dan tidak terputus-putus dengan menggabungkan penjelas memakai qui (pengganti subjek) atau que/qu’ (pengganti objek).",
      "examples": [
        {
          "jp": "J’ai un collègue qui parle cinq langues couramment.",
          "reading": "/œ̃ kɔ.lɛɡ ki paʁl/",
          "id": "Saya punya rekan kerja yang berbicara lima bahasa dengan fasih."
        },
        {
          "jp": "Voici le rapport que j’ai préparé hier soir.",
          "reading": "/lə ʁa.pɔʁ kə ʒe pʁe.pa.ʁe/",
          "id": "Ini adalah laporan yang sudah saya siapkan kemarin malam."
        }
      ]
    }
  },
  "fr-a2-u7-bicara-rakit": {
    "headline": "Menguraikan Benda Favorit Tanpa Terputus",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merangkai Kalimat Penjelas Secara Mengalir'.",
    "items": [
      {
        "symbol": "Voici mon voisin qui travaille dans le même immeuble que moi.",
        "reading": "/ki tʁa.vaj dɑ̃/",
        "meaning": "Inilah tetangga saya yang bekerja di gedung yang sama dengan saya.",
        "mnemonic": "'qui' diikuti langsung oleh kata kerja.",
        "speakText": "Voici mon voisin qui travaille dans le même immeuble que moi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la ville où",
        "reading": "/la vil u/",
        "meaning": "kota tempat / di mana ...",
        "mnemonic": "Untuk menjelaskan tempat atau waktu kejadian, penghubung alaminya adalah 'où' (tempat/saat di mana)!",
        "speakText": "la ville où",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "La recette qu’il a choisie est rapide et facile à cuisiner.",
        "reading": "/kil a ʃwa.zi/",
        "meaning": "Resep yang dia pilih sangat cepat dan mudah untuk dimasak.",
        "mnemonic": "Jangan pernah menuliskan 'que il' secara terpisah.",
        "speakText": "La recette qu’il a choisie est rapide et facile à cuisiner.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "celui qui",
        "reading": "/sə.lɥi ki/",
        "meaning": "yang (orang/benda maskulin) ...",
        "mnemonic": "Sangat berguna di toko atau menunjuk orang: 'celui qui porte une veste bleue'.",
        "speakText": "celui qui",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "qui cherche",
        "reading": "/ki ʃɛʁʃ/",
        "meaning": "yang sedang mencari",
        "mnemonic": "Contoh nyata penghubung subjek: jangan pernah menyingkat 'qui' sebelum vokal sekalipun!",
        "speakText": "qui cherche",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-007",
      "title": "Menggabung Kalimat Penjelas dengan qui & que",
      "formula": "[Kata Benda] + qui + [Kata Kerja]  |  [Kata Benda] + que/qu’ + [Subjek + Kata Kerja]",
      "formulaReading": "/la pɛʁ.sɔn ki paʁl/ • /lə livʁ kə ʒə li/",
      "explanation": "Bangun kalimat lebih dewasa dan tidak terputus-putus dengan menggabungkan penjelas memakai qui (pengganti subjek) atau que/qu’ (pengganti objek).",
      "examples": [
        {
          "jp": "J’ai un collègue qui parle cinq langues couramment.",
          "reading": "/œ̃ kɔ.lɛɡ ki paʁl/",
          "id": "Saya punya rekan kerja yang berbicara lima bahasa dengan fasih."
        },
        {
          "jp": "Voici le rapport que j’ai préparé hier soir.",
          "reading": "/lə ʁa.pɔʁ kə ʒe pʁe.pa.ʁe/",
          "id": "Ini adalah laporan yang sudah saya siapkan kemarin malam."
        }
      ]
    }
  },
  "fr-a2-u8-kosakata-dasar": {
    "headline": "Mengenal Ungkapan Sopan & Nasehat",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Meminta Tolong Secara Halus & Memberi Saran' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "pourriez-vous",
        "reading": "/pu.ʁje vu/",
        "meaning": "sudikah / bisakah Anda",
        "mnemonic": "Bentuk paling hormat untuk bertanya atau meminta bantuan kepada pegawai, guru, atau klien.",
        "speakText": "pourriez-vous",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’aimerais",
        "reading": "/ʒɛ.mə.ʁɛ/",
        "meaning": "saya ingin sekali / saya berharap",
        "mnemonic": "Variasi yang elegan untuk 'je voudrais' ketika menyatakan keinginan atau harapan pribadi.",
        "speakText": "j’aimerais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "tu devrais",
        "reading": "/ty də.vʁɛ/",
        "meaning": "sebaiknya kamu",
        "mnemonic": "Membungkus saran menjadi empati lembut ('kamu sebaiknya'), tidak terkesan menggurui.",
        "speakText": "tu devrais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Excusez-moi, pourriez-vous m’indiquer où se trouve la mairie ?",
        "reading": "/pu.ʁje vu mɛ̃.di.ke/",
        "meaning": "Permisi, sudikah Anda menunjukkan pada saya di mana letak balai kota?",
        "mnemonic": "Akhiran '-iez' (/je/) membedakan permohonan sopan dari 'pourrez' (futur).",
        "speakText": "Excusez-moi, pourriez-vous m’indiquer où se trouve la mairie ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je pourrais",
        "reading": "/ʒə pu.ʁɛ/",
        "meaning": "bolehkah saya / mungkinkah saya",
        "mnemonic": "Nada lebih merendah ketika meminta izin tambahan di tempat kerja atau sekolah.",
        "speakText": "je pourrais",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-008",
      "title": "Permintaan Sangat Sopan, Saran & Harapan (Conditionnel)",
      "formula": "Je voudrais / J’aimerais  •  Pourriez-vous / Est-ce que tu pourrais  •  Tu devrais + Infinitif",
      "formulaReading": "/pu.ʁje vu/ • /ty də.vʁɛ/",
      "explanation": "Haluskan permintaan layanan, utarakan keinginan impian, dan sampaikan saran hangat kepada teman tanpa terdengar memerintah dengan bentuk conditionnel.",
      "examples": [
        {
          "jp": "Pourriez-vous me montrer le chemin vers la gare ?",
          "reading": "/pu.ʁje vu mə mɔ̃.tʁe/",
          "id": "Sudikah Anda menunjukkan jalan menuju stasiun kepada saya?"
        },
        {
          "jp": "Tu as l’air fatigué, tu devrais dormir un peu plus.",
          "reading": "/ty də.vʁɛ dɔʁ.miʁ/",
          "id": "Kamu tampak lelah, sebaiknya kamu tidur lebih banyak sedikit."
        }
      ]
    }
  },
  "fr-a2-u8-kosakata-konteks": {
    "headline": "Mengungkapkan Keinginan & Harapan Pribadi",
    "subtitle": "Perluas kosakata 'Meminta Tolong Secara Halus & Memberi Saran' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "ça me ferait plaisir",
        "reading": "/sa mə fə.ʁɛ plɛ.ziʁ/",
        "meaning": "itu akan sangat menyenangkan bagiku",
        "mnemonic": "Kalimat penyambut hangat saat teman menawarkan diri datang atau mengajak keluar.",
        "speakText": "ça me ferait plaisir",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à votre place",
        "reading": "/a vɔtʁ plas/",
        "meaning": "seandainya saya di posisi Anda",
        "mnemonic": "Pembuka klasik sebelum memberikan saran objektif kepada rekan kerja atau teman.",
        "speakText": "à votre place",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "changer",
        "reading": "/ʃɑ̃.ʒe/",
        "meaning": "mengganti / menukar jadwal",
        "mnemonic": "Menukar jam pertemuan atau pakaian di toko: changer de taille / changer un billet.",
        "speakText": "changer",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Il pleut très fort ; à ta place, je prendrais un parapluie.",
        "reading": "/ʒə pʁɑ̃.dʁɛ/",
        "meaning": "Hujan turun deras sekali; seandainya aku di posisimu, aku akan membawa payung.",
        "mnemonic": "Perhatikan bunyi -ais (/ɛ/) pada akhir kata kerja saran.",
        "speakText": "Il pleut très fort ; à ta place, je prendrais un parapluie.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "accepter",
        "reading": "/ak.sɛp.te/",
        "meaning": "menerima (tawaran / kartu)",
        "mnemonic": "Lazim digunakan untuk persetujuan proyek maupun sistem pembayaran toko.",
        "speakText": "accepter",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-008",
      "title": "Permintaan Sangat Sopan, Saran & Harapan (Conditionnel)",
      "formula": "Je voudrais / J’aimerais  •  Pourriez-vous / Est-ce que tu pourrais  •  Tu devrais + Infinitif",
      "formulaReading": "/pu.ʁje vu/ • /ty də.vʁɛ/",
      "explanation": "Haluskan permintaan layanan, utarakan keinginan impian, dan sampaikan saran hangat kepada teman tanpa terdengar memerintah dengan bentuk conditionnel.",
      "examples": [
        {
          "jp": "Pourriez-vous me montrer le chemin vers la gare ?",
          "reading": "/pu.ʁje vu mə mɔ̃.tʁe/",
          "id": "Sudikah Anda menunjukkan jalan menuju stasiun kepada saya?"
        },
        {
          "jp": "Tu as l’air fatigué, tu devrais dormir un peu plus.",
          "reading": "/ty də.vʁɛ dɔʁ.miʁ/",
          "id": "Kamu tampak lelah, sebaiknya kamu tidur lebih banyak sedikit."
        }
      ]
    }
  },
  "fr-a2-u8-pola-utama": {
    "headline": "Memasang Pourriez-vous dan J’aimerais",
    "subtitle": "Pahami rumus GP-FR-A2-008 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Vous devriez goûter cette spécialité régionale aux pommes.",
        "reading": "/vu də.vʁi.je ɡu.te/",
        "meaning": "Sebaiknya Anda mencicipi hidangan khas daerah berbahan apel ini.",
        "mnemonic": "'vous devriez' = Anda sebaiknya...",
        "speakText": "Vous devriez goûter cette spécialité régionale aux pommes.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous aimerions réserver deux places près de la fenêtre.",
        "reading": "/nu.zɛ.mə.ʁjɔ̃/",
        "meaning": "Kami ingin sekali memesan dua kursi di dekat jendela.",
        "mnemonic": "Bentuk sopan dari 'nous voulons' adalah 'nous voudrions / aimerions'.",
        "speakText": "Nous aimerions réserver deux places près de la fenêtre.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pourriez-vous",
        "reading": "/pu.ʁje vu/",
        "meaning": "sudikah / bisakah Anda",
        "mnemonic": "Bentuk paling hormat untuk bertanya atau meminta bantuan kepada pegawai, guru, atau klien.",
        "speakText": "pourriez-vous",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "tu devrais",
        "reading": "/ty də.vʁɛ/",
        "meaning": "sebaiknya kamu",
        "mnemonic": "Membungkus saran menjadi empati lembut ('kamu sebaiknya'), tidak terkesan menggurui.",
        "speakText": "tu devrais",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-008",
      "title": "Permintaan Sangat Sopan, Saran & Harapan (Conditionnel)",
      "formula": "Je voudrais / J’aimerais  •  Pourriez-vous / Est-ce que tu pourrais  •  Tu devrais + Infinitif",
      "formulaReading": "/pu.ʁje vu/ • /ty də.vʁɛ/",
      "explanation": "Haluskan permintaan layanan, utarakan keinginan impian, dan sampaikan saran hangat kepada teman tanpa terdengar memerintah dengan bentuk conditionnel.",
      "examples": [
        {
          "jp": "Pourriez-vous me montrer le chemin vers la gare ?",
          "reading": "/pu.ʁje vu mə mɔ̃.tʁe/",
          "id": "Sudikah Anda menunjukkan jalan menuju stasiun kepada saya?"
        },
        {
          "jp": "Tu as l’air fatigué, tu devrais dormir un peu plus.",
          "reading": "/ty də.vʁɛ dɔʁ.miʁ/",
          "id": "Kamu tampak lelah, sebaiknya kamu tidur lebih banyak sedikit."
        }
      ]
    }
  },
  "fr-a2-u8-pola-terapan": {
    "headline": "Menyarankan Solusi dengan Tu devrais",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-008 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Est-ce que je pourrais recevoir la facture par e-mail ?",
        "reading": "/ʒə pu.ʁɛ ʁə.sə.vwaʁ/",
        "meaning": "Kiranya bolehkah saya menerima bukti faktur pembayarannya melalui email?",
        "mnemonic": "Selalu gunakan 'recevoir' tanpa mengubah akhiran setelah 'pourrais'.",
        "speakText": "Est-ce que je pourrais recevoir la facture par e-mail ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Voudriez-vous quelque chose à boire en attendant le directeur ?",
        "reading": "/vu.dʁi.je vu/",
        "meaning": "Apakah Anda berkenan minum sesuatu sambil menunggu Bapak Direktur?",
        "mnemonic": "Sangat profesional saat menyambut tamu atau klien!",
        "speakText": "Voudriez-vous quelque chose à boire en attendant le directeur ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’aimerais",
        "reading": "/ʒɛ.mə.ʁɛ/",
        "meaning": "saya ingin sekali / saya berharap",
        "mnemonic": "Variasi yang elegan untuk 'je voudrais' ketika menyatakan keinginan atau harapan pribadi.",
        "speakText": "j’aimerais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à votre place",
        "reading": "/a vɔtʁ plas/",
        "meaning": "seandainya saya di posisi Anda",
        "mnemonic": "Pembuka klasik sebelum memberikan saran objektif kepada rekan kerja atau teman.",
        "speakText": "à votre place",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-008",
      "title": "Permintaan Sangat Sopan, Saran & Harapan (Conditionnel)",
      "formula": "Je voudrais / J’aimerais  •  Pourriez-vous / Est-ce que tu pourrais  •  Tu devrais + Infinitif",
      "formulaReading": "/pu.ʁje vu/ • /ty də.vʁɛ/",
      "explanation": "Haluskan permintaan layanan, utarakan keinginan impian, dan sampaikan saran hangat kepada teman tanpa terdengar memerintah dengan bentuk conditionnel.",
      "examples": [
        {
          "jp": "Pourriez-vous me montrer le chemin vers la gare ?",
          "reading": "/pu.ʁje vu mə mɔ̃.tʁe/",
          "id": "Sudikah Anda menunjukkan jalan menuju stasiun kepada saya?"
        },
        {
          "jp": "Tu as l’air fatigué, tu devrais dormir un peu plus.",
          "reading": "/ty də.vʁɛ dɔʁ.miʁ/",
          "id": "Kamu tampak lelah, sebaiknya kamu tidur lebih banyak sedikit."
        }
      ]
    }
  },
  "fr-a2-u8-dengar-baca": {
    "headline": "Memahami Dialog Pelayanan Pelanggan",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Excusez-moi, pourriez-vous m’indiquer où se trouve la mairie ?",
        "reading": "/pu.ʁje vu mɛ̃.di.ke/",
        "meaning": "Permisi, sudikah Anda menunjukkan pada saya di mana letak balai kota?",
        "mnemonic": "Akhiran '-iez' (/je/) membedakan permohonan sopan dari 'pourrez' (futur).",
        "speakText": "Excusez-moi, pourriez-vous m’indiquer où se trouve la mairie ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "tu devrais",
        "reading": "/ty də.vʁɛ/",
        "meaning": "sebaiknya kamu",
        "mnemonic": "Membungkus saran menjadi empati lembut ('kamu sebaiknya'), tidak terkesan menggurui.",
        "speakText": "tu devrais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ça me ferait plaisir",
        "reading": "/sa mə fə.ʁɛ plɛ.ziʁ/",
        "meaning": "itu akan sangat menyenangkan bagiku",
        "mnemonic": "Kalimat penyambut hangat saat teman menawarkan diri datang atau mengajak keluar.",
        "speakText": "ça me ferait plaisir",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "j’aimerais",
        "reading": "/ʒɛ.mə.ʁɛ/",
        "meaning": "saya ingin sekali / saya berharap",
        "mnemonic": "Variasi yang elegan untuk 'je voudrais' ketika menyatakan keinginan atau harapan pribadi.",
        "speakText": "j’aimerais",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "accepter",
        "reading": "/ak.sɛp.te/",
        "meaning": "menerima (tawaran / kartu)",
        "mnemonic": "Lazim digunakan untuk persetujuan proyek maupun sistem pembayaran toko.",
        "speakText": "accepter",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-008",
      "title": "Permintaan Sangat Sopan, Saran & Harapan (Conditionnel)",
      "formula": "Je voudrais / J’aimerais  •  Pourriez-vous / Est-ce que tu pourrais  •  Tu devrais + Infinitif",
      "formulaReading": "/pu.ʁje vu/ • /ty də.vʁɛ/",
      "explanation": "Haluskan permintaan layanan, utarakan keinginan impian, dan sampaikan saran hangat kepada teman tanpa terdengar memerintah dengan bentuk conditionnel.",
      "examples": [
        {
          "jp": "Pourriez-vous me montrer le chemin vers la gare ?",
          "reading": "/pu.ʁje vu mə mɔ̃.tʁe/",
          "id": "Sudikah Anda menunjukkan jalan menuju stasiun kepada saya?"
        },
        {
          "jp": "Tu as l’air fatigué, tu devrais dormir un peu plus.",
          "reading": "/ty də.vʁɛ dɔʁ.miʁ/",
          "id": "Kamu tampak lelah, sebaiknya kamu tidur lebih banyak sedikit."
        }
      ]
    }
  },
  "fr-a2-u8-bicara-rakit": {
    "headline": "Mengajukan Permintaan & Saran di Kantor",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Meminta Tolong Secara Halus & Memberi Saran'.",
    "items": [
      {
        "symbol": "Excusez-moi, pourriez-vous m’indiquer où se trouve la mairie ?",
        "reading": "/pu.ʁje vu mɛ̃.di.ke/",
        "meaning": "Permisi, sudikah Anda menunjukkan pada saya di mana letak balai kota?",
        "mnemonic": "Akhiran '-iez' (/je/) membedakan permohonan sopan dari 'pourrez' (futur).",
        "speakText": "Excusez-moi, pourriez-vous m’indiquer où se trouve la mairie ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je pourrais",
        "reading": "/ʒə pu.ʁɛ/",
        "meaning": "bolehkah saya / mungkinkah saya",
        "mnemonic": "Nada lebih merendah ketika meminta izin tambahan di tempat kerja atau sekolah.",
        "speakText": "je pourrais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Voudriez-vous quelque chose à boire en attendant le directeur ?",
        "reading": "/vu.dʁi.je vu/",
        "meaning": "Apakah Anda berkenan minum sesuatu sambil menunggu Bapak Direktur?",
        "mnemonic": "Sangat profesional saat menyambut tamu atau klien!",
        "speakText": "Voudriez-vous quelque chose à boire en attendant le directeur ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "pourriez-vous",
        "reading": "/pu.ʁje vu/",
        "meaning": "sudikah / bisakah Anda",
        "mnemonic": "Bentuk paling hormat untuk bertanya atau meminta bantuan kepada pegawai, guru, atau klien.",
        "speakText": "pourriez-vous",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "changer",
        "reading": "/ʃɑ̃.ʒe/",
        "meaning": "mengganti / menukar jadwal",
        "mnemonic": "Menukar jam pertemuan atau pakaian di toko: changer de taille / changer un billet.",
        "speakText": "changer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-008",
      "title": "Permintaan Sangat Sopan, Saran & Harapan (Conditionnel)",
      "formula": "Je voudrais / J’aimerais  •  Pourriez-vous / Est-ce que tu pourrais  •  Tu devrais + Infinitif",
      "formulaReading": "/pu.ʁje vu/ • /ty də.vʁɛ/",
      "explanation": "Haluskan permintaan layanan, utarakan keinginan impian, dan sampaikan saran hangat kepada teman tanpa terdengar memerintah dengan bentuk conditionnel.",
      "examples": [
        {
          "jp": "Pourriez-vous me montrer le chemin vers la gare ?",
          "reading": "/pu.ʁje vu mə mɔ̃.tʁe/",
          "id": "Sudikah Anda menunjukkan jalan menuju stasiun kepada saya?"
        },
        {
          "jp": "Tu as l’air fatigué, tu devrais dormir un peu plus.",
          "reading": "/ty də.vʁɛ dɔʁ.miʁ/",
          "id": "Kamu tampak lelah, sebaiknya kamu tidur lebih banyak sedikit."
        }
      ]
    }
  },
  "fr-a2-u9-kosakata-dasar": {
    "headline": "Mengenal Ungkapan Lama Tinggal & Kerja",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menjelaskan Durasi, Awal & Batas Waktu' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "depuis",
        "reading": "/də.pɥi/",
        "meaning": "sejak / sudah selama (masih berlangsung)",
        "mnemonic": "Memerlukan kata kerja bentuk sekarang (présent) jika aktivitasnya masih berlanjut hingga hari ini!",
        "speakText": "depuis",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pendant",
        "reading": "/pɑ̃.dɑ̃/",
        "meaning": "selama (rentang dengan awal & akhir)",
        "mnemonic": "Cocok baik untuk masa lalu yang sudah selesai maupun periode berdurasi di masa depan.",
        "speakText": "pendant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il y a",
        "reading": "/i.lja/",
        "meaning": "... waktu yang lalu (di masa lampau)",
        "mnemonic": "Bila diletakkan di belakang verba lampau + jumlah waktu, artinya '... yang lalu'!",
        "speakText": "il y a deux ans",
        "speakMode": "example",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Mon oncle habite à Montréal depuis l’année deux mille vingt.",
        "reading": "/də.pɥi la.ne/",
        "meaning": "Paman saya tinggal di Montreal sejak tahun dua ribu dua puluh.",
        "mnemonic": "Tes logika: masih aktif -> depuis; sudah selesai -> pendant.",
        "speakText": "Mon oncle habite à Montréal depuis l’année deux mille vingt.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "dans dix minutes",
        "reading": "/dɑ̃ di mi.nyt/",
        "meaning": "sepuluh menit lagi (dari sekarang)",
        "mnemonic": "Hati-hati jangan keliru dengan 'di dalam'! Untuk jeda waktu ke depan, 'dans' berarti '... lagi'.",
        "speakText": "dans dix minutes",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-009",
      "title": "Menyatakan Durasi & Rentang Waktu (depuis, pendant, il y a, dans)",
      "formula": "depuis (masih lanjut)  •  pendant (rentang selesai)  •  il y a (... yang lalu)  •  dans (... lagi)",
      "formulaReading": "/də.pɥi dø.zɑ̃/ • /i.lja tʁwa ʒuʁ/",
      "explanation": "Bedakan dengan presisi empat kata waktu bahasa Prancis yang sering tertukar oleh pemelajar: sejak masih berlangsung, selama periode tutup, sudah berlalu, dan akan datang.",
      "examples": [
        {
          "jp": "J’habite à Lyon depuis trois ans.",
          "reading": "/də.pɥi tʁwa.zɑ̃/",
          "id": "Saya tinggal di Lyon sejak tiga tahun lalu (sampai sekarang masih!)."
        },
        {
          "jp": "Mon frère revient de Jakarta dans deux jours.",
          "reading": "/dɑ̃ dø ʒuʁ/",
          "id": "Saudara laki-laki saya pulang dari Jakarta dua hari lagi."
        }
      ]
    }
  },
  "fr-a2-u9-kosakata-konteks": {
    "headline": "Membedakan Kejadian Lampau vs Berlanjut",
    "subtitle": "Perluas kosakata 'Menjelaskan Durasi, Awal & Batas Waktu' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "en deux heures",
        "reading": "/ɑ̃ dø.zœʁ/",
        "meaning": "dalam waktu dua jam (kecepatan selesai)",
        "mnemonic": "'en + durasi' mengukur berapa cepat suatu pekerjaan dituntaskan dari awal hingga beres!",
        "speakText": "en deux heures",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "jusqu’à",
        "reading": "/ʒys.ka/",
        "meaning": "hingga / sampai (batas waktu/tempat)",
        "mnemonic": "Menetapkan batas penutupan jelas: 'jusqu’à dix-huit heures' atau 'jusqu’en juin'.",
        "speakText": "jusqu’à",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ça fait",
        "reading": "/sa fɛ/",
        "meaning": "sudah berjalan selama (percakapan)",
        "mnemonic": "Versi lisan paling sering diucapkan orang Prancis menggantikan depuis: Ça fait dix minutes que j’attends !",
        "speakText": "ça fait",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "J’ai travaillé dans une boulangerie pendant tout l’été dernier.",
        "reading": "/pɑ̃.dɑ̃ tu le.te/",
        "meaning": "Saya pernah bekerja di toko roti selama seluruh musim panas lalu.",
        "mnemonic": "'pendant' menandai lama waktu dari awal sampai akhir.",
        "speakText": "J’ai travaillé dans une boulangerie pendant tout l’été dernier.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pour trois semaines",
        "reading": "/puʁ tʁwa sə.mɛn/",
        "meaning": "untuk jangka tiga minggu (niat ke depan)",
        "mnemonic": "Khusus bersama verba rencana berangkat/menginap ('partir pour', 'louer pour'), gunakan 'pour' + durasi!",
        "speakText": "pour trois semaines",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-009",
      "title": "Menyatakan Durasi & Rentang Waktu (depuis, pendant, il y a, dans)",
      "formula": "depuis (masih lanjut)  •  pendant (rentang selesai)  •  il y a (... yang lalu)  •  dans (... lagi)",
      "formulaReading": "/də.pɥi dø.zɑ̃/ • /i.lja tʁwa ʒuʁ/",
      "explanation": "Bedakan dengan presisi empat kata waktu bahasa Prancis yang sering tertukar oleh pemelajar: sejak masih berlangsung, selama periode tutup, sudah berlalu, dan akan datang.",
      "examples": [
        {
          "jp": "J’habite à Lyon depuis trois ans.",
          "reading": "/də.pɥi tʁwa.zɑ̃/",
          "id": "Saya tinggal di Lyon sejak tiga tahun lalu (sampai sekarang masih!)."
        },
        {
          "jp": "Mon frère revient de Jakarta dans deux jours.",
          "reading": "/dɑ̃ dø ʒuʁ/",
          "id": "Saudara laki-laki saya pulang dari Jakarta dua hari lagi."
        }
      ]
    }
  },
  "fr-a2-u9-pola-utama": {
    "headline": "Memakai depuis Bersama Situasi Aktif",
    "subtitle": "Pahami rumus GP-FR-A2-009 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Mes cousins sont arrivés de Surabaya il y a trois jours.",
        "reading": "/i.lja tʁwa ʒuʁ/",
        "meaning": "Sepupu-sepupu saya tiba dari Surabaya tiga hari yang lalu.",
        "mnemonic": "'il y a trois jours' = tiga hari yang lalu.",
        "speakText": "Mes cousins sont arrivés de Surabaya il y a trois jours.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Notre vol décollera dans quarante-cinq minutes exactement.",
        "reading": "/dɑ̃ ka.ʁɑ̃t.sɛ̃k mi.nyt/",
        "meaning": "Penerbangan kami akan lepas landas empat puluh lima menit lagi tepat.",
        "mnemonic": "'dans' di depan waktu masa depan tidak berarti 'di dalam', melainkan '... lagi'!",
        "speakText": "Notre vol décollera dans quarante-cinq minutes exactement.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "depuis",
        "reading": "/də.pɥi/",
        "meaning": "sejak / sudah selama (masih berlangsung)",
        "mnemonic": "Memerlukan kata kerja bentuk sekarang (présent) jika aktivitasnya masih berlanjut hingga hari ini!",
        "speakText": "depuis",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "il y a",
        "reading": "/i.lja/",
        "meaning": "... waktu yang lalu (di masa lampau)",
        "mnemonic": "Bila diletakkan di belakang verba lampau + jumlah waktu, artinya '... yang lalu'!",
        "speakText": "il y a deux ans",
        "speakMode": "example",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-009",
      "title": "Menyatakan Durasi & Rentang Waktu (depuis, pendant, il y a, dans)",
      "formula": "depuis (masih lanjut)  •  pendant (rentang selesai)  •  il y a (... yang lalu)  •  dans (... lagi)",
      "formulaReading": "/də.pɥi dø.zɑ̃/ • /i.lja tʁwa ʒuʁ/",
      "explanation": "Bedakan dengan presisi empat kata waktu bahasa Prancis yang sering tertukar oleh pemelajar: sejak masih berlangsung, selama periode tutup, sudah berlalu, dan akan datang.",
      "examples": [
        {
          "jp": "J’habite à Lyon depuis trois ans.",
          "reading": "/də.pɥi tʁwa.zɑ̃/",
          "id": "Saya tinggal di Lyon sejak tiga tahun lalu (sampai sekarang masih!)."
        },
        {
          "jp": "Mon frère revient de Jakarta dans deux jours.",
          "reading": "/dɑ̃ dø ʒuʁ/",
          "id": "Saudara laki-laki saya pulang dari Jakarta dua hari lagi."
        }
      ]
    }
  },
  "fr-a2-u9-pola-terapan": {
    "headline": "Memilih pendant, il y a atau dans",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-009 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Nous avons réussi à ranger tout le bureau en une heure.",
        "reading": "/ɑ̃.nyn œʁ/",
        "meaning": "Kami berhasil merapikan seluruh ruangan kantor dalam satu jam saja.",
        "mnemonic": "Bandingkan: 'en 1 heure' (butuh 1 jam untuk beres) vs 'dans 1 heure' (mulai 1 jam lagi).",
        "speakText": "Nous avons réussi à ranger tout le bureau en une heure.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ça fait combien de temps que vous apprenez le français ?",
        "reading": "/sa fɛ kɔ̃.bjɛ̃ də tɑ̃/",
        "meaning": "Sudah berapa lama Anda belajar bahasa Prancis?",
        "mnemonic": "Bisa dijawab singkat: 'Ça fait six mois !' atau 'Depuis six mois !'.",
        "speakText": "Ça fait combien de temps que vous apprenez le français ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pendant",
        "reading": "/pɑ̃.dɑ̃/",
        "meaning": "selama (rentang dengan awal & akhir)",
        "mnemonic": "Cocok baik untuk masa lalu yang sudah selesai maupun periode berdurasi di masa depan.",
        "speakText": "pendant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "jusqu’à",
        "reading": "/ʒys.ka/",
        "meaning": "hingga / sampai (batas waktu/tempat)",
        "mnemonic": "Menetapkan batas penutupan jelas: 'jusqu’à dix-huit heures' atau 'jusqu’en juin'.",
        "speakText": "jusqu’à",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-009",
      "title": "Menyatakan Durasi & Rentang Waktu (depuis, pendant, il y a, dans)",
      "formula": "depuis (masih lanjut)  •  pendant (rentang selesai)  •  il y a (... yang lalu)  •  dans (... lagi)",
      "formulaReading": "/də.pɥi dø.zɑ̃/ • /i.lja tʁwa ʒuʁ/",
      "explanation": "Bedakan dengan presisi empat kata waktu bahasa Prancis yang sering tertukar oleh pemelajar: sejak masih berlangsung, selama periode tutup, sudah berlalu, dan akan datang.",
      "examples": [
        {
          "jp": "J’habite à Lyon depuis trois ans.",
          "reading": "/də.pɥi tʁwa.zɑ̃/",
          "id": "Saya tinggal di Lyon sejak tiga tahun lalu (sampai sekarang masih!)."
        },
        {
          "jp": "Mon frère revient de Jakarta dans deux jours.",
          "reading": "/dɑ̃ dø ʒuʁ/",
          "id": "Saudara laki-laki saya pulang dari Jakarta dua hari lagi."
        }
      ]
    }
  },
  "fr-a2-u9-dengar-baca": {
    "headline": "Memahami Cerita Perjalanan & Karier",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Mon oncle habite à Montréal depuis l’année deux mille vingt.",
        "reading": "/də.pɥi la.ne/",
        "meaning": "Paman saya tinggal di Montreal sejak tahun dua ribu dua puluh.",
        "mnemonic": "Tes logika: masih aktif -> depuis; sudah selesai -> pendant.",
        "speakText": "Mon oncle habite à Montréal depuis l’année deux mille vingt.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il y a",
        "reading": "/i.lja/",
        "meaning": "... waktu yang lalu (di masa lampau)",
        "mnemonic": "Bila diletakkan di belakang verba lampau + jumlah waktu, artinya '... yang lalu'!",
        "speakText": "il y a deux ans",
        "speakMode": "example",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en deux heures",
        "reading": "/ɑ̃ dø.zœʁ/",
        "meaning": "dalam waktu dua jam (kecepatan selesai)",
        "mnemonic": "'en + durasi' mengukur berapa cepat suatu pekerjaan dituntaskan dari awal hingga beres!",
        "speakText": "en deux heures",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pendant",
        "reading": "/pɑ̃.dɑ̃/",
        "meaning": "selama (rentang dengan awal & akhir)",
        "mnemonic": "Cocok baik untuk masa lalu yang sudah selesai maupun periode berdurasi di masa depan.",
        "speakText": "pendant",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pour trois semaines",
        "reading": "/puʁ tʁwa sə.mɛn/",
        "meaning": "untuk jangka tiga minggu (niat ke depan)",
        "mnemonic": "Khusus bersama verba rencana berangkat/menginap ('partir pour', 'louer pour'), gunakan 'pour' + durasi!",
        "speakText": "pour trois semaines",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-009",
      "title": "Menyatakan Durasi & Rentang Waktu (depuis, pendant, il y a, dans)",
      "formula": "depuis (masih lanjut)  •  pendant (rentang selesai)  •  il y a (... yang lalu)  •  dans (... lagi)",
      "formulaReading": "/də.pɥi dø.zɑ̃/ • /i.lja tʁwa ʒuʁ/",
      "explanation": "Bedakan dengan presisi empat kata waktu bahasa Prancis yang sering tertukar oleh pemelajar: sejak masih berlangsung, selama periode tutup, sudah berlalu, dan akan datang.",
      "examples": [
        {
          "jp": "J’habite à Lyon depuis trois ans.",
          "reading": "/də.pɥi tʁwa.zɑ̃/",
          "id": "Saya tinggal di Lyon sejak tiga tahun lalu (sampai sekarang masih!)."
        },
        {
          "jp": "Mon frère revient de Jakarta dans deux jours.",
          "reading": "/dɑ̃ dø ʒuʁ/",
          "id": "Saudara laki-laki saya pulang dari Jakarta dua hari lagi."
        }
      ]
    }
  },
  "fr-a2-u9-bicara-rakit": {
    "headline": "Menceritakan Berapa Lama Pengalamanmu",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menjelaskan Durasi, Awal & Batas Waktu'.",
    "items": [
      {
        "symbol": "Mon oncle habite à Montréal depuis l’année deux mille vingt.",
        "reading": "/də.pɥi la.ne/",
        "meaning": "Paman saya tinggal di Montreal sejak tahun dua ribu dua puluh.",
        "mnemonic": "Tes logika: masih aktif -> depuis; sudah selesai -> pendant.",
        "speakText": "Mon oncle habite à Montréal depuis l’année deux mille vingt.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "dans dix minutes",
        "reading": "/dɑ̃ di mi.nyt/",
        "meaning": "sepuluh menit lagi (dari sekarang)",
        "mnemonic": "Hati-hati jangan keliru dengan 'di dalam'! Untuk jeda waktu ke depan, 'dans' berarti '... lagi'.",
        "speakText": "dans dix minutes",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ça fait combien de temps que vous apprenez le français ?",
        "reading": "/sa fɛ kɔ̃.bjɛ̃ də tɑ̃/",
        "meaning": "Sudah berapa lama Anda belajar bahasa Prancis?",
        "mnemonic": "Bisa dijawab singkat: 'Ça fait six mois !' atau 'Depuis six mois !'.",
        "speakText": "Ça fait combien de temps que vous apprenez le français ?",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "depuis",
        "reading": "/də.pɥi/",
        "meaning": "sejak / sudah selama (masih berlangsung)",
        "mnemonic": "Memerlukan kata kerja bentuk sekarang (présent) jika aktivitasnya masih berlanjut hingga hari ini!",
        "speakText": "depuis",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "ça fait",
        "reading": "/sa fɛ/",
        "meaning": "sudah berjalan selama (percakapan)",
        "mnemonic": "Versi lisan paling sering diucapkan orang Prancis menggantikan depuis: Ça fait dix minutes que j’attends !",
        "speakText": "ça fait",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-009",
      "title": "Menyatakan Durasi & Rentang Waktu (depuis, pendant, il y a, dans)",
      "formula": "depuis (masih lanjut)  •  pendant (rentang selesai)  •  il y a (... yang lalu)  •  dans (... lagi)",
      "formulaReading": "/də.pɥi dø.zɑ̃/ • /i.lja tʁwa ʒuʁ/",
      "explanation": "Bedakan dengan presisi empat kata waktu bahasa Prancis yang sering tertukar oleh pemelajar: sejak masih berlangsung, selama periode tutup, sudah berlalu, dan akan datang.",
      "examples": [
        {
          "jp": "J’habite à Lyon depuis trois ans.",
          "reading": "/də.pɥi tʁwa.zɑ̃/",
          "id": "Saya tinggal di Lyon sejak tiga tahun lalu (sampai sekarang masih!)."
        },
        {
          "jp": "Mon frère revient de Jakarta dans deux jours.",
          "reading": "/dɑ̃ dø ʒuʁ/",
          "id": "Saudara laki-laki saya pulang dari Jakarta dua hari lagi."
        }
      ]
    }
  },
  "fr-a2-u10-kosakata-dasar": {
    "headline": "Mengenal Kata Kerja Pelapor Pesan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menyampaikan Ulang Pesan & Pertanyaan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "il dit que",
        "reading": "/il di kə/",
        "meaning": "dia berkata bahwa",
        "mnemonic": "Verba pelapor nomor satu saat menyampaikan isi pembicaraan orang lain: Il dit qu’il vient.",
        "speakText": "il dit que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "elle demande si",
        "reading": "/ɛl də.mɑ̃d si/",
        "meaning": "dia (pr) menanyakan apakah",
        "mnemonic": "Hanya pertanyaan ya/tidak tanpa kata tanya yang diteruskan memakai jembatan 'si'!",
        "speakText": "elle demande si",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "elle explique que",
        "reading": "/ɛ.lɛks.plik kə/",
        "meaning": "dia menjelaskan bahwa",
        "mnemonic": "Berguna saat merangkum instruksi petugas, guru, atau dokter.",
        "speakText": "elle explique que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nadia me dit qu’elle arrivera vers dix-neuf heures ce soir.",
        "reading": "/na.dja mə di kɛl/",
        "meaning": "Nadia berkata kepada saya bahwa dia akan tiba sekitar pukul tujuh malam ini.",
        "mnemonic": "Ubah kata ganti sesuai pembicara saat mengutip berita!",
        "speakText": "Nadia me dit qu’elle arrivera vers dix-neuf heures ce soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il demande de",
        "reading": "/il də.mɑ̃d də/",
        "meaning": "dia meminta agar / untuk (+ kata kerja dasar)",
        "mnemonic": "Begitu kalimat aslinya berisi instruksi ('Attendez ici !'), ganti menjadi 'demander de + infinitif'!",
        "speakText": "il demande de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-010",
      "title": "Menyampaikan Ulang Ucapan & Pertanyaan Orang Lain",
      "formula": "Il dit que + Kalimat  •  Elle demande si + Pertanyaan Ya/Tidak  •  Il demande de + Infinitif",
      "formulaReading": "/il di kə/ • /ɛl də.mɑ̃d si/",
      "explanation": "Laporkan pesan dari kolega, pengumuman stasiun, maupun pertanyaan lawan bicara ke orang ketiga secara mulus dalam satu kalimat.",
      "examples": [
        {
          "jp": "Le chef annonce que la réunion aura lieu à quatorze heures.",
          "reading": "/a.nɔ̃s kə la ʁe.y.njɔ̃/",
          "id": "Atasan mengumumkan bahwa rapat akan berlangsung pukul dua siang."
        },
        {
          "jp": "Mon ami me demande si je suis libre samedi soir.",
          "reading": "/mə də.mɑ̃d si/",
          "id": "Teman saya menanyakan apakah saya luang Sabtu malam."
        }
      ]
    }
  },
  "fr-a2-u10-kosakata-konteks": {
    "headline": "Memilih Jembatan Berita atau Pertanyaan",
    "subtitle": "Perluas kosakata 'Menyampaikan Ulang Pesan & Pertanyaan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "elle répond que",
        "reading": "/ɛl ʁe.pɔ̃ kə/",
        "meaning": "dia menjawab bahwa",
        "mnemonic": "Meneruskan balasan dari pesan atau konfirmasi janji.",
        "speakText": "elle répond que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il annonce que",
        "reading": "/i.la.nɔ̃s kə/",
        "meaning": "dia mengumumkan bahwa",
        "mnemonic": "Dipakai untuk pengumuman publik di sekolah, stasiun, atau rapat.",
        "speakText": "il annonce que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "me conseille de",
        "reading": "/mə kɔ̃.sɛj də/",
        "meaning": "menyarankan kepada saya untuk",
        "mnemonic": "Selalu diikuti kata kerja dasar: conseiller à quelqu’un de + infinitif!",
        "speakText": "me conseille de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Le réceptionniste demande si nous avons besoin d’un taxi.",
        "reading": "/də.mɑ̃d si nu.za.vɔ̃/",
        "meaning": "Resepsionis menanyakan apakah kami memerlukan sebuah taksi.",
        "mnemonic": "Ingat! Jangan pernah menyingkat 'si' sebelum 'nous/vous/elle' (hanya si + il = s’il)!",
        "speakText": "Le réceptionniste demande si nous avons besoin d’un taxi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce que",
        "reading": "/sə kə/",
        "meaning": "apa yang (pertanyaan tak langsung 'Que...?')",
        "mnemonic": "Bila pertanyaan aslinya berbunyi 'Qu’est-ce que tu fais ?', laporannya berbunyi 'Il me demande ce que je fais'!",
        "speakText": "ce que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-010",
      "title": "Menyampaikan Ulang Ucapan & Pertanyaan Orang Lain",
      "formula": "Il dit que + Kalimat  •  Elle demande si + Pertanyaan Ya/Tidak  •  Il demande de + Infinitif",
      "formulaReading": "/il di kə/ • /ɛl də.mɑ̃d si/",
      "explanation": "Laporkan pesan dari kolega, pengumuman stasiun, maupun pertanyaan lawan bicara ke orang ketiga secara mulus dalam satu kalimat.",
      "examples": [
        {
          "jp": "Le chef annonce que la réunion aura lieu à quatorze heures.",
          "reading": "/a.nɔ̃s kə la ʁe.y.njɔ̃/",
          "id": "Atasan mengumumkan bahwa rapat akan berlangsung pukul dua siang."
        },
        {
          "jp": "Mon ami me demande si je suis libre samedi soir.",
          "reading": "/mə də.mɑ̃d si/",
          "id": "Teman saya menanyakan apakah saya luang Sabtu malam."
        }
      ]
    }
  },
  "fr-a2-u10-pola-utama": {
    "headline": "Melaporkan Pernyataan dengan que",
    "subtitle": "Pahami rumus GP-FR-A2-010 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le guide nous conseille de garder nos passeports en sécurité.",
        "reading": "/kɔ̃.sɛj də ɡaʁ.de/",
        "meaning": "Pemandu menyarankan kami untuk menjaga paspor kami di tempat aman.",
        "mnemonic": "Satu pola bersih untuk instruksi: demander/dire/conseiller de + infinitif.",
        "speakText": "Le guide nous conseille de garder nos passeports en sécurité.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Mon collègue me demande où aura lieu la réunion demain.",
        "reading": "/mə də.mɑ̃d u o.ʁa ljø/",
        "meaning": "Rekan saya menanyakan kepada saya di mana rapat akan berlangsung besok.",
        "mnemonic": "Où / Quand / Comment langsung meluncur setelah 'demande'.",
        "speakText": "Mon collègue me demande où aura lieu la réunion demain.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il dit que",
        "reading": "/il di kə/",
        "meaning": "dia berkata bahwa",
        "mnemonic": "Verba pelapor nomor satu saat menyampaikan isi pembicaraan orang lain: Il dit qu’il vient.",
        "speakText": "il dit que",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "elle explique que",
        "reading": "/ɛ.lɛks.plik kə/",
        "meaning": "dia menjelaskan bahwa",
        "mnemonic": "Berguna saat merangkum instruksi petugas, guru, atau dokter.",
        "speakText": "elle explique que",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-010",
      "title": "Menyampaikan Ulang Ucapan & Pertanyaan Orang Lain",
      "formula": "Il dit que + Kalimat  •  Elle demande si + Pertanyaan Ya/Tidak  •  Il demande de + Infinitif",
      "formulaReading": "/il di kə/ • /ɛl də.mɑ̃d si/",
      "explanation": "Laporkan pesan dari kolega, pengumuman stasiun, maupun pertanyaan lawan bicara ke orang ketiga secara mulus dalam satu kalimat.",
      "examples": [
        {
          "jp": "Le chef annonce que la réunion aura lieu à quatorze heures.",
          "reading": "/a.nɔ̃s kə la ʁe.y.njɔ̃/",
          "id": "Atasan mengumumkan bahwa rapat akan berlangsung pukul dua siang."
        },
        {
          "jp": "Mon ami me demande si je suis libre samedi soir.",
          "reading": "/mə də.mɑ̃d si/",
          "id": "Teman saya menanyakan apakah saya luang Sabtu malam."
        }
      ]
    }
  },
  "fr-a2-u10-pola-terapan": {
    "headline": "Mengubah Pertanyaan & Perintah ke Tak Langsung",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-A2-010 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Elle demande s’il reste encore des places pour le concert.",
        "reading": "/də.mɑ̃d sil ʁɛst/",
        "meaning": "Dia menanyakan apakah masih tersisa kursi untuk konsernya.",
        "mnemonic": "si + il -> s’il; si + elle -> si elle!",
        "speakText": "Elle demande s’il reste encore des places pour le concert.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Dis-lui simplement ce que tu penses de cette idée originale.",
        "reading": "/sə kə ty pɑ̃s/",
        "meaning": "Katakan saja padanya apa yang kamu pikirkan tentang ide orisinal ini.",
        "mnemonic": "Dalam kutipan tidak pernah boleh ada 'qu’est-ce que' maupun tanda tanya!",
        "speakText": "Dis-lui simplement ce que tu penses de cette idée originale.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "elle demande si",
        "reading": "/ɛl də.mɑ̃d si/",
        "meaning": "dia (pr) menanyakan apakah",
        "mnemonic": "Hanya pertanyaan ya/tidak tanpa kata tanya yang diteruskan memakai jembatan 'si'!",
        "speakText": "elle demande si",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il annonce que",
        "reading": "/i.la.nɔ̃s kə/",
        "meaning": "dia mengumumkan bahwa",
        "mnemonic": "Dipakai untuk pengumuman publik di sekolah, stasiun, atau rapat.",
        "speakText": "il annonce que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-010",
      "title": "Menyampaikan Ulang Ucapan & Pertanyaan Orang Lain",
      "formula": "Il dit que + Kalimat  •  Elle demande si + Pertanyaan Ya/Tidak  •  Il demande de + Infinitif",
      "formulaReading": "/il di kə/ • /ɛl də.mɑ̃d si/",
      "explanation": "Laporkan pesan dari kolega, pengumuman stasiun, maupun pertanyaan lawan bicara ke orang ketiga secara mulus dalam satu kalimat.",
      "examples": [
        {
          "jp": "Le chef annonce que la réunion aura lieu à quatorze heures.",
          "reading": "/a.nɔ̃s kə la ʁe.y.njɔ̃/",
          "id": "Atasan mengumumkan bahwa rapat akan berlangsung pukul dua siang."
        },
        {
          "jp": "Mon ami me demande si je suis libre samedi soir.",
          "reading": "/mə də.mɑ̃d si/",
          "id": "Teman saya menanyakan apakah saya luang Sabtu malam."
        }
      ]
    }
  },
  "fr-a2-u10-dengar-baca": {
    "headline": "Memahami Isi Pesan Suara Kantor",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks A2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Nadia me dit qu’elle arrivera vers dix-neuf heures ce soir.",
        "reading": "/na.dja mə di kɛl/",
        "meaning": "Nadia berkata kepada saya bahwa dia akan tiba sekitar pukul tujuh malam ini.",
        "mnemonic": "Ubah kata ganti sesuai pembicara saat mengutip berita!",
        "speakText": "Nadia me dit qu’elle arrivera vers dix-neuf heures ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "elle explique que",
        "reading": "/ɛ.lɛks.plik kə/",
        "meaning": "dia menjelaskan bahwa",
        "mnemonic": "Berguna saat merangkum instruksi petugas, guru, atau dokter.",
        "speakText": "elle explique que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "elle répond que",
        "reading": "/ɛl ʁe.pɔ̃ kə/",
        "meaning": "dia menjawab bahwa",
        "mnemonic": "Meneruskan balasan dari pesan atau konfirmasi janji.",
        "speakText": "elle répond que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "elle demande si",
        "reading": "/ɛl də.mɑ̃d si/",
        "meaning": "dia (pr) menanyakan apakah",
        "mnemonic": "Hanya pertanyaan ya/tidak tanpa kata tanya yang diteruskan memakai jembatan 'si'!",
        "speakText": "elle demande si",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce que",
        "reading": "/sə kə/",
        "meaning": "apa yang (pertanyaan tak langsung 'Que...?')",
        "mnemonic": "Bila pertanyaan aslinya berbunyi 'Qu’est-ce que tu fais ?', laporannya berbunyi 'Il me demande ce que je fais'!",
        "speakText": "ce que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-010",
      "title": "Menyampaikan Ulang Ucapan & Pertanyaan Orang Lain",
      "formula": "Il dit que + Kalimat  •  Elle demande si + Pertanyaan Ya/Tidak  •  Il demande de + Infinitif",
      "formulaReading": "/il di kə/ • /ɛl də.mɑ̃d si/",
      "explanation": "Laporkan pesan dari kolega, pengumuman stasiun, maupun pertanyaan lawan bicara ke orang ketiga secara mulus dalam satu kalimat.",
      "examples": [
        {
          "jp": "Le chef annonce que la réunion aura lieu à quatorze heures.",
          "reading": "/a.nɔ̃s kə la ʁe.y.njɔ̃/",
          "id": "Atasan mengumumkan bahwa rapat akan berlangsung pukul dua siang."
        },
        {
          "jp": "Mon ami me demande si je suis libre samedi soir.",
          "reading": "/mə də.mɑ̃d si/",
          "id": "Teman saya menanyakan apakah saya luang Sabtu malam."
        }
      ]
    }
  },
  "fr-a2-u10-bicara-rakit": {
    "headline": "Meneruskan Info Acara ke Teman Dekat",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menyampaikan Ulang Pesan & Pertanyaan'.",
    "items": [
      {
        "symbol": "Nadia me dit qu’elle arrivera vers dix-neuf heures ce soir.",
        "reading": "/na.dja mə di kɛl/",
        "meaning": "Nadia berkata kepada saya bahwa dia akan tiba sekitar pukul tujuh malam ini.",
        "mnemonic": "Ubah kata ganti sesuai pembicara saat mengutip berita!",
        "speakText": "Nadia me dit qu’elle arrivera vers dix-neuf heures ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il demande de",
        "reading": "/il də.mɑ̃d də/",
        "meaning": "dia meminta agar / untuk (+ kata kerja dasar)",
        "mnemonic": "Begitu kalimat aslinya berisi instruksi ('Attendez ici !'), ganti menjadi 'demander de + infinitif'!",
        "speakText": "il demande de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Dis-lui simplement ce que tu penses de cette idée originale.",
        "reading": "/sə kə ty pɑ̃s/",
        "meaning": "Katakan saja padanya apa yang kamu pikirkan tentang ide orisinal ini.",
        "mnemonic": "Dalam kutipan tidak pernah boleh ada 'qu’est-ce que' maupun tanda tanya!",
        "speakText": "Dis-lui simplement ce que tu penses de cette idée originale.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "il dit que",
        "reading": "/il di kə/",
        "meaning": "dia berkata bahwa",
        "mnemonic": "Verba pelapor nomor satu saat menyampaikan isi pembicaraan orang lain: Il dit qu’il vient.",
        "speakText": "il dit que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "me conseille de",
        "reading": "/mə kɔ̃.sɛj də/",
        "meaning": "menyarankan kepada saya untuk",
        "mnemonic": "Selalu diikuti kata kerja dasar: conseiller à quelqu’un de + infinitif!",
        "speakText": "me conseille de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-A2-010",
      "title": "Menyampaikan Ulang Ucapan & Pertanyaan Orang Lain",
      "formula": "Il dit que + Kalimat  •  Elle demande si + Pertanyaan Ya/Tidak  •  Il demande de + Infinitif",
      "formulaReading": "/il di kə/ • /ɛl də.mɑ̃d si/",
      "explanation": "Laporkan pesan dari kolega, pengumuman stasiun, maupun pertanyaan lawan bicara ke orang ketiga secara mulus dalam satu kalimat.",
      "examples": [
        {
          "jp": "Le chef annonce que la réunion aura lieu à quatorze heures.",
          "reading": "/a.nɔ̃s kə la ʁe.y.njɔ̃/",
          "id": "Atasan mengumumkan bahwa rapat akan berlangsung pukul dua siang."
        },
        {
          "jp": "Mon ami me demande si je suis libre samedi soir.",
          "reading": "/mə də.mɑ̃d si/",
          "id": "Teman saya menanyakan apakah saya luang Sabtu malam."
        }
      ]
    }
  },
  "fr-b1-u1-kosakata-dasar": {
    "headline": "Mengenal Kejadian Lebih Awal di Cerita",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Kilas Balik Kejadian Sebelum Peristiwa Lampau' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "j’avais déjà fini",
        "reading": "/ʒa.vɛ de.ʒa fi.ni/",
        "meaning": "saya tadinya sudah selesai lebih dulu",
        "mnemonic": "Selipkan 'déjà' tepat di antara 'avais' dan bentuk lampau 'fini'.",
        "speakText": "j’avais déjà fini",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "était partie",
        "reading": "/e.tɛ paʁ.ti/",
        "meaning": "dia (pr) sudah berangkat lebih dulu",
        "mnemonic": "'partir' memakai kata bantu 'être', dengan tambahan '-e' karena subjeknya perempuan.",
        "speakText": "était partie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous avions oublié",
        "reading": "/nu.za.vjɔ̃.zu.bli.je/",
        "meaning": "kami sebelumnya telah melupakan",
        "mnemonic": "Menjelaskan penyesalan karena lupa melakukan sesuatu sebelumnya: nous avions oublié de...",
        "speakText": "nous avions oublié",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Quand je suis arrivé sur le quai, le TGV était déjà parti.",
        "reading": "/lə te.ʒe.ve e.tɛ de.ʒa paʁ.ti/",
        "meaning": "Ketika saya tiba di peron, kereta cepat TGV ternyata sudah berangkat lebih dulu.",
        "mnemonic": "Urutan: aksi berangkat duluan terjadi -> était déjà parti.",
        "speakText": "Quand je suis arrivé sur le quai, le TGV était déjà parti.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ils s’étaient trompés",
        "reading": "/il se.tɛ tʁɔ̃.pe/",
        "meaning": "mereka sebelumnya telah keliru",
        "mnemonic": "Kata kerja refleksif 'se tromper' tetap memakai 'être' (s’étaient) + '-s' jamak.",
        "speakText": "ils s’étaient trompés",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-001",
      "title": "Mengungkapkan Peristiwa yang Sudah Terjadi Sebelum Cerita Lampau",
      "formula": "Subjek + [avais / étais (Imparfait)] + Participe Passé (+ Penyesuaian Gender/Jamak)",
      "formulaReading": "/ʒa.vɛ de.ʒa fi.ni/ • /ɛl e.tɛ paʁ.ti/",
      "explanation": "Gunakan bentuk lampau awal (plus-que-parfait) untuk menandai tindakan yang sudah selesai lebih dulu sebelum kejadian lampau utama yang sedang Anda ceritakan.",
      "examples": [
        {
          "jp": "Quand je suis arrivé à la gare, le train était déjà parti.",
          "reading": "/lə tʁɛ̃ e.tɛ de.ʒa paʁ.ti/",
          "id": "Ketika saya tiba di stasiun, kereta ternyata sudah berangkat terlebih dahulu."
        },
        {
          "jp": "Elle a obtenu le poste parce qu’elle avait bien préparé son entretien.",
          "reading": "/ɛ.la.vɛ bjɛ̃ pʁe.pa.ʁe/",
          "id": "Dia meraih posisi tersebut karena sebelumnya sudah menyiapkan wawancara dengan baik."
        }
      ]
    }
  },
  "fr-b1-u1-kosakata-konteks": {
    "headline": "Menghubungkan Sebab Lampau & Akibatnya",
    "subtitle": "Perluas kosakata 'Kilas Balik Kejadian Sebelum Peristiwa Lampau' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "auparavant",
        "reading": "/o.pa.ʁa.vɑ̃/",
        "meaning": "sebelumnya / pada masa terdahulu",
        "mnemonic": "Penanda kronologi yang membantu pembaca memahami urutan kejadian lebih awal.",
        "speakText": "auparavant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à l’avance",
        "reading": "/a la.vɑ̃s/",
        "meaning": "jauh hari sebelumnya / lebih awal",
        "mnemonic": "Berbeda dari 'en avance' (datang cepat): 'à l’avance' berarti mempersiapkan/membayar sebelumnya.",
        "speakText": "à l’avance",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la veille",
        "reading": "/la vɛj/",
        "meaning": "sehari sebelumnya (di cerita lampau)",
        "mnemonic": "Bentuk tidak langsung untuk 'kemarin' jika bercerita masa lalu: 'la veille au soir'.",
        "speakText": "la veille",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Elle a raté le début du film parce qu’elle avait raté son métro.",
        "reading": "/kɛ.la.vɛ ʁa.te/",
        "meaning": "Dia melewatkan awal film karena sebelumnya dia ketinggalan kereta metro.",
        "mnemonic": "Sebab sebelum akibat di masa lalu memakai avais/avait.",
        "speakText": "Elle a raté le début du film parce qu’elle avait raté son métro.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’était fermée",
        "reading": "/se.tɛ fɛʁ.me/",
        "meaning": "telah tertutup lebih dulu (feminin)",
        "mnemonic": "Menjelaskan pintu/toko yang sudah terlanjur tutup sebelum kita tiba: la porte s’était fermée.",
        "speakText": "s’était fermée",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-001",
      "title": "Mengungkapkan Peristiwa yang Sudah Terjadi Sebelum Cerita Lampau",
      "formula": "Subjek + [avais / étais (Imparfait)] + Participe Passé (+ Penyesuaian Gender/Jamak)",
      "formulaReading": "/ʒa.vɛ de.ʒa fi.ni/ • /ɛl e.tɛ paʁ.ti/",
      "explanation": "Gunakan bentuk lampau awal (plus-que-parfait) untuk menandai tindakan yang sudah selesai lebih dulu sebelum kejadian lampau utama yang sedang Anda ceritakan.",
      "examples": [
        {
          "jp": "Quand je suis arrivé à la gare, le train était déjà parti.",
          "reading": "/lə tʁɛ̃ e.tɛ de.ʒa paʁ.ti/",
          "id": "Ketika saya tiba di stasiun, kereta ternyata sudah berangkat terlebih dahulu."
        },
        {
          "jp": "Elle a obtenu le poste parce qu’elle avait bien préparé son entretien.",
          "reading": "/ɛ.la.vɛ bjɛ̃ pʁe.pa.ʁe/",
          "id": "Dia meraih posisi tersebut karena sebelumnya sudah menyiapkan wawancara dengan baik."
        }
      ]
    }
  },
  "fr-b1-u1-pola-utama": {
    "headline": "Memasang avais atau étais Sebelum Aksi",
    "subtitle": "Pahami rumus GP-FR-B1-001 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous n’avions jamais visité une région aussi montagneuse auparavant.",
        "reading": "/nu na.vjɔ̃ ʒa.mɛ vi.zi.te/",
        "meaning": "Kami belum pernah mengunjungi daerah bergunung-gunung seperti ini sebelumnya.",
        "mnemonic": "Posisi: ne/n’ + avais/avais/avions + jamais + verba lampau.",
        "speakText": "Nous n’avions jamais visité une région aussi montagneuse auparavant.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Les documents qu’il avait préparés la veille ont beaucoup aidé l’équipe.",
        "reading": "/kil a.vɛ pʁe.pa.ʁe/",
        "meaning": "Dokumen-dokumen yang telah dia siapkan sehari sebelumnya sangat membantu tim.",
        "mnemonic": "Kesepakatan COD tetap berlaku pada plus-que-parfait!",
        "speakText": "Les documents qu’il avait préparés la veille ont beaucoup aidé l’équipe.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’avais déjà fini",
        "reading": "/ʒa.vɛ de.ʒa fi.ni/",
        "meaning": "saya tadinya sudah selesai lebih dulu",
        "mnemonic": "Selipkan 'déjà' tepat di antara 'avais' dan bentuk lampau 'fini'.",
        "speakText": "j’avais déjà fini",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "nous avions oublié",
        "reading": "/nu.za.vjɔ̃.zu.bli.je/",
        "meaning": "kami sebelumnya telah melupakan",
        "mnemonic": "Menjelaskan penyesalan karena lupa melakukan sesuatu sebelumnya: nous avions oublié de...",
        "speakText": "nous avions oublié",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-001",
      "title": "Mengungkapkan Peristiwa yang Sudah Terjadi Sebelum Cerita Lampau",
      "formula": "Subjek + [avais / étais (Imparfait)] + Participe Passé (+ Penyesuaian Gender/Jamak)",
      "formulaReading": "/ʒa.vɛ de.ʒa fi.ni/ • /ɛl e.tɛ paʁ.ti/",
      "explanation": "Gunakan bentuk lampau awal (plus-que-parfait) untuk menandai tindakan yang sudah selesai lebih dulu sebelum kejadian lampau utama yang sedang Anda ceritakan.",
      "examples": [
        {
          "jp": "Quand je suis arrivé à la gare, le train était déjà parti.",
          "reading": "/lə tʁɛ̃ e.tɛ de.ʒa paʁ.ti/",
          "id": "Ketika saya tiba di stasiun, kereta ternyata sudah berangkat terlebih dahulu."
        },
        {
          "jp": "Elle a obtenu le poste parce qu’elle avait bien préparé son entretien.",
          "reading": "/ɛ.la.vɛ bjɛ̃ pʁe.pa.ʁe/",
          "id": "Dia meraih posisi tersebut karena sebelumnya sudah menyiapkan wawancara dengan baik."
        }
      ]
    }
  },
  "fr-b1-u1-pola-terapan": {
    "headline": "Menyesuaikan Akhiran Pada Aksi Terdahulu",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-001 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Mes collègues s’étaient déjà inscrits au séminaire avant mon retour.",
        "reading": "/me kɔ.lɛɡ se.tɛ de.ʒa ɛ̃s.kʁi/",
        "meaning": "Rekan-rekan kerja saya sudah mendaftarkan diri ke seminar sebelum kepulangan saya.",
        "mnemonic": "Semua kata kerja ber-se selalu memakai kata bantu être (étais/étaient).",
        "speakText": "Mes collègues s’étaient déjà inscrits au séminaire avant mon retour.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Si tu m’avais prévenu plus tôt, j’aurais adapté mon emploi du temps.",
        "reading": "/si ty ma.vɛ pʁe.və.ny/",
        "meaning": "Seandainya tadi kamu mengabariku lebih awal, tentu aku sudah menyesuaikan jadwalku.",
        "mnemonic": "'Si + avais + lampau' adalah kunci menceritakan penyesalan!",
        "speakText": "Si tu m’avais prévenu plus tôt, j’aurais adapté mon emploi du temps.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "était partie",
        "reading": "/e.tɛ paʁ.ti/",
        "meaning": "dia (pr) sudah berangkat lebih dulu",
        "mnemonic": "'partir' memakai kata bantu 'être', dengan tambahan '-e' karena subjeknya perempuan.",
        "speakText": "était partie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à l’avance",
        "reading": "/a la.vɑ̃s/",
        "meaning": "jauh hari sebelumnya / lebih awal",
        "mnemonic": "Berbeda dari 'en avance' (datang cepat): 'à l’avance' berarti mempersiapkan/membayar sebelumnya.",
        "speakText": "à l’avance",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-001",
      "title": "Mengungkapkan Peristiwa yang Sudah Terjadi Sebelum Cerita Lampau",
      "formula": "Subjek + [avais / étais (Imparfait)] + Participe Passé (+ Penyesuaian Gender/Jamak)",
      "formulaReading": "/ʒa.vɛ de.ʒa fi.ni/ • /ɛl e.tɛ paʁ.ti/",
      "explanation": "Gunakan bentuk lampau awal (plus-que-parfait) untuk menandai tindakan yang sudah selesai lebih dulu sebelum kejadian lampau utama yang sedang Anda ceritakan.",
      "examples": [
        {
          "jp": "Quand je suis arrivé à la gare, le train était déjà parti.",
          "reading": "/lə tʁɛ̃ e.tɛ de.ʒa paʁ.ti/",
          "id": "Ketika saya tiba di stasiun, kereta ternyata sudah berangkat terlebih dahulu."
        },
        {
          "jp": "Elle a obtenu le poste parce qu’elle avait bien préparé son entretien.",
          "reading": "/ɛ.la.vɛ bjɛ̃ pʁe.pa.ʁe/",
          "id": "Dia meraih posisi tersebut karena sebelumnya sudah menyiapkan wawancara dengan baik."
        }
      ]
    }
  },
  "fr-b1-u1-dengar-baca": {
    "headline": "Memahami Kronologi Kejadian Kereta",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Quand je suis arrivé sur le quai, le TGV était déjà parti.",
        "reading": "/lə te.ʒe.ve e.tɛ de.ʒa paʁ.ti/",
        "meaning": "Ketika saya tiba di peron, kereta cepat TGV ternyata sudah berangkat lebih dulu.",
        "mnemonic": "Urutan: aksi berangkat duluan terjadi -> était déjà parti.",
        "speakText": "Quand je suis arrivé sur le quai, le TGV était déjà parti.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous avions oublié",
        "reading": "/nu.za.vjɔ̃.zu.bli.je/",
        "meaning": "kami sebelumnya telah melupakan",
        "mnemonic": "Menjelaskan penyesalan karena lupa melakukan sesuatu sebelumnya: nous avions oublié de...",
        "speakText": "nous avions oublié",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "auparavant",
        "reading": "/o.pa.ʁa.vɑ̃/",
        "meaning": "sebelumnya / pada masa terdahulu",
        "mnemonic": "Penanda kronologi yang membantu pembaca memahami urutan kejadian lebih awal.",
        "speakText": "auparavant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "était partie",
        "reading": "/e.tɛ paʁ.ti/",
        "meaning": "dia (pr) sudah berangkat lebih dulu",
        "mnemonic": "'partir' memakai kata bantu 'être', dengan tambahan '-e' karena subjeknya perempuan.",
        "speakText": "était partie",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’était fermée",
        "reading": "/se.tɛ fɛʁ.me/",
        "meaning": "telah tertutup lebih dulu (feminin)",
        "mnemonic": "Menjelaskan pintu/toko yang sudah terlanjur tutup sebelum kita tiba: la porte s’était fermée.",
        "speakText": "s’était fermée",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-001",
      "title": "Mengungkapkan Peristiwa yang Sudah Terjadi Sebelum Cerita Lampau",
      "formula": "Subjek + [avais / étais (Imparfait)] + Participe Passé (+ Penyesuaian Gender/Jamak)",
      "formulaReading": "/ʒa.vɛ de.ʒa fi.ni/ • /ɛl e.tɛ paʁ.ti/",
      "explanation": "Gunakan bentuk lampau awal (plus-que-parfait) untuk menandai tindakan yang sudah selesai lebih dulu sebelum kejadian lampau utama yang sedang Anda ceritakan.",
      "examples": [
        {
          "jp": "Quand je suis arrivé à la gare, le train était déjà parti.",
          "reading": "/lə tʁɛ̃ e.tɛ de.ʒa paʁ.ti/",
          "id": "Ketika saya tiba di stasiun, kereta ternyata sudah berangkat terlebih dahulu."
        },
        {
          "jp": "Elle a obtenu le poste parce qu’elle avait bien préparé son entretien.",
          "reading": "/ɛ.la.vɛ bjɛ̃ pʁe.pa.ʁe/",
          "id": "Dia meraih posisi tersebut karena sebelumnya sudah menyiapkan wawancara dengan baik."
        }
      ]
    }
  },
  "fr-b1-u1-bicara-rakit": {
    "headline": "Menceritakan Kesempatan Terlewat Kemarin",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Kilas Balik Kejadian Sebelum Peristiwa Lampau'.",
    "items": [
      {
        "symbol": "Quand je suis arrivé sur le quai, le TGV était déjà parti.",
        "reading": "/lə te.ʒe.ve e.tɛ de.ʒa paʁ.ti/",
        "meaning": "Ketika saya tiba di peron, kereta cepat TGV ternyata sudah berangkat lebih dulu.",
        "mnemonic": "Urutan: aksi berangkat duluan terjadi -> était déjà parti.",
        "speakText": "Quand je suis arrivé sur le quai, le TGV était déjà parti.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ils s’étaient trompés",
        "reading": "/il se.tɛ tʁɔ̃.pe/",
        "meaning": "mereka sebelumnya telah keliru",
        "mnemonic": "Kata kerja refleksif 'se tromper' tetap memakai 'être' (s’étaient) + '-s' jamak.",
        "speakText": "ils s’étaient trompés",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Si tu m’avais prévenu plus tôt, j’aurais adapté mon emploi du temps.",
        "reading": "/si ty ma.vɛ pʁe.və.ny/",
        "meaning": "Seandainya tadi kamu mengabariku lebih awal, tentu aku sudah menyesuaikan jadwalku.",
        "mnemonic": "'Si + avais + lampau' adalah kunci menceritakan penyesalan!",
        "speakText": "Si tu m’avais prévenu plus tôt, j’aurais adapté mon emploi du temps.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "j’avais déjà fini",
        "reading": "/ʒa.vɛ de.ʒa fi.ni/",
        "meaning": "saya tadinya sudah selesai lebih dulu",
        "mnemonic": "Selipkan 'déjà' tepat di antara 'avais' dan bentuk lampau 'fini'.",
        "speakText": "j’avais déjà fini",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la veille",
        "reading": "/la vɛj/",
        "meaning": "sehari sebelumnya (di cerita lampau)",
        "mnemonic": "Bentuk tidak langsung untuk 'kemarin' jika bercerita masa lalu: 'la veille au soir'.",
        "speakText": "la veille",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-001",
      "title": "Mengungkapkan Peristiwa yang Sudah Terjadi Sebelum Cerita Lampau",
      "formula": "Subjek + [avais / étais (Imparfait)] + Participe Passé (+ Penyesuaian Gender/Jamak)",
      "formulaReading": "/ʒa.vɛ de.ʒa fi.ni/ • /ɛl e.tɛ paʁ.ti/",
      "explanation": "Gunakan bentuk lampau awal (plus-que-parfait) untuk menandai tindakan yang sudah selesai lebih dulu sebelum kejadian lampau utama yang sedang Anda ceritakan.",
      "examples": [
        {
          "jp": "Quand je suis arrivé à la gare, le train était déjà parti.",
          "reading": "/lə tʁɛ̃ e.tɛ de.ʒa paʁ.ti/",
          "id": "Ketika saya tiba di stasiun, kereta ternyata sudah berangkat terlebih dahulu."
        },
        {
          "jp": "Elle a obtenu le poste parce qu’elle avait bien préparé son entretien.",
          "reading": "/ɛ.la.vɛ bjɛ̃ pʁe.pa.ʁe/",
          "id": "Dia meraih posisi tersebut karena sebelumnya sudah menyiapkan wawancara dengan baik."
        }
      ]
    }
  },
  "fr-b1-u2-kosakata-dasar": {
    "headline": "Mengenal Kata Kerja Berpasangan de",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menghubung Benda, Kebutuhan & Kepemilikan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "parler de",
        "reading": "/paʁ.le də/",
        "meaning": "membicarakan mengenai",
        "mnemonic": "Jika obyek dibicarakan memakai 'de' ('Je parle de ce livre'), ubah menjadi 'Le livre dont je parle'.",
        "speakText": "parler de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "avoir besoin de",
        "reading": "/a.vwaʁ bə.zwɛ̃ də/",
        "meaning": "membutuhkan (benda/dukungan)",
        "mnemonic": "Kata kerja terpenting ber-de untuk 'dont': les outils dont j’ai besoin.",
        "speakText": "avoir besoin de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "être fier de",
        "reading": "/ɛtʁ fjɛʁ də/",
        "meaning": "merasa bangga atas",
        "mnemonic": "'être fier de' (F: fière de) selalu mewajibkan 'dont' di kalimat penjelas: un résultat dont je suis fier.",
        "speakText": "être fier de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici la formation professionnelle dont j’avais tellement envie.",
        "reading": "/dɔ̃ ʒa.vɛ tɛl.mɑ̃ ɑ̃.vi/",
        "meaning": "Inilah program pelatihan profesi yang selama ini sangat saya inginkan.",
        "mnemonic": "Jangan pernah menambahkan 'en' setelah 'dont' (*dont j’en avais envie).",
        "speakText": "Voici la formation professionnelle dont j’avais tellement envie.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se souvenir de",
        "reading": "/sə suv.niʁ də/",
        "meaning": "teringat / mengingat tentang",
        "mnemonic": "Meskipun Inggris 'remember' tanpa preposisi, Prancis wajib 'de' -> 'un moment dont je me souviens'.",
        "speakText": "se souvenir de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-002",
      "title": "Menyambung Penjelasan dengan Kata Ganti dont",
      "formula": "[Kata Benda / Orang] + dont + [Subjek + Kata Kerja ber-'de' (parler de, avoir besoin de...)]",
      "formulaReading": "/lə livʁ dɔ̃ ʒə tɛ paʁ.le/",
      "explanation": "Gantikan frasa berpreposisi 'de' seperti parler de, avoir besoin de, être fier de, maupun kepemilikan milik seseorang ('yang ...-nya') memakai kata hubung elegan dont.",
      "examples": [
        {
          "jp": "Voici le projet dont nous avons discuté pendant la réunion.",
          "reading": "/dɔ̃ nu.za.vɔ̃ dis.ky.te/",
          "id": "Inilah proyek yang kita diskusikan (parler/discuter de) selama rapat."
        },
        {
          "jp": "C’est une amie indonésienne dont le frère étudie à Lyon.",
          "reading": "/dɔ̃ lə fʁɛʁ e.ty.di/",
          "id": "Dia teman Indonesia yang saudara laki-lakinya berkuliah di Lyon."
        }
      ]
    }
  },
  "fr-b1-u2-kosakata-konteks": {
    "headline": "Mengungkapkan Kebanggaan dan Ketakutan",
    "subtitle": "Perluas kosakata 'Menghubung Benda, Kebutuhan & Kepemilikan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "rêver de",
        "reading": "/ʁɛ.ve də/",
        "meaning": "memimpikan / mendambakan",
        "mnemonic": "Cita-cita yang didambakan memakai 'rêver de' -> le poste dont je rêve.",
        "speakText": "rêver de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "s’occuper de",
        "reading": "/sɔ.ky.pe də/",
        "meaning": "mengurus / menangani",
        "mnemonic": "Penanggung jawab suatu tugas memakai 's’occuper de' -> le dossier dont elle s’occupe.",
        "speakText": "s’occuper de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "dont le prix",
        "reading": "/dɔ̃ lə pʁi/",
        "meaning": "yang mana harganya",
        "mnemonic": "Rumus kepemilikan baku B1: dont + artikel definitif (le/la/les) + kata benda + kata kerja.",
        "speakText": "dont le prix",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "C’est un quartier calme dont tous les habitants apprécient l’esprit.",
        "reading": "/dɔ̃ tu le.za.bi.tɑ̃/",
        "meaning": "Ini kawasan tenang yang suasananya disenangi oleh seluruh warganya.",
        "mnemonic": "'dont' menghindari pemakaian ganda kata milik 'son esprit'.",
        "speakText": "C’est un quartier calme dont tous les habitants apprécient l’esprit.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "dont la qualité",
        "reading": "/dɔ̃ la ka.li.te/",
        "meaning": "yang mana kualitasnya",
        "mnemonic": "Jangan pernah menulis *dont sa qualité*! Artikel definitif 'la' sudah menggantikan kepunyaan.",
        "speakText": "dont la qualité",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-002",
      "title": "Menyambung Penjelasan dengan Kata Ganti dont",
      "formula": "[Kata Benda / Orang] + dont + [Subjek + Kata Kerja ber-'de' (parler de, avoir besoin de...)]",
      "formulaReading": "/lə livʁ dɔ̃ ʒə tɛ paʁ.le/",
      "explanation": "Gantikan frasa berpreposisi 'de' seperti parler de, avoir besoin de, être fier de, maupun kepemilikan milik seseorang ('yang ...-nya') memakai kata hubung elegan dont.",
      "examples": [
        {
          "jp": "Voici le projet dont nous avons discuté pendant la réunion.",
          "reading": "/dɔ̃ nu.za.vɔ̃ dis.ky.te/",
          "id": "Inilah proyek yang kita diskusikan (parler/discuter de) selama rapat."
        },
        {
          "jp": "C’est une amie indonésienne dont le frère étudie à Lyon.",
          "reading": "/dɔ̃ lə fʁɛʁ e.ty.di/",
          "id": "Dia teman Indonesia yang saudara laki-lakinya berkuliah di Lyon."
        }
      ]
    }
  },
  "fr-b1-u2-pola-utama": {
    "headline": "Menyambung Kalimat dengan dont",
    "subtitle": "Pahami rumus GP-FR-B1-002 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Je vous présente une collègue dont le parcours inspire tout le monde.",
        "reading": "/dɔ̃ lə paʁ.kuʁ/",
        "meaning": "Saya perkenalkan rekan kerja yang perjalanan kariernya menginspirasi semua orang.",
        "mnemonic": "Pola tepat: une collègue dont le parcours (tanpa 'son').",
        "speakText": "Je vous présente une collègue dont le parcours inspire tout le monde.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le dictionnaire numérique dont vous vous servez semble très complet.",
        "reading": "/dɔ̃ vu vu sɛʁ.ve/",
        "meaning": "Kamus digital yang Anda gunakan tersebut tampak sangat lengkap.",
        "mnemonic": "se servir DE -> le dictionnaire dont...",
        "speakText": "Le dictionnaire numérique dont vous vous servez semble très complet.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "parler de",
        "reading": "/paʁ.le də/",
        "meaning": "membicarakan mengenai",
        "mnemonic": "Jika obyek dibicarakan memakai 'de' ('Je parle de ce livre'), ubah menjadi 'Le livre dont je parle'.",
        "speakText": "parler de",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "être fier de",
        "reading": "/ɛtʁ fjɛʁ də/",
        "meaning": "merasa bangga atas",
        "mnemonic": "'être fier de' (F: fière de) selalu mewajibkan 'dont' di kalimat penjelas: un résultat dont je suis fier.",
        "speakText": "être fier de",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-002",
      "title": "Menyambung Penjelasan dengan Kata Ganti dont",
      "formula": "[Kata Benda / Orang] + dont + [Subjek + Kata Kerja ber-'de' (parler de, avoir besoin de...)]",
      "formulaReading": "/lə livʁ dɔ̃ ʒə tɛ paʁ.le/",
      "explanation": "Gantikan frasa berpreposisi 'de' seperti parler de, avoir besoin de, être fier de, maupun kepemilikan milik seseorang ('yang ...-nya') memakai kata hubung elegan dont.",
      "examples": [
        {
          "jp": "Voici le projet dont nous avons discuté pendant la réunion.",
          "reading": "/dɔ̃ nu.za.vɔ̃ dis.ky.te/",
          "id": "Inilah proyek yang kita diskusikan (parler/discuter de) selama rapat."
        },
        {
          "jp": "C’est une amie indonésienne dont le frère étudie à Lyon.",
          "reading": "/dɔ̃ lə fʁɛʁ e.ty.di/",
          "id": "Dia teman Indonesia yang saudara laki-lakinya berkuliah di Lyon."
        }
      ]
    }
  },
  "fr-b1-u2-pola-terapan": {
    "headline": "Menyebut Kepemilikan Benda Secara Padu",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-002 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Les trois facteurs dont dépend la réussite sont la méthode, le rythme et l’écoute.",
        "reading": "/dɔ̃ de.pɑ̃/",
        "meaning": "Tiga faktor yang menentukan keberhasilan itu adalah metode, ritme, dan mendengarkan.",
        "mnemonic": "Perhatikan: meskipun 'la réussite' di belakang, ia tetap subjek dari 'dépend'.",
        "speakText": "Les trois facteurs dont dépend la réussite sont la méthode, le rythme et l’écoute.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est un détail pratique dont personne n’avait tenu compte au début.",
        "reading": "/dɔ̃ pɛʁ.sɔn na.vɛ/",
        "meaning": "Itu adalah perincian praktis yang tadinya tidak diperhitungkan siapa pun di awal.",
        "mnemonic": "Frasa ber-de penting B1: tenir compte de, avoir peur de, parler de.",
        "speakText": "C’est un détail pratique dont personne n’avait tenu compte au début.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "avoir besoin de",
        "reading": "/a.vwaʁ bə.zwɛ̃ də/",
        "meaning": "membutuhkan (benda/dukungan)",
        "mnemonic": "Kata kerja terpenting ber-de untuk 'dont': les outils dont j’ai besoin.",
        "speakText": "avoir besoin de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "s’occuper de",
        "reading": "/sɔ.ky.pe də/",
        "meaning": "mengurus / menangani",
        "mnemonic": "Penanggung jawab suatu tugas memakai 's’occuper de' -> le dossier dont elle s’occupe.",
        "speakText": "s’occuper de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-002",
      "title": "Menyambung Penjelasan dengan Kata Ganti dont",
      "formula": "[Kata Benda / Orang] + dont + [Subjek + Kata Kerja ber-'de' (parler de, avoir besoin de...)]",
      "formulaReading": "/lə livʁ dɔ̃ ʒə tɛ paʁ.le/",
      "explanation": "Gantikan frasa berpreposisi 'de' seperti parler de, avoir besoin de, être fier de, maupun kepemilikan milik seseorang ('yang ...-nya') memakai kata hubung elegan dont.",
      "examples": [
        {
          "jp": "Voici le projet dont nous avons discuté pendant la réunion.",
          "reading": "/dɔ̃ nu.za.vɔ̃ dis.ky.te/",
          "id": "Inilah proyek yang kita diskusikan (parler/discuter de) selama rapat."
        },
        {
          "jp": "C’est une amie indonésienne dont le frère étudie à Lyon.",
          "reading": "/dɔ̃ lə fʁɛʁ e.ty.di/",
          "id": "Dia teman Indonesia yang saudara laki-lakinya berkuliah di Lyon."
        }
      ]
    }
  },
  "fr-b1-u2-dengar-baca": {
    "headline": "Memahami Wawancara Tentang Karya Favorit",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Voici la formation professionnelle dont j’avais tellement envie.",
        "reading": "/dɔ̃ ʒa.vɛ tɛl.mɑ̃ ɑ̃.vi/",
        "meaning": "Inilah program pelatihan profesi yang selama ini sangat saya inginkan.",
        "mnemonic": "Jangan pernah menambahkan 'en' setelah 'dont' (*dont j’en avais envie).",
        "speakText": "Voici la formation professionnelle dont j’avais tellement envie.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "être fier de",
        "reading": "/ɛtʁ fjɛʁ də/",
        "meaning": "merasa bangga atas",
        "mnemonic": "'être fier de' (F: fière de) selalu mewajibkan 'dont' di kalimat penjelas: un résultat dont je suis fier.",
        "speakText": "être fier de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "rêver de",
        "reading": "/ʁɛ.ve də/",
        "meaning": "memimpikan / mendambakan",
        "mnemonic": "Cita-cita yang didambakan memakai 'rêver de' -> le poste dont je rêve.",
        "speakText": "rêver de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "avoir besoin de",
        "reading": "/a.vwaʁ bə.zwɛ̃ də/",
        "meaning": "membutuhkan (benda/dukungan)",
        "mnemonic": "Kata kerja terpenting ber-de untuk 'dont': les outils dont j’ai besoin.",
        "speakText": "avoir besoin de",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "dont la qualité",
        "reading": "/dɔ̃ la ka.li.te/",
        "meaning": "yang mana kualitasnya",
        "mnemonic": "Jangan pernah menulis *dont sa qualité*! Artikel definitif 'la' sudah menggantikan kepunyaan.",
        "speakText": "dont la qualité",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-002",
      "title": "Menyambung Penjelasan dengan Kata Ganti dont",
      "formula": "[Kata Benda / Orang] + dont + [Subjek + Kata Kerja ber-'de' (parler de, avoir besoin de...)]",
      "formulaReading": "/lə livʁ dɔ̃ ʒə tɛ paʁ.le/",
      "explanation": "Gantikan frasa berpreposisi 'de' seperti parler de, avoir besoin de, être fier de, maupun kepemilikan milik seseorang ('yang ...-nya') memakai kata hubung elegan dont.",
      "examples": [
        {
          "jp": "Voici le projet dont nous avons discuté pendant la réunion.",
          "reading": "/dɔ̃ nu.za.vɔ̃ dis.ky.te/",
          "id": "Inilah proyek yang kita diskusikan (parler/discuter de) selama rapat."
        },
        {
          "jp": "C’est une amie indonésienne dont le frère étudie à Lyon.",
          "reading": "/dɔ̃ lə fʁɛʁ e.ty.di/",
          "id": "Dia teman Indonesia yang saudara laki-lakinya berkuliah di Lyon."
        }
      ]
    }
  },
  "fr-b1-u2-bicara-rakit": {
    "headline": "Mendeskripsikan Film dan Proyek Unggulan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menghubung Benda, Kebutuhan & Kepemilikan'.",
    "items": [
      {
        "symbol": "Voici la formation professionnelle dont j’avais tellement envie.",
        "reading": "/dɔ̃ ʒa.vɛ tɛl.mɑ̃ ɑ̃.vi/",
        "meaning": "Inilah program pelatihan profesi yang selama ini sangat saya inginkan.",
        "mnemonic": "Jangan pernah menambahkan 'en' setelah 'dont' (*dont j’en avais envie).",
        "speakText": "Voici la formation professionnelle dont j’avais tellement envie.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se souvenir de",
        "reading": "/sə suv.niʁ də/",
        "meaning": "teringat / mengingat tentang",
        "mnemonic": "Meskipun Inggris 'remember' tanpa preposisi, Prancis wajib 'de' -> 'un moment dont je me souviens'.",
        "speakText": "se souvenir de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "C’est un détail pratique dont personne n’avait tenu compte au début.",
        "reading": "/dɔ̃ pɛʁ.sɔn na.vɛ/",
        "meaning": "Itu adalah perincian praktis yang tadinya tidak diperhitungkan siapa pun di awal.",
        "mnemonic": "Frasa ber-de penting B1: tenir compte de, avoir peur de, parler de.",
        "speakText": "C’est un détail pratique dont personne n’avait tenu compte au début.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "parler de",
        "reading": "/paʁ.le də/",
        "meaning": "membicarakan mengenai",
        "mnemonic": "Jika obyek dibicarakan memakai 'de' ('Je parle de ce livre'), ubah menjadi 'Le livre dont je parle'.",
        "speakText": "parler de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "dont le prix",
        "reading": "/dɔ̃ lə pʁi/",
        "meaning": "yang mana harganya",
        "mnemonic": "Rumus kepemilikan baku B1: dont + artikel definitif (le/la/les) + kata benda + kata kerja.",
        "speakText": "dont le prix",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-002",
      "title": "Menyambung Penjelasan dengan Kata Ganti dont",
      "formula": "[Kata Benda / Orang] + dont + [Subjek + Kata Kerja ber-'de' (parler de, avoir besoin de...)]",
      "formulaReading": "/lə livʁ dɔ̃ ʒə tɛ paʁ.le/",
      "explanation": "Gantikan frasa berpreposisi 'de' seperti parler de, avoir besoin de, être fier de, maupun kepemilikan milik seseorang ('yang ...-nya') memakai kata hubung elegan dont.",
      "examples": [
        {
          "jp": "Voici le projet dont nous avons discuté pendant la réunion.",
          "reading": "/dɔ̃ nu.za.vɔ̃ dis.ky.te/",
          "id": "Inilah proyek yang kita diskusikan (parler/discuter de) selama rapat."
        },
        {
          "jp": "C’est une amie indonésienne dont le frère étudie à Lyon.",
          "reading": "/dɔ̃ lə fʁɛʁ e.ty.di/",
          "id": "Dia teman Indonesia yang saudara laki-lakinya berkuliah di Lyon."
        }
      ]
    }
  },
  "fr-b1-u3-kosakata-dasar": {
    "headline": "Mengenal Ungkapan Kewajiban & Emosi",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menyatakan Keharusan, Kehendak & Perasaan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "que tu viennes",
        "reading": "/kə ty vjɛn/",
        "meaning": "agar kamu datang",
        "mnemonic": "Dari akar 'ils viennent': que je vienne, que tu viennes, tetapi untuk nous/vous menjadi venions/veniez.",
        "speakText": "que tu viennes",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’il fasse",
        "reading": "/kil fɑs/",
        "meaning": "agar dia membuat / melakukan",
        "mnemonic": "Akar tak beraturan wajib hafal untuk 'faire' -> fass-: fasse, fasses, fassions, fassiez, fassent.",
        "speakText": "qu’il fasse",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "que nous soyons",
        "reading": "/kə nu swa.jɔ̃/",
        "meaning": "agar kita menjadi / berada",
        "mnemonic": "Kata kerja 'être' unik: sois, sois, soit, soyons, soyez, soient!",
        "speakText": "que nous soyons",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Il faut que vous preniez le temps de bien relire votre contrat.",
        "reading": "/kə vu pʁə.nje/",
        "meaning": "Anda perlu meluangkan waktu untuk membaca ulang kontrak Anda dengan cermat.",
        "mnemonic": "Jangan menulis *prenniez* dengan dua 'n' pada nous/vous!",
        "speakText": "Il faut que vous preniez le temps de bien relire votre contrat.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "que vous ayez",
        "reading": "/kə vu.zɛ.je/",
        "meaning": "agar Anda mempunyai",
        "mnemonic": "Kata kerja 'avoir' di bentuk subjektif: aie, aies, ait, ayons, ayez, aient.",
        "speakText": "que vous ayez",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-003",
      "title": "Menyatakan Keharusan, Harapan & Perasaan (Subjonctif)",
      "formula": "Il faut que / Je veux que / Je suis ravi que + Subjek + Verba (-e, -es, -e, -ions, -iez, -ent)",
      "formulaReading": "/il fo kə ty vjɛn/ • /il fo kɔ̃ fɑs/",
      "explanation": "Setelah ungkapan keharusan ('il faut que'), keinginan pribadi, dan emosi kepada tindakan orang lain, bahasa Prancis mengganti akhiran verba menjadi subjonctif.",
      "examples": [
        {
          "jp": "Il faut absolument que tu finisses ce dossier avant vendredi.",
          "reading": "/kə ty fi.nis/",
          "id": "Kamu benar-benar harus menyelesaikan berkas ini sebelum Jumat."
        },
        {
          "jp": "Je suis ravi que vous puissiez participer au projet.",
          "reading": "/kə vu pɥi.sje/",
          "id": "Saya senang sekali Anda dapat berpartisipasi dalam proyek ini."
        }
      ]
    }
  },
  "fr-b1-u3-kosakata-konteks": {
    "headline": "Membedakan Subjek Sama vs Berbeda",
    "subtitle": "Perluas kosakata 'Menyatakan Keharusan, Kehendak & Perasaan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "qu’elle aille",
        "reading": "/kɛl aj/",
        "meaning": "agar dia (pr) pergi / berjalan",
        "mnemonic": "Kata kerja 'aller' punya dua akar: aille- (tunggal & ils/elles) serta all- (allions / alliez)!",
        "speakText": "qu’elle aille",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’il puisse",
        "reading": "/kil pɥis/",
        "meaning": "agar dia bisa / sempat",
        "mnemonic": "Dari 'pouvoir' -> akar 'puiss-' berbunyi tetap untuk keenam subjek: puisse, puissiez, puissent!",
        "speakText": "qu’il puisse",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "que tu finisses",
        "reading": "/kə ty fi.nis/",
        "meaning": "agar kamu menyelesaikan",
        "mnemonic": "Kelompok kata kerja -ir beraturan menampakkan suku kata '-iss-' di semua subjek dari 'ils finissent'!",
        "speakText": "que tu finisses",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je suis vraiment contente que notre projet avance aussi vite.",
        "reading": "/kə nɔtʁ pʁɔ.ʒɛ a.vɑ̃s/",
        "meaning": "Saya benar-benar senang proyek kita berjalan maju secepat ini.",
        "mnemonic": "Perasaan ('contente que...') selalu memicu nada subjektif.",
        "speakText": "Je suis vraiment contente que notre projet avance aussi vite.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’ils sachent",
        "reading": "/kil saʃ/",
        "meaning": "agar mereka mengetahui",
        "mnemonic": "Dari 'savoir' -> akar seragam 'sach-' (/saʃ/): que je sache, que nous sachions, qu’ils sachent.",
        "speakText": "qu’ils sachent",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-003",
      "title": "Menyatakan Keharusan, Harapan & Perasaan (Subjonctif)",
      "formula": "Il faut que / Je veux que / Je suis ravi que + Subjek + Verba (-e, -es, -e, -ions, -iez, -ent)",
      "formulaReading": "/il fo kə ty vjɛn/ • /il fo kɔ̃ fɑs/",
      "explanation": "Setelah ungkapan keharusan ('il faut que'), keinginan pribadi, dan emosi kepada tindakan orang lain, bahasa Prancis mengganti akhiran verba menjadi subjonctif.",
      "examples": [
        {
          "jp": "Il faut absolument que tu finisses ce dossier avant vendredi.",
          "reading": "/kə ty fi.nis/",
          "id": "Kamu benar-benar harus menyelesaikan berkas ini sebelum Jumat."
        },
        {
          "jp": "Je suis ravi que vous puissiez participer au projet.",
          "reading": "/kə vu pɥi.sje/",
          "id": "Saya senang sekali Anda dapat berpartisipasi dalam proyek ini."
        }
      ]
    }
  },
  "fr-b1-u3-pola-utama": {
    "headline": "Membentuk Kata Kerja Subjektif Teratur",
    "subtitle": "Pahami rumus GP-FR-B1-003 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Mon père préfère que je choisisse une filière qui me passionne.",
        "reading": "/kə ʒə ʃwa.zis/",
        "meaning": "Ayah lebih suka agar saya memilih jurusan yang betul-betul saya minati.",
        "mnemonic": "Bandingkan: Je préfère choisir (subjek sama) vs Il préfère que je choisisse (subjek beda)!",
        "speakText": "Mon père préfère que je choisisse une filière qui me passionne.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous craignons que le tarif des billets n’augmente pendant l’été.",
        "reading": "/kə lə ta.ʁif noɡ.mɑ̃t/",
        "meaning": "Kami khawatir harga tiket akan naik selama musim panas.",
        "mnemonic": "Rasa takut adalah pemicu klasik subjonctif!",
        "speakText": "Nous craignons que le tarif des billets n’augmente pendant l’été.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "que tu viennes",
        "reading": "/kə ty vjɛn/",
        "meaning": "agar kamu datang",
        "mnemonic": "Dari akar 'ils viennent': que je vienne, que tu viennes, tetapi untuk nous/vous menjadi venions/veniez.",
        "speakText": "que tu viennes",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "que nous soyons",
        "reading": "/kə nu swa.jɔ̃/",
        "meaning": "agar kita menjadi / berada",
        "mnemonic": "Kata kerja 'être' unik: sois, sois, soit, soyons, soyez, soient!",
        "speakText": "que nous soyons",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-003",
      "title": "Menyatakan Keharusan, Harapan & Perasaan (Subjonctif)",
      "formula": "Il faut que / Je veux que / Je suis ravi que + Subjek + Verba (-e, -es, -e, -ions, -iez, -ent)",
      "formulaReading": "/il fo kə ty vjɛn/ • /il fo kɔ̃ fɑs/",
      "explanation": "Setelah ungkapan keharusan ('il faut que'), keinginan pribadi, dan emosi kepada tindakan orang lain, bahasa Prancis mengganti akhiran verba menjadi subjonctif.",
      "examples": [
        {
          "jp": "Il faut absolument que tu finisses ce dossier avant vendredi.",
          "reading": "/kə ty fi.nis/",
          "id": "Kamu benar-benar harus menyelesaikan berkas ini sebelum Jumat."
        },
        {
          "jp": "Je suis ravi que vous puissiez participer au projet.",
          "reading": "/kə vu pɥi.sje/",
          "id": "Saya senang sekali Anda dapat berpartisipasi dalam proyek ini."
        }
      ]
    }
  },
  "fr-b1-u3-pola-terapan": {
    "headline": "Menggunakan Bentuk Khusus sois, aie, fasse",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-003 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Il est urgent que tous les membres se mettent d’accord aujourd’hui.",
        "reading": "/kə tu le mɑ̃bʁ sə mɛt/",
        "meaning": "Sangat mendesak agar seluruh anggota mencapai kata sepakat hari ini.",
        "mnemonic": "Akhiran '-ent' tetap tidak diucapkan: /sə mɛt/.",
        "speakText": "Il est urgent que tous les membres se mettent d’accord aujourd’hui.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Pour éviter tout retard, il vaut mieux partir dès sept heures du matin.",
        "reading": "/il vo mjø paʁ.tiʁ/",
        "meaning": "Untuk menghindari keterlambatan, lebih baik berangkat sejak pukul tujuh pagi.",
        "mnemonic": "Tidak usah memaksakan 'que' kalau subjek umum!",
        "speakText": "Pour éviter tout retard, il vaut mieux partir dès sept heures du matin.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’il fasse",
        "reading": "/kil fɑs/",
        "meaning": "agar dia membuat / melakukan",
        "mnemonic": "Akar tak beraturan wajib hafal untuk 'faire' -> fass-: fasse, fasses, fassions, fassiez, fassent.",
        "speakText": "qu’il fasse",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qu’il puisse",
        "reading": "/kil pɥis/",
        "meaning": "agar dia bisa / sempat",
        "mnemonic": "Dari 'pouvoir' -> akar 'puiss-' berbunyi tetap untuk keenam subjek: puisse, puissiez, puissent!",
        "speakText": "qu’il puisse",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-003",
      "title": "Menyatakan Keharusan, Harapan & Perasaan (Subjonctif)",
      "formula": "Il faut que / Je veux que / Je suis ravi que + Subjek + Verba (-e, -es, -e, -ions, -iez, -ent)",
      "formulaReading": "/il fo kə ty vjɛn/ • /il fo kɔ̃ fɑs/",
      "explanation": "Setelah ungkapan keharusan ('il faut que'), keinginan pribadi, dan emosi kepada tindakan orang lain, bahasa Prancis mengganti akhiran verba menjadi subjonctif.",
      "examples": [
        {
          "jp": "Il faut absolument que tu finisses ce dossier avant vendredi.",
          "reading": "/kə ty fi.nis/",
          "id": "Kamu benar-benar harus menyelesaikan berkas ini sebelum Jumat."
        },
        {
          "jp": "Je suis ravi que vous puissiez participer au projet.",
          "reading": "/kə vu pɥi.sje/",
          "id": "Saya senang sekali Anda dapat berpartisipasi dalam proyek ini."
        }
      ]
    }
  },
  "fr-b1-u3-dengar-baca": {
    "headline": "Memahami Diskusi Aturan Tim Kerja",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Il faut que vous preniez le temps de bien relire votre contrat.",
        "reading": "/kə vu pʁə.nje/",
        "meaning": "Anda perlu meluangkan waktu untuk membaca ulang kontrak Anda dengan cermat.",
        "mnemonic": "Jangan menulis *prenniez* dengan dua 'n' pada nous/vous!",
        "speakText": "Il faut que vous preniez le temps de bien relire votre contrat.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "que nous soyons",
        "reading": "/kə nu swa.jɔ̃/",
        "meaning": "agar kita menjadi / berada",
        "mnemonic": "Kata kerja 'être' unik: sois, sois, soit, soyons, soyez, soient!",
        "speakText": "que nous soyons",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qu’elle aille",
        "reading": "/kɛl aj/",
        "meaning": "agar dia (pr) pergi / berjalan",
        "mnemonic": "Kata kerja 'aller' punya dua akar: aille- (tunggal & ils/elles) serta all- (allions / alliez)!",
        "speakText": "qu’elle aille",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "qu’il fasse",
        "reading": "/kil fɑs/",
        "meaning": "agar dia membuat / melakukan",
        "mnemonic": "Akar tak beraturan wajib hafal untuk 'faire' -> fass-: fasse, fasses, fassions, fassiez, fassent.",
        "speakText": "qu’il fasse",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’ils sachent",
        "reading": "/kil saʃ/",
        "meaning": "agar mereka mengetahui",
        "mnemonic": "Dari 'savoir' -> akar seragam 'sach-' (/saʃ/): que je sache, que nous sachions, qu’ils sachent.",
        "speakText": "qu’ils sachent",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-003",
      "title": "Menyatakan Keharusan, Harapan & Perasaan (Subjonctif)",
      "formula": "Il faut que / Je veux que / Je suis ravi que + Subjek + Verba (-e, -es, -e, -ions, -iez, -ent)",
      "formulaReading": "/il fo kə ty vjɛn/ • /il fo kɔ̃ fɑs/",
      "explanation": "Setelah ungkapan keharusan ('il faut que'), keinginan pribadi, dan emosi kepada tindakan orang lain, bahasa Prancis mengganti akhiran verba menjadi subjonctif.",
      "examples": [
        {
          "jp": "Il faut absolument que tu finisses ce dossier avant vendredi.",
          "reading": "/kə ty fi.nis/",
          "id": "Kamu benar-benar harus menyelesaikan berkas ini sebelum Jumat."
        },
        {
          "jp": "Je suis ravi que vous puissiez participer au projet.",
          "reading": "/kə vu pɥi.sje/",
          "id": "Saya senang sekali Anda dapat berpartisipasi dalam proyek ini."
        }
      ]
    }
  },
  "fr-b1-u3-bicara-rakit": {
    "headline": "Mengutarakan Harapan & Saran Tegas",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menyatakan Keharusan, Kehendak & Perasaan'.",
    "items": [
      {
        "symbol": "Il faut que vous preniez le temps de bien relire votre contrat.",
        "reading": "/kə vu pʁə.nje/",
        "meaning": "Anda perlu meluangkan waktu untuk membaca ulang kontrak Anda dengan cermat.",
        "mnemonic": "Jangan menulis *prenniez* dengan dua 'n' pada nous/vous!",
        "speakText": "Il faut que vous preniez le temps de bien relire votre contrat.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "que vous ayez",
        "reading": "/kə vu.zɛ.je/",
        "meaning": "agar Anda mempunyai",
        "mnemonic": "Kata kerja 'avoir' di bentuk subjektif: aie, aies, ait, ayons, ayez, aient.",
        "speakText": "que vous ayez",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Pour éviter tout retard, il vaut mieux partir dès sept heures du matin.",
        "reading": "/il vo mjø paʁ.tiʁ/",
        "meaning": "Untuk menghindari keterlambatan, lebih baik berangkat sejak pukul tujuh pagi.",
        "mnemonic": "Tidak usah memaksakan 'que' kalau subjek umum!",
        "speakText": "Pour éviter tout retard, il vaut mieux partir dès sept heures du matin.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "que tu viennes",
        "reading": "/kə ty vjɛn/",
        "meaning": "agar kamu datang",
        "mnemonic": "Dari akar 'ils viennent': que je vienne, que tu viennes, tetapi untuk nous/vous menjadi venions/veniez.",
        "speakText": "que tu viennes",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "que tu finisses",
        "reading": "/kə ty fi.nis/",
        "meaning": "agar kamu menyelesaikan",
        "mnemonic": "Kelompok kata kerja -ir beraturan menampakkan suku kata '-iss-' di semua subjek dari 'ils finissent'!",
        "speakText": "que tu finisses",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-003",
      "title": "Menyatakan Keharusan, Harapan & Perasaan (Subjonctif)",
      "formula": "Il faut que / Je veux que / Je suis ravi que + Subjek + Verba (-e, -es, -e, -ions, -iez, -ent)",
      "formulaReading": "/il fo kə ty vjɛn/ • /il fo kɔ̃ fɑs/",
      "explanation": "Setelah ungkapan keharusan ('il faut que'), keinginan pribadi, dan emosi kepada tindakan orang lain, bahasa Prancis mengganti akhiran verba menjadi subjonctif.",
      "examples": [
        {
          "jp": "Il faut absolument que tu finisses ce dossier avant vendredi.",
          "reading": "/kə ty fi.nis/",
          "id": "Kamu benar-benar harus menyelesaikan berkas ini sebelum Jumat."
        },
        {
          "jp": "Je suis ravi que vous puissiez participer au projet.",
          "reading": "/kə vu pɥi.sje/",
          "id": "Saya senang sekali Anda dapat berpartisipasi dalam proyek ini."
        }
      ]
    }
  },
  "fr-b1-u4-kosakata-dasar": {
    "headline": "Mengenal Pola Syarat dan Akibat",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menimbang Peluang Nyata & Andai-Andai' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "si j’avais",
        "reading": "/si ʒa.vɛ/",
        "meaning": "seandainya sekarang saya punya",
        "mnemonic": "Menggambarkan keadaan berlawanan dengan hari ini (sebenarnya tidak punya): selalu diikuti conditionnel!",
        "speakText": "si j’avais",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "j’habiterais",
        "reading": "/ʒa.bi.tə.ʁɛ/",
        "meaning": "saya akan tinggal (andaikan)",
        "mnemonic": "Bentuk halus imajinasi terbentuk dari akar masa depan + akhiran '-ais': habiter + ais.",
        "speakText": "j’habiterais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous partirions",
        "reading": "/nu paʁ.ti.ʁjɔ̃/",
        "meaning": "kami akan berangkat (andaikan)",
        "mnemonic": "Subjek 'nous' pada khayalan mendapat '-ions' sesudah akar masa depan: partir + ions!",
        "speakText": "nous partirions",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Si nous prenons le train de sept heures, nous arriverons avant midi.",
        "reading": "/si nu pʁə.nɔ̃ ... nu.za.ʁi.və.ʁɔ̃/",
        "meaning": "Jika kita naik kereta pukul tujuh, kita akan tiba sebelum tengah hari.",
        "mnemonic": "Jangan pernah taruh huruf 'r' futur langsung di belakang kata 'si'!",
        "speakText": "Si nous prenons le train de sept heures, nous arriverons avant midi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "si c’était",
        "reading": "/si se.tɛ/",
        "meaning": "seandainya hal itu adalah...",
        "mnemonic": "Bentuk andai sangat praktis membuka komentar saran atau skenario alternatif.",
        "speakText": "si c’était",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-004",
      "title": "Mengandai-andai Peluang Nyata vs Imajinasi (Si)",
      "formula": "Si + Présent → Futur Simple (Nyata)  |  Si + Imparfait → Conditionnel Présent (Imajinasi)",
      "formulaReading": "/si ʒe lə tɑ̃ ʒi.ʁe/ • /si ʒa.vɛ lə tɑ̃ ʒi.ʁɛ/",
      "explanation": "Bedakan dua tingkat pengandaian utama: kemungkinan nyata di masa depan (kalau sempat, saya akan...) dan angan-angan berbeda dari kenyataan kini (seandainya saja...).",
      "examples": [
        {
          "jp": "Si tu travailles régulièrement, tu réussiras ton examen DELF B1.",
          "reading": "/si ty tʁa.vaj ... ty ʁe.y.si.ʁa/",
          "id": "Jika kamu berlatih teratur, kamu pasti lulus ujian DELF B1."
        },
        {
          "jp": "Si j’avais six mois de vacances, je ferais le tour de l’Europe en train.",
          "reading": "/si ʒa.vɛ ... ʒə fə.ʁɛ/",
          "id": "Seandainya saya punya libur enam bulan, saya akan berkeliling Eropa naik kereta."
        }
      ]
    }
  },
  "fr-b1-u4-kosakata-konteks": {
    "headline": "Membayangkan Skenario Hidup Alternatif",
    "subtitle": "Perluas kosakata 'Menimbang Peluang Nyata & Andai-Andai' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "en cas de",
        "reading": "/ɑ̃ kɑ də/",
        "meaning": "apabila terjadi / dalam kasus",
        "mnemonic": "Cara profesional menuliskan syarat ringkas dalam aturan atau kontrak: en cas de pluie, d’urgence.",
        "speakText": "en cas de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au cas où",
        "reading": "/o kɑ u/",
        "meaning": "untuk berjaga-jaga apabila (+ conditionnel)",
        "mnemonic": "Idiom B1 super berguna! Sesudah 'au cas où', pakai selalu kata kerja lembut conditionnel ('il pleuvrait').",
        "speakText": "au cas où",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "pourvu que",
        "reading": "/puʁ.vy kə/",
        "meaning": "asal saja / mudah-mudahan",
        "mnemonic": "Menyatakan syarat penuh harapan ('asal cuacanya cerah...'); selalu diikuti bentuk subjonctif.",
        "speakText": "pourvu que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Si j’étais maire de ma ville, je créerais plus d’espaces verts.",
        "reading": "/si ʒe.tɛ ... ʒə kʁe.ʁɛ/",
        "meaning": "Seandainya saya wali kota di kota saya, saya akan membuat lebih banyak ruang hijau.",
        "mnemonic": "Latihan favorit ujian lisan B1: 'Si j’étais à votre place / Si je gagnais...'.",
        "speakText": "Si j’étais maire de ma ville, je créerais plus d’espaces verts.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’aurais aimé",
        "reading": "/ʒo.ʁɛ.zɛ.me/",
        "meaning": "tadinya saya ingin sekali (penyesalan lalu)",
        "mnemonic": "Bentuk lampau lembut untuk mengungkapkan penyesalan sopan: 'Tadinya aku ingin ikut...'!",
        "speakText": "j’aurais aimé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-004",
      "title": "Mengandai-andai Peluang Nyata vs Imajinasi (Si)",
      "formula": "Si + Présent → Futur Simple (Nyata)  |  Si + Imparfait → Conditionnel Présent (Imajinasi)",
      "formulaReading": "/si ʒe lə tɑ̃ ʒi.ʁe/ • /si ʒa.vɛ lə tɑ̃ ʒi.ʁɛ/",
      "explanation": "Bedakan dua tingkat pengandaian utama: kemungkinan nyata di masa depan (kalau sempat, saya akan...) dan angan-angan berbeda dari kenyataan kini (seandainya saja...).",
      "examples": [
        {
          "jp": "Si tu travailles régulièrement, tu réussiras ton examen DELF B1.",
          "reading": "/si ty tʁa.vaj ... ty ʁe.y.si.ʁa/",
          "id": "Jika kamu berlatih teratur, kamu pasti lulus ujian DELF B1."
        },
        {
          "jp": "Si j’avais six mois de vacances, je ferais le tour de l’Europe en train.",
          "reading": "/si ʒa.vɛ ... ʒə fə.ʁɛ/",
          "id": "Seandainya saya punya libur enam bulan, saya akan berkeliling Eropa naik kereta."
        }
      ]
    }
  },
  "fr-b1-u4-pola-utama": {
    "headline": "Memadukan Syarat Nyata Masa Depan",
    "subtitle": "Pahami rumus GP-FR-B1-004 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Tu devrais noter l’adresse au cas où ton téléphone tomberait en panne.",
        "reading": "/o kɑ u tɔ̃ te.le.fɔn tɔ̃.bə.ʁɛ/",
        "meaning": "Sebaiknya kamu catat alamatnya untuk berjaga-jaga kalau ponselmu mati.",
        "mnemonic": "'au cas où' TIDAK memakai bentuk sekarang jika mengikuti aturan presisi.",
        "speakText": "Tu devrais noter l’adresse au cas où ton téléphone tomberait en panne.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Si mes parents avaient su conduire, ils auraient acheté une voiture familiale.",
        "reading": "/si me pa.ʁɑ̃.za.vɛ sy/",
        "meaning": "Seandainya orang tua saya dulu bisa menyetir, mereka tentu sudah membeli mobil keluarga.",
        "mnemonic": "Pola tingkat ketiga: penyesalan sejarah masa lampau.",
        "speakText": "Si mes parents avaient su conduire, ils auraient acheté une voiture familiale.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "si j’avais",
        "reading": "/si ʒa.vɛ/",
        "meaning": "seandainya sekarang saya punya",
        "mnemonic": "Menggambarkan keadaan berlawanan dengan hari ini (sebenarnya tidak punya): selalu diikuti conditionnel!",
        "speakText": "si j’avais",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "nous partirions",
        "reading": "/nu paʁ.ti.ʁjɔ̃/",
        "meaning": "kami akan berangkat (andaikan)",
        "mnemonic": "Subjek 'nous' pada khayalan mendapat '-ions' sesudah akar masa depan: partir + ions!",
        "speakText": "nous partirions",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-004",
      "title": "Mengandai-andai Peluang Nyata vs Imajinasi (Si)",
      "formula": "Si + Présent → Futur Simple (Nyata)  |  Si + Imparfait → Conditionnel Présent (Imajinasi)",
      "formulaReading": "/si ʒe lə tɑ̃ ʒi.ʁe/ • /si ʒa.vɛ lə tɑ̃ ʒi.ʁɛ/",
      "explanation": "Bedakan dua tingkat pengandaian utama: kemungkinan nyata di masa depan (kalau sempat, saya akan...) dan angan-angan berbeda dari kenyataan kini (seandainya saja...).",
      "examples": [
        {
          "jp": "Si tu travailles régulièrement, tu réussiras ton examen DELF B1.",
          "reading": "/si ty tʁa.vaj ... ty ʁe.y.si.ʁa/",
          "id": "Jika kamu berlatih teratur, kamu pasti lulus ujian DELF B1."
        },
        {
          "jp": "Si j’avais six mois de vacances, je ferais le tour de l’Europe en train.",
          "reading": "/si ʒa.vɛ ... ʒə fə.ʁɛ/",
          "id": "Seandainya saya punya libur enam bulan, saya akan berkeliling Eropa naik kereta."
        }
      ]
    }
  },
  "fr-b1-u4-pola-terapan": {
    "headline": "Menguasai Pasangan Andaikan Sekarang",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-004 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Nous organiserions un débat ouvert si tous les collègues participaient.",
        "reading": "/nu.zɔʁ.ɡa.ni.zə.ʁjɔ̃/",
        "meaning": "Kami akan mengadakan diskusi terbuka apabila semua rekan kerja ikut berpartisipasi.",
        "mnemonic": "Urutan kalimat boleh dibalik, tetapi pasca-'si' tidak pernah memakai -rais!",
        "speakText": "Nous organiserions un débat ouvert si tous les collègues participaient.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Si jamais tu passes près du centre, viens prendre un thé avec nous !",
        "reading": "/si ʒa.mɛ ty pɑs/",
        "meaning": "Kalau kebetulan kamu melintas dekat pusat kota, mampirlah minum teh bersama kami!",
        "mnemonic": "'Si jamais' berarti 'kalau-kalau / jika kebetulan'.",
        "speakText": "Si jamais tu passes près du centre, viens prendre un thé avec nous !",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’habiterais",
        "reading": "/ʒa.bi.tə.ʁɛ/",
        "meaning": "saya akan tinggal (andaikan)",
        "mnemonic": "Bentuk halus imajinasi terbentuk dari akar masa depan + akhiran '-ais': habiter + ais.",
        "speakText": "j’habiterais",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "au cas où",
        "reading": "/o kɑ u/",
        "meaning": "untuk berjaga-jaga apabila (+ conditionnel)",
        "mnemonic": "Idiom B1 super berguna! Sesudah 'au cas où', pakai selalu kata kerja lembut conditionnel ('il pleuvrait').",
        "speakText": "au cas où",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-004",
      "title": "Mengandai-andai Peluang Nyata vs Imajinasi (Si)",
      "formula": "Si + Présent → Futur Simple (Nyata)  |  Si + Imparfait → Conditionnel Présent (Imajinasi)",
      "formulaReading": "/si ʒe lə tɑ̃ ʒi.ʁe/ • /si ʒa.vɛ lə tɑ̃ ʒi.ʁɛ/",
      "explanation": "Bedakan dua tingkat pengandaian utama: kemungkinan nyata di masa depan (kalau sempat, saya akan...) dan angan-angan berbeda dari kenyataan kini (seandainya saja...).",
      "examples": [
        {
          "jp": "Si tu travailles régulièrement, tu réussiras ton examen DELF B1.",
          "reading": "/si ty tʁa.vaj ... ty ʁe.y.si.ʁa/",
          "id": "Jika kamu berlatih teratur, kamu pasti lulus ujian DELF B1."
        },
        {
          "jp": "Si j’avais six mois de vacances, je ferais le tour de l’Europe en train.",
          "reading": "/si ʒa.vɛ ... ʒə fə.ʁɛ/",
          "id": "Seandainya saya punya libur enam bulan, saya akan berkeliling Eropa naik kereta."
        }
      ]
    }
  },
  "fr-b1-u4-dengar-baca": {
    "headline": "Memahami Diskusi Perubahan Gaya Hidup",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Si nous prenons le train de sept heures, nous arriverons avant midi.",
        "reading": "/si nu pʁə.nɔ̃ ... nu.za.ʁi.və.ʁɔ̃/",
        "meaning": "Jika kita naik kereta pukul tujuh, kita akan tiba sebelum tengah hari.",
        "mnemonic": "Jangan pernah taruh huruf 'r' futur langsung di belakang kata 'si'!",
        "speakText": "Si nous prenons le train de sept heures, nous arriverons avant midi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous partirions",
        "reading": "/nu paʁ.ti.ʁjɔ̃/",
        "meaning": "kami akan berangkat (andaikan)",
        "mnemonic": "Subjek 'nous' pada khayalan mendapat '-ions' sesudah akar masa depan: partir + ions!",
        "speakText": "nous partirions",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en cas de",
        "reading": "/ɑ̃ kɑ də/",
        "meaning": "apabila terjadi / dalam kasus",
        "mnemonic": "Cara profesional menuliskan syarat ringkas dalam aturan atau kontrak: en cas de pluie, d’urgence.",
        "speakText": "en cas de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "j’habiterais",
        "reading": "/ʒa.bi.tə.ʁɛ/",
        "meaning": "saya akan tinggal (andaikan)",
        "mnemonic": "Bentuk halus imajinasi terbentuk dari akar masa depan + akhiran '-ais': habiter + ais.",
        "speakText": "j’habiterais",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "j’aurais aimé",
        "reading": "/ʒo.ʁɛ.zɛ.me/",
        "meaning": "tadinya saya ingin sekali (penyesalan lalu)",
        "mnemonic": "Bentuk lampau lembut untuk mengungkapkan penyesalan sopan: 'Tadinya aku ingin ikut...'!",
        "speakText": "j’aurais aimé",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-004",
      "title": "Mengandai-andai Peluang Nyata vs Imajinasi (Si)",
      "formula": "Si + Présent → Futur Simple (Nyata)  |  Si + Imparfait → Conditionnel Présent (Imajinasi)",
      "formulaReading": "/si ʒe lə tɑ̃ ʒi.ʁe/ • /si ʒa.vɛ lə tɑ̃ ʒi.ʁɛ/",
      "explanation": "Bedakan dua tingkat pengandaian utama: kemungkinan nyata di masa depan (kalau sempat, saya akan...) dan angan-angan berbeda dari kenyataan kini (seandainya saja...).",
      "examples": [
        {
          "jp": "Si tu travailles régulièrement, tu réussiras ton examen DELF B1.",
          "reading": "/si ty tʁa.vaj ... ty ʁe.y.si.ʁa/",
          "id": "Jika kamu berlatih teratur, kamu pasti lulus ujian DELF B1."
        },
        {
          "jp": "Si j’avais six mois de vacances, je ferais le tour de l’Europe en train.",
          "reading": "/si ʒa.vɛ ... ʒə fə.ʁɛ/",
          "id": "Seandainya saya punya libur enam bulan, saya akan berkeliling Eropa naik kereta."
        }
      ]
    }
  },
  "fr-b1-u4-bicara-rakit": {
    "headline": "Mengutarakan Impian Jika Punya Kesempatan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menimbang Peluang Nyata & Andai-Andai'.",
    "items": [
      {
        "symbol": "Si nous prenons le train de sept heures, nous arriverons avant midi.",
        "reading": "/si nu pʁə.nɔ̃ ... nu.za.ʁi.və.ʁɔ̃/",
        "meaning": "Jika kita naik kereta pukul tujuh, kita akan tiba sebelum tengah hari.",
        "mnemonic": "Jangan pernah taruh huruf 'r' futur langsung di belakang kata 'si'!",
        "speakText": "Si nous prenons le train de sept heures, nous arriverons avant midi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "si c’était",
        "reading": "/si se.tɛ/",
        "meaning": "seandainya hal itu adalah...",
        "mnemonic": "Bentuk andai sangat praktis membuka komentar saran atau skenario alternatif.",
        "speakText": "si c’était",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Si jamais tu passes près du centre, viens prendre un thé avec nous !",
        "reading": "/si ʒa.mɛ ty pɑs/",
        "meaning": "Kalau kebetulan kamu melintas dekat pusat kota, mampirlah minum teh bersama kami!",
        "mnemonic": "'Si jamais' berarti 'kalau-kalau / jika kebetulan'.",
        "speakText": "Si jamais tu passes près du centre, viens prendre un thé avec nous !",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "si j’avais",
        "reading": "/si ʒa.vɛ/",
        "meaning": "seandainya sekarang saya punya",
        "mnemonic": "Menggambarkan keadaan berlawanan dengan hari ini (sebenarnya tidak punya): selalu diikuti conditionnel!",
        "speakText": "si j’avais",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pourvu que",
        "reading": "/puʁ.vy kə/",
        "meaning": "asal saja / mudah-mudahan",
        "mnemonic": "Menyatakan syarat penuh harapan ('asal cuacanya cerah...'); selalu diikuti bentuk subjonctif.",
        "speakText": "pourvu que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-004",
      "title": "Mengandai-andai Peluang Nyata vs Imajinasi (Si)",
      "formula": "Si + Présent → Futur Simple (Nyata)  |  Si + Imparfait → Conditionnel Présent (Imajinasi)",
      "formulaReading": "/si ʒe lə tɑ̃ ʒi.ʁe/ • /si ʒa.vɛ lə tɑ̃ ʒi.ʁɛ/",
      "explanation": "Bedakan dua tingkat pengandaian utama: kemungkinan nyata di masa depan (kalau sempat, saya akan...) dan angan-angan berbeda dari kenyataan kini (seandainya saja...).",
      "examples": [
        {
          "jp": "Si tu travailles régulièrement, tu réussiras ton examen DELF B1.",
          "reading": "/si ty tʁa.vaj ... ty ʁe.y.si.ʁa/",
          "id": "Jika kamu berlatih teratur, kamu pasti lulus ujian DELF B1."
        },
        {
          "jp": "Si j’avais six mois de vacances, je ferais le tour de l’Europe en train.",
          "reading": "/si ʒa.vɛ ... ʒə fə.ʁɛ/",
          "id": "Seandainya saya punya libur enam bulan, saya akan berkeliling Eropa naik kereta."
        }
      ]
    }
  },
  "fr-b1-u5-kosakata-dasar": {
    "headline": "Membedakan Sikap Yakin vs Ragu",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Mengutarakan Opini, Keraguan & Konsesi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "bien que",
        "reading": "/bjɛ̃ kə/",
        "meaning": "walaupun / meskipun (+ klausa kerja)",
        "mnemonic": "Penghubung wajib ujian B1! Setelah 'bien que' selalu gunakan subjonctif: bien qu’il soit, bien qu’elle fasse.",
        "speakText": "bien que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "afin que",
        "reading": "/a.fɛ̃ kə/",
        "meaning": "supaya / agar (ragam lebih formal dari pour que)",
        "mnemonic": "Juga memicu subjonctif apabila subjek antara klausa utama dan tujuan berbeda.",
        "speakText": "afin que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je suis certain que",
        "reading": "/sɛʁ.tɛ̃ kə/",
        "meaning": "saya yakin pasti bahwa (+ fakta indicatif)",
        "mnemonic": "Mengungkapkan kepastian mutlak dalam bentuk positif -> tetap gunakan tata bahasa fakta biasa (bukan subjonctif!).",
        "speakText": "je suis certain que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je suis convaincu que l’apprentissage continu améliore nos perspectives.",
        "reading": "/ʒə sɥi kɔ̃.vɛ̃.ky kə/",
        "meaning": "Saya yakin betul bahwa pembelajaran berkelanjutan meningkatkan prospek kita.",
        "mnemonic": "Keyakinan positif tidak pernah memicu subjonctif.",
        "speakText": "Je suis convaincu que l’apprentissage continu améliore nos perspectives.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je ne pense pas que",
        "reading": "/ʒə nə pɑ̃s pɑ kə/",
        "meaning": "saya rasa tidak demikian / meragukan",
        "mnemonic": "Begitu opini positif ('je pense que') diberi 'ne...pas', ia berubah menjadi keraguan -> pemicu subjonctif!",
        "speakText": "je ne pense pas que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-005",
      "title": "Memilih Nada Nyata vs Subjektif dalam Opini & Kalimat Penghubung",
      "formula": "Je pense que (+ Indicatif) vs Je ne pense pas que (+ Subjonctif)  •  Bien que / Pour que / Avant que + Subjonctif",
      "formulaReading": "/ʒə pɑ̃s kil vjɛ̃/ • /ʒə nə pɑ̃s pɑ kil vjɛn/",
      "explanation": "Kuasai perbedaan krusial DELF B1: opini positif yakin memakai nada fakta biasa, sedangkan keraguan, opini negatif, tujuan ('pour que'), dan pertentangan ('bien que') memicu subjonctif.",
      "examples": [
        {
          "jp": "Je crois que cette solution est vraiment efficace.",
          "reading": "/ʒə kʁwa kə sɛt sɔ.ly.sjɔ̃ ɛ/",
          "id": "Saya percaya solusi ini sungguh efektif (yakin nyata)."
        },
        {
          "jp": "Bien qu’il pleuve aujourd’hui, nous maintenons la sortie prévue.",
          "reading": "/bjɛ̃ kil plœv/",
          "id": "Meskipun hari ini hujan, kami tetap melanjutkan agenda keluar yang direncanakan."
        }
      ]
    }
  },
  "fr-b1-u5-kosakata-konteks": {
    "headline": "Mengenal Penghubung Pertentangan & Tujuan",
    "subtitle": "Perluas kosakata 'Mengutarakan Opini, Keraguan & Konsesi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "il semble que",
        "reading": "/il sɑ̃bl kə/",
        "meaning": "tampaknya sepertinya (tanpa 'me/te')",
        "mnemonic": "Hati-hati perbedaan tipis! 'Il me semble que' (= menurutku pribadi -> fakta biasa indicatif) vs 'Il semble que' tanpa orang (= desas-desus / dugaan belum pasti -> subjonctif!).",
        "speakText": "il semble que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "sans que",
        "reading": "/sɑ̃ kə/",
        "meaning": "tanpa (+ tindakan orang lain)",
        "mnemonic": "Apabila pelaku aksinya berbeda, pakailah 'sans que + subjonctif'; bila sama, cukup 'sans + infinitif'.",
        "speakText": "sans que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "pensez-vous que",
        "reading": "/pɑ̃.se vu kə/",
        "meaning": "apakah menurut Anda (+ ragu bertanya)",
        "mnemonic": "Dalam pertanyaan formal dengan inversi subjek, 'pensez-vous / croyez-vous que' biasanya memakai subjonctif karena jawabannya masih terbuka.",
        "speakText": "pensez-vous que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je ne crois pas qu’ils aient déjà reçu la confirmation officielle.",
        "reading": "/ʒə nə kʁwa pɑ kil.zɛ/",
        "meaning": "Saya tidak mengira bahwa mereka sudah menerima konfirmasi resmi.",
        "mnemonic": "Akan terjadi/sekarang = que + présent subjonctif; Sudah terjadi = que + aie/sois + lampau!",
        "speakText": "Je ne crois pas qu’ils aient déjà reçu la confirmation officielle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en attendant que",
        "reading": "/ɑ̃.na.tɑ̃.dɑ̃ kə/",
        "meaning": "sementara menunggu sampai",
        "mnemonic": "Penanda batas waktu yang belum terjadi di depan -> selalu diikuti subjonctif!",
        "speakText": "en attendant que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-005",
      "title": "Memilih Nada Nyata vs Subjektif dalam Opini & Kalimat Penghubung",
      "formula": "Je pense que (+ Indicatif) vs Je ne pense pas que (+ Subjonctif)  •  Bien que / Pour que / Avant que + Subjonctif",
      "formulaReading": "/ʒə pɑ̃s kil vjɛ̃/ • /ʒə nə pɑ̃s pɑ kil vjɛn/",
      "explanation": "Kuasai perbedaan krusial DELF B1: opini positif yakin memakai nada fakta biasa, sedangkan keraguan, opini negatif, tujuan ('pour que'), dan pertentangan ('bien que') memicu subjonctif.",
      "examples": [
        {
          "jp": "Je crois que cette solution est vraiment efficace.",
          "reading": "/ʒə kʁwa kə sɛt sɔ.ly.sjɔ̃ ɛ/",
          "id": "Saya percaya solusi ini sungguh efektif (yakin nyata)."
        },
        {
          "jp": "Bien qu’il pleuve aujourd’hui, nous maintenons la sortie prévue.",
          "reading": "/bjɛ̃ kil plœv/",
          "id": "Meskipun hari ini hujan, kami tetap melanjutkan agenda keluar yang direncanakan."
        }
      ]
    }
  },
  "fr-b1-u5-pola-utama": {
    "headline": "Memilih Bentuk Fakta Setelah Opini Positif",
    "subtitle": "Pahami rumus GP-FR-B1-005 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Nous avons envoyé le plan détaillé avant qu’ils ne décident du budget.",
        "reading": "/a.vɑ̃ kil nə de.sid/",
        "meaning": "Kami telah mengirim rencana rinci sebelum mereka memutuskan anggarannya.",
        "mnemonic": "Pasangan terbalik yang terkenal: avant que (+ subjonctif) vs après que (+ indicatif)!",
        "speakText": "Nous avons envoyé le plan détaillé avant qu’ils ne décident du budget.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Bien que les horaires soient tardifs, ce cours du soir connaît un grand succès.",
        "reading": "/bjɛ̃ kə le.zɔ.ʁɛʁ swa/",
        "meaning": "Meskipun jam kelasnya agak malam, kelas malam ini meraih kesuksesan besar.",
        "mnemonic": "Tiga bentuk 'être' ini bunyinya sama /swa/: je sois, il soit, ils soient!",
        "speakText": "Bien que les horaires soient tardifs, ce cours du soir connaît un grand succès.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bien que",
        "reading": "/bjɛ̃ kə/",
        "meaning": "walaupun / meskipun (+ klausa kerja)",
        "mnemonic": "Penghubung wajib ujian B1! Setelah 'bien que' selalu gunakan subjonctif: bien qu’il soit, bien qu’elle fasse.",
        "speakText": "bien que",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je suis certain que",
        "reading": "/sɛʁ.tɛ̃ kə/",
        "meaning": "saya yakin pasti bahwa (+ fakta indicatif)",
        "mnemonic": "Mengungkapkan kepastian mutlak dalam bentuk positif -> tetap gunakan tata bahasa fakta biasa (bukan subjonctif!).",
        "speakText": "je suis certain que",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-005",
      "title": "Memilih Nada Nyata vs Subjektif dalam Opini & Kalimat Penghubung",
      "formula": "Je pense que (+ Indicatif) vs Je ne pense pas que (+ Subjonctif)  •  Bien que / Pour que / Avant que + Subjonctif",
      "formulaReading": "/ʒə pɑ̃s kil vjɛ̃/ • /ʒə nə pɑ̃s pɑ kil vjɛn/",
      "explanation": "Kuasai perbedaan krusial DELF B1: opini positif yakin memakai nada fakta biasa, sedangkan keraguan, opini negatif, tujuan ('pour que'), dan pertentangan ('bien que') memicu subjonctif.",
      "examples": [
        {
          "jp": "Je crois que cette solution est vraiment efficace.",
          "reading": "/ʒə kʁwa kə sɛt sɔ.ly.sjɔ̃ ɛ/",
          "id": "Saya percaya solusi ini sungguh efektif (yakin nyata)."
        },
        {
          "jp": "Bien qu’il pleuve aujourd’hui, nous maintenons la sortie prévue.",
          "reading": "/bjɛ̃ kil plœv/",
          "id": "Meskipun hari ini hujan, kami tetap melanjutkan agenda keluar yang direncanakan."
        }
      ]
    }
  },
  "fr-b1-u5-pola-terapan": {
    "headline": "Memakai Nada Subjektif Saat Meragukan",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-005 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Il me semble que ce nouveau modèle consomme beaucoup moins d’électricité.",
        "reading": "/il mə sɑ̃bl kə/",
        "meaning": "Tampaknya bagi saya model baru ini mengonsumsi jauh lebih sedikit listrik.",
        "mnemonic": "'Il me semble que' sangat populer sebagai pembuka opini santun di ujian lisan B1.",
        "speakText": "Il me semble que ce nouveau modèle consomme beaucoup moins d’électricité.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "J’espère que tout se passera parfaitement bien lors de votre soutenance.",
        "reading": "/ʒɛs.pɛʁ kə tu sə pa.sə.ʁa/",
        "meaning": "Saya berharap segalanya akan berjalan sangat lancar pada saat sidang Anda.",
        "mnemonic": "Pengecualian emas: 'souhaiter que' + subjonctif, TETAPI 'espérer que' + indicatif (futur/présent)!",
        "speakText": "J’espère que tout se passera parfaitement bien lors de votre soutenance.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "afin que",
        "reading": "/a.fɛ̃ kə/",
        "meaning": "supaya / agar (ragam lebih formal dari pour que)",
        "mnemonic": "Juga memicu subjonctif apabila subjek antara klausa utama dan tujuan berbeda.",
        "speakText": "afin que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sans que",
        "reading": "/sɑ̃ kə/",
        "meaning": "tanpa (+ tindakan orang lain)",
        "mnemonic": "Apabila pelaku aksinya berbeda, pakailah 'sans que + subjonctif'; bila sama, cukup 'sans + infinitif'.",
        "speakText": "sans que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-005",
      "title": "Memilih Nada Nyata vs Subjektif dalam Opini & Kalimat Penghubung",
      "formula": "Je pense que (+ Indicatif) vs Je ne pense pas que (+ Subjonctif)  •  Bien que / Pour que / Avant que + Subjonctif",
      "formulaReading": "/ʒə pɑ̃s kil vjɛ̃/ • /ʒə nə pɑ̃s pɑ kil vjɛn/",
      "explanation": "Kuasai perbedaan krusial DELF B1: opini positif yakin memakai nada fakta biasa, sedangkan keraguan, opini negatif, tujuan ('pour que'), dan pertentangan ('bien que') memicu subjonctif.",
      "examples": [
        {
          "jp": "Je crois que cette solution est vraiment efficace.",
          "reading": "/ʒə kʁwa kə sɛt sɔ.ly.sjɔ̃ ɛ/",
          "id": "Saya percaya solusi ini sungguh efektif (yakin nyata)."
        },
        {
          "jp": "Bien qu’il pleuve aujourd’hui, nous maintenons la sortie prévue.",
          "reading": "/bjɛ̃ kil plœv/",
          "id": "Meskipun hari ini hujan, kami tetap melanjutkan agenda keluar yang direncanakan."
        }
      ]
    }
  },
  "fr-b1-u5-dengar-baca": {
    "headline": "Memahami Debat Artikel Opini Publik",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je suis convaincu que l’apprentissage continu améliore nos perspectives.",
        "reading": "/ʒə sɥi kɔ̃.vɛ̃.ky kə/",
        "meaning": "Saya yakin betul bahwa pembelajaran berkelanjutan meningkatkan prospek kita.",
        "mnemonic": "Keyakinan positif tidak pernah memicu subjonctif.",
        "speakText": "Je suis convaincu que l’apprentissage continu améliore nos perspectives.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je suis certain que",
        "reading": "/sɛʁ.tɛ̃ kə/",
        "meaning": "saya yakin pasti bahwa (+ fakta indicatif)",
        "mnemonic": "Mengungkapkan kepastian mutlak dalam bentuk positif -> tetap gunakan tata bahasa fakta biasa (bukan subjonctif!).",
        "speakText": "je suis certain que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il semble que",
        "reading": "/il sɑ̃bl kə/",
        "meaning": "tampaknya sepertinya (tanpa 'me/te')",
        "mnemonic": "Hati-hati perbedaan tipis! 'Il me semble que' (= menurutku pribadi -> fakta biasa indicatif) vs 'Il semble que' tanpa orang (= desas-desus / dugaan belum pasti -> subjonctif!).",
        "speakText": "il semble que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "afin que",
        "reading": "/a.fɛ̃ kə/",
        "meaning": "supaya / agar (ragam lebih formal dari pour que)",
        "mnemonic": "Juga memicu subjonctif apabila subjek antara klausa utama dan tujuan berbeda.",
        "speakText": "afin que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en attendant que",
        "reading": "/ɑ̃.na.tɑ̃.dɑ̃ kə/",
        "meaning": "sementara menunggu sampai",
        "mnemonic": "Penanda batas waktu yang belum terjadi di depan -> selalu diikuti subjonctif!",
        "speakText": "en attendant que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-005",
      "title": "Memilih Nada Nyata vs Subjektif dalam Opini & Kalimat Penghubung",
      "formula": "Je pense que (+ Indicatif) vs Je ne pense pas que (+ Subjonctif)  •  Bien que / Pour que / Avant que + Subjonctif",
      "formulaReading": "/ʒə pɑ̃s kil vjɛ̃/ • /ʒə nə pɑ̃s pɑ kil vjɛn/",
      "explanation": "Kuasai perbedaan krusial DELF B1: opini positif yakin memakai nada fakta biasa, sedangkan keraguan, opini negatif, tujuan ('pour que'), dan pertentangan ('bien que') memicu subjonctif.",
      "examples": [
        {
          "jp": "Je crois que cette solution est vraiment efficace.",
          "reading": "/ʒə kʁwa kə sɛt sɔ.ly.sjɔ̃ ɛ/",
          "id": "Saya percaya solusi ini sungguh efektif (yakin nyata)."
        },
        {
          "jp": "Bien qu’il pleuve aujourd’hui, nous maintenons la sortie prévue.",
          "reading": "/bjɛ̃ kil plœv/",
          "id": "Meskipun hari ini hujan, kami tetap melanjutkan agenda keluar yang direncanakan."
        }
      ]
    }
  },
  "fr-b1-u5-bicara-rakit": {
    "headline": "Menulis Argumen Seimbang Sesuai Kaidah",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Mengutarakan Opini, Keraguan & Konsesi'.",
    "items": [
      {
        "symbol": "Je suis convaincu que l’apprentissage continu améliore nos perspectives.",
        "reading": "/ʒə sɥi kɔ̃.vɛ̃.ky kə/",
        "meaning": "Saya yakin betul bahwa pembelajaran berkelanjutan meningkatkan prospek kita.",
        "mnemonic": "Keyakinan positif tidak pernah memicu subjonctif.",
        "speakText": "Je suis convaincu que l’apprentissage continu améliore nos perspectives.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "je ne pense pas que",
        "reading": "/ʒə nə pɑ̃s pɑ kə/",
        "meaning": "saya rasa tidak demikian / meragukan",
        "mnemonic": "Begitu opini positif ('je pense que') diberi 'ne...pas', ia berubah menjadi keraguan -> pemicu subjonctif!",
        "speakText": "je ne pense pas que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "J’espère que tout se passera parfaitement bien lors de votre soutenance.",
        "reading": "/ʒɛs.pɛʁ kə tu sə pa.sə.ʁa/",
        "meaning": "Saya berharap segalanya akan berjalan sangat lancar pada saat sidang Anda.",
        "mnemonic": "Pengecualian emas: 'souhaiter que' + subjonctif, TETAPI 'espérer que' + indicatif (futur/présent)!",
        "speakText": "J’espère que tout se passera parfaitement bien lors de votre soutenance.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "bien que",
        "reading": "/bjɛ̃ kə/",
        "meaning": "walaupun / meskipun (+ klausa kerja)",
        "mnemonic": "Penghubung wajib ujian B1! Setelah 'bien que' selalu gunakan subjonctif: bien qu’il soit, bien qu’elle fasse.",
        "speakText": "bien que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pensez-vous que",
        "reading": "/pɑ̃.se vu kə/",
        "meaning": "apakah menurut Anda (+ ragu bertanya)",
        "mnemonic": "Dalam pertanyaan formal dengan inversi subjek, 'pensez-vous / croyez-vous que' biasanya memakai subjonctif karena jawabannya masih terbuka.",
        "speakText": "pensez-vous que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-005",
      "title": "Memilih Nada Nyata vs Subjektif dalam Opini & Kalimat Penghubung",
      "formula": "Je pense que (+ Indicatif) vs Je ne pense pas que (+ Subjonctif)  •  Bien que / Pour que / Avant que + Subjonctif",
      "formulaReading": "/ʒə pɑ̃s kil vjɛ̃/ • /ʒə nə pɑ̃s pɑ kil vjɛn/",
      "explanation": "Kuasai perbedaan krusial DELF B1: opini positif yakin memakai nada fakta biasa, sedangkan keraguan, opini negatif, tujuan ('pour que'), dan pertentangan ('bien que') memicu subjonctif.",
      "examples": [
        {
          "jp": "Je crois que cette solution est vraiment efficace.",
          "reading": "/ʒə kʁwa kə sɛt sɔ.ly.sjɔ̃ ɛ/",
          "id": "Saya percaya solusi ini sungguh efektif (yakin nyata)."
        },
        {
          "jp": "Bien qu’il pleuve aujourd’hui, nous maintenons la sortie prévue.",
          "reading": "/bjɛ̃ kil plœv/",
          "id": "Meskipun hari ini hujan, kami tetap melanjutkan agenda keluar yang direncanakan."
        }
      ]
    }
  },
  "fr-b1-u6-kosakata-dasar": {
    "headline": "Mengenal Cara Membuat Bentuk en -ant",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menjelaskan Cara & Aktivitas Bersamaan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "en marchant",
        "reading": "/ɑ̃ maʁ.ʃɑ̃/",
        "meaning": "sambil berjalan kaki",
        "mnemonic": "Menggabungkan aktivitas olahraga fisik dengan kegiatan berpikir atau mendengar audio.",
        "speakText": "en marchant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en faisant",
        "reading": "/ɑ̃ fə.zɑ̃/",
        "meaning": "sambil / dengan melakukan",
        "mnemonic": "Awas pelafalan! Berasal dari 'nous faisons', bukan bunyi /ɛ/, melainkan /ɑ̃ fə.zɑ̃/.",
        "speakText": "en faisant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en ayant",
        "reading": "/ɑ̃.nɛ.jɑ̃/",
        "meaning": "dengan memiliki (pengecualian avoir)",
        "mnemonic": "Salah satu dari 3 bentuk tak teratur mutlak wajib hafal: avoir -> en ayant (bukan *en avant*!).",
        "speakText": "en ayant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "En préparant tes repas à la maison, tu économiseras près de cent euros.",
        "reading": "/ɑ̃ pʁe.pa.ʁɑ̃ te ʁə.pa/",
        "meaning": "Dengan menyiapkan makananmu sendiri di rumah, kamu akan berhemat hampir seratus Euro.",
        "mnemonic": "Kata depan yang dipakai selalu 'en' (tidak pernah 'dans' atau 'sur').",
        "speakText": "En préparant tes repas à la maison, tu économiseras près de cent euros.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en étant",
        "reading": "/ɑ̃.ne.tɑ̃/",
        "meaning": "dengan bersikap / selagi menjadi (pengecualian être)",
        "mnemonic": "Dari kata kerja 'être' -> en étant! Sangat berguna menjelaskan sifat sikap ('dengan bersikap sabar').",
        "speakText": "en étant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-006",
      "title": "Menyatakan Dua Aksi Bersamaan & Cara Melakukan (Gérondif)",
      "formula": "en + [Akar 'nous' -ons → -ant]  •  en faisant / en parlant / en lisant",
      "formulaReading": "/ɑ̃ maʁ.ʃɑ̃/ • /ɑ̃ fə.zɑ̃ du spɔʁ/",
      "explanation": "Gabungkan dua kegiatan yang dilakukan orang yang sama secara bersamaan ('sambil...') atau jelaskan cara meraih sesuatu ('dengan cara...') menggunakan bentukan ringkas en + -ant.",
      "examples": [
        {
          "jp": "J’aime écouter des podcasts français en faisant la cuisine.",
          "reading": "/ɑ̃ fə.zɑ̃ la kɥi.zin/",
          "id": "Saya suka mendengarkan siniar Prancis sambil memasak."
        },
        {
          "jp": "On progresse vite en pratiquant quinze minutes chaque jour.",
          "reading": "/ɑ̃ pʁa.ti.kɑ̃/",
          "id": "Kita maju dengan cepat dengan cara berlatih lima belas menit tiap hari."
        }
      ]
    }
  },
  "fr-b1-u6-kosakata-konteks": {
    "headline": "Menceritakan Kebiasaan Sambil Bekerja",
    "subtitle": "Perluas kosakata 'Menjelaskan Cara & Aktivitas Bersamaan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "en sachant",
        "reading": "/ɑ̃ sa.ʃɑ̃/",
        "meaning": "meskipun tahu / dengan mengetahui (pengecualian savoir)",
        "mnemonic": "Ditambah 'tout' di depan -> 'tout en sachant que...' = walaupun tahu bahwa...!",
        "speakText": "en sachant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en lisant",
        "reading": "/ɑ̃ li.zɑ̃/",
        "meaning": "sambil / dengan membaca",
        "mnemonic": "Akar dari 'nous lisons' memunculkan konsonan 'z' sebelum -ant: en lisant (/ɑ̃ li.zɑ̃/).",
        "speakText": "en lisant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en prenant",
        "reading": "/ɑ̃ pʁə.nɑ̃/",
        "meaning": "dengan mengambil / menaiki",
        "mnemonic": "Berasal dari 'nous prenons', tidak mendapat dua n: cukup satu 'n' (en prenant).",
        "speakText": "en prenant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "J’ai appris les expressions du quotidien en discutant avec mes colocataires.",
        "reading": "/ɑ̃ dis.ky.tɑ̃/",
        "meaning": "Saya mempelajari ungkapan harian sambil mengobrol dengan teman serumah.",
        "mnemonic": "Perhatikan bentuk 'en discutant' tidak pernah berubah meski waktunya lampau.",
        "speakText": "J’ai appris les expressions du quotidien en discutant avec mes colocataires.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "tout en gardant",
        "reading": "/tu.tɑ̃ ɡaʁ.dɑ̃/",
        "meaning": "sambil tetap menjaga",
        "mnemonic": "Menambahkan kata 'tout' di depan 'en ...-ant' menonjolkan kontras halus atau dua aksi beriringan sekaligus!",
        "speakText": "tout en gardant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-006",
      "title": "Menyatakan Dua Aksi Bersamaan & Cara Melakukan (Gérondif)",
      "formula": "en + [Akar 'nous' -ons → -ant]  •  en faisant / en parlant / en lisant",
      "formulaReading": "/ɑ̃ maʁ.ʃɑ̃/ • /ɑ̃ fə.zɑ̃ du spɔʁ/",
      "explanation": "Gabungkan dua kegiatan yang dilakukan orang yang sama secara bersamaan ('sambil...') atau jelaskan cara meraih sesuatu ('dengan cara...') menggunakan bentukan ringkas en + -ant.",
      "examples": [
        {
          "jp": "J’aime écouter des podcasts français en faisant la cuisine.",
          "reading": "/ɑ̃ fə.zɑ̃ la kɥi.zin/",
          "id": "Saya suka mendengarkan siniar Prancis sambil memasak."
        },
        {
          "jp": "On progresse vite en pratiquant quinze minutes chaque jour.",
          "reading": "/ɑ̃ pʁa.ti.kɑ̃/",
          "id": "Kita maju dengan cepat dengan cara berlatih lima belas menit tiap hari."
        }
      ]
    }
  },
  "fr-b1-u6-pola-utama": {
    "headline": "Menjelaskan Strategi Sukses Secara Ringkas",
    "subtitle": "Pahami rumus GP-FR-B1-006 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Elle est tombée malheureusement en courant vite vers la bouche de métro.",
        "reading": "/ɑ̃ ku.ʁɑ̃ vit/",
        "meaning": "Dia terjatuh malang ketika berlari cepat menuju pintu masuk stasiun metro.",
        "mnemonic": "'courir' -> nous courons -> en courant.",
        "speakText": "Elle est tombée malheureusement en courant vite vers la bouche de métro.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous avons réussi à convaincre le jury en présentant des chiffres concrets.",
        "reading": "/ɑ̃ pʁe.zɑ̃.tɑ̃/",
        "meaning": "Kami berhasil meyakinkan dewan juri dengan memaparkan angka-angka nyata.",
        "mnemonic": "Selalu cek akar bentuk 'nous présentons' -> en présentant.",
        "speakText": "Nous avons réussi à convaincre le jury en présentant des chiffres concrets.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en marchant",
        "reading": "/ɑ̃ maʁ.ʃɑ̃/",
        "meaning": "sambil berjalan kaki",
        "mnemonic": "Menggabungkan aktivitas olahraga fisik dengan kegiatan berpikir atau mendengar audio.",
        "speakText": "en marchant",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "en ayant",
        "reading": "/ɑ̃.nɛ.jɑ̃/",
        "meaning": "dengan memiliki (pengecualian avoir)",
        "mnemonic": "Salah satu dari 3 bentuk tak teratur mutlak wajib hafal: avoir -> en ayant (bukan *en avant*!).",
        "speakText": "en ayant",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-006",
      "title": "Menyatakan Dua Aksi Bersamaan & Cara Melakukan (Gérondif)",
      "formula": "en + [Akar 'nous' -ons → -ant]  •  en faisant / en parlant / en lisant",
      "formulaReading": "/ɑ̃ maʁ.ʃɑ̃/ • /ɑ̃ fə.zɑ̃ du spɔʁ/",
      "explanation": "Gabungkan dua kegiatan yang dilakukan orang yang sama secara bersamaan ('sambil...') atau jelaskan cara meraih sesuatu ('dengan cara...') menggunakan bentukan ringkas en + -ant.",
      "examples": [
        {
          "jp": "J’aime écouter des podcasts français en faisant la cuisine.",
          "reading": "/ɑ̃ fə.zɑ̃ la kɥi.zin/",
          "id": "Saya suka mendengarkan siniar Prancis sambil memasak."
        },
        {
          "jp": "On progresse vite en pratiquant quinze minutes chaque jour.",
          "reading": "/ɑ̃ pʁa.ti.kɑ̃/",
          "id": "Kita maju dengan cepat dengan cara berlatih lima belas menit tiap hari."
        }
      ]
    }
  },
  "fr-b1-u6-pola-terapan": {
    "headline": "Menghindari Jebakan Subjek yang Berbeda",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-006 dalam konteks nyata.",
    "items": [
      {
        "symbol": "En arrivant ce matin au bureau, j’ai remarqué un nouveau vélo devant la porte.",
        "reading": "/ɑ̃.na.ʁi.vɑ̃ sə ma.tɛ̃/",
        "meaning": "Saat tiba pagi ini di kantor, saya melihat sebuah sepeda baru di depan pintu.",
        "mnemonic": "Kedua verba ('arriver' dan 'remarquer') dilakukan oleh saya ('j’').",
        "speakText": "En arrivant ce matin au bureau, j’ai remarqué un nouveau vélo devant la porte.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il a terminé toute sa présentation tout en répondant poliment aux interruptions.",
        "reading": "/tu.tɑ̃ ʁe.pɔ̃.dɑ̃/",
        "meaning": "Dia menuntaskan seluruh presentasinya sambil menjawab selaan audiens dengan sopan.",
        "mnemonic": "'tout en' menegaskan dua aksi beriringan berlangsung mulus.",
        "speakText": "Il a terminé toute sa présentation tout en répondant poliment aux interruptions.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en faisant",
        "reading": "/ɑ̃ fə.zɑ̃/",
        "meaning": "sambil / dengan melakukan",
        "mnemonic": "Awas pelafalan! Berasal dari 'nous faisons', bukan bunyi /ɛ/, melainkan /ɑ̃ fə.zɑ̃/.",
        "speakText": "en faisant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en lisant",
        "reading": "/ɑ̃ li.zɑ̃/",
        "meaning": "sambil / dengan membaca",
        "mnemonic": "Akar dari 'nous lisons' memunculkan konsonan 'z' sebelum -ant: en lisant (/ɑ̃ li.zɑ̃/).",
        "speakText": "en lisant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-006",
      "title": "Menyatakan Dua Aksi Bersamaan & Cara Melakukan (Gérondif)",
      "formula": "en + [Akar 'nous' -ons → -ant]  •  en faisant / en parlant / en lisant",
      "formulaReading": "/ɑ̃ maʁ.ʃɑ̃/ • /ɑ̃ fə.zɑ̃ du spɔʁ/",
      "explanation": "Gabungkan dua kegiatan yang dilakukan orang yang sama secara bersamaan ('sambil...') atau jelaskan cara meraih sesuatu ('dengan cara...') menggunakan bentukan ringkas en + -ant.",
      "examples": [
        {
          "jp": "J’aime écouter des podcasts français en faisant la cuisine.",
          "reading": "/ɑ̃ fə.zɑ̃ la kɥi.zin/",
          "id": "Saya suka mendengarkan siniar Prancis sambil memasak."
        },
        {
          "jp": "On progresse vite en pratiquant quinze minutes chaque jour.",
          "reading": "/ɑ̃ pʁa.ti.kɑ̃/",
          "id": "Kita maju dengan cepat dengan cara berlatih lima belas menit tiap hari."
        }
      ]
    }
  },
  "fr-b1-u6-dengar-baca": {
    "headline": "Memahami Tips Belajar Bahasa Lokal",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "En préparant tes repas à la maison, tu économiseras près de cent euros.",
        "reading": "/ɑ̃ pʁe.pa.ʁɑ̃ te ʁə.pa/",
        "meaning": "Dengan menyiapkan makananmu sendiri di rumah, kamu akan berhemat hampir seratus Euro.",
        "mnemonic": "Kata depan yang dipakai selalu 'en' (tidak pernah 'dans' atau 'sur').",
        "speakText": "En préparant tes repas à la maison, tu économiseras près de cent euros.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en ayant",
        "reading": "/ɑ̃.nɛ.jɑ̃/",
        "meaning": "dengan memiliki (pengecualian avoir)",
        "mnemonic": "Salah satu dari 3 bentuk tak teratur mutlak wajib hafal: avoir -> en ayant (bukan *en avant*!).",
        "speakText": "en ayant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en sachant",
        "reading": "/ɑ̃ sa.ʃɑ̃/",
        "meaning": "meskipun tahu / dengan mengetahui (pengecualian savoir)",
        "mnemonic": "Ditambah 'tout' di depan -> 'tout en sachant que...' = walaupun tahu bahwa...!",
        "speakText": "en sachant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "en faisant",
        "reading": "/ɑ̃ fə.zɑ̃/",
        "meaning": "sambil / dengan melakukan",
        "mnemonic": "Awas pelafalan! Berasal dari 'nous faisons', bukan bunyi /ɛ/, melainkan /ɑ̃ fə.zɑ̃/.",
        "speakText": "en faisant",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "tout en gardant",
        "reading": "/tu.tɑ̃ ɡaʁ.dɑ̃/",
        "meaning": "sambil tetap menjaga",
        "mnemonic": "Menambahkan kata 'tout' di depan 'en ...-ant' menonjolkan kontras halus atau dua aksi beriringan sekaligus!",
        "speakText": "tout en gardant",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-006",
      "title": "Menyatakan Dua Aksi Bersamaan & Cara Melakukan (Gérondif)",
      "formula": "en + [Akar 'nous' -ons → -ant]  •  en faisant / en parlant / en lisant",
      "formulaReading": "/ɑ̃ maʁ.ʃɑ̃/ • /ɑ̃ fə.zɑ̃ du spɔʁ/",
      "explanation": "Gabungkan dua kegiatan yang dilakukan orang yang sama secara bersamaan ('sambil...') atau jelaskan cara meraih sesuatu ('dengan cara...') menggunakan bentukan ringkas en + -ant.",
      "examples": [
        {
          "jp": "J’aime écouter des podcasts français en faisant la cuisine.",
          "reading": "/ɑ̃ fə.zɑ̃ la kɥi.zin/",
          "id": "Saya suka mendengarkan siniar Prancis sambil memasak."
        },
        {
          "jp": "On progresse vite en pratiquant quinze minutes chaque jour.",
          "reading": "/ɑ̃ pʁa.ti.kɑ̃/",
          "id": "Kita maju dengan cepat dengan cara berlatih lima belas menit tiap hari."
        }
      ]
    }
  },
  "fr-b1-u6-bicara-rakit": {
    "headline": "Memberi Saran Efektif di Kehidupan Nyata",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menjelaskan Cara & Aktivitas Bersamaan'.",
    "items": [
      {
        "symbol": "En préparant tes repas à la maison, tu économiseras près de cent euros.",
        "reading": "/ɑ̃ pʁe.pa.ʁɑ̃ te ʁə.pa/",
        "meaning": "Dengan menyiapkan makananmu sendiri di rumah, kamu akan berhemat hampir seratus Euro.",
        "mnemonic": "Kata depan yang dipakai selalu 'en' (tidak pernah 'dans' atau 'sur').",
        "speakText": "En préparant tes repas à la maison, tu économiseras près de cent euros.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en étant",
        "reading": "/ɑ̃.ne.tɑ̃/",
        "meaning": "dengan bersikap / selagi menjadi (pengecualian être)",
        "mnemonic": "Dari kata kerja 'être' -> en étant! Sangat berguna menjelaskan sifat sikap ('dengan bersikap sabar').",
        "speakText": "en étant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il a terminé toute sa présentation tout en répondant poliment aux interruptions.",
        "reading": "/tu.tɑ̃ ʁe.pɔ̃.dɑ̃/",
        "meaning": "Dia menuntaskan seluruh presentasinya sambil menjawab selaan audiens dengan sopan.",
        "mnemonic": "'tout en' menegaskan dua aksi beriringan berlangsung mulus.",
        "speakText": "Il a terminé toute sa présentation tout en répondant poliment aux interruptions.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "en marchant",
        "reading": "/ɑ̃ maʁ.ʃɑ̃/",
        "meaning": "sambil berjalan kaki",
        "mnemonic": "Menggabungkan aktivitas olahraga fisik dengan kegiatan berpikir atau mendengar audio.",
        "speakText": "en marchant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "en prenant",
        "reading": "/ɑ̃ pʁə.nɑ̃/",
        "meaning": "dengan mengambil / menaiki",
        "mnemonic": "Berasal dari 'nous prenons', tidak mendapat dua n: cukup satu 'n' (en prenant).",
        "speakText": "en prenant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-006",
      "title": "Menyatakan Dua Aksi Bersamaan & Cara Melakukan (Gérondif)",
      "formula": "en + [Akar 'nous' -ons → -ant]  •  en faisant / en parlant / en lisant",
      "formulaReading": "/ɑ̃ maʁ.ʃɑ̃/ • /ɑ̃ fə.zɑ̃ du spɔʁ/",
      "explanation": "Gabungkan dua kegiatan yang dilakukan orang yang sama secara bersamaan ('sambil...') atau jelaskan cara meraih sesuatu ('dengan cara...') menggunakan bentukan ringkas en + -ant.",
      "examples": [
        {
          "jp": "J’aime écouter des podcasts français en faisant la cuisine.",
          "reading": "/ɑ̃ fə.zɑ̃ la kɥi.zin/",
          "id": "Saya suka mendengarkan siniar Prancis sambil memasak."
        },
        {
          "jp": "On progresse vite en pratiquant quinze minutes chaque jour.",
          "reading": "/ɑ̃ pʁa.ti.kɑ̃/",
          "id": "Kita maju dengan cepat dengan cara berlatih lima belas menit tiap hari."
        }
      ]
    }
  },
  "fr-b1-u7-kosakata-dasar": {
    "headline": "Mengenal Kalimat Berita Resmi Kota",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Memahami Berita & Pengumuman Kalimat Pasif' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "a été inauguré",
        "reading": "/a e.te i.no.ɡy.ʁe/",
        "meaning": "telah resmi dibuka / diresmikan",
        "mnemonic": "Bentuk berita sejarah atau peresmian paling sering muncul di radio dan koran Prancis.",
        "speakText": "a été inauguré",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "seront publiés",
        "reading": "/sə.ʁɔ̃ py.bli.je/",
        "meaning": "akan diterbitkan / diumumkan",
        "mnemonic": "Jika subjek jamak ('les résultats'), wajib gunakan 'seront' dan tambah '-s' di akhir 'publiés'.",
        "speakText": "seront publiés",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "est organisée",
        "reading": "/ɛ.tɔʁ.ɡa.ni.ze/",
        "meaning": "diselenggarakan / diatur (feminin)",
        "mnemonic": "Kalimat pasif keadaan sekarang memakai 'est/sont' + akhiran '-e' menyesuaikan subjek feminin ('la fête').",
        "speakText": "est organisée",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cette loi importante a été votée par une large majorité hier soir.",
        "reading": "/a e.te vɔ.te paʁ/",
        "meaning": "Undang-undang penting ini disahkan lewat pemungutan suara mayoritas kemarin malam.",
        "mnemonic": "Setiap verba setelah 'être' menyelaraskan gender & jamaknya ke subjek!",
        "speakText": "Cette loi importante a été votée par une large majorité hier soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par",
        "reading": "/paʁ/",
        "meaning": "oleh (penanda pelaku kalimat pasif)",
        "mnemonic": "Hampir semua pelaku dalam kalimat pasif diperkenalkan memakai preposisi 'par' (kecuali rasa memakai 'de').",
        "speakText": "par",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-007",
      "title": "Menyusun Kalimat Pasif Formal & Pengumuman Berita",
      "formula": "Subjek Objek + être (sesuai kala waktu) + Participe Passé (+ e/s) + par + Pelaku",
      "formulaReading": "/lə kɔ̃.tʁa a e.te si.ɲe paʁ/",
      "explanation": "Pahami cara berita surat kabar, pengumuman resmi, dan dokumen profesional berfokus pada tindakan atau objek yang dikenai aksi melalui struktur pasif.",
      "examples": [
        {
          "jp": "Ce célèbre musée a été construit au début du vingtième siècle.",
          "reading": "/a e.te kɔ̃s.tʁɥi/",
          "id": "Museum terkenal ini dibangun pada awal abad kedua puluh."
        },
        {
          "jp": "Toutes les candidatures seront étudiées par le jury la semaine prochaine.",
          "reading": "/sə.ʁɔ̃.te.ty.dje paʁ/",
          "id": "Semua berkas lamaran akan ditinjau oleh dewan juri minggu depan."
        }
      ]
    }
  },
  "fr-b1-u7-kosakata-konteks": {
    "headline": "Memasang Kata Bantu Pasif Semua Waktu",
    "subtitle": "Perluas kosakata 'Memahami Berita & Pengumuman Kalimat Pasif' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "ont été adoptées",
        "reading": "/ɔ̃.te.te a.dɔp.te/",
        "meaning": "telah disahkan (feminin jamak)",
        "mnemonic": "Karena 'les mesures' berjenis feminin jamak, akhiran mendapat dua tambahan sekaligus: '-ées'!",
        "speakText": "ont été adoptées",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "est apprécié de",
        "reading": "/a.pʁe.sje də/",
        "meaning": "disukai / diapresiasi oleh (perasaan)",
        "mnemonic": "Aturan khusus! Dengan verba emosi atau keadaan batin (aimé, apprécié, connu, entouré), gunakan 'de', bukan 'par'.",
        "speakText": "est apprécié de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "s’est fait voler",
        "reading": "/sɛ fɛ vɔ.le/",
        "meaning": "mengalami kecopetan / kecurian",
        "mnemonic": "Cara lisan super alami menggantikan pasif buruk! 'J’ai été volé' -> 'Je me suis fait voler mon sac'.",
        "speakText": "s’est fait voler",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les billets pour le festival sont vendus uniquement sur le site officiel.",
        "reading": "/sɔ̃ vɑ̃.dy/",
        "meaning": "Tiket untuk festival dijual hanya melalui situs resmi.",
        "mnemonic": "Jangan lupa huruf '-s' pada 'vendus' mengikuti 'les billets'.",
        "speakText": "Les billets pour le festival sont vendus uniquement sur le site officiel.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "on nous informe que",
        "reading": "/ɔ̃ nu.zɛ̃.fɔʁm kə/",
        "meaning": "kami diberi tahu bahwa (alternatif aktif 'on')",
        "mnemonic": "Bila tidak ingin kaku di percakapan, ubahlah kalimat pasif berita menjadi bentuk aktif dengan 'on'!",
        "speakText": "on nous informe que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-007",
      "title": "Menyusun Kalimat Pasif Formal & Pengumuman Berita",
      "formula": "Subjek Objek + être (sesuai kala waktu) + Participe Passé (+ e/s) + par + Pelaku",
      "formulaReading": "/lə kɔ̃.tʁa a e.te si.ɲe paʁ/",
      "explanation": "Pahami cara berita surat kabar, pengumuman resmi, dan dokumen profesional berfokus pada tindakan atau objek yang dikenai aksi melalui struktur pasif.",
      "examples": [
        {
          "jp": "Ce célèbre musée a été construit au début du vingtième siècle.",
          "reading": "/a e.te kɔ̃s.tʁɥi/",
          "id": "Museum terkenal ini dibangun pada awal abad kedua puluh."
        },
        {
          "jp": "Toutes les candidatures seront étudiées par le jury la semaine prochaine.",
          "reading": "/sə.ʁɔ̃.te.ty.dje paʁ/",
          "id": "Semua berkas lamaran akan ditinjau oleh dewan juri minggu depan."
        }
      ]
    }
  },
  "fr-b1-u7-pola-utama": {
    "headline": "Menyelaraskan Akhiran Subjek Pada Kalimat Pasif",
    "subtitle": "Pahami rumus GP-FR-B1-007 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Une solution durable sera prochainement trouvée par les chercheurs.",
        "reading": "/sə.ʁa pʁɔ.ʃɛn.mɑ̃ tʁu.ve/",
        "meaning": "Sebuah solusi berkelanjutan akan segera ditemukan oleh para peneliti.",
        "mnemonic": "Kata keterangan seperti 'prochainement' boleh diletakkan antara 'sera' dan 'trouvée'.",
        "speakText": "Une solution durable sera prochainement trouvée par les chercheurs.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le parc municipal est entouré de grands arbres centenaires magnifiques.",
        "reading": "/ɛ.tɑ̃.tu.ʁe də/",
        "meaning": "Taman kota dikelilingi oleh pepohonan besar berumur ratusan tahun yang indah.",
        "mnemonic": "Pasangan tetap pasif deskriptif: être entouré DE, être connu DE.",
        "speakText": "Le parc municipal est entouré de grands arbres centenaires magnifiques.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a été inauguré",
        "reading": "/a e.te i.no.ɡy.ʁe/",
        "meaning": "telah resmi dibuka / diresmikan",
        "mnemonic": "Bentuk berita sejarah atau peresmian paling sering muncul di radio dan koran Prancis.",
        "speakText": "a été inauguré",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "est organisée",
        "reading": "/ɛ.tɔʁ.ɡa.ni.ze/",
        "meaning": "diselenggarakan / diatur (feminin)",
        "mnemonic": "Kalimat pasif keadaan sekarang memakai 'est/sont' + akhiran '-e' menyesuaikan subjek feminin ('la fête').",
        "speakText": "est organisée",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-007",
      "title": "Menyusun Kalimat Pasif Formal & Pengumuman Berita",
      "formula": "Subjek Objek + être (sesuai kala waktu) + Participe Passé (+ e/s) + par + Pelaku",
      "formulaReading": "/lə kɔ̃.tʁa a e.te si.ɲe paʁ/",
      "explanation": "Pahami cara berita surat kabar, pengumuman resmi, dan dokumen profesional berfokus pada tindakan atau objek yang dikenai aksi melalui struktur pasif.",
      "examples": [
        {
          "jp": "Ce célèbre musée a été construit au début du vingtième siècle.",
          "reading": "/a e.te kɔ̃s.tʁɥi/",
          "id": "Museum terkenal ini dibangun pada awal abad kedua puluh."
        },
        {
          "jp": "Toutes les candidatures seront étudiées par le jury la semaine prochaine.",
          "reading": "/sə.ʁɔ̃.te.ty.dje paʁ/",
          "id": "Semua berkas lamaran akan ditinjau oleh dewan juri minggu depan."
        }
      ]
    }
  },
  "fr-b1-u7-pola-terapan": {
    "headline": "Memilih Bentuk Alami Tanpa Terdengar Kaku",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-007 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Deux anciennes usines du quartier ont été transformées en logements sociaux.",
        "reading": "/ɔ̃.te.te tʁɑ̃s.fɔʁ.me/",
        "meaning": "Dua bekas pabrik di kawasan ini telah diubah menjadi perumahan rakyat.",
        "mnemonic": "Selalu cek gender kata benda aslinya (une usine -> transformées)!",
        "speakText": "Deux anciennes usines du quartier ont été transformées en logements sociaux.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Comme le système buggait, on a envoyé les billets manuellement par mail.",
        "reading": "/ɔ̃.na ɑ̃.vwa.je/",
        "meaning": "Karena sistem sempat bermasalah, pihak terkait mengirimkan tiket secara manual lewat email.",
        "mnemonic": "Cara lokal menghindari pasif bertele-tele: gunakan subjek umum 'on'.",
        "speakText": "Comme le système buggait, on a envoyé les billets manuellement par mail.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "seront publiés",
        "reading": "/sə.ʁɔ̃ py.bli.je/",
        "meaning": "akan diterbitkan / diumumkan",
        "mnemonic": "Jika subjek jamak ('les résultats'), wajib gunakan 'seront' dan tambah '-s' di akhir 'publiés'.",
        "speakText": "seront publiés",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "est apprécié de",
        "reading": "/a.pʁe.sje də/",
        "meaning": "disukai / diapresiasi oleh (perasaan)",
        "mnemonic": "Aturan khusus! Dengan verba emosi atau keadaan batin (aimé, apprécié, connu, entouré), gunakan 'de', bukan 'par'.",
        "speakText": "est apprécié de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-007",
      "title": "Menyusun Kalimat Pasif Formal & Pengumuman Berita",
      "formula": "Subjek Objek + être (sesuai kala waktu) + Participe Passé (+ e/s) + par + Pelaku",
      "formulaReading": "/lə kɔ̃.tʁa a e.te si.ɲe paʁ/",
      "explanation": "Pahami cara berita surat kabar, pengumuman resmi, dan dokumen profesional berfokus pada tindakan atau objek yang dikenai aksi melalui struktur pasif.",
      "examples": [
        {
          "jp": "Ce célèbre musée a été construit au début du vingtième siècle.",
          "reading": "/a e.te kɔ̃s.tʁɥi/",
          "id": "Museum terkenal ini dibangun pada awal abad kedua puluh."
        },
        {
          "jp": "Toutes les candidatures seront étudiées par le jury la semaine prochaine.",
          "reading": "/sə.ʁɔ̃.te.ty.dje paʁ/",
          "id": "Semua berkas lamaran akan ditinjau oleh dewan juri minggu depan."
        }
      ]
    }
  },
  "fr-b1-u7-dengar-baca": {
    "headline": "Memahami Pengumuman Pemerintah & Media",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Cette loi importante a été votée par une large majorité hier soir.",
        "reading": "/a e.te vɔ.te paʁ/",
        "meaning": "Undang-undang penting ini disahkan lewat pemungutan suara mayoritas kemarin malam.",
        "mnemonic": "Setiap verba setelah 'être' menyelaraskan gender & jamaknya ke subjek!",
        "speakText": "Cette loi importante a été votée par une large majorité hier soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "est organisée",
        "reading": "/ɛ.tɔʁ.ɡa.ni.ze/",
        "meaning": "diselenggarakan / diatur (feminin)",
        "mnemonic": "Kalimat pasif keadaan sekarang memakai 'est/sont' + akhiran '-e' menyesuaikan subjek feminin ('la fête').",
        "speakText": "est organisée",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ont été adoptées",
        "reading": "/ɔ̃.te.te a.dɔp.te/",
        "meaning": "telah disahkan (feminin jamak)",
        "mnemonic": "Karena 'les mesures' berjenis feminin jamak, akhiran mendapat dua tambahan sekaligus: '-ées'!",
        "speakText": "ont été adoptées",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "seront publiés",
        "reading": "/sə.ʁɔ̃ py.bli.je/",
        "meaning": "akan diterbitkan / diumumkan",
        "mnemonic": "Jika subjek jamak ('les résultats'), wajib gunakan 'seront' dan tambah '-s' di akhir 'publiés'.",
        "speakText": "seront publiés",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "on nous informe que",
        "reading": "/ɔ̃ nu.zɛ̃.fɔʁm kə/",
        "meaning": "kami diberi tahu bahwa (alternatif aktif 'on')",
        "mnemonic": "Bila tidak ingin kaku di percakapan, ubahlah kalimat pasif berita menjadi bentuk aktif dengan 'on'!",
        "speakText": "on nous informe que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-007",
      "title": "Menyusun Kalimat Pasif Formal & Pengumuman Berita",
      "formula": "Subjek Objek + être (sesuai kala waktu) + Participe Passé (+ e/s) + par + Pelaku",
      "formulaReading": "/lə kɔ̃.tʁa a e.te si.ɲe paʁ/",
      "explanation": "Pahami cara berita surat kabar, pengumuman resmi, dan dokumen profesional berfokus pada tindakan atau objek yang dikenai aksi melalui struktur pasif.",
      "examples": [
        {
          "jp": "Ce célèbre musée a été construit au début du vingtième siècle.",
          "reading": "/a e.te kɔ̃s.tʁɥi/",
          "id": "Museum terkenal ini dibangun pada awal abad kedua puluh."
        },
        {
          "jp": "Toutes les candidatures seront étudiées par le jury la semaine prochaine.",
          "reading": "/sə.ʁɔ̃.te.ty.dje paʁ/",
          "id": "Semua berkas lamaran akan ditinjau oleh dewan juri minggu depan."
        }
      ]
    }
  },
  "fr-b1-u7-bicara-rakit": {
    "headline": "Menyusun Laporan Fakta Peristiwa",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Memahami Berita & Pengumuman Kalimat Pasif'.",
    "items": [
      {
        "symbol": "Cette loi importante a été votée par une large majorité hier soir.",
        "reading": "/a e.te vɔ.te paʁ/",
        "meaning": "Undang-undang penting ini disahkan lewat pemungutan suara mayoritas kemarin malam.",
        "mnemonic": "Setiap verba setelah 'être' menyelaraskan gender & jamaknya ke subjek!",
        "speakText": "Cette loi importante a été votée par une large majorité hier soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "par",
        "reading": "/paʁ/",
        "meaning": "oleh (penanda pelaku kalimat pasif)",
        "mnemonic": "Hampir semua pelaku dalam kalimat pasif diperkenalkan memakai preposisi 'par' (kecuali rasa memakai 'de').",
        "speakText": "par",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Comme le système buggait, on a envoyé les billets manuellement par mail.",
        "reading": "/ɔ̃.na ɑ̃.vwa.je/",
        "meaning": "Karena sistem sempat bermasalah, pihak terkait mengirimkan tiket secara manual lewat email.",
        "mnemonic": "Cara lokal menghindari pasif bertele-tele: gunakan subjek umum 'on'.",
        "speakText": "Comme le système buggait, on a envoyé les billets manuellement par mail.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "a été inauguré",
        "reading": "/a e.te i.no.ɡy.ʁe/",
        "meaning": "telah resmi dibuka / diresmikan",
        "mnemonic": "Bentuk berita sejarah atau peresmian paling sering muncul di radio dan koran Prancis.",
        "speakText": "a été inauguré",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "s’est fait voler",
        "reading": "/sɛ fɛ vɔ.le/",
        "meaning": "mengalami kecopetan / kecurian",
        "mnemonic": "Cara lisan super alami menggantikan pasif buruk! 'J’ai été volé' -> 'Je me suis fait voler mon sac'.",
        "speakText": "s’est fait voler",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-007",
      "title": "Menyusun Kalimat Pasif Formal & Pengumuman Berita",
      "formula": "Subjek Objek + être (sesuai kala waktu) + Participe Passé (+ e/s) + par + Pelaku",
      "formulaReading": "/lə kɔ̃.tʁa a e.te si.ɲe paʁ/",
      "explanation": "Pahami cara berita surat kabar, pengumuman resmi, dan dokumen profesional berfokus pada tindakan atau objek yang dikenai aksi melalui struktur pasif.",
      "examples": [
        {
          "jp": "Ce célèbre musée a été construit au début du vingtième siècle.",
          "reading": "/a e.te kɔ̃s.tʁɥi/",
          "id": "Museum terkenal ini dibangun pada awal abad kedua puluh."
        },
        {
          "jp": "Toutes les candidatures seront étudiées par le jury la semaine prochaine.",
          "reading": "/sə.ʁɔ̃.te.ty.dje paʁ/",
          "id": "Semua berkas lamaran akan ditinjau oleh dewan juri minggu depan."
        }
      ]
    }
  },
  "fr-b1-u8-kosakata-dasar": {
    "headline": "Mengenal Cara Kerja Kutipan Kemarin",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Mengutip Ucapan Masa Lalu dengan Akurat' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "qu’il était",
        "reading": "/kil e.tɛ/",
        "meaning": "bahwa dia (waktu itu) sedang/adalah",
        "mnemonic": "Ketika ucapan asli 'Je suis libre' dilaporkan dari hari kemarin, 'suis' mundur menjadi 'était'!",
        "speakText": "qu’il était",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’elle viendrait",
        "reading": "/kɛl vjɛ̃.dʁɛ/",
        "meaning": "bahwa dia (pr) akan datang (kutipan lalu)",
        "mnemonic": "Kalimat asli memakai futur 'Je viendrai' saat diucapkan kemarin -> mundur menjadi conditionnel 'viendrait'!",
        "speakText": "qu’elle viendrait",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "le lendemain",
        "reading": "/lə lɑ̃d.mɛ̃/",
        "meaning": "keesokan harinya (padanan 'demain')",
        "mnemonic": "Jangan memakai kata 'demain' jika melaporkan janji dari minggu lalu! Ganti menjadi 'le lendemain'.",
        "speakText": "le lendemain",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Hier, mon collègue m’a expliqué qu’il préférait travailler le matin.",
        "reading": "/kil pʁe.fe.ʁɛ/",
        "meaning": "Kemarin, rekan kerja saya menjelaskan bahwa dia lebih suka bekerja pada pagi hari.",
        "mnemonic": "Pelapor lampau menarik seluruh situasi saat itu mundur satu langkah.",
        "speakText": "Hier, mon collègue m’a expliqué qu’il préférait travailler le matin.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’il avait fini",
        "reading": "/ki.la.vɛ fi.ni/",
        "meaning": "bahwa dia sudah menyelesaikan lebih awal",
        "mnemonic": "Jika ucapan aslinya sudah berupa passé composé ('J’ai fini'), laporan lampau menggesernya ke plus-que-parfait ('avait fini').",
        "speakText": "qu’il avait fini",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-008",
      "title": "Melaporkan Ucapan dari Masa Lalu dengan Penyesuaian Waktu",
      "formula": "Il a dit que / Il m’a expliqué que + [Présent → Imparfait]  |  [Passé Composé → Plus-que-parfait]  |  [Futur → Conditionnel]",
      "formulaReading": "/il ma di kil və.nɛ/ • /il a dɔ.ne/",
      "explanation": "Saat mengutip kembali ucapan seseorang yang diucapkan di masa lalu ('Kemarin Paul berkata bahwa...'), mundurkan waktu verba di dalam laporannya satu langkah ke belakang.",
      "examples": [
        {
          "jp": "Paul m’a dit hier qu’il était très content de son nouveau travail.",
          "reading": "/il ma di kil e.tɛ/",
          "id": "Paul berkata kepadaku kemarin bahwa dia (waktu itu) sangat senang dengan pekerjaan barunya."
        },
        {
          "jp": "La directrice a annoncé que la nouvelle usine ouvrirait l’année suivante.",
          "reading": "/uv.ʁi.ʁɛ la.ne sɥi.vɑ̃t/",
          "id": "Direktris mengumumkan bahwa pabrik baru akan dibuka pada tahun berikutnya."
        }
      ]
    }
  },
  "fr-b1-u8-kosakata-konteks": {
    "headline": "Membedakan Penanda Waktu Besok dan Esoknya",
    "subtitle": "Perluas kosakata 'Mengutip Ucapan Masa Lalu dengan Akurat' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "ce jour-là",
        "reading": "/sə ʒuʁ la/",
        "meaning": "pada hari itu juga (padanan 'aujourd’hui')",
        "mnemonic": "Dalam laporan masa lalu, kata 'aujourd’hui' diucapkan kembali sebagai 'ce jour-là'.",
        "speakText": "ce jour-là",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’elle ne savait pas",
        "reading": "/kɛl nə sa.vɛ pɑ/",
        "meaning": "bahwa dia (waktu itu) tidak tahu",
        "mnemonic": "Ucapan 'Je ne sais pas' diucapkan dalam wawancara kemarin dilaporkan memakai imparfait 'ne savait pas'.",
        "speakText": "qu’elle ne savait pas",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "a promis de",
        "reading": "/a pʁɔ.mi də/",
        "meaning": "telah berjanji untuk (+ kata kerja dasar)",
        "mnemonic": "Jika pelakunya sama antara yang berjanji dan yang mengerjakan, bentuk 'promettre de + infinitif' jauh lebih ringkas!",
        "speakText": "a promis de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "La mairie a confirmé mardi que les travaux commenceraient le mois suivant.",
        "reading": "/kə le tʁa.vo kɔ.mɑ̃.sə.ʁɛ/",
        "meaning": "Balai kota memastikan hari Selasa bahwa pengerjaan proyek akan dimulai bulan berikutnya.",
        "mnemonic": "Sesuaikan selalu 'le mois prochain' menjadi 'le mois suivant' di kutipan resmi!",
        "speakText": "La mairie a confirmé mardi que les travaux commenceraient le mois suivant.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a demandé ce que",
        "reading": "/a də.mɑ̃.de sə kə/",
        "meaning": "telah menanyakan apa yang ...",
        "mnemonic": "Pertanyaan asli 'Qu’est-ce que vous faites ?' ketika dikutip lampau menjadi 'Elle a demandé ce que nous faisions'.",
        "speakText": "a demandé ce que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-008",
      "title": "Melaporkan Ucapan dari Masa Lalu dengan Penyesuaian Waktu",
      "formula": "Il a dit que / Il m’a expliqué que + [Présent → Imparfait]  |  [Passé Composé → Plus-que-parfait]  |  [Futur → Conditionnel]",
      "formulaReading": "/il ma di kil və.nɛ/ • /il a dɔ.ne/",
      "explanation": "Saat mengutip kembali ucapan seseorang yang diucapkan di masa lalu ('Kemarin Paul berkata bahwa...'), mundurkan waktu verba di dalam laporannya satu langkah ke belakang.",
      "examples": [
        {
          "jp": "Paul m’a dit hier qu’il était très content de son nouveau travail.",
          "reading": "/il ma di kil e.tɛ/",
          "id": "Paul berkata kepadaku kemarin bahwa dia (waktu itu) sangat senang dengan pekerjaan barunya."
        },
        {
          "jp": "La directrice a annoncé que la nouvelle usine ouvrirait l’année suivante.",
          "reading": "/uv.ʁi.ʁɛ la.ne sɥi.vɑ̃t/",
          "id": "Direktris mengumumkan bahwa pabrik baru akan dibuka pada tahun berikutnya."
        }
      ]
    }
  },
  "fr-b1-u8-pola-utama": {
    "headline": "Menggeser Kalimat Berita ke Masa Lampau",
    "subtitle": "Pahami rumus GP-FR-B1-008 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Elle nous a demandé s’il était possible de reporter l’entretien à jeudi.",
        "reading": "/sil e.tɛ pɔ.sibl/",
        "meaning": "Dia bertanya kepada kami apakah memungkinkan untuk memundurkan wawancara ke hari Kamis.",
        "mnemonic": "Selalu pakai elision 's’il' sebelum verba lampau 'était'.",
        "speakText": "Elle nous a demandé s’il était possible de reporter l’entretien à jeudi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Paul m’a téléphoné pour dire qu’il avait déjà réservé les billets de train.",
        "reading": "/ki.la.vɛ de.ʒa ʁe.zɛʁ.ve/",
        "meaning": "Paul meneleponku untuk memberitahu bahwa dia sebelumnya sudah memesan tiket kereta.",
        "mnemonic": "Bentuk lampau di dalam kutipan lampau bergeser jadi avais/étais + lampau.",
        "speakText": "Paul m’a téléphoné pour dire qu’il avait déjà réservé les billets de train.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’il était",
        "reading": "/kil e.tɛ/",
        "meaning": "bahwa dia (waktu itu) sedang/adalah",
        "mnemonic": "Ketika ucapan asli 'Je suis libre' dilaporkan dari hari kemarin, 'suis' mundur menjadi 'était'!",
        "speakText": "qu’il était",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "le lendemain",
        "reading": "/lə lɑ̃d.mɛ̃/",
        "meaning": "keesokan harinya (padanan 'demain')",
        "mnemonic": "Jangan memakai kata 'demain' jika melaporkan janji dari minggu lalu! Ganti menjadi 'le lendemain'.",
        "speakText": "le lendemain",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-008",
      "title": "Melaporkan Ucapan dari Masa Lalu dengan Penyesuaian Waktu",
      "formula": "Il a dit que / Il m’a expliqué que + [Présent → Imparfait]  |  [Passé Composé → Plus-que-parfait]  |  [Futur → Conditionnel]",
      "formulaReading": "/il ma di kil və.nɛ/ • /il a dɔ.ne/",
      "explanation": "Saat mengutip kembali ucapan seseorang yang diucapkan di masa lalu ('Kemarin Paul berkata bahwa...'), mundurkan waktu verba di dalam laporannya satu langkah ke belakang.",
      "examples": [
        {
          "jp": "Paul m’a dit hier qu’il était très content de son nouveau travail.",
          "reading": "/il ma di kil e.tɛ/",
          "id": "Paul berkata kepadaku kemarin bahwa dia (waktu itu) sangat senang dengan pekerjaan barunya."
        },
        {
          "jp": "La directrice a annoncé que la nouvelle usine ouvrirait l’année suivante.",
          "reading": "/uv.ʁi.ʁɛ la.ne sɥi.vɑ̃t/",
          "id": "Direktris mengumumkan bahwa pabrik baru akan dibuka pada tahun berikutnya."
        }
      ]
    }
  },
  "fr-b1-u8-pola-terapan": {
    "headline": "Melaporkan Janji & Kejadian Lebih Awal",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-008 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Le professeur a répété aux élèves de bien relire les consignes avant d’écrire.",
        "reading": "/də bjɛ̃ ʁə.liʁ/",
        "meaning": "Guru mengulangi pesan kepada murid-murid agar membaca saksama petunjuk sebelum menulis.",
        "mnemonic": "Sederhana dan baku: semua kalimat perintah berubah menjadi 'de + infinitif'.",
        "speakText": "Le professeur a répété aux élèves de bien relire les consignes avant d’écrire.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le témoin a précisé qu’il avait vu une voiture bleue passer la veille au soir.",
        "reading": "/la vɛj o swaʁ/",
        "meaning": "Saksi menegaskan bahwa dia melihat sebuah mobil biru melintas malam sebelumnya.",
        "mnemonic": "Pasangan tetap berita B1: hier -> la veille; demain -> le lendemain.",
        "speakText": "Le témoin a précisé qu’il avait vu une voiture bleue passer la veille au soir.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’elle viendrait",
        "reading": "/kɛl vjɛ̃.dʁɛ/",
        "meaning": "bahwa dia (pr) akan datang (kutipan lalu)",
        "mnemonic": "Kalimat asli memakai futur 'Je viendrai' saat diucapkan kemarin -> mundur menjadi conditionnel 'viendrait'!",
        "speakText": "qu’elle viendrait",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qu’elle ne savait pas",
        "reading": "/kɛl nə sa.vɛ pɑ/",
        "meaning": "bahwa dia (waktu itu) tidak tahu",
        "mnemonic": "Ucapan 'Je ne sais pas' diucapkan dalam wawancara kemarin dilaporkan memakai imparfait 'ne savait pas'.",
        "speakText": "qu’elle ne savait pas",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-008",
      "title": "Melaporkan Ucapan dari Masa Lalu dengan Penyesuaian Waktu",
      "formula": "Il a dit que / Il m’a expliqué que + [Présent → Imparfait]  |  [Passé Composé → Plus-que-parfait]  |  [Futur → Conditionnel]",
      "formulaReading": "/il ma di kil və.nɛ/ • /il a dɔ.ne/",
      "explanation": "Saat mengutip kembali ucapan seseorang yang diucapkan di masa lalu ('Kemarin Paul berkata bahwa...'), mundurkan waktu verba di dalam laporannya satu langkah ke belakang.",
      "examples": [
        {
          "jp": "Paul m’a dit hier qu’il était très content de son nouveau travail.",
          "reading": "/il ma di kil e.tɛ/",
          "id": "Paul berkata kepadaku kemarin bahwa dia (waktu itu) sangat senang dengan pekerjaan barunya."
        },
        {
          "jp": "La directrice a annoncé que la nouvelle usine ouvrirait l’année suivante.",
          "reading": "/uv.ʁi.ʁɛ la.ne sɥi.vɑ̃t/",
          "id": "Direktris mengumumkan bahwa pabrik baru akan dibuka pada tahun berikutnya."
        }
      ]
    }
  },
  "fr-b1-u8-dengar-baca": {
    "headline": "Memahami Laporan Hasil Rapat & Berita",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Hier, mon collègue m’a expliqué qu’il préférait travailler le matin.",
        "reading": "/kil pʁe.fe.ʁɛ/",
        "meaning": "Kemarin, rekan kerja saya menjelaskan bahwa dia lebih suka bekerja pada pagi hari.",
        "mnemonic": "Pelapor lampau menarik seluruh situasi saat itu mundur satu langkah.",
        "speakText": "Hier, mon collègue m’a expliqué qu’il préférait travailler le matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "le lendemain",
        "reading": "/lə lɑ̃d.mɛ̃/",
        "meaning": "keesokan harinya (padanan 'demain')",
        "mnemonic": "Jangan memakai kata 'demain' jika melaporkan janji dari minggu lalu! Ganti menjadi 'le lendemain'.",
        "speakText": "le lendemain",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ce jour-là",
        "reading": "/sə ʒuʁ la/",
        "meaning": "pada hari itu juga (padanan 'aujourd’hui')",
        "mnemonic": "Dalam laporan masa lalu, kata 'aujourd’hui' diucapkan kembali sebagai 'ce jour-là'.",
        "speakText": "ce jour-là",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "qu’elle viendrait",
        "reading": "/kɛl vjɛ̃.dʁɛ/",
        "meaning": "bahwa dia (pr) akan datang (kutipan lalu)",
        "mnemonic": "Kalimat asli memakai futur 'Je viendrai' saat diucapkan kemarin -> mundur menjadi conditionnel 'viendrait'!",
        "speakText": "qu’elle viendrait",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a demandé ce que",
        "reading": "/a də.mɑ̃.de sə kə/",
        "meaning": "telah menanyakan apa yang ...",
        "mnemonic": "Pertanyaan asli 'Qu’est-ce que vous faites ?' ketika dikutip lampau menjadi 'Elle a demandé ce que nous faisions'.",
        "speakText": "a demandé ce que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-008",
      "title": "Melaporkan Ucapan dari Masa Lalu dengan Penyesuaian Waktu",
      "formula": "Il a dit que / Il m’a expliqué que + [Présent → Imparfait]  |  [Passé Composé → Plus-que-parfait]  |  [Futur → Conditionnel]",
      "formulaReading": "/il ma di kil və.nɛ/ • /il a dɔ.ne/",
      "explanation": "Saat mengutip kembali ucapan seseorang yang diucapkan di masa lalu ('Kemarin Paul berkata bahwa...'), mundurkan waktu verba di dalam laporannya satu langkah ke belakang.",
      "examples": [
        {
          "jp": "Paul m’a dit hier qu’il était très content de son nouveau travail.",
          "reading": "/il ma di kil e.tɛ/",
          "id": "Paul berkata kepadaku kemarin bahwa dia (waktu itu) sangat senang dengan pekerjaan barunya."
        },
        {
          "jp": "La directrice a annoncé que la nouvelle usine ouvrirait l’année suivante.",
          "reading": "/uv.ʁi.ʁɛ la.ne sɥi.vɑ̃t/",
          "id": "Direktris mengumumkan bahwa pabrik baru akan dibuka pada tahun berikutnya."
        }
      ]
    }
  },
  "fr-b1-u8-bicara-rakit": {
    "headline": "Menceritakan Ulang Pesan Klien ke Tim",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Mengutip Ucapan Masa Lalu dengan Akurat'.",
    "items": [
      {
        "symbol": "Hier, mon collègue m’a expliqué qu’il préférait travailler le matin.",
        "reading": "/kil pʁe.fe.ʁɛ/",
        "meaning": "Kemarin, rekan kerja saya menjelaskan bahwa dia lebih suka bekerja pada pagi hari.",
        "mnemonic": "Pelapor lampau menarik seluruh situasi saat itu mundur satu langkah.",
        "speakText": "Hier, mon collègue m’a expliqué qu’il préférait travailler le matin.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’il avait fini",
        "reading": "/ki.la.vɛ fi.ni/",
        "meaning": "bahwa dia sudah menyelesaikan lebih awal",
        "mnemonic": "Jika ucapan aslinya sudah berupa passé composé ('J’ai fini'), laporan lampau menggesernya ke plus-que-parfait ('avait fini').",
        "speakText": "qu’il avait fini",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Le témoin a précisé qu’il avait vu une voiture bleue passer la veille au soir.",
        "reading": "/la vɛj o swaʁ/",
        "meaning": "Saksi menegaskan bahwa dia melihat sebuah mobil biru melintas malam sebelumnya.",
        "mnemonic": "Pasangan tetap berita B1: hier -> la veille; demain -> le lendemain.",
        "speakText": "Le témoin a précisé qu’il avait vu une voiture bleue passer la veille au soir.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "qu’il était",
        "reading": "/kil e.tɛ/",
        "meaning": "bahwa dia (waktu itu) sedang/adalah",
        "mnemonic": "Ketika ucapan asli 'Je suis libre' dilaporkan dari hari kemarin, 'suis' mundur menjadi 'était'!",
        "speakText": "qu’il était",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "a promis de",
        "reading": "/a pʁɔ.mi də/",
        "meaning": "telah berjanji untuk (+ kata kerja dasar)",
        "mnemonic": "Jika pelakunya sama antara yang berjanji dan yang mengerjakan, bentuk 'promettre de + infinitif' jauh lebih ringkas!",
        "speakText": "a promis de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-008",
      "title": "Melaporkan Ucapan dari Masa Lalu dengan Penyesuaian Waktu",
      "formula": "Il a dit que / Il m’a expliqué que + [Présent → Imparfait]  |  [Passé Composé → Plus-que-parfait]  |  [Futur → Conditionnel]",
      "formulaReading": "/il ma di kil və.nɛ/ • /il a dɔ.ne/",
      "explanation": "Saat mengutip kembali ucapan seseorang yang diucapkan di masa lalu ('Kemarin Paul berkata bahwa...'), mundurkan waktu verba di dalam laporannya satu langkah ke belakang.",
      "examples": [
        {
          "jp": "Paul m’a dit hier qu’il était très content de son nouveau travail.",
          "reading": "/il ma di kil e.tɛ/",
          "id": "Paul berkata kepadaku kemarin bahwa dia (waktu itu) sangat senang dengan pekerjaan barunya."
        },
        {
          "jp": "La directrice a annoncé que la nouvelle usine ouvrirait l’année suivante.",
          "reading": "/uv.ʁi.ʁɛ la.ne sɥi.vɑ̃t/",
          "id": "Direktris mengumumkan bahwa pabrik baru akan dibuka pada tahun berikutnya."
        }
      ]
    }
  },
  "fr-b1-u9-kosakata-dasar": {
    "headline": "Membedakan Alasan Baik dan Hambatan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menyusun Sebab Kuat & Argumen Kontras' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "grâce à",
        "reading": "/ɡʁɑs a/",
        "meaning": "berkat (+ kata benda penyebab positif)",
        "mnemonic": "Hanya dipakai jika hasilnya menguntungkan atau menggembirakan: grâce à votre aide, grâce au soleil.",
        "speakText": "grâce à",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à cause de",
        "reading": "/a koz də/",
        "meaning": "gara-gara / karena (+ penyebab negatif)",
        "mnemonic": "Dipakai ketika akibatnya merugikan, terhambat, atau bermasalah; selalu diikuti nomina.",
        "speakText": "à cause de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "faute de",
        "reading": "/fot də/",
        "meaning": "karena kekurangan / tidak adanya (+ kata benda polos)",
        "mnemonic": "Perhatikan! Sesudah 'faute de' tidak memakai artikel un/une/du: cukup 'faute de temps / faute d’argent'.",
        "speakText": "faute de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Comme tous les hôtels du centre affichaient complet, nous avons dormi chez des amis.",
        "reading": "/kɔm tu le.zɔ.tɛl/",
        "meaning": "Karena seluruh hotel di pusat kota penuh semua, kami menginap di rumah teman.",
        "mnemonic": "'Car' tidak pernah berada di awal kalimat; gunakan 'Comme' atau 'Étant donné que'.",
        "speakText": "Comme tous les hôtels du centre affichaient complet, nous avons dormi chez des amis.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "puisque",
        "reading": "/pɥis.kə/",
        "meaning": "karena toh (alasan sudah diketahui bersama)",
        "mnemonic": "Berbeda dari 'parce que' yang memberi info baru: 'puisque' menarik kesimpulan logis dari fakta di depan mata.",
        "speakText": "puisque",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-009",
      "title": "Menyusun Alasan Kuat & Pertentangan Gagasan secara Logis",
      "formula": "grâce à / à cause de / malgré + Kata Benda  •  puisque / comme + Kalimat Alasan  •  pourtant / cependant",
      "formulaReading": "/ɡʁɑs a/ • /mal.ɡʁe sə pʁɔ.blɛm/ • /pɥis.kə/",
      "explanation": "Perkaya argumen esai maupun diskusi lisan B1 dengan membedakan penghubung yang diikuti kata benda (malgré, grâce à) dari penghubung yang diikuti kalimat lengkap (puisque, bien que, pourtant).",
      "examples": [
        {
          "jp": "Malgré la pluie battante, le festival en plein air a attiré un large public.",
          "reading": "/mal.ɡʁe la plɥi/",
          "id": "Meskipun hujan turun deras, festival ruang terbuka berhasil menarik banyak penonton."
        },
        {
          "jp": "Puisque tu as déjà fini ton rapport, nous pouvons relire le mien ensemble.",
          "reading": "/pɥis.kə ty a fɛ/",
          "id": "Karena kamu toh sudah menyelesaikan laporanmu, mari kita cek ulang milikku bersama."
        }
      ]
    }
  },
  "fr-b1-u9-kosakata-konteks": {
    "headline": "Mengenal Kontras Benda vs Klausa Lengkap",
    "subtitle": "Perluas kosakata 'Menyusun Sebab Kuat & Argumen Kontras' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "malgré",
        "reading": "/mal.ɡʁe/",
        "meaning": "meskipun (+ kata benda, dilarang que/de!)",
        "mnemonic": "Salah satu kesalahan terbanyak tes B1 adalah menambahkan 'de' atau 'que'. Langsung bertemu nomina!",
        "speakText": "malgré",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en revanche",
        "reading": "/ɑ̃ ʁə.vɑ̃ʃ/",
        "meaning": "sebaliknya / di sisi positif lain",
        "mnemonic": "Menyeimbangkan kelemahan yang baru disebut dengan kelebihan di sisi berbeda (atau sebaliknya).",
        "speakText": "en revanche",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "pourtant",
        "reading": "/puʁ.tɑ̃/",
        "meaning": "padahal / namun demikian (kejutan berlawanan)",
        "mnemonic": "Menegaskan hasil nyata yang bertolak belakang dengan dugaan logis sebelumnya.",
        "speakText": "pourtant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cette jeune candidate a été retenue grâce à son bilinguisme parfait.",
        "reading": "/ɡʁɑs a sɔ̃ bi.lɛ̃.ɡwism/",
        "meaning": "Kandidat muda ini terpilih berkat kemampuan dwibahasanya yang sempurna.",
        "mnemonic": "'grâce à' menyambung penyebab bermakna baik.",
        "speakText": "Cette jeune candidate a été retenue grâce à son bilinguisme parfait.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "c’est pourquoi",
        "reading": "/sɛ puʁ.kwa/",
        "meaning": "oleh karena itu / itulah sebabnya",
        "mnemonic": "Jembatan kesimpulan elegan dalam esai formal maupun jawaban lisan untuk merangkum sebab-akibat.",
        "speakText": "c’est pourquoi",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-009",
      "title": "Menyusun Alasan Kuat & Pertentangan Gagasan secara Logis",
      "formula": "grâce à / à cause de / malgré + Kata Benda  •  puisque / comme + Kalimat Alasan  •  pourtant / cependant",
      "formulaReading": "/ɡʁɑs a/ • /mal.ɡʁe sə pʁɔ.blɛm/ • /pɥis.kə/",
      "explanation": "Perkaya argumen esai maupun diskusi lisan B1 dengan membedakan penghubung yang diikuti kata benda (malgré, grâce à) dari penghubung yang diikuti kalimat lengkap (puisque, bien que, pourtant).",
      "examples": [
        {
          "jp": "Malgré la pluie battante, le festival en plein air a attiré un large public.",
          "reading": "/mal.ɡʁe la plɥi/",
          "id": "Meskipun hujan turun deras, festival ruang terbuka berhasil menarik banyak penonton."
        },
        {
          "jp": "Puisque tu as déjà fini ton rapport, nous pouvons relire le mien ensemble.",
          "reading": "/pɥis.kə ty a fɛ/",
          "id": "Karena kamu toh sudah menyelesaikan laporanmu, mari kita cek ulang milikku bersama."
        }
      ]
    }
  },
  "fr-b1-u9-pola-utama": {
    "headline": "Memilih Penanda Alasan Sesuai Situasi",
    "subtitle": "Pahami rumus GP-FR-B1-009 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Notre quartier reste animé le week-end malgré l’éloignement relatif du centre.",
        "reading": "/mal.ɡʁe le.lwaɲ.mɑ̃/",
        "meaning": "Kawasan kami tetap hidup di akhir pekan meskipun letaknya agak jauh dari pusat kota.",
        "mnemonic": "Jangan pernah menambahkan 'de' setelah 'malgré'!",
        "speakText": "Notre quartier reste animé le week-end malgré l’éloignement relatif du centre.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il pratique à peine deux mois ; toutefois, son accent est déjà très fluide.",
        "reading": "/tut.fwa sɔ̃.nak.sɑ̃/",
        "meaning": "Dia baru berlatih dua bulan; namun demikian, pelafalannya sudah sangat lancar.",
        "mnemonic": "Sinonim tulis yang elegan: cependant / néanmoins / toutefois.",
        "speakText": "Il pratique à peine deux mois ; toutefois, son accent est déjà très fluide.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "grâce à",
        "reading": "/ɡʁɑs a/",
        "meaning": "berkat (+ kata benda penyebab positif)",
        "mnemonic": "Hanya dipakai jika hasilnya menguntungkan atau menggembirakan: grâce à votre aide, grâce au soleil.",
        "speakText": "grâce à",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "faute de",
        "reading": "/fot də/",
        "meaning": "karena kekurangan / tidak adanya (+ kata benda polos)",
        "mnemonic": "Perhatikan! Sesudah 'faute de' tidak memakai artikel un/une/du: cukup 'faute de temps / faute d’argent'.",
        "speakText": "faute de",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-009",
      "title": "Menyusun Alasan Kuat & Pertentangan Gagasan secara Logis",
      "formula": "grâce à / à cause de / malgré + Kata Benda  •  puisque / comme + Kalimat Alasan  •  pourtant / cependant",
      "formulaReading": "/ɡʁɑs a/ • /mal.ɡʁe sə pʁɔ.blɛm/ • /pɥis.kə/",
      "explanation": "Perkaya argumen esai maupun diskusi lisan B1 dengan membedakan penghubung yang diikuti kata benda (malgré, grâce à) dari penghubung yang diikuti kalimat lengkap (puisque, bien que, pourtant).",
      "examples": [
        {
          "jp": "Malgré la pluie battante, le festival en plein air a attiré un large public.",
          "reading": "/mal.ɡʁe la plɥi/",
          "id": "Meskipun hujan turun deras, festival ruang terbuka berhasil menarik banyak penonton."
        },
        {
          "jp": "Puisque tu as déjà fini ton rapport, nous pouvons relire le mien ensemble.",
          "reading": "/pɥis.kə ty a fɛ/",
          "id": "Karena kamu toh sudah menyelesaikan laporanmu, mari kita cek ulang milikku bersama."
        }
      ]
    }
  },
  "fr-b1-u9-pola-terapan": {
    "headline": "Menghubungkan Ide Kontras dengan Alami",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-009 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Le secteur touristique progresse ; en revanche, les petits commerces souffrent encore.",
        "reading": "/ɑ̃ ʁə.vɑ̃ʃ/",
        "meaning": "Sektor pariwisata berkembang; sebaliknya, toko-toko kecil masih mengalami tekanan.",
        "mnemonic": "Gunakan 'en revanche' setiap kali menyeimbangkan pro vs kontra.",
        "speakText": "Le secteur touristique progresse ; en revanche, les petits commerces souffrent encore.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Faute de moyens techniques suffisants, cette recherche reste en attente.",
        "reading": "/fot də mwa.jɛ̃/",
        "meaning": "Karena ketiadaan sarana teknis yang memadai, penelitian ini masih tertunda.",
        "mnemonic": "Bandingkan: faute de (tak ada sama sekali) vs par manque de.",
        "speakText": "Faute de moyens techniques suffisants, cette recherche reste en attente.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à cause de",
        "reading": "/a koz də/",
        "meaning": "gara-gara / karena (+ penyebab negatif)",
        "mnemonic": "Dipakai ketika akibatnya merugikan, terhambat, atau bermasalah; selalu diikuti nomina.",
        "speakText": "à cause de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en revanche",
        "reading": "/ɑ̃ ʁə.vɑ̃ʃ/",
        "meaning": "sebaliknya / di sisi positif lain",
        "mnemonic": "Menyeimbangkan kelemahan yang baru disebut dengan kelebihan di sisi berbeda (atau sebaliknya).",
        "speakText": "en revanche",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-009",
      "title": "Menyusun Alasan Kuat & Pertentangan Gagasan secara Logis",
      "formula": "grâce à / à cause de / malgré + Kata Benda  •  puisque / comme + Kalimat Alasan  •  pourtant / cependant",
      "formulaReading": "/ɡʁɑs a/ • /mal.ɡʁe sə pʁɔ.blɛm/ • /pɥis.kə/",
      "explanation": "Perkaya argumen esai maupun diskusi lisan B1 dengan membedakan penghubung yang diikuti kata benda (malgré, grâce à) dari penghubung yang diikuti kalimat lengkap (puisque, bien que, pourtant).",
      "examples": [
        {
          "jp": "Malgré la pluie battante, le festival en plein air a attiré un large public.",
          "reading": "/mal.ɡʁe la plɥi/",
          "id": "Meskipun hujan turun deras, festival ruang terbuka berhasil menarik banyak penonton."
        },
        {
          "jp": "Puisque tu as déjà fini ton rapport, nous pouvons relire le mien ensemble.",
          "reading": "/pɥis.kə ty a fɛ/",
          "id": "Karena kamu toh sudah menyelesaikan laporanmu, mari kita cek ulang milikku bersama."
        }
      ]
    }
  },
  "fr-b1-u9-dengar-baca": {
    "headline": "Memahami Opini Seimbang di Tajuk Rencana",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Comme tous les hôtels du centre affichaient complet, nous avons dormi chez des amis.",
        "reading": "/kɔm tu le.zɔ.tɛl/",
        "meaning": "Karena seluruh hotel di pusat kota penuh semua, kami menginap di rumah teman.",
        "mnemonic": "'Car' tidak pernah berada di awal kalimat; gunakan 'Comme' atau 'Étant donné que'.",
        "speakText": "Comme tous les hôtels du centre affichaient complet, nous avons dormi chez des amis.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "faute de",
        "reading": "/fot də/",
        "meaning": "karena kekurangan / tidak adanya (+ kata benda polos)",
        "mnemonic": "Perhatikan! Sesudah 'faute de' tidak memakai artikel un/une/du: cukup 'faute de temps / faute d’argent'.",
        "speakText": "faute de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "malgré",
        "reading": "/mal.ɡʁe/",
        "meaning": "meskipun (+ kata benda, dilarang que/de!)",
        "mnemonic": "Salah satu kesalahan terbanyak tes B1 adalah menambahkan 'de' atau 'que'. Langsung bertemu nomina!",
        "speakText": "malgré",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à cause de",
        "reading": "/a koz də/",
        "meaning": "gara-gara / karena (+ penyebab negatif)",
        "mnemonic": "Dipakai ketika akibatnya merugikan, terhambat, atau bermasalah; selalu diikuti nomina.",
        "speakText": "à cause de",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "c’est pourquoi",
        "reading": "/sɛ puʁ.kwa/",
        "meaning": "oleh karena itu / itulah sebabnya",
        "mnemonic": "Jembatan kesimpulan elegan dalam esai formal maupun jawaban lisan untuk merangkum sebab-akibat.",
        "speakText": "c’est pourquoi",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-009",
      "title": "Menyusun Alasan Kuat & Pertentangan Gagasan secara Logis",
      "formula": "grâce à / à cause de / malgré + Kata Benda  •  puisque / comme + Kalimat Alasan  •  pourtant / cependant",
      "formulaReading": "/ɡʁɑs a/ • /mal.ɡʁe sə pʁɔ.blɛm/ • /pɥis.kə/",
      "explanation": "Perkaya argumen esai maupun diskusi lisan B1 dengan membedakan penghubung yang diikuti kata benda (malgré, grâce à) dari penghubung yang diikuti kalimat lengkap (puisque, bien que, pourtant).",
      "examples": [
        {
          "jp": "Malgré la pluie battante, le festival en plein air a attiré un large public.",
          "reading": "/mal.ɡʁe la plɥi/",
          "id": "Meskipun hujan turun deras, festival ruang terbuka berhasil menarik banyak penonton."
        },
        {
          "jp": "Puisque tu as déjà fini ton rapport, nous pouvons relire le mien ensemble.",
          "reading": "/pɥis.kə ty a fɛ/",
          "id": "Karena kamu toh sudah menyelesaikan laporanmu, mari kita cek ulang milikku bersama."
        }
      ]
    }
  },
  "fr-b1-u9-bicara-rakit": {
    "headline": "Menulis Paragraf Sebab & Kontras B1",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menyusun Sebab Kuat & Argumen Kontras'.",
    "items": [
      {
        "symbol": "Comme tous les hôtels du centre affichaient complet, nous avons dormi chez des amis.",
        "reading": "/kɔm tu le.zɔ.tɛl/",
        "meaning": "Karena seluruh hotel di pusat kota penuh semua, kami menginap di rumah teman.",
        "mnemonic": "'Car' tidak pernah berada di awal kalimat; gunakan 'Comme' atau 'Étant donné que'.",
        "speakText": "Comme tous les hôtels du centre affichaient complet, nous avons dormi chez des amis.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "puisque",
        "reading": "/pɥis.kə/",
        "meaning": "karena toh (alasan sudah diketahui bersama)",
        "mnemonic": "Berbeda dari 'parce que' yang memberi info baru: 'puisque' menarik kesimpulan logis dari fakta di depan mata.",
        "speakText": "puisque",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Faute de moyens techniques suffisants, cette recherche reste en attente.",
        "reading": "/fot də mwa.jɛ̃/",
        "meaning": "Karena ketiadaan sarana teknis yang memadai, penelitian ini masih tertunda.",
        "mnemonic": "Bandingkan: faute de (tak ada sama sekali) vs par manque de.",
        "speakText": "Faute de moyens techniques suffisants, cette recherche reste en attente.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "grâce à",
        "reading": "/ɡʁɑs a/",
        "meaning": "berkat (+ kata benda penyebab positif)",
        "mnemonic": "Hanya dipakai jika hasilnya menguntungkan atau menggembirakan: grâce à votre aide, grâce au soleil.",
        "speakText": "grâce à",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pourtant",
        "reading": "/puʁ.tɑ̃/",
        "meaning": "padahal / namun demikian (kejutan berlawanan)",
        "mnemonic": "Menegaskan hasil nyata yang bertolak belakang dengan dugaan logis sebelumnya.",
        "speakText": "pourtant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-009",
      "title": "Menyusun Alasan Kuat & Pertentangan Gagasan secara Logis",
      "formula": "grâce à / à cause de / malgré + Kata Benda  •  puisque / comme + Kalimat Alasan  •  pourtant / cependant",
      "formulaReading": "/ɡʁɑs a/ • /mal.ɡʁe sə pʁɔ.blɛm/ • /pɥis.kə/",
      "explanation": "Perkaya argumen esai maupun diskusi lisan B1 dengan membedakan penghubung yang diikuti kata benda (malgré, grâce à) dari penghubung yang diikuti kalimat lengkap (puisque, bien que, pourtant).",
      "examples": [
        {
          "jp": "Malgré la pluie battante, le festival en plein air a attiré un large public.",
          "reading": "/mal.ɡʁe la plɥi/",
          "id": "Meskipun hujan turun deras, festival ruang terbuka berhasil menarik banyak penonton."
        },
        {
          "jp": "Puisque tu as déjà fini ton rapport, nous pouvons relire le mien ensemble.",
          "reading": "/pɥis.kə ty a fɛ/",
          "id": "Karena kamu toh sudah menyelesaikan laporanmu, mari kita cek ulang milikku bersama."
        }
      ]
    }
  },
  "fr-b1-u10-kosakata-dasar": {
    "headline": "Mengenal Urutan Dua Kata Ganti",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merangkai Ganda & Merujuk Benda Berpreposisi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "je le lui",
        "reading": "/ʒə lə lɥi/",
        "meaning": "saya ... benda itu kepadanya",
        "mnemonic": "Urutan mutlak! Benda ('le/la/les') selalu berdiri lebih dahulu daripada orang ke-3 ('lui/leur').",
        "speakText": "je le lui",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il me l’a dit",
        "reading": "/il mə la di/",
        "meaning": "dia sudah mengatakannya padaku",
        "mnemonic": "Sebaliknya, orang ke-1/2 ('me, te, nous, vous') selalu berdiri SEBELUM 'le/la/les' -> me l’a dit!",
        "speakText": "il me l’a dit",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous leur en",
        "reading": "/nu lœʁ ɑ̃/",
        "meaning": "kami ... (barang tak tentu) kepada mereka",
        "mnemonic": "'y' dan 'en' selalu berdiri paling akhir di deretan kata ganti, tepat menempel sebelum kata kerja.",
        "speakText": "nous leur en",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Tu n’as pas encore les clés ? Attends, je te les apporte tout de suite.",
        "reading": "/ʒə tə le.za.pɔʁt/",
        "meaning": "Kamu belum pegang kuncinya? Tunggu, aku langsung membawakannya untukmu.",
        "mnemonic": "Posisi: te/me/nous/vous selalu mendahului le/la/les.",
        "speakText": "Tu n’as pas encore les clés ? Attends, je te les apporte tout de suite.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "dans lequel",
        "reading": "/dɑ̃ lə.kɛl/",
        "meaning": "di dalam mana (benda maskulin)",
        "mnemonic": "Sesudah preposisi ('dans, sur, avec, pour') menunjuk benda maskulin tunggal -> pakai 'lequel'.",
        "speakText": "dans lequel",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-010",
      "title": "Merangkai Dua Kata Ganti Sekaligus & Kata Sambung Khusus Benda",
      "formula": "me / te / nous / vous → le / la / les → lui / leur → y → en  •  dans lequel / auquel / duquel",
      "formulaReading": "/ʒə lə lɥi dɔn/ • /lə stylo a.vɛk lə.kɛl/",
      "explanation": "Tutup kemampuan sintaksis DELF B1 dengan menggabungkan dua objek kata ganti dalam satu kalimat dan memakai penghubung preposisi yang akurat untuk benda mati (lequel).",
      "examples": [
        {
          "jp": "Ce livre ? Oui, je le lui ai prêté hier après-midi.",
          "reading": "/ʒə lə lɥi e pʁɛ.te/",
          "id": "Buku ini? Ya, aku sudah meminjamkannya kepadanya kemarin siang."
        },
        {
          "jp": "L’entreprise dans laquelle j’effectue mon stage développe des énergies propres.",
          "reading": "/dɑ̃ la.kɛl/",
          "id": "Perusahaan tempat di mana saya menjalani magang mengembangkan energi bersih."
        }
      ]
    }
  },
  "fr-b1-u10-kosakata-konteks": {
    "headline": "Mengenal Bentuk Penghubung Khusus Benda",
    "subtitle": "Perluas kosakata 'Merangkai Ganda & Merujuk Benda Berpreposisi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "avec laquelle",
        "reading": "/a.vɛk la.kɛl/",
        "meaning": "dengan mana (benda feminin)",
        "mnemonic": "Karena kata bendanya feminin tunggal ('la méthode, la clé'), gunakan 'avec laquelle'.",
        "speakText": "avec laquelle",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "auquel",
        "reading": "/o.kɛl/",
        "meaning": "kepada / terhadap mana (à + lequel)",
        "mnemonic": "Untuk benda yang memakai preposisi 'à' ('penser à, participer à, s’intéresser à'), 'à + lequel' melebur jadi 'auquel'!",
        "speakText": "auquel",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "auxquels",
        "reading": "/o.kɛl/",
        "meaning": "terhadap mana (jamak à + lesquels)",
        "mnemonic": "Untuk kata benda jamak setelah 'à' ('répondre à ces questions / aux critères'), pakai 'auxquels / auxquelles'.",
        "speakText": "auxquels",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce dossier confidentiel ? La secrétaire le lui a remis en main propre.",
        "reading": "/lə lɥi a ʁə.mi/",
        "meaning": "Berkas rahasia itu? Sekretaris sudah menyerahkannya langsung kepadanya.",
        "mnemonic": "Aturan emas: me/te+le VS le+lui/leur.",
        "speakText": "Ce dossier confidentiel ? La secrétaire le lui a remis en main propre.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "grâce auquel",
        "reading": "/ɡʁɑs o.kɛl/",
        "meaning": "yang berkat itu (berpreposisi gabungan à)",
        "mnemonic": "Bentuk halus tingkat B1: preposisi 'grâce à' + benda maskulin menjadi 'grâce auquel'!",
        "speakText": "grâce auquel",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-010",
      "title": "Merangkai Dua Kata Ganti Sekaligus & Kata Sambung Khusus Benda",
      "formula": "me / te / nous / vous → le / la / les → lui / leur → y → en  •  dans lequel / auquel / duquel",
      "formulaReading": "/ʒə lə lɥi dɔn/ • /lə stylo a.vɛk lə.kɛl/",
      "explanation": "Tutup kemampuan sintaksis DELF B1 dengan menggabungkan dua objek kata ganti dalam satu kalimat dan memakai penghubung preposisi yang akurat untuk benda mati (lequel).",
      "examples": [
        {
          "jp": "Ce livre ? Oui, je le lui ai prêté hier après-midi.",
          "reading": "/ʒə lə lɥi e pʁɛ.te/",
          "id": "Buku ini? Ya, aku sudah meminjamkannya kepadanya kemarin siang."
        },
        {
          "jp": "L’entreprise dans laquelle j’effectue mon stage développe des énergies propres.",
          "reading": "/dɑ̃ la.kɛl/",
          "id": "Perusahaan tempat di mana saya menjalani magang mengembangkan energi bersih."
        }
      ]
    }
  },
  "fr-b1-u10-pola-utama": {
    "headline": "Memasang Pasangan Objek + Orang Secara Tepat",
    "subtitle": "Pahami rumus GP-FR-B1-010 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le séminaire auquel ils participent durera toute la journée.",
        "reading": "/o.kɛl il paʁ.ti.sip/",
        "meaning": "Seminar yang mereka ikuti akan berlangsung sepanjang hari.",
        "mnemonic": "Jangan pernah menulis terpisah *à lequel*!",
        "speakText": "Le séminaire auquel ils participent durera toute la journée.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Vous voyez le banc près du lac sur lequel nous nous reposions tout à l’heure ?",
        "reading": "/syʁ lə.kɛl/",
        "meaning": "Kalian lihat bangku dekat danau di atas mana kita beristirahat tadi?",
        "mnemonic": "Pilih -el/-elle/-els/-elles menyamai gender & jumlah benda yang dirujuk.",
        "speakText": "Vous voyez le banc près du lac sur lequel nous nous reposions tout à l’heure ?",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "je le lui",
        "reading": "/ʒə lə lɥi/",
        "meaning": "saya ... benda itu kepadanya",
        "mnemonic": "Urutan mutlak! Benda ('le/la/les') selalu berdiri lebih dahulu daripada orang ke-3 ('lui/leur').",
        "speakText": "je le lui",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "nous leur en",
        "reading": "/nu lœʁ ɑ̃/",
        "meaning": "kami ... (barang tak tentu) kepada mereka",
        "mnemonic": "'y' dan 'en' selalu berdiri paling akhir di deretan kata ganti, tepat menempel sebelum kata kerja.",
        "speakText": "nous leur en",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-010",
      "title": "Merangkai Dua Kata Ganti Sekaligus & Kata Sambung Khusus Benda",
      "formula": "me / te / nous / vous → le / la / les → lui / leur → y → en  •  dans lequel / auquel / duquel",
      "formulaReading": "/ʒə lə lɥi dɔn/ • /lə stylo a.vɛk lə.kɛl/",
      "explanation": "Tutup kemampuan sintaksis DELF B1 dengan menggabungkan dua objek kata ganti dalam satu kalimat dan memakai penghubung preposisi yang akurat untuk benda mati (lequel).",
      "examples": [
        {
          "jp": "Ce livre ? Oui, je le lui ai prêté hier après-midi.",
          "reading": "/ʒə lə lɥi e pʁɛ.te/",
          "id": "Buku ini? Ya, aku sudah meminjamkannya kepadanya kemarin siang."
        },
        {
          "jp": "L’entreprise dans laquelle j’effectue mon stage développe des énergies propres.",
          "reading": "/dɑ̃ la.kɛl/",
          "id": "Perusahaan tempat di mana saya menjalani magang mengembangkan energi bersih."
        }
      ]
    }
  },
  "fr-b1-u10-pola-terapan": {
    "headline": "Memilih lequel, laquelle, atau auquel",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B1-010 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Les personnes sans lesquelles ce projet n’existerait pas sont toutes là ce soir.",
        "reading": "/sɑ̃ le.kɛl/",
        "meaning": "Orang-orang yang tanpanya proyek ini tak akan ada hadir semua malam ini.",
        "mnemonic": "'personne' tetap feminin meski menunjuk kelompok laki-laki dan perempuan!",
        "speakText": "Les personnes sans lesquelles ce projet n’existerait pas sont toutes là ce soir.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il veut savoir si tu y as bien pensé : oui, je lui en ai parlé ce matin.",
        "reading": "/ʒə lɥi ɑ̃.ne paʁ.le/",
        "meaning": "Dia ingin tahu apakah kamu sudah memikirkannya: ya, saya sudah membicarakannya kepadanya pagi tadi.",
        "mnemonic": "'y' dan 'en' selalu menempati urutan terakhir tepat di depan kata kerja/bantu.",
        "speakText": "Il veut savoir si tu y as bien pensé : oui, je lui en ai parlé ce matin.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il me l’a dit",
        "reading": "/il mə la di/",
        "meaning": "dia sudah mengatakannya padaku",
        "mnemonic": "Sebaliknya, orang ke-1/2 ('me, te, nous, vous') selalu berdiri SEBELUM 'le/la/les' -> me l’a dit!",
        "speakText": "il me l’a dit",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "auquel",
        "reading": "/o.kɛl/",
        "meaning": "kepada / terhadap mana (à + lequel)",
        "mnemonic": "Untuk benda yang memakai preposisi 'à' ('penser à, participer à, s’intéresser à'), 'à + lequel' melebur jadi 'auquel'!",
        "speakText": "auquel",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-010",
      "title": "Merangkai Dua Kata Ganti Sekaligus & Kata Sambung Khusus Benda",
      "formula": "me / te / nous / vous → le / la / les → lui / leur → y → en  •  dans lequel / auquel / duquel",
      "formulaReading": "/ʒə lə lɥi dɔn/ • /lə stylo a.vɛk lə.kɛl/",
      "explanation": "Tutup kemampuan sintaksis DELF B1 dengan menggabungkan dua objek kata ganti dalam satu kalimat dan memakai penghubung preposisi yang akurat untuk benda mati (lequel).",
      "examples": [
        {
          "jp": "Ce livre ? Oui, je le lui ai prêté hier après-midi.",
          "reading": "/ʒə lə lɥi e pʁɛ.te/",
          "id": "Buku ini? Ya, aku sudah meminjamkannya kepadanya kemarin siang."
        },
        {
          "jp": "L’entreprise dans laquelle j’effectue mon stage développe des énergies propres.",
          "reading": "/dɑ̃ la.kɛl/",
          "id": "Perusahaan tempat di mana saya menjalani magang mengembangkan energi bersih."
        }
      ]
    }
  },
  "fr-b1-u10-dengar-baca": {
    "headline": "Memahami Percakapan Ringkas di Tempat Kerja",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Tu n’as pas encore les clés ? Attends, je te les apporte tout de suite.",
        "reading": "/ʒə tə le.za.pɔʁt/",
        "meaning": "Kamu belum pegang kuncinya? Tunggu, aku langsung membawakannya untukmu.",
        "mnemonic": "Posisi: te/me/nous/vous selalu mendahului le/la/les.",
        "speakText": "Tu n’as pas encore les clés ? Attends, je te les apporte tout de suite.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous leur en",
        "reading": "/nu lœʁ ɑ̃/",
        "meaning": "kami ... (barang tak tentu) kepada mereka",
        "mnemonic": "'y' dan 'en' selalu berdiri paling akhir di deretan kata ganti, tepat menempel sebelum kata kerja.",
        "speakText": "nous leur en",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "avec laquelle",
        "reading": "/a.vɛk la.kɛl/",
        "meaning": "dengan mana (benda feminin)",
        "mnemonic": "Karena kata bendanya feminin tunggal ('la méthode, la clé'), gunakan 'avec laquelle'.",
        "speakText": "avec laquelle",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "il me l’a dit",
        "reading": "/il mə la di/",
        "meaning": "dia sudah mengatakannya padaku",
        "mnemonic": "Sebaliknya, orang ke-1/2 ('me, te, nous, vous') selalu berdiri SEBELUM 'le/la/les' -> me l’a dit!",
        "speakText": "il me l’a dit",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "grâce auquel",
        "reading": "/ɡʁɑs o.kɛl/",
        "meaning": "yang berkat itu (berpreposisi gabungan à)",
        "mnemonic": "Bentuk halus tingkat B1: preposisi 'grâce à' + benda maskulin menjadi 'grâce auquel'!",
        "speakText": "grâce auquel",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-010",
      "title": "Merangkai Dua Kata Ganti Sekaligus & Kata Sambung Khusus Benda",
      "formula": "me / te / nous / vous → le / la / les → lui / leur → y → en  •  dans lequel / auquel / duquel",
      "formulaReading": "/ʒə lə lɥi dɔn/ • /lə stylo a.vɛk lə.kɛl/",
      "explanation": "Tutup kemampuan sintaksis DELF B1 dengan menggabungkan dua objek kata ganti dalam satu kalimat dan memakai penghubung preposisi yang akurat untuk benda mati (lequel).",
      "examples": [
        {
          "jp": "Ce livre ? Oui, je le lui ai prêté hier après-midi.",
          "reading": "/ʒə lə lɥi e pʁɛ.te/",
          "id": "Buku ini? Ya, aku sudah meminjamkannya kepadanya kemarin siang."
        },
        {
          "jp": "L’entreprise dans laquelle j’effectue mon stage développe des énergies propres.",
          "reading": "/dɑ̃ la.kɛl/",
          "id": "Perusahaan tempat di mana saya menjalani magang mengembangkan energi bersih."
        }
      ]
    }
  },
  "fr-b1-u10-bicara-rakit": {
    "headline": "Berbicara Ringkas tanpa Mengulang Topik",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merangkai Ganda & Merujuk Benda Berpreposisi'.",
    "items": [
      {
        "symbol": "Tu n’as pas encore les clés ? Attends, je te les apporte tout de suite.",
        "reading": "/ʒə tə le.za.pɔʁt/",
        "meaning": "Kamu belum pegang kuncinya? Tunggu, aku langsung membawakannya untukmu.",
        "mnemonic": "Posisi: te/me/nous/vous selalu mendahului le/la/les.",
        "speakText": "Tu n’as pas encore les clés ? Attends, je te les apporte tout de suite.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "dans lequel",
        "reading": "/dɑ̃ lə.kɛl/",
        "meaning": "di dalam mana (benda maskulin)",
        "mnemonic": "Sesudah preposisi ('dans, sur, avec, pour') menunjuk benda maskulin tunggal -> pakai 'lequel'.",
        "speakText": "dans lequel",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il veut savoir si tu y as bien pensé : oui, je lui en ai parlé ce matin.",
        "reading": "/ʒə lɥi ɑ̃.ne paʁ.le/",
        "meaning": "Dia ingin tahu apakah kamu sudah memikirkannya: ya, saya sudah membicarakannya kepadanya pagi tadi.",
        "mnemonic": "'y' dan 'en' selalu menempati urutan terakhir tepat di depan kata kerja/bantu.",
        "speakText": "Il veut savoir si tu y as bien pensé : oui, je lui en ai parlé ce matin.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "je le lui",
        "reading": "/ʒə lə lɥi/",
        "meaning": "saya ... benda itu kepadanya",
        "mnemonic": "Urutan mutlak! Benda ('le/la/les') selalu berdiri lebih dahulu daripada orang ke-3 ('lui/leur').",
        "speakText": "je le lui",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "auxquels",
        "reading": "/o.kɛl/",
        "meaning": "terhadap mana (jamak à + lesquels)",
        "mnemonic": "Untuk kata benda jamak setelah 'à' ('répondre à ces questions / aux critères'), pakai 'auxquels / auxquelles'.",
        "speakText": "auxquels",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B1-010",
      "title": "Merangkai Dua Kata Ganti Sekaligus & Kata Sambung Khusus Benda",
      "formula": "me / te / nous / vous → le / la / les → lui / leur → y → en  •  dans lequel / auquel / duquel",
      "formulaReading": "/ʒə lə lɥi dɔn/ • /lə stylo a.vɛk lə.kɛl/",
      "explanation": "Tutup kemampuan sintaksis DELF B1 dengan menggabungkan dua objek kata ganti dalam satu kalimat dan memakai penghubung preposisi yang akurat untuk benda mati (lequel).",
      "examples": [
        {
          "jp": "Ce livre ? Oui, je le lui ai prêté hier après-midi.",
          "reading": "/ʒə lə lɥi e pʁɛ.te/",
          "id": "Buku ini? Ya, aku sudah meminjamkannya kepadanya kemarin siang."
        },
        {
          "jp": "L’entreprise dans laquelle j’effectue mon stage développe des énergies propres.",
          "reading": "/dɑ̃ la.kɛl/",
          "id": "Perusahaan tempat di mana saya menjalani magang mengembangkan energi bersih."
        }
      ]
    }
  }
}
