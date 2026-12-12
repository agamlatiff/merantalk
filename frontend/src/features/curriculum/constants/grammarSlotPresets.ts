import type { GrammarRole } from '@/features/curriculum/types/curriculum'

export interface SlotChipOption {
  jp: string
  reading: string
  meaning: string
}

export interface GrammarSlotPreset {
  promptHint: string
  joinWithSpace?: boolean
  slot1Label: string
  slot1Role: GrammarRole
  slot1Options: SlotChipOption[]
  middleFixed?: {
    jp: string
    reading: string
    label: string
    role: GrammarRole
  }
  slot2Label: string
  slot2Role: GrammarRole
  slot2Options: SlotChipOption[]
  endingFixed?: {
    jp: string
    reading: string
    label: string
    role: GrammarRole
  }
  buildTranslation: (opt1: SlotChipOption, opt2: SlotChipOption) => string
}

const FRIENDLY_SLOT_TEXT_MAP: Array<[RegExp, string]> = [
  [/\bTopik\s*\/\s*Subjek\b/gi, 'Yang Dibahas'],
  [/\bSubjek\s*\/\s*Topik\b/gi, 'Yang Dibahas'],
  [/\bPredikat\b/gi, 'Keterangan'],
  [/\bObjek\b/gi, 'Objek / Benda'],
  [/\bKata Benda\b/gi, 'Nama Benda'],
  [/\bKata Kerja\b/gi, 'Kegiatan / Aksi'],
  [/\bKata Sifat\b/gi, 'Sifat / Keadaan'],
]

/**
 * Converts academic linguistic labels into plain Indonesian labels that total beginners
 * can grasp immediately without prior grammar terminology.
 */
export function humanizeFormulaSlotText(raw: string): string {
  let result = raw
  for (const [pattern, replacement] of FRIENDLY_SLOT_TEXT_MAP) {
    result = result.replace(pattern, replacement)
  }
  return result
}

/**
 * Curated mix-and-match slot presets for flagship N5 grammar points where every
 * combination produces 100% natural, grammatically accurate Japanese & Indonesian.
 */
