export interface LevelNodePreviewInfo {
  chips: string[]
  kanaScript?: 'hiragana' | 'katakana' | 'kanji'
  showGrammarLink?: boolean
  grammarCode?: string
}

export const NODE_PREVIEWS_N4_N3: Record<string, LevelNodePreviewInfo> = {
  // =========================================================================
  // JLPT N4 — 50 Lesson Node Previews
  // =========================================================================
  // Unit 1: Permohonan Sangat Sopan di Kantor (GP-JA-N4-001)
  'n4-u1-kosakata': {
    chips: ['資料・書類', '受付・確認', 'Kosakata Kantor'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },
  'n4-u1-pola-utama': {
    chips: ['～ていただけませんか', 'Permohonan Sopan', 'Etika Kantor'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },
  'n4-u1-dengar-baca': {
    chips: ['恐れ入りますが', 'ご記入いただけませんか', 'Situasi Kantor'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },
  'n4-u1-bicara-rakit': {
    chips: ['チェックしていただけませんか', '貸していただけませんか', 'Bicara & Rakit'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },
  'n4-u1-tes-akhir': {
    chips: ['Evaluasi Unit 1', '～ていただけませんか', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },

  // Unit 2: Keadaan Hasil Aksi Disengaja (GP-JA-N4-002)
  'n4-u2-kosakata': {
    chips: ['倉庫・引き出し', '貼る・並べる', 'Kosakata Ruang'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },
  'n4-u2-pola-utama': {
    chips: ['～てあります', 'Keadaan Hasil Aksi', 'Partikel が'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },
  'n4-u2-dengar-baca': {
    chips: ['予約してあります', '全員分・出張', 'Persiapan Ruang'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },
  'n4-u2-bicara-rakit': {
    chips: ['飾ってあります', '置いてあります', 'Laporan Kondisi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },
  'n4-u2-tes-akhir': {
    chips: ['Evaluasi Unit 2', '～てあります', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },

  // Unit 3: Bentuk Keharusan & Aturan Kerja (GP-JA-N4-003)
  'n4-u3-kosakata': {
    chips: ['遅刻・必ず', '健康保険証', 'Aturan & Jadwal'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },
  'n4-u3-pola-utama': {
    chips: ['～なければなりません', 'Bentuk Keharusan', 'Konjugasi ない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },
  'n4-u3-dengar-baca': {
    chips: ['作業中・市役所', '先に失礼します', 'Prosedur Kerja'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },
  'n4-u3-bicara-rakit': {
    chips: ['電源を切らなければ', '作業靴を履く', 'Kewajiban Tim'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },
  'n4-u3-tes-akhir': {
    chips: ['Evaluasi Unit 3', '～なければなりません', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },

  // Unit 4: Bentuk Potensial: Kemampuan & Fasilitas (GP-JA-N4-004)
  'n4-u4-kosakata': {
    chips: ['操作・無料', '話せます・使えます', 'Keahlian Kerja'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },
  'n4-u4-pola-utama': {
    chips: ['～られる / ～える', 'Bentuk Potensial', 'Kemampuan & Izin'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },
  'n4-u4-dengar-baca': {
    chips: ['大浴場・免許', 'お金がおろせます', 'Kemampuan & Layanan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },
  'n4-u4-bicara-rakit': {
    chips: ['料理が作れます', 'ICカードが使えますか', 'Unjuk Keahlian'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },
  'n4-u4-tes-akhir': {
    chips: ['Evaluasi Unit 4', 'Bentuk Potensial', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },

  // Unit 5: Memberi & Menerima Bantuan (GP-JA-N4-005)
  'n4-u5-kosakata': {
    chips: ['引っ越し・運ぶ', '案内・手伝う', 'Kerja Sama Tim'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },
  'n4-u5-pola-utama': {
    chips: ['～てあげる', '～てくれる', '～てもらう'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },
  'n4-u5-dengar-baca': {
    chips: ['作ってくれました', '教えてもらいました', 'Bantuan Rekan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },
  'n4-u5-bicara-rakit': {
    chips: ['翻訳してもらいました', '送ってくれました', 'Saling Membantu'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },
  'n4-u5-tes-akhir': {
    chips: ['Evaluasi Unit 5', 'Memberi & Menerima', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },

  // Unit 6: Saran Sebaiknya: Kesehatan & Harian (GP-JA-N4-006)
  'n4-u6-kosakata': {
    chips: ['お腹が痛い', '一日に三回', 'Kosakata Klinik'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },
  'n4-u6-pola-utama': {
    chips: ['～たほうがいい', '～ないほうがいい', 'Pola Saran'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },
  'n4-u6-dengar-baca': {
    chips: ['激しい運動', '道路が混みます', 'Saran Dokter'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },
  'n4-u6-bicara-rakit': {
    chips: ['持って行ったほうがいい', 'メモに書いたほうがいい', 'Beri Nasihat'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },
  'n4-u6-tes-akhir': {
    chips: ['Evaluasi Unit 6', '～たほうがいい', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },

  // Unit 7: Menyatakan Alasan Halus & Izin Sopan (GP-JA-N4-007)
  'n4-u7-kosakata': {
    chips: ['熱がある・運休', '家族の用事', 'Izin & Jadwal'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },
  'n4-u7-pola-utama': {
    chips: ['～ので', 'Alasan Halus', 'な + ので'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },
  'n4-u7-dengar-baca': {
    chips: ['棚卸し作業', '閉店いたします', 'Alasan Sopan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },
  'n4-u7-bicara-rakit': {
    chips: ['初めてなので', '聞こえにくいので', 'Minta Izin'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },
  'n4-u7-tes-akhir': {
    chips: ['Evaluasi Unit 7', 'Alasan Halus ので', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },

  // Unit 8: Syarat & Pengandaian (～たら) (GP-JA-N4-008)
  'n4-u8-kosakata': {
    chips: ['天気がよかったら', '掃除が終わったら', 'Cuaca & Rencana'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },
  'n4-u8-pola-utama': {
    chips: ['～たら', 'Syarat & Setelah', 'Bentuk-た + ら'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },
  'n4-u8-dengar-baca': {
    chips: ['赤いランプがついたら', '特定技能試験', 'Prosedur & Cuaca'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },
  'n4-u8-bicara-rakit': {
    chips: ['五時になったら', '間違いがあったら', 'Jika & Setelah'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },
  'n4-u8-tes-akhir': {
    chips: ['Evaluasi Unit 8', 'Syarat ～たら', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },

  // Unit 9: Persiapan Sebelumnya (～ておく) (GP-JA-N4-009)
  'n4-u9-kosakata': {
    chips: ['乗り換え時間', '用意・充電する', 'Persiapan Kerja'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },
  'n4-u9-pola-utama': {
    chips: ['～ておく', 'Persiapan Awal', 'そのままにしておく'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },
  'n4-u9-dengar-baca': {
    chips: ['きれいにしておいて', '帰国・お土産', 'Rencana Matang'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },
  'n4-u9-bicara-rakit': {
    chips: ['メモに書いておきます', '今夜のうちに', 'Siapkan Dulu'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },
  'n4-u9-tes-akhir': {
    chips: ['Evaluasi Unit 9', 'Persiapan ～ておく', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },

  // Unit 10: Kenjougo Dasar & Kesiapan JLPT N4 (GP-JA-N4-010)
  'n4-u10-kosakata': {
    chips: ['まいります・申します', '伺います', 'Etika Bisnis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },
  'n4-u10-pola-utama': {
    chips: ['お～いたします', 'ご～いたします', 'Kenjougo Dasar'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },
  'n4-u10-dengar-baca': {
    chips: ['申し訳ございません', '席を外しております', 'Menyambut Tamu'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },
  'n4-u10-bicara-rakit': {
    chips: ['お送りいたします', '頂戴いたします', 'Bahasa Hormat'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },
  'n4-u10-tes-akhir': {
    chips: ['Ujian Siap JLPT N4', 'Kenjougo & Review', 'Tantangan Akhir N4'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },

  // =========================================================================
  // JLPT N3 — 50 Lesson Node Previews
  // =========================================================================
  // Unit 1: Membiasakan Diri (～ようにする) (GP-JA-N3-001)
  'n3-u1-kosakata': {
    chips: ['目標を立てる', '健康診断・控える', 'Kosakata Rutinitas'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },
  'n3-u1-pola-utama': {
    chips: ['～ようにする', '～ようにしている', 'Membiasakan Diri'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },
  'n3-u1-dengar-baca': {
    chips: ['塩分・ゴミを減らす', '早めに質問', 'Gaya Hidup Jepang'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },
  'n3-u1-bicara-rakit': {
    chips: ['飲むようにしています', '忘れないように', 'Bicara Kebiasaan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },
  'n3-u1-tes-akhir': {
    chips: ['Evaluasi Unit 1', '～ようにする', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },

  // Unit 2: Keputusan Resmi (～ことになる) (GP-JA-N3-002)
  'n3-u2-kosakata': {
    chips: ['本社・担当する', '社内研修・業務', 'Kosakata Kantor'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },
  'n3-u2-pola-utama': {
    chips: ['～ことになる', '～ことになっている', 'Keputusan & Aturan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },
  'n3-u2-dengar-baca': {
    chips: ['有給休暇', '先方の都合により', 'Prosedur & Jadwal'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },
  'n3-u2-bicara-rakit': {
    chips: ['結婚することになりました', '担当することになりました', 'Bicara Pengumuman'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },
  'n3-u2-tes-akhir': {
    chips: ['Evaluasi Unit 2', '～ことになる', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },

  // Unit 3: Berkat Dukungan (～おかげで) (GP-JA-N3-003)
  'n3-u3-kosakata': {
    chips: ['同僚・期限', '完成させる・分別', 'Kosakata Pencapaian'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },
  'n3-u3-pola-utama': {
    chips: ['～おかげで', '～おかげだ', 'おかげさまで'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },
  'n3-u3-dengar-baca': {
    chips: ['電車の遅延', '無事に終える', 'Simak Apresiasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },
  'n3-u3-bicara-rakit': {
    chips: ['手伝ってくれたおかげで', '間に合いました', 'Bicara Syukur'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },
  'n3-u3-tes-akhir': {
    chips: ['Evaluasi Unit 3', '～おかげで', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },

  // Unit 4: Akibat & Kendala (～せいで) (GP-JA-N3-004)
  'n3-u4-kosakata': {
    chips: ['障害が発生', '騒音・不具合', 'Kosakata Kendala'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },
  'n3-u4-pola-utama': {
    chips: ['～せいで', '～せいか', 'Penyebab Negatif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },
  'n3-u4-dengar-baca': {
    chips: ['つけたまま寝た', '物価が上がった', 'Simak Kendala'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },
  'n3-u4-bicara-rakit': {
    chips: ['遅れたせいで', '運動不足のせいで', 'Bicara Kendala'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },
  'n3-u4-tes-akhir': {
    chips: ['Evaluasi Unit 4', '～せいで', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },

  // Unit 5: Sikap & Perbandingan (～に対して) (GP-JA-N3-005)
  'n3-u5-kosakata': {
    chips: ['心がける・品質', '改善策・ご意見', 'Kosakata Layanan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },
  'n3-u5-pola-utama': {
    chips: ['～に対して', '～に対する', 'Sikap & Kontras'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },
  'n3-u5-dengar-baca': {
    chips: ['都心と郊外', '営業部と開発部', 'Simak Perbandingan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },
  'n3-u5-bicara-rakit': {
    chips: ['弊社・ご支援', '仕事に対して責任', 'Bicara Profesional'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },
  'n3-u5-tes-akhir': {
    chips: ['Evaluasi Unit 5', '～に対して', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },

  // Unit 6: Mumpung & Selagi (～うちに) (GP-JA-N3-006)
  'n3-u6-kosakata': {
    chips: ['済ませる・訪れる', '身につける', 'Kosakata Waktu'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },
  'n3-u6-pola-utama': {
    chips: ['～うちに', '～ないうちに', 'Mumpung & Alami'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },
  'n3-u6-dengar-baca': {
    chips: ['冷めないうちに', '乗り過ごす', 'Simak Momen'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },
  'n3-u6-bicara-rakit': {
    chips: ['温かいうちに', '緊張がほぐれた', 'Bicara Kesempatan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },
  'n3-u6-tes-akhir': {
    chips: ['Evaluasi Unit 6', '～うちに', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },

  // Unit 7: Dugaan Logis (～はずだ) (GP-JA-N3-007)
  'n3-u7-kosakata': {
    chips: ['速達・問い合わせる', '在庫・定休日', 'Kosakata Verifikasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },
  'n3-u7-pola-utama': {
    chips: ['～はずだ', '～はずがない', '～はずなのに'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },
  'n3-u7-dengar-baca': {
    chips: ['確かに・事前申し込み', '予約カレンダー', 'Simak Verifikasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },
  'n3-u7-bicara-rakit': {
    chips: ['五分後に着くはず', '間違いがあるはずがない', 'Bicara Logis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },
  'n3-u7-tes-akhir': {
    chips: ['Evaluasi Unit 7', '～はずだ', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },

  // Unit 8: Bentuk Pasif (～られる) (GP-JA-N3-008)
  'n3-u8-kosakata': {
    chips: ['建てられる・親しまれる', 'びしょ濡れ・承認', 'Kosakata Berita'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },
  'n3-u8-pola-utama': {
    chips: ['～られる / ～される', 'Pasif Langsung', 'Pasif Penderitaan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },
  'n3-u8-dengar-baca': {
    chips: ['全社ミーティング', '企画案・実行に移す', 'Simak Pasif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },
  'n3-u8-bicara-rakit': {
    chips: ['仕事を頼まれました', '雨に降られました', 'Bicara Pasif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },
  'n3-u8-tes-akhir': {
    chips: ['Evaluasi Unit 8', 'Bentuk Pasif', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },

  // Unit 9: Baru Saja (～たばかり) (GP-JA-N3-009)
  'n3-u9-kosakata': {
    chips: ['段ボール・配属', '専門用語・苦労', 'Kosakata Adaptasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },
  'n3-u9-pola-utama': {
    chips: ['～たばかり', '～たばかりの', 'Baru Saja'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },
  'n3-u9-dengar-baca': {
    chips: ['高速道路・ひび', '雰囲気・たった今', 'Simak Pengalaman'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },
  'n3-u9-bicara-rakit': {
    chips: ['引っ越したばかり', '終わったばかり', 'Bicara Awal Baru'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },
  'n3-u9-tes-akhir': {
    chips: ['Evaluasi Unit 9', '～たばかり', '4 Pilar Keterampilan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },

  // Unit 10: Ragam & Penyebab (～によって) (GP-JA-N3-010)
  'n3-u10-kosakata': {
    chips: ['旬の食材・自治体', 'テレワーク導入', 'Kosakata Budaya'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
  'n3-u10-pola-utama': {
    chips: ['～によって', '～による', '～によっては'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
  'n3-u10-dengar-baca': {
    chips: ['宿泊料金・異なる', '最優秀作品・評価', 'Simak Fakta'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
  'n3-u10-bicara-rakit': {
    chips: ['人によって違う', '場合によっては', 'Bicara Analisis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
  'n3-u10-tes-akhir': {
    chips: ['Ujian Siap JLPT N3', '～によって & Review', 'Tantangan Akhir N3'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
}

export const NODE_PREVIEWS_N2_N1: Record<string, LevelNodePreviewInfo> = {
  // ============================================================================
  // JLPT N2 NODE PREVIEWS (50 LESSONS)
  // ============================================================================
  // Unit 1: GP-JA-N2-001 (～にあたって)
  'n2-u1-kosakata': {
    chips: ['実施', '方針', '開会', '契約を結ぶ'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },
  'n2-u1-pola-utama': {
    chips: ['～にあたって', '～にあたり', '開始にあたって', 'V-dict + にあたり'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },
  'n2-u1-dengar-baca': {
    chips: ['導入にあたり', '卒業式にあたり', '参加にあたっては', '監査を迎える'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },
  'n2-u1-bicara-rakit': {
    chips: ['契約の締結', '海外進出', '業務提携', '転勤にあたり'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },
  'n2-u1-tes-akhir': {
    chips: ['Uji ～にあたって', 'Pidato Resmi', 'Kontrak Bisnis', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },

  // Unit 2: GP-JA-N2-002 (～に伴って)
  'n2-u2-kosakata': {
    chips: ['物価', '普及', '少子高齢化', '需要'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },
  'n2-u2-pola-utama': {
    chips: ['～に伴って', '～に伴い', '～に伴う + N', '景気回復'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },
  'n2-u2-dengar-baca': {
    chips: ['新駅開業に伴い', '地価上昇', '市場拡大', '人材需要'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },
  'n2-u2-bicara-rakit': {
    chips: ['ネット通販', '配達員の負担', '気温上昇', '異常気象'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },
  'n2-u2-tes-akhir': {
    chips: ['Uji ～に伴って', 'Berita Ekonomi', 'Tren Sosial', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },

  // Unit 3: GP-JA-N2-003 (～に限らず)
  'n2-u3-kosakata': {
    chips: ['世代', '顧客', '多様性', '学び直し'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },
  'n2-u3-pola-utama': {
    chips: ['～に限らず', 'Aに限らずBも', '国内に限らず', 'IT分野'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },
  'n2-u3-dengar-baca': {
    chips: ['平日に限らず', '和食に限らず', '賑わう', '広く活用'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },
  'n2-u3-bicara-rakit': {
    chips: ['男性に限らず', '技術分野で活躍', '一年中', '水分補給'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },
  'n2-u3-tes-akhir': {
    chips: ['Uji ～に限らず', 'Pasar Global', 'Keragaman', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },

  // Unit 4: GP-JA-N2-004 (～わけにはいかない)
  'n2-u4-kosakata': {
    chips: ['機密', '納期', '立場', '約束を破る'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },
  'n2-u4-pola-utama': {
    chips: ['～わけにはいかない', '～ないわけにはいかない', '休むわけには', '引き受けない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },
  'n2-u4-dengar-baca': {
    chips: ['飲むわけには', '黙って見ている', '対応しない', '最終確認'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },
  'n2-u4-bicara-rakit': {
    chips: ['取引先のご依頼', '断るわけには', '放っておく', '約束した以上'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },
  'n2-u4-tes-akhir': {
    chips: ['Uji わけにはいかない', 'Etika Kerja', 'Komitmen', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },

  // Unit 5: GP-JA-N2-005 (～ざるを得ない)
  'n2-u5-kosakata': {
    chips: ['中止', '撤退', '予算', '部品の供給'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },
  'n2-u5-pola-utama': {
    chips: ['～ざるを得ない', 'せざるを得ない', '削らざるを得ない', '認めざるを得ない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },
  'n2-u5-dengar-baca': {
    chips: ['妥協せざるを得ない', '断念する', '同意する', '辞退する'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },
  'n2-u5-bicara-rakit': {
    chips: ['取りやめる', '見直さざるを得ない', '日程が重なる', '当初の計画'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },
  'n2-u5-tes-akhir': {
    chips: ['Uji ざるを得ない', 'Manajemen Krisis', 'Negosiasi', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },

  // Unit 6: GP-JA-N2-006 (～にもかかわらず)
  'n2-u6-kosakata': {
    chips: ['悪天候', '検証', '費用', '時間通り'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },
  'n2-u6-pola-utama': {
    chips: ['～にもかかわらず', 'N + である', 'V-た + にもかかわらず', 'お忙しい中'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },
  'n2-u6-dengar-baca': {
    chips: ['景気低迷', '前年を上回る', 'それにもかかわらず', '未経験'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },
  'n2-u6-bicara-rakit': {
    chips: ['ご多忙にもかかわらず', '遠方より', '説明を受けた', '結果 kontras'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },
  'n2-u6-tes-akhir': {
    chips: ['Uji にもかかわらず', 'Laporan Berita', 'Kontras', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },

  // Unit 7: GP-JA-N2-007 (～上で)
  'n2-u7-kosakata': {
    chips: ['検討', '確認', '理解', '正式なスケジュール'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },
  'n2-u7-pola-utama': {
    chips: ['V-た上で', 'V-る上で', 'Nの上で', '把握した上で'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },
  'n2-u7-dengar-baca': {
    chips: ['比較した上で', '見学した上で', '判断する', 'お見積書'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },
  'n2-u7-bicara-rakit': {
    chips: ['学ぶ上で', '内容を精査', '改めてご連絡', '相談した上で'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },
  'n2-u7-tes-akhir': {
    chips: ['Uji ～上で', 'Rapat Strategi', 'Kontrak', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },

  // Unit 8: GP-JA-N2-008 (～つつある)
  'n2-u8-kosakata': {
    chips: ['移行', '回復', '衰退', '定着する'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },
  'n2-u8-pola-utama': {
    chips: ['～つつある', '変わりつつある', '進みつつある', '改善されつつある'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },
  'n2-u8-dengar-baca': {
    chips: ['精度向上', '自動化が進む', '定着しつつある', '人手不足を補う'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },
  'n2-u8-bicara-rakit': {
    chips: ['完成に近づく', '次第に曖昧に', '価値観', '在宅勤務'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },
  'n2-u8-tes-akhir': {
    chips: ['Uji ～つつある', 'Transformasi', 'Tren Zaman', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },

  // Unit 9: GP-JA-N2-009 (～かねない)
  'n2-u9-kosakata': {
    chips: ['事故', '信用', '漏洩', '点検を怠る'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },
  'n2-u9-pola-utama': {
    chips: ['～かねない', '体調を崩し', '大けがをし', '消えかねない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },
  'n2-u9-dengar-baca': {
    chips: ['混乱を招く', '経営を圧迫', '損失を生む', '弱音を吐く'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },
  'n2-u9-bicara-rakit': {
    chips: ['故障が広がる', '不正確な発表', '性急な判断', '懸念'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },
  'n2-u9-tes-akhir': {
    chips: ['Uji ～かねない', 'Analisis Risiko', 'Peringatan', '4 Pilar N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },

  // Unit 10: GP-JA-N2-010 (Sonkeigo Baku)
  'n2-u10-kosakata': {
    chips: ['ご覧になる', 'おっしゃる', 'いらっしゃる', 'お越しになる'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },
  'n2-u10-pola-utama': {
    chips: ['お～になる', 'ご～なさる', 'ご存じですか', 'お尋ねください'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },
  'n2-u10-dengar-baca': {
    chips: ['席を外す', 'お戻りになる', 'ご相談ください', 'ご不明な点'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },
  'n2-u10-bicara-rakit': {
    chips: ['お待たせいたしました', 'お入りください', 'お越しくださり', 'ご覧になりましたか'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },
  'n2-u10-tes-akhir': {
    chips: ['Simulasi JLPT N2', 'Sonkeigo', 'Bisnis & Berita', 'Ujian Akhir N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },

  // ============================================================================
  // JLPT N1 NODE PREVIEWS (50 LESSONS)
  // ============================================================================
  // Unit 1: GP-JA-N1-001 (～に至って)
  'n1-u1-kosakata': {
    chips: ['深刻化', '発覚', '抜本的', '再発防止策'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },
  'n1-u1-pola-utama': {
    chips: ['～に至って', '～に至っては', '～に至るまで', '決定に至った経緯'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },
  'n1-u1-dengar-baca': {
    chips: ['合意に至らず', '決裂するに至り', '全面的刷新', '細部に至るまで'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },
  'n1-u1-bicara-rakit': {
    chips: ['対応に乗り出す', '立案から運用', '拡大するに至った', '世論の信頼'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },
  'n1-u1-tes-akhir': {
    chips: ['Uji ～に至って', 'Analisis Krisis', 'Editorial N1', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },

  // Unit 2: GP-JA-N1-002 (～を余儀なくされる)
  'n1-u2-kosakata': {
    chips: ['操業停止', '財政難', '経営再建', '方針転換'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },
  'n1-u2-pola-utama': {
    chips: ['～を余儀なくされる', '～を余儀なくさせる', '避難生活', '棄権'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },
  'n1-u2-dengar-baca': {
    chips: ['大幅な減産', '欠航・遅延', '一時閉館', '営業時間短縮'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },
  'n1-u2-bicara-rakit': {
    chips: ['サービス縮小', '運転見合わせ', '避難所移動', 'システム改修'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },
  'n1-u2-tes-akhir': {
    chips: ['Uji 余儀なくされる', 'Restrukturisasi', 'Berita Bencana', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },

  // Unit 3: GP-JA-N1-003 (～とはいえ)
  'n1-u3-kosakata': {
    chips: ['賛否', '実効性', '持続可能性', '暫定措置'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },
  'n1-u3-pola-utama': {
    chips: ['～とはいえ', '～とはいうものの', '慣れた作業', '油断も許されない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },
  'n1-u3-dengar-baca': {
    chips: ['飛躍的に高まる', '情報の真偽', '多角的な視点', '最終判断'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },
  'n1-u3-bicara-rakit': {
    chips: ['予算が限られる', '品質を落とす', '小規模事業', '波及効果'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },
  'n1-u3-tes-akhir': {
    chips: ['Uji ～とはいえ', 'Tajuk Rencana', 'Argumen Berimbang', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },

  // Unit 4: GP-JA-N1-004 (～をもって)
  'n1-u4-kosakata': {
    chips: ['書面', '任期満了', '施行', '滞りなく'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },
  'n1-u4-pola-utama': {
    chips: ['～をもって', '～をもちまして', '誠意をもって', '責任感をもって'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },
  'n1-u4-dengar-baca': {
    chips: ['月末をもちまして', 'お問い合わせ窓口', '誠に勝手ながら', '廃止'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },
  'n1-u4-bicara-rakit': {
    chips: ['以上をもちまして', '午後五時をもって', '任務を遂行', '閉会'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },
  'n1-u4-tes-akhir': {
    chips: ['Uji ～をもって', 'Surat Resmi', 'Pengumuman', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },

  // Unit 5: GP-JA-N1-005 (～極まりない)
  'n1-u5-kosakata': {
    chips: ['遺憾', '非常識', '無責任', '極めて不適切'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },
  'n1-u5-pola-utama': {
    chips: ['～極まりない', '～極まる', '～の極み', '危険極まりない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },
  'n1-u5-dengar-baca': {
    chips: ['無謀極まりない', '煩雑', '精緻', '強く抗議'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },
  'n1-u5-bicara-rakit': {
    chips: ['未確認情報拡散', '直前キャンセル', '多大な迷惑', '失礼にあたる'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },
  'n1-u5-tes-akhir': {
    chips: ['Uji ～極まりない', 'Kritik Publik', 'Etika Formal', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },

  // Unit 6: GP-JA-N1-006 (～なりに)
  'n1-u6-kosakata': {
    chips: ['模索', '創意工夫', '葛藤', '誠実に向き合う'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },
  'n1-u6-pola-utama': {
    chips: ['～なりに', '～なりの', '自分なりに', '世代なりの価値観'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },
  'n1-u6-dengar-baca': {
    chips: ['相手なりの工夫', '立場を尊重', '周囲への配慮', '不十分な点'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },
  'n1-u6-bicara-rakit': {
    chips: ['AならAなりに', '優先順位', 'それぞれなり', '信頼関係の基盤'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },
  'n1-u6-tes-akhir': {
    chips: ['Uji ～なりに', 'Empati Tim', 'Kepemimpinan', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },

  // Unit 7: GP-JA-N1-007 (～ずにはおかない)
  'n1-u7-kosakata': {
    chips: ['反発', '魅了', '懸念', '称賛を浴びる'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },
  'n1-u7-pola-utama': {
    chips: ['～ずにはおかない', '～ないではおかない', '変えずには', '感動させずには'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },
  'n1-u7-dengar-baca': {
    chips: ['思索を促す', '共感と議論', '世論の認識', '傑作'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },
  'n1-u7-bicara-rakit': {
    chips: ['胸を打つ', '根本から変える', '演説', '技術革新'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },
  'n1-u7-tes-akhir': {
    chips: ['Uji ずにはおかない', 'Dampak Sosial', 'Resensi Karya', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },

  // Unit 8: GP-JA-N1-008 (～ともなると)
  'n1-u8-kosakata': {
    chips: ['上場企業', '取締役会', '国家予算', '厳重な警備'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },
  'n1-u8-pola-utama': {
    chips: ['～ともなると', '～ともなれば', '旗艦店', '数万人に及ぶ'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },
  'n1-u8-dengar-baca': {
    chips: ['五年先を見据える', '目先の業績', '戦略立案', '社会的責任'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },
  'n1-u8-bicara-rakit': {
    chips: ['国家的事業', '監視の目', '即完売', '例年にない規模'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },
  'n1-u8-tes-akhir': {
    chips: ['Uji ～ともなると', 'Skala Eksekutif', 'Standar Global', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },

  // Unit 9: GP-JA-N1-009 (～いかんによらず)
  'n1-u9-kosakata': {
    chips: ['規約', '処分', '公平', '守秘義務'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },
  'n1-u9-pola-utama': {
    chips: ['～いかんによらず', '～いかんにかかわらず', '～いかんによっては', 'ご応募'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },
  'n1-u9-dengar-baca': {
    chips: ['ご都合のいかん', '払い戻し不可', '努力いかんで', '法の下'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },
  'n1-u9-bicara-rakit': {
    chips: ['平等の権利', '決して容認されない', 'いかなる理由', '出身や経歴'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },
  'n1-u9-tes-akhir': {
    chips: ['Uji いかんによらず', 'Klausul Hukum', 'Kepatuhan', '4 Pilar N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },

  // Unit 10: GP-JA-N1-010 (～に足る)
  'n1-u10-kosakata': {
    chips: ['根拠', '実績', '新規性・意義', '評価に値する'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
  'n1-u10-pola-utama': {
    chips: ['～に足る', '～に足りない', '注目に足る', '取るに足りない'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
  'n1-u10-dengar-baca': {
    chips: ['反論するに足りない', '出所不明の憶測', '画期的な成果', '検討する価値'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
  'n1-u10-bicara-rakit': {
    chips: ['投資に足る', '将来性を備える', '些細な問題', '尊敬に足る'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
  'n1-u10-tes-akhir': {
    chips: ['Ujian Kesiapan N1', 'Evaluasi Akademik', 'Kredibilitas', 'Mastery JLPT N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
}

export const NODE_PREVIEWS_N4_N1_EXPANSION: Record<string, LevelNodePreviewInfo> = {
  // =========================================================================
  // JLPT N4 EXPANSION NODE PREVIEWS (20 Unit Lessons + 1 Readiness Mock Exam)
  // =========================================================================
  'n4-u1-baca-konteks': {
    chips: ['添付ファイル', 'お返事いただけませんか', 'Baca Memo Kantor'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },
  'n4-u1-praktik-terpadu': {
    chips: ['お忙しいところ', '日程を変更', 'Praktik Permohonan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-001',
  },
  'n4-u2-baca-konteks': {
    chips: ['置いてあります', '貼ってあります', 'Laporan Ruangan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },
  'n4-u2-praktik-terpadu': {
    chips: ['人数分コピー', '予約してあります', 'Praktik Kesiapan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-002',
  },
  'n4-u3-baca-konteks': {
    chips: ['ヘルメット着用', '期限までに提出', 'Panduan Aturan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },
  'n4-u3-praktik-terpadu': {
    chips: ['出勤しなければ', '上司に報告', 'Praktik Kewajiban'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-003',
  },
  'n4-u4-baca-konteks': {
    chips: ['カードが使えます', '24時間利用できます', 'Brosur Fasilitas'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },
  'n4-u4-praktik-terpadu': {
    chips: ['日本語が話せます', '来られますか', 'Praktik Potensial'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-004',
  },
  'n4-u5-baca-konteks': {
    chips: ['教えてくれました', '送ってもらいました', 'Kisah Kerja Sama'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },
  'n4-u5-praktik-terpadu': {
    chips: ['手伝ってもらいました', '書いていただきました', 'Praktik Apresiasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-005',
  },
  'n4-u6-baca-konteks': {
    chips: ['行ったほうがいい', '無理をしない', 'Panduan Kesehatan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },
  'n4-u6-praktik-terpadu': {
    chips: ['事前に確認した', '歩かないほうがいい', 'Praktik Rekomendasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-006',
  },
  'n4-u7-baca-konteks': {
    chips: ['休業いたしますので', '雨天なので', 'Pengumuman Resmi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },
  'n4-u7-praktik-terpadu': {
    chips: ['体調が悪いので', '先に失礼します', 'Praktik Izin Sopan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-007',
  },
  'n4-u8-baca-konteks': {
    chips: ['ボタンを押したら', '駅に着いたら', 'Panduan Skenario'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },
  'n4-u8-praktik-terpadu': {
    chips: ['時間ができたら', '暇だったら', 'Praktik Pengandaian'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-008',
  },
  'n4-u9-baca-konteks': {
    chips: ['読んでおきます', 'つけたままにしておく', 'Memo Persiapan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },
  'n4-u9-praktik-terpadu': {
    chips: ['調べておきました', '手帳に書いておく', 'Praktik Antisipasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-009',
  },
  'n4-u10-baca-konteks': {
    chips: ['お呼びいたします', '拝見いたしました', 'Email Kenjougo'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },
  'n4-u10-praktik-terpadu': {
    chips: ['ご案内いたします', 'お電話いたします', 'Praktik Layanan N4'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N4-010',
  },
  'n4-readiness-mock-exam': {
    chips: ['Simulasi JLPT N4', 'Unit 1–10 Lengkap', 'Uji Kesiapan Resmi', 'Tanpa Bocoran'],
    showGrammarLink: true,
  },

  // =========================================================================
  // JLPT N3 EXPANSION NODE PREVIEWS (20 Unit Lessons + 1 Readiness Mock Exam)
  // =========================================================================
  'n3-u1-baca-konteks': {
    chips: ['歩くようにしています', '食べないように', 'Artikel Gaya Hidup'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },
  'n3-u1-praktik-terpadu': {
    chips: ['遅刻しないように', 'ニュースを読む', 'Praktik Rutinitas'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-001',
  },
  'n3-u2-baca-konteks': {
    chips: ['転勤することになった', '禁煙ということ', 'Tata Tertib Kantor'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },
  'n3-u2-praktik-terpadu': {
    chips: ['延期することになった', '前日に連絡', 'Praktik Pengumuman'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-002',
  },
  'n3-u3-baca-konteks': {
    chips: ['ご協力のおかげで', '先生のおかげです', 'Pidato Apresiasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },
  'n3-u3-praktik-terpadu': {
    chips: ['おかげさまで', '助けてくれたおかげ', 'Praktik Syukur'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-003',
  },
  'n3-u4-baca-konteks': {
    chips: ['大雪のせいで', '寝不足のせいか', 'Laporan Insiden'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },
  'n3-u4-praktik-terpadu': {
    chips: ['全部私のせいです', '渋滞のせいで', 'Praktik Kendala'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-004',
  },
  'n3-u5-baca-konteks': {
    chips: ['お客様に対して', '新制度に対する意見', 'Opini & Kontras'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },
  'n3-u5-praktik-terpadu': {
    chips: ['仕事に対して責任', '去年の売上に対して', 'Praktik Perbandingan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-005',
  },
  'n3-u6-baca-konteks': {
    chips: ['降らないうちに', '話しているうちに', 'Bacaan Pengalaman'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },
  'n3-u6-praktik-terpadu': {
    chips: ['熱いうちに', '日本にいるうちに', 'Praktik Momen'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-006',
  },
  'n3-u7-baca-konteks': {
    chips: ['明日届くはずです', '間違えるはずがない', 'Logika & Verifikasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },
  'n3-u7-praktik-terpadu': {
    chips: ['送ったはずです', '始まるはずだった', 'Praktik Dugaan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-007',
  },
  'n3-u8-baca-konteks': {
    chips: ['建てられました', '雨に降られました', 'Berita & Pasif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },
  'n3-u8-praktik-terpadu': {
    chips: ['発表を褒められた', '招待されました', 'Praktik Pasif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-008',
  },
  'n3-u9-baca-konteks': {
    chips: ['来たばかりで', '買ったばかりの傘', 'Kisah Adaptasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },
  'n3-u9-praktik-terpadu': {
    chips: ['配属されたばかり', '修理したばかりなのに', 'Praktik Situasi Baru'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-009',
  },
  'n3-u10-baca-konteks': {
    chips: ['国によって異なる', '台風による被害', 'Artikel Budaya'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
  'n3-u10-praktik-terpadu': {
    chips: ['話し合いによって', '季節によって変わる', 'Praktik Analisis N3'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N3-010',
  },
  'n3-readiness-mock-exam': {
    chips: ['Simulasi JLPT N3', 'Unit 1–10 Lengkap', 'Uji Kesiapan Resmi', 'Tanpa Bocoran'],
    showGrammarLink: true,
  },

  // =========================================================================
  // JLPT N2 EXPANSION NODE PREVIEWS (20 Unit Lessons + 1 Readiness Mock Exam)
  // =========================================================================
  'n2-u1-baca-konteks': {
    chips: ['新事業立ち上げ', '移転にあたり', '申請にあたっては', 'Siaran Pers'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },
  'n2-u1-praktik-terpadu': {
    chips: ['プロジェクト開始', '着任にあたり', '新制度の導入', 'Proposal N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-001',
  },
  'n2-u2-baca-konteks': {
    chips: ['人口減少に伴って', 'システム更新に伴い', '高齢化に伴う', 'Berita Ekonomi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },
  'n2-u2-praktik-terpadu': {
    chips: ['原材料の高騰', '事業拡大に伴う', '法律の改正に伴い', 'Analisis Tren'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-002',
  },
  'n2-u3-baca-konteks': {
    chips: ['日本に限らず', '幅広い世代', '何事も継続', 'Esai Global'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },
  'n2-u3-praktik-terpadu': {
    chips: ['首都圏に限らず', '休日に限らず', '正社員に限らず', 'Argumen Inklusif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-003',
  },
  'n2-u4-baca-konteks': {
    chips: ['休むわけにはいかない', '個人情報を漏らす', '行かないわけには', 'Etika Kerja'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },
  'n2-u4-praktik-terpadu': {
    chips: ['黙っているわけには', '引き受けないわけには', '運転がある', 'Komitmen N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-004',
  },
  'n2-u5-baca-konteks': {
    chips: ['閉店せざるを得ない', '計画を変更', '事実を認めざる', 'Laporan Krisis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },
  'n2-u5-praktik-terpadu': {
    chips: ['規模を縮小', '買わざるを得ない', '条件を受け入れる', 'Solusi Darurat'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-005',
  },
  'n2-u6-baca-konteks': {
    chips: ['厳しい状況', 'お忙しいにもかかわらず', '黒字を達成', 'Berita Kontras'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },
  'n2-u6-praktik-terpadu': {
    chips: ['未経験にもかかわらず', 'それにもかかわらず', '予約が殺到', 'Kontras Formal'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-006',
  },
  'n2-u7-baca-konteks': {
    chips: ['読んだ上で署名', '学ぶ上で欠かせない', '協議した上で', 'Prosedur Bisnis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },
  'n2-u7-praktik-terpadu': {
    chips: ['現地を視察', '情報共有が重要', '比較した上で', 'Alur Keputusan'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-007',
  },
  'n2-u8-baca-konteks': {
    chips: ['変わりつつある', '回復しつつある', '失われつつある', 'Transformasi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },
  'n2-u8-praktik-terpadu': {
    chips: ['完成に近づきつつ', '改善されつつある', '多様化しつつある', 'Laporan Progres'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-008',
  },
  'n2-u9-baca-konteks': {
    chips: ['大事故につながり', '信用を失いかねない', '誤解を招きかねない', 'Peringatan Risiko'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },
  'n2-u9-praktik-terpadu': {
    chips: ['深刻化しかねない', '故障を引き起こす', '情報が漏洩', 'Mitigasi Risiko'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-009',
  },
  'n2-u10-baca-konteks': {
    chips: ['ご覧になりましたか', 'お戻りになりました', 'お尋ねください', 'Email Sonkeigo'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },
  'n2-u10-praktik-terpadu': {
    chips: ['お越しくださり', 'ご存じでしょうか', 'お掛けください', 'Komunikasi N2'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N2-010',
  },
  'n2-readiness-mock-exam': {
    chips: ['Simulasi JLPT N2', 'Unit 1–10 Lengkap', 'Uji Kesiapan Resmi', 'Tanpa Bocoran'],
    showGrammarLink: true,
  },

  // =========================================================================
  // JLPT N1 EXPANSION NODE PREVIEWS (20 Unit Lessons + 1 Readiness Mock Exam)
  // =========================================================================
  'n1-u1-baca-konteks': {
    chips: ['ここに至っては', '決裂するに至った', '企画から運営に至る', 'Editorial Krisis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },
  'n1-u1-praktik-terpadu': {
    chips: ['決定に至った経緯', '細部に至るまで', '実用化に至った', 'Analisis N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-001',
  },
  'n1-u2-baca-konteks': {
    chips: ['避難を余儀なく', '大幅な見直し', '減産を余儀なくさせ', 'Berita Darurat'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },
  'n1-u2-praktik-terpadu': {
    chips: ['一時閉館', '戦略転換', '足止めを余儀なく', 'Laporan Krisis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-002',
  },
  'n1-u3-baca-konteks': {
    chips: ['春になったとはいえ', 'とはいうものの', '暫定措置とはいえ', 'Kolom Opini'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },
  'n1-u3-praktik-terpadu': {
    chips: ['予算が限られる', '一瞬の油断', '波及効果', 'Argumen Kritis'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-003',
  },
  'n1-u4-baca-konteks': {
    chips: ['本月末をもちまして', '書面をもって通知', '誠意をもって', 'Surat Resmi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },
  'n1-u4-praktik-terpadu': {
    chips: ['午後五時をもって', '任期満了をもって', '任務を遂行', 'Protokol Acara'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-004',
  },
  'n1-u5-baca-konteks': {
    chips: ['無謀極まりない', '遺憾極まりない', '感激の極み', 'Kritik Tajam'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },
  'n1-u5-praktik-terpadu': {
    chips: ['失礼極まりない', '煩雑極まりなく', '光栄の極み', 'Retorika N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-005',
  },
  'n1-u6-baca-konteks': {
    chips: ['自分なりに最善', '新人なりの視点', '予算なりに工夫', 'Esai Refleksi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },
  'n1-u6-praktik-terpadu': {
    chips: ['彼も彼なりに', '子供なりの悩み', '初心者なりに', 'Empati & Proses'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-006',
  },
  'n1-u7-baca-konteks': {
    chips: ['感動を与えずには', '反発を招かずには', '真相を突き止め', 'Resensi & Dampak'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },
  'n1-u7-praktik-terpadu': {
    chips: ['胸を打たずには', '議論を呼ばずには', '信頼を揺るがさず', 'Evaluasi Dampak'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-007',
  },
  'n1-u8-baca-konteks': {
    chips: ['経営者ともなると', '国際大会ともなれば', 'プロの世界', 'Skala Eksekutif'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },
  'n1-u8-praktik-terpadu': {
    chips: ['国家予算規模', 'ベテラン職人', '五つ星ホテル', 'Standar Tinggi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-008',
  },
  'n1-u9-baca-konteks': {
    chips: ['理由のいかんによらず', '年齢のいかんにかかわらず', '結果のいかんによって', 'Klausul Hukum'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },
  'n1-u9-praktik-terpadu': {
    chips: ['いかんを問わず', '規約を遵守', '協力いかんにかかる', 'Kepatuhan Resmi'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-009',
  },
  'n1-u10-baca-konteks': {
    chips: ['信頼するに足る', '気にするに足りない', '取るに足りない', 'Evaluasi Akademik'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
  'n1-u10-praktik-terpadu': {
    chips: ['投資に足る', '反論するに足りない', '尊敬に足る', 'Mastery N1'],
    showGrammarLink: true,
    grammarCode: 'GP-JA-N1-010',
  },
  'n1-readiness-mock-exam': {
    chips: ['Simulasi JLPT N1', 'Unit 1–10 Lengkap', 'Uji Kesiapan Resmi', 'Tanpa Bocoran'],
    showGrammarLink: true,
  },
}
