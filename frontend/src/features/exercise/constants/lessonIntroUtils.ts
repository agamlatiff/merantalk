import type {
  CurriculumExercise,
  GrammarExample,
  GrammarPoint,
  KanaScriptType,
  LessonDetailResponse,
} from '@/features/curriculum/types/curriculum'

export interface LessonIntroItem {
  symbol: string
  reading: string
  meaning: string
  mnemonic: string
  speakText: string
  speakMode?: 'exact' | 'example'
  firstExerciseIndex?: number
}

const CJK_CHAR_RE = /[\u3040-\u30ff\u3400-\u9fff]/

const normalizeSpokenCompare = (value: string): string => {
  const cleaned = value
    .replace(/\/[^/\s]+\//g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/（[^）]*）/g, ' ')
    .replace(/[’']/g, "'")
    .replace(/[↔→=•|!?.,;:"“”()[\]—–/\-‿、。・！？「」『』～〜【】\u3000]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
  if (CJK_CHAR_RE.test(cleaned)) {
    return cleaned.replace(/\s+/g, '')
  }
  return cleaned
}

/**
 * Returns true whenever the spoken audio text differs meaningfully from the
 * card's visible `symbol` (or when explicitly tagged `speakMode: 'example'`),
 * so the UI can display an explicit "Yang diucapkan:" preview and never surprise
 * learners with hidden audio.
 */
export const shouldDisplaySpokenPreview = (
  item: Pick<LessonIntroItem, 'symbol' | 'speakText' | 'speakMode'>
): boolean => {
  const spoken = item.speakText?.trim() ?? ''
  if (!spoken) return false
  if (item.speakMode === 'example') return true
  const normSym = normalizeSpokenCompare(item.symbol ?? '')
  const normSpk = normalizeSpokenCompare(spoken)
  if (!normSym || !normSpk) return false
  return normSym !== normSpk
}

export interface StudyBatchSegment {
  batchNumber: number
  totalBatches: number
  triggerExerciseIndex: number
  items: LessonIntroItem[]
  grammarSummary?: LessonIntroGrammarSummary
  contrastiveTip?: string
}

export interface LessonIntroGrammarSummary {
  code: string
  title: string
  formula: string
  formulaReading?: string
  explanation: string
  examples?: GrammarExample[]
}

export interface ZeroBeginnerGuideCard {
  badge: string
  heading: string
  description: string
  example: string
}

export interface ZeroBeginnerGuide {
  title: string
  cards: ZeroBeginnerGuideCard[]
}

export interface LessonIntroDeck {
  headline: string
  subtitle: string
  kanaLinkScript?: KanaScriptType
  items: LessonIntroItem[]
  grammarSummary?: LessonIntroGrammarSummary
  contrastiveTip?: string
  zeroBeginnerGuide?: ZeroBeginnerGuide
}

export const INLINE_LESSON_INTRO_DECKS: Record<string, LessonIntroDeck> = {
  'n5-vokal-utama-hiragana': {
    headline: 'Kenali 5 Vokal Hiragana (A–O)',
    subtitle:
      'Semua kata dalam bahasa Jepang berawal dari 5 bunyi dasar ini. Dengarkan suaranya dan perhatikan bentuk tiap huruf sebelum mulai latihan.',
    kanaLinkScript: 'hiragana',
    zeroBeginnerGuide: {
      title: 'Baru Belajar Bahasa Jepang dari 0? Pahami 3 Hal Ini Dulu',
      cards: [
        {
          badge: 'Dasar 1',
          heading: '3 Jenis Tulisan Jepang',
          description:
            'Hiragana untuk kata asli & tata bahasa, Katakana untuk kata serapan asing, dan Kanji untuk makna inti.',
          example: 'Hiragana: あ (a) • Katakana: コーヒー (kopi) • Kanji: 日本 (Jepang)',
        },
        {
          badge: 'Dasar 2',
          heading: '3 Aturan Menulis Goresan',
          description:
            'Selalu mulai dari atas ke bawah, kiri ke kanan, dan tarik garis mendatar dulu baru garis tegak.',
          example: 'Atas → Bawah • Kiri → Kanan • Mendatar → Tegak',
        },
        {
          badge: 'Dasar 3',
          heading: '5 Bunyi Vokal Tetap',
          description:
            'Bunyi a, i, u, e, o selalu dibaca persis seperti bahasa Indonesia dan tidak berubah-ubah.',
          example: 'あ (a) • い (i) • う (u) • え (e) • お (o)',
        },
      ],
    },
    items: [
      {
        symbol: 'あ',
        reading: 'a',
        meaning: 'Bunyi vokal "a" seperti "apa"',
        mnemonic: 'Bentuk lengkungnya memutar menyerupai huruf "a" bertangkai silang. Gabungkan あ + い menjadi あい (ai = cinta).',
        speakText: 'あ',
      },
      {
        symbol: 'い',
        reading: 'i',
        meaning: 'Bunyi vokal "i" seperti "ikan"',
        mnemonic: 'Dua garis tegak berdiri berdampingan mirip angka 11 ("ii"). Gabungan あ + い dibaca "ai" (cinta).',
        speakText: 'い',
      },
      {
        symbol: 'う',
        reading: 'u',
        meaning: 'Bunyi vokal "u" seperti "udara"',
        mnemonic: 'Lengkungan huruf "U" menyamping dengan topi miring kecil di atas.',
        speakText: 'う',
      },
      {
        symbol: 'え',
        reading: 'e',
        meaning: 'Bunyi vokal "e" jelas seperti "ekor"',
        mnemonic: 'Mirip angka 2 zig-zag dengan tanda miring di atas.',
        speakText: 'え',
      },
      {
        symbol: 'お',
        reading: 'o',
        meaning: 'Bunyi vokal "o" seperti "obat"',
        mnemonic: 'Mirip あ, bedanya garis kanan berputar ke bawah + ada satu titik kecil di kanan atas.',
        speakText: 'お',
      },
      {
        symbol: 'いえ',
        reading: 'i-e',
        meaning: 'Rumah (gabungan い + え)',
        mnemonic: 'Gabungkan い (i) + え (e) menjadi kata pertama kamu: ie = rumah!',
        speakText: 'いえ',
      },
    ],
  },
  'n5-salam-pertama-aisatsu': {
    headline: 'Ucapkan Salam & Tunjuk Benda (Kore)',
    subtitle:
      'Pelajari salam sopan sehari-hari dan pola menunjuk benda sederhana (これ/それ) sebelum masuk kuis.',
    kanaLinkScript: 'hiragana',
    items: [
      {
        symbol: 'はじめまして、どうぞよろしくおねがいします',
        reading: 'hajimemashite, douzo yoroshiku onegaishimasu',
        meaning: 'Salam kenal, mohon bantuannya',
        mnemonic: 'Ungkapan pembuka paling sopan saat pertama kali berkenalan dengan orang baru.',
        speakText: 'はじめまして、どうぞよろしくおねがいします',
      },
      {
        symbol: 'おはようございます',
        reading: 'ohayou gozaimasu',
        meaning: 'Selamat pagi (sopan)',
        mnemonic: 'Diucapkan dari bangun tidur hingga menjelang siang kepada rekan kerja atau guru.',
        speakText: 'おはようございます',
      },
      {
        symbol: 'こんにちは',
        reading: 'konnichiwa',
        meaning: 'Selamat siang / Halo',
        mnemonic: 'Ditulis memakai は (ha), namun saat menjadi sapaan selalu dibaca "wa".',
        speakText: 'こんにちは',
      },
      {
        symbol: 'こんばんは',
        reading: 'konbanwa',
        meaning: 'Selamat malam',
        mnemonic: 'Dipakai mulai petang/malam hari — akhirannya juga memakai は yang dibaca "wa".',
        speakText: 'こんばんは',
      },
      {
        symbol: 'これ は すし です',
        reading: 'kore wa sushi desu',
        meaning: 'Ini adalah sushi',
        mnemonic: 'Pola: これ (ini) + は (dibaca "wa") + nama benda + です.',
        speakText: 'これ は すし です',
      },
      {
        symbol: 'それ は いぬ です',
        reading: 'sore wa inu desu',
        meaning: 'Itu adalah anjing (ねこ = kucing)',
        mnemonic: 'それ (itu, dekat pendengar) + は + benda (いぬ anjing / ねこ kucing) + です.',
        speakText: 'それ は いぬ です',
      },
    ],
  },
  'n5-konsonan-dasar-hiragana': {
    headline: 'Kenali Hiragana Baris K (Ka–Ko)',
    subtitle:
      'Kuasai kelima huruf baris konsonan K (か, き, く, け, こ) dan rangkai kata pertamamu.',
    kanaLinkScript: 'hiragana',
    items: [
      {
        symbol: 'か',
        reading: 'ka',
        meaning: 'Suku kata "ka"',
        mnemonic: 'Garis datar berbelok turun + silang miring + titik di kanan. Contoh: あかい (akai = merah).',
        speakText: 'か',
      },
      {
        symbol: 'き',
        reading: 'ki',
        meaning: 'Suku kata "ki"',
        mnemonic: 'Dua garis mendatar disilang batang miring dengan lengkung bawah mirip kunci. Contoh: きく.',
        speakText: 'き',
      },
      {
        symbol: 'く',
        reading: 'ku',
        meaning: 'Suku kata "ku"',
        mnemonic: 'Satu tarikan menyudut tajam ke kiri seperti paruh burung. Contoh: きく (kiku = mendengar).',
        speakText: 'く',
      },
      {
        symbol: 'け',
        reading: 'ke',
        meaning: 'Suku kata "ke"',
        mnemonic: 'Tiang kiri berkait + palang datar kanan + garis melengkung turun. Contoh: いけ (ike = kolam).',
        speakText: 'け',
      },
      {
        symbol: 'こ',
        reading: 'ko',
        meaning: 'Suku kata "ko"',
        mnemonic: 'Dua garis datar atas-bawah yang saling berhadapan. Contoh: ここ (koko = di sini).',
        speakText: 'こ',
      },
      {
        symbol: 'かお',
        reading: 'ka-o',
        meaning: 'Wajah',
        mnemonic: 'Gabungan か (ka) + お (o) — bedakan bagian akhir memakai お (beritik kanan atas).',
        speakText: 'かお',
      },
    ],
  },
  'n5-katakana-pinjaman-angka-dasar': {
    headline: 'Sebut Angka 1–100, Usia & Asal Negara',
    subtitle:
      'Katakana berbentuk lebih bersudut tajam dan dipakai untuk kata serapan asing seperti nama menu dan benda elektronik.',
    kanaLinkScript: 'katakana',
    items: [
      {
        symbol: 'コーヒー',
        reading: 'koohii',
        meaning: 'Kopi (serapan "coffee")',
        mnemonic: 'Garis panjang "ー" memanjangkan bunyi vokal sebelumnya: ko-o-hi-i.',
        speakText: 'コーヒー',
      },
      {
        symbol: 'テレビ',
        reading: 'terebi',
        meaning: 'Televisi (serapan "television")',
        mnemonic: 'テ (te) + レ (re) + ビ (bi) — bunyi "v" di Jepang dibaca seperti "b".',
        speakText: 'テレビ',
      },
      {
        symbol: 'いち・に・さん',
        reading: 'ichi • ni • san',
        meaning: 'Angka 1, 2, 3',
        mnemonic: 'Hafalkan berurutan: 1 ichi, 2 ni, 3 san, 4 yon/shi, 5 go.',
        speakText: 'いち、に、さん',
      },
      {
        symbol: '二十五さい',
        reading: 'nijuu-go-sai',
        meaning: '25 tahun (angka puluhan + さい)',
        mnemonic: 'Gabungkan puluhan (にじゅう) + satuan (ご) + akhiran umur さい.',
        speakText: 'にじゅうごさい',
        speakMode: 'example',
      },
      {
        symbol: 'アメリカじん',
        reading: 'amerika-jin',
        meaning: 'Orang Amerika (nama negara + じん)',
        mnemonic: 'Nama negara (Katakana) + じん (-jin) menyatakan kewarganegaraan.',
        speakText: 'アメリカじん',
      },
    ],
  },
}

const CHECKPOINT_SLUG_PATTERN = /checkpoint|spiral-test|musim-dan-suasana-kota|simulasi-akhir|tes-akhir|readiness-mock-exam|readiness-exam/i

/**
 * Returns true if the lesson slug identifies an evaluation Checkpoint or Stage Spiral Test
 * that should jump straight into testing without pre-quiz study spoilers or cheat drawers.
 */
export const isCheckpointLesson = (slug?: string | null): boolean => {
  if (!slug) return false
  return CHECKPOINT_SLUG_PATTERN.test(slug)
}

function detectScriptHint(lesson: LessonDetailResponse): KanaScriptType | undefined {
  const slugLower = (lesson.slug ?? '').trim().toLowerCase()
  if (
    slugLower.startsWith('en-') ||
    slugLower.startsWith('en_') ||
    slugLower.startsWith('de-') ||
    slugLower.startsWith('zh-') ||
    slugLower.startsWith('fr-') ||
    slugLower.startsWith('ko-')
  ) {
    return undefined
  }
  const combined = `${slugLower} ${lesson.title}`.toLowerCase()
  if (combined.includes('katakana')) return 'katakana'
  if (combined.includes('kanji')) return 'kanji'
  if (combined.includes('hiragana')) return 'hiragana'
  const sampleText = (lesson.study_items ?? []).map((it) => it.symbol).join('')
  if (/[\u3040-\u30ff]/.test(sampleText)) return 'hiragana'
  return undefined
}

function asNonEmptyString(val: unknown): string {
  return typeof val === 'string' ? val.trim() : ''
}

const STUDY_BATCH_SIZE = 2

export function normalizeStudySymbolKey(symbol: string): string {
  return symbol.replace(/[\s。、.!?・，：；（）《》“”！？]+/g, '').trim()
}

function extractTrailingParen(raw: string): string {
  const match = /\(([^()]+)\)\s*$/.exec(raw.trim())
  if (!match) return ''
  const inner = match[1].trim()
  if (inner.includes('=')) {
    const [, rhs] = inner.split('=').map((part) => part.trim())
    return rhs ?? ''
  }
  return inner
}

function buildIntroItemsFromLesson(lesson: LessonDetailResponse): LessonIntroItem[] {
  const collected: LessonIntroItem[] = []
  const seenKeys = new Set<string>()

  const pushItem = (item: LessonIntroItem) => {
    const cleanSymbol = item.symbol.trim()
    const normalizedKey = normalizeStudySymbolKey(cleanSymbol)
    if (!cleanSymbol || !normalizedKey || seenKeys.has(normalizedKey) || collected.length >= 8) {
      return
    }
    seenKeys.add(normalizedKey)
    collected.push({ ...item, symbol: cleanSymbol })
  }

  // Prefer server-curated distractor-free study_items whenever present
  if (Array.isArray(lesson.study_items) && lesson.study_items.length > 0) {
    for (const item of lesson.study_items) {
      pushItem({
        symbol: item.symbol,
        reading: item.reading,
        meaning: item.meaning,
        mnemonic: item.mnemonic,
        speakText: item.speak_text || item.symbol,
        firstExerciseIndex: item.first_exercise_index,
      })
    }
    if (collected.length > 0) {
      return collected
    }
  }

  // Client-side fallback: never join content.tokens blindly because tokens contain distractors
  for (let i = 0; i < lesson.exercises.length; i++) {
    const ex = lesson.exercises[i]
    const content = ex.content ?? {}
    const hintText = (ex.hint ?? '').trim()

    const audioText = asNonEmptyString(content.audio_text)
    if (audioText) {
      const meaning = asNonEmptyString(content.translation) || ex.prompt
      const parenReading = extractTrailingParen(meaning)
      pushItem({
        symbol: audioText,
        reading:
          asNonEmptyString(content.pinyin) ||
          asNonEmptyString(content.romaji) ||
          asNonEmptyString(content.reading) ||
          parenReading ||
          'Pelafalan audio',
        meaning,
        mnemonic:
          hintText || 'Dengarkan audio Normal & 0.6x untuk membedakan suku kata awal dan panjang vokal.',
        speakText: audioText,
        firstExerciseIndex: i,
      })
      continue
    }

    const word =
      asNonEmptyString(content.word) ||
      asNonEmptyString(content.japanese) ||
      asNonEmptyString(content.display_text) ||
      asNonEmptyString(content.prompt_jp)
    if (word) {
      const meaning = asNonEmptyString(content.translation) || ex.prompt
      const parenReading = extractTrailingParen(meaning)
      pushItem({
        symbol: word,
        reading:
          asNonEmptyString(content.pinyin) ||
          asNonEmptyString(content.reading) ||
          asNonEmptyString(content.romaji) ||
          parenReading ||
          'Kosakata kunci',
        meaning,
        mnemonic:
          hintText || 'Perhatikan bentuk tulisan, panduan bacaan, dan artinya sebelum mulai latihan.',
        speakText: word,
        firstExerciseIndex: i,
      })
    }
  }

  // Fallback / enrich with grammar point examples so every non-checkpoint lesson has rich preview items
  for (const gp of lesson.grammar_points) {
    for (const ex of gp.examples ?? []) {
      pushItem({
        symbol: ex.jp,
        reading: ex.reading,
        meaning: ex.id,
        mnemonic: `Contoh pola ${gp.title}`,
        speakText: ex.jp,
        firstExerciseIndex: 0,
      })
    }
  }

  return collected
}

/**
 * Splits a lesson's study items into focused 2-card mini-batches interleaved with exercises
 * (Opsi A: 2 Materi -> 2-3 Soal -> 2 Materi -> 2-3 Soal) along a single unified timeline.
 */
export const buildInterleavedStudyBatches = (
  deck: LessonIntroDeck,
  totalExercises: number
): Map<number, StudyBatchSegment> => {
  const batches = new Map<number, StudyBatchSegment>()
  if (totalExercises <= 0) return batches

  if (deck.items.length === 0) {
    if (deck.grammarSummary) {
      batches.set(0, {
        batchNumber: 1,
        totalBatches: 1,
        triggerExerciseIndex: 0,
        items: [],
        grammarSummary: deck.grammarSummary,
        contrastiveTip: deck.contrastiveTip,
      })
    }
    return batches
  }

  const rawChunks: LessonIntroItem[][] = []
  for (let i = 0; i < deck.items.length; i += STUDY_BATCH_SIZE) {
    rawChunks.push(deck.items.slice(i, i + STUDY_BATCH_SIZE))
  }

  const placed: Array<{ triggerExerciseIndex: number; items: LessonIntroItem[] }> = []

  const mergeIntoEligibleBatch = (item: LessonIntroItem, firstIdx: number) => {
    for (let j = placed.length - 1; j >= 0; j--) {
      if (placed[j].triggerExerciseIndex <= firstIdx) {
        placed[j].items.push(item)
        return
      }
    }
    placed[0].items.push(item)
  }

  for (let b = 0; b < rawChunks.length; b++) {
    const chunk = rawChunks[b]
    if (b === 0) {
      placed.push({ triggerExerciseIndex: 0, items: [...chunk] })
      continue
    }

    const prevTrigger = placed[placed.length - 1].triggerExerciseIndex
    const idealSlot = Math.round((b * totalExercises) / rawChunks.length)

    // Anti-skip invariant: every item with firstExerciseIndex = k MUST appear in a batch
    // with triggerExerciseIndex <= k. Merge any item with firstExerciseIndex <= prevTrigger
    // into an eligible preceding batch instead of deferring it past its first exercise.
    const remaining: LessonIntroItem[] = []
    for (const item of chunk) {
      const idx = item.firstExerciseIndex
      if (typeof idx === 'number' && idx >= 0 && idx <= prevTrigger) {
        mergeIntoEligibleBatch(item, idx)
      } else {
        remaining.push(item)
      }
    }

    if (remaining.length === 0) {
      continue
    }

    const explicitIndices = remaining
      .map((item) => item.firstExerciseIndex)
      .filter((idx): idx is number => typeof idx === 'number' && idx >= 0 && idx < totalExercises)
    const earliestExplicit =
      explicitIndices.length > 0 ? Math.min(...explicitIndices) : idealSlot

    const desiredSlot = Math.min(idealSlot, earliestExplicit)
    const candidateSlot = Math.max(prevTrigger + 1, desiredSlot)

    if (candidateSlot < totalExercises) {
      placed.push({ triggerExerciseIndex: candidateSlot, items: remaining })
    } else {
      placed[placed.length - 1].items.push(...remaining)
    }
  }

  const totalBatches = placed.length
  for (let i = 0; i < totalBatches; i++) {
    const segment = placed[i]
    batches.set(segment.triggerExerciseIndex, {
      batchNumber: i + 1,
      totalBatches,
      triggerExerciseIndex: segment.triggerExerciseIndex,
      items: segment.items,
      grammarSummary: i === 0 ? deck.grammarSummary : undefined,
      contrastiveTip: i === totalBatches - 1 ? deck.contrastiveTip : undefined,
    })
  }

  return batches
}

/**
 * Matches a study card item to the current exercise or resolved correct answer for mistake recall support.
 */
export const findMatchingStudyItem = (
  items: LessonIntroItem[],
  exerciseIndex: number,
  answerText?: string
): LessonIntroItem | null => {
  if (items.length === 0) return null
  const cleanAnswerKey = normalizeStudySymbolKey(answerText ?? '')
  if (cleanAnswerKey) {
    const exact = items.find((item) => {
      const symKey = normalizeStudySymbolKey(item.symbol)
      return symKey === cleanAnswerKey || symKey.includes(cleanAnswerKey)
    })
    if (exact) return exact
  }
  return items.find((item) => item.firstExerciseIndex === exerciseIndex) ?? null
}

/**
 * Builds a spoiler-free contextual client hint when backend exercise.hint is absent.
 */
export const buildClientFallbackHint = (
  exercise: CurriculumExercise,
  studyItem: LessonIntroItem | null,
  grammarPoint?: GrammarPoint
): string => {
  if (typeof exercise.hint === 'string' && exercise.hint.trim().length > 0) {
    return exercise.hint.trim()
  }

  if (studyItem?.mnemonic) {
    const sanitized = studyItem.mnemonic.split(studyItem.symbol).join('huruf/kata ini')
    return sanitized
  }

  switch (exercise.exercise_type) {
    case 'sentence_builder':
      return grammarPoint?.formula
        ? `Susun potongan sesuai urutan pola ${grammarPoint.formula} (abaikan kata pengecoh).`
        : 'Susun potongan yang membentuk kalimat inti dan abaikan kata pengecoh.'
    case 'listening_choice': {
      const promptLower = exercise.prompt.toLowerCase()
      const audioSample = asNonEmptyString((exercise.content ?? {}).audio_text)
      const langCode = (exercise.language_code ?? '').trim().toLowerCase()
      const isMandarinAudio = langCode === 'zh' || langCode.startsWith('zh-')
      const isJapaneseAudio =
        !isMandarinAudio &&
        (langCode === 'ja' || langCode.startsWith('ja-') || /[\u3040-\u30ff]/.test(audioSample))
      if (promptLower.includes('siapakah') || promptLower.includes('siapa ') || promptLower.includes('nama')) {
        if (isMandarinAudio) {
          return 'Fokus dengarkan nama orang, panggilan, atau kata setelah 叫 (jiào) / 是 (shì) pada audio.'
        }
        return isJapaneseAudio
          ? 'Fokus dengarkan nama orang atau subjek yang disebutkan sebelum です atau は pada audio.'
          : 'Fokus dengarkan nama pembicara, jabatan, atau subjek utama pada awal kalimat audio.'
      }
      if (promptLower.includes('di mana') || promptLower.includes('dimana') || promptLower.includes('posisi') || promptLower.includes('letak')) {
        return 'Fokus dengarkan nama tempat dan kata petunjuk lokasi pada audio.'
      }
      if (promptLower.includes('kapan') || promptLower.includes('berapa lama') || promptLower.includes('jam berapa') || promptLower.includes('hari apa')) {
        return 'Fokus dengarkan keterangan waktu, hari, atau durasi angka pada audio (putar 0.6x Pelan bila cepat).'
      }
      if (promptLower.includes('mengapa') || promptLower.includes('kenapa') || promptLower.includes('alasan')) {
        if (isMandarinAudio) {
          return 'Fokus dengarkan alasan atau sebab yang disebutkan pembicara pada audio (putar 0.6x Pelan bila cepat).'
        }
        return isJapaneseAudio
          ? 'Fokus dengarkan bagian alasan atau sebab yang biasanya ditandai kata hubung から (karena).'
          : 'Fokus dengarkan klausa alasan yang disebutkan pembicara pada audio.'
      }
      if (promptLower.includes('ajakan') || promptLower.includes('diajak') || promptLower.includes('himbauan') || promptLower.includes('diminta')) {
        return 'Fokus dengarkan kata kerja utama dan ungkapan permintaan/ajakan pada audio.'
      }
      if (promptLower.includes('salam') || promptLower.includes('sapaan') || promptLower.includes('perkenalan')) {
        return 'Kenali situasi sosial ungkapan pada audio (sapaan waktu, perkenalan, terima kasih, atau maaf).'
      }
      if (grammarPoint?.formula) {
        return `Dengarkan pola ${grammarPoint.formula} pada audio lalu cocokkan dengan arti yang sesuai di Kartu Materi.`
      }
      return 'Putar audio 0.6x Pelan, tangkap kata kunci utamanya, lalu hubungkan dengan arti di Kartu Materi.'
    }
    case 'speaking_repeat':
      return 'Dengarkan contoh audio pelan 0.6x di Intip Materi lalu tirukan intonasi dan penekanan katanya.'
    default:
      return grammarPoint?.title
        ? `Ingat pola ${grammarPoint.title}, atau klik Intip Kartu Materi di bawah jika lupa.`
        : 'Perhatikan konteks kalimat atau klik Intip Kartu Materi untuk melihat pengingat bentuk & pelafalan.'
  }
}

const JAPANESE_ONLY_PATTERN = /^[\u3040-\u30ff\u4e00-\u9faf]+$/

export const buildDynamicLessonIntroDeckWithLookup = (
  lesson: LessonDetailResponse | null | undefined,
  lookupDeck: (slug?: string) => LessonIntroDeck | null
): LessonIntroDeck | null => {
  if (!lesson || isCheckpointLesson(lesson.slug)) {
    return null
  }

  const staticDeck = lookupDeck(lesson.slug)
  const primaryGrammar = lesson.grammar_points?.[0]
  const lowerSlug = lesson.slug?.toLowerCase() ?? ''
  const isEnglishLesson = lowerSlug.startsWith('en-')
  const isGermanLesson = lowerSlug.startsWith('de-')
  const isChineseLesson = lowerSlug.startsWith('zh-')
  const isFrenchLesson = lowerSlug.startsWith('fr-')
  const grammarSummary: LessonIntroGrammarSummary | undefined = primaryGrammar
    ? {
        code: primaryGrammar.code,
        title: primaryGrammar.title,
        formula: primaryGrammar.formula,
        formulaReading: primaryGrammar.formula_reading,
        explanation: primaryGrammar.explanation,
        examples: primaryGrammar.examples,
      }
    : undefined

  if (staticDeck) {
    const serverIndexBySymbol = new Map<string, number>()
    const normalizedStudyItems: Array<{ key: string; firstExerciseIndex: number }> = []
    for (const st of lesson.study_items ?? []) {
      const normalized = normalizeStudySymbolKey(st.symbol)
      if (!normalized) continue
      normalizedStudyItems.push({
        key: normalized,
        firstExerciseIndex: st.first_exercise_index,
      })
      const existing = serverIndexBySymbol.get(normalized)
      if (existing === undefined || st.first_exercise_index < existing) {
        serverIndexBySymbol.set(normalized, st.first_exercise_index)
      }
    }

    const enrichedItems = staticDeck.items
      .map((item, originalIndex) => {
        const key = normalizeStudySymbolKey(item.symbol)
        let matchedIndex = key ? serverIndexBySymbol.get(key) : undefined

        // If an earlier exercise tests combined Japanese material (e.g. あいうえお at idx=0),
        // ensure every constituent kana/kanji card inherits that earliest exercise index.
        if (key && JAPANESE_ONLY_PATTERN.test(key)) {
          for (const st of normalizedStudyItems) {
            if (st.key.length > key.length && st.key.includes(key)) {
              if (matchedIndex === undefined || st.firstExerciseIndex < matchedIndex) {
                matchedIndex = st.firstExerciseIndex
              }
            }
          }
        }

        const resolvedIndex =
          typeof matchedIndex === 'number' ? matchedIndex : item.firstExerciseIndex

        return {
          item: {
            ...item,
            firstExerciseIndex: resolvedIndex,
          },
          originalIndex,
        }
      })
      .sort((a, b) => {
        const aIdx =
          typeof a.item.firstExerciseIndex === 'number'
            ? a.item.firstExerciseIndex
            : Number.POSITIVE_INFINITY
        const bIdx =
          typeof b.item.firstExerciseIndex === 'number'
            ? b.item.firstExerciseIndex
            : Number.POSITIVE_INFINITY
        if (aIdx !== bIdx) return aIdx - bIdx
        return a.originalIndex - b.originalIndex
      })
      .map(({ item }) => item)

    return {
      ...staticDeck,
      items: enrichedItems,
      grammarSummary: staticDeck.grammarSummary ?? grammarSummary,
      contrastiveTip:
        staticDeck.contrastiveTip ??
        (isEnglishLesson
          ? 'Perhatikan perubahan waktu kata kerja (tense), pasangan kata yang lazim, dan intonasi kata kunci sebelum menjawab.'
          : isGermanLesson
            ? 'Perhatikan artikel gender (der/die/das), posisi kata kerja V2, dan kasus Nominativ/Akkusativ/Dativ sebelum menjawab.'
            : isChineseLesson
              ? 'Perhatikan 4 nada Pinyin, susunan Subjek + Waktu + Predikat + Objek, serta kata pengukur (量词) sebelum menjawab.'
              : isFrenchLesson
                ? 'Perhatikan gender kata benda (le/la/un/une), kesesuaian akhiran konjugasi, tanda aksen, serta bunyi vokal nasal sebelum menjawab.'
                : 'Perhatikan bentuk huruf kembar & fungsi partikel sebelum memilih jawaban di kuis.'),
    }
  }

  const items = buildIntroItemsFromLesson(lesson)
  if (items.length === 0 && !grammarSummary) {
    return null
  }

  return {
    headline: `Pahami Materi Dulu: ${lesson.short_title || lesson.title}`,
    subtitle: isEnglishLesson
      ? 'Pelajari kosakata kunci, pengucapan alami Amerika, rumus kalimat, dan jebakan umum sebelum masuk ke kuis interaktif.'
      : isGermanLesson
        ? 'Pelajari kosakata kunci, pelafalan standar Jerman (Hochdeutsch), rumus kalimat, dan jebakan umum sebelum masuk ke kuis interaktif.'
        : isChineseLesson
          ? 'Pelajari Hanzi, nada Pinyin, rumus kalimat Mandarin, dan jebakan umum sebelum masuk ke sesi kuis interaktif.'
          : isFrenchLesson
            ? 'Pelajari kosakata kunci, pelafalan standar Prancis (fr-FR), rumus kalimat, dan jebakan aksen sebelum masuk ke kuis interaktif.'
            : 'Pelajari aksara, kosakata kunci, rumus pola kalimat, dan jebakan umum sebelum masuk ke sesi kuis interaktif.',
    kanaLinkScript: detectScriptHint(lesson),
    items,
    grammarSummary,
    contrastiveTip:
      primaryGrammar?.explanation ??
      (isEnglishLesson
        ? 'Perhatikan bentuk subjek-kata kerja, penanda waktu, dan pelafalan kata kunci sebelum menjawab.'
        : isGermanLesson
          ? 'Perhatikan artikel kata benda, konjugasi subjek, dan posisi kata kerja utama sebelum menjawab.'
          : isChineseLesson
            ? 'Perhatikan 4 nada Pinyin, urutan kata Mandarin (S + Waktu + P + O), dan kata pengukur sebelum menjawab.'
            : isFrenchLesson
              ? 'Perhatikan artikel maskulin/feminin (le/la), konjugasi verba Prancis, serta liaison/elision sebelum menjawab.'
              : 'Perhatikan bentuk huruf kembar, pelafalan panjang-pendek, serta posisi partikel sebelum menjawab.'),
  }
}
