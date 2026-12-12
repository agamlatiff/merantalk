import type { LessonIntroDeck } from './lessonIntroCards'

/**
 * French (fr) DELF B2 – DALF C2 Lesson Intro Decks synced with SQL exercises.
 */
export const LESSON_INTRO_DECKS_FR_B2_C2: Record<string, LessonIntroDeck> = {
  "fr-b2-u1-kosakata-dasar": {
    "headline": "Mengenal Reaksi Atas Aksi Lampau",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menilai Aksi Selesai Secara Kritis' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "n’ait pas reçu",
        "reading": "/nɛ pɑ ʁə.sy/",
        "meaning": "belum sempat menerima",
        "mnemonic": "Menyatakan penyesalan sopan bahwa penerima surat/paket belum mendapat kiriman hingga kini.",
        "speakText": "n’ait pas reçu",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "soit déjà partie",
        "reading": "/swa de.ʒa paʁ.ti/",
        "meaning": "telah berangkat lebih dahulu (pr)",
        "mnemonic": "Kata kerja gerak 'partir' memakai 'soit' plus akhiran '-e' untuk subjek perempuan.",
        "speakText": "soit déjà partie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ayez pu",
        "reading": "/ɛ.je py/",
        "meaning": "Anda telah berhasil / sempat",
        "mnemonic": "Bentuk halus memuji lawan bicara atas pencapaiannya sebelum percakapan sekarang.",
        "speakText": "ayez pu",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je regrette sincèrement que votre équipe n’ait pas obtenu ce financement.",
        "reading": "/nɛ pɑ.zɔp.tə.ny/",
        "meaning": "Saya sangat menyesal tim Anda belum memperoleh pendanaan tersebut.",
        "mnemonic": "Emosi sekarang + kejadian lalu -> n’ait pas obtenu.",
        "speakText": "Je regrette sincèrement que votre équipe n’ait pas obtenu ce financement.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se soient trompés",
        "reading": "/sə swa tʁɔ̃.pe/",
        "meaning": "mereka telah keliru (jamak)",
        "mnemonic": "Verba refleksif selalu menggunakan bantu 'être' (soient) + penyesuaian jamak '-s'.",
        "speakText": "se soient trompés",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-001",
      "title": "Mengungkapkan Penyesalan & Keraguan Atas Tindakan yang Sudah Lewat",
      "formula": "Pemicu Subjektif + que + Subjek + [aie / aies / ait / sois / soit] + Participe Passé",
      "formulaReading": "/ʒə ʁə.ɡʁɛt kil nɛ pɑ py/",
      "explanation": "Saat mengekspresikan emosi, keraguan, atau syarat terhadap tindakan yang SUDAH selesai lebih awal dari momen sekarang, gabungkan kata bantu subjonctif dengan bentuk lampau.",
      "examples": [
        {
          "jp": "Je regrette sincèrement que votre équipe n’ait pas reçu le rapport à temps.",
          "reading": "/nɛ pɑ ʁə.sy/",
          "id": "Saya menyesal sekali tim Anda belum menerima laporannya tepat waktu."
        },
        {
          "jp": "Bien qu’il soit parti très tôt, il a tout de même manqué la correspondance.",
          "reading": "/bjɛ̃ kil swa paʁ.ti/",
          "id": "Meskipun dia sudah berangkat sangat pagi, dia tetap ketinggalan kereta sambungan."
        }
      ]
    }
  },
  "fr-b2-u1-kosakata-konteks": {
    "headline": "Menghubungkan Emosi Kini & Aksi Lalu",
    "subtitle": "Perluas kosakata 'Menilai Aksi Selesai Secara Kritis' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "ait été approuvé",
        "reading": "/ɛ.te.te a.pʁu.ve/",
        "meaning": "telah disahkan (pasif)",
        "mnemonic": "Bentuk pasif selesai memakai gabungan 'ait été' diikuti kata kerja lampau maskulin.",
        "speakText": "ait été approuvé",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "n’ayons pas saisi",
        "reading": "/nɛ.jɔ̃ pɑ sɛ.zi/",
        "meaning": "kami belum memahami / menangkap",
        "mnemonic": "Subjek 'nous' menggunakan bentuk singkat 'ayons' untuk menilai tindakan tim sebelumnya.",
        "speakText": "n’ayons pas saisi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aient achevé",
        "reading": "/ɛ.taʃ.ve/",
        "meaning": "mereka telah menuntaskan",
        "mnemonic": "Sering muncul setelah 'jusqu’à ce que' atau 'à condition que' untuk tugas yang harus kelar dulu.",
        "speakText": "aient achevé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Bien qu’il soit arrivé très tôt, la file d’attente était déjà longue.",
        "reading": "/bjɛ̃ kil swa.ta.ʁi.ve/",
        "meaning": "Meskipun dia sudah tiba sangat awal, antreannya ternyata sudah panjang.",
        "mnemonic": "Konsesi atas aksi terdahulu -> Bien qu’il soit arrivé.",
        "speakText": "Bien qu’il soit arrivé très tôt, la file d’attente était déjà longue.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "soient parvenus",
        "reading": "/swa paʁ.və.ny/",
        "meaning": "mereka telah berhasil mencapai",
        "mnemonic": "'parvenir à' termasuk kelompok 'être', wajib menambah '-s' bila subjeknya jamak.",
        "speakText": "soient parvenus",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-001",
      "title": "Mengungkapkan Penyesalan & Keraguan Atas Tindakan yang Sudah Lewat",
      "formula": "Pemicu Subjektif + que + Subjek + [aie / aies / ait / sois / soit] + Participe Passé",
      "formulaReading": "/ʒə ʁə.ɡʁɛt kil nɛ pɑ py/",
      "explanation": "Saat mengekspresikan emosi, keraguan, atau syarat terhadap tindakan yang SUDAH selesai lebih awal dari momen sekarang, gabungkan kata bantu subjonctif dengan bentuk lampau.",
      "examples": [
        {
          "jp": "Je regrette sincèrement que votre équipe n’ait pas reçu le rapport à temps.",
          "reading": "/nɛ pɑ ʁə.sy/",
          "id": "Saya menyesal sekali tim Anda belum menerima laporannya tepat waktu."
        },
        {
          "jp": "Bien qu’il soit parti très tôt, il a tout de même manqué la correspondance.",
          "reading": "/bjɛ̃ kil swa paʁ.ti/",
          "id": "Meskipun dia sudah berangkat sangat pagi, dia tetap ketinggalan kereta sambungan."
        }
      ]
    }
  },
  "fr-b2-u1-pola-utama": {
    "headline": "Memilih Kata Bantu Avoir atau Être",
    "subtitle": "Pahami rumus GP-FR-B2-001 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Je doute fortement qu’elle ait compris toutes les clauses du contrat.",
        "reading": "/kɛ.lɛ kɔ̃.pʁi/",
        "meaning": "Saya sangat meragukan apakah dia telah memahami seluruh pasal kontrak itu.",
        "mnemonic": "'douter que' memicu ait + participe passé.",
        "speakText": "Je doute fortement qu’elle ait compris toutes les clauses du contrat.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est la seule candidate qui m’ait envoyé un dossier vraiment complet.",
        "reading": "/ki mɛ.tɑ̃.vwa.je/",
        "meaning": "Dialah satu-satunya pelamar yang mengirimkan berkas benar-benar lengkap kepada saya.",
        "mnemonic": "'la seule qui' + aksi lampau -> m’ait envoyé.",
        "speakText": "C’est la seule candidate qui m’ait envoyé un dossier vraiment complet.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "n’ait pas reçu",
        "reading": "/nɛ pɑ ʁə.sy/",
        "meaning": "belum sempat menerima",
        "mnemonic": "Menyatakan penyesalan sopan bahwa penerima surat/paket belum mendapat kiriman hingga kini.",
        "speakText": "n’ait pas reçu",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ayez pu",
        "reading": "/ɛ.je py/",
        "meaning": "Anda telah berhasil / sempat",
        "mnemonic": "Bentuk halus memuji lawan bicara atas pencapaiannya sebelum percakapan sekarang.",
        "speakText": "ayez pu",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-001",
      "title": "Mengungkapkan Penyesalan & Keraguan Atas Tindakan yang Sudah Lewat",
      "formula": "Pemicu Subjektif + que + Subjek + [aie / aies / ait / sois / soit] + Participe Passé",
      "formulaReading": "/ʒə ʁə.ɡʁɛt kil nɛ pɑ py/",
      "explanation": "Saat mengekspresikan emosi, keraguan, atau syarat terhadap tindakan yang SUDAH selesai lebih awal dari momen sekarang, gabungkan kata bantu subjonctif dengan bentuk lampau.",
      "examples": [
        {
          "jp": "Je regrette sincèrement que votre équipe n’ait pas reçu le rapport à temps.",
          "reading": "/nɛ pɑ ʁə.sy/",
          "id": "Saya menyesal sekali tim Anda belum menerima laporannya tepat waktu."
        },
        {
          "jp": "Bien qu’il soit parti très tôt, il a tout de même manqué la correspondance.",
          "reading": "/bjɛ̃ kil swa paʁ.ti/",
          "id": "Meskipun dia sudah berangkat sangat pagi, dia tetap ketinggalan kereta sambungan."
        }
      ]
    }
  },
  "fr-b2-u1-pola-terapan": {
    "headline": "Menyusun Kritik Halus Surat Resmi",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-001 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Nous lancerons l’enquête à condition que le comité ait validé le budget.",
        "reading": "/ɛ va.li.de/",
        "meaning": "Kami akan meluncurkan survei dengan syarat komite telah mengesahkan anggaran.",
        "mnemonic": "Syarat tuntas duluan memakai ait validé.",
        "speakText": "Nous lancerons l’enquête à condition que le comité ait validé le budget.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il est rare que ces deux journaux aient adopté la même position éditoriale.",
        "reading": "/ɛ.ta.dɔp.te/",
        "meaning": "Jarang terjadi kedua surat kabar itu mengambil sikap editorial yang serupa.",
        "mnemonic": "Subjek jamak 'journaux' -> aient adopté.",
        "speakText": "Il est rare que ces deux journaux aient adopté la même position éditoriale.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "soit déjà partie",
        "reading": "/swa de.ʒa paʁ.ti/",
        "meaning": "telah berangkat lebih dahulu (pr)",
        "mnemonic": "Kata kerja gerak 'partir' memakai 'soit' plus akhiran '-e' untuk subjek perempuan.",
        "speakText": "soit déjà partie",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "n’ayons pas saisi",
        "reading": "/nɛ.jɔ̃ pɑ sɛ.zi/",
        "meaning": "kami belum memahami / menangkap",
        "mnemonic": "Subjek 'nous' menggunakan bentuk singkat 'ayons' untuk menilai tindakan tim sebelumnya.",
        "speakText": "n’ayons pas saisi",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-001",
      "title": "Mengungkapkan Penyesalan & Keraguan Atas Tindakan yang Sudah Lewat",
      "formula": "Pemicu Subjektif + que + Subjek + [aie / aies / ait / sois / soit] + Participe Passé",
      "formulaReading": "/ʒə ʁə.ɡʁɛt kil nɛ pɑ py/",
      "explanation": "Saat mengekspresikan emosi, keraguan, atau syarat terhadap tindakan yang SUDAH selesai lebih awal dari momen sekarang, gabungkan kata bantu subjonctif dengan bentuk lampau.",
      "examples": [
        {
          "jp": "Je regrette sincèrement que votre équipe n’ait pas reçu le rapport à temps.",
          "reading": "/nɛ pɑ ʁə.sy/",
          "id": "Saya menyesal sekali tim Anda belum menerima laporannya tepat waktu."
        },
        {
          "jp": "Bien qu’il soit parti très tôt, il a tout de même manqué la correspondance.",
          "reading": "/bjɛ̃ kil swa paʁ.ti/",
          "id": "Meskipun dia sudah berangkat sangat pagi, dia tetap ketinggalan kereta sambungan."
        }
      ]
    }
  },
  "fr-b2-u1-dengar-baca": {
    "headline": "Mencermati Keraguan Atas Berita Lalu",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Je regrette sincèrement que votre équipe n’ait pas obtenu ce financement.",
        "reading": "/nɛ pɑ.zɔp.tə.ny/",
        "meaning": "Saya sangat menyesal tim Anda belum memperoleh pendanaan tersebut.",
        "mnemonic": "Emosi sekarang + kejadian lalu -> n’ait pas obtenu.",
        "speakText": "Je regrette sincèrement que votre équipe n’ait pas obtenu ce financement.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ayez pu",
        "reading": "/ɛ.je py/",
        "meaning": "Anda telah berhasil / sempat",
        "mnemonic": "Bentuk halus memuji lawan bicara atas pencapaiannya sebelum percakapan sekarang.",
        "speakText": "ayez pu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ait été approuvé",
        "reading": "/ɛ.te.te a.pʁu.ve/",
        "meaning": "telah disahkan (pasif)",
        "mnemonic": "Bentuk pasif selesai memakai gabungan 'ait été' diikuti kata kerja lampau maskulin.",
        "speakText": "ait été approuvé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "soit déjà partie",
        "reading": "/swa de.ʒa paʁ.ti/",
        "meaning": "telah berangkat lebih dahulu (pr)",
        "mnemonic": "Kata kerja gerak 'partir' memakai 'soit' plus akhiran '-e' untuk subjek perempuan.",
        "speakText": "soit déjà partie",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "soient parvenus",
        "reading": "/swa paʁ.və.ny/",
        "meaning": "mereka telah berhasil mencapai",
        "mnemonic": "'parvenir à' termasuk kelompok 'être', wajib menambah '-s' bila subjeknya jamak.",
        "speakText": "soient parvenus",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-001",
      "title": "Mengungkapkan Penyesalan & Keraguan Atas Tindakan yang Sudah Lewat",
      "formula": "Pemicu Subjektif + que + Subjek + [aie / aies / ait / sois / soit] + Participe Passé",
      "formulaReading": "/ʒə ʁə.ɡʁɛt kil nɛ pɑ py/",
      "explanation": "Saat mengekspresikan emosi, keraguan, atau syarat terhadap tindakan yang SUDAH selesai lebih awal dari momen sekarang, gabungkan kata bantu subjonctif dengan bentuk lampau.",
      "examples": [
        {
          "jp": "Je regrette sincèrement que votre équipe n’ait pas reçu le rapport à temps.",
          "reading": "/nɛ pɑ ʁə.sy/",
          "id": "Saya menyesal sekali tim Anda belum menerima laporannya tepat waktu."
        },
        {
          "jp": "Bien qu’il soit parti très tôt, il a tout de même manqué la correspondance.",
          "reading": "/bjɛ̃ kil swa paʁ.ti/",
          "id": "Meskipun dia sudah berangkat sangat pagi, dia tetap ketinggalan kereta sambungan."
        }
      ]
    }
  },
  "fr-b2-u1-bicara-rakit": {
    "headline": "Menetapkan Syarat Sebelum Mulai Kerja",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menilai Aksi Selesai Secara Kritis'.",
    "items": [
      {
        "symbol": "Je regrette sincèrement que votre équipe n’ait pas obtenu ce financement.",
        "reading": "/nɛ pɑ.zɔp.tə.ny/",
        "meaning": "Saya sangat menyesal tim Anda belum memperoleh pendanaan tersebut.",
        "mnemonic": "Emosi sekarang + kejadian lalu -> n’ait pas obtenu.",
        "speakText": "Je regrette sincèrement que votre équipe n’ait pas obtenu ce financement.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se soient trompés",
        "reading": "/sə swa tʁɔ̃.pe/",
        "meaning": "mereka telah keliru (jamak)",
        "mnemonic": "Verba refleksif selalu menggunakan bantu 'être' (soient) + penyesuaian jamak '-s'.",
        "speakText": "se soient trompés",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il est rare que ces deux journaux aient adopté la même position éditoriale.",
        "reading": "/ɛ.ta.dɔp.te/",
        "meaning": "Jarang terjadi kedua surat kabar itu mengambil sikap editorial yang serupa.",
        "mnemonic": "Subjek jamak 'journaux' -> aient adopté.",
        "speakText": "Il est rare que ces deux journaux aient adopté la même position éditoriale.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "n’ait pas reçu",
        "reading": "/nɛ pɑ ʁə.sy/",
        "meaning": "belum sempat menerima",
        "mnemonic": "Menyatakan penyesalan sopan bahwa penerima surat/paket belum mendapat kiriman hingga kini.",
        "speakText": "n’ait pas reçu",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "aient achevé",
        "reading": "/ɛ.taʃ.ve/",
        "meaning": "mereka telah menuntaskan",
        "mnemonic": "Sering muncul setelah 'jusqu’à ce que' atau 'à condition que' untuk tugas yang harus kelar dulu.",
        "speakText": "aient achevé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-001",
      "title": "Mengungkapkan Penyesalan & Keraguan Atas Tindakan yang Sudah Lewat",
      "formula": "Pemicu Subjektif + que + Subjek + [aie / aies / ait / sois / soit] + Participe Passé",
      "formulaReading": "/ʒə ʁə.ɡʁɛt kil nɛ pɑ py/",
      "explanation": "Saat mengekspresikan emosi, keraguan, atau syarat terhadap tindakan yang SUDAH selesai lebih awal dari momen sekarang, gabungkan kata bantu subjonctif dengan bentuk lampau.",
      "examples": [
        {
          "jp": "Je regrette sincèrement que votre équipe n’ait pas reçu le rapport à temps.",
          "reading": "/nɛ pɑ ʁə.sy/",
          "id": "Saya menyesal sekali tim Anda belum menerima laporannya tepat waktu."
        },
        {
          "jp": "Bien qu’il soit parti très tôt, il a tout de même manqué la correspondance.",
          "reading": "/bjɛ̃ kil swa paʁ.ti/",
          "id": "Meskipun dia sudah berangkat sangat pagi, dia tetap ketinggalan kereta sambungan."
        }
      ]
    }
  },
  "fr-b2-u2-kosakata-dasar": {
    "headline": "Mengenal Jarak Kritis di Berita Pers",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Teguran Sopan & Berita Belum Pasti' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "auriez dû",
        "reading": "/o.ʁje dy/",
        "meaning": "Anda seharusnya (dulu)",
        "mnemonic": "Bentuk paling sopan namun tegas untuk menegur kelalaian profesional: Vous auriez dû...",
        "speakText": "auriez dû",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "aurais pu",
        "reading": "/o.ʁɛ py/",
        "meaning": "sebenarnya saya bisa saja",
        "mnemonic": "Digunakan baik untuk menyesali pilihan yang terlewat maupun menegur rekan ('Tu aurais pu...').",
        "speakText": "aurais pu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aurait été signé",
        "reading": "/o.ʁɛ.te.te si.ɲe/",
        "meaning": "kabarnya telah ditandatangani",
        "mnemonic": "Khas wartawan koran/radio untuk melaporkan kabar perjanjian rahasia yang belum terkonfirmasi.",
        "speakText": "aurait été signé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vous auriez dû nous prévenir avant d’annuler cette conférence publique.",
        "reading": "/vu.zɔ.ʁje dy/",
        "meaning": "Seharusnya Anda memberitahu kami terlebih dulu sebelum membatalkan konferensi umum ini.",
        "mnemonic": "Teguran profesional lampau -> Vous auriez dû.",
        "speakText": "Vous auriez dû nous prévenir avant d’annuler cette conférence publique.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "seraient parvenus",
        "reading": "/sə.ʁɛ paʁ.və.ny/",
        "meaning": "mereka konon berhasil mencapai",
        "mnemonic": "Subjek jamak media memakai 'seraient' + persetujuan '-s' saat melaporkan kabar diplomatik.",
        "speakText": "seraient parvenus",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-002",
      "title": "Kritik Halus, Penyesalan Lampau & Berita Belum Terkonfirmasi",
      "formula": "Subjek + [aurais / serais] + Participe Passé  •  Selon / D’après + Berita Belum Pasti",
      "formulaReading": "/ty o.ʁɛ dy mə pʁev.niʁ/ • /il sə.ʁɛ paʁ.ti/",
      "explanation": "Gunakan conditionnel lampau untuk menyampaikan teguran halus ('Seharusnya Anda...', 'Bisa saja kamu...'), penyesalan diri, serta jarak kritis wartawan terhadap rumor atau berita belum terverifikasi.",
      "examples": [
        {
          "jp": "Vous auriez dû nous informer de cette annulation dès mardi matin.",
          "reading": "/vu.zɔ.ʁje dy/",
          "id": "Seharusnya Anda memberitahukan pembatalan ini sejak Selasa pagi (teguran sopan)."
        },
        {
          "jp": "Selon les premiers témoignages, l’accord aurait été signé secrètement hier.",
          "reading": "/lo.ʁɛ.te.te si.ɲe/",
          "id": "Menurut kesaksian awal, kesepakatan tersebut kabarnya ditandatangani diam-diam kemarin."
        }
      ]
    }
  },
  "fr-b2-u2-kosakata-konteks": {
    "headline": "Menyampaikan Kritik Tanpa Menyalahkan",
    "subtitle": "Perluas kosakata 'Teguran Sopan & Berita Belum Pasti' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "j’aurais tant aimé",
        "reading": "/ʒo.ʁɛ tɑ̃.tɛ.me/",
        "meaning": "betapa inginnya dulu saya",
        "mnemonic": "Ungkapan tulus penyesalan ketika tidak bisa menghadiri undangan penting.",
        "speakText": "j’aurais tant aimé",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "selon certaines sources",
        "reading": "/sə.lɔ̃ sɛʁ.tɛn suʁs/",
        "meaning": "menurut beberapa sumber",
        "mnemonic": "Pembuka standar artikel pers Prancis sebelum memakai kata kerja dugaan belum pasti.",
        "speakText": "selon certaines sources",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aurions voulu",
        "reading": "/o.ʁjɔ̃ vu.ly/",
        "meaning": "tadinya kami menginginkan",
        "mnemonic": "Menjelaskan niat baik tim di masa lalu yang terhalang kendala lapangan.",
        "speakText": "aurions voulu",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "D’après les premiers témoignages, le conducteur aurait perdu le contrôle.",
        "reading": "/o.ʁɛ pɛʁ.dy/",
        "meaning": "Menurut kesaksian awal, pengemudi itu diduga kehilangan kendali.",
        "mnemonic": "'D’après + saksi' -> warta dugaan 'aurait perdu'.",
        "speakText": "D’après les premiers témoignages, le conducteur aurait perdu le contrôle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se serait engagé",
        "reading": "/sə sə.ʁɛ.tɑ̃.ɡa.ʒe/",
        "meaning": "dia kabarnya telah berjanji / terjun",
        "mnemonic": "Refleksif dalam warta dugaan tetap memakai 'être' (serait) sebelum kata kerja lampau.",
        "speakText": "se serait engagé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-002",
      "title": "Kritik Halus, Penyesalan Lampau & Berita Belum Terkonfirmasi",
      "formula": "Subjek + [aurais / serais] + Participe Passé  •  Selon / D’après + Berita Belum Pasti",
      "formulaReading": "/ty o.ʁɛ dy mə pʁev.niʁ/ • /il sə.ʁɛ paʁ.ti/",
      "explanation": "Gunakan conditionnel lampau untuk menyampaikan teguran halus ('Seharusnya Anda...', 'Bisa saja kamu...'), penyesalan diri, serta jarak kritis wartawan terhadap rumor atau berita belum terverifikasi.",
      "examples": [
        {
          "jp": "Vous auriez dû nous informer de cette annulation dès mardi matin.",
          "reading": "/vu.zɔ.ʁje dy/",
          "id": "Seharusnya Anda memberitahukan pembatalan ini sejak Selasa pagi (teguran sopan)."
        },
        {
          "jp": "Selon les premiers témoignages, l’accord aurait été signé secrètement hier.",
          "reading": "/lo.ʁɛ.te.te si.ɲe/",
          "id": "Menurut kesaksian awal, kesepakatan tersebut kabarnya ditandatangani diam-diam kemarin."
        }
      ]
    }
  },
  "fr-b2-u2-pola-utama": {
    "headline": "Memasang Modal Lampau Untuk Teguran",
    "subtitle": "Pahami rumus GP-FR-B2-002 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Avec plus de coordination, l’équipe aurait évité ce retard coûteux.",
        "reading": "/o.ʁɛ.te.vi.te/",
        "meaning": "Dengan koordinasi yang lebih baik, tim tentu sudah menghindari keterlambatan mahal ini.",
        "mnemonic": "'Avec...' mengganti 'Si il y avait eu' -> aurait évité.",
        "speakText": "Avec plus de coordination, l’équipe aurait évité ce retard coûteux.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Selon ce journal économique, trois usines auraient déjà fermé leurs portes.",
        "reading": "/o.ʁɛ de.ʒa fɛʁ.me/",
        "meaning": "Menurut surat kabar ekonomi ini, tiga pabrik kabarnya sudah menutup operasinya.",
        "mnemonic": "Fakta belum terverifikasi di media -> auraient déjà fermé.",
        "speakText": "Selon ce journal économique, trois usines auraient déjà fermé leurs portes.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "auriez dû",
        "reading": "/o.ʁje dy/",
        "meaning": "Anda seharusnya (dulu)",
        "mnemonic": "Bentuk paling sopan namun tegas untuk menegur kelalaian profesional: Vous auriez dû...",
        "speakText": "auriez dû",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "aurait été signé",
        "reading": "/o.ʁɛ.te.te si.ɲe/",
        "meaning": "kabarnya telah ditandatangani",
        "mnemonic": "Khas wartawan koran/radio untuk melaporkan kabar perjanjian rahasia yang belum terkonfirmasi.",
        "speakText": "aurait été signé",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-002",
      "title": "Kritik Halus, Penyesalan Lampau & Berita Belum Terkonfirmasi",
      "formula": "Subjek + [aurais / serais] + Participe Passé  •  Selon / D’après + Berita Belum Pasti",
      "formulaReading": "/ty o.ʁɛ dy mə pʁev.niʁ/ • /il sə.ʁɛ paʁ.ti/",
      "explanation": "Gunakan conditionnel lampau untuk menyampaikan teguran halus ('Seharusnya Anda...', 'Bisa saja kamu...'), penyesalan diri, serta jarak kritis wartawan terhadap rumor atau berita belum terverifikasi.",
      "examples": [
        {
          "jp": "Vous auriez dû nous informer de cette annulation dès mardi matin.",
          "reading": "/vu.zɔ.ʁje dy/",
          "id": "Seharusnya Anda memberitahukan pembatalan ini sejak Selasa pagi (teguran sopan)."
        },
        {
          "jp": "Selon les premiers témoignages, l’accord aurait été signé secrètement hier.",
          "reading": "/lo.ʁɛ.te.te si.ɲe/",
          "id": "Menurut kesaksian awal, kesepakatan tersebut kabarnya ditandatangani diam-diam kemarin."
        }
      ]
    }
  },
  "fr-b2-u2-pola-terapan": {
    "headline": "Membaca Kabar Politik Belum Terbukti",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-002 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Tu n’aurais pas pu relire ton courriel avant de l’envoyer ?",
        "reading": "/ty no.ʁɛ pɑ py/",
        "meaning": "Tidak bisakah kamu tadi membaca ulang emailmu sebelum mengirimkannya?",
        "mnemonic": "Teguran halus negatif -> n’aurais pas pu.",
        "speakText": "Tu n’aurais pas pu relire ton courriel avant de l’envoyer ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Sans votre soutien rapide, ces archives historiques auraient disparu à jamais.",
        "reading": "/o.ʁɛ dis.pa.ʁy/",
        "meaning": "Tanpa dukungan cepat Anda, arsip bersejarah ini tentu telah lenyap selamanya.",
        "mnemonic": "'Sans...' menandai syarat tak nyata lampau -> auraient disparu.",
        "speakText": "Sans votre soutien rapide, ces archives historiques auraient disparu à jamais.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "aurais pu",
        "reading": "/o.ʁɛ py/",
        "meaning": "sebenarnya saya bisa saja",
        "mnemonic": "Digunakan baik untuk menyesali pilihan yang terlewat maupun menegur rekan ('Tu aurais pu...').",
        "speakText": "aurais pu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "selon certaines sources",
        "reading": "/sə.lɔ̃ sɛʁ.tɛn suʁs/",
        "meaning": "menurut beberapa sumber",
        "mnemonic": "Pembuka standar artikel pers Prancis sebelum memakai kata kerja dugaan belum pasti.",
        "speakText": "selon certaines sources",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-002",
      "title": "Kritik Halus, Penyesalan Lampau & Berita Belum Terkonfirmasi",
      "formula": "Subjek + [aurais / serais] + Participe Passé  •  Selon / D’après + Berita Belum Pasti",
      "formulaReading": "/ty o.ʁɛ dy mə pʁev.niʁ/ • /il sə.ʁɛ paʁ.ti/",
      "explanation": "Gunakan conditionnel lampau untuk menyampaikan teguran halus ('Seharusnya Anda...', 'Bisa saja kamu...'), penyesalan diri, serta jarak kritis wartawan terhadap rumor atau berita belum terverifikasi.",
      "examples": [
        {
          "jp": "Vous auriez dû nous informer de cette annulation dès mardi matin.",
          "reading": "/vu.zɔ.ʁje dy/",
          "id": "Seharusnya Anda memberitahukan pembatalan ini sejak Selasa pagi (teguran sopan)."
        },
        {
          "jp": "Selon les premiers témoignages, l’accord aurait été signé secrètement hier.",
          "reading": "/lo.ʁɛ.te.te si.ɲe/",
          "id": "Menurut kesaksian awal, kesepakatan tersebut kabarnya ditandatangani diam-diam kemarin."
        }
      ]
    }
  },
  "fr-b2-u2-dengar-baca": {
    "headline": "Mengungkap Penyesalan Masa Sekolah",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Vous auriez dû nous prévenir avant d’annuler cette conférence publique.",
        "reading": "/vu.zɔ.ʁje dy/",
        "meaning": "Seharusnya Anda memberitahu kami terlebih dulu sebelum membatalkan konferensi umum ini.",
        "mnemonic": "Teguran profesional lampau -> Vous auriez dû.",
        "speakText": "Vous auriez dû nous prévenir avant d’annuler cette conférence publique.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "aurait été signé",
        "reading": "/o.ʁɛ.te.te si.ɲe/",
        "meaning": "kabarnya telah ditandatangani",
        "mnemonic": "Khas wartawan koran/radio untuk melaporkan kabar perjanjian rahasia yang belum terkonfirmasi.",
        "speakText": "aurait été signé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "j’aurais tant aimé",
        "reading": "/ʒo.ʁɛ tɑ̃.tɛ.me/",
        "meaning": "betapa inginnya dulu saya",
        "mnemonic": "Ungkapan tulus penyesalan ketika tidak bisa menghadiri undangan penting.",
        "speakText": "j’aurais tant aimé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "aurais pu",
        "reading": "/o.ʁɛ py/",
        "meaning": "sebenarnya saya bisa saja",
        "mnemonic": "Digunakan baik untuk menyesali pilihan yang terlewat maupun menegur rekan ('Tu aurais pu...').",
        "speakText": "aurais pu",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se serait engagé",
        "reading": "/sə sə.ʁɛ.tɑ̃.ɡa.ʒe/",
        "meaning": "dia kabarnya telah berjanji / terjun",
        "mnemonic": "Refleksif dalam warta dugaan tetap memakai 'être' (serait) sebelum kata kerja lampau.",
        "speakText": "se serait engagé",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-002",
      "title": "Kritik Halus, Penyesalan Lampau & Berita Belum Terkonfirmasi",
      "formula": "Subjek + [aurais / serais] + Participe Passé  •  Selon / D’après + Berita Belum Pasti",
      "formulaReading": "/ty o.ʁɛ dy mə pʁev.niʁ/ • /il sə.ʁɛ paʁ.ti/",
      "explanation": "Gunakan conditionnel lampau untuk menyampaikan teguran halus ('Seharusnya Anda...', 'Bisa saja kamu...'), penyesalan diri, serta jarak kritis wartawan terhadap rumor atau berita belum terverifikasi.",
      "examples": [
        {
          "jp": "Vous auriez dû nous informer de cette annulation dès mardi matin.",
          "reading": "/vu.zɔ.ʁje dy/",
          "id": "Seharusnya Anda memberitahukan pembatalan ini sejak Selasa pagi (teguran sopan)."
        },
        {
          "jp": "Selon les premiers témoignages, l’accord aurait été signé secrètement hier.",
          "reading": "/lo.ʁɛ.te.te si.ɲe/",
          "id": "Menurut kesaksian awal, kesepakatan tersebut kabarnya ditandatangani diam-diam kemarin."
        }
      ]
    }
  },
  "fr-b2-u2-bicara-rakit": {
    "headline": "Membalas Keluhan Pelanggan Dengan Taktis",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Teguran Sopan & Berita Belum Pasti'.",
    "items": [
      {
        "symbol": "Vous auriez dû nous prévenir avant d’annuler cette conférence publique.",
        "reading": "/vu.zɔ.ʁje dy/",
        "meaning": "Seharusnya Anda memberitahu kami terlebih dulu sebelum membatalkan konferensi umum ini.",
        "mnemonic": "Teguran profesional lampau -> Vous auriez dû.",
        "speakText": "Vous auriez dû nous prévenir avant d’annuler cette conférence publique.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "seraient parvenus",
        "reading": "/sə.ʁɛ paʁ.və.ny/",
        "meaning": "mereka konon berhasil mencapai",
        "mnemonic": "Subjek jamak media memakai 'seraient' + persetujuan '-s' saat melaporkan kabar diplomatik.",
        "speakText": "seraient parvenus",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Sans votre soutien rapide, ces archives historiques auraient disparu à jamais.",
        "reading": "/o.ʁɛ dis.pa.ʁy/",
        "meaning": "Tanpa dukungan cepat Anda, arsip bersejarah ini tentu telah lenyap selamanya.",
        "mnemonic": "'Sans...' menandai syarat tak nyata lampau -> auraient disparu.",
        "speakText": "Sans votre soutien rapide, ces archives historiques auraient disparu à jamais.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "auriez dû",
        "reading": "/o.ʁje dy/",
        "meaning": "Anda seharusnya (dulu)",
        "mnemonic": "Bentuk paling sopan namun tegas untuk menegur kelalaian profesional: Vous auriez dû...",
        "speakText": "auriez dû",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "aurions voulu",
        "reading": "/o.ʁjɔ̃ vu.ly/",
        "meaning": "tadinya kami menginginkan",
        "mnemonic": "Menjelaskan niat baik tim di masa lalu yang terhalang kendala lapangan.",
        "speakText": "aurions voulu",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-002",
      "title": "Kritik Halus, Penyesalan Lampau & Berita Belum Terkonfirmasi",
      "formula": "Subjek + [aurais / serais] + Participe Passé  •  Selon / D’après + Berita Belum Pasti",
      "formulaReading": "/ty o.ʁɛ dy mə pʁev.niʁ/ • /il sə.ʁɛ paʁ.ti/",
      "explanation": "Gunakan conditionnel lampau untuk menyampaikan teguran halus ('Seharusnya Anda...', 'Bisa saja kamu...'), penyesalan diri, serta jarak kritis wartawan terhadap rumor atau berita belum terverifikasi.",
      "examples": [
        {
          "jp": "Vous auriez dû nous informer de cette annulation dès mardi matin.",
          "reading": "/vu.zɔ.ʁje dy/",
          "id": "Seharusnya Anda memberitahukan pembatalan ini sejak Selasa pagi (teguran sopan)."
        },
        {
          "jp": "Selon les premiers témoignages, l’accord aurait été signé secrètement hier.",
          "reading": "/lo.ʁɛ.te.te si.ɲe/",
          "id": "Menurut kesaksian awal, kesepakatan tersebut kabarnya ditandatangani diam-diam kemarin."
        }
      ]
    }
  },
  "fr-b2-u3-kosakata-dasar": {
    "headline": "Mengenal Rujukan Gagasan Tanpa Nomina",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merujuk Ide & Preposisi Majemuk' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "ce dont",
        "reading": "/sə dɔ̃/",
        "meaning": "hal apa yang (berkaitan dengan 'de')",
        "mnemonic": "Gantikan pengulangan kata kerja berpreposisi 'de' (parler de, avoir besoin de, rêver de).",
        "speakText": "ce dont",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ce à quoi",
        "reading": "/sə a kwa/",
        "meaning": "apa yang (kepadanya / berpasangan 'à')",
        "mnemonic": "Wajib saat merujuk gagasan umum yang diikuti verba 'penser à', 'tenir à', 's’attendre à'.",
        "speakText": "ce à quoi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "au sujet duquel",
        "reading": "/o sy.ʒɛ dy.kɛl/",
        "meaning": "mengenai hal mana (maskulin)",
        "mnemonic": "Gabungkan 'au sujet de' dengan benda maskulin tunggal di depan melalui 'duquel'.",
        "speakText": "au sujet duquel",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce dont les salariés ont le plus besoin, c’est d’une vraie reconnaissance.",
        "reading": "/sə dɔ̃ le sa.la.ʁje/",
        "meaning": "Hal yang paling dibutuhkan para pekerja adalah pengakuan nyata.",
        "mnemonic": "Pasangan 'avoir besoin DE' -> Ce dont.",
        "speakText": "Ce dont les salariés ont le plus besoin, c’est d’une vraie reconnaissance.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "près de laquelle",
        "reading": "/pʁɛ də la.kɛl/",
        "meaning": "di dekat tempat mana (feminin)",
        "mnemonic": "Karena 'près de' frasa dua kata dan bendanya feminin ('la gare / la place'), pakai 'de laquelle'.",
        "speakText": "près de laquelle",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-003",
      "title": "Merujuk Ide Abstrak & Preposisi Majemuk (ce dont, ce à quoi, duquel)",
      "formula": "ce qui / ce que / ce dont / ce à quoi  •  à propos duquel / en face de laquelle",
      "formulaReading": "/sə dɔ̃ ʒə paʁl/ • /sə a kwa ʒə pɑ̃s/",
      "explanation": "Perluas jangkauan penghubung B2 agar mampu merangkai konsep abstrak tanpa menyebut kata benda berulang serta menavigasi frasa preposisi tiga kata (à côté de, au sujet de).",
      "examples": [
        {
          "jp": "Ce dont les citoyens ont le plus besoin, c’est d’une écoute sincère.",
          "reading": "/sə dɔ̃ le si.twa.jɛ̃/",
          "id": "Apa yang paling dibutuhkan warga adalah kemauan mendengarkan yang tulus."
        },
        {
          "jp": "Voici la réforme à propos de laquelle les experts débattent ce soir.",
          "reading": "/a pʁɔ.po də la.kɛl/",
          "id": "Inilah reformasi yang menjadi topik perdebatan para ahli malam ini."
        }
      ]
    }
  },
  "fr-b2-u3-kosakata-konteks": {
    "headline": "Membedakan Pasangan Verba À dan De",
    "subtitle": "Perluas kosakata 'Merujuk Ide & Preposisi Majemuk' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "en face duquel",
        "reading": "/ɑ̃ fas dy.kɛl/",
        "meaning": "di seberang bangunan mana (maskulin)",
        "mnemonic": "Preposisi lokasi majemuk 'en face de' menuntut 'duquel / de laquelle / desquels'.",
        "speakText": "en face duquel",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "grâce auquel",
        "reading": "/ɡʁɑs o.kɛl/",
        "meaning": "berkat sarana mana (maskulin)",
        "mnemonic": "'grâce à' bergabung dengan maskulin tunggal menjadi 'auquel' (jamak 'auxquels').",
        "speakText": "grâce auquel",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à propos desquelles",
        "reading": "/a pʁɔ.po de.kɛl/",
        "meaning": "tentang hal-hal mana (feminin jamak)",
        "mnemonic": "Selaraskan akhiran '-quelles' dengan nomina feminin jamak seperti 'les mesures / les lois'.",
        "speakText": "à propos desquelles",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici la directive européenne au sujet de laquelle les experts débattent.",
        "reading": "/o sy.ʒɛ də la.kɛl/",
        "meaning": "Inilah aturan Eropa yang mengenai isinya para pakar sedang berdebat.",
        "mnemonic": "Preposisi majemuk 'au sujet de' + féminin -> de laquelle.",
        "speakText": "Voici la directive européenne au sujet de laquelle les experts débattent.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "d’après lequel",
        "reading": "/da.pʁɛ lə.kɛl/",
        "meaning": "yang menurut dokumen itu",
        "mnemonic": "Rujukan sangat rapi di teks argumentatif B2 saat mengutip laporan atau undang-undang.",
        "speakText": "d’après lequel",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-003",
      "title": "Merujuk Ide Abstrak & Preposisi Majemuk (ce dont, ce à quoi, duquel)",
      "formula": "ce qui / ce que / ce dont / ce à quoi  •  à propos duquel / en face de laquelle",
      "formulaReading": "/sə dɔ̃ ʒə paʁl/ • /sə a kwa ʒə pɑ̃s/",
      "explanation": "Perluas jangkauan penghubung B2 agar mampu merangkai konsep abstrak tanpa menyebut kata benda berulang serta menavigasi frasa preposisi tiga kata (à côté de, au sujet de).",
      "examples": [
        {
          "jp": "Ce dont les citoyens ont le plus besoin, c’est d’une écoute sincère.",
          "reading": "/sə dɔ̃ le si.twa.jɛ̃/",
          "id": "Apa yang paling dibutuhkan warga adalah kemauan mendengarkan yang tulus."
        },
        {
          "jp": "Voici la réforme à propos de laquelle les experts débattent ce soir.",
          "reading": "/a pʁɔ.po də la.kɛl/",
          "id": "Inilah reformasi yang menjadi topik perdebatan para ahli malam ini."
        }
      ]
    }
  },
  "fr-b2-u3-pola-utama": {
    "headline": "Merangkai Lokasi di Balik Preposisi",
    "subtitle": "Pahami rumus GP-FR-B2-003 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Personne n’avait prévu ce à quoi cette décision allait finalement conduire.",
        "reading": "/sə a kwa/",
        "meaning": "Tak seorang pun memperkirakan ke arah mana keputusan tersebut akhirnya membawa situasi.",
        "mnemonic": "Verba 'conduire à' memanggil ce à quoi.",
        "speakText": "Personne n’avait prévu ce à quoi cette décision allait finalement conduire.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le pont au-dessous duquel passe le fleuve date du dix-huitième siècle.",
        "reading": "/o.də.su dy.kɛl/",
        "meaning": "Jembatan yang di bawahnya mengalir sungai tersebut berasal dari abad kedelapan belas.",
        "mnemonic": "Masculin singulier + 'au-dessous de' -> duquel.",
        "speakText": "Le pont au-dessous duquel passe le fleuve date du dix-huitième siècle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce dont",
        "reading": "/sə dɔ̃/",
        "meaning": "hal apa yang (berkaitan dengan 'de')",
        "mnemonic": "Gantikan pengulangan kata kerja berpreposisi 'de' (parler de, avoir besoin de, rêver de).",
        "speakText": "ce dont",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "au sujet duquel",
        "reading": "/o sy.ʒɛ dy.kɛl/",
        "meaning": "mengenai hal mana (maskulin)",
        "mnemonic": "Gabungkan 'au sujet de' dengan benda maskulin tunggal di depan melalui 'duquel'.",
        "speakText": "au sujet duquel",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-003",
      "title": "Merujuk Ide Abstrak & Preposisi Majemuk (ce dont, ce à quoi, duquel)",
      "formula": "ce qui / ce que / ce dont / ce à quoi  •  à propos duquel / en face de laquelle",
      "formulaReading": "/sə dɔ̃ ʒə paʁl/ • /sə a kwa ʒə pɑ̃s/",
      "explanation": "Perluas jangkauan penghubung B2 agar mampu merangkai konsep abstrak tanpa menyebut kata benda berulang serta menavigasi frasa preposisi tiga kata (à côté de, au sujet de).",
      "examples": [
        {
          "jp": "Ce dont les citoyens ont le plus besoin, c’est d’une écoute sincère.",
          "reading": "/sə dɔ̃ le si.twa.jɛ̃/",
          "id": "Apa yang paling dibutuhkan warga adalah kemauan mendengarkan yang tulus."
        },
        {
          "jp": "Voici la réforme à propos de laquelle les experts débattent ce soir.",
          "reading": "/a pʁɔ.po də la.kɛl/",
          "id": "Inilah reformasi yang menjadi topik perdebatan para ahli malam ini."
        }
      ]
    }
  },
  "fr-b2-u3-pola-terapan": {
    "headline": "Menyusun Sorotan Awal Paragraf Esai",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-003 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Tout ce qui compte désormais, c’est de protéger durablement la nappe phréatique.",
        "reading": "/tu sə ki kɔ̃t/",
        "meaning": "Segala hal yang penting mulai sekarang adalah melindungi cadangan air tanah secara berkelanjutan.",
        "mnemonic": "Posisi subjek kata kerja -> Ce qui.",
        "speakText": "Tout ce qui compte désormais, c’est de protéger durablement la nappe phréatique.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "La médiathèque en face de laquelle j’étudie fermera durant tout le mois d’août.",
        "reading": "/ɑ̃ fas də la.kɛl/",
        "meaning": "Perpustakaan media yang di seberangnya saya belajar akan tutup sepanjang bulan Agustus.",
        "mnemonic": "Féminin + 'en face de' -> en face de laquelle.",
        "speakText": "La médiathèque en face de laquelle j’étudie fermera durant tout le mois d’août.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce à quoi",
        "reading": "/sə a kwa/",
        "meaning": "apa yang (kepadanya / berpasangan 'à')",
        "mnemonic": "Wajib saat merujuk gagasan umum yang diikuti verba 'penser à', 'tenir à', 's’attendre à'.",
        "speakText": "ce à quoi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "grâce auquel",
        "reading": "/ɡʁɑs o.kɛl/",
        "meaning": "berkat sarana mana (maskulin)",
        "mnemonic": "'grâce à' bergabung dengan maskulin tunggal menjadi 'auquel' (jamak 'auxquels').",
        "speakText": "grâce auquel",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-003",
      "title": "Merujuk Ide Abstrak & Preposisi Majemuk (ce dont, ce à quoi, duquel)",
      "formula": "ce qui / ce que / ce dont / ce à quoi  •  à propos duquel / en face de laquelle",
      "formulaReading": "/sə dɔ̃ ʒə paʁl/ • /sə a kwa ʒə pɑ̃s/",
      "explanation": "Perluas jangkauan penghubung B2 agar mampu merangkai konsep abstrak tanpa menyebut kata benda berulang serta menavigasi frasa preposisi tiga kata (à côté de, au sujet de).",
      "examples": [
        {
          "jp": "Ce dont les citoyens ont le plus besoin, c’est d’une écoute sincère.",
          "reading": "/sə dɔ̃ le si.twa.jɛ̃/",
          "id": "Apa yang paling dibutuhkan warga adalah kemauan mendengarkan yang tulus."
        },
        {
          "jp": "Voici la réforme à propos de laquelle les experts débattent ce soir.",
          "reading": "/a pʁɔ.po də la.kɛl/",
          "id": "Inilah reformasi yang menjadi topik perdebatan para ahli malam ini."
        }
      ]
    }
  },
  "fr-b2-u3-dengar-baca": {
    "headline": "Memilih Duquel atau De Laquelle",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce dont les salariés ont le plus besoin, c’est d’une vraie reconnaissance.",
        "reading": "/sə dɔ̃ le sa.la.ʁje/",
        "meaning": "Hal yang paling dibutuhkan para pekerja adalah pengakuan nyata.",
        "mnemonic": "Pasangan 'avoir besoin DE' -> Ce dont.",
        "speakText": "Ce dont les salariés ont le plus besoin, c’est d’une vraie reconnaissance.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au sujet duquel",
        "reading": "/o sy.ʒɛ dy.kɛl/",
        "meaning": "mengenai hal mana (maskulin)",
        "mnemonic": "Gabungkan 'au sujet de' dengan benda maskulin tunggal di depan melalui 'duquel'.",
        "speakText": "au sujet duquel",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en face duquel",
        "reading": "/ɑ̃ fas dy.kɛl/",
        "meaning": "di seberang bangunan mana (maskulin)",
        "mnemonic": "Preposisi lokasi majemuk 'en face de' menuntut 'duquel / de laquelle / desquels'.",
        "speakText": "en face duquel",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "ce à quoi",
        "reading": "/sə a kwa/",
        "meaning": "apa yang (kepadanya / berpasangan 'à')",
        "mnemonic": "Wajib saat merujuk gagasan umum yang diikuti verba 'penser à', 'tenir à', 's’attendre à'.",
        "speakText": "ce à quoi",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "d’après lequel",
        "reading": "/da.pʁɛ lə.kɛl/",
        "meaning": "yang menurut dokumen itu",
        "mnemonic": "Rujukan sangat rapi di teks argumentatif B2 saat mengutip laporan atau undang-undang.",
        "speakText": "d’après lequel",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-003",
      "title": "Merujuk Ide Abstrak & Preposisi Majemuk (ce dont, ce à quoi, duquel)",
      "formula": "ce qui / ce que / ce dont / ce à quoi  •  à propos duquel / en face de laquelle",
      "formulaReading": "/sə dɔ̃ ʒə paʁl/ • /sə a kwa ʒə pɑ̃s/",
      "explanation": "Perluas jangkauan penghubung B2 agar mampu merangkai konsep abstrak tanpa menyebut kata benda berulang serta menavigasi frasa preposisi tiga kata (à côté de, au sujet de).",
      "examples": [
        {
          "jp": "Ce dont les citoyens ont le plus besoin, c’est d’une écoute sincère.",
          "reading": "/sə dɔ̃ le si.twa.jɛ̃/",
          "id": "Apa yang paling dibutuhkan warga adalah kemauan mendengarkan yang tulus."
        },
        {
          "jp": "Voici la réforme à propos de laquelle les experts débattent ce soir.",
          "reading": "/a pʁɔ.po də la.kɛl/",
          "id": "Inilah reformasi yang menjadi topik perdebatan para ahli malam ini."
        }
      ]
    }
  },
  "fr-b2-u3-bicara-rakit": {
    "headline": "Menulis Ulasan Kebijakan Publik Tepat",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merujuk Ide & Preposisi Majemuk'.",
    "items": [
      {
        "symbol": "Ce dont les salariés ont le plus besoin, c’est d’une vraie reconnaissance.",
        "reading": "/sə dɔ̃ le sa.la.ʁje/",
        "meaning": "Hal yang paling dibutuhkan para pekerja adalah pengakuan nyata.",
        "mnemonic": "Pasangan 'avoir besoin DE' -> Ce dont.",
        "speakText": "Ce dont les salariés ont le plus besoin, c’est d’une vraie reconnaissance.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "près de laquelle",
        "reading": "/pʁɛ də la.kɛl/",
        "meaning": "di dekat tempat mana (feminin)",
        "mnemonic": "Karena 'près de' frasa dua kata dan bendanya feminin ('la gare / la place'), pakai 'de laquelle'.",
        "speakText": "près de laquelle",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "La médiathèque en face de laquelle j’étudie fermera durant tout le mois d’août.",
        "reading": "/ɑ̃ fas də la.kɛl/",
        "meaning": "Perpustakaan media yang di seberangnya saya belajar akan tutup sepanjang bulan Agustus.",
        "mnemonic": "Féminin + 'en face de' -> en face de laquelle.",
        "speakText": "La médiathèque en face de laquelle j’étudie fermera durant tout le mois d’août.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ce dont",
        "reading": "/sə dɔ̃/",
        "meaning": "hal apa yang (berkaitan dengan 'de')",
        "mnemonic": "Gantikan pengulangan kata kerja berpreposisi 'de' (parler de, avoir besoin de, rêver de).",
        "speakText": "ce dont",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à propos desquelles",
        "reading": "/a pʁɔ.po de.kɛl/",
        "meaning": "tentang hal-hal mana (feminin jamak)",
        "mnemonic": "Selaraskan akhiran '-quelles' dengan nomina feminin jamak seperti 'les mesures / les lois'.",
        "speakText": "à propos desquelles",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-003",
      "title": "Merujuk Ide Abstrak & Preposisi Majemuk (ce dont, ce à quoi, duquel)",
      "formula": "ce qui / ce que / ce dont / ce à quoi  •  à propos duquel / en face de laquelle",
      "formulaReading": "/sə dɔ̃ ʒə paʁl/ • /sə a kwa ʒə pɑ̃s/",
      "explanation": "Perluas jangkauan penghubung B2 agar mampu merangkai konsep abstrak tanpa menyebut kata benda berulang serta menavigasi frasa preposisi tiga kata (à côté de, au sujet de).",
      "examples": [
        {
          "jp": "Ce dont les citoyens ont le plus besoin, c’est d’une écoute sincère.",
          "reading": "/sə dɔ̃ le si.twa.jɛ̃/",
          "id": "Apa yang paling dibutuhkan warga adalah kemauan mendengarkan yang tulus."
        },
        {
          "jp": "Voici la réforme à propos de laquelle les experts débattent ce soir.",
          "reading": "/a pʁɔ.po də la.kɛl/",
          "id": "Inilah reformasi yang menjadi topik perdebatan para ahli malam ini."
        }
      ]
    }
  },
  "fr-b2-u4-kosakata-dasar": {
    "headline": "Memahami Pengecualian Akhir Acara",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menetapkan Syarat, Tujuan & Akibat' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "à moins qu’il ne pleuve",
        "reading": "/a mwɛ̃ kil nə plœv/",
        "meaning": "kecuali apabila hujan turun",
        "mnemonic": "'ne' di sini murni penanda gaya tulis resmi (bukan kalimat negatif!) setelah 'à moins que'.",
        "speakText": "à moins qu’il ne pleuve",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pourvu que",
        "reading": "/puʁ.vy kə/",
        "meaning": "asalkan saja / semoga saja",
        "mnemonic": "Mengungkap syarat penuh harapan di masa depan dan selalu diikuti modus subjektif.",
        "speakText": "pourvu que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "de sorte que chacun puisse",
        "reading": "/də sɔʁt kə ... pɥis/",
        "meaning": "sedemikian rupa supaya tiap orang bisa",
        "mnemonic": "'de sorte que' + subjonctif ('puisse') berarti merancang sesuatu demi sebuah TUJUAN.",
        "speakText": "de sorte que chacun puisse",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "La réunion aura lieu dans la cour, à moins qu’un orage n’éclate vers midi.",
        "reading": "/a mwɛ̃ kœ̃.nɔ.ʁaʒ/",
        "meaning": "Rapat akan berlangsung di halaman, kecuali apabila badai petir pecah sekitar tengah hari.",
        "mnemonic": "Pengecualian resmi memakai à moins que + ne + subjonctif.",
        "speakText": "La réunion aura lieu dans la cour, à moins qu’un orage n’éclate vers midi.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "si bien que",
        "reading": "/si bjɛ̃ kə/",
        "meaning": "sehingga akibat nyatanya",
        "mnemonic": "Berbeda dari tujuan: 'si bien que' + indikatif melaporkan hasil FAKTUAL yang telah terjadi.",
        "speakText": "si bien que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-004",
      "title": "Mengungkapkan Syarat Negatif, Tujuan & Akibat Terukur",
      "formula": "à moins que (+ ne + Subj.)  •  pourvu que (+ Subj.)  •  de sorte que (+ Subj. Tujuan vs Ind. Akibat)",
      "formulaReading": "/a mwɛ̃ kil nə plœv/ • /də sɔʁt kə/",
      "explanation": "Tingkatkan ketajaman logika argumen B2 memakai penghubung tingkat lanjut seperti kecuali jika (à moins que), sehingga berakibat (de sorte que), dan asalkan (pourvu que).",
      "examples": [
        {
          "jp": "La cérémonie se tiendra dans la cour, à moins qu’il ne pleuve.",
          "reading": "/a mwɛ̃ kil nə plœv/",
          "id": "Upacara berlangsung di halaman, kecuali apabila hujan turun."
        },
        {
          "jp": "Il a organisé l’horaire de sorte que chacun puisse s’exprimer librement.",
          "reading": "/də sɔʁt kə ʃa.kœ̃ pɥis/",
          "id": "Dia mengatur jadwal sedemikian rupa supaya tiap orang bisa berbicara bebas."
        }
      ]
    }
  },
  "fr-b2-u4-kosakata-konteks": {
    "headline": "Memasang Harapan dengan Asalkan",
    "subtitle": "Perluas kosakata 'Menetapkan Syarat, Tujuan & Akibat' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "quoique",
        "reading": "/kwak/",
        "meaning": "walaupun / meskipun (satu kata)",
        "mnemonic": "Sinonim 'bien que', ditulis satu kata menyatu 'quoique' (+ subjonctif), beda dari 'quoi que'.",
        "speakText": "quoique",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "sans qu’on s’en aperçoive",
        "reading": "/sɑ̃ kɔ̃ sɑ̃.na.pɛʁ.swav/",
        "meaning": "tanpa ada yang menyadarinya",
        "mnemonic": "'sans que' menghubungkan peristiwa lain yang tidak terjadi menyertai kejadian utama.",
        "speakText": "sans qu’on s’en aperçoive",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "jusqu’à ce que",
        "reading": "/ʒys.ka sə kə/",
        "meaning": "hingga saatnya nanti",
        "mnemonic": "Menetapkan batas waktu berhentinya sebuah aksi di masa depan atau lampau (+ subjonctif).",
        "speakText": "jusqu’à ce que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Nous avons balisé tout le sentier de sorte que personne ne s’égare.",
        "reading": "/də sɔʁt kə pɛʁ.sɔn/",
        "meaning": "Kami sudah memasang penanda di seluruh jalur supaya tidak seorang pun tersesat.",
        "mnemonic": "Tujuan desain aturan -> de sorte que + subjonctif.",
        "speakText": "Nous avons balisé tout le sentier de sorte que personne ne s’égare.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pour peu que",
        "reading": "/puʁ pø kə/",
        "meaning": "asal mau sedikit saja",
        "mnemonic": "Nuansa elegan DELF B2: menyatakan syarat ringan sudah cukup memicu hasil positif.",
        "speakText": "pour peu que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-004",
      "title": "Mengungkapkan Syarat Negatif, Tujuan & Akibat Terukur",
      "formula": "à moins que (+ ne + Subj.)  •  pourvu que (+ Subj.)  •  de sorte que (+ Subj. Tujuan vs Ind. Akibat)",
      "formulaReading": "/a mwɛ̃ kil nə plœv/ • /də sɔʁt kə/",
      "explanation": "Tingkatkan ketajaman logika argumen B2 memakai penghubung tingkat lanjut seperti kecuali jika (à moins que), sehingga berakibat (de sorte que), dan asalkan (pourvu que).",
      "examples": [
        {
          "jp": "La cérémonie se tiendra dans la cour, à moins qu’il ne pleuve.",
          "reading": "/a mwɛ̃ kil nə plœv/",
          "id": "Upacara berlangsung di halaman, kecuali apabila hujan turun."
        },
        {
          "jp": "Il a organisé l’horaire de sorte que chacun puisse s’exprimer librement.",
          "reading": "/də sɔʁt kə ʃa.kœ̃ pɥis/",
          "id": "Dia mengatur jadwal sedemikian rupa supaya tiap orang bisa berbicara bebas."
        }
      ]
    }
  },
  "fr-b2-u4-pola-utama": {
    "headline": "Membedakan Tujuan & Hasil Nyata",
    "subtitle": "Pahami rumus GP-FR-B2-004 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "La passerelle a été réparée vite, si bien que les piétons traversent déjà.",
        "reading": "/si bjɛ̃ kə le pje.tɔ̃/",
        "meaning": "Jembatan penyebrangan diperbaiki cepat sehingga para pejalan kaki sudah melintas.",
        "mnemonic": "Hasil faktual nyata -> si bien que.",
        "speakText": "La passerelle a été réparée vite, si bien que les piétons traversent déjà.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Quoique cet essai soit parfois exigeant, sa thèse reste remarquablement claire.",
        "reading": "/kwak sə.tɛ.sɛ swa/",
        "meaning": "Meskipun esai ini terkadang menuntut konsentrasi tinggi, tesisnya tetap luar biasa jernih.",
        "mnemonic": "Konsesi satu kata sebelum subjonctif -> Quoique.",
        "speakText": "Quoique cet essai soit parfois exigeant, sa thèse reste remarquablement claire.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à moins qu’il ne pleuve",
        "reading": "/a mwɛ̃ kil nə plœv/",
        "meaning": "kecuali apabila hujan turun",
        "mnemonic": "'ne' di sini murni penanda gaya tulis resmi (bukan kalimat negatif!) setelah 'à moins que'.",
        "speakText": "à moins qu’il ne pleuve",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "de sorte que chacun puisse",
        "reading": "/də sɔʁt kə ... pɥis/",
        "meaning": "sedemikian rupa supaya tiap orang bisa",
        "mnemonic": "'de sorte que' + subjonctif ('puisse') berarti merancang sesuatu demi sebuah TUJUAN.",
        "speakText": "de sorte que chacun puisse",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-004",
      "title": "Mengungkapkan Syarat Negatif, Tujuan & Akibat Terukur",
      "formula": "à moins que (+ ne + Subj.)  •  pourvu que (+ Subj.)  •  de sorte que (+ Subj. Tujuan vs Ind. Akibat)",
      "formulaReading": "/a mwɛ̃ kil nə plœv/ • /də sɔʁt kə/",
      "explanation": "Tingkatkan ketajaman logika argumen B2 memakai penghubung tingkat lanjut seperti kecuali jika (à moins que), sehingga berakibat (de sorte que), dan asalkan (pourvu que).",
      "examples": [
        {
          "jp": "La cérémonie se tiendra dans la cour, à moins qu’il ne pleuve.",
          "reading": "/a mwɛ̃ kil nə plœv/",
          "id": "Upacara berlangsung di halaman, kecuali apabila hujan turun."
        },
        {
          "jp": "Il a organisé l’horaire de sorte que chacun puisse s’exprimer librement.",
          "reading": "/də sɔʁt kə ʃa.kœ̃ pɥis/",
          "id": "Dia mengatur jadwal sedemikian rupa supaya tiap orang bisa berbicara bebas."
        }
      ]
    }
  },
  "fr-b2-u4-pola-terapan": {
    "headline": "Menghubungkan Konsesi Secara Ringkas",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-004 dalam konteks nyata.",
    "items": [
      {
        "symbol": "La commission continuera d’auditionner jusqu’à ce que la vérité apparaisse.",
        "reading": "/ʒys.ka sə kə ... a.pa.ʁɛs/",
        "meaning": "Komisi akan terus meminta keterangan hingga kebenaran terungkap jelas.",
        "mnemonic": "Batas waktu sampai + subjonctif -> apparaisse.",
        "speakText": "La commission continuera d’auditionner jusqu’à ce que la vérité apparaisse.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Je te confie mes clés volontiers, pourvu que tu fermes bien le portail.",
        "reading": "/puʁ.vy kə ty fɛʁm/",
        "meaning": "Saya percayakan kunci saya dengan senang hati, asalkan kamu mengunci gerbang dengan benar.",
        "mnemonic": "'pourvu que' berarti asalkan / dengan syarat.",
        "speakText": "Je te confie mes clés volontiers, pourvu que tu fermes bien le portail.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pourvu que",
        "reading": "/puʁ.vy kə/",
        "meaning": "asalkan saja / semoga saja",
        "mnemonic": "Mengungkap syarat penuh harapan di masa depan dan selalu diikuti modus subjektif.",
        "speakText": "pourvu que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sans qu’on s’en aperçoive",
        "reading": "/sɑ̃ kɔ̃ sɑ̃.na.pɛʁ.swav/",
        "meaning": "tanpa ada yang menyadarinya",
        "mnemonic": "'sans que' menghubungkan peristiwa lain yang tidak terjadi menyertai kejadian utama.",
        "speakText": "sans qu’on s’en aperçoive",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-004",
      "title": "Mengungkapkan Syarat Negatif, Tujuan & Akibat Terukur",
      "formula": "à moins que (+ ne + Subj.)  •  pourvu que (+ Subj.)  •  de sorte que (+ Subj. Tujuan vs Ind. Akibat)",
      "formulaReading": "/a mwɛ̃ kil nə plœv/ • /də sɔʁt kə/",
      "explanation": "Tingkatkan ketajaman logika argumen B2 memakai penghubung tingkat lanjut seperti kecuali jika (à moins que), sehingga berakibat (de sorte que), dan asalkan (pourvu que).",
      "examples": [
        {
          "jp": "La cérémonie se tiendra dans la cour, à moins qu’il ne pleuve.",
          "reading": "/a mwɛ̃ kil nə plœv/",
          "id": "Upacara berlangsung di halaman, kecuali apabila hujan turun."
        },
        {
          "jp": "Il a organisé l’horaire de sorte que chacun puisse s’exprimer librement.",
          "reading": "/də sɔʁt kə ʃa.kœ̃ pɥis/",
          "id": "Dia mengatur jadwal sedemikian rupa supaya tiap orang bisa berbicara bebas."
        }
      ]
    }
  },
  "fr-b2-u4-dengar-baca": {
    "headline": "Mengatur Batas Waktu Tunggu Acara",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "La réunion aura lieu dans la cour, à moins qu’un orage n’éclate vers midi.",
        "reading": "/a mwɛ̃ kœ̃.nɔ.ʁaʒ/",
        "meaning": "Rapat akan berlangsung di halaman, kecuali apabila badai petir pecah sekitar tengah hari.",
        "mnemonic": "Pengecualian resmi memakai à moins que + ne + subjonctif.",
        "speakText": "La réunion aura lieu dans la cour, à moins qu’un orage n’éclate vers midi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de sorte que chacun puisse",
        "reading": "/də sɔʁt kə ... pɥis/",
        "meaning": "sedemikian rupa supaya tiap orang bisa",
        "mnemonic": "'de sorte que' + subjonctif ('puisse') berarti merancang sesuatu demi sebuah TUJUAN.",
        "speakText": "de sorte que chacun puisse",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "quoique",
        "reading": "/kwak/",
        "meaning": "walaupun / meskipun (satu kata)",
        "mnemonic": "Sinonim 'bien que', ditulis satu kata menyatu 'quoique' (+ subjonctif), beda dari 'quoi que'.",
        "speakText": "quoique",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pourvu que",
        "reading": "/puʁ.vy kə/",
        "meaning": "asalkan saja / semoga saja",
        "mnemonic": "Mengungkap syarat penuh harapan di masa depan dan selalu diikuti modus subjektif.",
        "speakText": "pourvu que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pour peu que",
        "reading": "/puʁ pø kə/",
        "meaning": "asal mau sedikit saja",
        "mnemonic": "Nuansa elegan DELF B2: menyatakan syarat ringan sudah cukup memicu hasil positif.",
        "speakText": "pour peu que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-004",
      "title": "Mengungkapkan Syarat Negatif, Tujuan & Akibat Terukur",
      "formula": "à moins que (+ ne + Subj.)  •  pourvu que (+ Subj.)  •  de sorte que (+ Subj. Tujuan vs Ind. Akibat)",
      "formulaReading": "/a mwɛ̃ kil nə plœv/ • /də sɔʁt kə/",
      "explanation": "Tingkatkan ketajaman logika argumen B2 memakai penghubung tingkat lanjut seperti kecuali jika (à moins que), sehingga berakibat (de sorte que), dan asalkan (pourvu que).",
      "examples": [
        {
          "jp": "La cérémonie se tiendra dans la cour, à moins qu’il ne pleuve.",
          "reading": "/a mwɛ̃ kil nə plœv/",
          "id": "Upacara berlangsung di halaman, kecuali apabila hujan turun."
        },
        {
          "jp": "Il a organisé l’horaire de sorte que chacun puisse s’exprimer librement.",
          "reading": "/də sɔʁt kə ʃa.kœ̃ pɥis/",
          "id": "Dia mengatur jadwal sedemikian rupa supaya tiap orang bisa berbicara bebas."
        }
      ]
    }
  },
  "fr-b2-u4-bicara-rakit": {
    "headline": "Menghindari Kesalahan Kata Ne",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menetapkan Syarat, Tujuan & Akibat'.",
    "items": [
      {
        "symbol": "La réunion aura lieu dans la cour, à moins qu’un orage n’éclate vers midi.",
        "reading": "/a mwɛ̃ kœ̃.nɔ.ʁaʒ/",
        "meaning": "Rapat akan berlangsung di halaman, kecuali apabila badai petir pecah sekitar tengah hari.",
        "mnemonic": "Pengecualian resmi memakai à moins que + ne + subjonctif.",
        "speakText": "La réunion aura lieu dans la cour, à moins qu’un orage n’éclate vers midi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "si bien que",
        "reading": "/si bjɛ̃ kə/",
        "meaning": "sehingga akibat nyatanya",
        "mnemonic": "Berbeda dari tujuan: 'si bien que' + indikatif melaporkan hasil FAKTUAL yang telah terjadi.",
        "speakText": "si bien que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Je te confie mes clés volontiers, pourvu que tu fermes bien le portail.",
        "reading": "/puʁ.vy kə ty fɛʁm/",
        "meaning": "Saya percayakan kunci saya dengan senang hati, asalkan kamu mengunci gerbang dengan benar.",
        "mnemonic": "'pourvu que' berarti asalkan / dengan syarat.",
        "speakText": "Je te confie mes clés volontiers, pourvu que tu fermes bien le portail.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "à moins qu’il ne pleuve",
        "reading": "/a mwɛ̃ kil nə plœv/",
        "meaning": "kecuali apabila hujan turun",
        "mnemonic": "'ne' di sini murni penanda gaya tulis resmi (bukan kalimat negatif!) setelah 'à moins que'.",
        "speakText": "à moins qu’il ne pleuve",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "jusqu’à ce que",
        "reading": "/ʒys.ka sə kə/",
        "meaning": "hingga saatnya nanti",
        "mnemonic": "Menetapkan batas waktu berhentinya sebuah aksi di masa depan atau lampau (+ subjonctif).",
        "speakText": "jusqu’à ce que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-004",
      "title": "Mengungkapkan Syarat Negatif, Tujuan & Akibat Terukur",
      "formula": "à moins que (+ ne + Subj.)  •  pourvu que (+ Subj.)  •  de sorte que (+ Subj. Tujuan vs Ind. Akibat)",
      "formulaReading": "/a mwɛ̃ kil nə plœv/ • /də sɔʁt kə/",
      "explanation": "Tingkatkan ketajaman logika argumen B2 memakai penghubung tingkat lanjut seperti kecuali jika (à moins que), sehingga berakibat (de sorte que), dan asalkan (pourvu que).",
      "examples": [
        {
          "jp": "La cérémonie se tiendra dans la cour, à moins qu’il ne pleuve.",
          "reading": "/a mwɛ̃ kil nə plœv/",
          "id": "Upacara berlangsung di halaman, kecuali apabila hujan turun."
        },
        {
          "jp": "Il a organisé l’horaire de sorte que chacun puisse s’exprimer librement.",
          "reading": "/də sɔʁt kə ʃa.kœ̃ pɥis/",
          "id": "Dia mengatur jadwal sedemikian rupa supaya tiap orang bisa berbicara bebas."
        }
      ]
    }
  },
  "fr-b2-u5-kosakata-dasar": {
    "headline": "Meringkas Penjelas Pelaku Dalam Aturan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Meringkas Kalimat & Ketepatan Sifat -ant' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "maîtrisant",
        "reading": "/mɛ.tʁi.zɑ̃/",
        "meaning": "yang menguasai (aksi tak berubah)",
        "mnemonic": "Mengganti 'qui maîtrisent': meski subjeknya jamak ('les candidats'), bentuk ini BEKU tanpa -s.",
        "speakText": "maîtrisant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "convaincantes",
        "reading": "/kɔ̃.vɛ̃.kɑ̃t/",
        "meaning": "sangat meyakinkan (sifat fm jamak)",
        "mnemonic": "Kata sifat kehilangan huruf '-qu-': tulis 'convaincantes', bukan 'convainquantes'!",
        "speakText": "convaincantes",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "fatigante",
        "reading": "/fa.ti.ɡɑ̃t/",
        "meaning": "yang melelahkan (sifat feminin)",
        "mnemonic": "Sifat membuang '-u-' menjadi 'fatigante'; sedangkan aksi kata kerja tetap 'fatiguant'.",
        "speakText": "fatigante",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les personnes souhaitant recevoir le compte rendu doivent laisser leur adresse.",
        "reading": "/swɛ.tɑ̃ ʁə.sə.vwaʁ/",
        "meaning": "Orang-orang yang ingin menerima notulen wajib meninggalkan alamat mereka.",
        "mnemonic": "Aksi aktif berobjek tetap beku '-ant'.",
        "speakText": "Les personnes souhaitant recevoir le compte rendu doivent laisser leur adresse.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "différents",
        "reading": "/di.fe.ʁɑ̃/",
        "meaning": "berbeda / beraneka ragam (sifat jamak)",
        "mnemonic": "Kata sifat berubah ejaan menjadi '-ent' (différent), sedangkan kata kerja memakai '-ant' (différant).",
        "speakText": "différents",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-005",
      "title": "Meringkas Penjelas Aktif dengan Participe Présent & Sifat -ant",
      "formula": "[Nomina] + Verba (-ant, tak berubah) + Objek  vs  Adjectif verbal (-ant/-ante/-ants)",
      "formulaReading": "/le.zɑ̃.fɑ̃ paʁ.lɑ̃ fʁɑ̃.sɛ/ • /yn is.twaʁ pa.sjɔ.nɑ̃t/",
      "explanation": "Bedakan pemakaian kata berujung '-ant' sebagai kata kerja ringkas pengganti 'qui + verba' (tidak pernah berubah oleh gender/jamak) dengan sifat kata benda (menyesuaikan -e/-s dan kadang beda ejaan seperti convaincant vs convainquant!).",
      "examples": [
        {
          "jp": "Les candidats possédant déjà un niveau B2 passent directement en classe avancée.",
          "reading": "/po.se.dɑ̃ de.ʒa/",
          "id": "Para kandidat yang sudah memiliki tingkat B2 langsung masuk kelas lanjutan (mengganti qui possèdent)."
        },
        {
          "jp": "Ce candidat a présenté des arguments extrêmement convaincants.",
          "reading": "/dɛ.zaʁ.ɡy.mɑ̃ kɔ̃.vɛ̃.kɑ̃/",
          "id": "Kandidat tersebut memaparkan argumen yang sangat meyakinkan (kata sifat!)."
        }
      ]
    }
  },
  "fr-b2-u5-kosakata-konteks": {
    "headline": "Membedakan Aksi Aktif vs Sifat Tetap",
    "subtitle": "Perluas kosakata 'Meringkas Kalimat & Ketepatan Sifat -ant' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "négligeant",
        "reading": "/ne.ɡli.ʒɑ̃/",
        "meaning": "karena mengabaikan (aksi kata kerja)",
        "mnemonic": "Berbeda dari sifat 'négligent' (ceroboh/lalai), kata kerja aksi mempertahankan '-eant'.",
        "speakText": "négligeant",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "précédents",
        "reading": "/pʁe.se.dɑ̃/",
        "meaning": "yang terdahulu / sebelumnya (sifat jamak)",
        "mnemonic": "Sifat berakhiran '-ent' menyifati rapat atau bulan sebelumnya; verba tetap 'précédant'.",
        "speakText": "précédents",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "excellente",
        "reading": "/ɛk.sɛ.lɑ̃t/",
        "meaning": "unggul / sangat bagus sekali (sifat fm)",
        "mnemonic": "Sifat feminin memakai '-ente' (excellente); verba berarti melebihi memakai 'excellant'.",
        "speakText": "excellente",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce journaliste pose toujours des questions très pertinentes et dérangeantes.",
        "reading": "/de.ʁɑ̃.ʒɑ̃t/",
        "meaning": "Wartawan ini selalu mengajukan pertanyaan yang sangat relevan dan mengusik kenyamanan.",
        "mnemonic": "Sifat murni menyifati 'questions' -> dérangeantes.",
        "speakText": "Ce journaliste pose toujours des questions très pertinentes et dérangeantes.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "étant donné",
        "reading": "/e.tɑ̃ dɔ.ne/",
        "meaning": "mengingat / dengan adanya",
        "mnemonic": "Konstruksi sebab resmi di depan nomina yang sangat ringkas dan berwibawa di tingkat B2.",
        "speakText": "étant donné",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-005",
      "title": "Meringkas Penjelas Aktif dengan Participe Présent & Sifat -ant",
      "formula": "[Nomina] + Verba (-ant, tak berubah) + Objek  vs  Adjectif verbal (-ant/-ante/-ants)",
      "formulaReading": "/le.zɑ̃.fɑ̃ paʁ.lɑ̃ fʁɑ̃.sɛ/ • /yn is.twaʁ pa.sjɔ.nɑ̃t/",
      "explanation": "Bedakan pemakaian kata berujung '-ant' sebagai kata kerja ringkas pengganti 'qui + verba' (tidak pernah berubah oleh gender/jamak) dengan sifat kata benda (menyesuaikan -e/-s dan kadang beda ejaan seperti convaincant vs convainquant!).",
      "examples": [
        {
          "jp": "Les candidats possédant déjà un niveau B2 passent directement en classe avancée.",
          "reading": "/po.se.dɑ̃ de.ʒa/",
          "id": "Para kandidat yang sudah memiliki tingkat B2 langsung masuk kelas lanjutan (mengganti qui possèdent)."
        },
        {
          "jp": "Ce candidat a présenté des arguments extrêmement convaincants.",
          "reading": "/dɛ.zaʁ.ɡy.mɑ̃ kɔ̃.vɛ̃.kɑ̃/",
          "id": "Kandidat tersebut memaparkan argumen yang sangat meyakinkan (kata sifat!)."
        }
      ]
    }
  },
  "fr-b2-u5-pola-utama": {
    "headline": "Menguasai Pasangan Ejaan Unik -ant/-ent",
    "subtitle": "Pahami rumus GP-FR-B2-005 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Les deux projets différant sur la méthode ont finalement été fusionnés.",
        "reading": "/di.fe.ʁɑ̃ syʁ/",
        "meaning": "Kedua proyek yang berbeda dalam hal metode tersebut akhirnya digabungkan.",
        "mnemonic": "Mengganti 'qui diffèrent sur...' -> verba différant.",
        "speakText": "Les deux projets différant sur la méthode ont finalement été fusionnés.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est une argumentation solide fondée sur des faits convaincants.",
        "reading": "/de fɛ kɔ̃.vɛ̃.kɑ̃/",
        "meaning": "Ini adalah argumentasi kokoh yang bertumpu pada fakta-fakta meyakinkan.",
        "mnemonic": "Ejaan sifat maskulin jamak -> convaincants.",
        "speakText": "C’est une argumentation solide fondée sur des faits convaincants.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "maîtrisant",
        "reading": "/mɛ.tʁi.zɑ̃/",
        "meaning": "yang menguasai (aksi tak berubah)",
        "mnemonic": "Mengganti 'qui maîtrisent': meski subjeknya jamak ('les candidats'), bentuk ini BEKU tanpa -s.",
        "speakText": "maîtrisant",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "fatigante",
        "reading": "/fa.ti.ɡɑ̃t/",
        "meaning": "yang melelahkan (sifat feminin)",
        "mnemonic": "Sifat membuang '-u-' menjadi 'fatigante'; sedangkan aksi kata kerja tetap 'fatiguant'.",
        "speakText": "fatigante",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-005",
      "title": "Meringkas Penjelas Aktif dengan Participe Présent & Sifat -ant",
      "formula": "[Nomina] + Verba (-ant, tak berubah) + Objek  vs  Adjectif verbal (-ant/-ante/-ants)",
      "formulaReading": "/le.zɑ̃.fɑ̃ paʁ.lɑ̃ fʁɑ̃.sɛ/ • /yn is.twaʁ pa.sjɔ.nɑ̃t/",
      "explanation": "Bedakan pemakaian kata berujung '-ant' sebagai kata kerja ringkas pengganti 'qui + verba' (tidak pernah berubah oleh gender/jamak) dengan sifat kata benda (menyesuaikan -e/-s dan kadang beda ejaan seperti convaincant vs convainquant!).",
      "examples": [
        {
          "jp": "Les candidats possédant déjà un niveau B2 passent directement en classe avancée.",
          "reading": "/po.se.dɑ̃ de.ʒa/",
          "id": "Para kandidat yang sudah memiliki tingkat B2 langsung masuk kelas lanjutan (mengganti qui possèdent)."
        },
        {
          "jp": "Ce candidat a présenté des arguments extrêmement convaincants.",
          "reading": "/dɛ.zaʁ.ɡy.mɑ̃ kɔ̃.vɛ̃.kɑ̃/",
          "id": "Kandidat tersebut memaparkan argumen yang sangat meyakinkan (kata sifat!)."
        }
      ]
    }
  },
  "fr-b2-u5-pola-terapan": {
    "headline": "Memakai Étant & Ayant di Awal Klausa",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-005 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ayant déjà analysé les trois rapports, nous pouvons ouvrir la séance.",
        "reading": "/ɛ.jɑ̃ de.ʒa a.na.li.ze/",
        "meaning": "Karena sudah menganalisis ketiga laporan tadi, kita bisa membuka rapat.",
        "mnemonic": "Klausa ringkas sebab lampau -> Ayant + lampau.",
        "speakText": "Ayant déjà analysé les trois rapports, nous pouvons ouvrir la séance.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Cette route sinueuse et mal éclairée devient particulièrement fatigante la nuit.",
        "reading": "/fa.ti.ɡɑ̃t/",
        "meaning": "Jalan berkelok dan kurang terang ini menjadi sangat melelahkan di malam hari.",
        "mnemonic": "Adjectif verbal feminin -> fatigante.",
        "speakText": "Cette route sinueuse et mal éclairée devient particulièrement fatigante la nuit.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "convaincantes",
        "reading": "/kɔ̃.vɛ̃.kɑ̃t/",
        "meaning": "sangat meyakinkan (sifat fm jamak)",
        "mnemonic": "Kata sifat kehilangan huruf '-qu-': tulis 'convaincantes', bukan 'convainquantes'!",
        "speakText": "convaincantes",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "précédents",
        "reading": "/pʁe.se.dɑ̃/",
        "meaning": "yang terdahulu / sebelumnya (sifat jamak)",
        "mnemonic": "Sifat berakhiran '-ent' menyifati rapat atau bulan sebelumnya; verba tetap 'précédant'.",
        "speakText": "précédents",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-005",
      "title": "Meringkas Penjelas Aktif dengan Participe Présent & Sifat -ant",
      "formula": "[Nomina] + Verba (-ant, tak berubah) + Objek  vs  Adjectif verbal (-ant/-ante/-ants)",
      "formulaReading": "/le.zɑ̃.fɑ̃ paʁ.lɑ̃ fʁɑ̃.sɛ/ • /yn is.twaʁ pa.sjɔ.nɑ̃t/",
      "explanation": "Bedakan pemakaian kata berujung '-ant' sebagai kata kerja ringkas pengganti 'qui + verba' (tidak pernah berubah oleh gender/jamak) dengan sifat kata benda (menyesuaikan -e/-s dan kadang beda ejaan seperti convaincant vs convainquant!).",
      "examples": [
        {
          "jp": "Les candidats possédant déjà un niveau B2 passent directement en classe avancée.",
          "reading": "/po.se.dɑ̃ de.ʒa/",
          "id": "Para kandidat yang sudah memiliki tingkat B2 langsung masuk kelas lanjutan (mengganti qui possèdent)."
        },
        {
          "jp": "Ce candidat a présenté des arguments extrêmement convaincants.",
          "reading": "/dɛ.zaʁ.ɡy.mɑ̃ kɔ̃.vɛ̃.kɑ̃/",
          "id": "Kandidat tersebut memaparkan argumen yang sangat meyakinkan (kata sifat!)."
        }
      ]
    }
  },
  "fr-b2-u5-dengar-baca": {
    "headline": "Menyaring Syarat Pelamar Lowongan Kerja",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Les personnes souhaitant recevoir le compte rendu doivent laisser leur adresse.",
        "reading": "/swɛ.tɑ̃ ʁə.sə.vwaʁ/",
        "meaning": "Orang-orang yang ingin menerima notulen wajib meninggalkan alamat mereka.",
        "mnemonic": "Aksi aktif berobjek tetap beku '-ant'.",
        "speakText": "Les personnes souhaitant recevoir le compte rendu doivent laisser leur adresse.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "fatigante",
        "reading": "/fa.ti.ɡɑ̃t/",
        "meaning": "yang melelahkan (sifat feminin)",
        "mnemonic": "Sifat membuang '-u-' menjadi 'fatigante'; sedangkan aksi kata kerja tetap 'fatiguant'.",
        "speakText": "fatigante",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "négligeant",
        "reading": "/ne.ɡli.ʒɑ̃/",
        "meaning": "karena mengabaikan (aksi kata kerja)",
        "mnemonic": "Berbeda dari sifat 'négligent' (ceroboh/lalai), kata kerja aksi mempertahankan '-eant'.",
        "speakText": "négligeant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "convaincantes",
        "reading": "/kɔ̃.vɛ̃.kɑ̃t/",
        "meaning": "sangat meyakinkan (sifat fm jamak)",
        "mnemonic": "Kata sifat kehilangan huruf '-qu-': tulis 'convaincantes', bukan 'convainquantes'!",
        "speakText": "convaincantes",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "étant donné",
        "reading": "/e.tɑ̃ dɔ.ne/",
        "meaning": "mengingat / dengan adanya",
        "mnemonic": "Konstruksi sebab resmi di depan nomina yang sangat ringkas dan berwibawa di tingkat B2.",
        "speakText": "étant donné",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-005",
      "title": "Meringkas Penjelas Aktif dengan Participe Présent & Sifat -ant",
      "formula": "[Nomina] + Verba (-ant, tak berubah) + Objek  vs  Adjectif verbal (-ant/-ante/-ants)",
      "formulaReading": "/le.zɑ̃.fɑ̃ paʁ.lɑ̃ fʁɑ̃.sɛ/ • /yn is.twaʁ pa.sjɔ.nɑ̃t/",
      "explanation": "Bedakan pemakaian kata berujung '-ant' sebagai kata kerja ringkas pengganti 'qui + verba' (tidak pernah berubah oleh gender/jamak) dengan sifat kata benda (menyesuaikan -e/-s dan kadang beda ejaan seperti convaincant vs convainquant!).",
      "examples": [
        {
          "jp": "Les candidats possédant déjà un niveau B2 passent directement en classe avancée.",
          "reading": "/po.se.dɑ̃ de.ʒa/",
          "id": "Para kandidat yang sudah memiliki tingkat B2 langsung masuk kelas lanjutan (mengganti qui possèdent)."
        },
        {
          "jp": "Ce candidat a présenté des arguments extrêmement convaincants.",
          "reading": "/dɛ.zaʁ.ɡy.mɑ̃ kɔ̃.vɛ̃.kɑ̃/",
          "id": "Kandidat tersebut memaparkan argumen yang sangat meyakinkan (kata sifat!)."
        }
      ]
    }
  },
  "fr-b2-u5-bicara-rakit": {
    "headline": "Mengoreksi Akhiran Jamak Yang Keliru",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Meringkas Kalimat & Ketepatan Sifat -ant'.",
    "items": [
      {
        "symbol": "Les personnes souhaitant recevoir le compte rendu doivent laisser leur adresse.",
        "reading": "/swɛ.tɑ̃ ʁə.sə.vwaʁ/",
        "meaning": "Orang-orang yang ingin menerima notulen wajib meninggalkan alamat mereka.",
        "mnemonic": "Aksi aktif berobjek tetap beku '-ant'.",
        "speakText": "Les personnes souhaitant recevoir le compte rendu doivent laisser leur adresse.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "différents",
        "reading": "/di.fe.ʁɑ̃/",
        "meaning": "berbeda / beraneka ragam (sifat jamak)",
        "mnemonic": "Kata sifat berubah ejaan menjadi '-ent' (différent), sedangkan kata kerja memakai '-ant' (différant).",
        "speakText": "différents",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Cette route sinueuse et mal éclairée devient particulièrement fatigante la nuit.",
        "reading": "/fa.ti.ɡɑ̃t/",
        "meaning": "Jalan berkelok dan kurang terang ini menjadi sangat melelahkan di malam hari.",
        "mnemonic": "Adjectif verbal feminin -> fatigante.",
        "speakText": "Cette route sinueuse et mal éclairée devient particulièrement fatigante la nuit.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "maîtrisant",
        "reading": "/mɛ.tʁi.zɑ̃/",
        "meaning": "yang menguasai (aksi tak berubah)",
        "mnemonic": "Mengganti 'qui maîtrisent': meski subjeknya jamak ('les candidats'), bentuk ini BEKU tanpa -s.",
        "speakText": "maîtrisant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "excellente",
        "reading": "/ɛk.sɛ.lɑ̃t/",
        "meaning": "unggul / sangat bagus sekali (sifat fm)",
        "mnemonic": "Sifat feminin memakai '-ente' (excellente); verba berarti melebihi memakai 'excellant'.",
        "speakText": "excellente",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-005",
      "title": "Meringkas Penjelas Aktif dengan Participe Présent & Sifat -ant",
      "formula": "[Nomina] + Verba (-ant, tak berubah) + Objek  vs  Adjectif verbal (-ant/-ante/-ants)",
      "formulaReading": "/le.zɑ̃.fɑ̃ paʁ.lɑ̃ fʁɑ̃.sɛ/ • /yn is.twaʁ pa.sjɔ.nɑ̃t/",
      "explanation": "Bedakan pemakaian kata berujung '-ant' sebagai kata kerja ringkas pengganti 'qui + verba' (tidak pernah berubah oleh gender/jamak) dengan sifat kata benda (menyesuaikan -e/-s dan kadang beda ejaan seperti convaincant vs convainquant!).",
      "examples": [
        {
          "jp": "Les candidats possédant déjà un niveau B2 passent directement en classe avancée.",
          "reading": "/po.se.dɑ̃ de.ʒa/",
          "id": "Para kandidat yang sudah memiliki tingkat B2 langsung masuk kelas lanjutan (mengganti qui possèdent)."
        },
        {
          "jp": "Ce candidat a présenté des arguments extrêmement convaincants.",
          "reading": "/dɛ.zaʁ.ɡy.mɑ̃ kɔ̃.vɛ̃.kɑ̃/",
          "id": "Kandidat tersebut memaparkan argumen yang sangat meyakinkan (kata sifat!)."
        }
      ]
    }
  },
  "fr-b2-u6-kosakata-dasar": {
    "headline": "Menghubungkan Pilihan Lalu & Kondisi Kini",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Skenario Pengandaian & Dampak Lintas Waktu' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "dans l’hypothèse où",
        "reading": "/dɑ̃ li.pɔ.tɛz u/",
        "meaning": "dalam skenario apabila",
        "mnemonic": "Frasa paling resmi untuk manajemen risiko dan surat resmi; selalu diikuti 'conditionnel'.",
        "speakText": "dans l’hypothèse où",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à supposer que",
        "reading": "/a sy.po.ze kə/",
        "meaning": "seandainya diasumsikan bahwa",
        "mnemonic": "Menetapkan asumsi teoretis dalam debat formal; mewajibkan kata kerja subjektif sesudahnya.",
        "speakText": "à supposer que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "au cas où",
        "reading": "/o kɑ u/",
        "meaning": "untuk berjaga-jaga kalau-kalau",
        "mnemonic": "Alternatif lebih singkat daripada 'dans l’hypothèse où', tetap memanggil conditionnel.",
        "speakText": "au cas où",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Si tu avais choisi cette filière l’an dernier, tu travaillerais déjà ici.",
        "reading": "/ty tʁa.va.jə.ʁɛ de.ʒa/",
        "meaning": "Andaikan kamu memilih jurusan ini tahun lalu, hari ini kamu pasti sudah bekerja di sini.",
        "mnemonic": "Sebab lalu + aujourd'hui -> conditionnel présent.",
        "speakText": "Si tu avais choisi cette filière l’an dernier, tu travaillerais déjà ici.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en admettant que",
        "reading": "/ɑ̃.nad.mɛ.tɑ̃ kə/",
        "meaning": "dengan mengandaikan / mengakui bahwa",
        "mnemonic": "Sering dipakai saat mengakui argumen lawan sementara sebelum membaliknya (+ subjonctif).",
        "speakText": "en admettant que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-006",
      "title": "Mengandai-andai Tanpa Kata Si & Dampak Masa Lalu ke Kini",
      "formula": "Dans l’hypothèse où (+ Cond.)  •  À supposer que (+ Subj.)  •  Si + Plus-que-parfait → Conditionnel Présent (Campuran)",
      "formulaReading": "/si ʒa.vɛ ʃwa.zi ... ʒə sə.ʁɛ/",
      "explanation": "Bangun argumen kompleks tingkat B2 dengan menghubungkan keputusan masa lalu ke situasi hari ini (syarat campuran) serta mengungkap asumsi elegan tanpa terus mengulang kata 'si'.",
      "examples": [
        {
          "jp": "Si j’avais choisi le chinois au lycée, je le parlerais couramment aujourd’hui.",
          "reading": "/ʒə lə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
          "id": "Andaikan dulu di SMA aku memilih bahasa Mandarin, hari ini aku pasti sudah fasih."
        },
        {
          "jp": "Dans l’hypothèse où la grève continuerait demain, la conférence aurait lieu en ligne.",
          "reading": "/dɑ̃ li.pɔ.tɛz u/",
          "id": "Dalam skenario apabila pemogokan berlanjut besok, konferensi akan berlangsung daring."
        }
      ]
    }
  },
  "fr-b2-u6-kosakata-konteks": {
    "headline": "Membuka Skenario Krisis Di Tempat Kerja",
    "subtitle": "Perluas kosakata 'Skenario Pengandaian & Dampak Lintas Waktu' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "je parlerais aujourd’hui",
        "reading": "/ʒə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
        "meaning": "tentu hari ini saya sudah berbicara",
        "mnemonic": "Pasangan hasil kini (conditionnel présent) sesudah syarat masa lalu ('Si j’avais appris...').",
        "speakText": "je parlerais aujourd’hui",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "nous ne serions pas",
        "reading": "/nu nə sə.ʁjɔ̃ pɑ/",
        "meaning": "tentu sekarang kami tidak berada",
        "mnemonic": "Mengungkap kondisi sekarang yang sebenarnya bisa dihindari seandainya dulu bertindak beda.",
        "speakText": "nous ne serions pas",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à condition qu’il obtienne",
        "reading": "/a kɔ̃.di.sjɔ̃ kil/",
        "meaning": "dengan syarat dia memperoleh",
        "mnemonic": "Membatasi berlakunya janji dengan satu syarat penting memakai modus subjektif.",
        "speakText": "à condition qu’il obtienne",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Dans l’hypothèse où la grève se prolongerait, le colloque aurait lieu en ligne.",
        "reading": "/sə pʁɔ.lɔ̃ʒ.ʁɛ/",
        "meaning": "Dalam skenario apabila pemogokan berlanjut, simposium akan digelar secara daring.",
        "mnemonic": "Pasangan 'se prolongerait' -> Dans l’hypothèse où.",
        "speakText": "Dans l’hypothèse où la grève se prolongerait, le colloque aurait lieu en ligne.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "sans cette erreur",
        "reading": "/sɑ̃ sɛ.tɛ.ʁœʁ/",
        "meaning": "tanpa adanya kekeliruan itu",
        "mnemonic": "Mengganti satu klausa 'Si + plus-que-parfait' menjadi frasa pendek elegan di awal kalimat.",
        "speakText": "sans cette erreur",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-006",
      "title": "Mengandai-andai Tanpa Kata Si & Dampak Masa Lalu ke Kini",
      "formula": "Dans l’hypothèse où (+ Cond.)  •  À supposer que (+ Subj.)  •  Si + Plus-que-parfait → Conditionnel Présent (Campuran)",
      "formulaReading": "/si ʒa.vɛ ʃwa.zi ... ʒə sə.ʁɛ/",
      "explanation": "Bangun argumen kompleks tingkat B2 dengan menghubungkan keputusan masa lalu ke situasi hari ini (syarat campuran) serta mengungkap asumsi elegan tanpa terus mengulang kata 'si'.",
      "examples": [
        {
          "jp": "Si j’avais choisi le chinois au lycée, je le parlerais couramment aujourd’hui.",
          "reading": "/ʒə lə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
          "id": "Andaikan dulu di SMA aku memilih bahasa Mandarin, hari ini aku pasti sudah fasih."
        },
        {
          "jp": "Dans l’hypothèse où la grève continuerait demain, la conférence aurait lieu en ligne.",
          "reading": "/dɑ̃ li.pɔ.tɛz u/",
          "id": "Dalam skenario apabila pemogokan berlanjut besok, konferensi akan berlangsung daring."
        }
      ]
    }
  },
  "fr-b2-u6-pola-utama": {
    "headline": "Memakai Asumsi Debat Tanpa Kata Si",
    "subtitle": "Pahami rumus GP-FR-B2-006 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "En admettant que ces chiffres soient exacts, la réforme reste insuffisante.",
        "reading": "/ɑ̃.nad.mɛ.tɑ̃ kə/",
        "meaning": "Kalaupun kita anggap angka-angka ini akurat, reformasinya tetap belum memadai.",
        "mnemonic": "Asumsi + 'soient' (subjonctif) -> En admettant que.",
        "speakText": "En admettant que ces chiffres soient exacts, la réforme reste insuffisante.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Si nous n’avions pas raté notre avion hier, nous serions maintenant à Rome.",
        "reading": "/nu sə.ʁjɔ̃ mɛ̃t.nɑ̃/",
        "meaning": "Andai kita tidak ketinggalan pesawat kemarin, sekarang ini kita tentu sudah di Roma.",
        "mnemonic": "Kondisi sekarang ('maintenant') memakai conditionnel présent 'serions'.",
        "speakText": "Si nous n’avions pas raté notre avion hier, nous serions maintenant à Rome.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "dans l’hypothèse où",
        "reading": "/dɑ̃ li.pɔ.tɛz u/",
        "meaning": "dalam skenario apabila",
        "mnemonic": "Frasa paling resmi untuk manajemen risiko dan surat resmi; selalu diikuti 'conditionnel'.",
        "speakText": "dans l’hypothèse où",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "au cas où",
        "reading": "/o kɑ u/",
        "meaning": "untuk berjaga-jaga kalau-kalau",
        "mnemonic": "Alternatif lebih singkat daripada 'dans l’hypothèse où', tetap memanggil conditionnel.",
        "speakText": "au cas où",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-006",
      "title": "Mengandai-andai Tanpa Kata Si & Dampak Masa Lalu ke Kini",
      "formula": "Dans l’hypothèse où (+ Cond.)  •  À supposer que (+ Subj.)  •  Si + Plus-que-parfait → Conditionnel Présent (Campuran)",
      "formulaReading": "/si ʒa.vɛ ʃwa.zi ... ʒə sə.ʁɛ/",
      "explanation": "Bangun argumen kompleks tingkat B2 dengan menghubungkan keputusan masa lalu ke situasi hari ini (syarat campuran) serta mengungkap asumsi elegan tanpa terus mengulang kata 'si'.",
      "examples": [
        {
          "jp": "Si j’avais choisi le chinois au lycée, je le parlerais couramment aujourd’hui.",
          "reading": "/ʒə lə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
          "id": "Andaikan dulu di SMA aku memilih bahasa Mandarin, hari ini aku pasti sudah fasih."
        },
        {
          "jp": "Dans l’hypothèse où la grève continuerait demain, la conférence aurait lieu en ligne.",
          "reading": "/dɑ̃ li.pɔ.tɛz u/",
          "id": "Dalam skenario apabila pemogokan berlanjut besok, konferensi akan berlangsung daring."
        }
      ]
    }
  },
  "fr-b2-u6-pola-terapan": {
    "headline": "Membedakan Pasangan Waktu Pengandaian",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-006 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Laisse ton téléphone allumé au cas où l’artisan appellerait vers midi.",
        "reading": "/o kɑ u lɑʁ.ti.zɑ̃/",
        "meaning": "Biarkan ponselmu menyala untuk berjaga-jaga kalau tukang menelepon sekitar tengah hari.",
        "mnemonic": "Jaga-jaga + conditionnel -> au cas où.",
        "speakText": "Laisse ton téléphone allumé au cas où l’artisan appellerait vers midi.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Avec un peu plus d’anticipation, ce secteur traverserait cette crise sereinement.",
        "reading": "/tʁa.vɛʁ.sə.ʁɛ/",
        "meaning": "Dengan antisipasi lebih awal, sektor ini tentu sekarang melewati krisis ini dengan tenang.",
        "mnemonic": "'Avec...' menyatakan syarat potensial masa kini -> traverserait.",
        "speakText": "Avec un peu plus d’anticipation, ce secteur traverserait cette crise sereinement.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à supposer que",
        "reading": "/a sy.po.ze kə/",
        "meaning": "seandainya diasumsikan bahwa",
        "mnemonic": "Menetapkan asumsi teoretis dalam debat formal; mewajibkan kata kerja subjektif sesudahnya.",
        "speakText": "à supposer que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous ne serions pas",
        "reading": "/nu nə sə.ʁjɔ̃ pɑ/",
        "meaning": "tentu sekarang kami tidak berada",
        "mnemonic": "Mengungkap kondisi sekarang yang sebenarnya bisa dihindari seandainya dulu bertindak beda.",
        "speakText": "nous ne serions pas",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-006",
      "title": "Mengandai-andai Tanpa Kata Si & Dampak Masa Lalu ke Kini",
      "formula": "Dans l’hypothèse où (+ Cond.)  •  À supposer que (+ Subj.)  •  Si + Plus-que-parfait → Conditionnel Présent (Campuran)",
      "formulaReading": "/si ʒa.vɛ ʃwa.zi ... ʒə sə.ʁɛ/",
      "explanation": "Bangun argumen kompleks tingkat B2 dengan menghubungkan keputusan masa lalu ke situasi hari ini (syarat campuran) serta mengungkap asumsi elegan tanpa terus mengulang kata 'si'.",
      "examples": [
        {
          "jp": "Si j’avais choisi le chinois au lycée, je le parlerais couramment aujourd’hui.",
          "reading": "/ʒə lə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
          "id": "Andaikan dulu di SMA aku memilih bahasa Mandarin, hari ini aku pasti sudah fasih."
        },
        {
          "jp": "Dans l’hypothèse où la grève continuerait demain, la conférence aurait lieu en ligne.",
          "reading": "/dɑ̃ li.pɔ.tɛz u/",
          "id": "Dalam skenario apabila pemogokan berlanjut besok, konferensi akan berlangsung daring."
        }
      ]
    }
  },
  "fr-b2-u6-dengar-baca": {
    "headline": "Mengatur Cadangan Langkah Darurat",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Si tu avais choisi cette filière l’an dernier, tu travaillerais déjà ici.",
        "reading": "/ty tʁa.va.jə.ʁɛ de.ʒa/",
        "meaning": "Andaikan kamu memilih jurusan ini tahun lalu, hari ini kamu pasti sudah bekerja di sini.",
        "mnemonic": "Sebab lalu + aujourd'hui -> conditionnel présent.",
        "speakText": "Si tu avais choisi cette filière l’an dernier, tu travaillerais déjà ici.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au cas où",
        "reading": "/o kɑ u/",
        "meaning": "untuk berjaga-jaga kalau-kalau",
        "mnemonic": "Alternatif lebih singkat daripada 'dans l’hypothèse où', tetap memanggil conditionnel.",
        "speakText": "au cas où",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "je parlerais aujourd’hui",
        "reading": "/ʒə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
        "meaning": "tentu hari ini saya sudah berbicara",
        "mnemonic": "Pasangan hasil kini (conditionnel présent) sesudah syarat masa lalu ('Si j’avais appris...').",
        "speakText": "je parlerais aujourd’hui",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à supposer que",
        "reading": "/a sy.po.ze kə/",
        "meaning": "seandainya diasumsikan bahwa",
        "mnemonic": "Menetapkan asumsi teoretis dalam debat formal; mewajibkan kata kerja subjektif sesudahnya.",
        "speakText": "à supposer que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "sans cette erreur",
        "reading": "/sɑ̃ sɛ.tɛ.ʁœʁ/",
        "meaning": "tanpa adanya kekeliruan itu",
        "mnemonic": "Mengganti satu klausa 'Si + plus-que-parfait' menjadi frasa pendek elegan di awal kalimat.",
        "speakText": "sans cette erreur",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-006",
      "title": "Mengandai-andai Tanpa Kata Si & Dampak Masa Lalu ke Kini",
      "formula": "Dans l’hypothèse où (+ Cond.)  •  À supposer que (+ Subj.)  •  Si + Plus-que-parfait → Conditionnel Présent (Campuran)",
      "formulaReading": "/si ʒa.vɛ ʃwa.zi ... ʒə sə.ʁɛ/",
      "explanation": "Bangun argumen kompleks tingkat B2 dengan menghubungkan keputusan masa lalu ke situasi hari ini (syarat campuran) serta mengungkap asumsi elegan tanpa terus mengulang kata 'si'.",
      "examples": [
        {
          "jp": "Si j’avais choisi le chinois au lycée, je le parlerais couramment aujourd’hui.",
          "reading": "/ʒə lə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
          "id": "Andaikan dulu di SMA aku memilih bahasa Mandarin, hari ini aku pasti sudah fasih."
        },
        {
          "jp": "Dans l’hypothèse où la grève continuerait demain, la conférence aurait lieu en ligne.",
          "reading": "/dɑ̃ li.pɔ.tɛz u/",
          "id": "Dalam skenario apabila pemogokan berlanjut besok, konferensi akan berlangsung daring."
        }
      ]
    }
  },
  "fr-b2-u6-bicara-rakit": {
    "headline": "Menyusun Esai Alternatif Masa Depan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Skenario Pengandaian & Dampak Lintas Waktu'.",
    "items": [
      {
        "symbol": "Si tu avais choisi cette filière l’an dernier, tu travaillerais déjà ici.",
        "reading": "/ty tʁa.va.jə.ʁɛ de.ʒa/",
        "meaning": "Andaikan kamu memilih jurusan ini tahun lalu, hari ini kamu pasti sudah bekerja di sini.",
        "mnemonic": "Sebab lalu + aujourd'hui -> conditionnel présent.",
        "speakText": "Si tu avais choisi cette filière l’an dernier, tu travaillerais déjà ici.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en admettant que",
        "reading": "/ɑ̃.nad.mɛ.tɑ̃ kə/",
        "meaning": "dengan mengandaikan / mengakui bahwa",
        "mnemonic": "Sering dipakai saat mengakui argumen lawan sementara sebelum membaliknya (+ subjonctif).",
        "speakText": "en admettant que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Avec un peu plus d’anticipation, ce secteur traverserait cette crise sereinement.",
        "reading": "/tʁa.vɛʁ.sə.ʁɛ/",
        "meaning": "Dengan antisipasi lebih awal, sektor ini tentu sekarang melewati krisis ini dengan tenang.",
        "mnemonic": "'Avec...' menyatakan syarat potensial masa kini -> traverserait.",
        "speakText": "Avec un peu plus d’anticipation, ce secteur traverserait cette crise sereinement.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "dans l’hypothèse où",
        "reading": "/dɑ̃ li.pɔ.tɛz u/",
        "meaning": "dalam skenario apabila",
        "mnemonic": "Frasa paling resmi untuk manajemen risiko dan surat resmi; selalu diikuti 'conditionnel'.",
        "speakText": "dans l’hypothèse où",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à condition qu’il obtienne",
        "reading": "/a kɔ̃.di.sjɔ̃ kil/",
        "meaning": "dengan syarat dia memperoleh",
        "mnemonic": "Membatasi berlakunya janji dengan satu syarat penting memakai modus subjektif.",
        "speakText": "à condition qu’il obtienne",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-006",
      "title": "Mengandai-andai Tanpa Kata Si & Dampak Masa Lalu ke Kini",
      "formula": "Dans l’hypothèse où (+ Cond.)  •  À supposer que (+ Subj.)  •  Si + Plus-que-parfait → Conditionnel Présent (Campuran)",
      "formulaReading": "/si ʒa.vɛ ʃwa.zi ... ʒə sə.ʁɛ/",
      "explanation": "Bangun argumen kompleks tingkat B2 dengan menghubungkan keputusan masa lalu ke situasi hari ini (syarat campuran) serta mengungkap asumsi elegan tanpa terus mengulang kata 'si'.",
      "examples": [
        {
          "jp": "Si j’avais choisi le chinois au lycée, je le parlerais couramment aujourd’hui.",
          "reading": "/ʒə lə paʁ.lə.ʁɛ o.ʒuʁ.dɥi/",
          "id": "Andaikan dulu di SMA aku memilih bahasa Mandarin, hari ini aku pasti sudah fasih."
        },
        {
          "jp": "Dans l’hypothèse où la grève continuerait demain, la conférence aurait lieu en ligne.",
          "reading": "/dɑ̃ li.pɔ.tɛz u/",
          "id": "Dalam skenario apabila pemogokan berlanjut besok, konferensi akan berlangsung daring."
        }
      ]
    }
  },
  "fr-b2-u7-kosakata-dasar": {
    "headline": "Mengenal Teknik Lampu Sorot Gagasan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Menyorot Poin Kunci Dalam Debat Lisan' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "ce qui m’inquiète",
        "reading": "/sə ki mɛ̃.kjɛt/",
        "meaning": "hal yang paling mencemaskan saya",
        "mnemonic": "Sangat efektif untuk membuka presentasi teks opini DELF B2 dengan sorotan tajam.",
        "speakText": "ce qui m’inquiète",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ce sont eux qui",
        "reading": "/sə sɔ̃ ø ki/",
        "meaning": "merekalah orang-orang yang",
        "mnemonic": "Saat menonjolkan pelaku jamak ('eux'), bingkainya wajib memakai 'ce sont' (bukan c’est).",
        "speakText": "ce sont eux qui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "c’est pour cela que",
        "reading": "/sɛ puʁ sə.la kə/",
        "meaning": "justru karena alasan itulah",
        "mnemonic": "Menghubungkan sebab sebelumnya dengan kesimpulan tindakan memakai penekanan 'que'.",
        "speakText": "c’est pour cela que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce qui importe véritablement aujourd’hui, c’est de réduire le gaspillage alimentaire.",
        "reading": "/sə ki ɛ̃.pɔʁt/",
        "meaning": "Hal yang benar-benar penting hari ini adalah menekan pemborosan pangan.",
        "mnemonic": "Subjek kata kerja pembuka sorotan -> Ce qui importe.",
        "speakText": "Ce qui importe véritablement aujourd’hui, c’est de réduire le gaspillage alimentaire.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "c’est moi qui suis",
        "reading": "/sɛ mwa ki sɥi/",
        "meaning": "sayalah yang (bertanggung jawab)",
        "mnemonic": "Kata kerja setelah 'qui' HARUS mengikuti 'moi' -> 'suis', bukan 'est'!",
        "speakText": "c’est moi qui suis",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-007",
      "title": "Menyorot Ide Utama & Penekanan Fokus di Debat (Mise en relief)",
      "formula": "C’est ... qui / que  •  Ce qui [Verba], c’est ...  •  Ce que [Subjek+Verba], c’est ...",
      "formulaReading": "/sə ki mɛ̃.pɔʁt sɛ/ • /sɛ puʁ sa kə/",
      "explanation": "Bimbing pendengar langsung ke inti gagasan Anda dalam pidato atau debat lisan DELF B2 dengan menonjolkan pelaku, tujuan, ataupun poin terpenting lewat struktur pembuka penekanan.",
      "examples": [
        {
          "jp": "Ce qui m’inquiète le plus dans cette loi, c’est son impact sur les petites communes.",
          "reading": "/sə ki mɛ̃.kjɛt sɛ/",
          "id": "Hal yang paling membuat saya cemas dari aturan ini adalah dampaknya terhadap desa-desa kecil."
        },
        {
          "jp": "C’est précisément grâce au dialogue social que cette crise a été résolue.",
          "reading": "/sɛ pʁe.si.ze.mɑ̃/",
          "id": "Justru berkat dialog sosiallah krisis ini berhasil diselesaikan."
        }
      ]
    }
  },
  "fr-b2-u7-kosakata-konteks": {
    "headline": "Menonjolkan Pelaku & Benda Jamak",
    "subtitle": "Perluas kosakata 'Menyorot Poin Kunci Dalam Debat Lisan' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "ce dont nous manquons",
        "reading": "/sə dɔ̃ nu mɑ̃.kɔ̃/",
        "meaning": "apa yang paling kurang dari kami",
        "mnemonic": "Karena 'manquer de', sorotan di depan pembuka kalimat memanggil 'Ce dont..., c’est de...'.",
        "speakText": "ce dont nous manquons",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "c’est uniquement ici que",
        "reading": "/sɛ y.nik.mɑ̃ i.si kə/",
        "meaning": "hanya di sinilah",
        "mnemonic": "Menonjolkan tempat atau waktu tetap memakai penghubung 'que' sesudahnya — dilarang 'où'!",
        "speakText": "c’est uniquement ici que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "c’est vous qui avez",
        "reading": "/sɛ vu ki a.ve/",
        "meaning": "Andalah yang telah",
        "mnemonic": "Prinsip sama: subjek 'vous' di depan 'qui' memaksa konjugasi kata kerja 'avez'.",
        "speakText": "c’est vous qui avez",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "C’est précisément grâce au dialogue social que nous éviterons ce blocage.",
        "reading": "/sɛ pʁe.si.ze.mɑ̃/",
        "meaning": "Justru berkat dialog sosiallah kita akan menghindari kebuntuan ini.",
        "mnemonic": "Penonjolan frasa preposisi selalu ditutup 'que'.",
        "speakText": "C’est précisément grâce au dialogue social que nous éviterons ce blocage.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce que je reproche",
        "reading": "/sə kə ʒə ʁə.pʁɔʃ/",
        "meaning": "hal yang saya kritisi",
        "mnemonic": "Menonjolkan objek keluhan secara beradab di ruang diskusi DELF B2: Ce que je reproche à...",
        "speakText": "ce que je reproche",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-007",
      "title": "Menyorot Ide Utama & Penekanan Fokus di Debat (Mise en relief)",
      "formula": "C’est ... qui / que  •  Ce qui [Verba], c’est ...  •  Ce que [Subjek+Verba], c’est ...",
      "formulaReading": "/sə ki mɛ̃.pɔʁt sɛ/ • /sɛ puʁ sa kə/",
      "explanation": "Bimbing pendengar langsung ke inti gagasan Anda dalam pidato atau debat lisan DELF B2 dengan menonjolkan pelaku, tujuan, ataupun poin terpenting lewat struktur pembuka penekanan.",
      "examples": [
        {
          "jp": "Ce qui m’inquiète le plus dans cette loi, c’est son impact sur les petites communes.",
          "reading": "/sə ki mɛ̃.kjɛt sɛ/",
          "id": "Hal yang paling membuat saya cemas dari aturan ini adalah dampaknya terhadap desa-desa kecil."
        },
        {
          "jp": "C’est précisément grâce au dialogue social que cette crise a été résolue.",
          "reading": "/sɛ pʁe.si.ze.mɑ̃/",
          "id": "Justru berkat dialog sosiallah krisis ini berhasil diselesaikan."
        }
      ]
    }
  },
  "fr-b2-u7-pola-utama": {
    "headline": "Menutup Penekanan Alasan Memakai Que",
    "subtitle": "Pahami rumus GP-FR-B2-007 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ce que les habitants réclament avant tout, ce sont des pistes cyclables sûres.",
        "reading": "/sə sɔ̃ de pist/",
        "meaning": "Apa yang paling warga tuntut adalah jalur sepeda yang aman.",
        "mnemonic": "Predikat sorotan berbentuk jamak -> ce sont.",
        "speakText": "Ce que les habitants réclament avant tout, ce sont des pistes cyclables sûres.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est toi seul qui connais le code exact de cette archive numérique.",
        "reading": "/sɛ twa sœl ki kɔ.nɛ/",
        "meaning": "Hanya kamulah sendiri yang mengetahui kode persis arsip digital ini.",
        "mnemonic": "Kata kerja di belakang 'toi qui' ikut 'tu' -> connais.",
        "speakText": "C’est toi seul qui connais le code exact de cette archive numérique.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce qui m’inquiète",
        "reading": "/sə ki mɛ̃.kjɛt/",
        "meaning": "hal yang paling mencemaskan saya",
        "mnemonic": "Sangat efektif untuk membuka presentasi teks opini DELF B2 dengan sorotan tajam.",
        "speakText": "ce qui m’inquiète",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "c’est pour cela que",
        "reading": "/sɛ puʁ sə.la kə/",
        "meaning": "justru karena alasan itulah",
        "mnemonic": "Menghubungkan sebab sebelumnya dengan kesimpulan tindakan memakai penekanan 'que'.",
        "speakText": "c’est pour cela que",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-007",
      "title": "Menyorot Ide Utama & Penekanan Fokus di Debat (Mise en relief)",
      "formula": "C’est ... qui / que  •  Ce qui [Verba], c’est ...  •  Ce que [Subjek+Verba], c’est ...",
      "formulaReading": "/sə ki mɛ̃.pɔʁt sɛ/ • /sɛ puʁ sa kə/",
      "explanation": "Bimbing pendengar langsung ke inti gagasan Anda dalam pidato atau debat lisan DELF B2 dengan menonjolkan pelaku, tujuan, ataupun poin terpenting lewat struktur pembuka penekanan.",
      "examples": [
        {
          "jp": "Ce qui m’inquiète le plus dans cette loi, c’est son impact sur les petites communes.",
          "reading": "/sə ki mɛ̃.kjɛt sɛ/",
          "id": "Hal yang paling membuat saya cemas dari aturan ini adalah dampaknya terhadap desa-desa kecil."
        },
        {
          "jp": "C’est précisément grâce au dialogue social que cette crise a été résolue.",
          "reading": "/sɛ pʁe.si.ze.mɑ̃/",
          "id": "Justru berkat dialog sosiallah krisis ini berhasil diselesaikan."
        }
      ]
    }
  },
  "fr-b2-u7-pola-terapan": {
    "headline": "Membuka Argumen Dengan Ce Qui",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-007 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ce dont je suis certain, c’est que ce quartier attirera beaucoup d’artisans.",
        "reading": "/sə dɔ̃ ʒə sɥi/",
        "meaning": "Hal yang membuat saya yakin adalah bahwa kawasan ini akan menarik banyak perajin.",
        "mnemonic": "Pasangan 'être certain DE' -> Ce dont.",
        "speakText": "Ce dont je suis certain, c’est que ce quartier attirera beaucoup d’artisans.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est uniquement en automne que la forêt offre ces couleurs spectaculaires.",
        "reading": "/sɛ.tɑ̃.no.tɔn kə/",
        "meaning": "Hanya pada musim gugurlah hutan tersebut menampilkan warna-warna spektakuler itu.",
        "mnemonic": "C’est + keterangan waktu + que (hindari quand/où!).",
        "speakText": "C’est uniquement en automne que la forêt offre ces couleurs spectaculaires.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce sont eux qui",
        "reading": "/sə sɔ̃ ø ki/",
        "meaning": "merekalah orang-orang yang",
        "mnemonic": "Saat menonjolkan pelaku jamak ('eux'), bingkainya wajib memakai 'ce sont' (bukan c’est).",
        "speakText": "ce sont eux qui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "c’est uniquement ici que",
        "reading": "/sɛ y.nik.mɑ̃ i.si kə/",
        "meaning": "hanya di sinilah",
        "mnemonic": "Menonjolkan tempat atau waktu tetap memakai penghubung 'que' sesudahnya — dilarang 'où'!",
        "speakText": "c’est uniquement ici que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-007",
      "title": "Menyorot Ide Utama & Penekanan Fokus di Debat (Mise en relief)",
      "formula": "C’est ... qui / que  •  Ce qui [Verba], c’est ...  •  Ce que [Subjek+Verba], c’est ...",
      "formulaReading": "/sə ki mɛ̃.pɔʁt sɛ/ • /sɛ puʁ sa kə/",
      "explanation": "Bimbing pendengar langsung ke inti gagasan Anda dalam pidato atau debat lisan DELF B2 dengan menonjolkan pelaku, tujuan, ataupun poin terpenting lewat struktur pembuka penekanan.",
      "examples": [
        {
          "jp": "Ce qui m’inquiète le plus dans cette loi, c’est son impact sur les petites communes.",
          "reading": "/sə ki mɛ̃.kjɛt sɛ/",
          "id": "Hal yang paling membuat saya cemas dari aturan ini adalah dampaknya terhadap desa-desa kecil."
        },
        {
          "jp": "C’est précisément grâce au dialogue social que cette crise a été résolue.",
          "reading": "/sɛ pʁe.si.ze.mɑ̃/",
          "id": "Justru berkat dialog sosiallah krisis ini berhasil diselesaikan."
        }
      ]
    }
  },
  "fr-b2-u7-dengar-baca": {
    "headline": "Menyelaraskan Kata Kerja C’est Moi Qui",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce qui importe véritablement aujourd’hui, c’est de réduire le gaspillage alimentaire.",
        "reading": "/sə ki ɛ̃.pɔʁt/",
        "meaning": "Hal yang benar-benar penting hari ini adalah menekan pemborosan pangan.",
        "mnemonic": "Subjek kata kerja pembuka sorotan -> Ce qui importe.",
        "speakText": "Ce qui importe véritablement aujourd’hui, c’est de réduire le gaspillage alimentaire.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "c’est pour cela que",
        "reading": "/sɛ puʁ sə.la kə/",
        "meaning": "justru karena alasan itulah",
        "mnemonic": "Menghubungkan sebab sebelumnya dengan kesimpulan tindakan memakai penekanan 'que'.",
        "speakText": "c’est pour cela que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ce dont nous manquons",
        "reading": "/sə dɔ̃ nu mɑ̃.kɔ̃/",
        "meaning": "apa yang paling kurang dari kami",
        "mnemonic": "Karena 'manquer de', sorotan di depan pembuka kalimat memanggil 'Ce dont..., c’est de...'.",
        "speakText": "ce dont nous manquons",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "ce sont eux qui",
        "reading": "/sə sɔ̃ ø ki/",
        "meaning": "merekalah orang-orang yang",
        "mnemonic": "Saat menonjolkan pelaku jamak ('eux'), bingkainya wajib memakai 'ce sont' (bukan c’est).",
        "speakText": "ce sont eux qui",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ce que je reproche",
        "reading": "/sə kə ʒə ʁə.pʁɔʃ/",
        "meaning": "hal yang saya kritisi",
        "mnemonic": "Menonjolkan objek keluhan secara beradab di ruang diskusi DELF B2: Ce que je reproche à...",
        "speakText": "ce que je reproche",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-007",
      "title": "Menyorot Ide Utama & Penekanan Fokus di Debat (Mise en relief)",
      "formula": "C’est ... qui / que  •  Ce qui [Verba], c’est ...  •  Ce que [Subjek+Verba], c’est ...",
      "formulaReading": "/sə ki mɛ̃.pɔʁt sɛ/ • /sɛ puʁ sa kə/",
      "explanation": "Bimbing pendengar langsung ke inti gagasan Anda dalam pidato atau debat lisan DELF B2 dengan menonjolkan pelaku, tujuan, ataupun poin terpenting lewat struktur pembuka penekanan.",
      "examples": [
        {
          "jp": "Ce qui m’inquiète le plus dans cette loi, c’est son impact sur les petites communes.",
          "reading": "/sə ki mɛ̃.kjɛt sɛ/",
          "id": "Hal yang paling membuat saya cemas dari aturan ini adalah dampaknya terhadap desa-desa kecil."
        },
        {
          "jp": "C’est précisément grâce au dialogue social que cette crise a été résolue.",
          "reading": "/sɛ pʁe.si.ze.mɑ̃/",
          "id": "Justru berkat dialog sosiallah krisis ini berhasil diselesaikan."
        }
      ]
    }
  },
  "fr-b2-u7-bicara-rakit": {
    "headline": "Mempertajam Posisi Pada Debat B2",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Menyorot Poin Kunci Dalam Debat Lisan'.",
    "items": [
      {
        "symbol": "Ce qui importe véritablement aujourd’hui, c’est de réduire le gaspillage alimentaire.",
        "reading": "/sə ki ɛ̃.pɔʁt/",
        "meaning": "Hal yang benar-benar penting hari ini adalah menekan pemborosan pangan.",
        "mnemonic": "Subjek kata kerja pembuka sorotan -> Ce qui importe.",
        "speakText": "Ce qui importe véritablement aujourd’hui, c’est de réduire le gaspillage alimentaire.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "c’est moi qui suis",
        "reading": "/sɛ mwa ki sɥi/",
        "meaning": "sayalah yang (bertanggung jawab)",
        "mnemonic": "Kata kerja setelah 'qui' HARUS mengikuti 'moi' -> 'suis', bukan 'est'!",
        "speakText": "c’est moi qui suis",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "C’est uniquement en automne que la forêt offre ces couleurs spectaculaires.",
        "reading": "/sɛ.tɑ̃.no.tɔn kə/",
        "meaning": "Hanya pada musim gugurlah hutan tersebut menampilkan warna-warna spektakuler itu.",
        "mnemonic": "C’est + keterangan waktu + que (hindari quand/où!).",
        "speakText": "C’est uniquement en automne que la forêt offre ces couleurs spectaculaires.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ce qui m’inquiète",
        "reading": "/sə ki mɛ̃.kjɛt/",
        "meaning": "hal yang paling mencemaskan saya",
        "mnemonic": "Sangat efektif untuk membuka presentasi teks opini DELF B2 dengan sorotan tajam.",
        "speakText": "ce qui m’inquiète",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "c’est vous qui avez",
        "reading": "/sɛ vu ki a.ve/",
        "meaning": "Andalah yang telah",
        "mnemonic": "Prinsip sama: subjek 'vous' di depan 'qui' memaksa konjugasi kata kerja 'avez'.",
        "speakText": "c’est vous qui avez",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-007",
      "title": "Menyorot Ide Utama & Penekanan Fokus di Debat (Mise en relief)",
      "formula": "C’est ... qui / que  •  Ce qui [Verba], c’est ...  •  Ce que [Subjek+Verba], c’est ...",
      "formulaReading": "/sə ki mɛ̃.pɔʁt sɛ/ • /sɛ puʁ sa kə/",
      "explanation": "Bimbing pendengar langsung ke inti gagasan Anda dalam pidato atau debat lisan DELF B2 dengan menonjolkan pelaku, tujuan, ataupun poin terpenting lewat struktur pembuka penekanan.",
      "examples": [
        {
          "jp": "Ce qui m’inquiète le plus dans cette loi, c’est son impact sur les petites communes.",
          "reading": "/sə ki mɛ̃.kjɛt sɛ/",
          "id": "Hal yang paling membuat saya cemas dari aturan ini adalah dampaknya terhadap desa-desa kecil."
        },
        {
          "jp": "C’est précisément grâce au dialogue social que cette crise a été résolue.",
          "reading": "/sɛ pʁe.si.ze.mɑ̃/",
          "id": "Justru berkat dialog sosiallah krisis ini berhasil diselesaikan."
        }
      ]
    }
  },
  "fr-b2-u8-kosakata-dasar": {
    "headline": "Memahami Pola Surat Terima Kasih",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Apresiasi, Maaf & Urutan Usai (Tuntas)' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "après avoir vérifié",
        "reading": "/a.pʁɛ.za.vwaʁ ve.ʁi.fje/",
        "meaning": "setelah selesai memeriksa",
        "mnemonic": "Sesudah kata depan 'après', JANGAN pernah pakai kata kerja dasar! Wajib 'avoir/être + lampau'.",
        "speakText": "après avoir vérifié",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "après être descendus",
        "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
        "meaning": "setelah kami/mereka turun",
        "mnemonic": "Verba gerak memakai 'être' + penyesuaian gender dan jamak pada subjek kalimat utama.",
        "speakText": "après être descendus",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "de ne pas avoir pu",
        "reading": "/də nə pɑ.za.vwaʁ py/",
        "meaning": "karena belum sempat / bisa",
        "mnemonic": "Negasi 'ne pas' menempel berdampingan tepat di DEPAN kata bantu 'avoir' atau 'être'.",
        "speakText": "de ne pas avoir pu",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Après avoir écouté tous les intervenants, la salle a posé plusieurs questions.",
        "reading": "/a.pʁɛ.za.vwaʁ e.ku.te/",
        "meaning": "Setelah selesai mendengarkan seluruh pembicara, hadirin mengajukan beberapa pertanyaan.",
        "mnemonic": "'Après' selalu menuntut avoir/être + lampau.",
        "speakText": "Après avoir écouté tous les intervenants, la salle a posé plusieurs questions.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "d’avoir répondu",
        "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
        "meaning": "karena telah membalas",
        "mnemonic": "Pasangan emas penutup dan pembuka email formal Prancis: Merci d’avoir + participe passé.",
        "speakText": "d’avoir répondu",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-008",
      "title": "Mengungkapkan Apresiasi, Tuduhan & Syarat Usai (Infinitif passé)",
      "formula": "Merci de / Félicitations pour / Reprocher à qqn de + avoir / être + Participe Passé  •  Après avoir / être + lampau",
      "formulaReading": "/mɛʁ.si da.vwaʁ e.kʁi/ • /a.pʁɛ.za.vwaʁ fi.ni/",
      "explanation": "Ungkapkan rasa terima kasih, pujian, permintaan maaf, atau urutan sesudah melakukan aksi oleh orang yang sama dengan menyatukan 'avoir / être' dasar + bentuk lampau (infinitif passé).",
      "examples": [
        {
          "jp": "Merci infiniment d’avoir répondu aussi rapidement à notre invitation.",
          "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
          "id": "Terima kasih sebesar-besarnya telah membalas undangan kami secepat ini."
        },
        {
          "jp": "Après être descendus du train, nous avons rejoint l’hôtel à pied.",
          "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
          "id": "Setelah turun dari kereta, kami berjalan kaki menuju hotel."
        }
      ]
    }
  },
  "fr-b2-u8-kosakata-konteks": {
    "headline": "Memasang Kata Après Dengan Tepat",
    "subtitle": "Perluas kosakata 'Apresiasi, Maaf & Urutan Usai (Tuntas)' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "après s’être reposée",
        "reading": "/a.pʁɛ sɛtʁ ʁə.po.ze/",
        "meaning": "setelah beristirahat (pr)",
        "mnemonic": "Kata kerja refleksif 'se reposer' selalu membawa 'être' -> sesuaikan '-e' jika subjeknya perempuan.",
        "speakText": "après s’être reposée",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pour avoir respecté",
        "reading": "/puʁ a.vwaʁ ʁɛs.pɛk.te/",
        "meaning": "karena telah mematuhi",
        "mnemonic": "Mengungkap sebab pujian atau alasan sanksi memakai 'pour avoir / être + participe passé'.",
        "speakText": "pour avoir respecté",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "avant d’avoir lu",
        "reading": "/a.vɑ̃ da.vwaʁ ly/",
        "meaning": "sebelum selesai membaca",
        "mnemonic": "Membandingkan aksi yang belum boleh dikerjakan sebelum aksi pendahulu benar-benar tuntas.",
        "speakText": "avant d’avoir lu",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Il regrette vivement de ne pas avoir vérifié la source avant de publier.",
        "reading": "/də nə pɑ.za.vwaʁ/",
        "meaning": "Dia sangat menyesal karena tidak memeriksa sumber terlebih dahulu sebelum menerbitkan.",
        "mnemonic": "Urutan negasi baku -> de ne pas avoir + lampau.",
        "speakText": "Il regrette vivement de ne pas avoir vérifié la source avant de publier.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "de nous avoir accueillis",
        "reading": "/də nu.za.vwaʁ a.kœ.ji/",
        "meaning": "karena telah menyambut kami",
        "mnemonic": "Objek 'nous' berada di sebelum 'avoir', sehingga participe 'accueillis' mendapat akhiran '-s'.",
        "speakText": "de nous avoir accueillis",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-008",
      "title": "Mengungkapkan Apresiasi, Tuduhan & Syarat Usai (Infinitif passé)",
      "formula": "Merci de / Félicitations pour / Reprocher à qqn de + avoir / être + Participe Passé  •  Après avoir / être + lampau",
      "formulaReading": "/mɛʁ.si da.vwaʁ e.kʁi/ • /a.pʁɛ.za.vwaʁ fi.ni/",
      "explanation": "Ungkapkan rasa terima kasih, pujian, permintaan maaf, atau urutan sesudah melakukan aksi oleh orang yang sama dengan menyatukan 'avoir / être' dasar + bentuk lampau (infinitif passé).",
      "examples": [
        {
          "jp": "Merci infiniment d’avoir répondu aussi rapidement à notre invitation.",
          "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
          "id": "Terima kasih sebesar-besarnya telah membalas undangan kami secepat ini."
        },
        {
          "jp": "Après être descendus du train, nous avons rejoint l’hôtel à pied.",
          "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
          "id": "Setelah turun dari kereta, kami berjalan kaki menuju hotel."
        }
      ]
    }
  },
  "fr-b2-u8-pola-utama": {
    "headline": "Menyusun Kalimat Sangkal Yang Rapi",
    "subtitle": "Pahami rumus GP-FR-B2-008 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Après s’être concertés toute la matinée, les élus ont voté le budget.",
        "reading": "/a.pʁɛ sɛtʁ kɔ̃.sɛʁ.te/",
        "meaning": "Setelah bermusyawarah sepanjang pagi, para anggota dewan mengesahkan anggaran.",
        "mnemonic": "Pronominal jamak -> Après s’être + -s.",
        "speakText": "Après s’être concertés toute la matinée, les élus ont voté le budget.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Je vous remercie sincèrement d’avoir transmis mon dossier à la commission.",
        "reading": "/da.vwaʁ tʁɑ̃s.mi/",
        "meaning": "Saya berterima kasih dengan tulus Anda telah meneruskan berkas saya ke komisi.",
        "mnemonic": "Apresiasi formal -> Merci / Remercier d’avoir...",
        "speakText": "Je vous remercie sincèrement d’avoir transmis mon dossier à la commission.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "après avoir vérifié",
        "reading": "/a.pʁɛ.za.vwaʁ ve.ʁi.fje/",
        "meaning": "setelah selesai memeriksa",
        "mnemonic": "Sesudah kata depan 'après', JANGAN pernah pakai kata kerja dasar! Wajib 'avoir/être + lampau'.",
        "speakText": "après avoir vérifié",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "de ne pas avoir pu",
        "reading": "/də nə pɑ.za.vwaʁ py/",
        "meaning": "karena belum sempat / bisa",
        "mnemonic": "Negasi 'ne pas' menempel berdampingan tepat di DEPAN kata bantu 'avoir' atau 'être'.",
        "speakText": "de ne pas avoir pu",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-008",
      "title": "Mengungkapkan Apresiasi, Tuduhan & Syarat Usai (Infinitif passé)",
      "formula": "Merci de / Félicitations pour / Reprocher à qqn de + avoir / être + Participe Passé  •  Après avoir / être + lampau",
      "formulaReading": "/mɛʁ.si da.vwaʁ e.kʁi/ • /a.pʁɛ.za.vwaʁ fi.ni/",
      "explanation": "Ungkapkan rasa terima kasih, pujian, permintaan maaf, atau urutan sesudah melakukan aksi oleh orang yang sama dengan menyatukan 'avoir / être' dasar + bentuk lampau (infinitif passé).",
      "examples": [
        {
          "jp": "Merci infiniment d’avoir répondu aussi rapidement à notre invitation.",
          "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
          "id": "Terima kasih sebesar-besarnya telah membalas undangan kami secepat ini."
        },
        {
          "jp": "Après être descendus du train, nous avons rejoint l’hôtel à pied.",
          "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
          "id": "Setelah turun dari kereta, kami berjalan kaki menuju hotel."
        }
      ]
    }
  },
  "fr-b2-u8-pola-terapan": {
    "headline": "Menyelaraskan Aksi Refleksif Usai",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-008 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Le fournisseur est sanctionné pour avoir livré ce matériel hors délai.",
        "reading": "/puʁ a.vwaʁ li.vʁe/",
        "meaning": "Pemasok itu dikenai sanksi karena telah mengirimkan perlengkapan melampaui batas waktu.",
        "mnemonic": "'pour avoir...' menunjukkan sebab aksi yang sudah lewat.",
        "speakText": "Le fournisseur est sanctionné pour avoir livré ce matériel hors délai.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Après être rentrée d’Irlande, Nadia a tout de suite rédigé son rapport.",
        "reading": "/a.pʁɛ.zɛtʁ ʁɑ̃.tʁe/",
        "meaning": "Setelah pulang dari Irlandia, Nadia langsung menyusun laporannya.",
        "mnemonic": "'être' + subjek perempuan -> rentrée.",
        "speakText": "Après être rentrée d’Irlande, Nadia a tout de suite rédigé son rapport.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "après être descendus",
        "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
        "meaning": "setelah kami/mereka turun",
        "mnemonic": "Verba gerak memakai 'être' + penyesuaian gender dan jamak pada subjek kalimat utama.",
        "speakText": "après être descendus",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "pour avoir respecté",
        "reading": "/puʁ a.vwaʁ ʁɛs.pɛk.te/",
        "meaning": "karena telah mematuhi",
        "mnemonic": "Mengungkap sebab pujian atau alasan sanksi memakai 'pour avoir / être + participe passé'.",
        "speakText": "pour avoir respecté",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-008",
      "title": "Mengungkapkan Apresiasi, Tuduhan & Syarat Usai (Infinitif passé)",
      "formula": "Merci de / Félicitations pour / Reprocher à qqn de + avoir / être + Participe Passé  •  Après avoir / être + lampau",
      "formulaReading": "/mɛʁ.si da.vwaʁ e.kʁi/ • /a.pʁɛ.za.vwaʁ fi.ni/",
      "explanation": "Ungkapkan rasa terima kasih, pujian, permintaan maaf, atau urutan sesudah melakukan aksi oleh orang yang sama dengan menyatukan 'avoir / être' dasar + bentuk lampau (infinitif passé).",
      "examples": [
        {
          "jp": "Merci infiniment d’avoir répondu aussi rapidement à notre invitation.",
          "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
          "id": "Terima kasih sebesar-besarnya telah membalas undangan kami secepat ini."
        },
        {
          "jp": "Après être descendus du train, nous avons rejoint l’hôtel à pied.",
          "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
          "id": "Setelah turun dari kereta, kami berjalan kaki menuju hotel."
        }
      ]
    }
  },
  "fr-b2-u8-dengar-baca": {
    "headline": "Menyampaikan Kritik Profesional Sopan",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Après avoir écouté tous les intervenants, la salle a posé plusieurs questions.",
        "reading": "/a.pʁɛ.za.vwaʁ e.ku.te/",
        "meaning": "Setelah selesai mendengarkan seluruh pembicara, hadirin mengajukan beberapa pertanyaan.",
        "mnemonic": "'Après' selalu menuntut avoir/être + lampau.",
        "speakText": "Après avoir écouté tous les intervenants, la salle a posé plusieurs questions.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de ne pas avoir pu",
        "reading": "/də nə pɑ.za.vwaʁ py/",
        "meaning": "karena belum sempat / bisa",
        "mnemonic": "Negasi 'ne pas' menempel berdampingan tepat di DEPAN kata bantu 'avoir' atau 'être'.",
        "speakText": "de ne pas avoir pu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "après s’être reposée",
        "reading": "/a.pʁɛ sɛtʁ ʁə.po.ze/",
        "meaning": "setelah beristirahat (pr)",
        "mnemonic": "Kata kerja refleksif 'se reposer' selalu membawa 'être' -> sesuaikan '-e' jika subjeknya perempuan.",
        "speakText": "après s’être reposée",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "après être descendus",
        "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
        "meaning": "setelah kami/mereka turun",
        "mnemonic": "Verba gerak memakai 'être' + penyesuaian gender dan jamak pada subjek kalimat utama.",
        "speakText": "après être descendus",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "de nous avoir accueillis",
        "reading": "/də nu.za.vwaʁ a.kœ.ji/",
        "meaning": "karena telah menyambut kami",
        "mnemonic": "Objek 'nous' berada di sebelum 'avoir', sehingga participe 'accueillis' mendapat akhiran '-s'.",
        "speakText": "de nous avoir accueillis",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-008",
      "title": "Mengungkapkan Apresiasi, Tuduhan & Syarat Usai (Infinitif passé)",
      "formula": "Merci de / Félicitations pour / Reprocher à qqn de + avoir / être + Participe Passé  •  Après avoir / être + lampau",
      "formulaReading": "/mɛʁ.si da.vwaʁ e.kʁi/ • /a.pʁɛ.za.vwaʁ fi.ni/",
      "explanation": "Ungkapkan rasa terima kasih, pujian, permintaan maaf, atau urutan sesudah melakukan aksi oleh orang yang sama dengan menyatukan 'avoir / être' dasar + bentuk lampau (infinitif passé).",
      "examples": [
        {
          "jp": "Merci infiniment d’avoir répondu aussi rapidement à notre invitation.",
          "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
          "id": "Terima kasih sebesar-besarnya telah membalas undangan kami secepat ini."
        },
        {
          "jp": "Après être descendus du train, nous avons rejoint l’hôtel à pied.",
          "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
          "id": "Setelah turun dari kereta, kami berjalan kaki menuju hotel."
        }
      ]
    }
  },
  "fr-b2-u8-bicara-rakit": {
    "headline": "Meringkas Urutan Kegiatan Seminar",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Apresiasi, Maaf & Urutan Usai (Tuntas)'.",
    "items": [
      {
        "symbol": "Après avoir écouté tous les intervenants, la salle a posé plusieurs questions.",
        "reading": "/a.pʁɛ.za.vwaʁ e.ku.te/",
        "meaning": "Setelah selesai mendengarkan seluruh pembicara, hadirin mengajukan beberapa pertanyaan.",
        "mnemonic": "'Après' selalu menuntut avoir/être + lampau.",
        "speakText": "Après avoir écouté tous les intervenants, la salle a posé plusieurs questions.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "d’avoir répondu",
        "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
        "meaning": "karena telah membalas",
        "mnemonic": "Pasangan emas penutup dan pembuka email formal Prancis: Merci d’avoir + participe passé.",
        "speakText": "d’avoir répondu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Après être rentrée d’Irlande, Nadia a tout de suite rédigé son rapport.",
        "reading": "/a.pʁɛ.zɛtʁ ʁɑ̃.tʁe/",
        "meaning": "Setelah pulang dari Irlandia, Nadia langsung menyusun laporannya.",
        "mnemonic": "'être' + subjek perempuan -> rentrée.",
        "speakText": "Après être rentrée d’Irlande, Nadia a tout de suite rédigé son rapport.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "après avoir vérifié",
        "reading": "/a.pʁɛ.za.vwaʁ ve.ʁi.fje/",
        "meaning": "setelah selesai memeriksa",
        "mnemonic": "Sesudah kata depan 'après', JANGAN pernah pakai kata kerja dasar! Wajib 'avoir/être + lampau'.",
        "speakText": "après avoir vérifié",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "avant d’avoir lu",
        "reading": "/a.vɑ̃ da.vwaʁ ly/",
        "meaning": "sebelum selesai membaca",
        "mnemonic": "Membandingkan aksi yang belum boleh dikerjakan sebelum aksi pendahulu benar-benar tuntas.",
        "speakText": "avant d’avoir lu",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-008",
      "title": "Mengungkapkan Apresiasi, Tuduhan & Syarat Usai (Infinitif passé)",
      "formula": "Merci de / Félicitations pour / Reprocher à qqn de + avoir / être + Participe Passé  •  Après avoir / être + lampau",
      "formulaReading": "/mɛʁ.si da.vwaʁ e.kʁi/ • /a.pʁɛ.za.vwaʁ fi.ni/",
      "explanation": "Ungkapkan rasa terima kasih, pujian, permintaan maaf, atau urutan sesudah melakukan aksi oleh orang yang sama dengan menyatukan 'avoir / être' dasar + bentuk lampau (infinitif passé).",
      "examples": [
        {
          "jp": "Merci infiniment d’avoir répondu aussi rapidement à notre invitation.",
          "reading": "/da.vwaʁ ʁe.pɔ̃.dy/",
          "id": "Terima kasih sebesar-besarnya telah membalas undangan kami secepat ini."
        },
        {
          "jp": "Après être descendus du train, nous avons rejoint l’hôtel à pied.",
          "reading": "/a.pʁɛ.zɛtʁ de.sɑ̃.dy/",
          "id": "Setelah turun dari kereta, kami berjalan kaki menuju hotel."
        }
      ]
    }
  },
  "fr-b2-u9-kosakata-dasar": {
    "headline": "Mengenal Penghubung Resmi Surat Pembaca",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Merajut Kohesi Esai & Surat Pembaca' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "en dépit de",
        "reading": "/ɑ̃ de.pi də/",
        "meaning": "meskipun ada (diikuti nomina)",
        "mnemonic": "Alternatif tingkat B2 untuk 'malgré'; wajib disambung kata benda, bukan kalimat lengkap.",
        "speakText": "en dépit de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "en raison d’une",
        "reading": "/ɑ̃ ʁɛ.zɔ̃ dyn/",
        "meaning": "dikarenakan adanya suatu (resmi)",
        "mnemonic": "Lebih netral dan formal daripada 'à cause de', sering terdengar di pengumuman SNCF.",
        "speakText": "en raison d’une",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "d’autant plus que",
        "reading": "/do.tɑ̃ ply kə/",
        "meaning": "terlebih lagi karena",
        "mnemonic": "Sangat disenangi korektor DELF B2 untuk menambah bobot argumen kedua secara persuasif.",
        "speakText": "d’autant plus que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "En dépit des difficultés budgétaires initiales, le festival maintient sa gratuité.",
        "reading": "/ɑ̃ de.pi de/",
        "meaning": "Meskipun menghadapi kesulitan anggaran awal, festival ini tetap mempertahankan akses gratis.",
        "mnemonic": "Sinonim resmi 'malgré les' -> En dépit des.",
        "speakText": "En dépit des difficultés budgétaires initiales, le festival maintient sa gratuité.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "étant donné que",
        "reading": "/e.tɑ̃ dɔ.ne kə/",
        "meaning": "mengingat fakta bahwa",
        "mnemonic": "Pembuka sebab di awal kalimat saat menyebutkan situasi yang sudah sama-sama diketahui.",
        "speakText": "étant donné que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-009",
      "title": "Merajut Kohesi Esai & Artikel Argumen Secara Akademis",
      "formula": "en raison de / du fait que / d’autant plus que  •  néanmoins / en dépit de / à l’inverse de",
      "formulaReading": "/ɑ̃ ʁɛ.zɔ̃ də/ • /ɑ̃ de.pi də/ • /ne.ɑ̃.mwɛ̃/",
      "explanation": "Kuasai konektor wacana berwibawa DELF B2 untuk membangun surat pembaca, esai pro-kontra, serta presentasi lisan yang koheren dan meyakinkan.",
      "examples": [
        {
          "jp": "En dépit des difficultés financières initiales, ce média indépendant a survécu.",
          "reading": "/ɑ̃ de.pi de/",
          "id": "Meskipun menghadapi kesulitan finansial awal, media independen ini berhasil bertahan."
        },
        {
          "jp": "Cette mesure est d’autant plus urgente que la sécheresse menace déjà les cultures.",
          "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
          "id": "Langkah ini semakin mendesak terlebih lagi karena kekeringan sudah mengancam panen."
        }
      ]
    }
  },
  "fr-b2-u9-kosakata-konteks": {
    "headline": "Mengganti Meski Pakai En Dépit De",
    "subtitle": "Perluas kosakata 'Merajut Kohesi Esai & Surat Pembaca' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "néanmoins",
        "reading": "/ne.ɑ̃.mwɛ̃/",
        "meaning": "walaupun demikian / namun tetap",
        "mnemonic": "Konektor pertentangan elegan pengganti 'pourtant / mais' di tengah esai formal.",
        "speakText": "néanmoins",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à l’inverse des",
        "reading": "/a lɛ̃.vɛʁs de/",
        "meaning": "berkebalikan dari",
        "mnemonic": "Membandingkan dua kelompok atau wilayah yang memperlihatkan tren bertolak belakang.",
        "speakText": "à l’inverse des",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "du fait de",
        "reading": "/dy fɛ də/",
        "meaning": "akibat / disebabkan oleh fakta",
        "mnemonic": "Mirip 'à cause de' namun bergaya jurnalistik netral dan diikuti nomina atau infinitif.",
        "speakText": "du fait de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cette mesure est d’autant plus urgente que les nappes phréatiques baissent encore.",
        "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
        "meaning": "Langkah ini semakin mendesak terlebih lagi karena cadangan air tanah terus menurun.",
        "mnemonic": "Penguat argumen utama B2 -> d’autant plus [sifat] que.",
        "speakText": "Cette mesure est d’autant plus urgente que les nappes phréatiques baissent encore.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par conséquent",
        "reading": "/paʁ kɔ̃.se.kɑ̃/",
        "meaning": "oleh karena itu / akibatnya",
        "mnemonic": "Penghubung kesimpulan logis paling rapi sesudah memaparkan bukti dan data.",
        "speakText": "par conséquent",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-009",
      "title": "Merajut Kohesi Esai & Artikel Argumen Secara Akademis",
      "formula": "en raison de / du fait que / d’autant plus que  •  néanmoins / en dépit de / à l’inverse de",
      "formulaReading": "/ɑ̃ ʁɛ.zɔ̃ də/ • /ɑ̃ de.pi də/ • /ne.ɑ̃.mwɛ̃/",
      "explanation": "Kuasai konektor wacana berwibawa DELF B2 untuk membangun surat pembaca, esai pro-kontra, serta presentasi lisan yang koheren dan meyakinkan.",
      "examples": [
        {
          "jp": "En dépit des difficultés financières initiales, ce média indépendant a survécu.",
          "reading": "/ɑ̃ de.pi de/",
          "id": "Meskipun menghadapi kesulitan finansial awal, media independen ini berhasil bertahan."
        },
        {
          "jp": "Cette mesure est d’autant plus urgente que la sécheresse menace déjà les cultures.",
          "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
          "id": "Langkah ini semakin mendesak terlebih lagi karena kekeringan sudah mengancam panen."
        }
      ]
    }
  },
  "fr-b2-u9-pola-utama": {
    "headline": "Memperkuat Alasan Ganda Dengan D’autant Plus",
    "subtitle": "Pahami rumus GP-FR-B2-009 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Étant donné que nous manquons de données récentes, il vaut mieux patienter.",
        "reading": "/e.tɑ̃ dɔ.ne kə/",
        "meaning": "Mengingat kita kekurangan data terkini, sebaiknya kita menunggu sejenak.",
        "mnemonic": "Sebab + kalimat utuh di awal -> Étant donné que.",
        "speakText": "Étant donné que nous manquons de données récentes, il vaut mieux patienter.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Le débat demeure vif ; néanmoins, plusieurs compromis constructifs émergent déjà.",
        "reading": "/ne.ɑ̃.mwɛ̃/",
        "meaning": "Perdebatan tetap sengit; namun demikian, sejumlah kompromi konstruktif mulai muncul.",
        "mnemonic": "Penghubung kontras elegan di tengah -> néanmoins.",
        "speakText": "Le débat demeure vif ; néanmoins, plusieurs compromis constructifs émergent déjà.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en dépit de",
        "reading": "/ɑ̃ de.pi də/",
        "meaning": "meskipun ada (diikuti nomina)",
        "mnemonic": "Alternatif tingkat B2 untuk 'malgré'; wajib disambung kata benda, bukan kalimat lengkap.",
        "speakText": "en dépit de",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "d’autant plus que",
        "reading": "/do.tɑ̃ ply kə/",
        "meaning": "terlebih lagi karena",
        "mnemonic": "Sangat disenangi korektor DELF B2 untuk menambah bobot argumen kedua secara persuasif.",
        "speakText": "d’autant plus que",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-009",
      "title": "Merajut Kohesi Esai & Artikel Argumen Secara Akademis",
      "formula": "en raison de / du fait que / d’autant plus que  •  néanmoins / en dépit de / à l’inverse de",
      "formulaReading": "/ɑ̃ ʁɛ.zɔ̃ də/ • /ɑ̃ de.pi də/ • /ne.ɑ̃.mwɛ̃/",
      "explanation": "Kuasai konektor wacana berwibawa DELF B2 untuk membangun surat pembaca, esai pro-kontra, serta presentasi lisan yang koheren dan meyakinkan.",
      "examples": [
        {
          "jp": "En dépit des difficultés financières initiales, ce média indépendant a survécu.",
          "reading": "/ɑ̃ de.pi de/",
          "id": "Meskipun menghadapi kesulitan finansial awal, media independen ini berhasil bertahan."
        },
        {
          "jp": "Cette mesure est d’autant plus urgente que la sécheresse menace déjà les cultures.",
          "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
          "id": "Langkah ini semakin mendesak terlebih lagi karena kekeringan sudah mengancam panen."
        }
      ]
    }
  },
  "fr-b2-u9-pola-terapan": {
    "headline": "Menunjukkan Sebab Resmi Du Fait De",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-009 dalam konteks nyata.",
    "items": [
      {
        "symbol": "La ligne ferroviaire ferme ce week-end en raison d’importants travaux de voie.",
        "reading": "/ɑ̃ ʁɛ.zɔ̃ dɛ̃.pɔʁ.tɑ̃/",
        "meaning": "Jalur kereta api ditutup akhir pekan ini dikarenakan perbaikan besar pada rel.",
        "mnemonic": "Pengumuman resmi sebab -> en raison de.",
        "speakText": "La ligne ferroviaire ferme ce week-end en raison d’importants travaux de voie.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "À l’inverse de son prédécesseur, la nouvelle maire privilégie les transports doux.",
        "reading": "/a lɛ̃.vɛʁs də/",
        "meaning": "Berkebalikan dari pendahulunya, wali kota baru memprioritaskan transportasi ramah lingkungan.",
        "mnemonic": "Kontras antar pihak/model -> À l’inverse de.",
        "speakText": "À l’inverse de son prédécesseur, la nouvelle maire privilégie les transports doux.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "en raison d’une",
        "reading": "/ɑ̃ ʁɛ.zɔ̃ dyn/",
        "meaning": "dikarenakan adanya suatu (resmi)",
        "mnemonic": "Lebih netral dan formal daripada 'à cause de', sering terdengar di pengumuman SNCF.",
        "speakText": "en raison d’une",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à l’inverse des",
        "reading": "/a lɛ̃.vɛʁs de/",
        "meaning": "berkebalikan dari",
        "mnemonic": "Membandingkan dua kelompok atau wilayah yang memperlihatkan tren bertolak belakang.",
        "speakText": "à l’inverse des",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-009",
      "title": "Merajut Kohesi Esai & Artikel Argumen Secara Akademis",
      "formula": "en raison de / du fait que / d’autant plus que  •  néanmoins / en dépit de / à l’inverse de",
      "formulaReading": "/ɑ̃ ʁɛ.zɔ̃ də/ • /ɑ̃ de.pi də/ • /ne.ɑ̃.mwɛ̃/",
      "explanation": "Kuasai konektor wacana berwibawa DELF B2 untuk membangun surat pembaca, esai pro-kontra, serta presentasi lisan yang koheren dan meyakinkan.",
      "examples": [
        {
          "jp": "En dépit des difficultés financières initiales, ce média indépendant a survécu.",
          "reading": "/ɑ̃ de.pi de/",
          "id": "Meskipun menghadapi kesulitan finansial awal, media independen ini berhasil bertahan."
        },
        {
          "jp": "Cette mesure est d’autant plus urgente que la sécheresse menace déjà les cultures.",
          "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
          "id": "Langkah ini semakin mendesak terlebih lagi karena kekeringan sudah mengancam panen."
        }
      ]
    }
  },
  "fr-b2-u9-dengar-baca": {
    "headline": "Mengontraskan Dua Sudut Pandang Artikel",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "En dépit des difficultés budgétaires initiales, le festival maintient sa gratuité.",
        "reading": "/ɑ̃ de.pi de/",
        "meaning": "Meskipun menghadapi kesulitan anggaran awal, festival ini tetap mempertahankan akses gratis.",
        "mnemonic": "Sinonim resmi 'malgré les' -> En dépit des.",
        "speakText": "En dépit des difficultés budgétaires initiales, le festival maintient sa gratuité.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "d’autant plus que",
        "reading": "/do.tɑ̃ ply kə/",
        "meaning": "terlebih lagi karena",
        "mnemonic": "Sangat disenangi korektor DELF B2 untuk menambah bobot argumen kedua secara persuasif.",
        "speakText": "d’autant plus que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "néanmoins",
        "reading": "/ne.ɑ̃.mwɛ̃/",
        "meaning": "walaupun demikian / namun tetap",
        "mnemonic": "Konektor pertentangan elegan pengganti 'pourtant / mais' di tengah esai formal.",
        "speakText": "néanmoins",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "en raison d’une",
        "reading": "/ɑ̃ ʁɛ.zɔ̃ dyn/",
        "meaning": "dikarenakan adanya suatu (resmi)",
        "mnemonic": "Lebih netral dan formal daripada 'à cause de', sering terdengar di pengumuman SNCF.",
        "speakText": "en raison d’une",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par conséquent",
        "reading": "/paʁ kɔ̃.se.kɑ̃/",
        "meaning": "oleh karena itu / akibatnya",
        "mnemonic": "Penghubung kesimpulan logis paling rapi sesudah memaparkan bukti dan data.",
        "speakText": "par conséquent",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-009",
      "title": "Merajut Kohesi Esai & Artikel Argumen Secara Akademis",
      "formula": "en raison de / du fait que / d’autant plus que  •  néanmoins / en dépit de / à l’inverse de",
      "formulaReading": "/ɑ̃ ʁɛ.zɔ̃ də/ • /ɑ̃ de.pi də/ • /ne.ɑ̃.mwɛ̃/",
      "explanation": "Kuasai konektor wacana berwibawa DELF B2 untuk membangun surat pembaca, esai pro-kontra, serta presentasi lisan yang koheren dan meyakinkan.",
      "examples": [
        {
          "jp": "En dépit des difficultés financières initiales, ce média indépendant a survécu.",
          "reading": "/ɑ̃ de.pi de/",
          "id": "Meskipun menghadapi kesulitan finansial awal, media independen ini berhasil bertahan."
        },
        {
          "jp": "Cette mesure est d’autant plus urgente que la sécheresse menace déjà les cultures.",
          "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
          "id": "Langkah ini semakin mendesak terlebih lagi karena kekeringan sudah mengancam panen."
        }
      ]
    }
  },
  "fr-b2-u9-bicara-rakit": {
    "headline": "Menyusun Transisi Paragraf Esai Argumen",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Merajut Kohesi Esai & Surat Pembaca'.",
    "items": [
      {
        "symbol": "En dépit des difficultés budgétaires initiales, le festival maintient sa gratuité.",
        "reading": "/ɑ̃ de.pi de/",
        "meaning": "Meskipun menghadapi kesulitan anggaran awal, festival ini tetap mempertahankan akses gratis.",
        "mnemonic": "Sinonim resmi 'malgré les' -> En dépit des.",
        "speakText": "En dépit des difficultés budgétaires initiales, le festival maintient sa gratuité.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "étant donné que",
        "reading": "/e.tɑ̃ dɔ.ne kə/",
        "meaning": "mengingat fakta bahwa",
        "mnemonic": "Pembuka sebab di awal kalimat saat menyebutkan situasi yang sudah sama-sama diketahui.",
        "speakText": "étant donné que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "À l’inverse de son prédécesseur, la nouvelle maire privilégie les transports doux.",
        "reading": "/a lɛ̃.vɛʁs də/",
        "meaning": "Berkebalikan dari pendahulunya, wali kota baru memprioritaskan transportasi ramah lingkungan.",
        "mnemonic": "Kontras antar pihak/model -> À l’inverse de.",
        "speakText": "À l’inverse de son prédécesseur, la nouvelle maire privilégie les transports doux.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "en dépit de",
        "reading": "/ɑ̃ de.pi də/",
        "meaning": "meskipun ada (diikuti nomina)",
        "mnemonic": "Alternatif tingkat B2 untuk 'malgré'; wajib disambung kata benda, bukan kalimat lengkap.",
        "speakText": "en dépit de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "du fait de",
        "reading": "/dy fɛ də/",
        "meaning": "akibat / disebabkan oleh fakta",
        "mnemonic": "Mirip 'à cause de' namun bergaya jurnalistik netral dan diikuti nomina atau infinitif.",
        "speakText": "du fait de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-009",
      "title": "Merajut Kohesi Esai & Artikel Argumen Secara Akademis",
      "formula": "en raison de / du fait que / d’autant plus que  •  néanmoins / en dépit de / à l’inverse de",
      "formulaReading": "/ɑ̃ ʁɛ.zɔ̃ də/ • /ɑ̃ de.pi də/ • /ne.ɑ̃.mwɛ̃/",
      "explanation": "Kuasai konektor wacana berwibawa DELF B2 untuk membangun surat pembaca, esai pro-kontra, serta presentasi lisan yang koheren dan meyakinkan.",
      "examples": [
        {
          "jp": "En dépit des difficultés financières initiales, ce média indépendant a survécu.",
          "reading": "/ɑ̃ de.pi de/",
          "id": "Meskipun menghadapi kesulitan finansial awal, media independen ini berhasil bertahan."
        },
        {
          "jp": "Cette mesure est d’autant plus urgente que la sécheresse menace déjà les cultures.",
          "reading": "/do.tɑ̃ ply.zyʁ.ʒɑ̃t kə/",
          "id": "Langkah ini semakin mendesak terlebih lagi karena kekeringan sudah mengancam panen."
        }
      ]
    }
  },
  "fr-b2-u10-kosakata-dasar": {
    "headline": "Membedakan Kerja Sendiri vs Jasa Orang",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Jasa Layanan, Pengaruh & Pembiaran' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "faire réparer",
        "reading": "/fɛʁ ʁe.pa.ʁe/",
        "meaning": "memerintahkan / menservis (lewat montir)",
        "mnemonic": "Jika Anda membawa sepeda rusak ke bengkel, wajib pakai 'faire réparer' alih-alih 'réparer'.",
        "speakText": "faire réparer",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se faire vacciner",
        "reading": "/sə fɛʁ vak.si.ne/",
        "meaning": "pergi divaksinasi oleh tenaga medis",
        "mnemonic": "Menggambarkan layanan kesehatan atau salon yang diterima tubuh kita lewat orang lain.",
        "speakText": "se faire vacciner",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "fait construire",
        "reading": "/fɛ kɔ̃s.tʁɥiʁ/",
        "meaning": "telah membangun lewat kontraktor (beku)",
        "mnemonic": "Hukum emas: 'fait' tepat sebelum verba dasar TIDAK pernah mendapat '-e' ataupun '-s'!",
        "speakText": "fait construire",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "La ville a fait rénover l’ancien théâtre par une équipe d’artisans locaux.",
        "reading": "/a fɛ ʁe.nɔ.ve/",
        "meaning": "Pemerintah kota merenovasi teater lama melalui tim perajin lokal.",
        "mnemonic": "Kausatif lewat pihak lain -> fait rénover.",
        "speakText": "La ville a fait rénover l’ancien théâtre par une équipe d’artisans locaux.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se faire comprendre",
        "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
        "meaning": "membuat dirinya dipahami orang lain",
        "mnemonic": "Ketrampilan komunikasi B2: mampu mengutarakan maksud meski sesekali mencari kosakata.",
        "speakText": "se faire comprendre",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-010",
      "title": "Menyuruh Pihak Lain Mengerjakan & Membiarkan Sesuatu (faire / laisser)",
      "formula": "Subjek + faire (sesuai waktu) + Verba Dasar  •  se faire + [réparer / couper / comprendre]",
      "formulaReading": "/fɛʁ kɔ̃s.tʁɥiʁ/ • /sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
      "explanation": "Nyatakan tindakan yang dilakukan lewat jasa profesional atau penyebab tidak langsung memakai konstruksi kausatif 'faire + verba dasar', serta izin dengan 'laisser + verba dasar'.",
      "examples": [
        {
          "jp": "J’ai fait réparer mon vélo cassé chez l’artisan du quartier.",
          "reading": "/ʒe fɛ ʁe.pa.ʁe/",
          "id": "Saya menyuruh perajin kawasan ini memperbaiki sepeda saya yang rusak (menyervis sepeda)."
        },
        {
          "jp": "Même avec un accent léger, elle arrive très bien à se faire comprendre.",
          "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
          "id": "Bahkan dengan aksen ringan, dia mampu membuat dirinya dipahami dengan baik."
        }
      ]
    }
  },
  "fr-b2-u10-kosakata-konteks": {
    "headline": "Memakai Jasa Layanan Sehari-hari",
    "subtitle": "Perluas kosakata 'Jasa Layanan, Pengaruh & Pembiaran' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "fait réfléchir",
        "reading": "/fɛ ʁe.fle.ʃiʁ/",
        "meaning": "membuat (orang) berpikir / merenung",
        "mnemonic": "Pengaruh intelektual dari sebuah film, buku, atau debat yang mendorong audiens merenung.",
        "speakText": "fait réfléchir",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "laissé choisir",
        "reading": "/lɛ.se ʃwa.ziʁ/",
        "meaning": "membiarkan / mengizinkan memilih",
        "mnemonic": "'laisser + verba dasar' menyatakan kita memberi kebebasan atau tidak menghalangi pihak lain.",
        "speakText": "laissé choisir",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "se faire couper les cheveux",
        "reading": "/ku.pe le ʃə.vø/",
        "meaning": "pergi potong rambut ke salon",
        "mnemonic": "Bila hanya mengatakan 'Je coupe mes cheveux', artinya Anda menggunting sendiri di depan cermin!",
        "speakText": "se faire couper les cheveux",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ne laissez pas ces documents confidentiels traîner sur les tables ouvertes.",
        "reading": "/lɛ.se pɑ ... tʁɛ.ne/",
        "meaning": "Jangan biarkan dokumen-dokumen rahasia ini berserakan di atas meja terbuka.",
        "mnemonic": "Larangan pembiaran -> Ne laissez pas + infinitif.",
        "speakText": "Ne laissez pas ces documents confidentiels traîner sur les tables ouvertes.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a fait publier",
        "reading": "/a fɛ py.bli.je/",
        "meaning": "telah menerbitkan lewat penerbit",
        "mnemonic": "Penulis tidak mencetak bukunya sendiri; penerbitlah yang mencetak dan merilis karyanya.",
        "speakText": "a fait publier",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-010",
      "title": "Menyuruh Pihak Lain Mengerjakan & Membiarkan Sesuatu (faire / laisser)",
      "formula": "Subjek + faire (sesuai waktu) + Verba Dasar  •  se faire + [réparer / couper / comprendre]",
      "formulaReading": "/fɛʁ kɔ̃s.tʁɥiʁ/ • /sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
      "explanation": "Nyatakan tindakan yang dilakukan lewat jasa profesional atau penyebab tidak langsung memakai konstruksi kausatif 'faire + verba dasar', serta izin dengan 'laisser + verba dasar'.",
      "examples": [
        {
          "jp": "J’ai fait réparer mon vélo cassé chez l’artisan du quartier.",
          "reading": "/ʒe fɛ ʁe.pa.ʁe/",
          "id": "Saya menyuruh perajin kawasan ini memperbaiki sepeda saya yang rusak (menyervis sepeda)."
        },
        {
          "jp": "Même avec un accent léger, elle arrive très bien à se faire comprendre.",
          "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
          "id": "Bahkan dengan aksen ringan, dia mampu membuat dirinya dipahami dengan baik."
        }
      ]
    }
  },
  "fr-b2-u10-pola-utama": {
    "headline": "Menjaga Bentuk Beku Fait Sebelum Infinitif",
    "subtitle": "Pahami rumus GP-FR-B2-010 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Les deux affiches que l’agence a fait imprimer sont déjà exposées en gare.",
        "reading": "/a fɛ ɛ̃.pʁi.me/",
        "meaning": "Kedua poster yang dicetak oleh agensi tersebut sudah dipajang di stasiun.",
        "mnemonic": "'fait' + kata kerja dasar selalu beku -> a fait imprimer.",
        "speakText": "Les deux affiches que l’agence a fait imprimer sont déjà exposées en gare.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Même en pleine réunion animée, cette jeune oratrice sait se faire écouter.",
        "reading": "/sə fɛʁ e.ku.te/",
        "meaning": "Bahkan di tengah rapat yang ramai, pembicara muda ini tahu cara membuat dirinya didengar.",
        "mnemonic": "Pola 'se faire + verba dasar' -> se faire écouter.",
        "speakText": "Même en pleine réunion animée, cette jeune oratrice sait se faire écouter.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "faire réparer",
        "reading": "/fɛʁ ʁe.pa.ʁe/",
        "meaning": "memerintahkan / menservis (lewat montir)",
        "mnemonic": "Jika Anda membawa sepeda rusak ke bengkel, wajib pakai 'faire réparer' alih-alih 'réparer'.",
        "speakText": "faire réparer",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "fait construire",
        "reading": "/fɛ kɔ̃s.tʁɥiʁ/",
        "meaning": "telah membangun lewat kontraktor (beku)",
        "mnemonic": "Hukum emas: 'fait' tepat sebelum verba dasar TIDAK pernah mendapat '-e' ataupun '-s'!",
        "speakText": "fait construire",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-010",
      "title": "Menyuruh Pihak Lain Mengerjakan & Membiarkan Sesuatu (faire / laisser)",
      "formula": "Subjek + faire (sesuai waktu) + Verba Dasar  •  se faire + [réparer / couper / comprendre]",
      "formulaReading": "/fɛʁ kɔ̃s.tʁɥiʁ/ • /sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
      "explanation": "Nyatakan tindakan yang dilakukan lewat jasa profesional atau penyebab tidak langsung memakai konstruksi kausatif 'faire + verba dasar', serta izin dengan 'laisser + verba dasar'.",
      "examples": [
        {
          "jp": "J’ai fait réparer mon vélo cassé chez l’artisan du quartier.",
          "reading": "/ʒe fɛ ʁe.pa.ʁe/",
          "id": "Saya menyuruh perajin kawasan ini memperbaiki sepeda saya yang rusak (menyervis sepeda)."
        },
        {
          "jp": "Même avec un accent léger, elle arrive très bien à se faire comprendre.",
          "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
          "id": "Bahkan dengan aksen ringan, dia mampu membuat dirinya dipahami dengan baik."
        }
      ]
    }
  },
  "fr-b2-u10-pola-terapan": {
    "headline": "Memicu Kesadaran Atau Tawa Pendengar",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-B2-010 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Le directeur a fait relire le contrat entier à sa conseillère juridique.",
        "reading": "/a fɛ ʁə.liʁ/",
        "meaning": "Direktur meminta penasihat hukumnya membaca ulang keseluruhan kontrak tersebut.",
        "mnemonic": "Dua objek kausatif -> fait + infinitif + à [pelaku].",
        "speakText": "Le directeur a fait relire le contrat entier à sa conseillère juridique.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ce débat télévisé très nuancé fait réfléchir beaucoup d’électeurs indécis.",
        "reading": "/fɛ ʁe.fle.ʃiʁ/",
        "meaning": "Debat televisi yang sangat berimbang ini membuat banyak pemilih bimbang berpikir mendalam.",
        "mnemonic": "'faire réfléchir quelqu'un' tanpa preposisi.",
        "speakText": "Ce débat télévisé très nuancé fait réfléchir beaucoup d’électeurs indécis.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se faire vacciner",
        "reading": "/sə fɛʁ vak.si.ne/",
        "meaning": "pergi divaksinasi oleh tenaga medis",
        "mnemonic": "Menggambarkan layanan kesehatan atau salon yang diterima tubuh kita lewat orang lain.",
        "speakText": "se faire vacciner",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "laissé choisir",
        "reading": "/lɛ.se ʃwa.ziʁ/",
        "meaning": "membiarkan / mengizinkan memilih",
        "mnemonic": "'laisser + verba dasar' menyatakan kita memberi kebebasan atau tidak menghalangi pihak lain.",
        "speakText": "laissé choisir",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-010",
      "title": "Menyuruh Pihak Lain Mengerjakan & Membiarkan Sesuatu (faire / laisser)",
      "formula": "Subjek + faire (sesuai waktu) + Verba Dasar  •  se faire + [réparer / couper / comprendre]",
      "formulaReading": "/fɛʁ kɔ̃s.tʁɥiʁ/ • /sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
      "explanation": "Nyatakan tindakan yang dilakukan lewat jasa profesional atau penyebab tidak langsung memakai konstruksi kausatif 'faire + verba dasar', serta izin dengan 'laisser + verba dasar'.",
      "examples": [
        {
          "jp": "J’ai fait réparer mon vélo cassé chez l’artisan du quartier.",
          "reading": "/ʒe fɛ ʁe.pa.ʁe/",
          "id": "Saya menyuruh perajin kawasan ini memperbaiki sepeda saya yang rusak (menyervis sepeda)."
        },
        {
          "jp": "Même avec un accent léger, elle arrive très bien à se faire comprendre.",
          "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
          "id": "Bahkan dengan aksen ringan, dia mampu membuat dirinya dipahami dengan baik."
        }
      ]
    }
  },
  "fr-b2-u10-dengar-baca": {
    "headline": "Memberi Izin Bebas Lewat Kata Laisser",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks B2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "La ville a fait rénover l’ancien théâtre par une équipe d’artisans locaux.",
        "reading": "/a fɛ ʁe.nɔ.ve/",
        "meaning": "Pemerintah kota merenovasi teater lama melalui tim perajin lokal.",
        "mnemonic": "Kausatif lewat pihak lain -> fait rénover.",
        "speakText": "La ville a fait rénover l’ancien théâtre par une équipe d’artisans locaux.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "fait construire",
        "reading": "/fɛ kɔ̃s.tʁɥiʁ/",
        "meaning": "telah membangun lewat kontraktor (beku)",
        "mnemonic": "Hukum emas: 'fait' tepat sebelum verba dasar TIDAK pernah mendapat '-e' ataupun '-s'!",
        "speakText": "fait construire",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "fait réfléchir",
        "reading": "/fɛ ʁe.fle.ʃiʁ/",
        "meaning": "membuat (orang) berpikir / merenung",
        "mnemonic": "Pengaruh intelektual dari sebuah film, buku, atau debat yang mendorong audiens merenung.",
        "speakText": "fait réfléchir",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "se faire vacciner",
        "reading": "/sə fɛʁ vak.si.ne/",
        "meaning": "pergi divaksinasi oleh tenaga medis",
        "mnemonic": "Menggambarkan layanan kesehatan atau salon yang diterima tubuh kita lewat orang lain.",
        "speakText": "se faire vacciner",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "a fait publier",
        "reading": "/a fɛ py.bli.je/",
        "meaning": "telah menerbitkan lewat penerbit",
        "mnemonic": "Penulis tidak mencetak bukunya sendiri; penerbitlah yang mencetak dan merilis karyanya.",
        "speakText": "a fait publier",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-010",
      "title": "Menyuruh Pihak Lain Mengerjakan & Membiarkan Sesuatu (faire / laisser)",
      "formula": "Subjek + faire (sesuai waktu) + Verba Dasar  •  se faire + [réparer / couper / comprendre]",
      "formulaReading": "/fɛʁ kɔ̃s.tʁɥiʁ/ • /sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
      "explanation": "Nyatakan tindakan yang dilakukan lewat jasa profesional atau penyebab tidak langsung memakai konstruksi kausatif 'faire + verba dasar', serta izin dengan 'laisser + verba dasar'.",
      "examples": [
        {
          "jp": "J’ai fait réparer mon vélo cassé chez l’artisan du quartier.",
          "reading": "/ʒe fɛ ʁe.pa.ʁe/",
          "id": "Saya menyuruh perajin kawasan ini memperbaiki sepeda saya yang rusak (menyervis sepeda)."
        },
        {
          "jp": "Même avec un accent léger, elle arrive très bien à se faire comprendre.",
          "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
          "id": "Bahkan dengan aksen ringan, dia mampu membuat dirinya dipahami dengan baik."
        }
      ]
    }
  },
  "fr-b2-u10-bicara-rakit": {
    "headline": "Menghubungkan Dua Pelaku Memakai Par/À",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Jasa Layanan, Pengaruh & Pembiaran'.",
    "items": [
      {
        "symbol": "La ville a fait rénover l’ancien théâtre par une équipe d’artisans locaux.",
        "reading": "/a fɛ ʁe.nɔ.ve/",
        "meaning": "Pemerintah kota merenovasi teater lama melalui tim perajin lokal.",
        "mnemonic": "Kausatif lewat pihak lain -> fait rénover.",
        "speakText": "La ville a fait rénover l’ancien théâtre par une équipe d’artisans locaux.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se faire comprendre",
        "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
        "meaning": "membuat dirinya dipahami orang lain",
        "mnemonic": "Ketrampilan komunikasi B2: mampu mengutarakan maksud meski sesekali mencari kosakata.",
        "speakText": "se faire comprendre",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ce débat télévisé très nuancé fait réfléchir beaucoup d’électeurs indécis.",
        "reading": "/fɛ ʁe.fle.ʃiʁ/",
        "meaning": "Debat televisi yang sangat berimbang ini membuat banyak pemilih bimbang berpikir mendalam.",
        "mnemonic": "'faire réfléchir quelqu'un' tanpa preposisi.",
        "speakText": "Ce débat télévisé très nuancé fait réfléchir beaucoup d’électeurs indécis.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "faire réparer",
        "reading": "/fɛʁ ʁe.pa.ʁe/",
        "meaning": "memerintahkan / menservis (lewat montir)",
        "mnemonic": "Jika Anda membawa sepeda rusak ke bengkel, wajib pakai 'faire réparer' alih-alih 'réparer'.",
        "speakText": "faire réparer",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "se faire couper les cheveux",
        "reading": "/ku.pe le ʃə.vø/",
        "meaning": "pergi potong rambut ke salon",
        "mnemonic": "Bila hanya mengatakan 'Je coupe mes cheveux', artinya Anda menggunting sendiri di depan cermin!",
        "speakText": "se faire couper les cheveux",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-B2-010",
      "title": "Menyuruh Pihak Lain Mengerjakan & Membiarkan Sesuatu (faire / laisser)",
      "formula": "Subjek + faire (sesuai waktu) + Verba Dasar  •  se faire + [réparer / couper / comprendre]",
      "formulaReading": "/fɛʁ kɔ̃s.tʁɥiʁ/ • /sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
      "explanation": "Nyatakan tindakan yang dilakukan lewat jasa profesional atau penyebab tidak langsung memakai konstruksi kausatif 'faire + verba dasar', serta izin dengan 'laisser + verba dasar'.",
      "examples": [
        {
          "jp": "J’ai fait réparer mon vélo cassé chez l’artisan du quartier.",
          "reading": "/ʒe fɛ ʁe.pa.ʁe/",
          "id": "Saya menyuruh perajin kawasan ini memperbaiki sepeda saya yang rusak (menyervis sepeda)."
        },
        {
          "jp": "Même avec un accent léger, elle arrive très bien à se faire comprendre.",
          "reading": "/sə fɛʁ kɔ̃.pʁɑ̃dʁ/",
          "id": "Bahkan dengan aksen ringan, dia mampu membuat dirinya dipahami dengan baik."
        }
      ]
    }
  },
  "fr-c1-u1-kosakata-dasar": {
    "headline": "Mengenal Jejak Peristiwa Sejarah",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Membaca Narasi Sastra & Sejarah' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "publia",
        "reading": "/py.bli.ja/",
        "meaning": "menerbitkan (kala sejarah)",
        "mnemonic": "Akhiran '-a' menjadi penanda utama narasi lampau cetak orang ketiga untuk verba '-er'.",
        "speakText": "publia",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "décidèrent",
        "reading": "/de.si.dɛʁ/",
        "meaning": "mereka memutuskan (kala sejarah)",
        "mnemonic": "Akhiran '-èrent' muncul seragam pada subjek jamak dalam buku sejarah dan dongeng.",
        "speakText": "décidèrent",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "eut achevé",
        "reading": "/y.taʃ.ve/",
        "meaning": "telah selesai menuntaskan",
        "mnemonic": "Menggantikan bentuk lampau pendahulu persis sesudah 'dès que' atau 'aussitôt que' di sastra.",
        "speakText": "eut achevé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Dès que la chercheuse eut terminé ses fouilles, l’université publia le bilan.",
        "reading": "/y tɛʁ.mi.ne/",
        "meaning": "Begitu peneliti itu menyelesaikan penggaliannya, universitas menerbitkan laporan resminya.",
        "mnemonic": "Urutan cepat sejarah -> eut terminé + publia.",
        "speakText": "Dès que la chercheuse eut terminé ses fouilles, l’université publia le bilan.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "furent surpris",
        "reading": "/fyʁ syʁ.pʁi/",
        "meaning": "mereka terkejut (sejarah, tanpa topi)",
        "mnemonic": "Jangan memakai topi sirkumfleks pada fakta lampau: tulis 'ils furent', bukan *ils fûrent!",
        "speakText": "furent surpris",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-001",
      "title": "Membaca Narasi Sastra & Sejarah (Passé simple & Antérieur)",
      "formula": "Aksi Utama: -a / -it / -ut / fut / eut  •  Dès que + [eut / fut] + Participe Passé",
      "formulaReading": "/il dy.ta.lɔʁ paʁ.tiʁ/ • /dɛ kil y tɛʁ.mi.ne/",
      "explanation": "Kuasai kala lampau sastra dan jurnalisme sejarah agar lancar memahami novel Prancis, biografi resmi, dan esai budaya DALF C1 tanpa tertukar dengan kala lisan.",
      "examples": [
        {
          "jp": "Dès que la chercheuse eut achevé ses travaux, l’académie publia ses résultats.",
          "reading": "/dɛ kə la ʃɛʁ.ʃœz y.taʃ.ve/",
          "id": "Begitu peneliti itu menuntaskan karyanya, akademi langsung menerbitkan hasilnya."
        },
        {
          "jp": "Les habitants décidèrent alors de préserver ce patrimoine architectural.",
          "reading": "/de.si.dɛʁ a.lɔʁ/",
          "id": "Para penduduk pada saat itu pun memutuskan untuk melestarikan warisan arsitektur ini."
        }
      ]
    }
  },
  "fr-c1-u1-kosakata-konteks": {
    "headline": "Membedakan Aksi Tunggal & Jamak",
    "subtitle": "Perluas kosakata 'Membaca Narasi Sastra & Sejarah' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "prit la parole",
        "reading": "/pʁi la pa.ʁɔl/",
        "meaning": "mengangkat suara / mulai berbicara",
        "mnemonic": "Kata kerja 'prendre' turun menjadi bentuk singkat 'prit' dalam prosa biografi.",
        "speakText": "prit la parole",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "durent renoncer",
        "reading": "/dyʁ ʁə.nɔ̃.se/",
        "meaning": "mereka terpaksa menyerah / batal",
        "mnemonic": "Dari kata kerja 'devoir', bentuk sejarahnya berujung '-ut / -urent'.",
        "speakText": "durent renoncer",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "entra en vigueur",
        "reading": "/ɑ̃.tʁa ɑ̃ vi.ɡœʁ/",
        "meaning": "mulai berlaku sah (hukum/sejarah)",
        "mnemonic": "Frasa baku sejarah hukum & ketatanegaraan saat undang-undang resmi dijalankan.",
        "speakText": "entra en vigueur",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "En 1905, les députés adoptèrent un texte fondateur après de longs débats.",
        "reading": "/a.dɔp.tɛʁ/",
        "meaning": "Pada tahun 1905, para anggota parlemen mengesahkan naskah dasar setelah debat panjang.",
        "mnemonic": "Jamak -er sejarah -> adoptèrent.",
        "speakText": "En 1905, les députés adoptèrent un texte fondateur après de longs débats.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "fut-il",
        "reading": "/fy.til/",
        "meaning": "baru saja dia ... (inversi cepat)",
        "mnemonic": "Setelah pembuka 'À peine' dalam novel, kata bantu lampau 'eut/fut' dibalik mendahului subjek.",
        "speakText": "fut-il",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-001",
      "title": "Membaca Narasi Sastra & Sejarah (Passé simple & Antérieur)",
      "formula": "Aksi Utama: -a / -it / -ut / fut / eut  •  Dès que + [eut / fut] + Participe Passé",
      "formulaReading": "/il dy.ta.lɔʁ paʁ.tiʁ/ • /dɛ kil y tɛʁ.mi.ne/",
      "explanation": "Kuasai kala lampau sastra dan jurnalisme sejarah agar lancar memahami novel Prancis, biografi resmi, dan esai budaya DALF C1 tanpa tertukar dengan kala lisan.",
      "examples": [
        {
          "jp": "Dès que la chercheuse eut achevé ses travaux, l’académie publia ses résultats.",
          "reading": "/dɛ kə la ʃɛʁ.ʃœz y.taʃ.ve/",
          "id": "Begitu peneliti itu menuntaskan karyanya, akademi langsung menerbitkan hasilnya."
        },
        {
          "jp": "Les habitants décidèrent alors de préserver ce patrimoine architectural.",
          "reading": "/de.si.dɛʁ a.lɔʁ/",
          "id": "Para penduduk pada saat itu pun memutuskan untuk melestarikan warisan arsitektur ini."
        }
      ]
    }
  },
  "fr-c1-u1-pola-utama": {
    "headline": "Menangkap Urutan Cepat Dua Peristiwa",
    "subtitle": "Pahami rumus GP-FR-C1-001 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Aussitôt qu’ils furent sortis de la salle, la presse diffusa la dépêche.",
        "reading": "/kil fyʁ sɔʁ.ti/",
        "meaning": "Segera setelah mereka keluar dari ruang sidang, pers langsung menyebarkan berita.",
        "mnemonic": "'être' sejarah jamak -> furent sortis.",
        "speakText": "Aussitôt qu’ils furent sortis de la salle, la presse diffusa la dépêche.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "À peine eut-il prononcé sa dernière phrase que le public se leva d’un bloc.",
        "reading": "/y.til pʁɔ.nɔ̃.se/",
        "meaning": "Baru saja dia mengucapkan kalimat terakhirnya, seluruh penonton serentak berdiri.",
        "mnemonic": "Inversi sastra 'À peine' -> eut-il prononcé.",
        "speakText": "À peine eut-il prononcé sa dernière phrase que le public se leva d’un bloc.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "publia",
        "reading": "/py.bli.ja/",
        "meaning": "menerbitkan (kala sejarah)",
        "mnemonic": "Akhiran '-a' menjadi penanda utama narasi lampau cetak orang ketiga untuk verba '-er'.",
        "speakText": "publia",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "eut achevé",
        "reading": "/y.taʃ.ve/",
        "meaning": "telah selesai menuntaskan",
        "mnemonic": "Menggantikan bentuk lampau pendahulu persis sesudah 'dès que' atau 'aussitôt que' di sastra.",
        "speakText": "eut achevé",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-001",
      "title": "Membaca Narasi Sastra & Sejarah (Passé simple & Antérieur)",
      "formula": "Aksi Utama: -a / -it / -ut / fut / eut  •  Dès que + [eut / fut] + Participe Passé",
      "formulaReading": "/il dy.ta.lɔʁ paʁ.tiʁ/ • /dɛ kil y tɛʁ.mi.ne/",
      "explanation": "Kuasai kala lampau sastra dan jurnalisme sejarah agar lancar memahami novel Prancis, biografi resmi, dan esai budaya DALF C1 tanpa tertukar dengan kala lisan.",
      "examples": [
        {
          "jp": "Dès que la chercheuse eut achevé ses travaux, l’académie publia ses résultats.",
          "reading": "/dɛ kə la ʃɛʁ.ʃœz y.taʃ.ve/",
          "id": "Begitu peneliti itu menuntaskan karyanya, akademi langsung menerbitkan hasilnya."
        },
        {
          "jp": "Les habitants décidèrent alors de préserver ce patrimoine architectural.",
          "reading": "/de.si.dɛʁ a.lɔʁ/",
          "id": "Para penduduk pada saat itu pun memutuskan untuk melestarikan warisan arsitektur ini."
        }
      ]
    }
  },
  "fr-c1-u1-pola-terapan": {
    "headline": "Menghindari Tertukar Fut Dan Fût",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-001 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Pendant trente ans, cet éditeur soutint courageusement les jeunes poètes méconnus.",
        "reading": "/su.tɛ̃/",
        "meaning": "Selama tiga puluh tahun, penerbit itu dengan berani menopang para penyair muda tak dikenal.",
        "mnemonic": "Bentuk sejarah 'tenir / soutenir' -> soutint.",
        "speakText": "Pendant trente ans, cet éditeur soutint courageusement les jeunes poètes méconnus.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ils surent convaincre l’ensemble des mécènes grâce à une démonstration limpide.",
        "reading": "/il syʁ kɔ̃.vɛ̃kʁ/",
        "meaning": "Mereka berhasil meyakinkan seluruh donatur seni berkat pemaparan yang jernih.",
        "mnemonic": "Bentuk sejarah 'savoir' jamak -> ils surent.",
        "speakText": "Ils surent convaincre l’ensemble des mécènes grâce à une démonstration limpide.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "décidèrent",
        "reading": "/de.si.dɛʁ/",
        "meaning": "mereka memutuskan (kala sejarah)",
        "mnemonic": "Akhiran '-èrent' muncul seragam pada subjek jamak dalam buku sejarah dan dongeng.",
        "speakText": "décidèrent",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "durent renoncer",
        "reading": "/dyʁ ʁə.nɔ̃.se/",
        "meaning": "mereka terpaksa menyerah / batal",
        "mnemonic": "Dari kata kerja 'devoir', bentuk sejarahnya berujung '-ut / -urent'.",
        "speakText": "durent renoncer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-001",
      "title": "Membaca Narasi Sastra & Sejarah (Passé simple & Antérieur)",
      "formula": "Aksi Utama: -a / -it / -ut / fut / eut  •  Dès que + [eut / fut] + Participe Passé",
      "formulaReading": "/il dy.ta.lɔʁ paʁ.tiʁ/ • /dɛ kil y tɛʁ.mi.ne/",
      "explanation": "Kuasai kala lampau sastra dan jurnalisme sejarah agar lancar memahami novel Prancis, biografi resmi, dan esai budaya DALF C1 tanpa tertukar dengan kala lisan.",
      "examples": [
        {
          "jp": "Dès que la chercheuse eut achevé ses travaux, l’académie publia ses résultats.",
          "reading": "/dɛ kə la ʃɛʁ.ʃœz y.taʃ.ve/",
          "id": "Begitu peneliti itu menuntaskan karyanya, akademi langsung menerbitkan hasilnya."
        },
        {
          "jp": "Les habitants décidèrent alors de préserver ce patrimoine architectural.",
          "reading": "/de.si.dɛʁ a.lɔʁ/",
          "id": "Para penduduk pada saat itu pun memutuskan untuk melestarikan warisan arsitektur ini."
        }
      ]
    }
  },
  "fr-c1-u1-dengar-baca": {
    "headline": "Membedah Kutipan Biografi Tokoh C1",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Dès que la chercheuse eut terminé ses fouilles, l’université publia le bilan.",
        "reading": "/y tɛʁ.mi.ne/",
        "meaning": "Begitu peneliti itu menyelesaikan penggaliannya, universitas menerbitkan laporan resminya.",
        "mnemonic": "Urutan cepat sejarah -> eut terminé + publia.",
        "speakText": "Dès que la chercheuse eut terminé ses fouilles, l’université publia le bilan.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "eut achevé",
        "reading": "/y.taʃ.ve/",
        "meaning": "telah selesai menuntaskan",
        "mnemonic": "Menggantikan bentuk lampau pendahulu persis sesudah 'dès que' atau 'aussitôt que' di sastra.",
        "speakText": "eut achevé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "prit la parole",
        "reading": "/pʁi la pa.ʁɔl/",
        "meaning": "mengangkat suara / mulai berbicara",
        "mnemonic": "Kata kerja 'prendre' turun menjadi bentuk singkat 'prit' dalam prosa biografi.",
        "speakText": "prit la parole",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "décidèrent",
        "reading": "/de.si.dɛʁ/",
        "meaning": "mereka memutuskan (kala sejarah)",
        "mnemonic": "Akhiran '-èrent' muncul seragam pada subjek jamak dalam buku sejarah dan dongeng.",
        "speakText": "décidèrent",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "fut-il",
        "reading": "/fy.til/",
        "meaning": "baru saja dia ... (inversi cepat)",
        "mnemonic": "Setelah pembuka 'À peine' dalam novel, kata bantu lampau 'eut/fut' dibalik mendahului subjek.",
        "speakText": "fut-il",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-001",
      "title": "Membaca Narasi Sastra & Sejarah (Passé simple & Antérieur)",
      "formula": "Aksi Utama: -a / -it / -ut / fut / eut  •  Dès que + [eut / fut] + Participe Passé",
      "formulaReading": "/il dy.ta.lɔʁ paʁ.tiʁ/ • /dɛ kil y tɛʁ.mi.ne/",
      "explanation": "Kuasai kala lampau sastra dan jurnalisme sejarah agar lancar memahami novel Prancis, biografi resmi, dan esai budaya DALF C1 tanpa tertukar dengan kala lisan.",
      "examples": [
        {
          "jp": "Dès que la chercheuse eut achevé ses travaux, l’académie publia ses résultats.",
          "reading": "/dɛ kə la ʃɛʁ.ʃœz y.taʃ.ve/",
          "id": "Begitu peneliti itu menuntaskan karyanya, akademi langsung menerbitkan hasilnya."
        },
        {
          "jp": "Les habitants décidèrent alors de préserver ce patrimoine architectural.",
          "reading": "/de.si.dɛʁ a.lɔʁ/",
          "id": "Para penduduk pada saat itu pun memutuskan untuk melestarikan warisan arsitektur ini."
        }
      ]
    }
  },
  "fr-c1-u1-bicara-rakit": {
    "headline": "Menulis Ringkasan Sejarah Kebudayaan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Membaca Narasi Sastra & Sejarah'.",
    "items": [
      {
        "symbol": "Dès que la chercheuse eut terminé ses fouilles, l’université publia le bilan.",
        "reading": "/y tɛʁ.mi.ne/",
        "meaning": "Begitu peneliti itu menyelesaikan penggaliannya, universitas menerbitkan laporan resminya.",
        "mnemonic": "Urutan cepat sejarah -> eut terminé + publia.",
        "speakText": "Dès que la chercheuse eut terminé ses fouilles, l’université publia le bilan.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "furent surpris",
        "reading": "/fyʁ syʁ.pʁi/",
        "meaning": "mereka terkejut (sejarah, tanpa topi)",
        "mnemonic": "Jangan memakai topi sirkumfleks pada fakta lampau: tulis 'ils furent', bukan *ils fûrent!",
        "speakText": "furent surpris",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ils surent convaincre l’ensemble des mécènes grâce à une démonstration limpide.",
        "reading": "/il syʁ kɔ̃.vɛ̃kʁ/",
        "meaning": "Mereka berhasil meyakinkan seluruh donatur seni berkat pemaparan yang jernih.",
        "mnemonic": "Bentuk sejarah 'savoir' jamak -> ils surent.",
        "speakText": "Ils surent convaincre l’ensemble des mécènes grâce à une démonstration limpide.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "publia",
        "reading": "/py.bli.ja/",
        "meaning": "menerbitkan (kala sejarah)",
        "mnemonic": "Akhiran '-a' menjadi penanda utama narasi lampau cetak orang ketiga untuk verba '-er'.",
        "speakText": "publia",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "entra en vigueur",
        "reading": "/ɑ̃.tʁa ɑ̃ vi.ɡœʁ/",
        "meaning": "mulai berlaku sah (hukum/sejarah)",
        "mnemonic": "Frasa baku sejarah hukum & ketatanegaraan saat undang-undang resmi dijalankan.",
        "speakText": "entra en vigueur",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-001",
      "title": "Membaca Narasi Sastra & Sejarah (Passé simple & Antérieur)",
      "formula": "Aksi Utama: -a / -it / -ut / fut / eut  •  Dès que + [eut / fut] + Participe Passé",
      "formulaReading": "/il dy.ta.lɔʁ paʁ.tiʁ/ • /dɛ kil y tɛʁ.mi.ne/",
      "explanation": "Kuasai kala lampau sastra dan jurnalisme sejarah agar lancar memahami novel Prancis, biografi resmi, dan esai budaya DALF C1 tanpa tertukar dengan kala lisan.",
      "examples": [
        {
          "jp": "Dès que la chercheuse eut achevé ses travaux, l’académie publia ses résultats.",
          "reading": "/dɛ kə la ʃɛʁ.ʃœz y.taʃ.ve/",
          "id": "Begitu peneliti itu menuntaskan karyanya, akademi langsung menerbitkan hasilnya."
        },
        {
          "jp": "Les habitants décidèrent alors de préserver ce patrimoine architectural.",
          "reading": "/de.si.dɛʁ a.lɔʁ/",
          "id": "Para penduduk pada saat itu pun memutuskan untuk melestarikan warisan arsitektur ini."
        }
      ]
    }
  },
  "fr-c1-u2-kosakata-dasar": {
    "headline": "Mengenal Makna Tanda Topi Fût & Eût",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Mengenali Ragam Sastra & Hukum Klasik' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "fût-ce",
        "reading": "/fys/",
        "meaning": "sekalipun hanya / walau cuma",
        "mnemonic": "Salah satu frasa tulis C1 paling elegan untuk membatasi argumen tanpa terkesan kasar.",
        "speakText": "fût-ce",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "eût-il fallu",
        "reading": "/y.til fa.ly/",
        "meaning": "seandainya waktu itu masih diperlukan",
        "mnemonic": "Bentuk sastra yang sangat hemat kata untuk menggantikan 'S’il avait fallu...'.",
        "speakText": "eût-il fallu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "quoi qu’il en fût",
        "reading": "/kwa ki.lɑ̃ fy/",
        "meaning": "bagaimanapun juga keadaannya saat itu",
        "mnemonic": "Penutup atau pembuka transisi dalam narasi sejarah & kritik hukum sebelum menyimpulkan.",
        "speakText": "quoi qu’il en fût",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce dossier complexe appelle une réponse rapide, fût-ce sous forme provisoire.",
        "reading": "/fys su fɔʁm/",
        "meaning": "Berkas rumit ini menuntut tanggapan cepat, sekalipun baru dalam bentuk sementara.",
        "mnemonic": "Konsesi ringkas -> fût-ce.",
        "speakText": "Ce dossier complexe appelle une réponse rapide, fût-ce sous forme provisoire.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "comme s’il eût",
        "reading": "/kɔm sil y/",
        "meaning": "seakan-akan dia telah (gaya sastra)",
        "mnemonic": "Diikuti participe passé pada novel dan esai untuk jarak imajinatif atas aksi terdahulu.",
        "speakText": "comme s’il eût",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-002",
      "title": "Mengenali & Menggunakan Ragam Klasik Tinggi (Fût / Eût / Pût)",
      "formula": "il fallut qu’il [fût / eût / vînt]  •  comme s’il eût + Participe Passé  •  qui qu’il fût",
      "formulaReading": "/il fa.ly kil fy/ • /kɔm sil y pɑ̃.se/",
      "explanation": "Dalam bacaan sastra, hukum, serta opini berwibawa DALF C1, pahami dan gunakan bentuk klasik 'fût, eût, pût' yang sering bertahan sebagai penanda kehalusan dan jarak hipotesis tingkat tinggi.",
      "examples": [
        {
          "jp": "Il semblait difficile que cette doctrine pût convaincre tous les juristes.",
          "reading": "/py kɔ̃.vɛ̃kʁ/",
          "id": "Tampak sulit bagi doktrin tersebut untuk dapat meyakinkan seluruh ahli hukum."
        },
        {
          "jp": "Il souriait avec calme, comme s’il n’eût rien redouté de l’audience.",
          "reading": "/kɔm sil ny ʁjɛ̃/",
          "id": "Dia tersenyum tenang, seakan-akan sama sekali tidak mengkhawatirkan sidang tersebut."
        }
      ]
    }
  },
  "fr-c1-u2-kosakata-konteks": {
    "headline": "Memasang Frasa Fût-ce Dalam Argumen",
    "subtitle": "Perluas kosakata 'Mengenali Ragam Sastra & Hukum Klasik' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "dût-on",
        "reading": "/dy.tɔ̃/",
        "meaning": "sekalipun kita terpaksa harus",
        "mnemonic": "Inversi konsesi penuh tekad di tingkat C1; sangat sering muncul dalam kolom tajuk rencana.",
        "speakText": "dût-on",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qu’elle pût",
        "reading": "/kɛl py/",
        "meaning": "agar dia dapat (ragam klasik)",
        "mnemonic": "Keselarasan waktu klasik sesudah klausa utama lampau ('Il fallut qu’elle pût...').",
        "speakText": "qu’elle pût",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "quels que fussent",
        "reading": "/kɛl kə fys/",
        "meaning": "apa pun juga bentuknya dulu (jamak)",
        "mnemonic": "Bentuk klasik dari 'quels que soient' ketika membicarakan peristiwa yang telah lampau.",
        "speakText": "quels que fussent",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Eût-il bénéficié d’une aide précoce, l’artisan aurait sauvé son atelier.",
        "reading": "/y.til be.ne.fi.sje/",
        "meaning": "Andaikan dulu dia memperoleh bantuan dini, perajin itu tentu menyelamatkan bengkelnya.",
        "mnemonic": "Inversi syarat lampau sastra -> Eût-il + lampau.",
        "speakText": "Eût-il bénéficié d’une aide précoce, l’artisan aurait sauvé son atelier.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "n’eût été",
        "reading": "/ny.te.te/",
        "meaning": "andaikan saja bukan karena (sastra)",
        "mnemonic": "Ekspresi baku tanpa kata ganti subjek sebelum nomina (= Sans / S’il n’y avait pas eu).",
        "speakText": "n’eût été",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-002",
      "title": "Mengenali & Menggunakan Ragam Klasik Tinggi (Fût / Eût / Pût)",
      "formula": "il fallut qu’il [fût / eût / vînt]  •  comme s’il eût + Participe Passé  •  qui qu’il fût",
      "formulaReading": "/il fa.ly kil fy/ • /kɔm sil y pɑ̃.se/",
      "explanation": "Dalam bacaan sastra, hukum, serta opini berwibawa DALF C1, pahami dan gunakan bentuk klasik 'fût, eût, pût' yang sering bertahan sebagai penanda kehalusan dan jarak hipotesis tingkat tinggi.",
      "examples": [
        {
          "jp": "Il semblait difficile que cette doctrine pût convaincre tous les juristes.",
          "reading": "/py kɔ̃.vɛ̃kʁ/",
          "id": "Tampak sulit bagi doktrin tersebut untuk dapat meyakinkan seluruh ahli hukum."
        },
        {
          "jp": "Il souriait avec calme, comme s’il n’eût rien redouté de l’audience.",
          "reading": "/kɔm sil ny ʁjɛ̃/",
          "id": "Dia tersenyum tenang, seakan-akan sama sekali tidak mengkhawatirkan sidang tersebut."
        }
      ]
    }
  },
  "fr-c1-u2-pola-utama": {
    "headline": "Memahami Seakan Sastra Comme S’il Eût",
    "subtitle": "Pahami rumus GP-FR-C1-002 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "L’oratrice parlait avec assurance, comme s’il eût été question d’une évidence.",
        "reading": "/kɔm sil y.te.te/",
        "meaning": "Orator berbicara penuh keyakinan, seolah-olah itu adalah kebenaran yang sudah jelas.",
        "mnemonic": "Klausa perbandingan sastra lampau -> eût été.",
        "speakText": "L’oratrice parlait avec assurance, comme s’il eût été question d’une évidence.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Cette réforme éducative sera menée à bien, dût-elle susciter quelques critiques.",
        "reading": "/dy.tɛl sy.si.te/",
        "meaning": "Reformasi pendidikan ini akan dituntaskan, sekalipun mungkin memicu sejumlah kritik.",
        "mnemonic": "'dût-elle + infinitif' = sekalipun ia berisiko...",
        "speakText": "Cette réforme éducative sera menée à bien, dût-elle susciter quelques critiques.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "fût-ce",
        "reading": "/fys/",
        "meaning": "sekalipun hanya / walau cuma",
        "mnemonic": "Salah satu frasa tulis C1 paling elegan untuk membatasi argumen tanpa terkesan kasar.",
        "speakText": "fût-ce",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "quoi qu’il en fût",
        "reading": "/kwa ki.lɑ̃ fy/",
        "meaning": "bagaimanapun juga keadaannya saat itu",
        "mnemonic": "Penutup atau pembuka transisi dalam narasi sejarah & kritik hukum sebelum menyimpulkan.",
        "speakText": "quoi qu’il en fût",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-002",
      "title": "Mengenali & Menggunakan Ragam Klasik Tinggi (Fût / Eût / Pût)",
      "formula": "il fallut qu’il [fût / eût / vînt]  •  comme s’il eût + Participe Passé  •  qui qu’il fût",
      "formulaReading": "/il fa.ly kil fy/ • /kɔm sil y pɑ̃.se/",
      "explanation": "Dalam bacaan sastra, hukum, serta opini berwibawa DALF C1, pahami dan gunakan bentuk klasik 'fût, eût, pût' yang sering bertahan sebagai penanda kehalusan dan jarak hipotesis tingkat tinggi.",
      "examples": [
        {
          "jp": "Il semblait difficile que cette doctrine pût convaincre tous les juristes.",
          "reading": "/py kɔ̃.vɛ̃kʁ/",
          "id": "Tampak sulit bagi doktrin tersebut untuk dapat meyakinkan seluruh ahli hukum."
        },
        {
          "jp": "Il souriait avec calme, comme s’il n’eût rien redouté de l’audience.",
          "reading": "/kɔm sil ny ʁjɛ̃/",
          "id": "Dia tersenyum tenang, seakan-akan sama sekali tidak mengkhawatirkan sidang tersebut."
        }
      ]
    }
  },
  "fr-c1-u2-pola-terapan": {
    "headline": "Mengenali Syarat Klasik Tanpa Kata Si",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-002 dalam konteks nyata.",
    "items": [
      {
        "symbol": "N’eût été l’intervention rapide des pompiers, la bibliothèque tout entière brûlait.",
        "reading": "/ny.te.te lɛ̃.tɛʁ.vɑ̃.sjɔ̃/",
        "meaning": "Andaikan bukan karena kesigapan pemadam kebakaran, seluruh perpustakaan tentu habis terbakar.",
        "mnemonic": "Bentuk tetap sastra -> N’eût été.",
        "speakText": "N’eût été l’intervention rapide des pompiers, la bibliothèque tout entière brûlait.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Quels que fussent les désaccords passés, tous deux unirent enfin leurs efforts.",
        "reading": "/kɛl kə fys/",
        "meaning": "Apa pun perselisihan di masa lampau, keduanya akhirnya menyatukan upaya mereka.",
        "mnemonic": "Kesepakatan maskulin jamak -> Quels que fussent.",
        "speakText": "Quels que fussent les désaccords passés, tous deux unirent enfin leurs efforts.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "eût-il fallu",
        "reading": "/y.til fa.ly/",
        "meaning": "seandainya waktu itu masih diperlukan",
        "mnemonic": "Bentuk sastra yang sangat hemat kata untuk menggantikan 'S’il avait fallu...'.",
        "speakText": "eût-il fallu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qu’elle pût",
        "reading": "/kɛl py/",
        "meaning": "agar dia dapat (ragam klasik)",
        "mnemonic": "Keselarasan waktu klasik sesudah klausa utama lampau ('Il fallut qu’elle pût...').",
        "speakText": "qu’elle pût",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-002",
      "title": "Mengenali & Menggunakan Ragam Klasik Tinggi (Fût / Eût / Pût)",
      "formula": "il fallut qu’il [fût / eût / vînt]  •  comme s’il eût + Participe Passé  •  qui qu’il fût",
      "formulaReading": "/il fa.ly kil fy/ • /kɔm sil y pɑ̃.se/",
      "explanation": "Dalam bacaan sastra, hukum, serta opini berwibawa DALF C1, pahami dan gunakan bentuk klasik 'fût, eût, pût' yang sering bertahan sebagai penanda kehalusan dan jarak hipotesis tingkat tinggi.",
      "examples": [
        {
          "jp": "Il semblait difficile que cette doctrine pût convaincre tous les juristes.",
          "reading": "/py kɔ̃.vɛ̃kʁ/",
          "id": "Tampak sulit bagi doktrin tersebut untuk dapat meyakinkan seluruh ahli hukum."
        },
        {
          "jp": "Il souriait avec calme, comme s’il n’eût rien redouté de l’audience.",
          "reading": "/kɔm sil ny ʁjɛ̃/",
          "id": "Dia tersenyum tenang, seakan-akan sama sekali tidak mengkhawatirkan sidang tersebut."
        }
      ]
    }
  },
  "fr-c1-u2-dengar-baca": {
    "headline": "Menafsirkan Ungkapan Quoi Qu’il En Fût",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce dossier complexe appelle une réponse rapide, fût-ce sous forme provisoire.",
        "reading": "/fys su fɔʁm/",
        "meaning": "Berkas rumit ini menuntut tanggapan cepat, sekalipun baru dalam bentuk sementara.",
        "mnemonic": "Konsesi ringkas -> fût-ce.",
        "speakText": "Ce dossier complexe appelle une réponse rapide, fût-ce sous forme provisoire.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "quoi qu’il en fût",
        "reading": "/kwa ki.lɑ̃ fy/",
        "meaning": "bagaimanapun juga keadaannya saat itu",
        "mnemonic": "Penutup atau pembuka transisi dalam narasi sejarah & kritik hukum sebelum menyimpulkan.",
        "speakText": "quoi qu’il en fût",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "dût-on",
        "reading": "/dy.tɔ̃/",
        "meaning": "sekalipun kita terpaksa harus",
        "mnemonic": "Inversi konsesi penuh tekad di tingkat C1; sangat sering muncul dalam kolom tajuk rencana.",
        "speakText": "dût-on",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "eût-il fallu",
        "reading": "/y.til fa.ly/",
        "meaning": "seandainya waktu itu masih diperlukan",
        "mnemonic": "Bentuk sastra yang sangat hemat kata untuk menggantikan 'S’il avait fallu...'.",
        "speakText": "eût-il fallu",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "n’eût été",
        "reading": "/ny.te.te/",
        "meaning": "andaikan saja bukan karena (sastra)",
        "mnemonic": "Ekspresi baku tanpa kata ganti subjek sebelum nomina (= Sans / S’il n’y avait pas eu).",
        "speakText": "n’eût été",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-002",
      "title": "Mengenali & Menggunakan Ragam Klasik Tinggi (Fût / Eût / Pût)",
      "formula": "il fallut qu’il [fût / eût / vînt]  •  comme s’il eût + Participe Passé  •  qui qu’il fût",
      "formulaReading": "/il fa.ly kil fy/ • /kɔm sil y pɑ̃.se/",
      "explanation": "Dalam bacaan sastra, hukum, serta opini berwibawa DALF C1, pahami dan gunakan bentuk klasik 'fût, eût, pût' yang sering bertahan sebagai penanda kehalusan dan jarak hipotesis tingkat tinggi.",
      "examples": [
        {
          "jp": "Il semblait difficile que cette doctrine pût convaincre tous les juristes.",
          "reading": "/py kɔ̃.vɛ̃kʁ/",
          "id": "Tampak sulit bagi doktrin tersebut untuk dapat meyakinkan seluruh ahli hukum."
        },
        {
          "jp": "Il souriait avec calme, comme s’il n’eût rien redouté de l’audience.",
          "reading": "/kɔm sil ny ʁjɛ̃/",
          "id": "Dia tersenyum tenang, seakan-akan sama sekali tidak mengkhawatirkan sidang tersebut."
        }
      ]
    }
  },
  "fr-c1-u2-bicara-rakit": {
    "headline": "Membedakan Fakta Sejarah vs Pengandaian",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Mengenali Ragam Sastra & Hukum Klasik'.",
    "items": [
      {
        "symbol": "Ce dossier complexe appelle une réponse rapide, fût-ce sous forme provisoire.",
        "reading": "/fys su fɔʁm/",
        "meaning": "Berkas rumit ini menuntut tanggapan cepat, sekalipun baru dalam bentuk sementara.",
        "mnemonic": "Konsesi ringkas -> fût-ce.",
        "speakText": "Ce dossier complexe appelle une réponse rapide, fût-ce sous forme provisoire.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "comme s’il eût",
        "reading": "/kɔm sil y/",
        "meaning": "seakan-akan dia telah (gaya sastra)",
        "mnemonic": "Diikuti participe passé pada novel dan esai untuk jarak imajinatif atas aksi terdahulu.",
        "speakText": "comme s’il eût",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Quels que fussent les désaccords passés, tous deux unirent enfin leurs efforts.",
        "reading": "/kɛl kə fys/",
        "meaning": "Apa pun perselisihan di masa lampau, keduanya akhirnya menyatukan upaya mereka.",
        "mnemonic": "Kesepakatan maskulin jamak -> Quels que fussent.",
        "speakText": "Quels que fussent les désaccords passés, tous deux unirent enfin leurs efforts.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "fût-ce",
        "reading": "/fys/",
        "meaning": "sekalipun hanya / walau cuma",
        "mnemonic": "Salah satu frasa tulis C1 paling elegan untuk membatasi argumen tanpa terkesan kasar.",
        "speakText": "fût-ce",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "quels que fussent",
        "reading": "/kɛl kə fys/",
        "meaning": "apa pun juga bentuknya dulu (jamak)",
        "mnemonic": "Bentuk klasik dari 'quels que soient' ketika membicarakan peristiwa yang telah lampau.",
        "speakText": "quels que fussent",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-002",
      "title": "Mengenali & Menggunakan Ragam Klasik Tinggi (Fût / Eût / Pût)",
      "formula": "il fallut qu’il [fût / eût / vînt]  •  comme s’il eût + Participe Passé  •  qui qu’il fût",
      "formulaReading": "/il fa.ly kil fy/ • /kɔm sil y pɑ̃.se/",
      "explanation": "Dalam bacaan sastra, hukum, serta opini berwibawa DALF C1, pahami dan gunakan bentuk klasik 'fût, eût, pût' yang sering bertahan sebagai penanda kehalusan dan jarak hipotesis tingkat tinggi.",
      "examples": [
        {
          "jp": "Il semblait difficile que cette doctrine pût convaincre tous les juristes.",
          "reading": "/py kɔ̃.vɛ̃kʁ/",
          "id": "Tampak sulit bagi doktrin tersebut untuk dapat meyakinkan seluruh ahli hukum."
        },
        {
          "jp": "Il souriait avec calme, comme s’il n’eût rien redouté de l’audience.",
          "reading": "/kɔm sil ny ʁjɛ̃/",
          "id": "Dia tersenyum tenang, seakan-akan sama sekali tidak mengkhawatirkan sidang tersebut."
        }
      ]
    }
  },
  "fr-c1-u3-kosakata-dasar": {
    "headline": "Mengenal Arti Sebenarnya Kata Aussi Di Awal",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Mengangkat Wibawa Esai Lewat Inversi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "aussi convient-il",
        "reading": "/o.si kɔ̃.vjɛ̃.til/",
        "meaning": "oleh karena itulah selayaknya",
        "mnemonic": "Di awal kalimat tanpa kata lain di depan, 'Aussi' bermakna konklusif (= c’est pourquoi).",
        "speakText": "aussi convient-il",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "encore faut-il que",
        "reading": "/ɑ̃.kɔʁ fo.til kə/",
        "meaning": "namun masih perlu dipastikan bahwa",
        "mnemonic": "Menambah syarat kritis yang wajib dipenuhi agar ide indah di depan bisa berjalan.",
        "speakText": "encore faut-il que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "peut-être faut-il",
        "reading": "/pø.tɛtʁ fo.til/",
        "meaning": "barangkali perlu untuk",
        "mnemonic": "Setelah 'Peut-être' di awal klausa tanpa 'que', verba langsung mendahului subjek.",
        "speakText": "peut-être faut-il",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les normes évoluent vite ; aussi convient-il d’actualiser nos manuels scolaires.",
        "reading": "/o.si kɔ̃.vjɛ̃.til/",
        "meaning": "Standar berkembang cepat; oleh karena itulah selayaknya kita memperbarui buku ajar.",
        "mnemonic": "Kesimpulan formal C1 -> aussi convient-il.",
        "speakText": "Les normes évoluent vite ; aussi convient-il d’actualiser nos manuels scolaires.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ainsi s’explique",
        "reading": "/ɛ̃.si sɛks.plik/",
        "meaning": "demikianlah dapat dijelaskan",
        "mnemonic": "Bentuk inversi bersih untuk menjelaskan penyebab di belakang fenomena yang baru diterangkan.",
        "speakText": "ainsi s’explique",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-003",
      "title": "Mengangkat Wibawa Esai Lewat Inversi Penghubung Formal",
      "formula": "Aussi + Verba + Subjek  •  Peut-être / Encore / Sans doute + Verba-t-il  •  Du moins pouvons-nous",
      "formulaReading": "/o.si fo.til/ • /ɑ̃.kɔʁ kɔ̃.vjɛ̃.til/",
      "explanation": "Ubah kalimat argumentatif datar menjadi prosa berwibawa khas sintesis DALF C1 dengan membalik posisi verba dan subjek setelah kata penghubung kunci di awal kalimat.",
      "examples": [
        {
          "jp": "Aussi convient-il d’analyser ce phénomène sous un angle à la fois social et économique.",
          "reading": "/o.si kɔ̃.vjɛ̃.til/",
          "id": "Oleh karena itu, sangatlah tepat untuk menganalisis fenomena ini dari sudut sosial sekaligus ekonomi."
        },
        {
          "jp": "Sans doute ces réformes prennent-elles du temps, mais leur utilité demeure incontestable.",
          "reading": "/sɑ̃ dut ... pʁɛn.tɛl/",
          "id": "Tak diragukan lagi reformasi ini memang butuh waktu, namun manfaatnya tak terbantahkan."
        }
      ]
    }
  },
  "fr-c1-u3-kosakata-konteks": {
    "headline": "Merangkai Transisi Kesimpulan Yang Elegan",
    "subtitle": "Perluas kosakata 'Mengangkat Wibawa Esai Lewat Inversi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "sans doute cette mesure",
        "reading": "/sɑ̃ dut sɛt mə.zyʁ/",
        "meaning": "tak diragukan lagi kebijakan ini",
        "mnemonic": "Pada subjek penuh ('cette mesure'), awali dengan benda itu lalu gema '-elle' sesudah verba.",
        "speakText": "sans doute cette mesure",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "du moins pouvons-nous",
        "reading": "/dy mwɛ̃ pu.vɔ̃.nu/",
        "meaning": "setidak-tidaknya kita dapat",
        "mnemonic": "Menegaskan batas minimum yang tetap bisa dilakukan di tengah ketidakpastian tinggi.",
        "speakText": "du moins pouvons-nous",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "aussi s’impose-t-il",
        "reading": "/o.si sɛ̃.poz.til/",
        "meaning": "oleh sebab itu menjadi mutlaklah",
        "mnemonic": "Huruf '-t-' di antara tanda hubung wajib muncul saat kata kerja berujung huruf hidup (-e).",
        "speakText": "aussi s’impose-t-il",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cette réforme semble équitable ; encore faut-il qu’elle reste compréhensible pour tous.",
        "reading": "/ɑ̃.kɔʁ fo.til kɛl/",
        "meaning": "Reformasi ini tampak adil; namun masih perlu dipastikan ia tetap mudah dipahami semua warga.",
        "mnemonic": "Syarat lanjutan kritis -> encore faut-il.",
        "speakText": "Cette réforme semble équitable ; encore faut-il qu’elle reste compréhensible pour tous.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à peine pouvons-nous",
        "reading": "/a pɛn pu.vɔ̃.nu/",
        "meaning": "hampir tidak sangguplah kita",
        "mnemonic": "Menekankan betapa sulit atau sempitnya sesuatu sesudah 'À peine' di pembuka klausa.",
        "speakText": "à peine pouvons-nous",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-003",
      "title": "Mengangkat Wibawa Esai Lewat Inversi Penghubung Formal",
      "formula": "Aussi + Verba + Subjek  •  Peut-être / Encore / Sans doute + Verba-t-il  •  Du moins pouvons-nous",
      "formulaReading": "/o.si fo.til/ • /ɑ̃.kɔʁ kɔ̃.vjɛ̃.til/",
      "explanation": "Ubah kalimat argumentatif datar menjadi prosa berwibawa khas sintesis DALF C1 dengan membalik posisi verba dan subjek setelah kata penghubung kunci di awal kalimat.",
      "examples": [
        {
          "jp": "Aussi convient-il d’analyser ce phénomène sous un angle à la fois social et économique.",
          "reading": "/o.si kɔ̃.vjɛ̃.til/",
          "id": "Oleh karena itu, sangatlah tepat untuk menganalisis fenomena ini dari sudut sosial sekaligus ekonomi."
        },
        {
          "jp": "Sans doute ces réformes prennent-elles du temps, mais leur utilité demeure incontestable.",
          "reading": "/sɑ̃ dut ... pʁɛn.tɛl/",
          "id": "Tak diragukan lagi reformasi ini memang butuh waktu, namun manfaatnya tak terbantahkan."
        }
      ]
    }
  },
  "fr-c1-u3-pola-utama": {
    "headline": "Menyatakan Syarat Tambahan Encore Faut-il",
    "subtitle": "Pahami rumus GP-FR-C1-003 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Sans doute cette approche demande-t-elle un effort de pédagogie initial.",
        "reading": "/də.mɑ̃d.tɛl/",
        "meaning": "Tak diragukan lagi pendekatan ini menuntut upaya penjelasan yang sabar di awal.",
        "mnemonic": "Subjek benda feminin + akhiran '-e' -> -t-elle.",
        "speakText": "Sans doute cette approche demande-t-elle un effort de pédagogie initial.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Peut-être faudrait-il consulter davantage les usagers avant chaque réaménagement.",
        "reading": "/pø.tɛtʁ fo.dʁɛ.til/",
        "meaning": "Barangkali selayaknya kita lebih sering meminta masukan pengguna sebelum tiap penataan ulang.",
        "mnemonic": "Inversi diplomatis C1 -> Peut-être faudrait-il.",
        "speakText": "Peut-être faudrait-il consulter davantage les usagers avant chaque réaménagement.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "aussi convient-il",
        "reading": "/o.si kɔ̃.vjɛ̃.til/",
        "meaning": "oleh karena itulah selayaknya",
        "mnemonic": "Di awal kalimat tanpa kata lain di depan, 'Aussi' bermakna konklusif (= c’est pourquoi).",
        "speakText": "aussi convient-il",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "peut-être faut-il",
        "reading": "/pø.tɛtʁ fo.til/",
        "meaning": "barangkali perlu untuk",
        "mnemonic": "Setelah 'Peut-être' di awal klausa tanpa 'que', verba langsung mendahului subjek.",
        "speakText": "peut-être faut-il",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-003",
      "title": "Mengangkat Wibawa Esai Lewat Inversi Penghubung Formal",
      "formula": "Aussi + Verba + Subjek  •  Peut-être / Encore / Sans doute + Verba-t-il  •  Du moins pouvons-nous",
      "formulaReading": "/o.si fo.til/ • /ɑ̃.kɔʁ kɔ̃.vjɛ̃.til/",
      "explanation": "Ubah kalimat argumentatif datar menjadi prosa berwibawa khas sintesis DALF C1 dengan membalik posisi verba dan subjek setelah kata penghubung kunci di awal kalimat.",
      "examples": [
        {
          "jp": "Aussi convient-il d’analyser ce phénomène sous un angle à la fois social et économique.",
          "reading": "/o.si kɔ̃.vjɛ̃.til/",
          "id": "Oleh karena itu, sangatlah tepat untuk menganalisis fenomena ini dari sudut sosial sekaligus ekonomi."
        },
        {
          "jp": "Sans doute ces réformes prennent-elles du temps, mais leur utilité demeure incontestable.",
          "reading": "/sɑ̃ dut ... pʁɛn.tɛl/",
          "id": "Tak diragukan lagi reformasi ini memang butuh waktu, namun manfaatnya tak terbantahkan."
        }
      ]
    }
  },
  "fr-c1-u3-pola-terapan": {
    "headline": "Memasang Inversi Ganda Pada Kata Benda",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-003 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ainsi s’explique l’engouement remarquable des jeunes pour ces filières artisanales.",
        "reading": "/ɛ̃.si sɛks.plik/",
        "meaning": "Demikianlah terjelaskan tingginya minat kaum muda terhadap bidang kerajinan tangan tersebut.",
        "mnemonic": "Penjelasan sebab akibat -> Ainsi s’explique...",
        "speakText": "Ainsi s’explique l’engouement remarquable des jeunes pour ces filières artisanales.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Du moins devons-nous reconnaître que ces expérimentations locales ont ouvert une voie.",
        "reading": "/dy mwɛ̃ də.vɔ̃.nu/",
        "meaning": "Setidak-tidaknya kita wajib mengakui bahwa uji coba lokal itu telah merintis sebuah jalan.",
        "mnemonic": "Bentuk inversi 'nous' -> Du moins devons-nous.",
        "speakText": "Du moins devons-nous reconnaître que ces expérimentations locales ont ouvert une voie.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "encore faut-il que",
        "reading": "/ɑ̃.kɔʁ fo.til kə/",
        "meaning": "namun masih perlu dipastikan bahwa",
        "mnemonic": "Menambah syarat kritis yang wajib dipenuhi agar ide indah di depan bisa berjalan.",
        "speakText": "encore faut-il que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "du moins pouvons-nous",
        "reading": "/dy mwɛ̃ pu.vɔ̃.nu/",
        "meaning": "setidak-tidaknya kita dapat",
        "mnemonic": "Menegaskan batas minimum yang tetap bisa dilakukan di tengah ketidakpastian tinggi.",
        "speakText": "du moins pouvons-nous",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-003",
      "title": "Mengangkat Wibawa Esai Lewat Inversi Penghubung Formal",
      "formula": "Aussi + Verba + Subjek  •  Peut-être / Encore / Sans doute + Verba-t-il  •  Du moins pouvons-nous",
      "formulaReading": "/o.si fo.til/ • /ɑ̃.kɔʁ kɔ̃.vjɛ̃.til/",
      "explanation": "Ubah kalimat argumentatif datar menjadi prosa berwibawa khas sintesis DALF C1 dengan membalik posisi verba dan subjek setelah kata penghubung kunci di awal kalimat.",
      "examples": [
        {
          "jp": "Aussi convient-il d’analyser ce phénomène sous un angle à la fois social et économique.",
          "reading": "/o.si kɔ̃.vjɛ̃.til/",
          "id": "Oleh karena itu, sangatlah tepat untuk menganalisis fenomena ini dari sudut sosial sekaligus ekonomi."
        },
        {
          "jp": "Sans doute ces réformes prennent-elles du temps, mais leur utilité demeure incontestable.",
          "reading": "/sɑ̃ dut ... pʁɛn.tɛl/",
          "id": "Tak diragukan lagi reformasi ini memang butuh waktu, namun manfaatnya tak terbantahkan."
        }
      ]
    }
  },
  "fr-c1-u3-dengar-baca": {
    "headline": "Menyelipkan Sisipan Penghubung Tulis Tinggi",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Les normes évoluent vite ; aussi convient-il d’actualiser nos manuels scolaires.",
        "reading": "/o.si kɔ̃.vjɛ̃.til/",
        "meaning": "Standar berkembang cepat; oleh karena itulah selayaknya kita memperbarui buku ajar.",
        "mnemonic": "Kesimpulan formal C1 -> aussi convient-il.",
        "speakText": "Les normes évoluent vite ; aussi convient-il d’actualiser nos manuels scolaires.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "peut-être faut-il",
        "reading": "/pø.tɛtʁ fo.til/",
        "meaning": "barangkali perlu untuk",
        "mnemonic": "Setelah 'Peut-être' di awal klausa tanpa 'que', verba langsung mendahului subjek.",
        "speakText": "peut-être faut-il",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sans doute cette mesure",
        "reading": "/sɑ̃ dut sɛt mə.zyʁ/",
        "meaning": "tak diragukan lagi kebijakan ini",
        "mnemonic": "Pada subjek penuh ('cette mesure'), awali dengan benda itu lalu gema '-elle' sesudah verba.",
        "speakText": "sans doute cette mesure",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "encore faut-il que",
        "reading": "/ɑ̃.kɔʁ fo.til kə/",
        "meaning": "namun masih perlu dipastikan bahwa",
        "mnemonic": "Menambah syarat kritis yang wajib dipenuhi agar ide indah di depan bisa berjalan.",
        "speakText": "encore faut-il que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à peine pouvons-nous",
        "reading": "/a pɛn pu.vɔ̃.nu/",
        "meaning": "hampir tidak sangguplah kita",
        "mnemonic": "Menekankan betapa sulit atau sempitnya sesuatu sesudah 'À peine' di pembuka klausa.",
        "speakText": "à peine pouvons-nous",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-003",
      "title": "Mengangkat Wibawa Esai Lewat Inversi Penghubung Formal",
      "formula": "Aussi + Verba + Subjek  •  Peut-être / Encore / Sans doute + Verba-t-il  •  Du moins pouvons-nous",
      "formulaReading": "/o.si fo.til/ • /ɑ̃.kɔʁ kɔ̃.vjɛ̃.til/",
      "explanation": "Ubah kalimat argumentatif datar menjadi prosa berwibawa khas sintesis DALF C1 dengan membalik posisi verba dan subjek setelah kata penghubung kunci di awal kalimat.",
      "examples": [
        {
          "jp": "Aussi convient-il d’analyser ce phénomène sous un angle à la fois social et économique.",
          "reading": "/o.si kɔ̃.vjɛ̃.til/",
          "id": "Oleh karena itu, sangatlah tepat untuk menganalisis fenomena ini dari sudut sosial sekaligus ekonomi."
        },
        {
          "jp": "Sans doute ces réformes prennent-elles du temps, mais leur utilité demeure incontestable.",
          "reading": "/sɑ̃ dut ... pʁɛn.tɛl/",
          "id": "Tak diragukan lagi reformasi ini memang butuh waktu, namun manfaatnya tak terbantahkan."
        }
      ]
    }
  },
  "fr-c1-u3-bicara-rakit": {
    "headline": "Menghindari Kesalahan Tanda Hubung Vokal",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Mengangkat Wibawa Esai Lewat Inversi'.",
    "items": [
      {
        "symbol": "Les normes évoluent vite ; aussi convient-il d’actualiser nos manuels scolaires.",
        "reading": "/o.si kɔ̃.vjɛ̃.til/",
        "meaning": "Standar berkembang cepat; oleh karena itulah selayaknya kita memperbarui buku ajar.",
        "mnemonic": "Kesimpulan formal C1 -> aussi convient-il.",
        "speakText": "Les normes évoluent vite ; aussi convient-il d’actualiser nos manuels scolaires.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ainsi s’explique",
        "reading": "/ɛ̃.si sɛks.plik/",
        "meaning": "demikianlah dapat dijelaskan",
        "mnemonic": "Bentuk inversi bersih untuk menjelaskan penyebab di belakang fenomena yang baru diterangkan.",
        "speakText": "ainsi s’explique",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Du moins devons-nous reconnaître que ces expérimentations locales ont ouvert une voie.",
        "reading": "/dy mwɛ̃ də.vɔ̃.nu/",
        "meaning": "Setidak-tidaknya kita wajib mengakui bahwa uji coba lokal itu telah merintis sebuah jalan.",
        "mnemonic": "Bentuk inversi 'nous' -> Du moins devons-nous.",
        "speakText": "Du moins devons-nous reconnaître que ces expérimentations locales ont ouvert une voie.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "aussi convient-il",
        "reading": "/o.si kɔ̃.vjɛ̃.til/",
        "meaning": "oleh karena itulah selayaknya",
        "mnemonic": "Di awal kalimat tanpa kata lain di depan, 'Aussi' bermakna konklusif (= c’est pourquoi).",
        "speakText": "aussi convient-il",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "aussi s’impose-t-il",
        "reading": "/o.si sɛ̃.poz.til/",
        "meaning": "oleh sebab itu menjadi mutlaklah",
        "mnemonic": "Huruf '-t-' di antara tanda hubung wajib muncul saat kata kerja berujung huruf hidup (-e).",
        "speakText": "aussi s’impose-t-il",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-003",
      "title": "Mengangkat Wibawa Esai Lewat Inversi Penghubung Formal",
      "formula": "Aussi + Verba + Subjek  •  Peut-être / Encore / Sans doute + Verba-t-il  •  Du moins pouvons-nous",
      "formulaReading": "/o.si fo.til/ • /ɑ̃.kɔʁ kɔ̃.vjɛ̃.til/",
      "explanation": "Ubah kalimat argumentatif datar menjadi prosa berwibawa khas sintesis DALF C1 dengan membalik posisi verba dan subjek setelah kata penghubung kunci di awal kalimat.",
      "examples": [
        {
          "jp": "Aussi convient-il d’analyser ce phénomène sous un angle à la fois social et économique.",
          "reading": "/o.si kɔ̃.vjɛ̃.til/",
          "id": "Oleh karena itu, sangatlah tepat untuk menganalisis fenomena ini dari sudut sosial sekaligus ekonomi."
        },
        {
          "jp": "Sans doute ces réformes prennent-elles du temps, mais leur utilité demeure incontestable.",
          "reading": "/sɑ̃ dut ... pʁɛn.tɛl/",
          "id": "Tak diragukan lagi reformasi ini memang butuh waktu, namun manfaatnya tak terbantahkan."
        }
      ]
    }
  },
  "fr-c1-u4-kosakata-dasar": {
    "headline": "Mengakui Keunggulan Lawan Secara Elegan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Syarat Batas & Konsesi Berimbang C1' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "si séduisante que",
        "reading": "/si se.dɥi.zɑ̃t kə/",
        "meaning": "betapapun memikatnya (sifat fm)",
        "mnemonic": "Pola berkelas C1 untuk mengalah sejenak di awal kalimat: 'Si + sifat + que + subjonctif'.",
        "speakText": "si séduisante que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "pour autant que",
        "reading": "/puʁ o.tɑ̃ kə/",
        "meaning": "sejauh / sepanjang syaratnya",
        "mnemonic": "Menetapkan syarat keberlakuan suatu argumen; wajib diikuti bentuk subjektif.",
        "speakText": "pour autant que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "soit qu’ils",
        "reading": "/swa kil/",
        "meaning": "entah karena mereka (cabang kedua)",
        "mnemonic": "Pasangan konjungsi dugaan setara 'soit que ... soit que ...' sama-sama memanggil subjonctif!",
        "speakText": "soit qu’ils",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Si ingénieuse que paraisse cette solution technique, son coût énergétique interroge.",
        "reading": "/si ɛ̃.ʒe.njøz kə/",
        "meaning": "Betapapun cerdasnya solusi teknis ini tampak, konsumsi energinya memicu pertanyaan.",
        "mnemonic": "Konsesi sifat di awal -> Si + sifat + que + subj.",
        "speakText": "Si ingénieuse que paraisse cette solution technique, son coût énergétique interroge.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "quoi qu’il dise",
        "reading": "/kwa kil diz/",
        "meaning": "apa pun yang dia katakan",
        "mnemonic": "Ditulis terpisah dua kata ('quoi que') berarti 'apa pun halnya', selalu diikuti subjonctif.",
        "speakText": "quoi qu’il dise",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-004",
      "title": "Menguasai Syarat Halus & Konsesi Bertingkat (Pour autant que / Si ... que)",
      "formula": "Pour autant que (+ Subj.)  •  Si + [Sifat] + que (+ Subj.)  •  Soit que ... soit que (+ Subj.)",
      "formulaReading": "/puʁ o.tɑ̃ kə/ • /si ɡʁɑ̃ kil swa/",
      "explanation": "Tingkatkan kehalusan nuansa argumen agar mampu menyanggah pendapat secara akademis tanpa terdengar kaku lewat penghubung khusus C1.",
      "examples": [
        {
          "jp": "Si séduisante que soit cette théorie, les données empiriques la nuancent nettement.",
          "reading": "/si se.dɥi.zɑ̃t kə swa/",
          "id": "Betapapun menariknya teori ini, data empiris memberi nuansa batas yang jelas."
        },
        {
          "jp": "Ce dispositif fonctionnera, pour autant que les collectivités disposent de moyens réels.",
          "reading": "/puʁ o.tɑ̃ kə/",
          "id": "Mekanisme ini akan berhasil, sepanjang pemerintah daerah memiliki sumber daya nyata."
        }
      ]
    }
  },
  "fr-c1-u4-kosakata-konteks": {
    "headline": "Membatasi Keberlakuan Ide Sejauh Mana",
    "subtitle": "Perluas kosakata 'Syarat Batas & Konsesi Berimbang C1' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "quelque complexe que",
        "reading": "/kɛl.kə kɔ̃.plɛks kə/",
        "meaning": "betapapun rumitnya",
        "mnemonic": "'Quelque' sebelum kata sifat (tanpa kata benda) selalu beku tak ber-'s', bermakna sangat/betapapun.",
        "speakText": "quelque complexe que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "si tant est que",
        "reading": "/si tɑ̃.tɛ kə/",
        "meaning": "itu pun kalau memang benar adanya",
        "mnemonic": "Menyatakan keraguan elegan apakah kondisi di belakang klausa sungguh ada (+ subjonctif).",
        "speakText": "si tant est que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à moins qu’on ne puisse",
        "reading": "/a mwɛ̃ kɔ̃ nə pɥis/",
        "meaning": "kecuali bila orang mampu",
        "mnemonic": "Pengecualian berwibawa dalam debat akademik, tetap mempertahankan 'ne' tanpa menyangkal arti.",
        "speakText": "à moins qu’on ne puisse",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce programme produira ses fruits, pour autant que les équipes gardent leur stabilité.",
        "reading": "/puʁ o.tɑ̃ kə/",
        "meaning": "Program ini akan membuahkan hasil, sepanjang tim mempertahankan kestabilannya.",
        "mnemonic": "Syarat batas akademis -> pour autant que.",
        "speakText": "Ce programme produira ses fruits, pour autant que les équipes gardent leur stabilité.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "non que",
        "reading": "/nɔ̃ kə/",
        "meaning": "bukan karena bahwa (menyangkal sebab)",
        "mnemonic": "Menolak anggapan penyebab pertama sebelum memperkenalkan penyebab yang sesungguhnya (+ subjonctif).",
        "speakText": "non que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-004",
      "title": "Menguasai Syarat Halus & Konsesi Bertingkat (Pour autant que / Si ... que)",
      "formula": "Pour autant que (+ Subj.)  •  Si + [Sifat] + que (+ Subj.)  •  Soit que ... soit que (+ Subj.)",
      "formulaReading": "/puʁ o.tɑ̃ kə/ • /si ɡʁɑ̃ kil swa/",
      "explanation": "Tingkatkan kehalusan nuansa argumen agar mampu menyanggah pendapat secara akademis tanpa terdengar kaku lewat penghubung khusus C1.",
      "examples": [
        {
          "jp": "Si séduisante que soit cette théorie, les données empiriques la nuancent nettement.",
          "reading": "/si se.dɥi.zɑ̃t kə swa/",
          "id": "Betapapun menariknya teori ini, data empiris memberi nuansa batas yang jelas."
        },
        {
          "jp": "Ce dispositif fonctionnera, pour autant que les collectivités disposent de moyens réels.",
          "reading": "/puʁ o.tɑ̃ kə/",
          "id": "Mekanisme ini akan berhasil, sepanjang pemerintah daerah memiliki sumber daya nyata."
        }
      ]
    }
  },
  "fr-c1-u4-pola-utama": {
    "headline": "Menyajikan Dua Dugaan Penyebab Setara",
    "subtitle": "Pahami rumus GP-FR-C1-004 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le vote est reporté, soit que le texte manque de clarté, soit qu’il divise trop.",
        "reading": "/swa kə lə tɛkst mɑ̃k/",
        "meaning": "Pemungutan suara ditunda, entah karena naskahnya kurang jernih atau karena terlalu memecah suara.",
        "mnemonic": "Pasangan penyebab alternatif -> soit que ... soit que ...",
        "speakText": "Le vote est reporté, soit que le texte manque de clarté, soit qu’il divise trop.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Nous refusons cette hausse, non que l’effort soit inutile, mais faute d’équité.",
        "reading": "/nɔ̃ kə le.fɔʁ swa/",
        "meaning": "Kami menolak kenaikan ini, bukan karena upayanya sia-sia, melainkan karena kurang keadilan.",
        "mnemonic": "Penolakan sebab keliru -> non que + subjonctif.",
        "speakText": "Nous refusons cette hausse, non que l’effort soit inutile, mais faute d’équité.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "si séduisante que",
        "reading": "/si se.dɥi.zɑ̃t kə/",
        "meaning": "betapapun memikatnya (sifat fm)",
        "mnemonic": "Pola berkelas C1 untuk mengalah sejenak di awal kalimat: 'Si + sifat + que + subjonctif'.",
        "speakText": "si séduisante que",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "soit qu’ils",
        "reading": "/swa kil/",
        "meaning": "entah karena mereka (cabang kedua)",
        "mnemonic": "Pasangan konjungsi dugaan setara 'soit que ... soit que ...' sama-sama memanggil subjonctif!",
        "speakText": "soit qu’ils",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-004",
      "title": "Menguasai Syarat Halus & Konsesi Bertingkat (Pour autant que / Si ... que)",
      "formula": "Pour autant que (+ Subj.)  •  Si + [Sifat] + que (+ Subj.)  •  Soit que ... soit que (+ Subj.)",
      "formulaReading": "/puʁ o.tɑ̃ kə/ • /si ɡʁɑ̃ kil swa/",
      "explanation": "Tingkatkan kehalusan nuansa argumen agar mampu menyanggah pendapat secara akademis tanpa terdengar kaku lewat penghubung khusus C1.",
      "examples": [
        {
          "jp": "Si séduisante que soit cette théorie, les données empiriques la nuancent nettement.",
          "reading": "/si se.dɥi.zɑ̃t kə swa/",
          "id": "Betapapun menariknya teori ini, data empiris memberi nuansa batas yang jelas."
        },
        {
          "jp": "Ce dispositif fonctionnera, pour autant que les collectivités disposent de moyens réels.",
          "reading": "/puʁ o.tɑ̃ kə/",
          "id": "Mekanisme ini akan berhasil, sepanjang pemerintah daerah memiliki sumber daya nyata."
        }
      ]
    }
  },
  "fr-c1-u4-pola-terapan": {
    "headline": "Membedakan Quoique Dari Quoi Que",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-004 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Quelque complexes que soient ces négociations, un accord équilibré reste possible.",
        "reading": "/kɛl.kə kɔ̃.plɛks kə/",
        "meaning": "Betapapun rumitnya perundingan ini, kesepakatan yang berimbang tetap dimungkinkan.",
        "mnemonic": "'Quelque' beku + sifat jamak 'complexes' + que.",
        "speakText": "Quelque complexes que soient ces négociations, un accord équilibré reste possible.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Quoi que prétendent ces brochures publicitaires, l’audit indépendant confirme nos chiffres.",
        "reading": "/kwa kə pʁe.tɑ̃d/",
        "meaning": "Apa pun yang diklaim brosur iklan itu, audit independen mengukuhkan angka-angka kami.",
        "mnemonic": "'Quoi que' terpisah = apa pun yang...",
        "speakText": "Quoi que prétendent ces brochures publicitaires, l’audit indépendant confirme nos chiffres.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pour autant que",
        "reading": "/puʁ o.tɑ̃ kə/",
        "meaning": "sejauh / sepanjang syaratnya",
        "mnemonic": "Menetapkan syarat keberlakuan suatu argumen; wajib diikuti bentuk subjektif.",
        "speakText": "pour autant que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "si tant est que",
        "reading": "/si tɑ̃.tɛ kə/",
        "meaning": "itu pun kalau memang benar adanya",
        "mnemonic": "Menyatakan keraguan elegan apakah kondisi di belakang klausa sungguh ada (+ subjonctif).",
        "speakText": "si tant est que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-004",
      "title": "Menguasai Syarat Halus & Konsesi Bertingkat (Pour autant que / Si ... que)",
      "formula": "Pour autant que (+ Subj.)  •  Si + [Sifat] + que (+ Subj.)  •  Soit que ... soit que (+ Subj.)",
      "formulaReading": "/puʁ o.tɑ̃ kə/ • /si ɡʁɑ̃ kil swa/",
      "explanation": "Tingkatkan kehalusan nuansa argumen agar mampu menyanggah pendapat secara akademis tanpa terdengar kaku lewat penghubung khusus C1.",
      "examples": [
        {
          "jp": "Si séduisante que soit cette théorie, les données empiriques la nuancent nettement.",
          "reading": "/si se.dɥi.zɑ̃t kə swa/",
          "id": "Betapapun menariknya teori ini, data empiris memberi nuansa batas yang jelas."
        },
        {
          "jp": "Ce dispositif fonctionnera, pour autant que les collectivités disposent de moyens réels.",
          "reading": "/puʁ o.tɑ̃ kə/",
          "id": "Mekanisme ini akan berhasil, sepanjang pemerintah daerah memiliki sumber daya nyata."
        }
      ]
    }
  },
  "fr-c1-u4-dengar-baca": {
    "headline": "Menimbang Skenario Tak Terduga Lain",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Si ingénieuse que paraisse cette solution technique, son coût énergétique interroge.",
        "reading": "/si ɛ̃.ʒe.njøz kə/",
        "meaning": "Betapapun cerdasnya solusi teknis ini tampak, konsumsi energinya memicu pertanyaan.",
        "mnemonic": "Konsesi sifat di awal -> Si + sifat + que + subj.",
        "speakText": "Si ingénieuse que paraisse cette solution technique, son coût énergétique interroge.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "soit qu’ils",
        "reading": "/swa kil/",
        "meaning": "entah karena mereka (cabang kedua)",
        "mnemonic": "Pasangan konjungsi dugaan setara 'soit que ... soit que ...' sama-sama memanggil subjonctif!",
        "speakText": "soit qu’ils",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "quelque complexe que",
        "reading": "/kɛl.kə kɔ̃.plɛks kə/",
        "meaning": "betapapun rumitnya",
        "mnemonic": "'Quelque' sebelum kata sifat (tanpa kata benda) selalu beku tak ber-'s', bermakna sangat/betapapun.",
        "speakText": "quelque complexe que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "pour autant que",
        "reading": "/puʁ o.tɑ̃ kə/",
        "meaning": "sejauh / sepanjang syaratnya",
        "mnemonic": "Menetapkan syarat keberlakuan suatu argumen; wajib diikuti bentuk subjektif.",
        "speakText": "pour autant que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "non que",
        "reading": "/nɔ̃ kə/",
        "meaning": "bukan karena bahwa (menyangkal sebab)",
        "mnemonic": "Menolak anggapan penyebab pertama sebelum memperkenalkan penyebab yang sesungguhnya (+ subjonctif).",
        "speakText": "non que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-004",
      "title": "Menguasai Syarat Halus & Konsesi Bertingkat (Pour autant que / Si ... que)",
      "formula": "Pour autant que (+ Subj.)  •  Si + [Sifat] + que (+ Subj.)  •  Soit que ... soit que (+ Subj.)",
      "formulaReading": "/puʁ o.tɑ̃ kə/ • /si ɡʁɑ̃ kil swa/",
      "explanation": "Tingkatkan kehalusan nuansa argumen agar mampu menyanggah pendapat secara akademis tanpa terdengar kaku lewat penghubung khusus C1.",
      "examples": [
        {
          "jp": "Si séduisante que soit cette théorie, les données empiriques la nuancent nettement.",
          "reading": "/si se.dɥi.zɑ̃t kə swa/",
          "id": "Betapapun menariknya teori ini, data empiris memberi nuansa batas yang jelas."
        },
        {
          "jp": "Ce dispositif fonctionnera, pour autant que les collectivités disposent de moyens réels.",
          "reading": "/puʁ o.tɑ̃ kə/",
          "id": "Mekanisme ini akan berhasil, sepanjang pemerintah daerah memiliki sumber daya nyata."
        }
      ]
    }
  },
  "fr-c1-u4-bicara-rakit": {
    "headline": "Mengatur Keselarasan Modus Dalam Bantahan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Syarat Batas & Konsesi Berimbang C1'.",
    "items": [
      {
        "symbol": "Si ingénieuse que paraisse cette solution technique, son coût énergétique interroge.",
        "reading": "/si ɛ̃.ʒe.njøz kə/",
        "meaning": "Betapapun cerdasnya solusi teknis ini tampak, konsumsi energinya memicu pertanyaan.",
        "mnemonic": "Konsesi sifat di awal -> Si + sifat + que + subj.",
        "speakText": "Si ingénieuse que paraisse cette solution technique, son coût énergétique interroge.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "quoi qu’il dise",
        "reading": "/kwa kil diz/",
        "meaning": "apa pun yang dia katakan",
        "mnemonic": "Ditulis terpisah dua kata ('quoi que') berarti 'apa pun halnya', selalu diikuti subjonctif.",
        "speakText": "quoi qu’il dise",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Quoi que prétendent ces brochures publicitaires, l’audit indépendant confirme nos chiffres.",
        "reading": "/kwa kə pʁe.tɑ̃d/",
        "meaning": "Apa pun yang diklaim brosur iklan itu, audit independen mengukuhkan angka-angka kami.",
        "mnemonic": "'Quoi que' terpisah = apa pun yang...",
        "speakText": "Quoi que prétendent ces brochures publicitaires, l’audit indépendant confirme nos chiffres.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "si séduisante que",
        "reading": "/si se.dɥi.zɑ̃t kə/",
        "meaning": "betapapun memikatnya (sifat fm)",
        "mnemonic": "Pola berkelas C1 untuk mengalah sejenak di awal kalimat: 'Si + sifat + que + subjonctif'.",
        "speakText": "si séduisante que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "à moins qu’on ne puisse",
        "reading": "/a mwɛ̃ kɔ̃ nə pɥis/",
        "meaning": "kecuali bila orang mampu",
        "mnemonic": "Pengecualian berwibawa dalam debat akademik, tetap mempertahankan 'ne' tanpa menyangkal arti.",
        "speakText": "à moins qu’on ne puisse",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-004",
      "title": "Menguasai Syarat Halus & Konsesi Bertingkat (Pour autant que / Si ... que)",
      "formula": "Pour autant que (+ Subj.)  •  Si + [Sifat] + que (+ Subj.)  •  Soit que ... soit que (+ Subj.)",
      "formulaReading": "/puʁ o.tɑ̃ kə/ • /si ɡʁɑ̃ kil swa/",
      "explanation": "Tingkatkan kehalusan nuansa argumen agar mampu menyanggah pendapat secara akademis tanpa terdengar kaku lewat penghubung khusus C1.",
      "examples": [
        {
          "jp": "Si séduisante que soit cette théorie, les données empiriques la nuancent nettement.",
          "reading": "/si se.dɥi.zɑ̃t kə swa/",
          "id": "Betapapun menariknya teori ini, data empiris memberi nuansa batas yang jelas."
        },
        {
          "jp": "Ce dispositif fonctionnera, pour autant que les collectivités disposent de moyens réels.",
          "reading": "/puʁ o.tɑ̃ kə/",
          "id": "Mekanisme ini akan berhasil, sepanjang pemerintah daerah memiliki sumber daya nyata."
        }
      ]
    }
  },
  "fr-c1-u5-kosakata-dasar": {
    "headline": "Mengenal Larangan Halus On Ne Saurait",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Gaya Impersonal & Objektivitas Akademis' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "on ne saurait",
        "reading": "/ɔ̃ nə so.ʁɛ/",
        "meaning": "orang tidak patut / mustahil untuk",
        "mnemonic": "Tidak memakai kata 'pas'! Ungkapan paling berwibawa untuk mengingatkan poin wajib di esai C1.",
        "speakText": "on ne saurait",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se sont vu attribuer",
        "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
        "meaning": "telah memperoleh / dianugerahi",
        "mnemonic": "Dalam pola pasif penerima di depan kata kerja dasar ('attribuer'), 'vu' TIDAK pernah ber-'s'!",
        "speakText": "se sont vu attribuer",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il convient de",
        "reading": "/il kɔ̃.vjɛ̃ də/",
        "meaning": "sudah selayaknya / pantasnya",
        "mnemonic": "Menggantikan 'Il faut' agar esai dan paparan lisan terdengar objektif dan dewasa.",
        "speakText": "il convient de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "On ne saurait réduire un enjeu social si vaste à un simple calcul comptable.",
        "reading": "/ɔ̃ nə so.ʁɛ ʁe.dɥiʁ/",
        "meaning": "Kita tidak semestinya menyederhanakan persoalan sosial seluas ini menjadi hitungan akuntansi semata.",
        "mnemonic": "'On ne saurait + infinitif' = mustahil / tak pantas.",
        "speakText": "On ne saurait réduire un enjeu social si vaste à un simple calcul comptable.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se sont avérées",
        "reading": "/sə sɔ̃.ta.ve.ʁe/",
        "meaning": "ternyata terbukti (fm jamak)",
        "mnemonic": "'s’avérer' berarti ternyata terbukti setelah diuji, dan selalu menyesuaikan gender subjek jamak.",
        "speakText": "se sont avérées",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-005",
      "title": "Objektivitas Akademis: Gaya Impersonal & Pasif Pronominal",
      "formula": "Il convient de • On ne saurait • Se voir + Participe Passé • Ce produit s’exporte partout",
      "formulaReading": "/ɔ̃ nə so.ʁɛ ni.je/ • /sɛt lwa sɛ vy kɔ̃.tɛs.te/",
      "explanation": "Hindari penyebutan berulang 'Je pense / On peut' dan suara pasif kaku dengan konstruksi impersonal elegan, bentuk negatif beradab 'ne saurait', serta pasif pronominal 'se voir / s’avérer'.",
      "examples": [
        {
          "jp": "On ne saurait passer sous silence les conséquences écologiques de ce choix industriel.",
          "reading": "/ɔ̃ nə so.ʁɛ/",
          "id": "Kita tidak semestinya mengabaikan begitu saja konsekuensi ekologis dari pilihan industri ini."
        },
        {
          "jp": "Plusieurs chercheurs se sont vu attribuer un financement européen cette année.",
          "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
          "id": "Sejumlah peneliti memperoleh (diberi) pendanaan Eropa tahun ini."
        }
      ]
    }
  },
  "fr-c1-u5-kosakata-konteks": {
    "headline": "Memakai Pola Terima Se Voir + Verba",
    "subtitle": "Perluas kosakata 'Gaya Impersonal & Objektivitas Akademis' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "s’est vu décerner",
        "reading": "/sɛ vy de.sɛʁ.ne/",
        "meaning": "telah dianugerahi (hadiah/gelar)",
        "mnemonic": "Subjek tunggal maupun feminin tetap membiarkan 'vu' tanpa tambahan huruf apa pun.",
        "speakText": "s’est vu décerner",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il y a lieu de",
        "reading": "/i.lja ljø də/",
        "meaning": "patut / beralasan kuat untuk",
        "mnemonic": "Ragam resmi administratif maupun laporan kajian untuk mengusulkan langkah selanjutnya.",
        "speakText": "il y a lieu de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "se consultent uniquement",
        "reading": "/sə kɔ̃.sylt y.nik.mɑ̃/",
        "meaning": "hanya dapat dibaca / dikonsultasikan",
        "mnemonic": "Pasif pronominal benda jamak sangat ringkas untuk aturan perpustakaan dan prosedur teknis.",
        "speakText": "se consultent uniquement",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les deux autrices se sont vu décerner un prix prestigieux pour leur essai.",
        "reading": "/sə sɔ̃ vy de.sɛʁ.ne/",
        "meaning": "Kedua penulis perempuan tersebut dianugerahi penghargaan bergengsi atas esai mereka.",
        "mnemonic": "'se sont vu' + infinitif -> 'vu' tidak berubah.",
        "speakText": "Les deux autrices se sont vu décerner un prix prestigieux pour leur essai.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "on ne saurait trop",
        "reading": "/ɔ̃ nə so.ʁɛ tʁo/",
        "meaning": "tak akan berlebihan / sangat dianjurkan",
        "mnemonic": "Kebalikan makna harfiah: bermakna sangat kuat mendorong atau menyarankan tindakan bijak!",
        "speakText": "on ne saurait trop",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-005",
      "title": "Objektivitas Akademis: Gaya Impersonal & Pasif Pronominal",
      "formula": "Il convient de • On ne saurait • Se voir + Participe Passé • Ce produit s’exporte partout",
      "formulaReading": "/ɔ̃ nə so.ʁɛ ni.je/ • /sɛt lwa sɛ vy kɔ̃.tɛs.te/",
      "explanation": "Hindari penyebutan berulang 'Je pense / On peut' dan suara pasif kaku dengan konstruksi impersonal elegan, bentuk negatif beradab 'ne saurait', serta pasif pronominal 'se voir / s’avérer'.",
      "examples": [
        {
          "jp": "On ne saurait passer sous silence les conséquences écologiques de ce choix industriel.",
          "reading": "/ɔ̃ nə so.ʁɛ/",
          "id": "Kita tidak semestinya mengabaikan begitu saja konsekuensi ekologis dari pilihan industri ini."
        },
        {
          "jp": "Plusieurs chercheurs se sont vu attribuer un financement européen cette année.",
          "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
          "id": "Sejumlah peneliti memperoleh (diberi) pendanaan Eropa tahun ini."
        }
      ]
    }
  },
  "fr-c1-u5-pola-utama": {
    "headline": "Menghindari Kesepakatan Salah Pada Vu",
    "subtitle": "Pahami rumus GP-FR-C1-005 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Il convient désormais d’associer les habitants dès les premières étapes du chantier.",
        "reading": "/il kɔ̃.vjɛ̃ de.zɔʁ.mɛ/",
        "meaning": "Sudah sepantasnya kini melibatkan warga sejak tahap-tahap awal proyek pembangunan.",
        "mnemonic": "Rekomendasi berwibawa -> Il convient de...",
        "speakText": "Il convient désormais d’associer les habitants dès les premières étapes du chantier.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Toutes ces mesures préventives se sont avérées décisives pendant la vague de chaleur.",
        "reading": "/sə sɔ̃.ta.ve.ʁe/",
        "meaning": "Semua langkah pencegahan ini terbukti sangat menentukan selama gelombang panas.",
        "mnemonic": "Bentuk lampau refleksif 'mesures' -> se sont avérées.",
        "speakText": "Toutes ces mesures préventives se sont avérées décisives pendant la vague de chaleur.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "on ne saurait",
        "reading": "/ɔ̃ nə so.ʁɛ/",
        "meaning": "orang tidak patut / mustahil untuk",
        "mnemonic": "Tidak memakai kata 'pas'! Ungkapan paling berwibawa untuk mengingatkan poin wajib di esai C1.",
        "speakText": "on ne saurait",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "il convient de",
        "reading": "/il kɔ̃.vjɛ̃ də/",
        "meaning": "sudah selayaknya / pantasnya",
        "mnemonic": "Menggantikan 'Il faut' agar esai dan paparan lisan terdengar objektif dan dewasa.",
        "speakText": "il convient de",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-005",
      "title": "Objektivitas Akademis: Gaya Impersonal & Pasif Pronominal",
      "formula": "Il convient de • On ne saurait • Se voir + Participe Passé • Ce produit s’exporte partout",
      "formulaReading": "/ɔ̃ nə so.ʁɛ ni.je/ • /sɛt lwa sɛ vy kɔ̃.tɛs.te/",
      "explanation": "Hindari penyebutan berulang 'Je pense / On peut' dan suara pasif kaku dengan konstruksi impersonal elegan, bentuk negatif beradab 'ne saurait', serta pasif pronominal 'se voir / s’avérer'.",
      "examples": [
        {
          "jp": "On ne saurait passer sous silence les conséquences écologiques de ce choix industriel.",
          "reading": "/ɔ̃ nə so.ʁɛ/",
          "id": "Kita tidak semestinya mengabaikan begitu saja konsekuensi ekologis dari pilihan industri ini."
        },
        {
          "jp": "Plusieurs chercheurs se sont vu attribuer un financement européen cette année.",
          "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
          "id": "Sejumlah peneliti memperoleh (diberi) pendanaan Eropa tahun ini."
        }
      ]
    }
  },
  "fr-c1-u5-pola-terapan": {
    "headline": "Menyusun Kalimat Impersonal Yang Berbobot",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-005 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Ce règlement intérieur s’applique sans distinction à l’ensemble des usagers du centre.",
        "reading": "/sa.plik sɑ̃ dis.tɛ̃k.sjɔ̃/",
        "meaning": "Peraturan tata tertib ini berlaku tanpa pengecualian bagi seluruh pengguna pusat layanan.",
        "mnemonic": "Pasif benda/aturan -> s’applique.",
        "speakText": "Ce règlement intérieur s’applique sans distinction à l’ensemble des usagers du centre.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il importe au plus haut point de protéger la confidentialité des données médicales.",
        "reading": "/i.lɛ̃.pɔʁt o ply o pwɛ̃/",
        "meaning": "Sangatlah penting di atas segalanya untuk melindungi kerahasiaan data medis.",
        "mnemonic": "Ungkapan impersonal urgensi -> Il importe de...",
        "speakText": "Il importe au plus haut point de protéger la confidentialité des données médicales.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se sont vu attribuer",
        "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
        "meaning": "telah memperoleh / dianugerahi",
        "mnemonic": "Dalam pola pasif penerima di depan kata kerja dasar ('attribuer'), 'vu' TIDAK pernah ber-'s'!",
        "speakText": "se sont vu attribuer",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il y a lieu de",
        "reading": "/i.lja ljø də/",
        "meaning": "patut / beralasan kuat untuk",
        "mnemonic": "Ragam resmi administratif maupun laporan kajian untuk mengusulkan langkah selanjutnya.",
        "speakText": "il y a lieu de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-005",
      "title": "Objektivitas Akademis: Gaya Impersonal & Pasif Pronominal",
      "formula": "Il convient de • On ne saurait • Se voir + Participe Passé • Ce produit s’exporte partout",
      "formulaReading": "/ɔ̃ nə so.ʁɛ ni.je/ • /sɛt lwa sɛ vy kɔ̃.tɛs.te/",
      "explanation": "Hindari penyebutan berulang 'Je pense / On peut' dan suara pasif kaku dengan konstruksi impersonal elegan, bentuk negatif beradab 'ne saurait', serta pasif pronominal 'se voir / s’avérer'.",
      "examples": [
        {
          "jp": "On ne saurait passer sous silence les conséquences écologiques de ce choix industriel.",
          "reading": "/ɔ̃ nə so.ʁɛ/",
          "id": "Kita tidak semestinya mengabaikan begitu saja konsekuensi ekologis dari pilihan industri ini."
        },
        {
          "jp": "Plusieurs chercheurs se sont vu attribuer un financement européen cette année.",
          "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
          "id": "Sejumlah peneliti memperoleh (diberi) pendanaan Eropa tahun ini."
        }
      ]
    }
  },
  "fr-c1-u5-dengar-baca": {
    "headline": "Mengungkap Kebenaran Terbukti S’avérer",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "On ne saurait réduire un enjeu social si vaste à un simple calcul comptable.",
        "reading": "/ɔ̃ nə so.ʁɛ ʁe.dɥiʁ/",
        "meaning": "Kita tidak semestinya menyederhanakan persoalan sosial seluas ini menjadi hitungan akuntansi semata.",
        "mnemonic": "'On ne saurait + infinitif' = mustahil / tak pantas.",
        "speakText": "On ne saurait réduire un enjeu social si vaste à un simple calcul comptable.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il convient de",
        "reading": "/il kɔ̃.vjɛ̃ də/",
        "meaning": "sudah selayaknya / pantasnya",
        "mnemonic": "Menggantikan 'Il faut' agar esai dan paparan lisan terdengar objektif dan dewasa.",
        "speakText": "il convient de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "s’est vu décerner",
        "reading": "/sɛ vy de.sɛʁ.ne/",
        "meaning": "telah dianugerahi (hadiah/gelar)",
        "mnemonic": "Subjek tunggal maupun feminin tetap membiarkan 'vu' tanpa tambahan huruf apa pun.",
        "speakText": "s’est vu décerner",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "se sont vu attribuer",
        "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
        "meaning": "telah memperoleh / dianugerahi",
        "mnemonic": "Dalam pola pasif penerima di depan kata kerja dasar ('attribuer'), 'vu' TIDAK pernah ber-'s'!",
        "speakText": "se sont vu attribuer",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "on ne saurait trop",
        "reading": "/ɔ̃ nə so.ʁɛ tʁo/",
        "meaning": "tak akan berlebihan / sangat dianjurkan",
        "mnemonic": "Kebalikan makna harfiah: bermakna sangat kuat mendorong atau menyarankan tindakan bijak!",
        "speakText": "on ne saurait trop",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-005",
      "title": "Objektivitas Akademis: Gaya Impersonal & Pasif Pronominal",
      "formula": "Il convient de • On ne saurait • Se voir + Participe Passé • Ce produit s’exporte partout",
      "formulaReading": "/ɔ̃ nə so.ʁɛ ni.je/ • /sɛt lwa sɛ vy kɔ̃.tɛs.te/",
      "explanation": "Hindari penyebutan berulang 'Je pense / On peut' dan suara pasif kaku dengan konstruksi impersonal elegan, bentuk negatif beradab 'ne saurait', serta pasif pronominal 'se voir / s’avérer'.",
      "examples": [
        {
          "jp": "On ne saurait passer sous silence les conséquences écologiques de ce choix industriel.",
          "reading": "/ɔ̃ nə so.ʁɛ/",
          "id": "Kita tidak semestinya mengabaikan begitu saja konsekuensi ekologis dari pilihan industri ini."
        },
        {
          "jp": "Plusieurs chercheurs se sont vu attribuer un financement européen cette année.",
          "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
          "id": "Sejumlah peneliti memperoleh (diberi) pendanaan Eropa tahun ini."
        }
      ]
    }
  },
  "fr-c1-u5-bicara-rakit": {
    "headline": "Memahami Pasif Benda Tanpa Pelaku",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Gaya Impersonal & Objektivitas Akademis'.",
    "items": [
      {
        "symbol": "On ne saurait réduire un enjeu social si vaste à un simple calcul comptable.",
        "reading": "/ɔ̃ nə so.ʁɛ ʁe.dɥiʁ/",
        "meaning": "Kita tidak semestinya menyederhanakan persoalan sosial seluas ini menjadi hitungan akuntansi semata.",
        "mnemonic": "'On ne saurait + infinitif' = mustahil / tak pantas.",
        "speakText": "On ne saurait réduire un enjeu social si vaste à un simple calcul comptable.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "se sont avérées",
        "reading": "/sə sɔ̃.ta.ve.ʁe/",
        "meaning": "ternyata terbukti (fm jamak)",
        "mnemonic": "'s’avérer' berarti ternyata terbukti setelah diuji, dan selalu menyesuaikan gender subjek jamak.",
        "speakText": "se sont avérées",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il importe au plus haut point de protéger la confidentialité des données médicales.",
        "reading": "/i.lɛ̃.pɔʁt o ply o pwɛ̃/",
        "meaning": "Sangatlah penting di atas segalanya untuk melindungi kerahasiaan data medis.",
        "mnemonic": "Ungkapan impersonal urgensi -> Il importe de...",
        "speakText": "Il importe au plus haut point de protéger la confidentialité des données médicales.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "on ne saurait",
        "reading": "/ɔ̃ nə so.ʁɛ/",
        "meaning": "orang tidak patut / mustahil untuk",
        "mnemonic": "Tidak memakai kata 'pas'! Ungkapan paling berwibawa untuk mengingatkan poin wajib di esai C1.",
        "speakText": "on ne saurait",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "se consultent uniquement",
        "reading": "/sə kɔ̃.sylt y.nik.mɑ̃/",
        "meaning": "hanya dapat dibaca / dikonsultasikan",
        "mnemonic": "Pasif pronominal benda jamak sangat ringkas untuk aturan perpustakaan dan prosedur teknis.",
        "speakText": "se consultent uniquement",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-005",
      "title": "Objektivitas Akademis: Gaya Impersonal & Pasif Pronominal",
      "formula": "Il convient de • On ne saurait • Se voir + Participe Passé • Ce produit s’exporte partout",
      "formulaReading": "/ɔ̃ nə so.ʁɛ ni.je/ • /sɛt lwa sɛ vy kɔ̃.tɛs.te/",
      "explanation": "Hindari penyebutan berulang 'Je pense / On peut' dan suara pasif kaku dengan konstruksi impersonal elegan, bentuk negatif beradab 'ne saurait', serta pasif pronominal 'se voir / s’avérer'.",
      "examples": [
        {
          "jp": "On ne saurait passer sous silence les conséquences écologiques de ce choix industriel.",
          "reading": "/ɔ̃ nə so.ʁɛ/",
          "id": "Kita tidak semestinya mengabaikan begitu saja konsekuensi ekologis dari pilihan industri ini."
        },
        {
          "jp": "Plusieurs chercheurs se sont vu attribuer un financement européen cette année.",
          "reading": "/sə sɔ̃ vy a.tʁi.bɥe/",
          "id": "Sejumlah peneliti memperoleh (diberi) pendanaan Eropa tahun ini."
        }
      ]
    }
  },
  "fr-c1-u6-kosakata-dasar": {
    "headline": "Mengenal Pembuka Aksi Selesai Ayant",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Klausa Pembuka Padat & Kronologi Rapi' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "ayant mesuré",
        "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
        "meaning": "karena telah menakar / mengukur",
        "mnemonic": "Hukum emas: pelaku di belakang koma wajib persis sama dengan yang mengukur di awal!",
        "speakText": "ayant mesuré",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "s’étant rendu compte",
        "reading": "/se.tɑ̃ ʁɑ̃.dy kɔ̃t/",
        "meaning": "karena menyadari lebih dulu",
        "mnemonic": "Kata kerja pronominal wajib menggunakan 'S’étant' (bukan *S’ayant), dan 'rendu' tetap beku di depan 'compte'.",
        "speakText": "s’étant rendu compte",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "une fois le vote acquis",
        "reading": "/yn fwa lə vɔt a.ki/",
        "meaning": "begitu pemungutan suara selesai sah",
        "mnemonic": "Konstruksi partisipial absolut untuk subjek berbeda ('le vote' berbeda dari subjek utama sesudah koma).",
        "speakText": "une fois le vote acquis",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ayant longuement examiné les archives, l’historienne a livré une synthèse inédite.",
        "reading": "/ɛ.jɑ̃ lɔ̃ɡ.mɑ̃/",
        "meaning": "Karena telah menelaah arsip panjang lebar, sejarawan tersebut menyajikan sintesis baru.",
        "mnemonic": "Subjek sama menuntaskan aksi dulu -> Ayant + lampau.",
        "speakText": "Ayant longuement examiné les archives, l’historienne a livré une synthèse inédite.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "séduite par le projet",
        "reading": "/se.dɥit paʁ lə pʁɔ.ʒɛ/",
        "meaning": "karena terpikat oleh proyek ini (fm)",
        "mnemonic": "Bentuk partisipial pasif ringkas di awal kalimat selalu selaras gender dengan subjek sesudah koma!",
        "speakText": "séduite par le projet",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-006",
      "title": "Klausa Pembuka Padat: Partisipial Lampau & Absolut",
      "formula": "Ayant + Participe Passé  •  S’étant + Participe  •  Une fois + [Nomina] + [Participe]",
      "formulaReading": "/a.jɑ̃ kɔ̃.sta.te lɑ̃.plœʁ/ • /la pɑ̃t e.tɑ̃ ʁɛd/",
      "explanation": "Padatkan penjelasan latar belakang dan kronologi bertingkat ke dalam pembuka kalimat berkelas C1 memakai klausa partisipial aktif maupun absolut.",
      "examples": [
        {
          "jp": "Ayant mesuré l’ampleur de la crise, le comité a immédiatement révisé sa feuille de route.",
          "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
          "id": "Karena telah menakar luasnya krisis, komite segera merevisi peta jalannya."
        },
        {
          "jp": "Les conditions étant réunies, la signature officielle a pu se tenir dès le lendemain.",
          "reading": "/le kɔ̃.di.sjɔ̃ e.tɑ̃/",
          "id": "Mengingat seluruh syaratnya sudah terpenuhi, penandatanganan resmi dapat digelar keesokan harinya."
        }
      ]
    }
  },
  "fr-c1-u6-kosakata-konteks": {
    "headline": "Menghindari Jebakan Subjek Ganda Melayang",
    "subtitle": "Perluas kosakata 'Klausa Pembuka Padat & Kronologi Rapi' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "les délais étant serrés",
        "reading": "/le de.lɛ e.tɑ̃ sɛ.ʁe/",
        "meaning": "mengingat tenggatnya sudah mepet",
        "mnemonic": "Partisipial absolut menyatakan sebab saat pelaku penyebab ('les délais') berbeda dari pelaku utama ('nous').",
        "speakText": "les délais étant serrés",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "ayant été informés",
        "reading": "/ɛ.jɑ̃.te.te ɛ̃.fɔʁ.me/",
        "meaning": "karena telah diberitahu (pasif jamak)",
        "mnemonic": "Gabungan 'ayant été' + akhiran '-s' jamak untuk menekankan subjek jamak sudah mendapat kabar lebih awal.",
        "speakText": "ayant été informés",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "toute proportion gardée",
        "reading": "/tut pʁɔ.pɔʁ.sjɔ̃ ɡaʁ.de/",
        "meaning": "dengan tetap menjaga proporsi perbandingan",
        "mnemonic": "Ungkapan partisipial absolut baku yang sangat bergaya akademis untuk memberi catatan pembanding adil.",
        "speakText": "toute proportion gardée",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "S’étant aperçus de l’erreur à temps, les éditeurs ont suspendu le tirage.",
        "reading": "/se.tɑ̃.ta.pɛʁ.sy/",
        "meaning": "Karena menyadari kekeliruan tersebut tepat pada waktunya, para penerbit menghentikan pencetakan.",
        "mnemonic": "Pronominal jamak 'les éditeurs' -> S’étant aperçus.",
        "speakText": "S’étant aperçus de l’erreur à temps, les éditeurs ont suspendu le tirage.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’étant engagée",
        "reading": "/se.tɑ̃.tɑ̃.ɡa.ʒe/",
        "meaning": "karena telah berkomitmen (fm)",
        "mnemonic": "Verba 's’engager' berpasangan dengan 'être' -> menyesuaikan '-e' saat subjek setelah koma feminin.",
        "speakText": "s’étant engagée",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-006",
      "title": "Klausa Pembuka Padat: Partisipial Lampau & Absolut",
      "formula": "Ayant + Participe Passé  •  S’étant + Participe  •  Une fois + [Nomina] + [Participe]",
      "formulaReading": "/a.jɑ̃ kɔ̃.sta.te lɑ̃.plœʁ/ • /la pɑ̃t e.tɑ̃ ʁɛd/",
      "explanation": "Padatkan penjelasan latar belakang dan kronologi bertingkat ke dalam pembuka kalimat berkelas C1 memakai klausa partisipial aktif maupun absolut.",
      "examples": [
        {
          "jp": "Ayant mesuré l’ampleur de la crise, le comité a immédiatement révisé sa feuille de route.",
          "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
          "id": "Karena telah menakar luasnya krisis, komite segera merevisi peta jalannya."
        },
        {
          "jp": "Les conditions étant réunies, la signature officielle a pu se tenir dès le lendemain.",
          "reading": "/le kɔ̃.di.sjɔ̃ e.tɑ̃/",
          "id": "Mengingat seluruh syaratnya sudah terpenuhi, penandatanganan resmi dapat digelar keesokan harinya."
        }
      ]
    }
  },
  "fr-c1-u6-pola-utama": {
    "headline": "Memasang S’étant Pada Aksi Refleksif",
    "subtitle": "Pahami rumus GP-FR-C1-006 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Les conditions climatiques devenant extrêmes, le parc national a fermé ses sentiers.",
        "reading": "/dəv.nɑ̃ ɛks.tʁɛm/",
        "meaning": "Mengingat kondisi cuaca menjadi ekstrem, taman nasional menutup jalur pendakiannya.",
        "mnemonic": "Partisipial absolut -> nomina + verba -ant beku.",
        "speakText": "Les conditions climatiques devenant extrêmes, le parc national a fermé ses sentiers.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Une fois les travaux achevés, le quartier a retrouvé sa tranquillité habituelle.",
        "reading": "/yn fwa le tʁa.vo aʃ.ve/",
        "meaning": "Begitu pekerjaan konstruksi tuntas, kawasan tersebut kembali tenang seperti biasa.",
        "mnemonic": "Partisipial absolut benda jamak -> Une fois les travaux achevés.",
        "speakText": "Une fois les travaux achevés, le quartier a retrouvé sa tranquillité habituelle.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ayant mesuré",
        "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
        "meaning": "karena telah menakar / mengukur",
        "mnemonic": "Hukum emas: pelaku di belakang koma wajib persis sama dengan yang mengukur di awal!",
        "speakText": "ayant mesuré",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "une fois le vote acquis",
        "reading": "/yn fwa lə vɔt a.ki/",
        "meaning": "begitu pemungutan suara selesai sah",
        "mnemonic": "Konstruksi partisipial absolut untuk subjek berbeda ('le vote' berbeda dari subjek utama sesudah koma).",
        "speakText": "une fois le vote acquis",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-006",
      "title": "Klausa Pembuka Padat: Partisipial Lampau & Absolut",
      "formula": "Ayant + Participe Passé  •  S’étant + Participe  •  Une fois + [Nomina] + [Participe]",
      "formulaReading": "/a.jɑ̃ kɔ̃.sta.te lɑ̃.plœʁ/ • /la pɑ̃t e.tɑ̃ ʁɛd/",
      "explanation": "Padatkan penjelasan latar belakang dan kronologi bertingkat ke dalam pembuka kalimat berkelas C1 memakai klausa partisipial aktif maupun absolut.",
      "examples": [
        {
          "jp": "Ayant mesuré l’ampleur de la crise, le comité a immédiatement révisé sa feuille de route.",
          "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
          "id": "Karena telah menakar luasnya krisis, komite segera merevisi peta jalannya."
        },
        {
          "jp": "Les conditions étant réunies, la signature officielle a pu se tenir dès le lendemain.",
          "reading": "/le kɔ̃.di.sjɔ̃ e.tɑ̃/",
          "id": "Mengingat seluruh syaratnya sudah terpenuhi, penandatanganan resmi dapat digelar keesokan harinya."
        }
      ]
    }
  },
  "fr-c1-u6-pola-terapan": {
    "headline": "Menyusun Latar Waktu Subjek Berbeda",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-006 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Convaincus par la rigueur du bilan, les partenaires ont reconduit leur financement.",
        "reading": "/kɔ̃.vɛ̃.ky paʁ/",
        "meaning": "Karena diyakinkan oleh ketelitian laporan tersebut, para mitra memperpanjang pendanaan.",
        "mnemonic": "Pasif pembuka selaras subjek jamak -> Convaincus.",
        "speakText": "Convaincus par la rigueur du bilan, les partenaires ont reconduit leur financement.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ayant été avertie dès l’aube, la directrice a pu réorganiser tout l’accueil.",
        "reading": "/ɛ.jɑ̃.te.te a.vɛʁ.ti/",
        "meaning": "Karena telah diberitahu sejak subuh, direktris tersebut mampu menata ulang seluruh layanan.",
        "mnemonic": "Pasif selesai feminin -> Ayant été avertie.",
        "speakText": "Ayant été avertie dès l’aube, la directrice a pu réorganiser tout l’accueil.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’étant rendu compte",
        "reading": "/se.tɑ̃ ʁɑ̃.dy kɔ̃t/",
        "meaning": "karena menyadari lebih dulu",
        "mnemonic": "Kata kerja pronominal wajib menggunakan 'S’étant' (bukan *S’ayant), dan 'rendu' tetap beku di depan 'compte'.",
        "speakText": "s’étant rendu compte",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "ayant été informés",
        "reading": "/ɛ.jɑ̃.te.te ɛ̃.fɔʁ.me/",
        "meaning": "karena telah diberitahu (pasif jamak)",
        "mnemonic": "Gabungan 'ayant été' + akhiran '-s' jamak untuk menekankan subjek jamak sudah mendapat kabar lebih awal.",
        "speakText": "ayant été informés",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-006",
      "title": "Klausa Pembuka Padat: Partisipial Lampau & Absolut",
      "formula": "Ayant + Participe Passé  •  S’étant + Participe  •  Une fois + [Nomina] + [Participe]",
      "formulaReading": "/a.jɑ̃ kɔ̃.sta.te lɑ̃.plœʁ/ • /la pɑ̃t e.tɑ̃ ʁɛd/",
      "explanation": "Padatkan penjelasan latar belakang dan kronologi bertingkat ke dalam pembuka kalimat berkelas C1 memakai klausa partisipial aktif maupun absolut.",
      "examples": [
        {
          "jp": "Ayant mesuré l’ampleur de la crise, le comité a immédiatement révisé sa feuille de route.",
          "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
          "id": "Karena telah menakar luasnya krisis, komite segera merevisi peta jalannya."
        },
        {
          "jp": "Les conditions étant réunies, la signature officielle a pu se tenir dès le lendemain.",
          "reading": "/le kɔ̃.di.sjɔ̃ e.tɑ̃/",
          "id": "Mengingat seluruh syaratnya sudah terpenuhi, penandatanganan resmi dapat digelar keesokan harinya."
        }
      ]
    }
  },
  "fr-c1-u6-dengar-baca": {
    "headline": "Meringkas Pasif Pembuka Lewat Kata Sifat",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ayant longuement examiné les archives, l’historienne a livré une synthèse inédite.",
        "reading": "/ɛ.jɑ̃ lɔ̃ɡ.mɑ̃/",
        "meaning": "Karena telah menelaah arsip panjang lebar, sejarawan tersebut menyajikan sintesis baru.",
        "mnemonic": "Subjek sama menuntaskan aksi dulu -> Ayant + lampau.",
        "speakText": "Ayant longuement examiné les archives, l’historienne a livré une synthèse inédite.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "une fois le vote acquis",
        "reading": "/yn fwa lə vɔt a.ki/",
        "meaning": "begitu pemungutan suara selesai sah",
        "mnemonic": "Konstruksi partisipial absolut untuk subjek berbeda ('le vote' berbeda dari subjek utama sesudah koma).",
        "speakText": "une fois le vote acquis",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "les délais étant serrés",
        "reading": "/le de.lɛ e.tɑ̃ sɛ.ʁe/",
        "meaning": "mengingat tenggatnya sudah mepet",
        "mnemonic": "Partisipial absolut menyatakan sebab saat pelaku penyebab ('les délais') berbeda dari pelaku utama ('nous').",
        "speakText": "les délais étant serrés",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "s’étant rendu compte",
        "reading": "/se.tɑ̃ ʁɑ̃.dy kɔ̃t/",
        "meaning": "karena menyadari lebih dulu",
        "mnemonic": "Kata kerja pronominal wajib menggunakan 'S’étant' (bukan *S’ayant), dan 'rendu' tetap beku di depan 'compte'.",
        "speakText": "s’étant rendu compte",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’étant engagée",
        "reading": "/se.tɑ̃.tɑ̃.ɡa.ʒe/",
        "meaning": "karena telah berkomitmen (fm)",
        "mnemonic": "Verba 's’engager' berpasangan dengan 'être' -> menyesuaikan '-e' saat subjek setelah koma feminin.",
        "speakText": "s’étant engagée",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-006",
      "title": "Klausa Pembuka Padat: Partisipial Lampau & Absolut",
      "formula": "Ayant + Participe Passé  •  S’étant + Participe  •  Une fois + [Nomina] + [Participe]",
      "formulaReading": "/a.jɑ̃ kɔ̃.sta.te lɑ̃.plœʁ/ • /la pɑ̃t e.tɑ̃ ʁɛd/",
      "explanation": "Padatkan penjelasan latar belakang dan kronologi bertingkat ke dalam pembuka kalimat berkelas C1 memakai klausa partisipial aktif maupun absolut.",
      "examples": [
        {
          "jp": "Ayant mesuré l’ampleur de la crise, le comité a immédiatement révisé sa feuille de route.",
          "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
          "id": "Karena telah menakar luasnya krisis, komite segera merevisi peta jalannya."
        },
        {
          "jp": "Les conditions étant réunies, la signature officielle a pu se tenir dès le lendemain.",
          "reading": "/le kɔ̃.di.sjɔ̃ e.tɑ̃/",
          "id": "Mengingat seluruh syaratnya sudah terpenuhi, penandatanganan resmi dapat digelar keesokan harinya."
        }
      ]
    }
  },
  "fr-c1-u6-bicara-rakit": {
    "headline": "Menghubungkan Dua Tahap Sidang Resmi",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Klausa Pembuka Padat & Kronologi Rapi'.",
    "items": [
      {
        "symbol": "Ayant longuement examiné les archives, l’historienne a livré une synthèse inédite.",
        "reading": "/ɛ.jɑ̃ lɔ̃ɡ.mɑ̃/",
        "meaning": "Karena telah menelaah arsip panjang lebar, sejarawan tersebut menyajikan sintesis baru.",
        "mnemonic": "Subjek sama menuntaskan aksi dulu -> Ayant + lampau.",
        "speakText": "Ayant longuement examiné les archives, l’historienne a livré une synthèse inédite.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "séduite par le projet",
        "reading": "/se.dɥit paʁ lə pʁɔ.ʒɛ/",
        "meaning": "karena terpikat oleh proyek ini (fm)",
        "mnemonic": "Bentuk partisipial pasif ringkas di awal kalimat selalu selaras gender dengan subjek sesudah koma!",
        "speakText": "séduite par le projet",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ayant été avertie dès l’aube, la directrice a pu réorganiser tout l’accueil.",
        "reading": "/ɛ.jɑ̃.te.te a.vɛʁ.ti/",
        "meaning": "Karena telah diberitahu sejak subuh, direktris tersebut mampu menata ulang seluruh layanan.",
        "mnemonic": "Pasif selesai feminin -> Ayant été avertie.",
        "speakText": "Ayant été avertie dès l’aube, la directrice a pu réorganiser tout l’accueil.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ayant mesuré",
        "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
        "meaning": "karena telah menakar / mengukur",
        "mnemonic": "Hukum emas: pelaku di belakang koma wajib persis sama dengan yang mengukur di awal!",
        "speakText": "ayant mesuré",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "toute proportion gardée",
        "reading": "/tut pʁɔ.pɔʁ.sjɔ̃ ɡaʁ.de/",
        "meaning": "dengan tetap menjaga proporsi perbandingan",
        "mnemonic": "Ungkapan partisipial absolut baku yang sangat bergaya akademis untuk memberi catatan pembanding adil.",
        "speakText": "toute proportion gardée",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-006",
      "title": "Klausa Pembuka Padat: Partisipial Lampau & Absolut",
      "formula": "Ayant + Participe Passé  •  S’étant + Participe  •  Une fois + [Nomina] + [Participe]",
      "formulaReading": "/a.jɑ̃ kɔ̃.sta.te lɑ̃.plœʁ/ • /la pɑ̃t e.tɑ̃ ʁɛd/",
      "explanation": "Padatkan penjelasan latar belakang dan kronologi bertingkat ke dalam pembuka kalimat berkelas C1 memakai klausa partisipial aktif maupun absolut.",
      "examples": [
        {
          "jp": "Ayant mesuré l’ampleur de la crise, le comité a immédiatement révisé sa feuille de route.",
          "reading": "/ɛ.jɑ̃ mə.zy.ʁe/",
          "id": "Karena telah menakar luasnya krisis, komite segera merevisi peta jalannya."
        },
        {
          "jp": "Les conditions étant réunies, la signature officielle a pu se tenir dès le lendemain.",
          "reading": "/le kɔ̃.di.sjɔ̃ e.tɑ̃/",
          "id": "Mengingat seluruh syaratnya sudah terpenuhi, penandatanganan resmi dapat digelar keesokan harinya."
        }
      ]
    }
  },
  "fr-c1-u7-kosakata-dasar": {
    "headline": "Menyatakan Kebenaran Tak Terbantahkan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Mengukur Kepastian & Jarak Ilmiah Argumen' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "il va sans dire que",
        "reading": "/il va sɑ̃ diʁ kə/",
        "meaning": "sudah tentu / tak perlu diragukan lagi",
        "mnemonic": "Merangkum dasar pemikiran umum sebelum masuk ke analisis tajam (+ indicatif).",
        "speakText": "il va sans dire que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "force est de constater",
        "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
        "meaning": "mau tak mau harus diakui",
        "mnemonic": "Pembuka pengakuan realistis paling digemari penguji saat mengulas hasil kebijakan yang kurang memuaskan.",
        "speakText": "force est de constater",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "tout porte à croire que",
        "reading": "/tu pɔʁ.ta kʁwaʁ kə/",
        "meaning": "segala bukti mengarah pada dugaan kuat",
        "mnemonic": "Mengungkap kecenderungan ilmiah yang meyakinkan tanpa mengklaim kepastian mutlak (+ indicatif).",
        "speakText": "tout porte à croire que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Force est de reconnaître que la concertation préalable a cruellement fait défaut.",
        "reading": "/fɔʁs ɛ də ʁə.kɔ.nɛtʁ/",
        "meaning": "Mau tak mau harus diakui bahwa musyawarah awal benar-benar tidak terjadi.",
        "mnemonic": "Fakta sulit dibantah -> Force est de reconnaître que.",
        "speakText": "Force est de reconnaître que la concertation préalable a cruellement fait défaut.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il n’est pas exclu que",
        "reading": "/il nɛ pɑ.zɛks.kly kə/",
        "meaning": "bukan tidak mungkin bahwa",
        "mnemonic": "Bentuk ragu/negatif sehingga mewajibkan kata kerja SUBJONCTIF tepat di belakang 'que'!",
        "speakText": "il n’est pas exclu que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-007",
      "title": "Mengukur Derajat Kepastian Argumen & Sikap Kritis Penulis",
      "formula": "Il va sans dire que (+ Ind.)  •  Il n’est pas exclu que (+ Subj.)  •  Force est de constater que",
      "formulaReading": "/il va sɑ̃ diʁ kə/ • /fɔʁs ɛ də kɔ̃s.ta.te/",
      "explanation": "Bedakan hal yang sudah pasti tak terbantahkan dari kemungkinan terbuka dalam mengomentari grafik, riset, dan pandangan narasumber di ujian DALF C1.",
      "examples": [
        {
          "jp": "Il n’est pas exclu que ces disparités régionales s’accentuent encore sans soutien ciblé.",
          "reading": "/il nɛ pɑ.zɛks.kly kə/",
          "id": "Bukan mustahil kesenjangan regional ini kian menajam tanpa dukungan tepat sasaran."
        },
        {
          "jp": "Force est de constater que les mesures incitatives n’ont pas suffi à elles seules.",
          "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
          "id": "Mau tak mau harus diakui bahwa langkah insentif saja belum mencukupi."
        }
      ]
    }
  },
  "fr-c1-u7-kosakata-konteks": {
    "headline": "Mengungkap Kenyataan Pahit Secara Jujur",
    "subtitle": "Perluas kosakata 'Mengukur Kepastian & Jarak Ilmiah Argumen' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "il est peu vraisemblable",
        "reading": "/il ɛ pø vʁɛ.sɑ̃.blabl/",
        "meaning": "kecil kemungkinannya (bahwa)",
        "mnemonic": "Keraguan beralasan terhadap proyeksi masa depan; selalu memicu modus subjonctif.",
        "speakText": "il est peu vraisemblable",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il me semble que",
        "reading": "/il mə sɑ̃bl kə/",
        "meaning": "menurut pandangan saya tampak bahwa",
        "mnemonic": "Beda penting: 'Il me semble que' (pendapat pribadi) memakai INDICATIF, beda dari 'Il semble que' (+ subjonctif)!",
        "speakText": "il me semble que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il y a tout lieu de penser",
        "reading": "/i.lja tu ljø də pɑ̃.se/",
        "meaning": "ada segala alasan kuat untuk meyakini",
        "mnemonic": "Alternatif berkelas untuk menyimpulkan arah tren dari bukti grafik yang baru dibahas (+ indicatif).",
        "speakText": "il y a tout lieu de penser",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Il n’est pas exclu que cette autorité indépendante durcisse encore les sanctions.",
        "reading": "/dyʁ.sis ɑ̃.kɔʁ/",
        "meaning": "Bukan mustahil otoritas independen tersebut memperberat sanksi lagi ke depannya.",
        "mnemonic": "Subjonctif 'durcisse' memanggil Il n’est pas exclu que.",
        "speakText": "Il n’est pas exclu que cette autorité indépendante durcisse encore les sanctions.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il appert que",
        "reading": "/i.la.pɛʁ kə/",
        "meaning": "tampak jelas / terbukti dari bukti",
        "mnemonic": "Khas teks hukum, audit, dan sintesis formal C1 untuk menyatakan apa yang jelas terbukti di berkas.",
        "speakText": "il appert que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-007",
      "title": "Mengukur Derajat Kepastian Argumen & Sikap Kritis Penulis",
      "formula": "Il va sans dire que (+ Ind.)  •  Il n’est pas exclu que (+ Subj.)  •  Force est de constater que",
      "formulaReading": "/il va sɑ̃ diʁ kə/ • /fɔʁs ɛ də kɔ̃s.ta.te/",
      "explanation": "Bedakan hal yang sudah pasti tak terbantahkan dari kemungkinan terbuka dalam mengomentari grafik, riset, dan pandangan narasumber di ujian DALF C1.",
      "examples": [
        {
          "jp": "Il n’est pas exclu que ces disparités régionales s’accentuent encore sans soutien ciblé.",
          "reading": "/il nɛ pɑ.zɛks.kly kə/",
          "id": "Bukan mustahil kesenjangan regional ini kian menajam tanpa dukungan tepat sasaran."
        },
        {
          "jp": "Force est de constater que les mesures incitatives n’ont pas suffi à elles seules.",
          "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
          "id": "Mau tak mau harus diakui bahwa langkah insentif saja belum mencukupi."
        }
      ]
    }
  },
  "fr-c1-u7-pola-utama": {
    "headline": "Menjaga Jarak Kritis Atas Hipotesis Data",
    "subtitle": "Pahami rumus GP-FR-C1-007 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Tout laisse à penser que les déplacements ferroviaires continueront de progresser.",
        "reading": "/tu lɛs a pɑ̃.se/",
        "meaning": "Segala petunjuk mengarah pada dugaan bahwa perjalanan kereta api akan terus bertambah.",
        "mnemonic": "Kecenderungan + indicatif -> Tout laisse à penser que.",
        "speakText": "Tout laisse à penser que les déplacements ferroviaires continueront de progresser.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il semble peu probable que ce vaste chantier s’achève dès le mois de novembre.",
        "reading": "/il sɑ̃bl pø pʁɔ.babl/",
        "meaning": "Tampak kecil kemungkinan proyek raksasa tersebut tuntas secepat bulan November.",
        "mnemonic": "Keraguan + subjonctif -> Il semble peu probable que.",
        "speakText": "Il semble peu probable que ce vaste chantier s’achève dès le mois de novembre.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il va sans dire que",
        "reading": "/il va sɑ̃ diʁ kə/",
        "meaning": "sudah tentu / tak perlu diragukan lagi",
        "mnemonic": "Merangkum dasar pemikiran umum sebelum masuk ke analisis tajam (+ indicatif).",
        "speakText": "il va sans dire que",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "tout porte à croire que",
        "reading": "/tu pɔʁ.ta kʁwaʁ kə/",
        "meaning": "segala bukti mengarah pada dugaan kuat",
        "mnemonic": "Mengungkap kecenderungan ilmiah yang meyakinkan tanpa mengklaim kepastian mutlak (+ indicatif).",
        "speakText": "tout porte à croire que",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-007",
      "title": "Mengukur Derajat Kepastian Argumen & Sikap Kritis Penulis",
      "formula": "Il va sans dire que (+ Ind.)  •  Il n’est pas exclu que (+ Subj.)  •  Force est de constater que",
      "formulaReading": "/il va sɑ̃ diʁ kə/ • /fɔʁs ɛ də kɔ̃s.ta.te/",
      "explanation": "Bedakan hal yang sudah pasti tak terbantahkan dari kemungkinan terbuka dalam mengomentari grafik, riset, dan pandangan narasumber di ujian DALF C1.",
      "examples": [
        {
          "jp": "Il n’est pas exclu que ces disparités régionales s’accentuent encore sans soutien ciblé.",
          "reading": "/il nɛ pɑ.zɛks.kly kə/",
          "id": "Bukan mustahil kesenjangan regional ini kian menajam tanpa dukungan tepat sasaran."
        },
        {
          "jp": "Force est de constater que les mesures incitatives n’ont pas suffi à elles seules.",
          "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
          "id": "Mau tak mau harus diakui bahwa langkah insentif saja belum mencukupi."
        }
      ]
    }
  },
  "fr-c1-u7-pola-terapan": {
    "headline": "Memasang Peluang Terbuka Tanpa Kepastian",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-007 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Il va de soi que ces subventions publiques exigent un suivi transparent.",
        "reading": "/il va də swa kə/",
        "meaning": "Sudah sewajarnyalah bahwa subsidi publik tersebut mensyaratkan pengawasan transparan.",
        "mnemonic": "Hal gamblang + indicatif -> Il va de soi que.",
        "speakText": "Il va de soi que ces subventions publiques exigent un suivi transparent.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il me semble pourtant que le second article nuance utilement ce constat alarmiste.",
        "reading": "/il mə sɑ̃bl puʁ.tɑ̃/",
        "meaning": "Namun menurut saya artikel kedua memberi nuansa penyeimbang yang berguna atas penilaian suram itu.",
        "mnemonic": "Opini pribadi bernuansa -> Il me semble que.",
        "speakText": "Il me semble pourtant que le second article nuance utilement ce constat alarmiste.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "force est de constater",
        "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
        "meaning": "mau tak mau harus diakui",
        "mnemonic": "Pembuka pengakuan realistis paling digemari penguji saat mengulas hasil kebijakan yang kurang memuaskan.",
        "speakText": "force est de constater",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il me semble que",
        "reading": "/il mə sɑ̃bl kə/",
        "meaning": "menurut pandangan saya tampak bahwa",
        "mnemonic": "Beda penting: 'Il me semble que' (pendapat pribadi) memakai INDICATIF, beda dari 'Il semble que' (+ subjonctif)!",
        "speakText": "il me semble que",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-007",
      "title": "Mengukur Derajat Kepastian Argumen & Sikap Kritis Penulis",
      "formula": "Il va sans dire que (+ Ind.)  •  Il n’est pas exclu que (+ Subj.)  •  Force est de constater que",
      "formulaReading": "/il va sɑ̃ diʁ kə/ • /fɔʁs ɛ də kɔ̃s.ta.te/",
      "explanation": "Bedakan hal yang sudah pasti tak terbantahkan dari kemungkinan terbuka dalam mengomentari grafik, riset, dan pandangan narasumber di ujian DALF C1.",
      "examples": [
        {
          "jp": "Il n’est pas exclu que ces disparités régionales s’accentuent encore sans soutien ciblé.",
          "reading": "/il nɛ pɑ.zɛks.kly kə/",
          "id": "Bukan mustahil kesenjangan regional ini kian menajam tanpa dukungan tepat sasaran."
        },
        {
          "jp": "Force est de constater que les mesures incitatives n’ont pas suffi à elles seules.",
          "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
          "id": "Mau tak mau harus diakui bahwa langkah insentif saja belum mencukupi."
        }
      ]
    }
  },
  "fr-c1-u7-dengar-baca": {
    "headline": "Membedakan Opini Pribadi vs Dugaan Umum",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Force est de reconnaître que la concertation préalable a cruellement fait défaut.",
        "reading": "/fɔʁs ɛ də ʁə.kɔ.nɛtʁ/",
        "meaning": "Mau tak mau harus diakui bahwa musyawarah awal benar-benar tidak terjadi.",
        "mnemonic": "Fakta sulit dibantah -> Force est de reconnaître que.",
        "speakText": "Force est de reconnaître que la concertation préalable a cruellement fait défaut.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "tout porte à croire que",
        "reading": "/tu pɔʁ.ta kʁwaʁ kə/",
        "meaning": "segala bukti mengarah pada dugaan kuat",
        "mnemonic": "Mengungkap kecenderungan ilmiah yang meyakinkan tanpa mengklaim kepastian mutlak (+ indicatif).",
        "speakText": "tout porte à croire que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il est peu vraisemblable",
        "reading": "/il ɛ pø vʁɛ.sɑ̃.blabl/",
        "meaning": "kecil kemungkinannya (bahwa)",
        "mnemonic": "Keraguan beralasan terhadap proyeksi masa depan; selalu memicu modus subjonctif.",
        "speakText": "il est peu vraisemblable",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "force est de constater",
        "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
        "meaning": "mau tak mau harus diakui",
        "mnemonic": "Pembuka pengakuan realistis paling digemari penguji saat mengulas hasil kebijakan yang kurang memuaskan.",
        "speakText": "force est de constater",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il appert que",
        "reading": "/i.la.pɛʁ kə/",
        "meaning": "tampak jelas / terbukti dari bukti",
        "mnemonic": "Khas teks hukum, audit, dan sintesis formal C1 untuk menyatakan apa yang jelas terbukti di berkas.",
        "speakText": "il appert que",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-007",
      "title": "Mengukur Derajat Kepastian Argumen & Sikap Kritis Penulis",
      "formula": "Il va sans dire que (+ Ind.)  •  Il n’est pas exclu que (+ Subj.)  •  Force est de constater que",
      "formulaReading": "/il va sɑ̃ diʁ kə/ • /fɔʁs ɛ də kɔ̃s.ta.te/",
      "explanation": "Bedakan hal yang sudah pasti tak terbantahkan dari kemungkinan terbuka dalam mengomentari grafik, riset, dan pandangan narasumber di ujian DALF C1.",
      "examples": [
        {
          "jp": "Il n’est pas exclu que ces disparités régionales s’accentuent encore sans soutien ciblé.",
          "reading": "/il nɛ pɑ.zɛks.kly kə/",
          "id": "Bukan mustahil kesenjangan regional ini kian menajam tanpa dukungan tepat sasaran."
        },
        {
          "jp": "Force est de constater que les mesures incitatives n’ont pas suffi à elles seules.",
          "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
          "id": "Mau tak mau harus diakui bahwa langkah insentif saja belum mencukupi."
        }
      ]
    }
  },
  "fr-c1-u7-bicara-rakit": {
    "headline": "Menguji Kemungkinan Realisasi Kebijakan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Mengukur Kepastian & Jarak Ilmiah Argumen'.",
    "items": [
      {
        "symbol": "Force est de reconnaître que la concertation préalable a cruellement fait défaut.",
        "reading": "/fɔʁs ɛ də ʁə.kɔ.nɛtʁ/",
        "meaning": "Mau tak mau harus diakui bahwa musyawarah awal benar-benar tidak terjadi.",
        "mnemonic": "Fakta sulit dibantah -> Force est de reconnaître que.",
        "speakText": "Force est de reconnaître que la concertation préalable a cruellement fait défaut.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il n’est pas exclu que",
        "reading": "/il nɛ pɑ.zɛks.kly kə/",
        "meaning": "bukan tidak mungkin bahwa",
        "mnemonic": "Bentuk ragu/negatif sehingga mewajibkan kata kerja SUBJONCTIF tepat di belakang 'que'!",
        "speakText": "il n’est pas exclu que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il me semble pourtant que le second article nuance utilement ce constat alarmiste.",
        "reading": "/il mə sɑ̃bl puʁ.tɑ̃/",
        "meaning": "Namun menurut saya artikel kedua memberi nuansa penyeimbang yang berguna atas penilaian suram itu.",
        "mnemonic": "Opini pribadi bernuansa -> Il me semble que.",
        "speakText": "Il me semble pourtant que le second article nuance utilement ce constat alarmiste.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "il va sans dire que",
        "reading": "/il va sɑ̃ diʁ kə/",
        "meaning": "sudah tentu / tak perlu diragukan lagi",
        "mnemonic": "Merangkum dasar pemikiran umum sebelum masuk ke analisis tajam (+ indicatif).",
        "speakText": "il va sans dire que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "il y a tout lieu de penser",
        "reading": "/i.lja tu ljø də pɑ̃.se/",
        "meaning": "ada segala alasan kuat untuk meyakini",
        "mnemonic": "Alternatif berkelas untuk menyimpulkan arah tren dari bukti grafik yang baru dibahas (+ indicatif).",
        "speakText": "il y a tout lieu de penser",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-007",
      "title": "Mengukur Derajat Kepastian Argumen & Sikap Kritis Penulis",
      "formula": "Il va sans dire que (+ Ind.)  •  Il n’est pas exclu que (+ Subj.)  •  Force est de constater que",
      "formulaReading": "/il va sɑ̃ diʁ kə/ • /fɔʁs ɛ də kɔ̃s.ta.te/",
      "explanation": "Bedakan hal yang sudah pasti tak terbantahkan dari kemungkinan terbuka dalam mengomentari grafik, riset, dan pandangan narasumber di ujian DALF C1.",
      "examples": [
        {
          "jp": "Il n’est pas exclu que ces disparités régionales s’accentuent encore sans soutien ciblé.",
          "reading": "/il nɛ pɑ.zɛks.kly kə/",
          "id": "Bukan mustahil kesenjangan regional ini kian menajam tanpa dukungan tepat sasaran."
        },
        {
          "jp": "Force est de constater que les mesures incitatives n’ont pas suffi à elles seules.",
          "reading": "/fɔʁs ɛ də kɔ̃s.ta.te/",
          "id": "Mau tak mau harus diakui bahwa langkah insentif saja belum mencukupi."
        }
      ]
    }
  },
  "fr-c1-u8-kosakata-dasar": {
    "headline": "Mengenal Korelasi Tanpa Kata Que",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Keseimbangan Retoris & Kontras Berimbang' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "plus les normes",
        "reading": "/ply le nɔʁm/",
        "meaning": "semakin ketatnya standar (tanpa 'que')",
        "mnemonic": "Jangan pernah sisipkan 'que' di awal pola paralel 'Plus..., plus...'!",
        "speakText": "plus les normes",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "autant le constat",
        "reading": "/o.tɑ̃ lə kɔ̃s.ta/",
        "meaning": "sebagaimana diagnosis awalnya",
        "mnemonic": "Menyeimbangkan kesepakatan pada poin pertama dengan perbedaan pendapat di poin kedua.",
        "speakText": "autant le constat",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "loin d’apaiser",
        "reading": "/lwɛ̃ da.pɛ.ze/",
        "meaning": "alih-alih meredakan / jauh dari menenangkan",
        "mnemonic": "Memperkenalkan kontras tajam ketika sebuah langkah justru menghasilkan akibat berlawanan.",
        "speakText": "loin d’apaiser",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Plus les citoyens accèdent à des données fiables, plus la confiance civique grandit.",
        "reading": "/ply le si.twa.jɛ̃/",
        "meaning": "Semakin banyak warga mengakses data terpercaya, semakin tumbuh pula kepercayaan publik.",
        "mnemonic": "Korelasi sejajar tanpa 'que' -> Plus..., plus...",
        "speakText": "Plus les citoyens accèdent à des données fiables, plus la confiance civique grandit.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "d’autant moins qu’il",
        "reading": "/do.tɑ̃ mwɛ̃ kil/",
        "meaning": "semakin berkurang lagi alasannya karena dia",
        "mnemonic": "Kebalikan dari 'd’autant plus': mematahkan nilai suatu argumen berkat alasan kedua.",
        "speakText": "d’autant moins qu’il",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-008",
      "title": "Keseimbangan Retoris, Korelasi Ganda & Jauh Dari Dugaan",
      "formula": "Plus ..., plus ...  •  Autant ..., autant ...  •  D’autant moins que  •  Loin de + Infinitif",
      "formulaReading": "/o.tɑ̃ sə mod ɑ̃.ɡaʒ/ • /lwɛ̃ də ʁe.glə lə pʁɔ.blɛm/",
      "explanation": "Bangun struktur kalimat sejajar yang ritmis dan tajam untuk membandingkan tren, menolak anggapan keliru ('loin de'), serta mengukur hubungan sebab-akibat bertingkat.",
      "examples": [
        {
          "jp": "Loin d’apaiser les tensions, cette mesure précipitée n’a fait que les amplifier.",
          "reading": "/lwɛ̃ da.pɛ.ze/",
          "id": "Alih-alih meredakan ketegangan, langkah terburu-buru ini justru memperbesarnya."
        },
        {
          "jp": "Autant la première phase paraissait prometteuse, autant la mise en œuvre déçoit.",
          "reading": "/o.tɑ̃ ... o.tɑ̃/",
          "id": "Sebagaimana fase pertama tampak menjanjikan, demikian pula penerapannya mengecewakan."
        }
      ]
    }
  },
  "fr-c1-u8-kosakata-konteks": {
    "headline": "Mengontraskan Dua Sisi Dengan Autant",
    "subtitle": "Perluas kosakata 'Keseimbangan Retoris & Kontras Berimbang' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "à mesure que",
        "reading": "/a mə.zyʁ kə/",
        "meaning": "seiring bertahapnya / semakin lama",
        "mnemonic": "Menunjukkan kemajuan dua hal yang berubah beriringan selangkah demi selangkah.",
        "speakText": "à mesure que",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "moins on anticipe",
        "reading": "/mwɛ̃.zɔ̃.nɑ̃.ti.sip/",
        "meaning": "semakin sedikit orang mengantisipasi",
        "mnemonic": "Menunjukkan hubungan berbanding terbalik: semakin jarang langkah awal, makin berat risiko akhir.",
        "speakText": "moins on anticipe",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "autant que je sache",
        "reading": "/o.tɑ̃ kə ʒə saʃ/",
        "meaning": "sejauh yang saya ketahui",
        "mnemonic": "Catatan rendah hati berbasis subjektif dalam diskusi lisan saat menghindari klaim mutlak.",
        "speakText": "autant que je sache",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Loin de corriger les déséquilibres territoriaux, cette fermeture les aggrave sensiblement.",
        "reading": "/lwɛ̃ də kɔ.ʁi.ʒe/",
        "meaning": "Alih-alih memperbaiki ketimpangan wilayah, penutupan layanan ini justru memperparahnya.",
        "mnemonic": "Kebalikan efek -> Loin de + infinitif.",
        "speakText": "Loin de corriger les déséquilibres territoriaux, cette fermeture les aggrave sensiblement.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "n’a fait que renforcer",
        "reading": "/na fɛ kə ʁɑ̃.fɔʁ.se/",
        "meaning": "justru hanya semakin memperkuat",
        "mnemonic": "Sangat sering berpasangan dengan 'Loin de...' untuk menegaskan dampak negatif tak terduga.",
        "speakText": "n’a fait que renforcer",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-008",
      "title": "Keseimbangan Retoris, Korelasi Ganda & Jauh Dari Dugaan",
      "formula": "Plus ..., plus ...  •  Autant ..., autant ...  •  D’autant moins que  •  Loin de + Infinitif",
      "formulaReading": "/o.tɑ̃ sə mod ɑ̃.ɡaʒ/ • /lwɛ̃ də ʁe.glə lə pʁɔ.blɛm/",
      "explanation": "Bangun struktur kalimat sejajar yang ritmis dan tajam untuk membandingkan tren, menolak anggapan keliru ('loin de'), serta mengukur hubungan sebab-akibat bertingkat.",
      "examples": [
        {
          "jp": "Loin d’apaiser les tensions, cette mesure précipitée n’a fait que les amplifier.",
          "reading": "/lwɛ̃ da.pɛ.ze/",
          "id": "Alih-alih meredakan ketegangan, langkah terburu-buru ini justru memperbesarnya."
        },
        {
          "jp": "Autant la première phase paraissait prometteuse, autant la mise en œuvre déçoit.",
          "reading": "/o.tɑ̃ ... o.tɑ̃/",
          "id": "Sebagaimana fase pertama tampak menjanjikan, demikian pula penerapannya mengecewakan."
        }
      ]
    }
  },
  "fr-c1-u8-pola-utama": {
    "headline": "Membantah Efek Semu Pakai Loin De",
    "subtitle": "Pahami rumus GP-FR-C1-008 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Autant ce premier roman captive par son style, autant sa conclusion déçoit légèrement.",
        "reading": "/o.tɑ̃ sə pʁə.mje/",
        "meaning": "Sebagaimana novel perdana ini memikat lewat gayanya, demikian pula akhirnya sedikit mengecewakan.",
        "mnemonic": "Keseimbangan retoris -> Autant..., autant...",
        "speakText": "Autant ce premier roman captive par son style, autant sa conclusion déçoit légèrement.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Cette option reste d’autant moins crédible qu’elle oublie les contraintes du terrain.",
        "reading": "/do.tɑ̃ mwɛ̃ kʁe.dibl/",
        "meaning": "Pilihan ini kian kurang meyakinkan terlebih lagi karena mengabaikan kendala di lapangan.",
        "mnemonic": "Melemahkan klaim berdasar alasan tambahan -> d’autant moins... que.",
        "speakText": "Cette option reste d’autant moins crédible qu’elle oublie les contraintes du terrain.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "plus les normes",
        "reading": "/ply le nɔʁm/",
        "meaning": "semakin ketatnya standar (tanpa 'que')",
        "mnemonic": "Jangan pernah sisipkan 'que' di awal pola paralel 'Plus..., plus...'!",
        "speakText": "plus les normes",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "loin d’apaiser",
        "reading": "/lwɛ̃ da.pɛ.ze/",
        "meaning": "alih-alih meredakan / jauh dari menenangkan",
        "mnemonic": "Memperkenalkan kontras tajam ketika sebuah langkah justru menghasilkan akibat berlawanan.",
        "speakText": "loin d’apaiser",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-008",
      "title": "Keseimbangan Retoris, Korelasi Ganda & Jauh Dari Dugaan",
      "formula": "Plus ..., plus ...  •  Autant ..., autant ...  •  D’autant moins que  •  Loin de + Infinitif",
      "formulaReading": "/o.tɑ̃ sə mod ɑ̃.ɡaʒ/ • /lwɛ̃ də ʁe.glə lə pʁɔ.blɛm/",
      "explanation": "Bangun struktur kalimat sejajar yang ritmis dan tajam untuk membandingkan tren, menolak anggapan keliru ('loin de'), serta mengukur hubungan sebab-akibat bertingkat.",
      "examples": [
        {
          "jp": "Loin d’apaiser les tensions, cette mesure précipitée n’a fait que les amplifier.",
          "reading": "/lwɛ̃ da.pɛ.ze/",
          "id": "Alih-alih meredakan ketegangan, langkah terburu-buru ini justru memperbesarnya."
        },
        {
          "jp": "Autant la première phase paraissait prometteuse, autant la mise en œuvre déçoit.",
          "reading": "/o.tɑ̃ ... o.tɑ̃/",
          "id": "Sebagaimana fase pertama tampak menjanjikan, demikian pula penerapannya mengecewakan."
        }
      ]
    }
  },
  "fr-c1-u8-pola-terapan": {
    "headline": "Mengurangi Bobot Alasan D’autant Moins",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-008 dalam konteks nyata.",
    "items": [
      {
        "symbol": "À mesure que le réseau cyclable s’étend, la pollution sonore diminue en centre-ville.",
        "reading": "/a mə.zyʁ kə/",
        "meaning": "Seiring jaringan jalur sepeda meluas bertahap, polusi suara di pusat kota pun menurun.",
        "mnemonic": "Proses bertahap beriringan -> À mesure que.",
        "speakText": "À mesure que le réseau cyclable s’étend, la pollution sonore diminue en centre-ville.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Moins les consignes sont précises, plus les démarches administratives s’allongent.",
        "reading": "/mwɛ̃ le kɔ̃.siɲ/",
        "meaning": "Semakin kurang jelas petunjuknya, semakin berlarut-larut pula proses administrasinya.",
        "mnemonic": "Korelasi berbalik -> Moins..., plus...",
        "speakText": "Moins les consignes sont précises, plus les démarches administratives s’allongent.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "autant le constat",
        "reading": "/o.tɑ̃ lə kɔ̃s.ta/",
        "meaning": "sebagaimana diagnosis awalnya",
        "mnemonic": "Menyeimbangkan kesepakatan pada poin pertama dengan perbedaan pendapat di poin kedua.",
        "speakText": "autant le constat",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "moins on anticipe",
        "reading": "/mwɛ̃.zɔ̃.nɑ̃.ti.sip/",
        "meaning": "semakin sedikit orang mengantisipasi",
        "mnemonic": "Menunjukkan hubungan berbanding terbalik: semakin jarang langkah awal, makin berat risiko akhir.",
        "speakText": "moins on anticipe",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-008",
      "title": "Keseimbangan Retoris, Korelasi Ganda & Jauh Dari Dugaan",
      "formula": "Plus ..., plus ...  •  Autant ..., autant ...  •  D’autant moins que  •  Loin de + Infinitif",
      "formulaReading": "/o.tɑ̃ sə mod ɑ̃.ɡaʒ/ • /lwɛ̃ də ʁe.glə lə pʁɔ.blɛm/",
      "explanation": "Bangun struktur kalimat sejajar yang ritmis dan tajam untuk membandingkan tren, menolak anggapan keliru ('loin de'), serta mengukur hubungan sebab-akibat bertingkat.",
      "examples": [
        {
          "jp": "Loin d’apaiser les tensions, cette mesure précipitée n’a fait que les amplifier.",
          "reading": "/lwɛ̃ da.pɛ.ze/",
          "id": "Alih-alih meredakan ketegangan, langkah terburu-buru ini justru memperbesarnya."
        },
        {
          "jp": "Autant la première phase paraissait prometteuse, autant la mise en œuvre déçoit.",
          "reading": "/o.tɑ̃ ... o.tɑ̃/",
          "id": "Sebagaimana fase pertama tampak menjanjikan, demikian pula penerapannya mengecewakan."
        }
      ]
    }
  },
  "fr-c1-u8-dengar-baca": {
    "headline": "Menggambarkan Proses Bertahap À Mesure Que",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Plus les citoyens accèdent à des données fiables, plus la confiance civique grandit.",
        "reading": "/ply le si.twa.jɛ̃/",
        "meaning": "Semakin banyak warga mengakses data terpercaya, semakin tumbuh pula kepercayaan publik.",
        "mnemonic": "Korelasi sejajar tanpa 'que' -> Plus..., plus...",
        "speakText": "Plus les citoyens accèdent à des données fiables, plus la confiance civique grandit.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "loin d’apaiser",
        "reading": "/lwɛ̃ da.pɛ.ze/",
        "meaning": "alih-alih meredakan / jauh dari menenangkan",
        "mnemonic": "Memperkenalkan kontras tajam ketika sebuah langkah justru menghasilkan akibat berlawanan.",
        "speakText": "loin d’apaiser",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à mesure que",
        "reading": "/a mə.zyʁ kə/",
        "meaning": "seiring bertahapnya / semakin lama",
        "mnemonic": "Menunjukkan kemajuan dua hal yang berubah beriringan selangkah demi selangkah.",
        "speakText": "à mesure que",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "autant le constat",
        "reading": "/o.tɑ̃ lə kɔ̃s.ta/",
        "meaning": "sebagaimana diagnosis awalnya",
        "mnemonic": "Menyeimbangkan kesepakatan pada poin pertama dengan perbedaan pendapat di poin kedua.",
        "speakText": "autant le constat",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "n’a fait que renforcer",
        "reading": "/na fɛ kə ʁɑ̃.fɔʁ.se/",
        "meaning": "justru hanya semakin memperkuat",
        "mnemonic": "Sangat sering berpasangan dengan 'Loin de...' untuk menegaskan dampak negatif tak terduga.",
        "speakText": "n’a fait que renforcer",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-008",
      "title": "Keseimbangan Retoris, Korelasi Ganda & Jauh Dari Dugaan",
      "formula": "Plus ..., plus ...  •  Autant ..., autant ...  •  D’autant moins que  •  Loin de + Infinitif",
      "formulaReading": "/o.tɑ̃ sə mod ɑ̃.ɡaʒ/ • /lwɛ̃ də ʁe.glə lə pʁɔ.blɛm/",
      "explanation": "Bangun struktur kalimat sejajar yang ritmis dan tajam untuk membandingkan tren, menolak anggapan keliru ('loin de'), serta mengukur hubungan sebab-akibat bertingkat.",
      "examples": [
        {
          "jp": "Loin d’apaiser les tensions, cette mesure précipitée n’a fait que les amplifier.",
          "reading": "/lwɛ̃ da.pɛ.ze/",
          "id": "Alih-alih meredakan ketegangan, langkah terburu-buru ini justru memperbesarnya."
        },
        {
          "jp": "Autant la première phase paraissait prometteuse, autant la mise en œuvre déçoit.",
          "reading": "/o.tɑ̃ ... o.tɑ̃/",
          "id": "Sebagaimana fase pertama tampak menjanjikan, demikian pula penerapannya mengecewakan."
        }
      ]
    }
  },
  "fr-c1-u8-bicara-rakit": {
    "headline": "Menjaga Keseimbangan Ritme Kalimat Esai",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Keseimbangan Retoris & Kontras Berimbang'.",
    "items": [
      {
        "symbol": "Plus les citoyens accèdent à des données fiables, plus la confiance civique grandit.",
        "reading": "/ply le si.twa.jɛ̃/",
        "meaning": "Semakin banyak warga mengakses data terpercaya, semakin tumbuh pula kepercayaan publik.",
        "mnemonic": "Korelasi sejajar tanpa 'que' -> Plus..., plus...",
        "speakText": "Plus les citoyens accèdent à des données fiables, plus la confiance civique grandit.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "d’autant moins qu’il",
        "reading": "/do.tɑ̃ mwɛ̃ kil/",
        "meaning": "semakin berkurang lagi alasannya karena dia",
        "mnemonic": "Kebalikan dari 'd’autant plus': mematahkan nilai suatu argumen berkat alasan kedua.",
        "speakText": "d’autant moins qu’il",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Moins les consignes sont précises, plus les démarches administratives s’allongent.",
        "reading": "/mwɛ̃ le kɔ̃.siɲ/",
        "meaning": "Semakin kurang jelas petunjuknya, semakin berlarut-larut pula proses administrasinya.",
        "mnemonic": "Korelasi berbalik -> Moins..., plus...",
        "speakText": "Moins les consignes sont précises, plus les démarches administratives s’allongent.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "plus les normes",
        "reading": "/ply le nɔʁm/",
        "meaning": "semakin ketatnya standar (tanpa 'que')",
        "mnemonic": "Jangan pernah sisipkan 'que' di awal pola paralel 'Plus..., plus...'!",
        "speakText": "plus les normes",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "autant que je sache",
        "reading": "/o.tɑ̃ kə ʒə saʃ/",
        "meaning": "sejauh yang saya ketahui",
        "mnemonic": "Catatan rendah hati berbasis subjektif dalam diskusi lisan saat menghindari klaim mutlak.",
        "speakText": "autant que je sache",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-008",
      "title": "Keseimbangan Retoris, Korelasi Ganda & Jauh Dari Dugaan",
      "formula": "Plus ..., plus ...  •  Autant ..., autant ...  •  D’autant moins que  •  Loin de + Infinitif",
      "formulaReading": "/o.tɑ̃ sə mod ɑ̃.ɡaʒ/ • /lwɛ̃ də ʁe.glə lə pʁɔ.blɛm/",
      "explanation": "Bangun struktur kalimat sejajar yang ritmis dan tajam untuk membandingkan tren, menolak anggapan keliru ('loin de'), serta mengukur hubungan sebab-akibat bertingkat.",
      "examples": [
        {
          "jp": "Loin d’apaiser les tensions, cette mesure précipitée n’a fait que les amplifier.",
          "reading": "/lwɛ̃ da.pɛ.ze/",
          "id": "Alih-alih meredakan ketegangan, langkah terburu-buru ini justru memperbesarnya."
        },
        {
          "jp": "Autant la première phase paraissait prometteuse, autant la mise en œuvre déçoit.",
          "reading": "/o.tɑ̃ ... o.tɑ̃/",
          "id": "Sebagaimana fase pertama tampak menjanjikan, demikian pula penerapannya mengecewakan."
        }
      ]
    }
  },
  "fr-c1-u9-kosakata-dasar": {
    "headline": "Menyorot Subkelompok Dari Daftar Panjang",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Presisi Rujukan & Konsekuensi Hukum' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "parmi lesquelles",
        "reading": "/paʁ.mi lɛ.kɛl/",
        "meaning": "yang di antaranya (feminin jamak)",
        "mnemonic": "Merujuk sebagian unsur feminin jamak dari daftar di depan seperti 'dix mesures parmi lesquelles...'.",
        "speakText": "parmi lesquelles",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "faute de quoi",
        "reading": "/fot də kwa/",
        "meaning": "jika tidak demikian maka",
        "mnemonic": "Menyingkat kalimat ancaman administratif yang sangat padat tanpa mengulang kata syaratnya.",
        "speakText": "faute de quoi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "auquel cas",
        "reading": "/o.kɛl kɑ/",
        "meaning": "dalam keadaan mana / bila begitu",
        "mnemonic": "Bentuk kontraksi baku pengganti frasa kaku *dans lequel cas pada laporan eksekutif.",
        "speakText": "auquel cas",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "La ville lance dix chantiers écologiques, parmi lesquels figure la rénovation des écoles.",
        "reading": "/paʁ.mi lɛ.kɛl fi.ɡyʁ/",
        "meaning": "Kota meluncurkan sepuluh proyek ekologi, yang di antaranya termasuk renovasi sekolah-sekolah.",
        "mnemonic": "'chantiers' (m.pl) + subjek tunggal -> parmi lesquels figure.",
        "speakText": "La ville lance dix chantiers écologiques, parmi lesquels figure la rénovation des écoles.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "raison pour laquelle",
        "reading": "/ʁɛ.zɔ̃ puʁ la.kɛl/",
        "meaning": "alasan mengapa (merujuk kalimat utuh)",
        "mnemonic": "Berdiri tepat setelah koma tanpa artikel 'la' untuk menyimpulkan dampak dari keseluruhan pernyataan awal.",
        "speakText": "raison pour laquelle",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-009",
      "title": "Presisi Rujukan Lanjutan (Parmi lesquels / Raison pour laquelle / Faute de quoi)",
      "formula": "parmi lequel / lesquelles  •  à travers laquelle  •  sans quoi / faute de quoi  •  auquel cas",
      "formulaReading": "/paʁ.mi lɛ.kɛl/ • /fot də kwa/ • /o.kɛl kɑ/",
      "explanation": "Jembatani klausa-klausa panjang tanpa terjebak pengulangan kata ganti lemah melalui penghubung majemuk khas naskah hukum, akademik, dan laporan eksekutif C1.",
      "examples": [
        {
          "jp": "L’étude recense douze indicateurs, parmi lesquels quatre concernent directement la jeunesse.",
          "reading": "/paʁ.mi lɛ.kɛl/",
          "id": "Kajian ini mendata dua belas indikator, yang di antaranya empat menyangkut kaum muda langsung."
        },
        {
          "jp": "Les pièces devront être complètes d’ici vendredi, faute de quoi le dossier sera classé.",
          "reading": "/fot də kwa/",
          "id": "Berkas harus sudah lengkap sebelum Jumat; jika tidak, permohonan akan diarsipkan."
        }
      ]
    }
  },
  "fr-c1-u9-kosakata-konteks": {
    "headline": "Menulis Tenggat Tegas Pakai Faute De Quoi",
    "subtitle": "Perluas kosakata 'Presisi Rujukan & Konsekuensi Hukum' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "à travers laquelle",
        "reading": "/a tʁa.vɛʁ la.kɛl/",
        "meaning": "yang melaluinya (feminin)",
        "mnemonic": "Menjelaskan sarana konseptual, metode, atau karya seni yang menjadi perantara pemahaman.",
        "speakText": "à travers laquelle",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "sans quoi",
        "reading": "/sɑ̃ kwa/",
        "meaning": "kalau tidak / tanpa itu maka",
        "mnemonic": "Sinonim sangat ringkas untuk 'si cette condition n’est pas remplie...' dalam argumen tegas.",
        "speakText": "sans quoi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "parmi lesquels figurent",
        "reading": "/paʁ.mi lɛ.kɛl fi.ɡyʁ/",
        "meaning": "yang di antaranya tercatat (jamak)",
        "mnemonic": "Konjugasi kata kerja 'figurent' mengikuti subjek jamak di belakangnya (beberapa proyek/nama).",
        "speakText": "parmi lesquels figurent",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les justificatifs devront parvenir avant vendredi, faute de quoi le dossier sera rejeté.",
        "reading": "/fot də kwa/",
        "meaning": "Dokumen pendukung harus tiba sebelum Jumat; jika tidak, permohonan akan ditolak.",
        "mnemonic": "Syarat gagal -> faute de quoi.",
        "speakText": "Les justificatifs devront parvenir avant vendredi, faute de quoi le dossier sera rejeté.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à l’issue duquel",
        "reading": "/a li.sy dy.kɛl/",
        "meaning": "yang pada penghujungnya / selesainya",
        "mnemonic": "Rujukan elegan pada akhir konferensi, rapat, atau masa uji coba maskulin.",
        "speakText": "à l’issue duquel",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-009",
      "title": "Presisi Rujukan Lanjutan (Parmi lesquels / Raison pour laquelle / Faute de quoi)",
      "formula": "parmi lequel / lesquelles  •  à travers laquelle  •  sans quoi / faute de quoi  •  auquel cas",
      "formulaReading": "/paʁ.mi lɛ.kɛl/ • /fot də kwa/ • /o.kɛl kɑ/",
      "explanation": "Jembatani klausa-klausa panjang tanpa terjebak pengulangan kata ganti lemah melalui penghubung majemuk khas naskah hukum, akademik, dan laporan eksekutif C1.",
      "examples": [
        {
          "jp": "L’étude recense douze indicateurs, parmi lesquels quatre concernent directement la jeunesse.",
          "reading": "/paʁ.mi lɛ.kɛl/",
          "id": "Kajian ini mendata dua belas indikator, yang di antaranya empat menyangkut kaum muda langsung."
        },
        {
          "jp": "Les pièces devront être complètes d’ici vendredi, faute de quoi le dossier sera classé.",
          "reading": "/fot də kwa/",
          "id": "Berkas harus sudah lengkap sebelum Jumat; jika tidak, permohonan akan diarsipkan."
        }
      ]
    }
  },
  "fr-c1-u9-pola-utama": {
    "headline": "Menunjukkan Alasan Utuh Tanpa Artikel",
    "subtitle": "Pahami rumus GP-FR-C1-009 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le conférencier pourrait arriver avec retard, auquel cas nous inverserions les deux interventions.",
        "reading": "/o.kɛl kɑ/",
        "meaning": "Pembicara utama mungkin tiba terlambat; dalam hal demikian kami akan menukar urutan dua paparan.",
        "mnemonic": "Skenario bersyarat -> auquel cas.",
        "speakText": "Le conférencier pourrait arriver avec retard, auquel cas nous inverserions les deux interventions.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "La fréquentation augmente fortement l’été, raison pour laquelle des renforts sont prévus.",
        "reading": "/ʁɛ.zɔ̃ puʁ la.kɛl/",
        "meaning": "Jumlah kunjungan naik tajam di musim panas, alasan mengapa petugas tambahan disiapkan.",
        "mnemonic": "Merujuk klausa sebelumnya -> raison pour laquelle.",
        "speakText": "La fréquentation augmente fortement l’été, raison pour laquelle des renforts sont prévus.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "parmi lesquelles",
        "reading": "/paʁ.mi lɛ.kɛl/",
        "meaning": "yang di antaranya (feminin jamak)",
        "mnemonic": "Merujuk sebagian unsur feminin jamak dari daftar di depan seperti 'dix mesures parmi lesquelles...'.",
        "speakText": "parmi lesquelles",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "auquel cas",
        "reading": "/o.kɛl kɑ/",
        "meaning": "dalam keadaan mana / bila begitu",
        "mnemonic": "Bentuk kontraksi baku pengganti frasa kaku *dans lequel cas pada laporan eksekutif.",
        "speakText": "auquel cas",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-009",
      "title": "Presisi Rujukan Lanjutan (Parmi lesquels / Raison pour laquelle / Faute de quoi)",
      "formula": "parmi lequel / lesquelles  •  à travers laquelle  •  sans quoi / faute de quoi  •  auquel cas",
      "formulaReading": "/paʁ.mi lɛ.kɛl/ • /fot də kwa/ • /o.kɛl kɑ/",
      "explanation": "Jembatani klausa-klausa panjang tanpa terjebak pengulangan kata ganti lemah melalui penghubung majemuk khas naskah hukum, akademik, dan laporan eksekutif C1.",
      "examples": [
        {
          "jp": "L’étude recense douze indicateurs, parmi lesquels quatre concernent directement la jeunesse.",
          "reading": "/paʁ.mi lɛ.kɛl/",
          "id": "Kajian ini mendata dua belas indikator, yang di antaranya empat menyangkut kaum muda langsung."
        },
        {
          "jp": "Les pièces devront être complètes d’ici vendredi, faute de quoi le dossier sera classé.",
          "reading": "/fot də kwa/",
          "id": "Berkas harus sudah lengkap sebelum Jumat; jika tidak, permohonan akan diarsipkan."
        }
      ]
    }
  },
  "fr-c1-u9-pola-terapan": {
    "headline": "Mengganti Skenario Dengan Auquel Cas",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-009 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Voici six mesures concrètes, parmi lesquelles deux ciblent directement l’isolation thermique.",
        "reading": "/paʁ.mi lɛ.kɛl dø/",
        "meaning": "Berikut enam langkah nyata, yang di antaranya dua berfokus langsung pada isolasi panas gedung.",
        "mnemonic": "Subkelompok 'mesures' (f.pl) -> parmi lesquelles.",
        "speakText": "Voici six mesures concrètes, parmi lesquelles deux ciblent directement l’isolation thermique.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il convient d’assurer une maintenance régulière, sans quoi l’équipement se dégrade vite.",
        "reading": "/sɑ̃ kwa/",
        "meaning": "Sudah selayaknya menjaga perawatan rutin; kalau tidak, peralatannya cepat rusak.",
        "mnemonic": "Jika hal tadi absen -> sans quoi.",
        "speakText": "Il convient d’assurer une maintenance régulière, sans quoi l’équipement se dégrade vite.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "faute de quoi",
        "reading": "/fot də kwa/",
        "meaning": "jika tidak demikian maka",
        "mnemonic": "Menyingkat kalimat ancaman administratif yang sangat padat tanpa mengulang kata syaratnya.",
        "speakText": "faute de quoi",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sans quoi",
        "reading": "/sɑ̃ kwa/",
        "meaning": "kalau tidak / tanpa itu maka",
        "mnemonic": "Sinonim sangat ringkas untuk 'si cette condition n’est pas remplie...' dalam argumen tegas.",
        "speakText": "sans quoi",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-009",
      "title": "Presisi Rujukan Lanjutan (Parmi lesquels / Raison pour laquelle / Faute de quoi)",
      "formula": "parmi lequel / lesquelles  •  à travers laquelle  •  sans quoi / faute de quoi  •  auquel cas",
      "formulaReading": "/paʁ.mi lɛ.kɛl/ • /fot də kwa/ • /o.kɛl kɑ/",
      "explanation": "Jembatani klausa-klausa panjang tanpa terjebak pengulangan kata ganti lemah melalui penghubung majemuk khas naskah hukum, akademik, dan laporan eksekutif C1.",
      "examples": [
        {
          "jp": "L’étude recense douze indicateurs, parmi lesquels quatre concernent directement la jeunesse.",
          "reading": "/paʁ.mi lɛ.kɛl/",
          "id": "Kajian ini mendata dua belas indikator, yang di antaranya empat menyangkut kaum muda langsung."
        },
        {
          "jp": "Les pièces devront être complètes d’ici vendredi, faute de quoi le dossier sera classé.",
          "reading": "/fot də kwa/",
          "id": "Berkas harus sudah lengkap sebelum Jumat; jika tidak, permohonan akan diarsipkan."
        }
      ]
    }
  },
  "fr-c1-u9-dengar-baca": {
    "headline": "Menelusuri Cara Melalui Par Lequel",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "La ville lance dix chantiers écologiques, parmi lesquels figure la rénovation des écoles.",
        "reading": "/paʁ.mi lɛ.kɛl fi.ɡyʁ/",
        "meaning": "Kota meluncurkan sepuluh proyek ekologi, yang di antaranya termasuk renovasi sekolah-sekolah.",
        "mnemonic": "'chantiers' (m.pl) + subjek tunggal -> parmi lesquels figure.",
        "speakText": "La ville lance dix chantiers écologiques, parmi lesquels figure la rénovation des écoles.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "auquel cas",
        "reading": "/o.kɛl kɑ/",
        "meaning": "dalam keadaan mana / bila begitu",
        "mnemonic": "Bentuk kontraksi baku pengganti frasa kaku *dans lequel cas pada laporan eksekutif.",
        "speakText": "auquel cas",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à travers laquelle",
        "reading": "/a tʁa.vɛʁ la.kɛl/",
        "meaning": "yang melaluinya (feminin)",
        "mnemonic": "Menjelaskan sarana konseptual, metode, atau karya seni yang menjadi perantara pemahaman.",
        "speakText": "à travers laquelle",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "faute de quoi",
        "reading": "/fot də kwa/",
        "meaning": "jika tidak demikian maka",
        "mnemonic": "Menyingkat kalimat ancaman administratif yang sangat padat tanpa mengulang kata syaratnya.",
        "speakText": "faute de quoi",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à l’issue duquel",
        "reading": "/a li.sy dy.kɛl/",
        "meaning": "yang pada penghujungnya / selesainya",
        "mnemonic": "Rujukan elegan pada akhir konferensi, rapat, atau masa uji coba maskulin.",
        "speakText": "à l’issue duquel",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-009",
      "title": "Presisi Rujukan Lanjutan (Parmi lesquels / Raison pour laquelle / Faute de quoi)",
      "formula": "parmi lequel / lesquelles  •  à travers laquelle  •  sans quoi / faute de quoi  •  auquel cas",
      "formulaReading": "/paʁ.mi lɛ.kɛl/ • /fot də kwa/ • /o.kɛl kɑ/",
      "explanation": "Jembatani klausa-klausa panjang tanpa terjebak pengulangan kata ganti lemah melalui penghubung majemuk khas naskah hukum, akademik, dan laporan eksekutif C1.",
      "examples": [
        {
          "jp": "L’étude recense douze indicateurs, parmi lesquels quatre concernent directement la jeunesse.",
          "reading": "/paʁ.mi lɛ.kɛl/",
          "id": "Kajian ini mendata dua belas indikator, yang di antaranya empat menyangkut kaum muda langsung."
        },
        {
          "jp": "Les pièces devront être complètes d’ici vendredi, faute de quoi le dossier sera classé.",
          "reading": "/fot də kwa/",
          "id": "Berkas harus sudah lengkap sebelum Jumat; jika tidak, permohonan akan diarsipkan."
        }
      ]
    }
  },
  "fr-c1-u9-bicara-rakit": {
    "headline": "Menyelaraskan Jumlah Verba Pasca Parmi",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Presisi Rujukan & Konsekuensi Hukum'.",
    "items": [
      {
        "symbol": "La ville lance dix chantiers écologiques, parmi lesquels figure la rénovation des écoles.",
        "reading": "/paʁ.mi lɛ.kɛl fi.ɡyʁ/",
        "meaning": "Kota meluncurkan sepuluh proyek ekologi, yang di antaranya termasuk renovasi sekolah-sekolah.",
        "mnemonic": "'chantiers' (m.pl) + subjek tunggal -> parmi lesquels figure.",
        "speakText": "La ville lance dix chantiers écologiques, parmi lesquels figure la rénovation des écoles.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "raison pour laquelle",
        "reading": "/ʁɛ.zɔ̃ puʁ la.kɛl/",
        "meaning": "alasan mengapa (merujuk kalimat utuh)",
        "mnemonic": "Berdiri tepat setelah koma tanpa artikel 'la' untuk menyimpulkan dampak dari keseluruhan pernyataan awal.",
        "speakText": "raison pour laquelle",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Il convient d’assurer une maintenance régulière, sans quoi l’équipement se dégrade vite.",
        "reading": "/sɑ̃ kwa/",
        "meaning": "Sudah selayaknya menjaga perawatan rutin; kalau tidak, peralatannya cepat rusak.",
        "mnemonic": "Jika hal tadi absen -> sans quoi.",
        "speakText": "Il convient d’assurer une maintenance régulière, sans quoi l’équipement se dégrade vite.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "parmi lesquelles",
        "reading": "/paʁ.mi lɛ.kɛl/",
        "meaning": "yang di antaranya (feminin jamak)",
        "mnemonic": "Merujuk sebagian unsur feminin jamak dari daftar di depan seperti 'dix mesures parmi lesquelles...'.",
        "speakText": "parmi lesquelles",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "parmi lesquels figurent",
        "reading": "/paʁ.mi lɛ.kɛl fi.ɡyʁ/",
        "meaning": "yang di antaranya tercatat (jamak)",
        "mnemonic": "Konjugasi kata kerja 'figurent' mengikuti subjek jamak di belakangnya (beberapa proyek/nama).",
        "speakText": "parmi lesquels figurent",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-009",
      "title": "Presisi Rujukan Lanjutan (Parmi lesquels / Raison pour laquelle / Faute de quoi)",
      "formula": "parmi lequel / lesquelles  •  à travers laquelle  •  sans quoi / faute de quoi  •  auquel cas",
      "formulaReading": "/paʁ.mi lɛ.kɛl/ • /fot də kwa/ • /o.kɛl kɑ/",
      "explanation": "Jembatani klausa-klausa panjang tanpa terjebak pengulangan kata ganti lemah melalui penghubung majemuk khas naskah hukum, akademik, dan laporan eksekutif C1.",
      "examples": [
        {
          "jp": "L’étude recense douze indicateurs, parmi lesquels quatre concernent directement la jeunesse.",
          "reading": "/paʁ.mi lɛ.kɛl/",
          "id": "Kajian ini mendata dua belas indikator, yang di antaranya empat menyangkut kaum muda langsung."
        },
        {
          "jp": "Les pièces devront être complètes d’ici vendredi, faute de quoi le dossier sera classé.",
          "reading": "/fot də kwa/",
          "id": "Berkas harus sudah lengkap sebelum Jumat; jika tidak, permohonan akan diarsipkan."
        }
      ]
    }
  },
  "fr-c1-u10-kosakata-dasar": {
    "headline": "Mengubah Klausa Kerja Menjadi Frasa Benda",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Nominalisasi & Seni Merangkai Sintesis' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "pallier",
        "reading": "/pa.lje/",
        "meaning": "menambal / mengatasi kekurangan (tanpa 'à'!)",
        "mnemonic": "Waspadai jebakan paling terkenal di DALF C1: tulis 'pallier un manque', JANGAN *pallier à!",
        "speakText": "pallier",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la prise en compte",
        "reading": "/la pʁi.zɑ̃ kɔ̃t/",
        "meaning": "pertimbangan / dimasukkannya ke hitungan",
        "mnemonic": "Menyingkat klausa 'le fait qu’on prenne en compte...' menjadi satu frasa benda jernih.",
        "speakText": "la prise en compte",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "la remise en cause",
        "reading": "/la ʁə.miz ɑ̃ koz/",
        "meaning": "peninjauan ulang / penggugatan",
        "mnemonic": "Mengubah 'remettre en cause' dalam sintesis artikel kritik kebijakan atau model ekonomi.",
        "speakText": "la remise en cause",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce fonds exceptionnel permet de pallier le manque urgent de places en crèche.",
        "reading": "/pa.lje lə mɑ̃k/",
        "meaning": "Dana khusus ini membantu mengatasi kekurangan mendesak tempat penitipan anak.",
        "mnemonic": "Transitif langsung tanpa 'à' -> pallier le manque.",
        "speakText": "Ce fonds exceptionnel permet de pallier le manque urgent de places en crèche.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la mise en œuvre",
        "reading": "/la mi.zɑ̃.nœvʁ/",
        "meaning": "penerapan / pelaksanaan di lapangan",
        "mnemonic": "Sangat berharga membedakan konsep tertulis aturan ('l’adoption') dari realitas lapangannya.",
        "speakText": "la mise en œuvre",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-010",
      "title": "Kepadatan Akademis: Nominalisasi & Penataan Sintesis C1",
      "formula": "la remise en cause  •  la prise en compte  •  l’essoufflement  •  en vue de pallier  •  sous réserve de",
      "formulaReading": "/la pʁi.zɑ̃ kɔ̃t/ • /ɑ̃ vy də pa.lje/",
      "explanation": "Rangkai kalimat panjang beranak-pinak menjadi satu frasa benda abstrak yang ringkas dan padat makna — senjata utama untuk meringkas dossier dokumen pada ujian tertulis DALF C1.",
      "examples": [
        {
          "jp": "La prise en compte des réalités rurales demeure essentielle pour éviter tout sentiment d’abandon.",
          "reading": "/la pʁi.zɑ̃ kɔ̃t/",
          "id": "Pertimbangan atas kenyataan daerah pedesaan tetap penting demi mencegah rasa terabaikan."
        },
        {
          "jp": "Ce plan vise avant tout à pallier l’essoufflement des petites lignes ferroviaires régionales.",
          "reading": "/pa.lje le.su.flə.mɑ̃/",
          "id": "Rencana ini terutama bertujuan mengatasi melemahnya jalur kereta regional kecil."
        }
      ]
    }
  },
  "fr-c1-u10-kosakata-konteks": {
    "headline": "Menghindari Jebakan Salah Pada Pallier",
    "subtitle": "Perluas kosakata 'Nominalisasi & Seni Merangkai Sintesis' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "en vue de",
        "reading": "/ɑ̃ vy də/",
        "meaning": "guna / demi mewujudkan",
        "mnemonic": "Penghubung tujuan formal C1 diikuti nomina atau infinitif untuk menghindari banyak 'pour'.",
        "speakText": "en vue de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "sous réserve de",
        "reading": "/su ʁe.zɛʁv də/",
        "meaning": "dengan syarat / catatan terpenuhinya",
        "mnemonic": "Menutup kalimat jadwal atau keputusan administratif dengan satu syarat prosedural ringkas.",
        "speakText": "sous réserve de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "l’essoufflement",
        "reading": "/le.su.flə.mɑ̃/",
        "meaning": "melemahnya daya dorong / kehabisan napas",
        "mnemonic": "Nominalisasi figuratif sangat tepat untuk merangkum penurunan tren kebijakan atau model lama.",
        "speakText": "l’essoufflement",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "La mise en œuvre rapide du plan exige une coordination étroite entre ministères.",
        "reading": "/la mi.zɑ̃.nœvʁ/",
        "meaning": "Penerapan cepat rencana tersebut menuntut koordinasi erat antarkementerian.",
        "mnemonic": "Nominalisasi C1 -> La mise en œuvre.",
        "speakText": "La mise en œuvre rapide du plan exige une coordination étroite entre ministères.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "l’élargissement",
        "reading": "/le.laʁ.ʒis.mɑ̃/",
        "meaning": "perluasan jangkauan / pelebaran",
        "mnemonic": "Bentuk nomina abstrak dari verba golongan dua berakhiran '-ir' (élargir -> élargissement).",
        "speakText": "l’élargissement",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-010",
      "title": "Kepadatan Akademis: Nominalisasi & Penataan Sintesis C1",
      "formula": "la remise en cause  •  la prise en compte  •  l’essoufflement  •  en vue de pallier  •  sous réserve de",
      "formulaReading": "/la pʁi.zɑ̃ kɔ̃t/ • /ɑ̃ vy də pa.lje/",
      "explanation": "Rangkai kalimat panjang beranak-pinak menjadi satu frasa benda abstrak yang ringkas dan padat makna — senjata utama untuk meringkas dossier dokumen pada ujian tertulis DALF C1.",
      "examples": [
        {
          "jp": "La prise en compte des réalités rurales demeure essentielle pour éviter tout sentiment d’abandon.",
          "reading": "/la pʁi.zɑ̃ kɔ̃t/",
          "id": "Pertimbangan atas kenyataan daerah pedesaan tetap penting demi mencegah rasa terabaikan."
        },
        {
          "jp": "Ce plan vise avant tout à pallier l’essoufflement des petites lignes ferroviaires régionales.",
          "reading": "/pa.lje le.su.flə.mɑ̃/",
          "id": "Rencana ini terutama bertujuan mengatasi melemahnya jalur kereta regional kecil."
        }
      ]
    }
  },
  "fr-c1-u10-pola-utama": {
    "headline": "Menyusun Tujuan Padat Memakai En Vue De",
    "subtitle": "Pahami rumus GP-FR-C1-010 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Le débat public favorise la prise en compte des besoins réels des riverains.",
        "reading": "/la pʁi.zɑ̃ kɔ̃t/",
        "meaning": "Debat publik mendorong dimasukkannya kebutuhan nyata warga sekitar ke dalam pertimbangan.",
        "mnemonic": "Ringkasan padat 'prendre en compte' -> la prise en compte.",
        "speakText": "Le débat public favorise la prise en compte des besoins réels des riverains.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Les travaux seront engagés dès avril, sous réserve de l’accord final du jury.",
        "reading": "/su ʁe.zɛʁv də/",
        "meaning": "Pengerjaan dimulai sejak April, dengan syarat tercapainya persetujuan akhir dewan juri.",
        "mnemonic": "Persyaratan padat -> sous réserve de + nomina.",
        "speakText": "Les travaux seront engagés dès avril, sous réserve de l’accord final du jury.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "pallier",
        "reading": "/pa.lje/",
        "meaning": "menambal / mengatasi kekurangan (tanpa 'à'!)",
        "mnemonic": "Waspadai jebakan paling terkenal di DALF C1: tulis 'pallier un manque', JANGAN *pallier à!",
        "speakText": "pallier",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "la remise en cause",
        "reading": "/la ʁə.miz ɑ̃ koz/",
        "meaning": "peninjauan ulang / penggugatan",
        "mnemonic": "Mengubah 'remettre en cause' dalam sintesis artikel kritik kebijakan atau model ekonomi.",
        "speakText": "la remise en cause",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-010",
      "title": "Kepadatan Akademis: Nominalisasi & Penataan Sintesis C1",
      "formula": "la remise en cause  •  la prise en compte  •  l’essoufflement  •  en vue de pallier  •  sous réserve de",
      "formulaReading": "/la pʁi.zɑ̃ kɔ̃t/ • /ɑ̃ vy də pa.lje/",
      "explanation": "Rangkai kalimat panjang beranak-pinak menjadi satu frasa benda abstrak yang ringkas dan padat makna — senjata utama untuk meringkas dossier dokumen pada ujian tertulis DALF C1.",
      "examples": [
        {
          "jp": "La prise en compte des réalités rurales demeure essentielle pour éviter tout sentiment d’abandon.",
          "reading": "/la pʁi.zɑ̃ kɔ̃t/",
          "id": "Pertimbangan atas kenyataan daerah pedesaan tetap penting demi mencegah rasa terabaikan."
        },
        {
          "jp": "Ce plan vise avant tout à pallier l’essoufflement des petites lignes ferroviaires régionales.",
          "reading": "/pa.lje le.su.flə.mɑ̃/",
          "id": "Rencana ini terutama bertujuan mengatasi melemahnya jalur kereta regional kecil."
        }
      ]
    }
  },
  "fr-c1-u10-pola-terapan": {
    "headline": "Menetapkan Syarat Ringkas Sous Réserve",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C1-010 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Des mesures ciblées ont été votées en vue de réduire durablement le gaspillage.",
        "reading": "/ɑ̃ vy də ʁe.dɥiʁ/",
        "meaning": "Langkah-langkah terarah telah disahkan guna menekan pemborosan secara berkelanjutan.",
        "mnemonic": "Tujuan resmi C1 -> en vue de + infinitif.",
        "speakText": "Des mesures ciblées ont été votées en vue de réduire durablement le gaspillage.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Cette nouvelle étude suscite une profonde remise en question des critères actuels.",
        "reading": "/ʁə.miz ɑ̃ kɛs.tjɔ̃/",
        "meaning": "Kajian baru ini memicu peninjauan kembali secara mendalam terhadap kriteria yang berlaku.",
        "mnemonic": "Nomina abstrak -> une profonde remise en question.",
        "speakText": "Cette nouvelle étude suscite une profonde remise en question des critères actuels.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la prise en compte",
        "reading": "/la pʁi.zɑ̃ kɔ̃t/",
        "meaning": "pertimbangan / dimasukkannya ke hitungan",
        "mnemonic": "Menyingkat klausa 'le fait qu’on prenne en compte...' menjadi satu frasa benda jernih.",
        "speakText": "la prise en compte",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sous réserve de",
        "reading": "/su ʁe.zɛʁv də/",
        "meaning": "dengan syarat / catatan terpenuhinya",
        "mnemonic": "Menutup kalimat jadwal atau keputusan administratif dengan satu syarat prosedural ringkas.",
        "speakText": "sous réserve de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-010",
      "title": "Kepadatan Akademis: Nominalisasi & Penataan Sintesis C1",
      "formula": "la remise en cause  •  la prise en compte  •  l’essoufflement  •  en vue de pallier  •  sous réserve de",
      "formulaReading": "/la pʁi.zɑ̃ kɔ̃t/ • /ɑ̃ vy də pa.lje/",
      "explanation": "Rangkai kalimat panjang beranak-pinak menjadi satu frasa benda abstrak yang ringkas dan padat makna — senjata utama untuk meringkas dossier dokumen pada ujian tertulis DALF C1.",
      "examples": [
        {
          "jp": "La prise en compte des réalités rurales demeure essentielle pour éviter tout sentiment d’abandon.",
          "reading": "/la pʁi.zɑ̃ kɔ̃t/",
          "id": "Pertimbangan atas kenyataan daerah pedesaan tetap penting demi mencegah rasa terabaikan."
        },
        {
          "jp": "Ce plan vise avant tout à pallier l’essoufflement des petites lignes ferroviaires régionales.",
          "reading": "/pa.lje le.su.flə.mɑ̃/",
          "id": "Rencana ini terutama bertujuan mengatasi melemahnya jalur kereta regional kecil."
        }
      ]
    }
  },
  "fr-c1-u10-dengar-baca": {
    "headline": "Merangkum Pergeseran Tren Secara Netral",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C1 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce fonds exceptionnel permet de pallier le manque urgent de places en crèche.",
        "reading": "/pa.lje lə mɑ̃k/",
        "meaning": "Dana khusus ini membantu mengatasi kekurangan mendesak tempat penitipan anak.",
        "mnemonic": "Transitif langsung tanpa 'à' -> pallier le manque.",
        "speakText": "Ce fonds exceptionnel permet de pallier le manque urgent de places en crèche.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la remise en cause",
        "reading": "/la ʁə.miz ɑ̃ koz/",
        "meaning": "peninjauan ulang / penggugatan",
        "mnemonic": "Mengubah 'remettre en cause' dalam sintesis artikel kritik kebijakan atau model ekonomi.",
        "speakText": "la remise en cause",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "en vue de",
        "reading": "/ɑ̃ vy də/",
        "meaning": "guna / demi mewujudkan",
        "mnemonic": "Penghubung tujuan formal C1 diikuti nomina atau infinitif untuk menghindari banyak 'pour'.",
        "speakText": "en vue de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "la prise en compte",
        "reading": "/la pʁi.zɑ̃ kɔ̃t/",
        "meaning": "pertimbangan / dimasukkannya ke hitungan",
        "mnemonic": "Menyingkat klausa 'le fait qu’on prenne en compte...' menjadi satu frasa benda jernih.",
        "speakText": "la prise en compte",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "l’élargissement",
        "reading": "/le.laʁ.ʒis.mɑ̃/",
        "meaning": "perluasan jangkauan / pelebaran",
        "mnemonic": "Bentuk nomina abstrak dari verba golongan dua berakhiran '-ir' (élargir -> élargissement).",
        "speakText": "l’élargissement",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-010",
      "title": "Kepadatan Akademis: Nominalisasi & Penataan Sintesis C1",
      "formula": "la remise en cause  •  la prise en compte  •  l’essoufflement  •  en vue de pallier  •  sous réserve de",
      "formulaReading": "/la pʁi.zɑ̃ kɔ̃t/ • /ɑ̃ vy də pa.lje/",
      "explanation": "Rangkai kalimat panjang beranak-pinak menjadi satu frasa benda abstrak yang ringkas dan padat makna — senjata utama untuk meringkas dossier dokumen pada ujian tertulis DALF C1.",
      "examples": [
        {
          "jp": "La prise en compte des réalités rurales demeure essentielle pour éviter tout sentiment d’abandon.",
          "reading": "/la pʁi.zɑ̃ kɔ̃t/",
          "id": "Pertimbangan atas kenyataan daerah pedesaan tetap penting demi mencegah rasa terabaikan."
        },
        {
          "jp": "Ce plan vise avant tout à pallier l’essoufflement des petites lignes ferroviaires régionales.",
          "reading": "/pa.lje le.su.flə.mɑ̃/",
          "id": "Rencana ini terutama bertujuan mengatasi melemahnya jalur kereta regional kecil."
        }
      ]
    }
  },
  "fr-c1-u10-bicara-rakit": {
    "headline": "Menghindari Plagiat Teks Sumber Dossier",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Nominalisasi & Seni Merangkai Sintesis'.",
    "items": [
      {
        "symbol": "Ce fonds exceptionnel permet de pallier le manque urgent de places en crèche.",
        "reading": "/pa.lje lə mɑ̃k/",
        "meaning": "Dana khusus ini membantu mengatasi kekurangan mendesak tempat penitipan anak.",
        "mnemonic": "Transitif langsung tanpa 'à' -> pallier le manque.",
        "speakText": "Ce fonds exceptionnel permet de pallier le manque urgent de places en crèche.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la mise en œuvre",
        "reading": "/la mi.zɑ̃.nœvʁ/",
        "meaning": "penerapan / pelaksanaan di lapangan",
        "mnemonic": "Sangat berharga membedakan konsep tertulis aturan ('l’adoption') dari realitas lapangannya.",
        "speakText": "la mise en œuvre",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Cette nouvelle étude suscite une profonde remise en question des critères actuels.",
        "reading": "/ʁə.miz ɑ̃ kɛs.tjɔ̃/",
        "meaning": "Kajian baru ini memicu peninjauan kembali secara mendalam terhadap kriteria yang berlaku.",
        "mnemonic": "Nomina abstrak -> une profonde remise en question.",
        "speakText": "Cette nouvelle étude suscite une profonde remise en question des critères actuels.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "pallier",
        "reading": "/pa.lje/",
        "meaning": "menambal / mengatasi kekurangan (tanpa 'à'!)",
        "mnemonic": "Waspadai jebakan paling terkenal di DALF C1: tulis 'pallier un manque', JANGAN *pallier à!",
        "speakText": "pallier",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "l’essoufflement",
        "reading": "/le.su.flə.mɑ̃/",
        "meaning": "melemahnya daya dorong / kehabisan napas",
        "mnemonic": "Nominalisasi figuratif sangat tepat untuk merangkum penurunan tren kebijakan atau model lama.",
        "speakText": "l’essoufflement",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C1-010",
      "title": "Kepadatan Akademis: Nominalisasi & Penataan Sintesis C1",
      "formula": "la remise en cause  •  la prise en compte  •  l’essoufflement  •  en vue de pallier  •  sous réserve de",
      "formulaReading": "/la pʁi.zɑ̃ kɔ̃t/ • /ɑ̃ vy də pa.lje/",
      "explanation": "Rangkai kalimat panjang beranak-pinak menjadi satu frasa benda abstrak yang ringkas dan padat makna — senjata utama untuk meringkas dossier dokumen pada ujian tertulis DALF C1.",
      "examples": [
        {
          "jp": "La prise en compte des réalités rurales demeure essentielle pour éviter tout sentiment d’abandon.",
          "reading": "/la pʁi.zɑ̃ kɔ̃t/",
          "id": "Pertimbangan atas kenyataan daerah pedesaan tetap penting demi mencegah rasa terabaikan."
        },
        {
          "jp": "Ce plan vise avant tout à pallier l’essoufflement des petites lignes ferroviaires régionales.",
          "reading": "/pa.lje le.su.flə.mɑ̃/",
          "id": "Rencana ini terutama bertujuan mengatasi melemahnya jalur kereta regional kecil."
        }
      ]
    }
  },
  "fr-c2-u1-kosakata-dasar": {
    "headline": "Mengenal Pujian Bernuansa di Ulasan",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Nuansa Penilaian Eksklusif & Superlatif' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "que j’aie lue",
        "reading": "/kə ʒɛ ly/",
        "meaning": "yang pernah saya baca (fm)",
        "mnemonic": "Subjonctif plus penyesuaian feminin ('une étude / une analyse') sesudah ungkapan superlatif.",
        "speakText": "que j’aie lue",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qui aient osé",
        "reading": "/ki ɛ.to.ze/",
        "meaning": "yang telah berani (jamak)",
        "mnemonic": "Setelah 'l’un des rares + kata benda jamak', kata kerja tetap memakai subjonctif jamak 'aient'.",
        "speakText": "qui aient osé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qui sache fédérer",
        "reading": "/ki saʃ fe.de.ʁe/",
        "meaning": "yang sanggup mempersatukan (ideal)",
        "mnemonic": "Pencarian kandidat dengan kualitas tertentu yang belum tentu mudah ditemukan memicu subjonctif.",
        "speakText": "qui sache fédérer",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "C’est sans doute l’analyse la plus lucide que j’aie jamais lue sur ce thème.",
        "reading": "/kə ʒɛ ʒa.mɛ ly/",
        "meaning": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai topik ini.",
        "mnemonic": "Superlatif + evaluasi pribadi -> que j’aie jamais lue.",
        "speakText": "C’est sans doute l’analyse la plus lucide que j’aie jamais lue sur ce thème.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qui puisse rivaliser",
        "reading": "/ki pɥis ʁi.va.li.ze/",
        "meaning": "yang mampu menandingi",
        "mnemonic": "Dipicu oleh pernyataan sangkal mutlak ('il n’est rien / aucun exemple qui...').",
        "speakText": "qui puisse rivaliser",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-001",
      "title": "Nuansa Subjektif Setelah Superlatif, Pengecualian & Negasi Mutlak",
      "formula": "C’est le meilleur ... qui [soit / puisse]  •  Il n’est personne qui [sache]  •  L’un des rares qui [aient]",
      "formulaReading": "/sɛ lə sœl ki pɥis/ • /il nɛ pɛʁ.sɔn ki saʃ/",
      "explanation": "Di tingkat DALF C2, bedakan kapan pengakuan atas keunikan sesuatu bersifat penegasan objektif (indicatif) dan kapan bersifat penilaian pribadi atau pencarian ideal yang belum pasti (subjonctif).",
      "examples": [
        {
          "jp": "C’est sans doute l’analyse la plus lucide que j’aie lue sur cette crise monétaire.",
          "reading": "/kə ʒɛ ly/",
          "id": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai krisis moneter ini."
        },
        {
          "jp": "Je ne connais personne qui maîtrise autant ces subtilités juridiques.",
          "reading": "/ki mɛ.tʁiz/",
          "id": "Saya tidak mengenal seorang pun yang sebegitu menguasai kehalusan hukum ini."
        }
      ]
    }
  },
  "fr-c2-u1-kosakata-konteks": {
    "headline": "Menyelaraskan Jumlah Setelah Yang Langka",
    "subtitle": "Perluas kosakata 'Nuansa Penilaian Eksklusif & Superlatif' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "qu’il m’ait été donné",
        "reading": "/kil mɛ.te.te dɔ.ne/",
        "meaning": "yang sempat dianugerahkan kepada saya",
        "mnemonic": "Ungkapan sastra terpelajar bermakna 'yang pernah saya rasakan / alami / baca'.",
        "speakText": "qu’il m’ait été donné",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il n’est personne qui",
        "reading": "/il nɛ pɛʁ.sɔn ki/",
        "meaning": "tak seorang pun yang",
        "mnemonic": "Ragam tulis puncak untuk sanggahan mutlak tanpa 'ne ... pas'; diikuti kata kerja subjonctif.",
        "speakText": "il n’est personne qui",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qui concilie",
        "reading": "/ki kɔ̃.si.li/",
        "meaning": "yang mampu menyelaraskan",
        "mnemonic": "Menjelaskan desain kebijakan ideal yang memadukan dua tuntutan berbeda secara bersamaan.",
        "speakText": "qui concilie",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "C’est l’un des rares essais qui aient vraiment saisi la complexité sociale.",
        "reading": "/ki ɛ vʁɛ.mɑ̃ sɛ.zi/",
        "meaning": "Ini salah satu dari sedikit esai yang benar-benar menangkap kerumitan sosial tersebut.",
        "mnemonic": "'l’un des rares + pluriel' -> qui aient...",
        "speakText": "C’est l’un des rares essais qui aient vraiment saisi la complexité sociale.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le seul qui vaille",
        "reading": "/lə sœl ki vaj/",
        "meaning": "satu-satunya yang sungguh berharga",
        "mnemonic": "Dari kata kerja 'valoir', bentuk subjonctif 'vaille' mempertahankan nada klasiknya dalam frasa ini.",
        "speakText": "le seul qui vaille",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-001",
      "title": "Nuansa Subjektif Setelah Superlatif, Pengecualian & Negasi Mutlak",
      "formula": "C’est le meilleur ... qui [soit / puisse]  •  Il n’est personne qui [sache]  •  L’un des rares qui [aient]",
      "formulaReading": "/sɛ lə sœl ki pɥis/ • /il nɛ pɛʁ.sɔn ki saʃ/",
      "explanation": "Di tingkat DALF C2, bedakan kapan pengakuan atas keunikan sesuatu bersifat penegasan objektif (indicatif) dan kapan bersifat penilaian pribadi atau pencarian ideal yang belum pasti (subjonctif).",
      "examples": [
        {
          "jp": "C’est sans doute l’analyse la plus lucide que j’aie lue sur cette crise monétaire.",
          "reading": "/kə ʒɛ ly/",
          "id": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai krisis moneter ini."
        },
        {
          "jp": "Je ne connais personne qui maîtrise autant ces subtilités juridiques.",
          "reading": "/ki mɛ.tʁiz/",
          "id": "Saya tidak mengenal seorang pun yang sebegitu menguasai kehalusan hukum ini."
        }
      ]
    }
  },
  "fr-c2-u1-pola-utama": {
    "headline": "Menyusun Kriteria Ideal Belum Pasti",
    "subtitle": "Pahami rumus GP-FR-C2-001 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Je ne connais aucun juriste qui maîtrise aussi finement ce droit comparé.",
        "reading": "/ki mɛ.tʁiz o.si fin.mɑ̃/",
        "meaning": "Saya tidak mengenal seorang ahli hukum pun yang menguasai hukum komparatif sehalus itu.",
        "mnemonic": "Negasi absolut -> aucun ... qui + subjonctif.",
        "speakText": "Je ne connais aucun juriste qui maîtrise aussi finement ce droit comparé.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Il n’existe guère de témoignage qui soit aussi précieux pour ces historiens.",
        "reading": "/ki swa.tɔ.si pʁe.sjø/",
        "meaning": "Nyaris tidak ada kesaksian lain yang sedemikian berharga bagi para sejarawan ini.",
        "mnemonic": "Pernyataan nyaris nihil -> qui soit...",
        "speakText": "Il n’existe guère de témoignage qui soit aussi précieux pour ces historiens.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "que j’aie lue",
        "reading": "/kə ʒɛ ly/",
        "meaning": "yang pernah saya baca (fm)",
        "mnemonic": "Subjonctif plus penyesuaian feminin ('une étude / une analyse') sesudah ungkapan superlatif.",
        "speakText": "que j’aie lue",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "qui sache fédérer",
        "reading": "/ki saʃ fe.de.ʁe/",
        "meaning": "yang sanggup mempersatukan (ideal)",
        "mnemonic": "Pencarian kandidat dengan kualitas tertentu yang belum tentu mudah ditemukan memicu subjonctif.",
        "speakText": "qui sache fédérer",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-001",
      "title": "Nuansa Subjektif Setelah Superlatif, Pengecualian & Negasi Mutlak",
      "formula": "C’est le meilleur ... qui [soit / puisse]  •  Il n’est personne qui [sache]  •  L’un des rares qui [aient]",
      "formulaReading": "/sɛ lə sœl ki pɥis/ • /il nɛ pɛʁ.sɔn ki saʃ/",
      "explanation": "Di tingkat DALF C2, bedakan kapan pengakuan atas keunikan sesuatu bersifat penegasan objektif (indicatif) dan kapan bersifat penilaian pribadi atau pencarian ideal yang belum pasti (subjonctif).",
      "examples": [
        {
          "jp": "C’est sans doute l’analyse la plus lucide que j’aie lue sur cette crise monétaire.",
          "reading": "/kə ʒɛ ly/",
          "id": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai krisis moneter ini."
        },
        {
          "jp": "Je ne connais personne qui maîtrise autant ces subtilités juridiques.",
          "reading": "/ki mɛ.tʁiz/",
          "id": "Saya tidak mengenal seorang pun yang sebegitu menguasai kehalusan hukum ini."
        }
      ]
    }
  },
  "fr-c2-u1-pola-terapan": {
    "headline": "Mengungkap Sanggahan Tanpa Kecuali",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-001 dalam konteks nyata.",
    "items": [
      {
        "symbol": "La région cherche une équipe technique qui sache anticiper les crues d’automne.",
        "reading": "/ki saʃ ɑ̃.ti.si.pe/",
        "meaning": "Pemerintah daerah mencari tim teknis yang sanggup mengantisipasi banjir musim gugur.",
        "mnemonic": "Pencarian kriteria ideal -> qui sache + infinitif.",
        "speakText": "La région cherche une équipe technique qui sache anticiper les crues d’automne.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Voici la première synthèse récente qui fournisse autant de données vérifiables.",
        "reading": "/ki fuʁ.nis o.tɑ̃/",
        "meaning": "Inilah sintesis mutakhir pertama yang menyediakan sebegitu banyak data terverifikasi.",
        "mnemonic": "Superlatif urutan 'la première qui' -> qui fournisse.",
        "speakText": "Voici la première synthèse récente qui fournisse autant de données vérifiables.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qui aient osé",
        "reading": "/ki ɛ.to.ze/",
        "meaning": "yang telah berani (jamak)",
        "mnemonic": "Setelah 'l’un des rares + kata benda jamak', kata kerja tetap memakai subjonctif jamak 'aient'.",
        "speakText": "qui aient osé",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il n’est personne qui",
        "reading": "/il nɛ pɛʁ.sɔn ki/",
        "meaning": "tak seorang pun yang",
        "mnemonic": "Ragam tulis puncak untuk sanggahan mutlak tanpa 'ne ... pas'; diikuti kata kerja subjonctif.",
        "speakText": "il n’est personne qui",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-001",
      "title": "Nuansa Subjektif Setelah Superlatif, Pengecualian & Negasi Mutlak",
      "formula": "C’est le meilleur ... qui [soit / puisse]  •  Il n’est personne qui [sache]  •  L’un des rares qui [aient]",
      "formulaReading": "/sɛ lə sœl ki pɥis/ • /il nɛ pɛʁ.sɔn ki saʃ/",
      "explanation": "Di tingkat DALF C2, bedakan kapan pengakuan atas keunikan sesuatu bersifat penegasan objektif (indicatif) dan kapan bersifat penilaian pribadi atau pencarian ideal yang belum pasti (subjonctif).",
      "examples": [
        {
          "jp": "C’est sans doute l’analyse la plus lucide que j’aie lue sur cette crise monétaire.",
          "reading": "/kə ʒɛ ly/",
          "id": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai krisis moneter ini."
        },
        {
          "jp": "Je ne connais personne qui maîtrise autant ces subtilités juridiques.",
          "reading": "/ki mɛ.tʁiz/",
          "id": "Saya tidak mengenal seorang pun yang sebegitu menguasai kehalusan hukum ini."
        }
      ]
    }
  },
  "fr-c2-u1-dengar-baca": {
    "headline": "Membedah Nuansa Kritik Sastra C2",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "C’est sans doute l’analyse la plus lucide que j’aie jamais lue sur ce thème.",
        "reading": "/kə ʒɛ ʒa.mɛ ly/",
        "meaning": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai topik ini.",
        "mnemonic": "Superlatif + evaluasi pribadi -> que j’aie jamais lue.",
        "speakText": "C’est sans doute l’analyse la plus lucide que j’aie jamais lue sur ce thème.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qui sache fédérer",
        "reading": "/ki saʃ fe.de.ʁe/",
        "meaning": "yang sanggup mempersatukan (ideal)",
        "mnemonic": "Pencarian kandidat dengan kualitas tertentu yang belum tentu mudah ditemukan memicu subjonctif.",
        "speakText": "qui sache fédérer",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "qu’il m’ait été donné",
        "reading": "/kil mɛ.te.te dɔ.ne/",
        "meaning": "yang sempat dianugerahkan kepada saya",
        "mnemonic": "Ungkapan sastra terpelajar bermakna 'yang pernah saya rasakan / alami / baca'.",
        "speakText": "qu’il m’ait été donné",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "qui aient osé",
        "reading": "/ki ɛ.to.ze/",
        "meaning": "yang telah berani (jamak)",
        "mnemonic": "Setelah 'l’un des rares + kata benda jamak', kata kerja tetap memakai subjonctif jamak 'aient'.",
        "speakText": "qui aient osé",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le seul qui vaille",
        "reading": "/lə sœl ki vaj/",
        "meaning": "satu-satunya yang sungguh berharga",
        "mnemonic": "Dari kata kerja 'valoir', bentuk subjonctif 'vaille' mempertahankan nada klasiknya dalam frasa ini.",
        "speakText": "le seul qui vaille",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-001",
      "title": "Nuansa Subjektif Setelah Superlatif, Pengecualian & Negasi Mutlak",
      "formula": "C’est le meilleur ... qui [soit / puisse]  •  Il n’est personne qui [sache]  •  L’un des rares qui [aient]",
      "formulaReading": "/sɛ lə sœl ki pɥis/ • /il nɛ pɛʁ.sɔn ki saʃ/",
      "explanation": "Di tingkat DALF C2, bedakan kapan pengakuan atas keunikan sesuatu bersifat penegasan objektif (indicatif) dan kapan bersifat penilaian pribadi atau pencarian ideal yang belum pasti (subjonctif).",
      "examples": [
        {
          "jp": "C’est sans doute l’analyse la plus lucide que j’aie lue sur cette crise monétaire.",
          "reading": "/kə ʒɛ ly/",
          "id": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai krisis moneter ini."
        },
        {
          "jp": "Je ne connais personne qui maîtrise autant ces subtilités juridiques.",
          "reading": "/ki mɛ.tʁiz/",
          "id": "Saya tidak mengenal seorang pun yang sebegitu menguasai kehalusan hukum ini."
        }
      ]
    }
  },
  "fr-c2-u1-bicara-rakit": {
    "headline": "Menjaga Konsistensi Modus Di Esai",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Nuansa Penilaian Eksklusif & Superlatif'.",
    "items": [
      {
        "symbol": "C’est sans doute l’analyse la plus lucide que j’aie jamais lue sur ce thème.",
        "reading": "/kə ʒɛ ʒa.mɛ ly/",
        "meaning": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai topik ini.",
        "mnemonic": "Superlatif + evaluasi pribadi -> que j’aie jamais lue.",
        "speakText": "C’est sans doute l’analyse la plus lucide que j’aie jamais lue sur ce thème.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "qui puisse rivaliser",
        "reading": "/ki pɥis ʁi.va.li.ze/",
        "meaning": "yang mampu menandingi",
        "mnemonic": "Dipicu oleh pernyataan sangkal mutlak ('il n’est rien / aucun exemple qui...').",
        "speakText": "qui puisse rivaliser",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Voici la première synthèse récente qui fournisse autant de données vérifiables.",
        "reading": "/ki fuʁ.nis o.tɑ̃/",
        "meaning": "Inilah sintesis mutakhir pertama yang menyediakan sebegitu banyak data terverifikasi.",
        "mnemonic": "Superlatif urutan 'la première qui' -> qui fournisse.",
        "speakText": "Voici la première synthèse récente qui fournisse autant de données vérifiables.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "que j’aie lue",
        "reading": "/kə ʒɛ ly/",
        "meaning": "yang pernah saya baca (fm)",
        "mnemonic": "Subjonctif plus penyesuaian feminin ('une étude / une analyse') sesudah ungkapan superlatif.",
        "speakText": "que j’aie lue",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "qui concilie",
        "reading": "/ki kɔ̃.si.li/",
        "meaning": "yang mampu menyelaraskan",
        "mnemonic": "Menjelaskan desain kebijakan ideal yang memadukan dua tuntutan berbeda secara bersamaan.",
        "speakText": "qui concilie",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-001",
      "title": "Nuansa Subjektif Setelah Superlatif, Pengecualian & Negasi Mutlak",
      "formula": "C’est le meilleur ... qui [soit / puisse]  •  Il n’est personne qui [sache]  •  L’un des rares qui [aient]",
      "formulaReading": "/sɛ lə sœl ki pɥis/ • /il nɛ pɛʁ.sɔn ki saʃ/",
      "explanation": "Di tingkat DALF C2, bedakan kapan pengakuan atas keunikan sesuatu bersifat penegasan objektif (indicatif) dan kapan bersifat penilaian pribadi atau pencarian ideal yang belum pasti (subjonctif).",
      "examples": [
        {
          "jp": "C’est sans doute l’analyse la plus lucide que j’aie lue sur cette crise monétaire.",
          "reading": "/kə ʒɛ ly/",
          "id": "Inilah barangkali analisis paling jernih yang pernah saya baca mengenai krisis moneter ini."
        },
        {
          "jp": "Je ne connais personne qui maîtrise autant ces subtilités juridiques.",
          "reading": "/ki mɛ.tʁiz/",
          "id": "Saya tidak mengenal seorang pun yang sebegitu menguasai kehalusan hukum ini."
        }
      ]
    }
  },
  "fr-c2-u2-kosakata-dasar": {
    "headline": "Menghilangkan Kata Bantu Yang Berlebih",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Kepadatan Prosa: Partisipial & Elipsis' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "ceci posé",
        "reading": "/sə.si po.ze/",
        "meaning": "setelah dasar premis ini ditetapkan",
        "mnemonic": "Transisi dua kata amat bernilai saat beralih dari definisi dasar ke analisis kritik utama.",
        "speakText": "ceci posé",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "le dossier une fois clos",
        "reading": "/lə do.sje yn fwa klo/",
        "meaning": "begitu berkas selesai ditutup",
        "mnemonic": "Menghapus kata kerja bantu 'ayant été' agar kalimat melesat padat dan berirama tajam.",
        "speakText": "le dossier une fois clos",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "toutes précautions prises",
        "reading": "/tut pʁe.ko.sjɔ̃ pʁiz/",
        "meaning": "setelah segala kehati-hatian diambil",
        "mnemonic": "Kedua kata ('Toutes' dan 'prises') sama-sama selaras ke feminin jamak ('précautions').",
        "speakText": "toutes précautions prises",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les comptes une fois vérifiés, le trésorier signa sereinement le rapport annuel.",
        "reading": "/le kɔ̃t yn fwa/",
        "meaning": "Begitu pembukuan selesai diperiksa, bendahara menandatangani laporan tahunan dengan tenang.",
        "mnemonic": "Nomina m.pl + une fois + vérifiés.",
        "speakText": "Les comptes une fois vérifiés, le trésorier signa sereinement le rapport annuel.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "la séance levée",
        "reading": "/la se.ɑ̃s lə.ve/",
        "meaning": "begitu sidang resmi ditutup",
        "mnemonic": "Bentuk ringkas feminin tunggal untuk menandai momen tepat sesudah rapat berakhir.",
        "speakText": "la séance levée",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-002",
      "title": "Konstruksi Partisipial Absolut & Elipsis Sintaksis Elegan",
      "formula": "Le dossier une fois clos  •  Ceci posé  •  Tout espoir écarté  •  Sitôt dit, sitôt fait",
      "formulaReading": "/lə do.sje yn fwa klo/ • /sə.si po.ze/",
      "explanation": "Padatkan penjelasan latar atau transisi logis ke dalam frasa minimal tanpa kata penghubung dan tanpa verba bantu berulang agar tulisan setara esais atau kolumnis Prancis tingkat mahir.",
      "examples": [
        {
          "jp": "Le dossier une fois clos, l’ensemble de la délégation put enfin quitter la salle.",
          "reading": "/lə do.sje yn fwa klo/",
          "id": "Begitu berkas itu ditutup resmi, seluruh delegasi akhirnya dapat meninggalkan ruangan."
        },
        {
          "jp": "Ceci posé, deux interrogations majeures subsistent quant au financement réel.",
          "reading": "/sə.si po.ze/",
          "id": "Setelah premis ini ditetapkan, dua pertanyaan besar tetap tersisa mengenai pendanaan riil."
        }
      ]
    }
  },
  "fr-c2-u2-kosakata-konteks": {
    "headline": "Menyesuaikan Akhiran Frasa Pembuka",
    "subtitle": "Perluas kosakata 'Kepadatan Prosa: Partisipial & Elipsis' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "tout espoir écarté",
        "reading": "/tu.tɛs.pwaʁ e.kaʁ.te/",
        "meaning": "setelah seluruh harapan itu dikesampingkan",
        "mnemonic": "Gaya naratif ringkas menggambarkan situasi mendesak tanpa menyisakan opsi awal lagi.",
        "speakText": "tout espoir écarté",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "sitôt dit, sitôt fait",
        "reading": "/si.to di si.to fɛ/",
        "meaning": "begitu diucapkan, langsung terlaksana",
        "mnemonic": "Pasangan elipsis berirama klasik untuk memuji tindakan eksekusi yang secepat kilat.",
        "speakText": "sitôt dit, sitôt fait",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "toutes affaires cessantes",
        "reading": "/tut.za.fɛʁ sɛ.sɑ̃t/",
        "meaning": "dengan meninggalkan urusan lain segera",
        "mnemonic": "Ungkapan administratif dan hukum bernada mendesak penuh kewibawaan.",
        "speakText": "toutes affaires cessantes",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Toutes vérifications effectuées, le laboratoire confirma la fiabilité du protocole.",
        "reading": "/tut ve.ʁi.fi.ka.sjɔ̃/",
        "meaning": "Setelah seluruh pengecekan dijalankan, laboratorium mengukuhkan keandalan protokol tersebut.",
        "mnemonic": "Kesesuaian absolut f.pl -> Toutes vérifications effectuées.",
        "speakText": "Toutes vérifications effectuées, le laboratoire confirma la fiabilité du protocole.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ces faits rappelés",
        "reading": "/se fɛ ʁap.le/",
        "meaning": "dengan mengingat kembali fakta-fakta tadi",
        "mnemonic": "Penutup ringkasan paragraf pertama untuk langsung mengarahkan pembaca ke kesimpulan baru.",
        "speakText": "ces faits rappelés",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-002",
      "title": "Konstruksi Partisipial Absolut & Elipsis Sintaksis Elegan",
      "formula": "Le dossier une fois clos  •  Ceci posé  •  Tout espoir écarté  •  Sitôt dit, sitôt fait",
      "formulaReading": "/lə do.sje yn fwa klo/ • /sə.si po.ze/",
      "explanation": "Padatkan penjelasan latar atau transisi logis ke dalam frasa minimal tanpa kata penghubung dan tanpa verba bantu berulang agar tulisan setara esais atau kolumnis Prancis tingkat mahir.",
      "examples": [
        {
          "jp": "Le dossier une fois clos, l’ensemble de la délégation put enfin quitter la salle.",
          "reading": "/lə do.sje yn fwa klo/",
          "id": "Begitu berkas itu ditutup resmi, seluruh delegasi akhirnya dapat meninggalkan ruangan."
        },
        {
          "jp": "Ceci posé, deux interrogations majeures subsistent quant au financement réel.",
          "reading": "/sə.si po.ze/",
          "id": "Setelah premis ini ditetapkan, dua pertanyaan besar tetap tersisa mengenai pendanaan riil."
        }
      ]
    }
  },
  "fr-c2-u2-pola-utama": {
    "headline": "Menguasai Jembatan Pemikiran Ceci Posé",
    "subtitle": "Pahami rumus GP-FR-C2-002 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ceci posé, deux objections méthodologiques méritent encore un examen attentif.",
        "reading": "/sə.si po.ze/",
        "meaning": "Setelah premis dasar ini ditetapkan, dua keberatan metodologis tetap layak ditelaah cermat.",
        "mnemonic": "Jembatan argumen padat -> Ceci posé,",
        "speakText": "Ceci posé, deux objections méthodologiques méritent encore un examen attentif.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "La grille refermée, les gardiens entamèrent leur ronde silencieuse dans le cloître.",
        "reading": "/la ɡʁij ʁə.fɛʁ.me/",
        "meaning": "Setelah gerbang kisi tertutup kembali, para penjaga memulai patroli sunyi di dalam biara.",
        "mnemonic": "Partisipial absolut f.sg -> La grille refermée.",
        "speakText": "La grille refermée, les gardiens entamèrent leur ronde silencieuse dans le cloître.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ceci posé",
        "reading": "/sə.si po.ze/",
        "meaning": "setelah dasar premis ini ditetapkan",
        "mnemonic": "Transisi dua kata amat bernilai saat beralih dari definisi dasar ke analisis kritik utama.",
        "speakText": "ceci posé",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "toutes précautions prises",
        "reading": "/tut pʁe.ko.sjɔ̃ pʁiz/",
        "meaning": "setelah segala kehati-hatian diambil",
        "mnemonic": "Kedua kata ('Toutes' dan 'prises') sama-sama selaras ke feminin jamak ('précautions').",
        "speakText": "toutes précautions prises",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-002",
      "title": "Konstruksi Partisipial Absolut & Elipsis Sintaksis Elegan",
      "formula": "Le dossier une fois clos  •  Ceci posé  •  Tout espoir écarté  •  Sitôt dit, sitôt fait",
      "formulaReading": "/lə do.sje yn fwa klo/ • /sə.si po.ze/",
      "explanation": "Padatkan penjelasan latar atau transisi logis ke dalam frasa minimal tanpa kata penghubung dan tanpa verba bantu berulang agar tulisan setara esais atau kolumnis Prancis tingkat mahir.",
      "examples": [
        {
          "jp": "Le dossier une fois clos, l’ensemble de la délégation put enfin quitter la salle.",
          "reading": "/lə do.sje yn fwa klo/",
          "id": "Begitu berkas itu ditutup resmi, seluruh delegasi akhirnya dapat meninggalkan ruangan."
        },
        {
          "jp": "Ceci posé, deux interrogations majeures subsistent quant au financement réel.",
          "reading": "/sə.si po.ze/",
          "id": "Setelah premis ini ditetapkan, dua pertanyaan besar tetap tersisa mengenai pendanaan riil."
        }
      ]
    }
  },
  "fr-c2-u2-pola-terapan": {
    "headline": "Meringkas Urutan Cepat Sidang Selesai",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-002 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Sitôt votée en assemblée générale, la charte éthique entra pleinement en vigueur.",
        "reading": "/si.to vɔ.te/",
        "meaning": "Begitu disahkan dalam rapat umum, piagam etika tersebut langsung berlaku penuh.",
        "mnemonic": "Elipsis cepat selaras subjek -> Sitôt votée.",
        "speakText": "Sitôt votée en assemblée générale, la charte éthique entra pleinement en vigueur.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Chose promise, chose due : l’intégralité des données brutes est publiée en ligne.",
        "reading": "/ʃoz pʁɔ.miz ʃoz dy/",
        "meaning": "Janji diucap, janji ditepati: keseluruhan data mentah kini diterbitkan secara daring.",
        "mnemonic": "Elipsis pepatah baku -> Chose promise, chose due.",
        "speakText": "Chose promise, chose due : l’intégralité des données brutes est publiée en ligne.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "le dossier une fois clos",
        "reading": "/lə do.sje yn fwa klo/",
        "meaning": "begitu berkas selesai ditutup",
        "mnemonic": "Menghapus kata kerja bantu 'ayant été' agar kalimat melesat padat dan berirama tajam.",
        "speakText": "le dossier une fois clos",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sitôt dit, sitôt fait",
        "reading": "/si.to di si.to fɛ/",
        "meaning": "begitu diucapkan, langsung terlaksana",
        "mnemonic": "Pasangan elipsis berirama klasik untuk memuji tindakan eksekusi yang secepat kilat.",
        "speakText": "sitôt dit, sitôt fait",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-002",
      "title": "Konstruksi Partisipial Absolut & Elipsis Sintaksis Elegan",
      "formula": "Le dossier une fois clos  •  Ceci posé  •  Tout espoir écarté  •  Sitôt dit, sitôt fait",
      "formulaReading": "/lə do.sje yn fwa klo/ • /sə.si po.ze/",
      "explanation": "Padatkan penjelasan latar atau transisi logis ke dalam frasa minimal tanpa kata penghubung dan tanpa verba bantu berulang agar tulisan setara esais atau kolumnis Prancis tingkat mahir.",
      "examples": [
        {
          "jp": "Le dossier une fois clos, l’ensemble de la délégation put enfin quitter la salle.",
          "reading": "/lə do.sje yn fwa klo/",
          "id": "Begitu berkas itu ditutup resmi, seluruh delegasi akhirnya dapat meninggalkan ruangan."
        },
        {
          "jp": "Ceci posé, deux interrogations majeures subsistent quant au financement réel.",
          "reading": "/sə.si po.ze/",
          "id": "Setelah premis ini ditetapkan, dua pertanyaan besar tetap tersisa mengenai pendanaan riil."
        }
      ]
    }
  },
  "fr-c2-u2-dengar-baca": {
    "headline": "Memahami Peribahasa Elipsis Klasik",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Les comptes une fois vérifiés, le trésorier signa sereinement le rapport annuel.",
        "reading": "/le kɔ̃t yn fwa/",
        "meaning": "Begitu pembukuan selesai diperiksa, bendahara menandatangani laporan tahunan dengan tenang.",
        "mnemonic": "Nomina m.pl + une fois + vérifiés.",
        "speakText": "Les comptes une fois vérifiés, le trésorier signa sereinement le rapport annuel.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "toutes précautions prises",
        "reading": "/tut pʁe.ko.sjɔ̃ pʁiz/",
        "meaning": "setelah segala kehati-hatian diambil",
        "mnemonic": "Kedua kata ('Toutes' dan 'prises') sama-sama selaras ke feminin jamak ('précautions').",
        "speakText": "toutes précautions prises",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "tout espoir écarté",
        "reading": "/tu.tɛs.pwaʁ e.kaʁ.te/",
        "meaning": "setelah seluruh harapan itu dikesampingkan",
        "mnemonic": "Gaya naratif ringkas menggambarkan situasi mendesak tanpa menyisakan opsi awal lagi.",
        "speakText": "tout espoir écarté",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "le dossier une fois clos",
        "reading": "/lə do.sje yn fwa klo/",
        "meaning": "begitu berkas selesai ditutup",
        "mnemonic": "Menghapus kata kerja bantu 'ayant été' agar kalimat melesat padat dan berirama tajam.",
        "speakText": "le dossier une fois clos",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ces faits rappelés",
        "reading": "/se fɛ ʁap.le/",
        "meaning": "dengan mengingat kembali fakta-fakta tadi",
        "mnemonic": "Penutup ringkasan paragraf pertama untuk langsung mengarahkan pembaca ke kesimpulan baru.",
        "speakText": "ces faits rappelés",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-002",
      "title": "Konstruksi Partisipial Absolut & Elipsis Sintaksis Elegan",
      "formula": "Le dossier une fois clos  •  Ceci posé  •  Tout espoir écarté  •  Sitôt dit, sitôt fait",
      "formulaReading": "/lə do.sje yn fwa klo/ • /sə.si po.ze/",
      "explanation": "Padatkan penjelasan latar atau transisi logis ke dalam frasa minimal tanpa kata penghubung dan tanpa verba bantu berulang agar tulisan setara esais atau kolumnis Prancis tingkat mahir.",
      "examples": [
        {
          "jp": "Le dossier une fois clos, l’ensemble de la délégation put enfin quitter la salle.",
          "reading": "/lə do.sje yn fwa klo/",
          "id": "Begitu berkas itu ditutup resmi, seluruh delegasi akhirnya dapat meninggalkan ruangan."
        },
        {
          "jp": "Ceci posé, deux interrogations majeures subsistent quant au financement réel.",
          "reading": "/sə.si po.ze/",
          "id": "Setelah premis ini ditetapkan, dua pertanyaan besar tetap tersisa mengenai pendanaan riil."
        }
      ]
    }
  },
  "fr-c2-u2-bicara-rakit": {
    "headline": "Mengoreksi Kesalahan Artikel Dalam Idiom",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Kepadatan Prosa: Partisipial & Elipsis'.",
    "items": [
      {
        "symbol": "Les comptes une fois vérifiés, le trésorier signa sereinement le rapport annuel.",
        "reading": "/le kɔ̃t yn fwa/",
        "meaning": "Begitu pembukuan selesai diperiksa, bendahara menandatangani laporan tahunan dengan tenang.",
        "mnemonic": "Nomina m.pl + une fois + vérifiés.",
        "speakText": "Les comptes une fois vérifiés, le trésorier signa sereinement le rapport annuel.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "la séance levée",
        "reading": "/la se.ɑ̃s lə.ve/",
        "meaning": "begitu sidang resmi ditutup",
        "mnemonic": "Bentuk ringkas feminin tunggal untuk menandai momen tepat sesudah rapat berakhir.",
        "speakText": "la séance levée",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Chose promise, chose due : l’intégralité des données brutes est publiée en ligne.",
        "reading": "/ʃoz pʁɔ.miz ʃoz dy/",
        "meaning": "Janji diucap, janji ditepati: keseluruhan data mentah kini diterbitkan secara daring.",
        "mnemonic": "Elipsis pepatah baku -> Chose promise, chose due.",
        "speakText": "Chose promise, chose due : l’intégralité des données brutes est publiée en ligne.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "ceci posé",
        "reading": "/sə.si po.ze/",
        "meaning": "setelah dasar premis ini ditetapkan",
        "mnemonic": "Transisi dua kata amat bernilai saat beralih dari definisi dasar ke analisis kritik utama.",
        "speakText": "ceci posé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "toutes affaires cessantes",
        "reading": "/tut.za.fɛʁ sɛ.sɑ̃t/",
        "meaning": "dengan meninggalkan urusan lain segera",
        "mnemonic": "Ungkapan administratif dan hukum bernada mendesak penuh kewibawaan.",
        "speakText": "toutes affaires cessantes",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-002",
      "title": "Konstruksi Partisipial Absolut & Elipsis Sintaksis Elegan",
      "formula": "Le dossier une fois clos  •  Ceci posé  •  Tout espoir écarté  •  Sitôt dit, sitôt fait",
      "formulaReading": "/lə do.sje yn fwa klo/ • /sə.si po.ze/",
      "explanation": "Padatkan penjelasan latar atau transisi logis ke dalam frasa minimal tanpa kata penghubung dan tanpa verba bantu berulang agar tulisan setara esais atau kolumnis Prancis tingkat mahir.",
      "examples": [
        {
          "jp": "Le dossier une fois clos, l’ensemble de la délégation put enfin quitter la salle.",
          "reading": "/lə do.sje yn fwa klo/",
          "id": "Begitu berkas itu ditutup resmi, seluruh delegasi akhirnya dapat meninggalkan ruangan."
        },
        {
          "jp": "Ceci posé, deux interrogations majeures subsistent quant au financement réel.",
          "reading": "/sə.si po.ze/",
          "id": "Setelah premis ini ditetapkan, dua pertanyaan besar tetap tersisa mengenai pendanaan riil."
        }
      ]
    }
  },
  "fr-c2-u3-kosakata-dasar": {
    "headline": "Menyusun Syarat Tanpa Kata Si",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Inversi Syarat & Hipotesis Sastra C2' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "dût-elle renoncer",
        "reading": "/dy.tɛl ʁə.nɔ̃.se/",
        "meaning": "sekalipun dia (fm) harus melepaskan",
        "mnemonic": "Inversi konsesi sastra untuk subjek feminin tunggal ('cette ville / cette revue').",
        "speakText": "dût-elle renoncer",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "eussent-ils prévu",
        "reading": "/ys.til pʁe.vy/",
        "meaning": "andaikan dulu mereka memperkirakan",
        "mnemonic": "Pasangan jamak sastra dari 's’ils avaient prévu'; perhatikan ejaan '-ssent'.",
        "speakText": "eussent-ils prévu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "fût-il brillant",
        "reading": "/fy.til bʁi.jɑ̃/",
        "meaning": "sekalipun dia (atau ide) cemerlang",
        "mnemonic": "Konsesi tinggi di awal kalimat sebelum sifat ('Fût-il brillant, cet essai...').",
        "speakText": "fût-il brillant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Eussent-ils consulté les riverains à temps, les élus auraient évité ce conflit.",
        "reading": "/ys.til kɔ̃.syl.te/",
        "meaning": "Andaikan dulu mereka berkonsultasi dengan warga tepat waktu, para wakil rakyat tentu menghindari konflik ini.",
        "mnemonic": "Inversi syarat jamak -> Eussent-ils + participe.",
        "speakText": "Eussent-ils consulté les riverains à temps, les élus auraient évité ce conflit.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "serait-ce raisonnable",
        "reading": "/sə.ʁɛs ʁɛ.zɔ.nabl/",
        "meaning": "apakah kiranya masuk akal / bijaksana",
        "mnemonic": "Pertanyaan retoris elegan dalam presentasi C2 saat meragukan pilihan berisiko.",
        "speakText": "serait-ce raisonnable",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-003",
      "title": "Inversi Syarat & Hipotesis Sastra Tanpa Kata Si",
      "formula": "Dût-il y renoncer  •  Serait-ce vraiment utile ?  •  Eussent-ils prévu  •  Fût-il le premier",
      "formulaReading": "/dy.til i ʁə.nɔ̃.se/ • /y.sil pʁe.vy/",
      "explanation": "Nyatakan syarat teoretis tinggi, konsesi tegas, maupun pertanyaan retoris tanpa bergantung terus-menerus pada 'si' dan 'même si', ciri khas kefasihan puncak DALF C2.",
      "examples": [
        {
          "jp": "Fût-il soutenu par de grands mécènes, ce projet resterait vulnérable sans ancrage local.",
          "reading": "/fy.til su.tə.ny/",
          "id": "Sekalipun didukung oleh para donatur besar, proyek ini tetap rentan tanpa pijakan lokal."
        },
        {
          "jp": "Eussent-ils anticipé cette rupture d’approvisionnement, la crise aurait été contenue.",
          "reading": "/ys.til.zɑ̃.ti.si.pe/",
          "id": "Andaikan mereka telah mengantisipasi putusnya pasokan ini, krisis tentu terkendali."
        }
      ]
    }
  },
  "fr-c2-u3-kosakata-konteks": {
    "headline": "Menguasai Bentuk Jamak Eussent-ils",
    "subtitle": "Perluas kosakata 'Inversi Syarat & Hipotesis Sastra C2' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "fussent-elles minoritaires",
        "reading": "/fys.tɛl mi.nɔ.ʁi.tɛʁ/",
        "meaning": "sekalipun suara itu minoritas (fm pl)",
        "mnemonic": "Subjek feminin jamak seperti 'ces voix / ces opinions' wajib mengambil 'Fussent-elles'.",
        "speakText": "fussent-elles minoritaires",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "dussent-ils siéger",
        "reading": "/dys.til sje.ʒe/",
        "meaning": "sekalipun mereka harus bersidang",
        "mnemonic": "Bentuk jamak maskulin dari 'dût-il' saat menyatakan tekad menuntaskan tugas berat.",
        "speakText": "dussent-ils siéger",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "n’était-ce",
        "reading": "/ne.tɛs/",
        "meaning": "andaikan bukan karena (kini)",
        "mnemonic": "Padanan masa kini atau imperfek untuk 'n’eût été'; sering dipakai memuji peran krusial satu faktor.",
        "speakText": "n’était-ce",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cette revue défendra son indépendance, dût-elle accepter un tirage plus modeste.",
        "reading": "/dy.tɛl ak.sɛp.te/",
        "meaning": "Majalah ini akan membela kemandiriannya, sekalipun harus menerima jumlah cetak lebih sederhana.",
        "mnemonic": "Konsesi penuh tekad -> dût-elle + infinitif.",
        "speakText": "Cette revue défendra son indépendance, dût-elle accepter un tirage plus modeste.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "eût-on écouté",
        "reading": "/y.tɔ̃.ne.ku.te/",
        "meaning": "andaikan dulu kita mendengarkan",
        "mnemonic": "Inversi impersonal 'on' yang sangat halus dalam refleksi kebijakan publik yang terlewat.",
        "speakText": "eût-on écouté",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-003",
      "title": "Inversi Syarat & Hipotesis Sastra Tanpa Kata Si",
      "formula": "Dût-il y renoncer  •  Serait-ce vraiment utile ?  •  Eussent-ils prévu  •  Fût-il le premier",
      "formulaReading": "/dy.til i ʁə.nɔ̃.se/ • /y.sil pʁe.vy/",
      "explanation": "Nyatakan syarat teoretis tinggi, konsesi tegas, maupun pertanyaan retoris tanpa bergantung terus-menerus pada 'si' dan 'même si', ciri khas kefasihan puncak DALF C2.",
      "examples": [
        {
          "jp": "Fût-il soutenu par de grands mécènes, ce projet resterait vulnérable sans ancrage local.",
          "reading": "/fy.til su.tə.ny/",
          "id": "Sekalipun didukung oleh para donatur besar, proyek ini tetap rentan tanpa pijakan lokal."
        },
        {
          "jp": "Eussent-ils anticipé cette rupture d’approvisionnement, la crise aurait été contenue.",
          "reading": "/ys.til.zɑ̃.ti.si.pe/",
          "id": "Andaikan mereka telah mengantisipasi putusnya pasokan ini, krisis tentu terkendali."
        }
      ]
    }
  },
  "fr-c2-u3-pola-utama": {
    "headline": "Menyatakan Konsesi Penuh Tekad Dût-il",
    "subtitle": "Pahami rumus GP-FR-C2-003 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Fussent-elles issues de petites communes, ces initiatives inspirent désormais tout le pays.",
        "reading": "/fys.tɛl i.sy/",
        "meaning": "Sekalipun lahir dari desa-desa kecil, inisiatif ini kini menginspirasi seluruh negeri.",
        "mnemonic": "Konsesi jamak feminin -> Fussent-elles issues.",
        "speakText": "Fussent-elles issues de petites communes, ces initiatives inspirent désormais tout le pays.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Fût-il irréprochable sur la forme, ce plaidoyer manque encore d’exemples concrets.",
        "reading": "/fy.til i.ʁe.pʁɔ.ʃabl/",
        "meaning": "Sekalipun nyaris sempurna dari sisi gaya bahasa, pembelaan ini masih kekurangan contoh nyata.",
        "mnemonic": "Konsesi sifat sastra -> Fût-il + sifat.",
        "speakText": "Fût-il irréprochable sur la forme, ce plaidoyer manque encore d’exemples concrets.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "dût-elle renoncer",
        "reading": "/dy.tɛl ʁə.nɔ̃.se/",
        "meaning": "sekalipun dia (fm) harus melepaskan",
        "mnemonic": "Inversi konsesi sastra untuk subjek feminin tunggal ('cette ville / cette revue').",
        "speakText": "dût-elle renoncer",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "fût-il brillant",
        "reading": "/fy.til bʁi.jɑ̃/",
        "meaning": "sekalipun dia (atau ide) cemerlang",
        "mnemonic": "Konsesi tinggi di awal kalimat sebelum sifat ('Fût-il brillant, cet essai...').",
        "speakText": "fût-il brillant",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-003",
      "title": "Inversi Syarat & Hipotesis Sastra Tanpa Kata Si",
      "formula": "Dût-il y renoncer  •  Serait-ce vraiment utile ?  •  Eussent-ils prévu  •  Fût-il le premier",
      "formulaReading": "/dy.til i ʁə.nɔ̃.se/ • /y.sil pʁe.vy/",
      "explanation": "Nyatakan syarat teoretis tinggi, konsesi tegas, maupun pertanyaan retoris tanpa bergantung terus-menerus pada 'si' dan 'même si', ciri khas kefasihan puncak DALF C2.",
      "examples": [
        {
          "jp": "Fût-il soutenu par de grands mécènes, ce projet resterait vulnérable sans ancrage local.",
          "reading": "/fy.til su.tə.ny/",
          "id": "Sekalipun didukung oleh para donatur besar, proyek ini tetap rentan tanpa pijakan lokal."
        },
        {
          "jp": "Eussent-ils anticipé cette rupture d’approvisionnement, la crise aurait été contenue.",
          "reading": "/ys.til.zɑ̃.ti.si.pe/",
          "id": "Andaikan mereka telah mengantisipasi putusnya pasokan ini, krisis tentu terkendali."
        }
      ]
    }
  },
  "fr-c2-u3-pola-terapan": {
    "headline": "Menguji Premis Dengan Serait-ce",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-003 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Serait-ce vraiment prudent de confier toutes ces données sensibles à un tiers opaque ?",
        "reading": "/sə.ʁɛs vʁɛ.mɑ̃ pʁy.dɑ̃/",
        "meaning": "Apakah sungguh bijaksana mempercayakan seluruh data sensitif ini kepada pihak ketiga yang tertutup?",
        "mnemonic": "Uji kritis retoris -> Serait-ce + sifat + de...",
        "speakText": "Serait-ce vraiment prudent de confier toutes ces données sensibles à un tiers opaque ?",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Eût-on mesuré plus tôt le coût de l’inaction, le choix budgétaire eût été clair.",
        "reading": "/y.tɔ̃ mə.zy.ʁe/",
        "meaning": "Andaikan dulu biaya akibat diam saja diukur lebih awal, pilihan anggaran tentu sudah jelas.",
        "mnemonic": "Pasangan klasik kedua sisi -> Eût-on... eût été...",
        "speakText": "Eût-on mesuré plus tôt le coût de l’inaction, le choix budgétaire eût été clair.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "eussent-ils prévu",
        "reading": "/ys.til pʁe.vy/",
        "meaning": "andaikan dulu mereka memperkirakan",
        "mnemonic": "Pasangan jamak sastra dari 's’ils avaient prévu'; perhatikan ejaan '-ssent'.",
        "speakText": "eussent-ils prévu",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "dussent-ils siéger",
        "reading": "/dys.til sje.ʒe/",
        "meaning": "sekalipun mereka harus bersidang",
        "mnemonic": "Bentuk jamak maskulin dari 'dût-il' saat menyatakan tekad menuntaskan tugas berat.",
        "speakText": "dussent-ils siéger",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-003",
      "title": "Inversi Syarat & Hipotesis Sastra Tanpa Kata Si",
      "formula": "Dût-il y renoncer  •  Serait-ce vraiment utile ?  •  Eussent-ils prévu  •  Fût-il le premier",
      "formulaReading": "/dy.til i ʁə.nɔ̃.se/ • /y.sil pʁe.vy/",
      "explanation": "Nyatakan syarat teoretis tinggi, konsesi tegas, maupun pertanyaan retoris tanpa bergantung terus-menerus pada 'si' dan 'même si', ciri khas kefasihan puncak DALF C2.",
      "examples": [
        {
          "jp": "Fût-il soutenu par de grands mécènes, ce projet resterait vulnérable sans ancrage local.",
          "reading": "/fy.til su.tə.ny/",
          "id": "Sekalipun didukung oleh para donatur besar, proyek ini tetap rentan tanpa pijakan lokal."
        },
        {
          "jp": "Eussent-ils anticipé cette rupture d’approvisionnement, la crise aurait été contenue.",
          "reading": "/ys.til.zɑ̃.ti.si.pe/",
          "id": "Andaikan mereka telah mengantisipasi putusnya pasokan ini, krisis tentu terkendali."
        }
      ]
    }
  },
  "fr-c2-u3-dengar-baca": {
    "headline": "Menghindari Tertukar Fut Dengan Fût",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Eussent-ils consulté les riverains à temps, les élus auraient évité ce conflit.",
        "reading": "/ys.til kɔ̃.syl.te/",
        "meaning": "Andaikan dulu mereka berkonsultasi dengan warga tepat waktu, para wakil rakyat tentu menghindari konflik ini.",
        "mnemonic": "Inversi syarat jamak -> Eussent-ils + participe.",
        "speakText": "Eussent-ils consulté les riverains à temps, les élus auraient évité ce conflit.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "fût-il brillant",
        "reading": "/fy.til bʁi.jɑ̃/",
        "meaning": "sekalipun dia (atau ide) cemerlang",
        "mnemonic": "Konsesi tinggi di awal kalimat sebelum sifat ('Fût-il brillant, cet essai...').",
        "speakText": "fût-il brillant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "fussent-elles minoritaires",
        "reading": "/fys.tɛl mi.nɔ.ʁi.tɛʁ/",
        "meaning": "sekalipun suara itu minoritas (fm pl)",
        "mnemonic": "Subjek feminin jamak seperti 'ces voix / ces opinions' wajib mengambil 'Fussent-elles'.",
        "speakText": "fussent-elles minoritaires",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "eussent-ils prévu",
        "reading": "/ys.til pʁe.vy/",
        "meaning": "andaikan dulu mereka memperkirakan",
        "mnemonic": "Pasangan jamak sastra dari 's’ils avaient prévu'; perhatikan ejaan '-ssent'.",
        "speakText": "eussent-ils prévu",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "eût-on écouté",
        "reading": "/y.tɔ̃.ne.ku.te/",
        "meaning": "andaikan dulu kita mendengarkan",
        "mnemonic": "Inversi impersonal 'on' yang sangat halus dalam refleksi kebijakan publik yang terlewat.",
        "speakText": "eût-on écouté",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-003",
      "title": "Inversi Syarat & Hipotesis Sastra Tanpa Kata Si",
      "formula": "Dût-il y renoncer  •  Serait-ce vraiment utile ?  •  Eussent-ils prévu  •  Fût-il le premier",
      "formulaReading": "/dy.til i ʁə.nɔ̃.se/ • /y.sil pʁe.vy/",
      "explanation": "Nyatakan syarat teoretis tinggi, konsesi tegas, maupun pertanyaan retoris tanpa bergantung terus-menerus pada 'si' dan 'même si', ciri khas kefasihan puncak DALF C2.",
      "examples": [
        {
          "jp": "Fût-il soutenu par de grands mécènes, ce projet resterait vulnérable sans ancrage local.",
          "reading": "/fy.til su.tə.ny/",
          "id": "Sekalipun didukung oleh para donatur besar, proyek ini tetap rentan tanpa pijakan lokal."
        },
        {
          "jp": "Eussent-ils anticipé cette rupture d’approvisionnement, la crise aurait été contenue.",
          "reading": "/ys.til.zɑ̃.ti.si.pe/",
          "id": "Andaikan mereka telah mengantisipasi putusnya pasokan ini, krisis tentu terkendali."
        }
      ]
    }
  },
  "fr-c2-u3-bicara-rakit": {
    "headline": "Menulis Kalimat Pengandaian Pasif Sastra",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Inversi Syarat & Hipotesis Sastra C2'.",
    "items": [
      {
        "symbol": "Eussent-ils consulté les riverains à temps, les élus auraient évité ce conflit.",
        "reading": "/ys.til kɔ̃.syl.te/",
        "meaning": "Andaikan dulu mereka berkonsultasi dengan warga tepat waktu, para wakil rakyat tentu menghindari konflik ini.",
        "mnemonic": "Inversi syarat jamak -> Eussent-ils + participe.",
        "speakText": "Eussent-ils consulté les riverains à temps, les élus auraient évité ce conflit.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "serait-ce raisonnable",
        "reading": "/sə.ʁɛs ʁɛ.zɔ.nabl/",
        "meaning": "apakah kiranya masuk akal / bijaksana",
        "mnemonic": "Pertanyaan retoris elegan dalam presentasi C2 saat meragukan pilihan berisiko.",
        "speakText": "serait-ce raisonnable",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Eût-on mesuré plus tôt le coût de l’inaction, le choix budgétaire eût été clair.",
        "reading": "/y.tɔ̃ mə.zy.ʁe/",
        "meaning": "Andaikan dulu biaya akibat diam saja diukur lebih awal, pilihan anggaran tentu sudah jelas.",
        "mnemonic": "Pasangan klasik kedua sisi -> Eût-on... eût été...",
        "speakText": "Eût-on mesuré plus tôt le coût de l’inaction, le choix budgétaire eût été clair.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "dût-elle renoncer",
        "reading": "/dy.tɛl ʁə.nɔ̃.se/",
        "meaning": "sekalipun dia (fm) harus melepaskan",
        "mnemonic": "Inversi konsesi sastra untuk subjek feminin tunggal ('cette ville / cette revue').",
        "speakText": "dût-elle renoncer",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "n’était-ce",
        "reading": "/ne.tɛs/",
        "meaning": "andaikan bukan karena (kini)",
        "mnemonic": "Padanan masa kini atau imperfek untuk 'n’eût été'; sering dipakai memuji peran krusial satu faktor.",
        "speakText": "n’était-ce",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-003",
      "title": "Inversi Syarat & Hipotesis Sastra Tanpa Kata Si",
      "formula": "Dût-il y renoncer  •  Serait-ce vraiment utile ?  •  Eussent-ils prévu  •  Fût-il le premier",
      "formulaReading": "/dy.til i ʁə.nɔ̃.se/ • /y.sil pʁe.vy/",
      "explanation": "Nyatakan syarat teoretis tinggi, konsesi tegas, maupun pertanyaan retoris tanpa bergantung terus-menerus pada 'si' dan 'même si', ciri khas kefasihan puncak DALF C2.",
      "examples": [
        {
          "jp": "Fût-il soutenu par de grands mécènes, ce projet resterait vulnérable sans ancrage local.",
          "reading": "/fy.til su.tə.ny/",
          "id": "Sekalipun didukung oleh para donatur besar, proyek ini tetap rentan tanpa pijakan lokal."
        },
        {
          "jp": "Eussent-ils anticipé cette rupture d’approvisionnement, la crise aurait été contenue.",
          "reading": "/ys.til.zɑ̃.ti.si.pe/",
          "id": "Andaikan mereka telah mengantisipasi putusnya pasokan ini, krisis tentu terkendali."
        }
      ]
    }
  },
  "fr-c2-u4-kosakata-dasar": {
    "headline": "Membedakan Bersih Dari Milik Sendiri",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Makna Kritis Posisi Kata Sifat C2' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "son propre bureau",
        "reading": "/sɔ̃ pʁɔpʁ by.ʁo/",
        "meaning": "ruang kerjanya sendiri (milik pribadi)",
        "mnemonic": "'propre' sebelum nomina bermakna kepemilikan eksklusif pribadi, BUKAN bersih!",
        "speakText": "son propre bureau",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un bureau propre",
        "reading": "/œ̃ by.ʁo pʁɔpʁ/",
        "meaning": "meja/ruang kerja yang bersih rapi",
        "mnemonic": "Begitu pindah ke belakang nomina, 'propre' langsung kembali ke arti fisik 'bersih/higienis'.",
        "speakText": "un bureau propre",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un grand savant",
        "reading": "/œ̃ ɡʁɑ̃ sa.vɑ̃/",
        "meaning": "seorang ilmuwan besar / terkemuka",
        "mnemonic": "'grand' di depan profesi memuji keagungan karya dan prestasi moral, bukan tinggi badan!",
        "speakText": "un grand savant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Chaque chercheuse aspire à gérer librement son propre programme de recherche.",
        "reading": "/sɔ̃ pʁɔpʁ pʁɔ.ɡʁam/",
        "meaning": "Setiap peneliti bercita-cita mengelola secara bebas program penelitiannya sendiri.",
        "mnemonic": "'propre' di depan nomina = milik sendiri.",
        "speakText": "Chaque chercheuse aspire à gérer librement son propre programme de recherche.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un ancien premier ministre",
        "reading": "/œ̃.nɑ̃.sjɛ̃/",
        "meaning": "seorang mantan perdana menteri",
        "mnemonic": "'ancien' mendahului jabatan menandai status terdahulu/bekas ('mantan').",
        "speakText": "un ancien premier ministre",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-004",
      "title": "Makna Kritis di Balik Posisi Kata Sifat (Sebelum vs Sesudah)",
      "formula": "un grand homme ≠ un homme grand  •  ma propre maison ≠ une maison propre  •  un ancien ministre",
      "formulaReading": "/œ̃ ɡʁɑ̃.tɔm/ • /ma pʁɔpʁ mɛ.zɔ̃/ • /yn mɛ.zɔ̃ pʁɔpʁ/",
      "explanation": "Pada level penguasaan C2, menggeser posisi kata sifat yang sama antara sebelum dan sesudah kata benda mengubah arti secara drastis antara makna kiasan/subjektif dan makna fisik/harfiah.",
      "examples": [
        {
          "jp": "Cet écrivain modeste mène une vie discrète dans une maison propre mais sans luxe.",
          "reading": "/yn mɛ.zɔ̃ pʁɔpʁ/",
          "id": "Penulis sederhana ini menjalani hidup tenang di sebuah rumah yang bersih namun tanpa kemewahan."
        },
        {
          "jp": "Chacun souhaite désormais disposer de son propre espace pour travailler sereinement.",
          "reading": "/sɔ̃ pʁɔpʁ ɛs.pas/",
          "id": "Setiap orang kini ingin memiliki ruangnya sendiri agar bekerja tenang."
        }
      ]
    }
  },
  "fr-c2-u4-kosakata-konteks": {
    "headline": "Memisahkan Sastrawan Agung vs Bertubuh Tinggi",
    "subtitle": "Perluas kosakata 'Makna Kritis Posisi Kata Sifat C2' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "un succès certain",
        "reading": "/œ̃ syk.sɛ sɛʁ.tɛ̃/",
        "meaning": "keberhasilan yang pasti terjamin",
        "mnemonic": "'certain' di belakang nomina berarti kepastian tak terbantahkan (= positif mutlak!).",
        "speakText": "un succès certain",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un certain succès",
        "reading": "/œ̃ sɛʁ.tɛ̃ syk.sɛ/",
        "meaning": "keberhasilan yang cukup lumayan",
        "mnemonic": "Di depan nomina, 'certain' melunakkan makna menjadi 'sejumlah / lumayan / cukup terasa'.",
        "speakText": "un certain succès",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "une curieuse coïncidence",
        "reading": "/ky.ʁjøz kɔ.ɛ̃.si.dɑ̃s/",
        "meaning": "suatu kebetulan yang janggal / aneh",
        "mnemonic": "'curieux' di depan nomina berubah menjadi aneh/mengusik tanda tanya, bukan 'ingin tahu'!",
        "speakText": "une curieuse coïncidence",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Voici une chapelle ancienne restaurée avec soin par des artisans locaux.",
        "reading": "/yn ʃa.pɛl ɑ̃.sjɛn/",
        "meaning": "Inilah kapel kuno yang direstorasi penuh ketelitian oleh perajin setempat.",
        "mnemonic": "'ancien' di belakang benda = kuno / tua usianya.",
        "speakText": "Voici une chapelle ancienne restaurée avec soin par des artisans locaux.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une pauvre excuse",
        "reading": "/yn povʁ ɛks.kyz/",
        "meaning": "alasan dalih yang lemah / menyedihkan",
        "mnemonic": "'pauvre' sebelum nomina mengungkapkan rasa kasihan atau ketidaklayakan menyedihkan, bukan kemiskinan materi.",
        "speakText": "une pauvre excuse",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-004",
      "title": "Makna Kritis di Balik Posisi Kata Sifat (Sebelum vs Sesudah)",
      "formula": "un grand homme ≠ un homme grand  •  ma propre maison ≠ une maison propre  •  un ancien ministre",
      "formulaReading": "/œ̃ ɡʁɑ̃.tɔm/ • /ma pʁɔpʁ mɛ.zɔ̃/ • /yn mɛ.zɔ̃ pʁɔpʁ/",
      "explanation": "Pada level penguasaan C2, menggeser posisi kata sifat yang sama antara sebelum dan sesudah kata benda mengubah arti secara drastis antara makna kiasan/subjektif dan makna fisik/harfiah.",
      "examples": [
        {
          "jp": "Cet écrivain modeste mène une vie discrète dans une maison propre mais sans luxe.",
          "reading": "/yn mɛ.zɔ̃ pʁɔpʁ/",
          "id": "Penulis sederhana ini menjalani hidup tenang di sebuah rumah yang bersih namun tanpa kemewahan."
        },
        {
          "jp": "Chacun souhaite désormais disposer de son propre espace pour travailler sereinement.",
          "reading": "/sɔ̃ pʁɔpʁ ɛs.pas/",
          "id": "Setiap orang kini ingin memiliki ruangnya sendiri agar bekerja tenang."
        }
      ]
    }
  },
  "fr-c2-u4-pola-utama": {
    "headline": "Mengenal Mantan Pejabat vs Gedung Kuno",
    "subtitle": "Pahami rumus GP-FR-C2-004 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Sous une apparence modeste, cet artisan reste pourtant un grand maître du vitrail.",
        "reading": "/œ̃ ɡʁɑ̃ mɛtʁ/",
        "meaning": "Di balik penampilan bersahaja, perajin ini tetap merupakan empu besar seni kaca patri.",
        "mnemonic": "Nilai keagungan / reputasi -> grand sebelum nomina.",
        "speakText": "Sous une apparence modeste, cet artisan reste pourtant un grand maître du vitrail.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Pour un laboratoire débutant, cette découverte assure déjà une certaine notoriété.",
        "reading": "/yn sɛʁ.tɛn nɔ.tɔ.ʁje.te/",
        "meaning": "Bagi sebuah laboratorium rintisan, temuan ini sudah memberi pengakuan publik yang cukup lumayan.",
        "mnemonic": "'certain' di depan nomina = cukup lumayan.",
        "speakText": "Pour un laboratoire débutant, cette découverte assure déjà une certaine notoriété.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "son propre bureau",
        "reading": "/sɔ̃ pʁɔpʁ by.ʁo/",
        "meaning": "ruang kerjanya sendiri (milik pribadi)",
        "mnemonic": "'propre' sebelum nomina bermakna kepemilikan eksklusif pribadi, BUKAN bersih!",
        "speakText": "son propre bureau",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "un grand savant",
        "reading": "/œ̃ ɡʁɑ̃ sa.vɑ̃/",
        "meaning": "seorang ilmuwan besar / terkemuka",
        "mnemonic": "'grand' di depan profesi memuji keagungan karya dan prestasi moral, bukan tinggi badan!",
        "speakText": "un grand savant",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-004",
      "title": "Makna Kritis di Balik Posisi Kata Sifat (Sebelum vs Sesudah)",
      "formula": "un grand homme ≠ un homme grand  •  ma propre maison ≠ une maison propre  •  un ancien ministre",
      "formulaReading": "/œ̃ ɡʁɑ̃.tɔm/ • /ma pʁɔpʁ mɛ.zɔ̃/ • /yn mɛ.zɔ̃ pʁɔpʁ/",
      "explanation": "Pada level penguasaan C2, menggeser posisi kata sifat yang sama antara sebelum dan sesudah kata benda mengubah arti secara drastis antara makna kiasan/subjektif dan makna fisik/harfiah.",
      "examples": [
        {
          "jp": "Cet écrivain modeste mène une vie discrète dans une maison propre mais sans luxe.",
          "reading": "/yn mɛ.zɔ̃ pʁɔpʁ/",
          "id": "Penulis sederhana ini menjalani hidup tenang di sebuah rumah yang bersih namun tanpa kemewahan."
        },
        {
          "jp": "Chacun souhaite désormais disposer de son propre espace pour travailler sereinement.",
          "reading": "/sɔ̃ pʁɔpʁ ɛs.pas/",
          "id": "Setiap orang kini ingin memiliki ruangnya sendiri agar bekerja tenang."
        }
      ]
    }
  },
  "fr-c2-u4-pola-terapan": {
    "headline": "Menafsirkan Pasti vs Kadar Lumayan",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-004 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Face au danger soudain, cet employé brave a aussitôt guidé tous les visiteurs.",
        "reading": "/sɛ.tɑ̃.plwa.je bʁav/",
        "meaning": "Menghadapi bahaya mendadak, pegawai yang pemberani itu langsung menuntun semua pengunjung.",
        "mnemonic": "'brave' di belakang = gagah berani.",
        "speakText": "Face au danger soudain, cet employé brave a aussitôt guidé tous les visiteurs.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Au terme de vingt ans d’expériences, ce savant a trouvé le seul remède efficace.",
        "reading": "/lə sœl ʁə.mɛd/",
        "meaning": "Setelah dua puluh tahun percobaan, ilmuwan itu menemukan satu-satunya obat yang manjur.",
        "mnemonic": "'seul' sebelum nomina = satu-satunya.",
        "speakText": "Au terme de vingt ans d’expériences, ce savant a trouvé le seul remède efficace.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "un bureau propre",
        "reading": "/œ̃ by.ʁo pʁɔpʁ/",
        "meaning": "meja/ruang kerja yang bersih rapi",
        "mnemonic": "Begitu pindah ke belakang nomina, 'propre' langsung kembali ke arti fisik 'bersih/higienis'.",
        "speakText": "un bureau propre",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un certain succès",
        "reading": "/œ̃ sɛʁ.tɛ̃ syk.sɛ/",
        "meaning": "keberhasilan yang cukup lumayan",
        "mnemonic": "Di depan nomina, 'certain' melunakkan makna menjadi 'sejumlah / lumayan / cukup terasa'.",
        "speakText": "un certain succès",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-004",
      "title": "Makna Kritis di Balik Posisi Kata Sifat (Sebelum vs Sesudah)",
      "formula": "un grand homme ≠ un homme grand  •  ma propre maison ≠ une maison propre  •  un ancien ministre",
      "formulaReading": "/œ̃ ɡʁɑ̃.tɔm/ • /ma pʁɔpʁ mɛ.zɔ̃/ • /yn mɛ.zɔ̃ pʁɔpʁ/",
      "explanation": "Pada level penguasaan C2, menggeser posisi kata sifat yang sama antara sebelum dan sesudah kata benda mengubah arti secara drastis antara makna kiasan/subjektif dan makna fisik/harfiah.",
      "examples": [
        {
          "jp": "Cet écrivain modeste mène une vie discrète dans une maison propre mais sans luxe.",
          "reading": "/yn mɛ.zɔ̃ pʁɔpʁ/",
          "id": "Penulis sederhana ini menjalani hidup tenang di sebuah rumah yang bersih namun tanpa kemewahan."
        },
        {
          "jp": "Chacun souhaite désormais disposer de son propre espace pour travailler sereinement.",
          "reading": "/sɔ̃ pʁɔpʁ ɛs.pas/",
          "id": "Setiap orang kini ingin memiliki ruangnya sendiri agar bekerja tenang."
        }
      ]
    }
  },
  "fr-c2-u4-dengar-baca": {
    "headline": "Membedakan Malang Dari Kurang Mampu",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Chaque chercheuse aspire à gérer librement son propre programme de recherche.",
        "reading": "/sɔ̃ pʁɔpʁ pʁɔ.ɡʁam/",
        "meaning": "Setiap peneliti bercita-cita mengelola secara bebas program penelitiannya sendiri.",
        "mnemonic": "'propre' di depan nomina = milik sendiri.",
        "speakText": "Chaque chercheuse aspire à gérer librement son propre programme de recherche.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un grand savant",
        "reading": "/œ̃ ɡʁɑ̃ sa.vɑ̃/",
        "meaning": "seorang ilmuwan besar / terkemuka",
        "mnemonic": "'grand' di depan profesi memuji keagungan karya dan prestasi moral, bukan tinggi badan!",
        "speakText": "un grand savant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "un succès certain",
        "reading": "/œ̃ syk.sɛ sɛʁ.tɛ̃/",
        "meaning": "keberhasilan yang pasti terjamin",
        "mnemonic": "'certain' di belakang nomina berarti kepastian tak terbantahkan (= positif mutlak!).",
        "speakText": "un succès certain",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "un bureau propre",
        "reading": "/œ̃ by.ʁo pʁɔpʁ/",
        "meaning": "meja/ruang kerja yang bersih rapi",
        "mnemonic": "Begitu pindah ke belakang nomina, 'propre' langsung kembali ke arti fisik 'bersih/higienis'.",
        "speakText": "un bureau propre",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une pauvre excuse",
        "reading": "/yn povʁ ɛks.kyz/",
        "meaning": "alasan dalih yang lemah / menyedihkan",
        "mnemonic": "'pauvre' sebelum nomina mengungkapkan rasa kasihan atau ketidaklayakan menyedihkan, bukan kemiskinan materi.",
        "speakText": "une pauvre excuse",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-004",
      "title": "Makna Kritis di Balik Posisi Kata Sifat (Sebelum vs Sesudah)",
      "formula": "un grand homme ≠ un homme grand  •  ma propre maison ≠ une maison propre  •  un ancien ministre",
      "formulaReading": "/œ̃ ɡʁɑ̃.tɔm/ • /ma pʁɔpʁ mɛ.zɔ̃/ • /yn mɛ.zɔ̃ pʁɔpʁ/",
      "explanation": "Pada level penguasaan C2, menggeser posisi kata sifat yang sama antara sebelum dan sesudah kata benda mengubah arti secara drastis antara makna kiasan/subjektif dan makna fisik/harfiah.",
      "examples": [
        {
          "jp": "Cet écrivain modeste mène une vie discrète dans une maison propre mais sans luxe.",
          "reading": "/yn mɛ.zɔ̃ pʁɔpʁ/",
          "id": "Penulis sederhana ini menjalani hidup tenang di sebuah rumah yang bersih namun tanpa kemewahan."
        },
        {
          "jp": "Chacun souhaite désormais disposer de son propre espace pour travailler sereinement.",
          "reading": "/sɔ̃ pʁɔpʁ ɛs.pas/",
          "id": "Setiap orang kini ingin memiliki ruangnya sendiri agar bekerja tenang."
        }
      ]
    }
  },
  "fr-c2-u4-bicara-rakit": {
    "headline": "Menghindari Salah Arti Kata Sifat Unik",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Makna Kritis Posisi Kata Sifat C2'.",
    "items": [
      {
        "symbol": "Chaque chercheuse aspire à gérer librement son propre programme de recherche.",
        "reading": "/sɔ̃ pʁɔpʁ pʁɔ.ɡʁam/",
        "meaning": "Setiap peneliti bercita-cita mengelola secara bebas program penelitiannya sendiri.",
        "mnemonic": "'propre' di depan nomina = milik sendiri.",
        "speakText": "Chaque chercheuse aspire à gérer librement son propre programme de recherche.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "un ancien premier ministre",
        "reading": "/œ̃.nɑ̃.sjɛ̃/",
        "meaning": "seorang mantan perdana menteri",
        "mnemonic": "'ancien' mendahului jabatan menandai status terdahulu/bekas ('mantan').",
        "speakText": "un ancien premier ministre",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Au terme de vingt ans d’expériences, ce savant a trouvé le seul remède efficace.",
        "reading": "/lə sœl ʁə.mɛd/",
        "meaning": "Setelah dua puluh tahun percobaan, ilmuwan itu menemukan satu-satunya obat yang manjur.",
        "mnemonic": "'seul' sebelum nomina = satu-satunya.",
        "speakText": "Au terme de vingt ans d’expériences, ce savant a trouvé le seul remède efficace.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "son propre bureau",
        "reading": "/sɔ̃ pʁɔpʁ by.ʁo/",
        "meaning": "ruang kerjanya sendiri (milik pribadi)",
        "mnemonic": "'propre' sebelum nomina bermakna kepemilikan eksklusif pribadi, BUKAN bersih!",
        "speakText": "son propre bureau",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "une curieuse coïncidence",
        "reading": "/ky.ʁjøz kɔ.ɛ̃.si.dɑ̃s/",
        "meaning": "suatu kebetulan yang janggal / aneh",
        "mnemonic": "'curieux' di depan nomina berubah menjadi aneh/mengusik tanda tanya, bukan 'ingin tahu'!",
        "speakText": "une curieuse coïncidence",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-004",
      "title": "Makna Kritis di Balik Posisi Kata Sifat (Sebelum vs Sesudah)",
      "formula": "un grand homme ≠ un homme grand  •  ma propre maison ≠ une maison propre  •  un ancien ministre",
      "formulaReading": "/œ̃ ɡʁɑ̃.tɔm/ • /ma pʁɔpʁ mɛ.zɔ̃/ • /yn mɛ.zɔ̃ pʁɔpʁ/",
      "explanation": "Pada level penguasaan C2, menggeser posisi kata sifat yang sama antara sebelum dan sesudah kata benda mengubah arti secara drastis antara makna kiasan/subjektif dan makna fisik/harfiah.",
      "examples": [
        {
          "jp": "Cet écrivain modeste mène une vie discrète dans une maison propre mais sans luxe.",
          "reading": "/yn mɛ.zɔ̃ pʁɔpʁ/",
          "id": "Penulis sederhana ini menjalani hidup tenang di sebuah rumah yang bersih namun tanpa kemewahan."
        },
        {
          "jp": "Chacun souhaite désormais disposer de son propre espace pour travailler sereinement.",
          "reading": "/sɔ̃ pʁɔpʁ ɛs.pas/",
          "id": "Setiap orang kini ingin memiliki ruangnya sendiri agar bekerja tenang."
        }
      ]
    }
  },
  "fr-c2-u5-kosakata-dasar": {
    "headline": "Mengenal Penanda Gaya Tanpa Arti Negatif",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Ne Explétif & Litote Gaya Akademis' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "qu’on ne le croyait",
        "reading": "/kɔ̃ nə lə kʁwa.jɛ/",
        "meaning": "daripada yang semula disangka",
        "mnemonic": "Meskipun ada 'ne', kalimatnya 100% positif! Ia sekadar penanda pembanding tinggi.",
        "speakText": "qu’on ne le croyait",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "avant qu’il ne soit",
        "reading": "/a.vɑ̃ kil nə swa/",
        "meaning": "sebelum terlambat / menjadi...",
        "mnemonic": "Sesudah 'avant que' bernada peringatan mendesak, 'ne explétif' sering menyertai subjonctif.",
        "speakText": "avant qu’il ne soit",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "n’est pas sans mérite",
        "reading": "/nɛ pɑ sɑ̃ me.ʁit/",
        "meaning": "sungguh memiliki nilai unggul (litote)",
        "mnemonic": "Dua bentuk sangkal ('n’est pas' + 'sans') bersatu menyampaikan pujian tinggi yang kalem.",
        "speakText": "n’est pas sans mérite",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce dossier s’est avéré bien plus complexe qu’on ne l’avait imaginé au départ.",
        "reading": "/kɔ̃ nə la.vɛ/",
        "meaning": "Berkas ini ternyata terbukti jauh lebih rumit daripada yang dibayangkan di awal.",
        "mnemonic": "Pembanding halus -> qu’on ne l’avait...",
        "speakText": "Ce dossier s’est avéré bien plus complexe qu’on ne l’avait imaginé au départ.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "de peur qu’elle ne perde",
        "reading": "/də pœʁ kɛl nə pɛʁd/",
        "meaning": "khawatir jangan sampai ia kehilangan",
        "mnemonic": "Verba dan konjungsi kekhawatiran memanggil 'ne explétif' sebelum subjonctif positif.",
        "speakText": "de peur qu’elle ne perde",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-005",
      "title": "Kehalusan Ne Explétif & Seni Litote Gaya Akademis",
      "formula": "Je crains qu’il ne ... •  Avant qu’il ne soit tard  •  Il s’en faut de peu qu’il ne  •  Ce n’est point négligeable",
      "formulaReading": "/a.vɑ̃ kil nə swa taʁ/ • /sə nɛ pɑ sɑ̃ ʁɛ.zɔ̃/",
      "explanation": "Pahami sepenuhnya fungsi elegan 'ne explétif' yang tidak menyangkal makna di balik ungkapan cemas, larangan waktu, serta perbandingan, dan kuasai litote untuk menyatakan pujian atau kritik tajam secara merendah.",
      "examples": [
        {
          "jp": "Il convient d’agir avant que la situation ne se dégrade irrémédiablement.",
          "reading": "/a.vɑ̃ kɛl nə sə de.ɡʁad/",
          "id": "Sudah selayaknya bertindak sebelum keadaan memburuk tanpa bisa diperbaiki lagi."
        },
        {
          "jp": "Ce progrès méthodologique n’est point négligeable dans un domaine aussi complexe.",
          "reading": "/nɛ pwɛ̃ ne.ɡli.ʒabl/",
          "id": "Kemajuan metodologis ini sama sekali tidak dapat diremehkan (sangat berarti!) di bidang serumit ini."
        }
      ]
    }
  },
  "fr-c2-u5-kosakata-konteks": {
    "headline": "Memasang Ne Pada Perbandingan Positif",
    "subtitle": "Perluas kosakata 'Ne Explétif & Litote Gaya Akademis' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "non sans raison",
        "reading": "/nɔ̃ sɑ̃ ʁɛ.zɔ̃/",
        "meaning": "dan memang sangat beralasan",
        "mnemonic": "Litote ringkas di akhir kalimat yang mengukuhkan validitas kekhawatiran atau kritik warga.",
        "speakText": "non sans raison",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "n’est point anodin",
        "reading": "/nɛ pwɛ̃.ta.nɔ.dɛ̃/",
        "meaning": "sama sekali bukan hal sepele / disengaja",
        "mnemonic": "'point' menggantikan 'pas' sebagai penguat ragam tinggi yang menonjolkan kesengajaan pilihan.",
        "speakText": "n’est point anodin",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il s’en faut de peu",
        "reading": "/il sɑ̃ fo də pø/",
        "meaning": "nyaris saja / kurang sedikit lagi",
        "mnemonic": "Jika disusul 'que ... ne', maknanya nyaris hampir saja terjadi peristiwa penting tersebut.",
        "speakText": "il s’en faut de peu",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je redoute sincèrement que cette mesure tardive ne suffise plus à rassurer les usagers.",
        "reading": "/nə sy.fiz ply/",
        "meaning": "Saya sangat khawatir kebijakan yang terlambat ini tak cukup lagi menenangkan para pengguna.",
        "mnemonic": "Setelah 'redouter que' -> subjonctif 'ne suffise plus'.",
        "speakText": "Je redoute sincèrement que cette mesure tardive ne suffise plus à rassurer les usagers.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ne souffre guère",
        "reading": "/nə sufʁ ɡɛʁ/",
        "meaning": "nyaris tidak menoleransi / tak mengenal",
        "mnemonic": "'ne ... guère' berarti hampir tidak / sedikit sekali, memberi nada tepat di tulisan ilmiah.",
        "speakText": "ne souffre guère",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-005",
      "title": "Kehalusan Ne Explétif & Seni Litote Gaya Akademis",
      "formula": "Je crains qu’il ne ... •  Avant qu’il ne soit tard  •  Il s’en faut de peu qu’il ne  •  Ce n’est point négligeable",
      "formulaReading": "/a.vɑ̃ kil nə swa taʁ/ • /sə nɛ pɑ sɑ̃ ʁɛ.zɔ̃/",
      "explanation": "Pahami sepenuhnya fungsi elegan 'ne explétif' yang tidak menyangkal makna di balik ungkapan cemas, larangan waktu, serta perbandingan, dan kuasai litote untuk menyatakan pujian atau kritik tajam secara merendah.",
      "examples": [
        {
          "jp": "Il convient d’agir avant que la situation ne se dégrade irrémédiablement.",
          "reading": "/a.vɑ̃ kɛl nə sə de.ɡʁad/",
          "id": "Sudah selayaknya bertindak sebelum keadaan memburuk tanpa bisa diperbaiki lagi."
        },
        {
          "jp": "Ce progrès méthodologique n’est point négligeable dans un domaine aussi complexe.",
          "reading": "/nɛ pwɛ̃ ne.ɡli.ʒabl/",
          "id": "Kemajuan metodologis ini sama sekali tidak dapat diremehkan (sangat berarti!) di bidang serumit ini."
        }
      ]
    }
  },
  "fr-c2-u5-pola-utama": {
    "headline": "Memahami Pujian Terukur Gaya Litote",
    "subtitle": "Pahami rumus GP-FR-C2-005 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Cette nouvelle synthèse n’est nullement dénuée d’intérêt pour les jeunes chercheurs.",
        "reading": "/nɛ nyl.mɑ̃ de.nɥe/",
        "meaning": "Sintesis baru ini sama sekali bukan tanpa nilai guna bagi para peneliti muda.",
        "mnemonic": "Litote pengakuan positif -> n’est nullement dénuée de...",
        "speakText": "Cette nouvelle synthèse n’est nullement dénuée d’intérêt pour les jeunes chercheurs.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Agissons sans délai avant que l’érosion des berges ne devienne irréversible.",
        "reading": "/nə də.vjɛn/",
        "meaning": "Mari bertindak tanpa menunda sebelum pengikisan tepi sungai menjadi tak terpulihkan.",
        "mnemonic": "Pencegahan waktu -> avant que ... ne + subjonctif.",
        "speakText": "Agissons sans délai avant que l’érosion des berges ne devienne irréversible.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "qu’on ne le croyait",
        "reading": "/kɔ̃ nə lə kʁwa.jɛ/",
        "meaning": "daripada yang semula disangka",
        "mnemonic": "Meskipun ada 'ne', kalimatnya 100% positif! Ia sekadar penanda pembanding tinggi.",
        "speakText": "qu’on ne le croyait",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "n’est pas sans mérite",
        "reading": "/nɛ pɑ sɑ̃ me.ʁit/",
        "meaning": "sungguh memiliki nilai unggul (litote)",
        "mnemonic": "Dua bentuk sangkal ('n’est pas' + 'sans') bersatu menyampaikan pujian tinggi yang kalem.",
        "speakText": "n’est pas sans mérite",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-005",
      "title": "Kehalusan Ne Explétif & Seni Litote Gaya Akademis",
      "formula": "Je crains qu’il ne ... •  Avant qu’il ne soit tard  •  Il s’en faut de peu qu’il ne  •  Ce n’est point négligeable",
      "formulaReading": "/a.vɑ̃ kil nə swa taʁ/ • /sə nɛ pɑ sɑ̃ ʁɛ.zɔ̃/",
      "explanation": "Pahami sepenuhnya fungsi elegan 'ne explétif' yang tidak menyangkal makna di balik ungkapan cemas, larangan waktu, serta perbandingan, dan kuasai litote untuk menyatakan pujian atau kritik tajam secara merendah.",
      "examples": [
        {
          "jp": "Il convient d’agir avant que la situation ne se dégrade irrémédiablement.",
          "reading": "/a.vɑ̃ kɛl nə sə de.ɡʁad/",
          "id": "Sudah selayaknya bertindak sebelum keadaan memburuk tanpa bisa diperbaiki lagi."
        },
        {
          "jp": "Ce progrès méthodologique n’est point négligeable dans un domaine aussi complexe.",
          "reading": "/nɛ pwɛ̃ ne.ɡli.ʒabl/",
          "id": "Kemajuan metodologis ini sama sekali tidak dapat diremehkan (sangat berarti!) di bidang serumit ini."
        }
      ]
    }
  },
  "fr-c2-u5-pola-terapan": {
    "headline": "Menulis Kritik Santun Di Ruang Rapat",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-005 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Évitez de diffuser ces chiffres bruts de peur qu’on ne les interprète à contresens.",
        "reading": "/də pœʁ kɔ̃ nə le/",
        "meaning": "Hindari menyebarkan angka mentah ini jangan sampai kelak ditafsirkan terbalik maknanya.",
        "mnemonic": "'de peur que' + ne explétif + subjonctif.",
        "speakText": "Évitez de diffuser ces chiffres bruts de peur qu’on ne les interprète à contresens.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Les auteurs s’accordent sur le constat ; il n’en reste pas moins utile de nuancer l’outil.",
        "reading": "/il nɑ̃ ʁɛst pɑ mwɛ̃/",
        "meaning": "Para penulis sepakat pada diagnosisnya; namun tetap berguna pula menyempurnakan alat ukurnya.",
        "mnemonic": "Litote pengimbang argumen -> il n’en reste pas moins...",
        "speakText": "Les auteurs s’accordent sur le constat ; il n’en reste pas moins utile de nuancer l’outil.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "avant qu’il ne soit",
        "reading": "/a.vɑ̃ kil nə swa/",
        "meaning": "sebelum terlambat / menjadi...",
        "mnemonic": "Sesudah 'avant que' bernada peringatan mendesak, 'ne explétif' sering menyertai subjonctif.",
        "speakText": "avant qu’il ne soit",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "n’est point anodin",
        "reading": "/nɛ pwɛ̃.ta.nɔ.dɛ̃/",
        "meaning": "sama sekali bukan hal sepele / disengaja",
        "mnemonic": "'point' menggantikan 'pas' sebagai penguat ragam tinggi yang menonjolkan kesengajaan pilihan.",
        "speakText": "n’est point anodin",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-005",
      "title": "Kehalusan Ne Explétif & Seni Litote Gaya Akademis",
      "formula": "Je crains qu’il ne ... •  Avant qu’il ne soit tard  •  Il s’en faut de peu qu’il ne  •  Ce n’est point négligeable",
      "formulaReading": "/a.vɑ̃ kil nə swa taʁ/ • /sə nɛ pɑ sɑ̃ ʁɛ.zɔ̃/",
      "explanation": "Pahami sepenuhnya fungsi elegan 'ne explétif' yang tidak menyangkal makna di balik ungkapan cemas, larangan waktu, serta perbandingan, dan kuasai litote untuk menyatakan pujian atau kritik tajam secara merendah.",
      "examples": [
        {
          "jp": "Il convient d’agir avant que la situation ne se dégrade irrémédiablement.",
          "reading": "/a.vɑ̃ kɛl nə sə de.ɡʁad/",
          "id": "Sudah selayaknya bertindak sebelum keadaan memburuk tanpa bisa diperbaiki lagi."
        },
        {
          "jp": "Ce progrès méthodologique n’est point négligeable dans un domaine aussi complexe.",
          "reading": "/nɛ pwɛ̃ ne.ɡli.ʒabl/",
          "id": "Kemajuan metodologis ini sama sekali tidak dapat diremehkan (sangat berarti!) di bidang serumit ini."
        }
      ]
    }
  },
  "fr-c2-u5-dengar-baca": {
    "headline": "Menguasai Sangkal Klasik Guère & Point",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Ce dossier s’est avéré bien plus complexe qu’on ne l’avait imaginé au départ.",
        "reading": "/kɔ̃ nə la.vɛ/",
        "meaning": "Berkas ini ternyata terbukti jauh lebih rumit daripada yang dibayangkan di awal.",
        "mnemonic": "Pembanding halus -> qu’on ne l’avait...",
        "speakText": "Ce dossier s’est avéré bien plus complexe qu’on ne l’avait imaginé au départ.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "n’est pas sans mérite",
        "reading": "/nɛ pɑ sɑ̃ me.ʁit/",
        "meaning": "sungguh memiliki nilai unggul (litote)",
        "mnemonic": "Dua bentuk sangkal ('n’est pas' + 'sans') bersatu menyampaikan pujian tinggi yang kalem.",
        "speakText": "n’est pas sans mérite",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "non sans raison",
        "reading": "/nɔ̃ sɑ̃ ʁɛ.zɔ̃/",
        "meaning": "dan memang sangat beralasan",
        "mnemonic": "Litote ringkas di akhir kalimat yang mengukuhkan validitas kekhawatiran atau kritik warga.",
        "speakText": "non sans raison",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "avant qu’il ne soit",
        "reading": "/a.vɑ̃ kil nə swa/",
        "meaning": "sebelum terlambat / menjadi...",
        "mnemonic": "Sesudah 'avant que' bernada peringatan mendesak, 'ne explétif' sering menyertai subjonctif.",
        "speakText": "avant qu’il ne soit",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "ne souffre guère",
        "reading": "/nə sufʁ ɡɛʁ/",
        "meaning": "nyaris tidak menoleransi / tak mengenal",
        "mnemonic": "'ne ... guère' berarti hampir tidak / sedikit sekali, memberi nada tepat di tulisan ilmiah.",
        "speakText": "ne souffre guère",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-005",
      "title": "Kehalusan Ne Explétif & Seni Litote Gaya Akademis",
      "formula": "Je crains qu’il ne ... •  Avant qu’il ne soit tard  •  Il s’en faut de peu qu’il ne  •  Ce n’est point négligeable",
      "formulaReading": "/a.vɑ̃ kil nə swa taʁ/ • /sə nɛ pɑ sɑ̃ ʁɛ.zɔ̃/",
      "explanation": "Pahami sepenuhnya fungsi elegan 'ne explétif' yang tidak menyangkal makna di balik ungkapan cemas, larangan waktu, serta perbandingan, dan kuasai litote untuk menyatakan pujian atau kritik tajam secara merendah.",
      "examples": [
        {
          "jp": "Il convient d’agir avant que la situation ne se dégrade irrémédiablement.",
          "reading": "/a.vɑ̃ kɛl nə sə de.ɡʁad/",
          "id": "Sudah selayaknya bertindak sebelum keadaan memburuk tanpa bisa diperbaiki lagi."
        },
        {
          "jp": "Ce progrès méthodologique n’est point négligeable dans un domaine aussi complexe.",
          "reading": "/nɛ pwɛ̃ ne.ɡli.ʒabl/",
          "id": "Kemajuan metodologis ini sama sekali tidak dapat diremehkan (sangat berarti!) di bidang serumit ini."
        }
      ]
    }
  },
  "fr-c2-u5-bicara-rakit": {
    "headline": "Menghindari Ganda Sangkal Yang Keliru",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Ne Explétif & Litote Gaya Akademis'.",
    "items": [
      {
        "symbol": "Ce dossier s’est avéré bien plus complexe qu’on ne l’avait imaginé au départ.",
        "reading": "/kɔ̃ nə la.vɛ/",
        "meaning": "Berkas ini ternyata terbukti jauh lebih rumit daripada yang dibayangkan di awal.",
        "mnemonic": "Pembanding halus -> qu’on ne l’avait...",
        "speakText": "Ce dossier s’est avéré bien plus complexe qu’on ne l’avait imaginé au départ.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de peur qu’elle ne perde",
        "reading": "/də pœʁ kɛl nə pɛʁd/",
        "meaning": "khawatir jangan sampai ia kehilangan",
        "mnemonic": "Verba dan konjungsi kekhawatiran memanggil 'ne explétif' sebelum subjonctif positif.",
        "speakText": "de peur qu’elle ne perde",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Les auteurs s’accordent sur le constat ; il n’en reste pas moins utile de nuancer l’outil.",
        "reading": "/il nɑ̃ ʁɛst pɑ mwɛ̃/",
        "meaning": "Para penulis sepakat pada diagnosisnya; namun tetap berguna pula menyempurnakan alat ukurnya.",
        "mnemonic": "Litote pengimbang argumen -> il n’en reste pas moins...",
        "speakText": "Les auteurs s’accordent sur le constat ; il n’en reste pas moins utile de nuancer l’outil.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "qu’on ne le croyait",
        "reading": "/kɔ̃ nə lə kʁwa.jɛ/",
        "meaning": "daripada yang semula disangka",
        "mnemonic": "Meskipun ada 'ne', kalimatnya 100% positif! Ia sekadar penanda pembanding tinggi.",
        "speakText": "qu’on ne le croyait",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "il s’en faut de peu",
        "reading": "/il sɑ̃ fo də pø/",
        "meaning": "nyaris saja / kurang sedikit lagi",
        "mnemonic": "Jika disusul 'que ... ne', maknanya nyaris hampir saja terjadi peristiwa penting tersebut.",
        "speakText": "il s’en faut de peu",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-005",
      "title": "Kehalusan Ne Explétif & Seni Litote Gaya Akademis",
      "formula": "Je crains qu’il ne ... •  Avant qu’il ne soit tard  •  Il s’en faut de peu qu’il ne  •  Ce n’est point négligeable",
      "formulaReading": "/a.vɑ̃ kil nə swa taʁ/ • /sə nɛ pɑ sɑ̃ ʁɛ.zɔ̃/",
      "explanation": "Pahami sepenuhnya fungsi elegan 'ne explétif' yang tidak menyangkal makna di balik ungkapan cemas, larangan waktu, serta perbandingan, dan kuasai litote untuk menyatakan pujian atau kritik tajam secara merendah.",
      "examples": [
        {
          "jp": "Il convient d’agir avant que la situation ne se dégrade irrémédiablement.",
          "reading": "/a.vɑ̃ kɛl nə sə de.ɡʁad/",
          "id": "Sudah selayaknya bertindak sebelum keadaan memburuk tanpa bisa diperbaiki lagi."
        },
        {
          "jp": "Ce progrès méthodologique n’est point négligeable dans un domaine aussi complexe.",
          "reading": "/nɛ pwɛ̃ ne.ɡli.ʒabl/",
          "id": "Kemajuan metodologis ini sama sekali tidak dapat diremehkan (sangat berarti!) di bidang serumit ini."
        }
      ]
    }
  },
  "fr-c2-u6-kosakata-dasar": {
    "headline": "Merujuk Sifat Jamak Tanpa Mengubah Le",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Kata Ganti Proposisi Le & Idiom' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "elles le sont",
        "reading": "/ɛl lə sɔ̃/",
        "meaning": "mereka memang demikian adanya (sifat fm jamak)",
        "mnemonic": "Hukum besi C2: ketika menunjuk balik kata sifat jamak ('utiles / prêtes'), pakai 'le', BUKAN *les!",
        "speakText": "elles le sont",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "il y va de",
        "reading": "/il i va də/",
        "meaning": "hal itu menyangkut pertaruhan",
        "mnemonic": "Ungkapan berwibawa dalam debat etika atau anggaran saat menunjuk nilai paling hakiki yang dipertaruhkan.",
        "speakText": "il y va de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "s’en tenir à",
        "reading": "/sɑ̃ tə.niʁ a/",
        "meaning": "berpegang disiplin hanya pada",
        "mnemonic": "Melatih kehati-hatian ilmiah agar tidak melampaui data resmi yang ada.",
        "speakText": "s’en tenir à",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Vos propositions sont-elles applicables dès juin ? — Elles le sont tout à fait.",
        "reading": "/ɛl lə sɔ̃ tu.ta fɛ/",
        "meaning": "Apakah usulan Anda dapat diterapkan mulai Juni? — Ya, memang dapat diterapkan sepenuhnya.",
        "mnemonic": "Rujukan sifat / predikat -> selalu Elles le sont.",
        "speakText": "Vos propositions sont-elles applicables dès juin ? — Elles le sont tout à fait.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "y regarder à deux fois",
        "reading": "/i ʁə.ɡaʁ.de a dø fwa/",
        "meaning": "menimbang matang dua kali / ekstra hati-hati",
        "mnemonic": "Menyarankan kewaspadaan ekstra sebelum meneken aturan yang sulit ditarik kembali.",
        "speakText": "y regarder à deux fois",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-006",
      "title": "Kata Ganti Netral Proposisi ‘le’ serta Idiom Halus ‘en’ & ‘y’",
      "formula": "Elle l’est assurément  •  Il y va de notre crédibilité  •  Il s’en faut de beaucoup  •  Y regarder à deux fois",
      "formulaReading": "/il i va də nɔtʁ kʁe.di.bi.li.te/ • /il sɑ̃ fo də bo.ku/",
      "explanation": "Hindari kesalahan fatal penutur non-asli saat merujuk kembali satu sifat atau kalimat utuh memakai kata ganti netral invariabel 'le' serta kuasai idiom tingkat pakar dengan 'en' dan 'y'.",
      "examples": [
        {
          "jp": "Cette réforme est ambitieuse, mais les moyens prévus le sont beaucoup moins.",
          "reading": "/lə sɔ̃ bo.ku mwɛ̃/",
          "id": "Reformasi ini ambisius, tetapi sarana pendukungnya jauh tidak sebegitu ambisius."
        },
        {
          "jp": "On doit agir vite car il y va de l’équilibre financier de tout le réseau.",
          "reading": "/il i va də/",
          "id": "Kita harus bertindak cepat sebab hal itu menyangkut taruhan keseimbangan dana seluruh jaringan."
        }
      ]
    }
  },
  "fr-c2-u6-kosakata-konteks": {
    "headline": "Membedakan Sifat Dari Kata Benda Spesifik",
    "subtitle": "Perluas kosakata 'Kata Ganti Proposisi Le & Idiom' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "il s’en faut de beaucoup",
        "reading": "/il sɑ̃ fo də bo.ku/",
        "meaning": "masih sangat jauh sekali kurangnya",
        "mnemonic": "Jawaban elegan yang membantah klaim bahwa proyek atau masalah sudah selesai tuntas.",
        "speakText": "il s’en faut de beaucoup",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "d’en venir aux faits",
        "reading": "/dɑ̃ və.niʁ o fɛ/",
        "meaning": "untuk langsung menyentuh fakta persoalan",
        "mnemonic": "Frasa transisi tajam untuk menghentikan pengantar bertele-tele dan masuk ke bukti inti.",
        "speakText": "d’en venir aux faits",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "nous le pensons tous",
        "reading": "/nu lə pɑ̃.sɔ̃ tus/",
        "meaning": "kami semua meyakini hal tersebut",
        "mnemonic": "Di sini 'le' merangkum keseluruhan klausa gagasan yang baru diucapkan lawan bicara.",
        "speakText": "nous le pensons tous",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "N’écartons pas ce contrôle éthique : il y va de la crédibilité de notre recherche.",
        "reading": "/il i va də/",
        "meaning": "Jangan kesampingkan pengawasan etis ini: kredibilitas penelitian kita sedang dipertaruhkan.",
        "mnemonic": "'il y va de' = menyangkut taruhan.",
        "speakText": "N’écartons pas ce contrôle éthique : il y va de la crédibilité de notre recherche.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’y connaît en",
        "reading": "/si kɔ.nɛ ɑ̃/",
        "meaning": "paham betul / ahli di bidang",
        "mnemonic": "Bentuk idiomatik 'y' yang sangat alami saat memuji kepakaran nyata seseorang pada topik tertentu.",
        "speakText": "s’y connaît en",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-006",
      "title": "Kata Ganti Netral Proposisi ‘le’ serta Idiom Halus ‘en’ & ‘y’",
      "formula": "Elle l’est assurément  •  Il y va de notre crédibilité  •  Il s’en faut de beaucoup  •  Y regarder à deux fois",
      "formulaReading": "/il i va də nɔtʁ kʁe.di.bi.li.te/ • /il sɑ̃ fo də bo.ku/",
      "explanation": "Hindari kesalahan fatal penutur non-asli saat merujuk kembali satu sifat atau kalimat utuh memakai kata ganti netral invariabel 'le' serta kuasai idiom tingkat pakar dengan 'en' dan 'y'.",
      "examples": [
        {
          "jp": "Cette réforme est ambitieuse, mais les moyens prévus le sont beaucoup moins.",
          "reading": "/lə sɔ̃ bo.ku mwɛ̃/",
          "id": "Reformasi ini ambisius, tetapi sarana pendukungnya jauh tidak sebegitu ambisius."
        },
        {
          "jp": "On doit agir vite car il y va de l’équilibre financier de tout le réseau.",
          "reading": "/il i va də/",
          "id": "Kita harus bertindak cepat sebab hal itu menyangkut taruhan keseimbangan dana seluruh jaringan."
        }
      ]
    }
  },
  "fr-c2-u6-pola-utama": {
    "headline": "Menyatakan Taruhan Besar Il Y Va De",
    "subtitle": "Pahami rumus GP-FR-C2-006 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "En attendant l’audit complet, tenons-nous-en strictement aux éléments publiés.",
        "reading": "/tə.nɔ̃.nu.zɑ̃/",
        "meaning": "Sambil menanti audit utuh, marilah kita berpegang disiplin hanya pada unsur yang sudah terbit.",
        "mnemonic": "Imperatif 's’en tenir à' -> tenons-nous-en.",
        "speakText": "En attendant l’audit complet, tenons-nous-en strictement aux éléments publiés.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Avant de modifier cette loi ancienne, il convient d’y regarder à deux fois.",
        "reading": "/di ʁə.ɡaʁ.de a dø fwa/",
        "meaning": "Sebelum mengubah undang-undang tua ini, selayaknya kita berpikir dan menimbang dua kali.",
        "mnemonic": "Kehati-hatian cermat -> d’y regarder à deux fois.",
        "speakText": "Avant de modifier cette loi ancienne, il convient d’y regarder à deux fois.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "elles le sont",
        "reading": "/ɛl lə sɔ̃/",
        "meaning": "mereka memang demikian adanya (sifat fm jamak)",
        "mnemonic": "Hukum besi C2: ketika menunjuk balik kata sifat jamak ('utiles / prêtes'), pakai 'le', BUKAN *les!",
        "speakText": "elles le sont",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "s’en tenir à",
        "reading": "/sɑ̃ tə.niʁ a/",
        "meaning": "berpegang disiplin hanya pada",
        "mnemonic": "Melatih kehati-hatian ilmiah agar tidak melampaui data resmi yang ada.",
        "speakText": "s’en tenir à",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-006",
      "title": "Kata Ganti Netral Proposisi ‘le’ serta Idiom Halus ‘en’ & ‘y’",
      "formula": "Elle l’est assurément  •  Il y va de notre crédibilité  •  Il s’en faut de beaucoup  •  Y regarder à deux fois",
      "formulaReading": "/il i va də nɔtʁ kʁe.di.bi.li.te/ • /il sɑ̃ fo də bo.ku/",
      "explanation": "Hindari kesalahan fatal penutur non-asli saat merujuk kembali satu sifat atau kalimat utuh memakai kata ganti netral invariabel 'le' serta kuasai idiom tingkat pakar dengan 'en' dan 'y'.",
      "examples": [
        {
          "jp": "Cette réforme est ambitieuse, mais les moyens prévus le sont beaucoup moins.",
          "reading": "/lə sɔ̃ bo.ku mwɛ̃/",
          "id": "Reformasi ini ambisius, tetapi sarana pendukungnya jauh tidak sebegitu ambisius."
        },
        {
          "jp": "On doit agir vite car il y va de l’équilibre financier de tout le réseau.",
          "reading": "/il i va də/",
          "id": "Kita harus bertindak cepat sebab hal itu menyangkut taruhan keseimbangan dana seluruh jaringan."
        }
      ]
    }
  },
  "fr-c2-u6-pola-terapan": {
    "headline": "Berpegang Teguh Hanya Pada Fakta Teruji",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-006 dalam konteks nyata.",
    "items": [
      {
        "symbol": "L’équilibre budgétaire est-il rétabli ? — Hélas, il s’en faut encore de beaucoup.",
        "reading": "/il sɑ̃ fo/",
        "meaning": "Apakah keseimbangan anggaran sudah pulih? — Sayangnya, masih jauh sekali dari itu.",
        "mnemonic": "Idiom 'il s’en faut de beaucoup' = masih jauh.",
        "speakText": "L’équilibre budgétaire est-il rétabli ? — Hélas, il s’en faut encore de beaucoup.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ce premier bilan dépasse largement tout ce que je m’étais imaginé, je le reconnais.",
        "reading": "/ʒə lə ʁə.kɔ.nɛ/",
        "meaning": "Evaluasi awal ini jauh melampaui segala yang saya bayangkan, saya mengakuinya.",
        "mnemonic": "'le' netral merujuk keseluruhan klausa.",
        "speakText": "Ce premier bilan dépasse largement tout ce que je m’étais imaginé, je le reconnais.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "il y va de",
        "reading": "/il i va də/",
        "meaning": "hal itu menyangkut pertaruhan",
        "mnemonic": "Ungkapan berwibawa dalam debat etika atau anggaran saat menunjuk nilai paling hakiki yang dipertaruhkan.",
        "speakText": "il y va de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "d’en venir aux faits",
        "reading": "/dɑ̃ və.niʁ o fɛ/",
        "meaning": "untuk langsung menyentuh fakta persoalan",
        "mnemonic": "Frasa transisi tajam untuk menghentikan pengantar bertele-tele dan masuk ke bukti inti.",
        "speakText": "d’en venir aux faits",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-006",
      "title": "Kata Ganti Netral Proposisi ‘le’ serta Idiom Halus ‘en’ & ‘y’",
      "formula": "Elle l’est assurément  •  Il y va de notre crédibilité  •  Il s’en faut de beaucoup  •  Y regarder à deux fois",
      "formulaReading": "/il i va də nɔtʁ kʁe.di.bi.li.te/ • /il sɑ̃ fo də bo.ku/",
      "explanation": "Hindari kesalahan fatal penutur non-asli saat merujuk kembali satu sifat atau kalimat utuh memakai kata ganti netral invariabel 'le' serta kuasai idiom tingkat pakar dengan 'en' dan 'y'.",
      "examples": [
        {
          "jp": "Cette réforme est ambitieuse, mais les moyens prévus le sont beaucoup moins.",
          "reading": "/lə sɔ̃ bo.ku mwɛ̃/",
          "id": "Reformasi ini ambisius, tetapi sarana pendukungnya jauh tidak sebegitu ambisius."
        },
        {
          "jp": "On doit agir vite car il y va de l’équilibre financier de tout le réseau.",
          "reading": "/il i va də/",
          "id": "Kita harus bertindak cepat sebab hal itu menyangkut taruhan keseimbangan dana seluruh jaringan."
        }
      ]
    }
  },
  "fr-c2-u6-dengar-baca": {
    "headline": "Memasang Pikir Dua Kali Sebelum Putus",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Vos propositions sont-elles applicables dès juin ? — Elles le sont tout à fait.",
        "reading": "/ɛl lə sɔ̃ tu.ta fɛ/",
        "meaning": "Apakah usulan Anda dapat diterapkan mulai Juni? — Ya, memang dapat diterapkan sepenuhnya.",
        "mnemonic": "Rujukan sifat / predikat -> selalu Elles le sont.",
        "speakText": "Vos propositions sont-elles applicables dès juin ? — Elles le sont tout à fait.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "s’en tenir à",
        "reading": "/sɑ̃ tə.niʁ a/",
        "meaning": "berpegang disiplin hanya pada",
        "mnemonic": "Melatih kehati-hatian ilmiah agar tidak melampaui data resmi yang ada.",
        "speakText": "s’en tenir à",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "il s’en faut de beaucoup",
        "reading": "/il sɑ̃ fo də bo.ku/",
        "meaning": "masih sangat jauh sekali kurangnya",
        "mnemonic": "Jawaban elegan yang membantah klaim bahwa proyek atau masalah sudah selesai tuntas.",
        "speakText": "il s’en faut de beaucoup",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "il y va de",
        "reading": "/il i va də/",
        "meaning": "hal itu menyangkut pertaruhan",
        "mnemonic": "Ungkapan berwibawa dalam debat etika atau anggaran saat menunjuk nilai paling hakiki yang dipertaruhkan.",
        "speakText": "il y va de",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "s’y connaît en",
        "reading": "/si kɔ.nɛ ɑ̃/",
        "meaning": "paham betul / ahli di bidang",
        "mnemonic": "Bentuk idiomatik 'y' yang sangat alami saat memuji kepakaran nyata seseorang pada topik tertentu.",
        "speakText": "s’y connaît en",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-006",
      "title": "Kata Ganti Netral Proposisi ‘le’ serta Idiom Halus ‘en’ & ‘y’",
      "formula": "Elle l’est assurément  •  Il y va de notre crédibilité  •  Il s’en faut de beaucoup  •  Y regarder à deux fois",
      "formulaReading": "/il i va də nɔtʁ kʁe.di.bi.li.te/ • /il sɑ̃ fo də bo.ku/",
      "explanation": "Hindari kesalahan fatal penutur non-asli saat merujuk kembali satu sifat atau kalimat utuh memakai kata ganti netral invariabel 'le' serta kuasai idiom tingkat pakar dengan 'en' dan 'y'.",
      "examples": [
        {
          "jp": "Cette réforme est ambitieuse, mais les moyens prévus le sont beaucoup moins.",
          "reading": "/lə sɔ̃ bo.ku mwɛ̃/",
          "id": "Reformasi ini ambisius, tetapi sarana pendukungnya jauh tidak sebegitu ambisius."
        },
        {
          "jp": "On doit agir vite car il y va de l’équilibre financier de tout le réseau.",
          "reading": "/il i va də/",
          "id": "Kita harus bertindak cepat sebab hal itu menyangkut taruhan keseimbangan dana seluruh jaringan."
        }
      ]
    }
  },
  "fr-c2-u6-bicara-rakit": {
    "headline": "Menguasai Tanya-Jawab Kilat Ujian Lisan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Kata Ganti Proposisi Le & Idiom'.",
    "items": [
      {
        "symbol": "Vos propositions sont-elles applicables dès juin ? — Elles le sont tout à fait.",
        "reading": "/ɛl lə sɔ̃ tu.ta fɛ/",
        "meaning": "Apakah usulan Anda dapat diterapkan mulai Juni? — Ya, memang dapat diterapkan sepenuhnya.",
        "mnemonic": "Rujukan sifat / predikat -> selalu Elles le sont.",
        "speakText": "Vos propositions sont-elles applicables dès juin ? — Elles le sont tout à fait.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "y regarder à deux fois",
        "reading": "/i ʁə.ɡaʁ.de a dø fwa/",
        "meaning": "menimbang matang dua kali / ekstra hati-hati",
        "mnemonic": "Menyarankan kewaspadaan ekstra sebelum meneken aturan yang sulit ditarik kembali.",
        "speakText": "y regarder à deux fois",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Ce premier bilan dépasse largement tout ce que je m’étais imaginé, je le reconnais.",
        "reading": "/ʒə lə ʁə.kɔ.nɛ/",
        "meaning": "Evaluasi awal ini jauh melampaui segala yang saya bayangkan, saya mengakuinya.",
        "mnemonic": "'le' netral merujuk keseluruhan klausa.",
        "speakText": "Ce premier bilan dépasse largement tout ce que je m’étais imaginé, je le reconnais.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "elles le sont",
        "reading": "/ɛl lə sɔ̃/",
        "meaning": "mereka memang demikian adanya (sifat fm jamak)",
        "mnemonic": "Hukum besi C2: ketika menunjuk balik kata sifat jamak ('utiles / prêtes'), pakai 'le', BUKAN *les!",
        "speakText": "elles le sont",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "nous le pensons tous",
        "reading": "/nu lə pɑ̃.sɔ̃ tus/",
        "meaning": "kami semua meyakini hal tersebut",
        "mnemonic": "Di sini 'le' merangkum keseluruhan klausa gagasan yang baru diucapkan lawan bicara.",
        "speakText": "nous le pensons tous",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-006",
      "title": "Kata Ganti Netral Proposisi ‘le’ serta Idiom Halus ‘en’ & ‘y’",
      "formula": "Elle l’est assurément  •  Il y va de notre crédibilité  •  Il s’en faut de beaucoup  •  Y regarder à deux fois",
      "formulaReading": "/il i va də nɔtʁ kʁe.di.bi.li.te/ • /il sɑ̃ fo də bo.ku/",
      "explanation": "Hindari kesalahan fatal penutur non-asli saat merujuk kembali satu sifat atau kalimat utuh memakai kata ganti netral invariabel 'le' serta kuasai idiom tingkat pakar dengan 'en' dan 'y'.",
      "examples": [
        {
          "jp": "Cette réforme est ambitieuse, mais les moyens prévus le sont beaucoup moins.",
          "reading": "/lə sɔ̃ bo.ku mwɛ̃/",
          "id": "Reformasi ini ambisius, tetapi sarana pendukungnya jauh tidak sebegitu ambisius."
        },
        {
          "jp": "On doit agir vite car il y va de l’équilibre financier de tout le réseau.",
          "reading": "/il i va də/",
          "id": "Kita harus bertindak cepat sebab hal itu menyangkut taruhan keseimbangan dana seluruh jaringan."
        }
      ]
    }
  },
  "fr-c2-u7-kosakata-dasar": {
    "headline": "Mengenal Daya Balik Kata Or Di Awal",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Retorika Esai Pakar & Alur Silogisme' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "or",
        "reading": "/ɔʁ/",
        "meaning": "padahal nyatanya (pembalik silogisme!)",
        "mnemonic": "JANGAN terjemahkan 'atau'! Dalam esai C2, 'Or,' di awal kalimat membuka fakta penyangkal premis awal.",
        "speakText": "or",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "toujours est-il que",
        "reading": "/tu.ʒuʁ.zɛ.til kə/",
        "meaning": "bagaimanapun satu fakta pasti ialah bahwa",
        "mnemonic": "Menutup perdebatan penyebab dengan kembali ke satu kenyataan tak terbantahkan di depan mata.",
        "speakText": "toujours est-il que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "de surcroît",
        "reading": "/də syʁ.kʁwa/",
        "meaning": "terlebih lagi / sebagai nilai tambah ekstra",
        "mnemonic": "Disisipkan elegan sesudah koma untuk memperkaya sisi keunggulan atau beban tambahan argumen.",
        "speakText": "de surcroît",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Chacun prédisait un rejet massif ; or, le sondage révèle une large adhésion.",
        "reading": "/ɔʁ lə sɔ̃.daʒ/",
        "meaning": "Semua orang meramalkan penolakan massal; padahal kenyataannya, survei mengungkap dukungan luas.",
        "mnemonic": "Pembalik premis silogisme -> ; or,",
        "speakText": "Chacun prédisait un rejet massif ; or, le sondage révèle une large adhésion.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au demeurant",
        "reading": "/o də.mœ.ʁɑ̃/",
        "meaning": "di sisi lain sebenarnya / namun bagaimanapun",
        "mnemonic": "Memberikan pertimbangan penyeimbang yang adil sebelum menutup kritik yang cukup keras.",
        "speakText": "au demeurant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-007",
      "title": "Artikulasi Retoris Esai Kritis & Transisi Tingkat Pakar",
      "formula": "Toujours est-il que  •  Or (premis kedua)  •  De surcroît  •  Tout bien considéré  •  Au demeurant",
      "formulaReading": "/tu.ʒuʁ.zɛ.til kə/ • /də syʁ.kʁwa/ • /o də.mœ.ʁɑ̃/",
      "explanation": "Kuasai alat ukur silogisme dan transisi bernada intelektual khas Prancis agar esai atau compte rendu critique DALF C2 Anda mengalir bagaikan artikel jurnal pemikiran.",
      "examples": [
        {
          "jp": "Or, aucune de ces prévisions optimistes ne tenait compte du coût réel d’entretien.",
          "reading": "/ɔʁ o.kyn də/",
          "id": "Padahal nyatanya, tak satu pun perkiraan optimistis itu memperhitungkan biaya perawatan riil."
        },
        {
          "jp": "Ce modèle réduit les coûts et améliore, de surcroît, la qualité d’usage au quotidien.",
          "reading": "/də syʁ.kʁwa/",
          "id": "Model ini menekan biaya dan, sebagai nilai tambah, meningkatkan mutu pemakaian harian."
        }
      ]
    }
  },
  "fr-c2-u7-kosakata-konteks": {
    "headline": "Mengunci Kesimpulan Pakai Toujours Est-il",
    "subtitle": "Perluas kosakata 'Retorika Esai Pakar & Alur Silogisme' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "tout bien considéré",
        "reading": "/tu bjɛ̃ kɔ̃.si.de.ʁe/",
        "meaning": "setelah segala sisi ditimbang cermat",
        "mnemonic": "Pembuka paragraf kesimpulan yang memperlihatkan kematangan berpikir seorang penguji/analis C2.",
        "speakText": "tout bien considéré",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "d’ores et déjà",
        "reading": "/dɔʁ.zɛ de.ʒa/",
        "meaning": "sejak saat sekarang ini pun sudah",
        "mnemonic": "Menegaskan bahwa suatu gejala atau bukti dampak bukanlah teori masa depan semata, melainkan nyata kini.",
        "speakText": "d’ores et déjà",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "cela posé",
        "reading": "/sə.la po.ze/",
        "meaning": "sesudah titik ini ditetapkan",
        "mnemonic": "Varian 'Ceci posé' untuk merujuk kesimpulan awal sebelum melompat ke bab argumen berikutnya.",
        "speakText": "cela posé",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Les causes de ce recul divisent les experts ; toujours est-il que l’écart se creuse.",
        "reading": "/tu.ʒuʁ.zɛ.til kə/",
        "meaning": "Penyebab kemunduran ini membelah para pakar; namun bagaimanapun faktanya kesenjangan makin melebar.",
        "mnemonic": "Pengunci kenyataan -> toujours est-il que.",
        "speakText": "Les causes de ce recul divisent les experts ; toujours est-il que l’écart se creuse.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par ailleurs",
        "reading": "/paʁ a.jœʁ/",
        "meaning": "di samping itu / sementara di sisi lain",
        "mnemonic": "Konektor transisi netral nan kokoh untuk memperkenalkan sudut pandang baru yang melengkapi bab awal.",
        "speakText": "par ailleurs",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-007",
      "title": "Artikulasi Retoris Esai Kritis & Transisi Tingkat Pakar",
      "formula": "Toujours est-il que  •  Or (premis kedua)  •  De surcroît  •  Tout bien considéré  •  Au demeurant",
      "formulaReading": "/tu.ʒuʁ.zɛ.til kə/ • /də syʁ.kʁwa/ • /o də.mœ.ʁɑ̃/",
      "explanation": "Kuasai alat ukur silogisme dan transisi bernada intelektual khas Prancis agar esai atau compte rendu critique DALF C2 Anda mengalir bagaikan artikel jurnal pemikiran.",
      "examples": [
        {
          "jp": "Or, aucune de ces prévisions optimistes ne tenait compte du coût réel d’entretien.",
          "reading": "/ɔʁ o.kyn də/",
          "id": "Padahal nyatanya, tak satu pun perkiraan optimistis itu memperhitungkan biaya perawatan riil."
        },
        {
          "jp": "Ce modèle réduit les coûts et améliore, de surcroît, la qualité d’usage au quotidien.",
          "reading": "/də syʁ.kʁwa/",
          "id": "Model ini menekan biaya dan, sebagai nilai tambah, meningkatkan mutu pemakaian harian."
        }
      ]
    }
  },
  "fr-c2-u7-pola-utama": {
    "headline": "Menyisipkan Nilai Tambah De Surcroît",
    "subtitle": "Pahami rumus GP-FR-C2-007 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Ce quartier attire de jeunes artistes et garantit, de surcroît, des loyers encadrés.",
        "reading": "/də syʁ.kʁwa/",
        "meaning": "Kawasan ini memikat seniman muda dan menjamin, sebagai nilai tambah, harga sewa terkendali.",
        "mnemonic": "Nilai tambah tambahan -> , de surcroît,",
        "speakText": "Ce quartier attire de jeunes artistes et garantit, de surcroît, des loyers encadrés.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "La méthode semble lente au départ ; elle s’avère, au demeurant, très féconde.",
        "reading": "/o də.mœ.ʁɑ̃/",
        "meaning": "Metode ini tampak lambat di awal; namun di sisi lain sebenarnya terbukti sangat produktif.",
        "mnemonic": "Catatan penyeimbang adil -> , au demeurant,",
        "speakText": "La méthode semble lente au départ ; elle s’avère, au demeurant, très féconde.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "or",
        "reading": "/ɔʁ/",
        "meaning": "padahal nyatanya (pembalik silogisme!)",
        "mnemonic": "JANGAN terjemahkan 'atau'! Dalam esai C2, 'Or,' di awal kalimat membuka fakta penyangkal premis awal.",
        "speakText": "or",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "de surcroît",
        "reading": "/də syʁ.kʁwa/",
        "meaning": "terlebih lagi / sebagai nilai tambah ekstra",
        "mnemonic": "Disisipkan elegan sesudah koma untuk memperkaya sisi keunggulan atau beban tambahan argumen.",
        "speakText": "de surcroît",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-007",
      "title": "Artikulasi Retoris Esai Kritis & Transisi Tingkat Pakar",
      "formula": "Toujours est-il que  •  Or (premis kedua)  •  De surcroît  •  Tout bien considéré  •  Au demeurant",
      "formulaReading": "/tu.ʒuʁ.zɛ.til kə/ • /də syʁ.kʁwa/ • /o də.mœ.ʁɑ̃/",
      "explanation": "Kuasai alat ukur silogisme dan transisi bernada intelektual khas Prancis agar esai atau compte rendu critique DALF C2 Anda mengalir bagaikan artikel jurnal pemikiran.",
      "examples": [
        {
          "jp": "Or, aucune de ces prévisions optimistes ne tenait compte du coût réel d’entretien.",
          "reading": "/ɔʁ o.kyn də/",
          "id": "Padahal nyatanya, tak satu pun perkiraan optimistis itu memperhitungkan biaya perawatan riil."
        },
        {
          "jp": "Ce modèle réduit les coûts et améliore, de surcroît, la qualité d’usage au quotidien.",
          "reading": "/də syʁ.kʁwa/",
          "id": "Model ini menekan biaya dan, sebagai nilai tambah, meningkatkan mutu pemakaian harian."
        }
      ]
    }
  },
  "fr-c2-u7-pola-terapan": {
    "headline": "Menghadirkan Catatan Adil Au Demeurant",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-007 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Tout bien considéré, il paraît préférable d’associer les communes avant de trancher.",
        "reading": "/tu bjɛ̃ kɔ̃.si.de.ʁe/",
        "meaning": "Setelah segala sisi ditimbang cermat, tampak lebih baik melibatkan daerah sebelum memutus.",
        "mnemonic": "Kesimpulan matang C2 -> Tout bien considéré,",
        "speakText": "Tout bien considéré, il paraît préférable d’associer les communes avant de trancher.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Plusieurs résultats prometteurs sont d’ores et déjà observables dans les trois régions.",
        "reading": "/dɔʁ.zɛ de.ʒa/",
        "meaning": "Sejumlah hasil menjanjikan sejak saat ini pun sudah dapat diamati di ketiga wilayah.",
        "mnemonic": "Ejaan resmi -> d’ores et déjà.",
        "speakText": "Plusieurs résultats prometteurs sont d’ores et déjà observables dans les trois régions.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "toujours est-il que",
        "reading": "/tu.ʒuʁ.zɛ.til kə/",
        "meaning": "bagaimanapun satu fakta pasti ialah bahwa",
        "mnemonic": "Menutup perdebatan penyebab dengan kembali ke satu kenyataan tak terbantahkan di depan mata.",
        "speakText": "toujours est-il que",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "d’ores et déjà",
        "reading": "/dɔʁ.zɛ de.ʒa/",
        "meaning": "sejak saat sekarang ini pun sudah",
        "mnemonic": "Menegaskan bahwa suatu gejala atau bukti dampak bukanlah teori masa depan semata, melainkan nyata kini.",
        "speakText": "d’ores et déjà",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-007",
      "title": "Artikulasi Retoris Esai Kritis & Transisi Tingkat Pakar",
      "formula": "Toujours est-il que  •  Or (premis kedua)  •  De surcroît  •  Tout bien considéré  •  Au demeurant",
      "formulaReading": "/tu.ʒuʁ.zɛ.til kə/ • /də syʁ.kʁwa/ • /o də.mœ.ʁɑ̃/",
      "explanation": "Kuasai alat ukur silogisme dan transisi bernada intelektual khas Prancis agar esai atau compte rendu critique DALF C2 Anda mengalir bagaikan artikel jurnal pemikiran.",
      "examples": [
        {
          "jp": "Or, aucune de ces prévisions optimistes ne tenait compte du coût réel d’entretien.",
          "reading": "/ɔʁ o.kyn də/",
          "id": "Padahal nyatanya, tak satu pun perkiraan optimistis itu memperhitungkan biaya perawatan riil."
        },
        {
          "jp": "Ce modèle réduit les coûts et améliore, de surcroît, la qualité d’usage au quotidien.",
          "reading": "/də syʁ.kʁwa/",
          "id": "Model ini menekan biaya dan, sebagai nilai tambah, meningkatkan mutu pemakaian harian."
        }
      ]
    }
  },
  "fr-c2-u7-dengar-baca": {
    "headline": "Menimbang Keseluruhan Poin Dengan Matang",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Chacun prédisait un rejet massif ; or, le sondage révèle une large adhésion.",
        "reading": "/ɔʁ lə sɔ̃.daʒ/",
        "meaning": "Semua orang meramalkan penolakan massal; padahal kenyataannya, survei mengungkap dukungan luas.",
        "mnemonic": "Pembalik premis silogisme -> ; or,",
        "speakText": "Chacun prédisait un rejet massif ; or, le sondage révèle une large adhésion.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "de surcroît",
        "reading": "/də syʁ.kʁwa/",
        "meaning": "terlebih lagi / sebagai nilai tambah ekstra",
        "mnemonic": "Disisipkan elegan sesudah koma untuk memperkaya sisi keunggulan atau beban tambahan argumen.",
        "speakText": "de surcroît",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "tout bien considéré",
        "reading": "/tu bjɛ̃ kɔ̃.si.de.ʁe/",
        "meaning": "setelah segala sisi ditimbang cermat",
        "mnemonic": "Pembuka paragraf kesimpulan yang memperlihatkan kematangan berpikir seorang penguji/analis C2.",
        "speakText": "tout bien considéré",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "toujours est-il que",
        "reading": "/tu.ʒuʁ.zɛ.til kə/",
        "meaning": "bagaimanapun satu fakta pasti ialah bahwa",
        "mnemonic": "Menutup perdebatan penyebab dengan kembali ke satu kenyataan tak terbantahkan di depan mata.",
        "speakText": "toujours est-il que",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par ailleurs",
        "reading": "/paʁ a.jœʁ/",
        "meaning": "di samping itu / sementara di sisi lain",
        "mnemonic": "Konektor transisi netral nan kokoh untuk memperkenalkan sudut pandang baru yang melengkapi bab awal.",
        "speakText": "par ailleurs",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-007",
      "title": "Artikulasi Retoris Esai Kritis & Transisi Tingkat Pakar",
      "formula": "Toujours est-il que  •  Or (premis kedua)  •  De surcroît  •  Tout bien considéré  •  Au demeurant",
      "formulaReading": "/tu.ʒuʁ.zɛ.til kə/ • /də syʁ.kʁwa/ • /o də.mœ.ʁɑ̃/",
      "explanation": "Kuasai alat ukur silogisme dan transisi bernada intelektual khas Prancis agar esai atau compte rendu critique DALF C2 Anda mengalir bagaikan artikel jurnal pemikiran.",
      "examples": [
        {
          "jp": "Or, aucune de ces prévisions optimistes ne tenait compte du coût réel d’entretien.",
          "reading": "/ɔʁ o.kyn də/",
          "id": "Padahal nyatanya, tak satu pun perkiraan optimistis itu memperhitungkan biaya perawatan riil."
        },
        {
          "jp": "Ce modèle réduit les coûts et améliore, de surcroît, la qualité d’usage au quotidien.",
          "reading": "/də syʁ.kʁwa/",
          "id": "Model ini menekan biaya dan, sebagai nilai tambah, meningkatkan mutu pemakaian harian."
        }
      ]
    }
  },
  "fr-c2-u7-bicara-rakit": {
    "headline": "Menghindari Campur Aduk Or Dan Ou",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Retorika Esai Pakar & Alur Silogisme'.",
    "items": [
      {
        "symbol": "Chacun prédisait un rejet massif ; or, le sondage révèle une large adhésion.",
        "reading": "/ɔʁ lə sɔ̃.daʒ/",
        "meaning": "Semua orang meramalkan penolakan massal; padahal kenyataannya, survei mengungkap dukungan luas.",
        "mnemonic": "Pembalik premis silogisme -> ; or,",
        "speakText": "Chacun prédisait un rejet massif ; or, le sondage révèle une large adhésion.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au demeurant",
        "reading": "/o də.mœ.ʁɑ̃/",
        "meaning": "di sisi lain sebenarnya / namun bagaimanapun",
        "mnemonic": "Memberikan pertimbangan penyeimbang yang adil sebelum menutup kritik yang cukup keras.",
        "speakText": "au demeurant",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Plusieurs résultats prometteurs sont d’ores et déjà observables dans les trois régions.",
        "reading": "/dɔʁ.zɛ de.ʒa/",
        "meaning": "Sejumlah hasil menjanjikan sejak saat ini pun sudah dapat diamati di ketiga wilayah.",
        "mnemonic": "Ejaan resmi -> d’ores et déjà.",
        "speakText": "Plusieurs résultats prometteurs sont d’ores et déjà observables dans les trois régions.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "or",
        "reading": "/ɔʁ/",
        "meaning": "padahal nyatanya (pembalik silogisme!)",
        "mnemonic": "JANGAN terjemahkan 'atau'! Dalam esai C2, 'Or,' di awal kalimat membuka fakta penyangkal premis awal.",
        "speakText": "or",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "cela posé",
        "reading": "/sə.la po.ze/",
        "meaning": "sesudah titik ini ditetapkan",
        "mnemonic": "Varian 'Ceci posé' untuk merujuk kesimpulan awal sebelum melompat ke bab argumen berikutnya.",
        "speakText": "cela posé",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-007",
      "title": "Artikulasi Retoris Esai Kritis & Transisi Tingkat Pakar",
      "formula": "Toujours est-il que  •  Or (premis kedua)  •  De surcroît  •  Tout bien considéré  •  Au demeurant",
      "formulaReading": "/tu.ʒuʁ.zɛ.til kə/ • /də syʁ.kʁwa/ • /o də.mœ.ʁɑ̃/",
      "explanation": "Kuasai alat ukur silogisme dan transisi bernada intelektual khas Prancis agar esai atau compte rendu critique DALF C2 Anda mengalir bagaikan artikel jurnal pemikiran.",
      "examples": [
        {
          "jp": "Or, aucune de ces prévisions optimistes ne tenait compte du coût réel d’entretien.",
          "reading": "/ɔʁ o.kyn də/",
          "id": "Padahal nyatanya, tak satu pun perkiraan optimistis itu memperhitungkan biaya perawatan riil."
        },
        {
          "jp": "Ce modèle réduit les coûts et améliore, de surcroît, la qualité d’usage au quotidien.",
          "reading": "/də syʁ.kʁwa/",
          "id": "Model ini menekan biaya dan, sebagai nilai tambah, meningkatkan mutu pemakaian harian."
        }
      ]
    }
  },
  "fr-c2-u8-kosakata-dasar": {
    "headline": "Membedakan Au Prix De vs Au Détriment",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Presisi Preposisi & Relasi Sebab Halus' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "au détriment de",
        "reading": "/o de.tʁi.mɑ̃ də/",
        "meaning": "dengan merugikan pihak / aspek lain",
        "mnemonic": "Mengungkapkan kritik etis bila suatu keuntungan diperoleh dengan mengorbankan kepentingan lain.",
        "speakText": "au détriment de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "au prix de",
        "reading": "/o pʁi də/",
        "meaning": "dengan harga / pengorbanan berat",
        "mnemonic": "Menyoroti besarnya perjuangan, biaya, atau waktu yang dibayar demi meraih keberhasilan.",
        "speakText": "au prix de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à la faveur de",
        "reading": "/a la fa.vœʁ də/",
        "meaning": "berkat momentum / kondisi menguntungkan",
        "mnemonic": "Berbeda dari 'grâce à': menyoroti celah kesempatan yang terbuka oleh situasi tertentu.",
        "speakText": "à la faveur de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Cette croissance rapide s’est malheureusement accomplie au détriment de la santé des sols.",
        "reading": "/o de.tʁi.mɑ̃ də/",
        "meaning": "Pertumbuhan cepat ini sayangnya tercapai dengan mengorbankan kesehatan lapisan tanah.",
        "mnemonic": "Dampak merugikan pihak lain -> au détriment de.",
        "speakText": "Cette croissance rapide s’est malheureusement accomplie au détriment de la santé des sols.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "à défaut de",
        "reading": "/a de.fo də/",
        "meaning": "bilamana tidak tersedia (pengganti)",
        "mnemonic": "Tidak sekeras 'faute de': menawarkan alternatif kedua yang layak saat pilihan pertama absen.",
        "speakText": "à défaut de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-008",
      "title": "Ketepatan Preposisi Halus & Relasi Sebab Tak Langsung",
      "formula": "à la faveur de  •  au prix de  •  au détriment de  •  à défaut de  •  sous le coup de  •  à force de",
      "formulaReading": "/a la fa.vœʁ də/ • /o detʁi.mɑ̃ də/",
      "explanation": "Bedakan nuansa tipis antara penyebab positif momentum ('à la faveur de'), pengorbanan berat ('au prix de'), kerugian pihak ketiga ('au détriment de'), serta ketidakterelakkan reaksi ('sous le coup de').",
      "examples": [
        {
          "jp": "Ce progrès technique s’est parfois accompli au détriment de la biodiversité locale.",
          "reading": "/o de.tʁi.mɑ̃ də/",
          "id": "Kemajuan teknis ini terkadang tercapai dengan mengorbankan keanekaragaman hayati lokal."
        },
        {
          "jp": "À la faveur d’un consensus rare, l’assemblée a adopté cette charte dès juin.",
          "reading": "/a la fa.vœʁ dœ̃/",
          "id": "Berkat momentum konsensus yang langka, majelis langsung mengesahkan piagam ini di bulan Juni."
        }
      ]
    }
  },
  "fr-c2-u8-kosakata-konteks": {
    "headline": "Memanfaatkan Momentum À La Faveur De",
    "subtitle": "Perluas kosakata 'Presisi Preposisi & Relasi Sebab Halus' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "sous le coup de",
        "reading": "/su lə ku də/",
        "meaning": "di bawah dorongan sesaat (emosi/kejutan)",
        "mnemonic": "Menjelaskan ucapan atau keputusan tergesa-gesa akibat emosi mendadak maupun guncangan berita.",
        "speakText": "sous le coup de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à force de",
        "reading": "/a fɔʁs də/",
        "meaning": "berkat intensitas berulang tanpa henti",
        "mnemonic": "Menunjukkan akibat akumulatif setelah melatih, mencoba, atau menekan berulang kali.",
        "speakText": "à force de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "moyennant",
        "reading": "/mwa.jɛ.nɑ̃/",
        "meaning": "dengan imbalan / syarat imbal balik",
        "mnemonic": "Preposisi tunggal (tanpa 'de'!) bermakna persyaratan pertukaran atau biaya yang disepakati.",
        "speakText": "moyennant",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "La paix civile fut restaurée au prix de concessions courageuses de chaque partie.",
        "reading": "/o pʁi də kɔ̃.sɛ.sjɔ̃/",
        "meaning": "Kedamaian sipil dipulihkan dengan bayaran kompromi berani dari setiap pihak.",
        "mnemonic": "Dibayar pengorbanan berat -> au prix de.",
        "speakText": "La paix civile fut restaurée au prix de concessions courageuses de chaque partie.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par-delà",
        "reading": "/paʁ də.la/",
        "meaning": "melampaui sekat / melewati batas",
        "mnemonic": "Menyerukan visi pemersatu yang melampaui perbedaan golongan atau batas sementara.",
        "speakText": "par-delà",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-008",
      "title": "Ketepatan Preposisi Halus & Relasi Sebab Tak Langsung",
      "formula": "à la faveur de  •  au prix de  •  au détriment de  •  à défaut de  •  sous le coup de  •  à force de",
      "formulaReading": "/a la fa.vœʁ də/ • /o detʁi.mɑ̃ də/",
      "explanation": "Bedakan nuansa tipis antara penyebab positif momentum ('à la faveur de'), pengorbanan berat ('au prix de'), kerugian pihak ketiga ('au détriment de'), serta ketidakterelakkan reaksi ('sous le coup de').",
      "examples": [
        {
          "jp": "Ce progrès technique s’est parfois accompli au détriment de la biodiversité locale.",
          "reading": "/o de.tʁi.mɑ̃ də/",
          "id": "Kemajuan teknis ini terkadang tercapai dengan mengorbankan keanekaragaman hayati lokal."
        },
        {
          "jp": "À la faveur d’un consensus rare, l’assemblée a adopté cette charte dès juin.",
          "reading": "/a la fa.vœʁ dœ̃/",
          "id": "Berkat momentum konsensus yang langka, majelis langsung mengesahkan piagam ini di bulan Juni."
        }
      ]
    }
  },
  "fr-c2-u8-pola-utama": {
    "headline": "Mengajukan Solusi Pengganti À Défaut De",
    "subtitle": "Pahami rumus GP-FR-C2-008 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "À défaut d’une réforme fiscale globale, l’assemblée vote déjà des mesures ciblées.",
        "reading": "/a de.fo dyn/",
        "meaning": "Bilamana reformasi pajak menyeluruh belum ada, majelis sudah mengesahkan langkah-langkah terarah.",
        "mnemonic": "Pengganti opsi ideal -> À défaut d’une...",
        "speakText": "À défaut d’une réforme fiscale globale, l’assemblée vote déjà des mesures ciblées.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Ce jeune genre littéraire s’impose à la faveur d’un profond renouvellement éditorial.",
        "reading": "/a la fa.vœʁ dœ̃/",
        "meaning": "Aliran sastra baru ini mencuat berkat momentum pembaruan besar-besaran di dunia penerbitan.",
        "mnemonic": "Momentum menguntungkan -> à la faveur de.",
        "speakText": "Ce jeune genre littéraire s’impose à la faveur d’un profond renouvellement éditorial.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au détriment de",
        "reading": "/o de.tʁi.mɑ̃ də/",
        "meaning": "dengan merugikan pihak / aspek lain",
        "mnemonic": "Mengungkapkan kritik etis bila suatu keuntungan diperoleh dengan mengorbankan kepentingan lain.",
        "speakText": "au détriment de",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "à la faveur de",
        "reading": "/a la fa.vœʁ də/",
        "meaning": "berkat momentum / kondisi menguntungkan",
        "mnemonic": "Berbeda dari 'grâce à': menyoroti celah kesempatan yang terbuka oleh situasi tertentu.",
        "speakText": "à la faveur de",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-008",
      "title": "Ketepatan Preposisi Halus & Relasi Sebab Tak Langsung",
      "formula": "à la faveur de  •  au prix de  •  au détriment de  •  à défaut de  •  sous le coup de  •  à force de",
      "formulaReading": "/a la fa.vœʁ də/ • /o detʁi.mɑ̃ də/",
      "explanation": "Bedakan nuansa tipis antara penyebab positif momentum ('à la faveur de'), pengorbanan berat ('au prix de'), kerugian pihak ketiga ('au détriment de'), serta ketidakterelakkan reaksi ('sous le coup de').",
      "examples": [
        {
          "jp": "Ce progrès technique s’est parfois accompli au détriment de la biodiversité locale.",
          "reading": "/o de.tʁi.mɑ̃ də/",
          "id": "Kemajuan teknis ini terkadang tercapai dengan mengorbankan keanekaragaman hayati lokal."
        },
        {
          "jp": "À la faveur d’un consensus rare, l’assemblée a adopté cette charte dès juin.",
          "reading": "/a la fa.vœʁ dœ̃/",
          "id": "Berkat momentum konsensus yang langka, majelis langsung mengesahkan piagam ini di bulan Juni."
        }
      ]
    }
  },
  "fr-c2-u8-pola-terapan": {
    "headline": "Mengungkap Reaksi Sesaat Di Bawah Emosi",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-008 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Elle a publié cette réponse hâtive sous le coup d’une indignation tout à fait compréhensible.",
        "reading": "/su lə ku dyn/",
        "meaning": "Dia menerbitkan tanggapan terburu-buru tersebut di bawah dorongan kemarahan yang amat dapat dimaklumi.",
        "mnemonic": "Dorongan emosi sesaat -> sous le coup de.",
        "speakText": "Elle a publié cette réponse hâtive sous le coup d’une indignation tout à fait compréhensible.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "À force d’écoute et de pédagogie, l’équipe a dissipé les craintes initiales du quartier.",
        "reading": "/a fɔʁs de.kut/",
        "meaning": "Berkat kesabaran mendengar dan menjelaskan terus-menerus, tim menepis ketakutan awal warga.",
        "mnemonic": "Akumulasi ketekunan -> À force de...",
        "speakText": "À force d’écoute et de pédagogie, l’équipe a dissipé les craintes initiales du quartier.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "au prix de",
        "reading": "/o pʁi də/",
        "meaning": "dengan harga / pengorbanan berat",
        "mnemonic": "Menyoroti besarnya perjuangan, biaya, atau waktu yang dibayar demi meraih keberhasilan.",
        "speakText": "au prix de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à force de",
        "reading": "/a fɔʁs də/",
        "meaning": "berkat intensitas berulang tanpa henti",
        "mnemonic": "Menunjukkan akibat akumulatif setelah melatih, mencoba, atau menekan berulang kali.",
        "speakText": "à force de",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-008",
      "title": "Ketepatan Preposisi Halus & Relasi Sebab Tak Langsung",
      "formula": "à la faveur de  •  au prix de  •  au détriment de  •  à défaut de  •  sous le coup de  •  à force de",
      "formulaReading": "/a la fa.vœʁ də/ • /o detʁi.mɑ̃ də/",
      "explanation": "Bedakan nuansa tipis antara penyebab positif momentum ('à la faveur de'), pengorbanan berat ('au prix de'), kerugian pihak ketiga ('au détriment de'), serta ketidakterelakkan reaksi ('sous le coup de').",
      "examples": [
        {
          "jp": "Ce progrès technique s’est parfois accompli au détriment de la biodiversité locale.",
          "reading": "/o de.tʁi.mɑ̃ də/",
          "id": "Kemajuan teknis ini terkadang tercapai dengan mengorbankan keanekaragaman hayati lokal."
        },
        {
          "jp": "À la faveur d’un consensus rare, l’assemblée a adopté cette charte dès juin.",
          "reading": "/a la fa.vœʁ dœ̃/",
          "id": "Berkat momentum konsensus yang langka, majelis langsung mengesahkan piagam ini di bulan Juni."
        }
      ]
    }
  },
  "fr-c2-u8-dengar-baca": {
    "headline": "Menunjukkan Hasil Ketekunan Berulang",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Cette croissance rapide s’est malheureusement accomplie au détriment de la santé des sols.",
        "reading": "/o de.tʁi.mɑ̃ də/",
        "meaning": "Pertumbuhan cepat ini sayangnya tercapai dengan mengorbankan kesehatan lapisan tanah.",
        "mnemonic": "Dampak merugikan pihak lain -> au détriment de.",
        "speakText": "Cette croissance rapide s’est malheureusement accomplie au détriment de la santé des sols.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à la faveur de",
        "reading": "/a la fa.vœʁ də/",
        "meaning": "berkat momentum / kondisi menguntungkan",
        "mnemonic": "Berbeda dari 'grâce à': menyoroti celah kesempatan yang terbuka oleh situasi tertentu.",
        "speakText": "à la faveur de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "sous le coup de",
        "reading": "/su lə ku də/",
        "meaning": "di bawah dorongan sesaat (emosi/kejutan)",
        "mnemonic": "Menjelaskan ucapan atau keputusan tergesa-gesa akibat emosi mendadak maupun guncangan berita.",
        "speakText": "sous le coup de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "au prix de",
        "reading": "/o pʁi də/",
        "meaning": "dengan harga / pengorbanan berat",
        "mnemonic": "Menyoroti besarnya perjuangan, biaya, atau waktu yang dibayar demi meraih keberhasilan.",
        "speakText": "au prix de",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "par-delà",
        "reading": "/paʁ də.la/",
        "meaning": "melampaui sekat / melewati batas",
        "mnemonic": "Menyerukan visi pemersatu yang melampaui perbedaan golongan atau batas sementara.",
        "speakText": "par-delà",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-008",
      "title": "Ketepatan Preposisi Halus & Relasi Sebab Tak Langsung",
      "formula": "à la faveur de  •  au prix de  •  au détriment de  •  à défaut de  •  sous le coup de  •  à force de",
      "formulaReading": "/a la fa.vœʁ də/ • /o detʁi.mɑ̃ də/",
      "explanation": "Bedakan nuansa tipis antara penyebab positif momentum ('à la faveur de'), pengorbanan berat ('au prix de'), kerugian pihak ketiga ('au détriment de'), serta ketidakterelakkan reaksi ('sous le coup de').",
      "examples": [
        {
          "jp": "Ce progrès technique s’est parfois accompli au détriment de la biodiversité locale.",
          "reading": "/o de.tʁi.mɑ̃ də/",
          "id": "Kemajuan teknis ini terkadang tercapai dengan mengorbankan keanekaragaman hayati lokal."
        },
        {
          "jp": "À la faveur d’un consensus rare, l’assemblée a adopté cette charte dès juin.",
          "reading": "/a la fa.vœʁ dœ̃/",
          "id": "Berkat momentum konsensus yang langka, majelis langsung mengesahkan piagam ini di bulan Juni."
        }
      ]
    }
  },
  "fr-c2-u8-bicara-rakit": {
    "headline": "Menghindari Kesalahan Kontraksi Preposisi",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Presisi Preposisi & Relasi Sebab Halus'.",
    "items": [
      {
        "symbol": "Cette croissance rapide s’est malheureusement accomplie au détriment de la santé des sols.",
        "reading": "/o de.tʁi.mɑ̃ də/",
        "meaning": "Pertumbuhan cepat ini sayangnya tercapai dengan mengorbankan kesehatan lapisan tanah.",
        "mnemonic": "Dampak merugikan pihak lain -> au détriment de.",
        "speakText": "Cette croissance rapide s’est malheureusement accomplie au détriment de la santé des sols.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à défaut de",
        "reading": "/a de.fo də/",
        "meaning": "bilamana tidak tersedia (pengganti)",
        "mnemonic": "Tidak sekeras 'faute de': menawarkan alternatif kedua yang layak saat pilihan pertama absen.",
        "speakText": "à défaut de",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "À force d’écoute et de pédagogie, l’équipe a dissipé les craintes initiales du quartier.",
        "reading": "/a fɔʁs de.kut/",
        "meaning": "Berkat kesabaran mendengar dan menjelaskan terus-menerus, tim menepis ketakutan awal warga.",
        "mnemonic": "Akumulasi ketekunan -> À force de...",
        "speakText": "À force d’écoute et de pédagogie, l’équipe a dissipé les craintes initiales du quartier.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "au détriment de",
        "reading": "/o de.tʁi.mɑ̃ də/",
        "meaning": "dengan merugikan pihak / aspek lain",
        "mnemonic": "Mengungkapkan kritik etis bila suatu keuntungan diperoleh dengan mengorbankan kepentingan lain.",
        "speakText": "au détriment de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "moyennant",
        "reading": "/mwa.jɛ.nɑ̃/",
        "meaning": "dengan imbalan / syarat imbal balik",
        "mnemonic": "Preposisi tunggal (tanpa 'de'!) bermakna persyaratan pertukaran atau biaya yang disepakati.",
        "speakText": "moyennant",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-008",
      "title": "Ketepatan Preposisi Halus & Relasi Sebab Tak Langsung",
      "formula": "à la faveur de  •  au prix de  •  au détriment de  •  à défaut de  •  sous le coup de  •  à force de",
      "formulaReading": "/a la fa.vœʁ də/ • /o detʁi.mɑ̃ də/",
      "explanation": "Bedakan nuansa tipis antara penyebab positif momentum ('à la faveur de'), pengorbanan berat ('au prix de'), kerugian pihak ketiga ('au détriment de'), serta ketidakterelakkan reaksi ('sous le coup de').",
      "examples": [
        {
          "jp": "Ce progrès technique s’est parfois accompli au détriment de la biodiversité locale.",
          "reading": "/o de.tʁi.mɑ̃ də/",
          "id": "Kemajuan teknis ini terkadang tercapai dengan mengorbankan keanekaragaman hayati lokal."
        },
        {
          "jp": "À la faveur d’un consensus rare, l’assemblée a adopté cette charte dès juin.",
          "reading": "/a la fa.vœʁ dœ̃/",
          "id": "Berkat momentum konsensus yang langka, majelis langsung mengesahkan piagam ini di bulan Juni."
        }
      ]
    }
  },
  "fr-c2-u9-kosakata-dasar": {
    "headline": "Menghindari Benturan Ragam Di Esai C2",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Presisi Tiga Ragam: Sastra, Baku & Akrab' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "cet ouvrage rigoureux",
        "reading": "/sɛ.tu.vʁaʒ ʁi.ɡu.ʁø/",
        "meaning": "karya tulis terpelajar ini (ragam resmi)",
        "mnemonic": "Ganti kata santai *bouquin* dengan 'ouvrage' dalam ulasan akademis atau laporan sintesis.",
        "speakText": "cet ouvrage rigoureux",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "redoute vivement",
        "reading": "/ʁə.dut viv.mɑ̃/",
        "meaning": "amat mengkhawatirkan / mencemaskan (resmi)",
        "mnemonic": "Padanan resmi terpelajar untuk 'craindre beaucoup' (dan jauh dari kata akrab *flipper*!).",
        "speakText": "redoute vivement",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "dénigrer systématiquement",
        "reading": "/de.ni.ɡʁe/",
        "meaning": "merendahkan / mencela terus-menerus",
        "mnemonic": "Verba tepat bermutu C2 saat mengkritik sikap negatif terhadap ilmu atau inovasi.",
        "speakText": "dénigrer systématiquement",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Il convient d’éviter que cette regrettable méprise ne fragilise l’accord commun.",
        "reading": "/sɛt me.pʁiz/",
        "meaning": "Selayaknya mencegah agar kesalahpahaman patut disayangkan ini tidak merapuhkan kesepakatan bersama.",
        "mnemonic": "Keserasian ragam soutenu -> cette regrettable méprise.",
        "speakText": "Il convient d’éviter que cette regrettable méprise ne fragilise l’accord commun.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "une bévue manifeste",
        "reading": "/yn be.vy ma.ni.fɛst/",
        "meaning": "kekeliruan nyata yang memalukan (resmi)",
        "mnemonic": "Alternatif sastra/pers berwibawa untuk kata akrab *boulette* atau kata netral 'erreur'.",
        "speakText": "une bévue manifeste",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-009",
      "title": "Navigasi Tiga Ragam Bahasa: Soutenu, Courant & Lisan Alami",
      "formula": "redouter / craindre / redouter fort  •  le labeur / le travail / le boulot  •  subtiliser / voler / piquer",
      "formulaReading": "/lə la.bœʁ/ • /lə tʁa.vaj/ • /lə bu.lo/",
      "explanation": "Pada level DALF C2, pembelajar wajib peka membedakan diksi ragam sastra resmi ('soutenu'), netral baku ('courant'), serta percakapan santai namun berbudaya ('familier') tanpa mencampuradukkan gaya dalam satu paragraf.",
      "examples": [
        {
          "jp": "Cet artisan évoque avec fierté le dur labeur qu’exige la restauration des vitraux.",
          "reading": "/lə dyʁ la.bœʁ/",
          "id": "Perajin ini mengisahkan dengan bangga kerja keras yang dituntut oleh restorasi kaca patri."
        },
        {
          "jp": "Dans un billet satirique, le chroniqueur raille ce projet ficelé à la hâte.",
          "reading": "/fi.sə.le a la ɑt/",
          "id": "Dalam kolom satirnya, kolumnis itu menyindir proyek yang dirangkai tergesa-gesa tersebut."
        }
      ]
    }
  },
  "fr-c2-u9-kosakata-konteks": {
    "headline": "Memilah Kata Baku Dari Lisan Terlalu Santai",
    "subtitle": "Perluas kosakata 'Presisi Tiga Ragam: Sastra, Baku & Akrab' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "s’atteler à un labeur",
        "reading": "/sat.le a œ̃ la.bœʁ/",
        "meaning": "menyingsingkan lengan menekuni kerja keras",
        "mnemonic": "'le labeur' (= kerja tekun/berat di ragam soutenu) berlawanan kelas dengan *boulot* (familier).",
        "speakText": "s’atteler à un labeur",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "réside dans un bourg",
        "reading": "/ʁe.zid dɑ̃.zœ̃ buʁ/",
        "meaning": "bertempat tinggal / menetap di kota kecil",
        "mnemonic": "'résider' adalah padanan formal administratif untuk 'habiter' (hindari *crécher* dalam tulisan resmi).",
        "speakText": "réside dans un bourg",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "saisir pleinement",
        "reading": "/sɛ.ziʁ plɛn.mɑ̃/",
        "meaning": "menangkap makna / memahami seutuhnya",
        "mnemonic": "Jauh lebih berkelas dalam esai daripada *piger* (slang) atau sekadar mengulang 'comprendre'.",
        "speakText": "saisir pleinement",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Ce dictionnaire étymologique représente le fruit d’un long labeur collectif.",
        "reading": "/œ̃ lɔ̃ la.bœʁ/",
        "meaning": "Kamus etimologi ini merupakan buah kerja tekun kolektif dalam waktu panjang.",
        "mnemonic": "Diksi resmi 'kerja tekun' -> labeur.",
        "speakText": "Ce dictionnaire étymologique représente le fruit d’un long labeur collectif.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se fourvoient gravement",
        "reading": "/sə fuʁ.vwa ɡʁav.mɑ̃/",
        "meaning": "tersesat keliru secara serius (resmi)",
        "mnemonic": "Kata kerja soutenu elegan pengganti frasa polos 'se trompent lourdement'.",
        "speakText": "se fourvoient gravement",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-009",
      "title": "Navigasi Tiga Ragam Bahasa: Soutenu, Courant & Lisan Alami",
      "formula": "redouter / craindre / redouter fort  •  le labeur / le travail / le boulot  •  subtiliser / voler / piquer",
      "formulaReading": "/lə la.bœʁ/ • /lə tʁa.vaj/ • /lə bu.lo/",
      "explanation": "Pada level DALF C2, pembelajar wajib peka membedakan diksi ragam sastra resmi ('soutenu'), netral baku ('courant'), serta percakapan santai namun berbudaya ('familier') tanpa mencampuradukkan gaya dalam satu paragraf.",
      "examples": [
        {
          "jp": "Cet artisan évoque avec fierté le dur labeur qu’exige la restauration des vitraux.",
          "reading": "/lə dyʁ la.bœʁ/",
          "id": "Perajin ini mengisahkan dengan bangga kerja keras yang dituntut oleh restorasi kaca patri."
        },
        {
          "jp": "Dans un billet satirique, le chroniqueur raille ce projet ficelé à la hâte.",
          "reading": "/fi.sə.le a la ɑt/",
          "id": "Dalam kolom satirnya, kolumnis itu menyindir proyek yang dirangkai tergesa-gesa tersebut."
        }
      ]
    }
  },
  "fr-c2-u9-pola-utama": {
    "headline": "Menangkap Makna Idiom Satir Di Kolom Pers",
    "subtitle": "Pahami rumus GP-FR-C2-009 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "En résumant un entretien familier dans un rapport, on remplace « piger » par « saisir ».",
        "reading": "/sɛ.ziʁ/",
        "meaning": "Saat merangkum wawancara santai ke dalam laporan, kita mengganti « piger » menjadi « saisir ».",
        "mnemonic": "Padanan soutenu 'piger' -> saisir.",
        "speakText": "En résumant un entretien familier dans un rapport, on remplace « piger » par « saisir ».",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Les analystes redoutent que cette spéculation soudaine ne déstabilise tout le secteur.",
        "reading": "/le.za.na.list ʁə.dut/",
        "meaning": "Para analis mengkhawatirkan spekulasi mendadak ini dapat menggoyahkan seluruh sektor.",
        "mnemonic": "Ragam resmi laporan -> redoutent.",
        "speakText": "Les analystes redoutent que cette spéculation soudaine ne déstabilise tout le secteur.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "cet ouvrage rigoureux",
        "reading": "/sɛ.tu.vʁaʒ ʁi.ɡu.ʁø/",
        "meaning": "karya tulis terpelajar ini (ragam resmi)",
        "mnemonic": "Ganti kata santai *bouquin* dengan 'ouvrage' dalam ulasan akademis atau laporan sintesis.",
        "speakText": "cet ouvrage rigoureux",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "dénigrer systématiquement",
        "reading": "/de.ni.ɡʁe/",
        "meaning": "merendahkan / mencela terus-menerus",
        "mnemonic": "Verba tepat bermutu C2 saat mengkritik sikap negatif terhadap ilmu atau inovasi.",
        "speakText": "dénigrer systématiquement",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-009",
      "title": "Navigasi Tiga Ragam Bahasa: Soutenu, Courant & Lisan Alami",
      "formula": "redouter / craindre / redouter fort  •  le labeur / le travail / le boulot  •  subtiliser / voler / piquer",
      "formulaReading": "/lə la.bœʁ/ • /lə tʁa.vaj/ • /lə bu.lo/",
      "explanation": "Pada level DALF C2, pembelajar wajib peka membedakan diksi ragam sastra resmi ('soutenu'), netral baku ('courant'), serta percakapan santai namun berbudaya ('familier') tanpa mencampuradukkan gaya dalam satu paragraf.",
      "examples": [
        {
          "jp": "Cet artisan évoque avec fierté le dur labeur qu’exige la restauration des vitraux.",
          "reading": "/lə dyʁ la.bœʁ/",
          "id": "Perajin ini mengisahkan dengan bangga kerja keras yang dituntut oleh restorasi kaca patri."
        },
        {
          "jp": "Dans un billet satirique, le chroniqueur raille ce projet ficelé à la hâte.",
          "reading": "/fi.sə.le a la ɑt/",
          "id": "Dalam kolom satirnya, kolumnis itu menyindir proyek yang dirangkai tergesa-gesa tersebut."
        }
      ]
    }
  },
  "fr-c2-u9-pola-terapan": {
    "headline": "Menguasai Diksi Terhormat Laporan Resmi",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-009 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Cet essai exigeant offre une synthèse limpide à quiconque veut appréhender ce sujet.",
        "reading": "/a.pʁe.ɑ̃.de/",
        "meaning": "Esai menantang ini menyajikan sintesis jernih bagi siapa pun yang ingin menyelami topik ini.",
        "mnemonic": "'appréhender un sujet' = memahami secara utuh.",
        "speakText": "Cet essai exigeant offre une synthèse limpide à quiconque veut appréhender ce sujet.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "Plutôt que d’improviser dans la hâte, le conseil s’est avisé de solliciter une expertise.",
        "reading": "/sɔ.li.si.te yn ɛks.pɛʁ.tiz/",
        "meaning": "Alih-alih berimprovisasi tergesa-gesa, dewan berinisiatif meminta pendapat pakar.",
        "mnemonic": "Permintaan resmi kelembagaan -> solliciter.",
        "speakText": "Plutôt que d’improviser dans la hâte, le conseil s’est avisé de solliciter une expertise.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "redoute vivement",
        "reading": "/ʁə.dut viv.mɑ̃/",
        "meaning": "amat mengkhawatirkan / mencemaskan (resmi)",
        "mnemonic": "Padanan resmi terpelajar untuk 'craindre beaucoup' (dan jauh dari kata akrab *flipper*!).",
        "speakText": "redoute vivement",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "réside dans un bourg",
        "reading": "/ʁe.zid dɑ̃.zœ̃ buʁ/",
        "meaning": "bertempat tinggal / menetap di kota kecil",
        "mnemonic": "'résider' adalah padanan formal administratif untuk 'habiter' (hindari *crécher* dalam tulisan resmi).",
        "speakText": "réside dans un bourg",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-009",
      "title": "Navigasi Tiga Ragam Bahasa: Soutenu, Courant & Lisan Alami",
      "formula": "redouter / craindre / redouter fort  •  le labeur / le travail / le boulot  •  subtiliser / voler / piquer",
      "formulaReading": "/lə la.bœʁ/ • /lə tʁa.vaj/ • /lə bu.lo/",
      "explanation": "Pada level DALF C2, pembelajar wajib peka membedakan diksi ragam sastra resmi ('soutenu'), netral baku ('courant'), serta percakapan santai namun berbudaya ('familier') tanpa mencampuradukkan gaya dalam satu paragraf.",
      "examples": [
        {
          "jp": "Cet artisan évoque avec fierté le dur labeur qu’exige la restauration des vitraux.",
          "reading": "/lə dyʁ la.bœʁ/",
          "id": "Perajin ini mengisahkan dengan bangga kerja keras yang dituntut oleh restorasi kaca patri."
        },
        {
          "jp": "Dans un billet satirique, le chroniqueur raille ce projet ficelé à la hâte.",
          "reading": "/fi.sə.le a la ɑt/",
          "id": "Dalam kolom satirnya, kolumnis itu menyindir proyek yang dirangkai tergesa-gesa tersebut."
        }
      ]
    }
  },
  "fr-c2-u9-dengar-baca": {
    "headline": "Menafsirkan Sindiran Halus Dalam Siniar",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Il convient d’éviter que cette regrettable méprise ne fragilise l’accord commun.",
        "reading": "/sɛt me.pʁiz/",
        "meaning": "Selayaknya mencegah agar kesalahpahaman patut disayangkan ini tidak merapuhkan kesepakatan bersama.",
        "mnemonic": "Keserasian ragam soutenu -> cette regrettable méprise.",
        "speakText": "Il convient d’éviter que cette regrettable méprise ne fragilise l’accord commun.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "dénigrer systématiquement",
        "reading": "/de.ni.ɡʁe/",
        "meaning": "merendahkan / mencela terus-menerus",
        "mnemonic": "Verba tepat bermutu C2 saat mengkritik sikap negatif terhadap ilmu atau inovasi.",
        "speakText": "dénigrer systématiquement",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "s’atteler à un labeur",
        "reading": "/sat.le a œ̃ la.bœʁ/",
        "meaning": "menyingsingkan lengan menekuni kerja keras",
        "mnemonic": "'le labeur' (= kerja tekun/berat di ragam soutenu) berlawanan kelas dengan *boulot* (familier).",
        "speakText": "s’atteler à un labeur",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "redoute vivement",
        "reading": "/ʁə.dut viv.mɑ̃/",
        "meaning": "amat mengkhawatirkan / mencemaskan (resmi)",
        "mnemonic": "Padanan resmi terpelajar untuk 'craindre beaucoup' (dan jauh dari kata akrab *flipper*!).",
        "speakText": "redoute vivement",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "se fourvoient gravement",
        "reading": "/sə fuʁ.vwa ɡʁav.mɑ̃/",
        "meaning": "tersesat keliru secara serius (resmi)",
        "mnemonic": "Kata kerja soutenu elegan pengganti frasa polos 'se trompent lourdement'.",
        "speakText": "se fourvoient gravement",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-009",
      "title": "Navigasi Tiga Ragam Bahasa: Soutenu, Courant & Lisan Alami",
      "formula": "redouter / craindre / redouter fort  •  le labeur / le travail / le boulot  •  subtiliser / voler / piquer",
      "formulaReading": "/lə la.bœʁ/ • /lə tʁa.vaj/ • /lə bu.lo/",
      "explanation": "Pada level DALF C2, pembelajar wajib peka membedakan diksi ragam sastra resmi ('soutenu'), netral baku ('courant'), serta percakapan santai namun berbudaya ('familier') tanpa mencampuradukkan gaya dalam satu paragraf.",
      "examples": [
        {
          "jp": "Cet artisan évoque avec fierté le dur labeur qu’exige la restauration des vitraux.",
          "reading": "/lə dyʁ la.bœʁ/",
          "id": "Perajin ini mengisahkan dengan bangga kerja keras yang dituntut oleh restorasi kaca patri."
        },
        {
          "jp": "Dans un billet satirique, le chroniqueur raille ce projet ficelé à la hâte.",
          "reading": "/fi.sə.le a la ɑt/",
          "id": "Dalam kolom satirnya, kolumnis itu menyindir proyek yang dirangkai tergesa-gesa tersebut."
        }
      ]
    }
  },
  "fr-c2-u9-bicara-rakit": {
    "headline": "Mengubah Kutipan Lisan Ke Sintesis Baku",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Presisi Tiga Ragam: Sastra, Baku & Akrab'.",
    "items": [
      {
        "symbol": "Il convient d’éviter que cette regrettable méprise ne fragilise l’accord commun.",
        "reading": "/sɛt me.pʁiz/",
        "meaning": "Selayaknya mencegah agar kesalahpahaman patut disayangkan ini tidak merapuhkan kesepakatan bersama.",
        "mnemonic": "Keserasian ragam soutenu -> cette regrettable méprise.",
        "speakText": "Il convient d’éviter que cette regrettable méprise ne fragilise l’accord commun.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "une bévue manifeste",
        "reading": "/yn be.vy ma.ni.fɛst/",
        "meaning": "kekeliruan nyata yang memalukan (resmi)",
        "mnemonic": "Alternatif sastra/pers berwibawa untuk kata akrab *boulette* atau kata netral 'erreur'.",
        "speakText": "une bévue manifeste",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "Plutôt que d’improviser dans la hâte, le conseil s’est avisé de solliciter une expertise.",
        "reading": "/sɔ.li.si.te yn ɛks.pɛʁ.tiz/",
        "meaning": "Alih-alih berimprovisasi tergesa-gesa, dewan berinisiatif meminta pendapat pakar.",
        "mnemonic": "Permintaan resmi kelembagaan -> solliciter.",
        "speakText": "Plutôt que d’improviser dans la hâte, le conseil s’est avisé de solliciter une expertise.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "cet ouvrage rigoureux",
        "reading": "/sɛ.tu.vʁaʒ ʁi.ɡu.ʁø/",
        "meaning": "karya tulis terpelajar ini (ragam resmi)",
        "mnemonic": "Ganti kata santai *bouquin* dengan 'ouvrage' dalam ulasan akademis atau laporan sintesis.",
        "speakText": "cet ouvrage rigoureux",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "saisir pleinement",
        "reading": "/sɛ.ziʁ plɛn.mɑ̃/",
        "meaning": "menangkap makna / memahami seutuhnya",
        "mnemonic": "Jauh lebih berkelas dalam esai daripada *piger* (slang) atau sekadar mengulang 'comprendre'.",
        "speakText": "saisir pleinement",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-009",
      "title": "Navigasi Tiga Ragam Bahasa: Soutenu, Courant & Lisan Alami",
      "formula": "redouter / craindre / redouter fort  •  le labeur / le travail / le boulot  •  subtiliser / voler / piquer",
      "formulaReading": "/lə la.bœʁ/ • /lə tʁa.vaj/ • /lə bu.lo/",
      "explanation": "Pada level DALF C2, pembelajar wajib peka membedakan diksi ragam sastra resmi ('soutenu'), netral baku ('courant'), serta percakapan santai namun berbudaya ('familier') tanpa mencampuradukkan gaya dalam satu paragraf.",
      "examples": [
        {
          "jp": "Cet artisan évoque avec fierté le dur labeur qu’exige la restauration des vitraux.",
          "reading": "/lə dyʁ la.bœʁ/",
          "id": "Perajin ini mengisahkan dengan bangga kerja keras yang dituntut oleh restorasi kaca patri."
        },
        {
          "jp": "Dans un billet satirique, le chroniqueur raille ce projet ficelé à la hâte.",
          "reading": "/fi.sə.le a la ɑt/",
          "id": "Dalam kolom satirnya, kolumnis itu menyindir proyek yang dirangkai tergesa-gesa tersebut."
        }
      ]
    }
  },
  "fr-c2-u10-kosakata-dasar": {
    "headline": "Menolak Penyederhanaan Pandangan Hitam-Putih",
    "subtitle": "Kenali 4 kata & frasa kunci pertama pada 'Debat Tingkat Pakar & Penguasaan Total C2' lengkap dengan IPA dan konteks.",
    "items": [
      {
        "symbol": "bannir tout manichéisme",
        "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
        "meaning": "menyingkirkan sikap hitam-putih mutlak",
        "mnemonic": "Kalimat kunci penolakan oversimplifikasi yang langsung menunjukkan kedewasaan bernalar C2.",
        "speakText": "bannir tout manichéisme",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "souscris pleinement à",
        "reading": "/sus.kʁi plɛn.mɑ̃ a/",
        "meaning": "saya sependapat sepenuhnya terhadap",
        "mnemonic": "Ingat preposisi wajib: 'souscrire À' suatu tesis atau catatan keberatan.",
        "speakText": "souscris pleinement à",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "à l’épreuve des faits",
        "reading": "/a le.pʁœv de fɛ/",
        "meaning": "di hadapan ujian kenyataan lapangan",
        "mnemonic": "Penguji nyata bagi setiap model ekonomi atau kebijakan sosial yang terdengar manis di atas kertas.",
        "speakText": "à l’épreuve des faits",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Plutôt que d’opposer efficacité et solidarité, il convient de bannir tout manichéisme.",
        "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
        "meaning": "Alih-alih mempertentangkan efisiensi dan solidaritas, selayaknya kita menyingkirkan pandangan hitam-putih.",
        "mnemonic": "Menolak dikotomi kaku -> bannir tout manichéisme.",
        "speakText": "Plutôt que d’opposer efficacité et solidarité, il convient de bannir tout manichéisme.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "c’est sur ce point qu’achoppe",
        "reading": "/ka.ʃɔp/",
        "meaning": "tepat pada poin inilah tersandung / macet",
        "mnemonic": "'achopper sur' berarti tersandung kendala penentu yang menggagalkan kelanjutan rencana.",
        "speakText": "c’est sur ce point qu’achoppe",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-010",
      "title": "Kohesi Retoris, Mengurai Dikotomi & Debat Tingkat Pakar",
      "formula": "Prendre acte de  •  Souscrire pleinement à  •  Bannir tout manichéisme  •  Là où le bât blesse  •  À l’épreuve des faits",
      "formulaReading": "/bɑ̃.niʁ tu ma.ni.ke.ism/ • /a le.pʁœv de fɛ/",
      "explanation": "Rangkai seluruh perangkat bahasa tingkat DALF C2 untuk menyintesis dossier kompleks, menghindari penyederhanaan hitam-putih, dan memimpin tanya-jawab kritis bersama tim penguji.",
      "examples": [
        {
          "jp": "Il importe avant tout de bannir tout manichéisme face à une mutation technologique aussi vaste.",
          "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
          "id": "Yang paling utama adalah menyingkirkan pandangan hitam-putih menghadapi perubahan teknologi seluas ini."
        },
        {
          "jp": "Cette belle promesse théorique résiste hélas difficilement à l’épreuve des faits observés.",
          "reading": "/a le.pʁœv de fɛ/",
          "id": "Janji teoretis yang indah ini sayangnya sulit bertahan di hadapan ujian kenyataan lapangan."
        }
      ]
    }
  },
  "fr-c2-u10-kosakata-konteks": {
    "headline": "Menyatakan Dukungan Bernalar Souscrire À",
    "subtitle": "Perluas kosakata 'Debat Tingkat Pakar & Penguasaan Total C2' dalam konteks situasi harian di Prancis.",
    "items": [
      {
        "symbol": "prendre acte de",
        "reading": "/pʁɑ̃dʁ akt də/",
        "meaning": "mencatat resmi sebagai fakta dasar",
        "mnemonic": "Menunjukkan sikap realistis yang mengakui suatu kenyataan baru sebelum menyusun tanggapan kritis.",
        "speakText": "prendre acte de",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "une opposition stérile",
        "reading": "/yn ɔ.po.zi.sjɔ̃ ste.ʁil/",
        "meaning": "pertentangan mandul tanpa solusi",
        "mnemonic": "Mengajak audiens atau penguji melampaui perdebatan dua kubu yang saling menyalahkan tanpa hasil.",
        "speakText": "une opposition stérile",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "étayer chaque affirmation",
        "reading": "/e.tɛ.je ʃak a.fiʁ.ma.sjɔ̃/",
        "meaning": "menopang tiap klaim dengan bukti",
        "mnemonic": "Kewajiban ilmiah dasar dalam naskah akademik: jangan pernah melempar tuduhan tanpa fakta teruji.",
        "speakText": "étayer chaque affirmation",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "Je souscris pleinement à votre prudence méthodologique concernant l’usage des sondages.",
        "reading": "/ʒə sus.kʁi plɛn.mɑ̃/",
        "meaning": "Saya sependapat sepenuhnya terhadap kehati-hatian metodologis Anda mengenai pemakaian jajak pendapat.",
        "mnemonic": "'souscrire pleinement à' = menyetujui bernalar.",
        "speakText": "Je souscris pleinement à votre prudence méthodologique concernant l’usage des sondages.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "concilier audace et mesure",
        "reading": "/kɔ̃.si.lje o.das/",
        "meaning": "menyelaraskan keberanian visi dengan kewaspadaan",
        "mnemonic": "Ciri khas simpulan paripurna DALF C2 yang menenangkan dua pihak berseteru sekaligus.",
        "speakText": "concilier audace et mesure",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-010",
      "title": "Kohesi Retoris, Mengurai Dikotomi & Debat Tingkat Pakar",
      "formula": "Prendre acte de  •  Souscrire pleinement à  •  Bannir tout manichéisme  •  Là où le bât blesse  •  À l’épreuve des faits",
      "formulaReading": "/bɑ̃.niʁ tu ma.ni.ke.ism/ • /a le.pʁœv de fɛ/",
      "explanation": "Rangkai seluruh perangkat bahasa tingkat DALF C2 untuk menyintesis dossier kompleks, menghindari penyederhanaan hitam-putih, dan memimpin tanya-jawab kritis bersama tim penguji.",
      "examples": [
        {
          "jp": "Il importe avant tout de bannir tout manichéisme face à une mutation technologique aussi vaste.",
          "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
          "id": "Yang paling utama adalah menyingkirkan pandangan hitam-putih menghadapi perubahan teknologi seluas ini."
        },
        {
          "jp": "Cette belle promesse théorique résiste hélas difficilement à l’épreuve des faits observés.",
          "reading": "/a le.pʁœv de fɛ/",
          "id": "Janji teoretis yang indah ini sayangnya sulit bertahan di hadapan ujian kenyataan lapangan."
        }
      ]
    }
  },
  "fr-c2-u10-pola-utama": {
    "headline": "Menunjuk Titik Sumbatan Argumen Achopper",
    "subtitle": "Pahami rumus GP-FR-C2-010 sebelum merangkai kalimat utuh.",
    "items": [
      {
        "symbol": "Toutes ces théories séduisantes révèlent vite leurs angles morts à l’épreuve des faits.",
        "reading": "/a le.pʁœv de fɛ/",
        "meaning": "Semua teori menggoda tersebut cepat menyingkap titik butanya di hadapan ujian kenyataan.",
        "mnemonic": "Ujian praktik nyata -> à l’épreuve des faits.",
        "speakText": "Toutes ces théories séduisantes révèlent vite leurs angles morts à l’épreuve des faits.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "C’est précisément sur le partage équitable des coûts qu’achoppe aujourd’hui l’accord.",
        "reading": "/ka.ʃɔp o.ʒuʁ.dɥi/",
        "meaning": "Justru pada pembagian biaya yang adillah kesepakatan hari ini mengalami kebuntuan.",
        "mnemonic": "Penyorotan + 'achopper sur' -> C’est sur ... qu’achoppe.",
        "speakText": "C’est précisément sur le partage équitable des coûts qu’achoppe aujourd’hui l’accord.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "bannir tout manichéisme",
        "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
        "meaning": "menyingkirkan sikap hitam-putih mutlak",
        "mnemonic": "Kalimat kunci penolakan oversimplifikasi yang langsung menunjukkan kedewasaan bernalar C2.",
        "speakText": "bannir tout manichéisme",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "à l’épreuve des faits",
        "reading": "/a le.pʁœv de fɛ/",
        "meaning": "di hadapan ujian kenyataan lapangan",
        "mnemonic": "Penguji nyata bagi setiap model ekonomi atau kebijakan sosial yang terdengar manis di atas kertas.",
        "speakText": "à l’épreuve des faits",
        "firstExerciseIndex": 3
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-010",
      "title": "Kohesi Retoris, Mengurai Dikotomi & Debat Tingkat Pakar",
      "formula": "Prendre acte de  •  Souscrire pleinement à  •  Bannir tout manichéisme  •  Là où le bât blesse  •  À l’épreuve des faits",
      "formulaReading": "/bɑ̃.niʁ tu ma.ni.ke.ism/ • /a le.pʁœv de fɛ/",
      "explanation": "Rangkai seluruh perangkat bahasa tingkat DALF C2 untuk menyintesis dossier kompleks, menghindari penyederhanaan hitam-putih, dan memimpin tanya-jawab kritis bersama tim penguji.",
      "examples": [
        {
          "jp": "Il importe avant tout de bannir tout manichéisme face à une mutation technologique aussi vaste.",
          "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
          "id": "Yang paling utama adalah menyingkirkan pandangan hitam-putih menghadapi perubahan teknologi seluas ini."
        },
        {
          "jp": "Cette belle promesse théorique résiste hélas difficilement à l’épreuve des faits observés.",
          "reading": "/a le.pʁœv de fɛ/",
          "id": "Janji teoretis yang indah ini sayangnya sulit bertahan di hadapan ujian kenyataan lapangan."
        }
      ]
    }
  },
  "fr-c2-u10-pola-terapan": {
    "headline": "Menguji Teori Di Hadapan Kenyataan",
    "subtitle": "Hindari kesalahan umum saat menerapkan GP-FR-C2-010 dalam konteks nyata.",
    "items": [
      {
        "symbol": "Prenons acte de cette évolution durable afin d’adapter lucidement nos institutions.",
        "reading": "/pʁə.nɔ̃.zakt/",
        "meaning": "Mari catat sebagai fakta perkembangan jangka panjang ini guna menyesuaikan lembaga kita secara jernih.",
        "mnemonic": "Mengakui realitas dasar -> Prenons acte de.",
        "speakText": "Prenons acte de cette évolution durable afin d’adapter lucidement nos institutions.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "En guise d’ouverture, il importerait d’élever le débat au-delà des intérêts immédiats.",
        "reading": "/ɑ̃ ɡiz du.vɛʁ.tyʁ/",
        "meaning": "Sebagai penutup yang membuka wawasan, selayaknya mengangkat diskusi melampaui kepentingan sesaat.",
        "mnemonic": "Penutup berwawasan -> En guise d’ouverture,",
        "speakText": "En guise d’ouverture, il importerait d’élever le débat au-delà des intérêts immédiats.",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "souscris pleinement à",
        "reading": "/sus.kʁi plɛn.mɑ̃ a/",
        "meaning": "saya sependapat sepenuhnya terhadap",
        "mnemonic": "Ingat preposisi wajib: 'souscrire À' suatu tesis atau catatan keberatan.",
        "speakText": "souscris pleinement à",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "une opposition stérile",
        "reading": "/yn ɔ.po.zi.sjɔ̃ ste.ʁil/",
        "meaning": "pertentangan mandul tanpa solusi",
        "mnemonic": "Mengajak audiens atau penguji melampaui perdebatan dua kubu yang saling menyalahkan tanpa hasil.",
        "speakText": "une opposition stérile",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-010",
      "title": "Kohesi Retoris, Mengurai Dikotomi & Debat Tingkat Pakar",
      "formula": "Prendre acte de  •  Souscrire pleinement à  •  Bannir tout manichéisme  •  Là où le bât blesse  •  À l’épreuve des faits",
      "formulaReading": "/bɑ̃.niʁ tu ma.ni.ke.ism/ • /a le.pʁœv de fɛ/",
      "explanation": "Rangkai seluruh perangkat bahasa tingkat DALF C2 untuk menyintesis dossier kompleks, menghindari penyederhanaan hitam-putih, dan memimpin tanya-jawab kritis bersama tim penguji.",
      "examples": [
        {
          "jp": "Il importe avant tout de bannir tout manichéisme face à une mutation technologique aussi vaste.",
          "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
          "id": "Yang paling utama adalah menyingkirkan pandangan hitam-putih menghadapi perubahan teknologi seluas ini."
        },
        {
          "jp": "Cette belle promesse théorique résiste hélas difficilement à l’épreuve des faits observés.",
          "reading": "/a le.pʁœv de fɛ/",
          "id": "Janji teoretis yang indah ini sayangnya sulit bertahan di hadapan ujian kenyataan lapangan."
        }
      ]
    }
  },
  "fr-c2-u10-dengar-baca": {
    "headline": "Mencatat Fakta Realitas Tanpa Tunduk",
    "subtitle": "Latih kepekaan telinga dan pemahaman teks C2 melalui dialog utuh.",
    "items": [
      {
        "symbol": "Plutôt que d’opposer efficacité et solidarité, il convient de bannir tout manichéisme.",
        "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
        "meaning": "Alih-alih mempertentangkan efisiensi dan solidaritas, selayaknya kita menyingkirkan pandangan hitam-putih.",
        "mnemonic": "Menolak dikotomi kaku -> bannir tout manichéisme.",
        "speakText": "Plutôt que d’opposer efficacité et solidarité, il convient de bannir tout manichéisme.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "à l’épreuve des faits",
        "reading": "/a le.pʁœv de fɛ/",
        "meaning": "di hadapan ujian kenyataan lapangan",
        "mnemonic": "Penguji nyata bagi setiap model ekonomi atau kebijakan sosial yang terdengar manis di atas kertas.",
        "speakText": "à l’épreuve des faits",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "prendre acte de",
        "reading": "/pʁɑ̃dʁ akt də/",
        "meaning": "mencatat resmi sebagai fakta dasar",
        "mnemonic": "Menunjukkan sikap realistis yang mengakui suatu kenyataan baru sebelum menyusun tanggapan kritis.",
        "speakText": "prendre acte de",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "souscris pleinement à",
        "reading": "/sus.kʁi plɛn.mɑ̃ a/",
        "meaning": "saya sependapat sepenuhnya terhadap",
        "mnemonic": "Ingat preposisi wajib: 'souscrire À' suatu tesis atau catatan keberatan.",
        "speakText": "souscris pleinement à",
        "firstExerciseIndex": 4
      },
      {
        "symbol": "concilier audace et mesure",
        "reading": "/kɔ̃.si.lje o.das/",
        "meaning": "menyelaraskan keberanian visi dengan kewaspadaan",
        "mnemonic": "Ciri khas simpulan paripurna DALF C2 yang menenangkan dua pihak berseteru sekaligus.",
        "speakText": "concilier audace et mesure",
        "firstExerciseIndex": 7
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-010",
      "title": "Kohesi Retoris, Mengurai Dikotomi & Debat Tingkat Pakar",
      "formula": "Prendre acte de  •  Souscrire pleinement à  •  Bannir tout manichéisme  •  Là où le bât blesse  •  À l’épreuve des faits",
      "formulaReading": "/bɑ̃.niʁ tu ma.ni.ke.ism/ • /a le.pʁœv de fɛ/",
      "explanation": "Rangkai seluruh perangkat bahasa tingkat DALF C2 untuk menyintesis dossier kompleks, menghindari penyederhanaan hitam-putih, dan memimpin tanya-jawab kritis bersama tim penguji.",
      "examples": [
        {
          "jp": "Il importe avant tout de bannir tout manichéisme face à une mutation technologique aussi vaste.",
          "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
          "id": "Yang paling utama adalah menyingkirkan pandangan hitam-putih menghadapi perubahan teknologi seluas ini."
        },
        {
          "jp": "Cette belle promesse théorique résiste hélas difficilement à l’épreuve des faits observés.",
          "reading": "/a le.pʁœv de fɛ/",
          "id": "Janji teoretis yang indah ini sayangnya sulit bertahan di hadapan ujian kenyataan lapangan."
        }
      ]
    }
  },
  "fr-c2-u10-bicara-rakit": {
    "headline": "Menjaga Kejernihan Dialektika Lisan",
    "subtitle": "Produksi kalimat tertulis dan lisan aktif seputar 'Debat Tingkat Pakar & Penguasaan Total C2'.",
    "items": [
      {
        "symbol": "Plutôt que d’opposer efficacité et solidarité, il convient de bannir tout manichéisme.",
        "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
        "meaning": "Alih-alih mempertentangkan efisiensi dan solidaritas, selayaknya kita menyingkirkan pandangan hitam-putih.",
        "mnemonic": "Menolak dikotomi kaku -> bannir tout manichéisme.",
        "speakText": "Plutôt que d’opposer efficacité et solidarité, il convient de bannir tout manichéisme.",
        "firstExerciseIndex": 0
      },
      {
        "symbol": "c’est sur ce point qu’achoppe",
        "reading": "/ka.ʃɔp/",
        "meaning": "tepat pada poin inilah tersandung / macet",
        "mnemonic": "'achopper sur' berarti tersandung kendala penentu yang menggagalkan kelanjutan rencana.",
        "speakText": "c’est sur ce point qu’achoppe",
        "firstExerciseIndex": 1
      },
      {
        "symbol": "En guise d’ouverture, il importerait d’élever le débat au-delà des intérêts immédiats.",
        "reading": "/ɑ̃ ɡiz du.vɛʁ.tyʁ/",
        "meaning": "Sebagai penutup yang membuka wawasan, selayaknya mengangkat diskusi melampaui kepentingan sesaat.",
        "mnemonic": "Penutup berwawasan -> En guise d’ouverture,",
        "speakText": "En guise d’ouverture, il importerait d’élever le débat au-delà des intérêts immédiats.",
        "firstExerciseIndex": 2
      },
      {
        "symbol": "bannir tout manichéisme",
        "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
        "meaning": "menyingkirkan sikap hitam-putih mutlak",
        "mnemonic": "Kalimat kunci penolakan oversimplifikasi yang langsung menunjukkan kedewasaan bernalar C2.",
        "speakText": "bannir tout manichéisme",
        "firstExerciseIndex": 3
      },
      {
        "symbol": "étayer chaque affirmation",
        "reading": "/e.tɛ.je ʃak a.fiʁ.ma.sjɔ̃/",
        "meaning": "menopang tiap klaim dengan bukti",
        "mnemonic": "Kewajiban ilmiah dasar dalam naskah akademik: jangan pernah melempar tuduhan tanpa fakta teruji.",
        "speakText": "étayer chaque affirmation",
        "firstExerciseIndex": 5
      }
    ],
    "grammarSummary": {
      "code": "GP-FR-C2-010",
      "title": "Kohesi Retoris, Mengurai Dikotomi & Debat Tingkat Pakar",
      "formula": "Prendre acte de  •  Souscrire pleinement à  •  Bannir tout manichéisme  •  Là où le bât blesse  •  À l’épreuve des faits",
      "formulaReading": "/bɑ̃.niʁ tu ma.ni.ke.ism/ • /a le.pʁœv de fɛ/",
      "explanation": "Rangkai seluruh perangkat bahasa tingkat DALF C2 untuk menyintesis dossier kompleks, menghindari penyederhanaan hitam-putih, dan memimpin tanya-jawab kritis bersama tim penguji.",
      "examples": [
        {
          "jp": "Il importe avant tout de bannir tout manichéisme face à une mutation technologique aussi vaste.",
          "reading": "/bɑ̃.niʁ tu ma.ni.ke.ism/",
          "id": "Yang paling utama adalah menyingkirkan pandangan hitam-putih menghadapi perubahan teknologi seluas ini."
        },
        {
          "jp": "Cette belle promesse théorique résiste hélas difficilement à l’épreuve des faits observés.",
          "reading": "/a le.pʁœv de fɛ/",
          "id": "Janji teoretis yang indah ini sayangnya sulit bertahan di hadapan ujian kenyataan lapangan."
        }
      ]
    }
  }
}