export const GRAMMAR_SLOT_PRESETS: Record<string, GrammarSlotPreset> = {
  'GP-JA-N5-001': {
    promptHint: 'Klik kata di bawah untuk merasakan sendiri cara kerja は (wa):',
    slot1Label: '1. Pilih Orangnya',
    slot1Role: 'topic',
    slot1Options: [
      { jp: 'わたし', reading: 'watashi', meaning: 'Saya' },
      { jp: 'たなかさん', reading: 'Tanaka-san', meaning: 'Tanaka' },
      { jp: 'ともだち', reading: 'tomodachi', meaning: 'Teman saya' },
    ],
    middleFixed: {
      jp: 'は',
      reading: 'wa',
      label: 'Penanda topik',
      role: 'particle',
    },
    slot2Label: '2. Pilih Pekerjaan / Perannya',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'がくせい', reading: 'gakusei', meaning: 'pelajar' },
      { jp: 'せんせい', reading: 'sensei', meaning: 'guru' },
      { jp: 'かいしゃいん', reading: 'kaishain', meaning: 'karyawan' },
    ],
    endingFixed: {
      jp: 'です',
      reading: 'desu',
      label: 'Akhiran sopan',
      role: 'ending',
    },
    buildTranslation: (o1, o2) => `${o1.meaning} adalah ${o2.meaning}.`,
  },
  'GP-JA-N5-003': {
    promptHint: 'Coba ganti pemilik dan bendanya untuk melihat fungsi の (no):',
    slot1Label: '1. Pilih Pemiliknya',
    slot1Role: 'topic',
    slot1Options: [
      { jp: 'わたし', reading: 'watashi', meaning: 'saya' },
      { jp: 'せんせい', reading: 'sensei', meaning: 'guru' },
      { jp: 'ともだち', reading: 'tomodachi', meaning: 'teman saya' },
    ],
    middleFixed: {
      jp: 'の',
      reading: 'no',
      label: 'Penghubung milik',
      role: 'particle',
    },
    slot2Label: '2. Pilih Bendanya',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'ほん', reading: 'hon', meaning: 'Buku' },
      { jp: 'かばん', reading: 'kaban', meaning: 'Tas' },
      { jp: 'くるま', reading: 'kuruma', meaning: 'Mobil' },
    ],
    endingFixed: {
      jp: 'です',
      reading: 'desu',
      label: 'Akhiran sopan',
      role: 'ending',
    },
    buildTranslation: (o1, o2) => `Ini adalah ${o2.meaning.toLowerCase()} milik ${o1.meaning}.`,
  },
  'GP-JA-N5-004': {
    promptHint: 'Coba ganti minuman dan kegiatannya untuk melihat fungsi を (o):',
    slot1Label: '1. Pilih Minumannya',
    slot1Role: 'object',
    slot1Options: [
      { jp: 'みず', reading: 'mizu', meaning: 'air' },
      { jp: 'コーヒー', reading: 'koohii', meaning: 'kopi' },
      { jp: 'おちゃ', reading: 'ocha', meaning: 'teh' },
    ],
    middleFixed: {
      jp: 'を',
      reading: 'o',
      label: 'Penanda objek',
      role: 'particle',
    },
    slot2Label: '2. Pilih Kegiatannya',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'のみます', reading: 'nomimasu', meaning: 'Minum' },
      { jp: 'かいます', reading: 'kaimasu', meaning: 'Membeli' },
      { jp: 'つくります', reading: 'tsukurimasu', meaning: 'Membuat' },
    ],
    buildTranslation: (o1, o2) => `${o2.meaning} ${o1.meaning}.`,
  },
  'GP-JA-N5-005': {
    promptHint: 'Coba ganti tempat tujuan dan arahnya bersama に (ni):',
    slot1Label: '1. Pilih Tempat Tujuan',
    slot1Role: 'modifier',
    slot1Options: [
      { jp: 'がっこう', reading: 'gakkou', meaning: 'sekolah' },
      { jp: 'えき', reading: 'eki', meaning: 'stasiun' },
      { jp: 'にほん', reading: 'Nihon', meaning: 'Jepang' },
    ],
    middleFixed: {
      jp: 'に',
      reading: 'ni',
      label: 'Penanda tujuan',
      role: 'particle',
    },
    slot2Label: '2. Pilih Arah (Pergi / Datang / Pulang)',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'いきます', reading: 'ikimasu', meaning: 'Pergi ke' },
      { jp: 'きます', reading: 'kimasu', meaning: 'Datang ke' },
      { jp: 'かえります', reading: 'kaerimasu', meaning: 'Pulang ke' },
    ],
    buildTranslation: (o1, o2) => `${o2.meaning} ${o1.meaning}.`,
  },
  'GP-JA-N5-007': {
    promptHint: 'Coba ganti tempat dan kegiatannya bersama で (de):',
    slot1Label: '1. Pilih Tempat Kegiatan',
    slot1Role: 'modifier',
    slot1Options: [
      { jp: 'カフェ', reading: 'kafe', meaning: 'kafe' },
      { jp: 'としょかん', reading: 'toshokan', meaning: 'perpustakaan' },
      { jp: 'へや', reading: 'heya', meaning: 'kamar' },
    ],
    middleFixed: {
      jp: 'で',
      reading: 'de',
      label: 'Di (lokasi aksi)',
      role: 'particle',
    },
    slot2Label: '2. Pilih Kegiatannya',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'べんきょうします', reading: 'benkyou shimasu', meaning: 'Belajar' },
      { jp: 'はたらきます', reading: 'hatarakimasu', meaning: 'Bekerja' },
      { jp: 'やすみます', reading: 'yasumimasu', meaning: 'Beristirahat' },
    ],
    buildTranslation: (o1, o2) => `${o2.meaning} di ${o1.meaning}.`,
  },
  'GP-DE-A1-001': {
    promptHint: 'Gabungkan subjek + konjugasi sein dengan pelengkap Jerman:',
    joinWithSpace: true,
    slot1Label: '1. Pilih Subjek + Konjugasi sein',
    slot1Role: 'subject',
    slot1Options: [
      { jp: 'Ich bin', reading: '/ɪç bɪn/', meaning: 'Saya adalah' },
      { jp: 'Du bist', reading: '/duː bɪst/', meaning: 'Kamu adalah' },
      { jp: 'Er ist', reading: '/eːɐ̯ ɪst/', meaning: 'Dia adalah' },
      { jp: 'Wir sind', reading: '/viːɐ̯ zɪnt/', meaning: 'Kami adalah' },
    ],
    slot2Label: '2. Pilih Identitas / Lokasi / Kondisi',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'Student.', reading: '/ʃtuˈdɛnt/', meaning: 'seorang mahasiswa.' },
      { jp: 'aus Berlin.', reading: '/aʊ̯s bɛʁˈliːn/', meaning: 'berasal dari Berlin.' },
      { jp: 'sehr müde.', reading: '/zeːɐ̯ ˈmyːdə/', meaning: 'sangat lelah.' },
      { jp: 'pünktlich.', reading: '/ˈpʏŋktlɪç/', meaning: 'tepat waktu.' },
    ],
    buildTranslation: (o1, o2) => `${o1.meaning} ${o2.meaning}`,
  },
  'GP-DE-A1-002': {
    promptHint: 'Geser keterangan waktu ke Posisi 1 dan lihat kata kerja tetap di Posisi 2:',
    joinWithSpace: true,
    slot1Label: '1. Pilih Waktu (Posisi 1 / Vorfeld)',
    slot1Role: 'time',
    slot1Options: [
      { jp: 'Heute', reading: '/ˈhɔɪ̯tə/', meaning: 'Hari ini' },
      { jp: 'Morgen', reading: '/ˈmɔʁɡn̩/', meaning: 'Besok' },
      { jp: 'Am Montag', reading: '/am ˈmoːntaːk/', meaning: 'Pada hari Senin' },
      { jp: 'Jeden Tag', reading: '/ˈjeːdn̩ taːk/', meaning: 'Setiap hari' },
    ],
    middleFixed: {
      jp: 'lerne ich',
      reading: '/ˈlɛʁnə ɪç/',
      label: 'Kata kerja (Posisi 2) + Subjek (Posisi 3)',
      role: 'verb',
    },
    slot2Label: '2. Pilih Topik Belajar',
    slot2Role: 'object',
    slot2Options: [
      { jp: 'Deutsch.', reading: '/dɔɪ̯tʃ/', meaning: 'belajar bahasa Jerman.' },
      { jp: 'neue Wörter.', reading: '/ˈnɔɪ̯ə ˈvœʁtɐ/', meaning: 'belajar kosakata baru.' },
      { jp: 'Grammatik.', reading: '/ɡʁaˈmatɪk/', meaning: 'belajar tata bahasa.' },
      { jp: 'im Café.', reading: '/ɪm kaˈfeː/', meaning: 'belajar di kafe.' },
    ],
    buildTranslation: (o1, o2) => `${o1.meaning} saya ${o2.meaning}`,
  },
  'GP-EN-A1-001': {
    promptHint: 'Pilih pasangan Subject + Be Verb lalu lengkapi dengan keterangan:',
    joinWithSpace: true,
    slot1Label: '1. Pilih Subject + am / is / are',
    slot1Role: 'subject',
    slot1Options: [
      { jp: "I'm", reading: '/aɪm/', meaning: 'Saya' },
      { jp: "You're", reading: '/jʊr/', meaning: 'Kamu' },
      { jp: "She's", reading: '/ʃiːz/', meaning: 'Dia (pr)' },
      { jp: "We're", reading: '/wɪr/', meaning: 'Kami' },
    ],
    slot2Label: '2. Pilih Sifat / Lokasi',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'ready.', reading: '/ˈrɛdi/', meaning: 'sudah siap.' },
      { jp: 'from Jakarta.', reading: '/frʌm dʒəˈkɑːrtə/', meaning: 'berasal dari Jakarta.' },
      { jp: 'at the office.', reading: '/æt ði ˈɔːfɪs/', meaning: 'sedang di kantor.' },
      { jp: 'very busy.', reading: '/ˈvɛri ˈbɪzi/', meaning: 'sangat sibuk.' },
    ],
    buildTranslation: (o1, o2) => `${o1.meaning} ${o2.meaning}`,
  },
  'GP-ZH-HSK1-001': {
    promptHint: 'Rakit kalimat perkenalan nama memakai kata kerja 叫 (jiào):',
    slot1Label: '1. Pilih Subjek',
    slot1Role: 'subject',
    slot1Options: [
      { jp: '我', reading: 'Wǒ', meaning: 'Saya' },
      { jp: '他', reading: 'Tā', meaning: 'Dia (lk)' },
      { jp: '她', reading: 'Tā', meaning: 'Dia (pr)' },
      { jp: '我妹妹', reading: 'Wǒ mèimei', meaning: 'Adik perempuan saya' },
    ],
    middleFixed: {
      jp: '叫',
      reading: 'jiào',
      label: 'dipanggil / bernama',
      role: 'verb',
    },
    slot2Label: '2. Pilih Nama',
    slot2Role: 'noun',
    slot2Options: [
      { jp: '林明', reading: 'Lín Míng', meaning: 'Lin Ming' },
      { jp: '安娜', reading: 'Ānnà', meaning: 'Anna' },
      { jp: '大卫', reading: 'Dàwèi', meaning: 'David' },
      { jp: '小美', reading: 'Xiǎoměi', meaning: 'Xiaomei' },
    ],
    endingFixed: {
      jp: '。',
      reading: '',
      label: 'akhir kalimat',
      role: 'connector',
    },
    buildTranslation: (o1, o2) => `Nama ${o1.meaning.toLowerCase()} adalah ${o2.meaning}.`,
  },
  'GP-ZH-HSK1-002': {
    promptHint: 'Hubungkan subjek dan identitas memakai 是 (shì):',
    slot1Label: '1. Pilih Subjek',
    slot1Role: 'subject',
    slot1Options: [
      { jp: '我', reading: 'Wǒ', meaning: 'Saya' },
      { jp: '他', reading: 'Tā', meaning: 'Dia (lk)' },
      { jp: '她', reading: 'Tā', meaning: 'Dia (pr)' },
      { jp: '我爸爸', reading: 'Wǒ bàba', meaning: 'Ayah saya' },
    ],
    middleFixed: {
      jp: '是',
      reading: 'shì',
      label: 'adalah (kata kerja identitas)',
      role: 'verb',
    },
    slot2Label: '2. Pilih Profesi / Identitas',
    slot2Role: 'noun',
    slot2Options: [
      { jp: '学生', reading: 'xuésheng', meaning: 'pelajar' },
      { jp: '老师', reading: 'lǎoshī', meaning: 'guru' },
      { jp: '医生', reading: 'yīshēng', meaning: 'dokter' },
      { jp: '印度尼西亚人', reading: 'Yìndùníxīyà rén', meaning: 'orang Indonesia' },
    ],
    endingFixed: {
      jp: '。',
      reading: '',
      label: 'akhir kalimat',
      role: 'connector',
    },
    buildTranslation: (o1, o2) => `${o1.meaning} adalah ${o2.meaning}.`,
  },
  'GP-FR-A1-001': {
    promptHint: 'Gabungkan subjek + konjugasi être atau avoir dengan pelengkap Prancis:',
    joinWithSpace: true,
    slot1Label: '1. Pilih Subjek + Konjugasi être',
    slot1Role: 'subject',
    slot1Options: [
      { jp: 'Je suis', reading: '/ʒə sɥi/', meaning: 'Saya adalah' },
      { jp: 'Tu es', reading: '/ty ɛ/', meaning: 'Kamu adalah' },
      { jp: 'Il est', reading: '/il ɛ/', meaning: 'Dia (lk) adalah' },
      { jp: 'Nous sommes', reading: '/nu sɔm/', meaning: 'Kami adalah' },
    ],
    slot2Label: '2. Pilih Profesi / Asal / Sifat',
    slot2Role: 'predicate',
    slot2Options: [
      { jp: 'étudiant à Paris.', reading: '/e.ty.djɑ̃ a pa.ʁi/', meaning: 'mahasiswa di Paris.' },
      { jp: 'indonésien.', reading: '/ɛ̃.dɔ.ne.zjɛ̃/', meaning: 'orang Indonesia.' },
      { jp: 'très content.', reading: '/tʁɛ kɔ̃.tɑ̃/', meaning: 'sangat senang.' },
      { jp: 'à la bibliothèque.', reading: '/a la bi.bli.jɔ.tɛk/', meaning: 'di perpustakaan.' },
    ],
    buildTranslation: (o1, o2) => `${o1.meaning} ${o2.meaning}`,
  },
  'GP-FR-A1-002': {
    promptHint: 'Apit kata kerja dengan ne ... pas (n’ sebelum vokal) untuk menyangkal:',
    joinWithSpace: true,
    slot1Label: '1. Pilih Subjek + Pembuka ne / n’',
    slot1Role: 'subject',
    slot1Options: [
      { jp: 'Je ne', reading: '/ʒə nə/', meaning: 'Saya tidak' },
      { jp: 'Tu ne', reading: '/ty nə/', meaning: 'Kamu tidak' },
      { jp: 'Elle ne', reading: '/ɛl nə/', meaning: 'Dia (pr) tidak' },
      { jp: 'Nous ne', reading: '/nu nə/', meaning: 'Kami tidak' },
    ],
    middleFixed: {
      jp: 'parle pas',
      reading: '/paʁl pa/',
      label: 'Kata kerja diapit ne ... pas',
      role: 'verb',
    },
    slot2Label: '2. Pilih Objek / Keterangan (Ingat de setelah negasi)',
    slot2Role: 'object',
    slot2Options: [
      { jp: 'français vite.', reading: '/fʁɑ̃.sɛ vit/', meaning: 'berbahasa Prancis cepat.' },
      { jp: 'souvent au téléphone.', reading: '/su.vɑ̃ o te.le.fɔn/', meaning: 'sering menelepon.' },
      { jp: 'avant le cours.', reading: '/a.vɑ̃ lə kuʁ/', meaning: 'berbicara sebelum kelas.' },
    ],
    buildTranslation: (o1, o2) => `${o1.meaning} ${o2.meaning}`,
  },
}
