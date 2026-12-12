export interface LanguageCatalogMeta {
  code: string
  name: string
  shortName: string
  examTag: string
  examShort: string
  countryLabel: string
  description: string
  badgeLabel: string
  hasDedicatedScriptBoard: boolean
  fallbackActive: boolean
}

/**
 * Single source of truth for global destination language tracks supported across Merantalk.
 * Mirrors backend migration `000002_seed_languages_and_levels.up.sql`.
 */
export const GLOBAL_LANGUAGE_CATALOG: ReadonlyArray<LanguageCatalogMeta> = [
  {
    code: 'ja',
    name: 'Jepang',
    shortName: 'Jepang',
    examTag: 'JLPT N5 – N1',
    examShort: 'JLPT',
    countryLabel: 'Jepang • JLPT N5 – N1',
    description:
      'Kuasai Kanji, Hiragana, Katakana & percakapan kerja maupun keseharian di Jepang.',
    badgeLabel: 'Populer',
    hasDedicatedScriptBoard: true,
    fallbackActive: true,
  },
  {
    code: 'en-gb',
    name: 'Inggris (British)',
    shortName: 'Inggris UK',
    examTag: 'IELTS Band 4.0 – 9.0',
    examShort: 'IELTS',
    countryLabel: 'Inggris (UK) • IELTS / CEFR',
    description:
      'Kuasai bahasa Inggris British untuk studi, beasiswa, dan komunikasi global.',
    badgeLabel: 'Tersedia',
    hasDedicatedScriptBoard: false,
    fallbackActive: false,
  },
  {
    code: 'en-us',
    name: 'Inggris (American)',
    shortName: 'Inggris US',
    examTag: 'CEFR A1 – C2 • TOEFL iBT',
    examShort: 'TOEFL iBT',
    countryLabel: 'Inggris (US) • CEFR A1–C2 / TOEFL',
    description:
      'Bahasa Inggris Amerika dari A1 hingga C2 untuk karier global, beasiswa & skor tinggi TOEFL iBT.',
    badgeLabel: 'Populer',
    hasDedicatedScriptBoard: false,
    fallbackActive: true,
  },
  {
    code: 'de',
    name: 'Jerman',
    shortName: 'Jerman',
    examTag: 'CEFR A1 – C2 • Goethe',
    examShort: 'Goethe',
    countryLabel: 'Jerman • Goethe A1 – C2',
    description:
      'Bahasa Jerman standar Goethe-Zertifikat A1 hingga C2 untuk studi, riset, Ausbildung & karier global.',
    badgeLabel: 'Populer',
    hasDedicatedScriptBoard: false,
    fallbackActive: true,
  },
  {
    code: 'zh',
    name: 'Mandarin',
    shortName: 'Mandarin',
    examTag: 'HSK 1 – 6',
    examShort: 'HSK',
    countryLabel: 'Mandarin • HSK 1 – 6',
    description:
      'Kuasai Pinyin, 4 Nada, Hanzi & percakapan sehari-hari hingga persiapan sertifikasi HSK 1–6.',
    badgeLabel: 'Baru',
    hasDedicatedScriptBoard: true,
    fallbackActive: true,
  },
  {
    code: 'fr',
    name: 'Prancis',
    shortName: 'Prancis',
    examTag: 'DELF A1 – DALF C2',
    examShort: 'DELF / DALF',
    countryLabel: 'Prancis • DELF / DALF A1–C2',
    description:
      'Komunikasi profesional, studi kampus, & sertifikasi DELF A1 hingga DALF C2 standar Prancis.',
    badgeLabel: 'Baru',
    hasDedicatedScriptBoard: true,
    fallbackActive: true,
  },
]

const ENGLISH_GENERIC_META: LanguageCatalogMeta = {
  code: 'en',
  name: 'Inggris',
  shortName: 'Inggris',
  examTag: 'IELTS / TOEFL',
  examShort: 'IELTS / TOEFL',
  countryLabel: 'Inggris • IELTS / TOEFL',
  description: 'Bahasa komunikasi global & sertifikasi akademik internasional.',
  badgeLabel: 'Tersedia',
  hasDedicatedScriptBoard: false,
  fallbackActive: false,
}

const UPPERCASE_LEVEL_WORDS = new Set([
  'IELTS',
  'TOEFL',
  'CEFR',
  'JLPT',
  'HSK',
  'DELF',
  'DALF',
])

export function getLanguageCatalogMeta(
  code?: string,
  fallbackName?: string
): LanguageCatalogMeta {
  const normalized = code?.trim().toLowerCase() ?? ''
  const matched = GLOBAL_LANGUAGE_CATALOG.find((item) => item.code === normalized)
  if (matched) return matched

  if (normalized === 'en') {
    return fallbackName
      ? { ...ENGLISH_GENERIC_META, name: fallbackName, shortName: fallbackName }
      : ENGLISH_GENERIC_META
  }

  const resolvedName = fallbackName?.trim() || 'Bahasa Asing'
  return {
    code: normalized || 'lang',
    name: resolvedName,
    shortName: resolvedName,
    examTag: 'Standar Internasional',
    examShort: 'Sertifikasi',
    countryLabel: resolvedName,
    description: 'Pelajari bahasa ini secara terstruktur dari nol hingga mahir.',
    badgeLabel: 'Tersedia',
    hasDedicatedScriptBoard: false,
    fallbackActive: false,
  }
}

export interface LanguageTrackConfig {
  code: string
  htmlLang: string
  speechLocale: string
  displayName: string
  shortName: string
  examFramework: 'JLPT' | 'CEFR' | 'HSK' | 'TOPIK'
  examLabel: string
  levels: readonly string[]
  beginnerLevel: string
  scriptBoardRoute: string | null
  scriptBoardLabel: string | null
  scriptBoardShortLabel: string | null
  readingLabel: string
  readingToggleLabel: string
  hasFurigana: boolean
  hasToneMarks: boolean
  freeTypingPlaceholder: string
  freeTypingHint: string
  unit0EntrySlug: string
}

export const LANGUAGE_TRACK_CONFIG: Readonly<Record<string, LanguageTrackConfig>> = {
  ja: {
    code: 'ja',
    htmlLang: 'ja',
    speechLocale: 'ja-JP',
    displayName: 'Bahasa Jepang',
    shortName: 'Jepang',
    examFramework: 'JLPT',
    examLabel: 'JLPT',
    levels: ['N5', 'N4', 'N3', 'N2', 'N1'],
    beginnerLevel: 'N5',
    scriptBoardRoute: '/kana',
    scriptBoardLabel: 'Huruf & Bunyi Jepang',
    scriptBoardShortLabel: 'Huruf & Kana',
    readingLabel: 'Romaji',
    readingToggleLabel: 'Romaji',
    hasFurigana: true,
    hasToneMarks: false,
    freeTypingPlaceholder: 'Contoh: わたしは学生です atau watashi wa gakusei desu',
    freeTypingHint: 'Boleh ketik dalam Kanji, Hiragana, atau Romaji.',
    unit0EntrySlug: 'n5-u0-hiragana-dasar',
  },
  'en-us': {
    code: 'en-us',
    htmlLang: 'en-US',
    speechLocale: 'en-US',
    displayName: 'Bahasa Inggris (US)',
    shortName: 'Inggris US',
    examFramework: 'CEFR',
    examLabel: 'CEFR / TOEFL',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    beginnerLevel: 'A1',
    scriptBoardRoute: '/alfabet/en',
    scriptBoardLabel: 'Alfabet & Bunyi Inggris',
    scriptBoardShortLabel: 'Alfabet & Bunyi',
    readingLabel: 'IPA',
    readingToggleLabel: 'IPA',
    hasFurigana: false,
    hasToneMarks: false,
    freeTypingPlaceholder: 'Contoh: Good morning, I am a student.',
    freeTypingHint: 'Ketik kalimat dalam bahasa Inggris dengan ejaan yang tepat.',
    unit0EntrySlug: 'en-a1-u0-alfabet-bunyi',
  },
  'en-gb': {
    code: 'en-gb',
    htmlLang: 'en-GB',
    speechLocale: 'en-GB',
    displayName: 'Bahasa Inggris (UK)',
    shortName: 'Inggris UK',
    examFramework: 'CEFR',
    examLabel: 'CEFR / IELTS',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    beginnerLevel: 'A1',
    scriptBoardRoute: '/alfabet/en',
    scriptBoardLabel: 'Alfabet & Bunyi Inggris',
    scriptBoardShortLabel: 'Alfabet & Bunyi',
    readingLabel: 'IPA',
    readingToggleLabel: 'IPA',
    hasFurigana: false,
    hasToneMarks: false,
    freeTypingPlaceholder: 'Contoh: Good morning, I am a student.',
    freeTypingHint: 'Ketik kalimat dalam bahasa Inggris dengan ejaan yang tepat.',
    unit0EntrySlug: 'en-a1-u0-alfabet-bunyi',
  },
  de: {
    code: 'de',
    htmlLang: 'de',
    speechLocale: 'de-DE',
    displayName: 'Bahasa Jerman',
    shortName: 'Jerman',
    examFramework: 'CEFR',
    examLabel: 'Goethe / CEFR',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    beginnerLevel: 'A1',
    scriptBoardRoute: '/alfabet/de',
    scriptBoardLabel: 'Huruf & Bunyi Jerman',
    scriptBoardShortLabel: 'Alfabet Jerman',
    readingLabel: 'IPA',
    readingToggleLabel: 'IPA',
    hasFurigana: false,
    hasToneMarks: false,
    freeTypingPlaceholder: 'Contoh: Guten Tag, ich bin Student.',
    freeTypingHint: 'Ketik kalimat dalam bahasa Jerman (ä/ö/ü/ß boleh ditulis ae/oe/ue/ss).',
    unit0EntrySlug: 'de-a1-u0-alfabet-dasar',
  },
  zh: {
    code: 'zh',
    htmlLang: 'zh-Hans',
    speechLocale: 'zh-CN',
    displayName: 'Bahasa Mandarin',
    shortName: 'Mandarin',
    examFramework: 'HSK',
    examLabel: 'HSK',
    levels: ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'],
    beginnerLevel: 'HSK1',
    scriptBoardRoute: '/alfabet/zh',
    scriptBoardLabel: 'Papan Aksara Hanzi & Pinyin',
    scriptBoardShortLabel: 'Papan Aksara',
    readingLabel: 'Pinyin',
    readingToggleLabel: 'Pinyin',
    hasFurigana: false,
    hasToneMarks: true,
    freeTypingPlaceholder: 'Contoh: 你好，我是学生 atau ni hao wo shi xuesheng',
    freeTypingHint: 'Boleh ketik dalam Hanzi atau Pinyin (dengan maupun tanpa tanda nada).',
    unit0EntrySlug: 'zh-hsk1-u0-empat-nada',
  },
  fr: {
    code: 'fr',
    htmlLang: 'fr',
    speechLocale: 'fr-FR',
    displayName: 'Bahasa Prancis',
    shortName: 'Prancis',
    examFramework: 'CEFR',
    examLabel: 'DELF / DALF',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    beginnerLevel: 'A1',
    scriptBoardRoute: '/alfabet/fr',
    scriptBoardLabel: 'Huruf & Bunyi Prancis',
    scriptBoardShortLabel: 'Alfabet & Bunyi',
    readingLabel: 'IPA',
    readingToggleLabel: 'IPA',
    hasFurigana: false,
    hasToneMarks: false,
    freeTypingPlaceholder: 'Contoh: Bonjour, je suis étudiant.',
    freeTypingHint: 'Ketik jawaban dalam bahasa Prancis dengan ejaan yang tepat.',
    unit0EntrySlug: 'fr-a1-u0-alfabet-aksen',
  },
  ko: {
    code: 'ko',
    htmlLang: 'ko',
    speechLocale: 'ko-KR',
    displayName: 'Bahasa Korea',
    shortName: 'Korea',
    examFramework: 'TOPIK',
    examLabel: 'TOPIK',
    levels: ['TOPIK1', 'TOPIK2', 'TOPIK3', 'TOPIK4', 'TOPIK5', 'TOPIK6'],
    beginnerLevel: 'TOPIK1',
    scriptBoardRoute: null,
    scriptBoardLabel: null,
    scriptBoardShortLabel: null,
    readingLabel: 'Romanisasi',
    readingToggleLabel: 'Romanisasi',
    hasFurigana: false,
    hasToneMarks: false,
    freeTypingPlaceholder: 'Contoh: 안녕하세요',
    freeTypingHint: 'Ketik jawaban dalam Hangul atau romanisasi.',
    unit0EntrySlug: '',
  },
}

export function normalizeTrackLanguageCode(code?: string): string {
  const normalized = (code ?? '').trim().toLowerCase().replace(/_/g, '-')
  if (!normalized || normalized === 'ja' || normalized.startsWith('ja-') || normalized === 'jp') {
    return 'ja'
  }
  if (normalized === 'zh' || normalized.startsWith('zh-') || normalized.startsWith('cmn')) {
    return 'zh'
  }
  if (normalized === 'de' || normalized.startsWith('de-')) {
    return 'de'
  }
  if (normalized === 'en-gb' || normalized === 'en-uk') {
    return 'en-gb'
  }
  if (normalized === 'en' || normalized.startsWith('en-')) {
    return 'en-us'
  }
  if (normalized === 'fr' || normalized.startsWith('fr-')) {
    return 'fr'
  }
  if (normalized === 'ko' || normalized.startsWith('ko-')) {
    return 'ko'
  }
  return normalized
}

export function getLanguageTrackConfig(code?: string): LanguageTrackConfig {
  const key = normalizeTrackLanguageCode(code)
  return LANGUAGE_TRACK_CONFIG[key] ?? LANGUAGE_TRACK_CONFIG.ja
}

export function resolveLanguageCodeFromSlug(slug?: string): string | null {
  const normalized = (slug ?? '').trim().toLowerCase()
  if (!normalized) return null
  if (normalized.startsWith('zh-') || normalized.startsWith('hsk')) return 'zh'
  if (normalized.startsWith('de-')) return 'de'
  if (normalized.startsWith('en-gb-') || normalized.startsWith('en-uk-')) return 'en-gb'
  if (normalized.startsWith('en-')) return 'en-us'
  if (normalized.startsWith('fr-')) return 'fr'
  if (normalized.startsWith('ko-') || normalized.startsWith('topik')) return 'ko'
  if (normalized.startsWith('ja-') || /^n[1-5]-/.test(normalized)) return 'ja'
  return null
}

export function resolveLevelFromSlug(slug?: string): string | null {
  const normalized = (slug ?? '').trim().toLowerCase()
  if (!normalized) return null
  const hskMatch = normalized.match(/(?:^|-)hsk([1-6])(?:-|$)/)
  if (hskMatch) return `HSK${hskMatch[1]}`
  const jlptMatch = normalized.match(/(?:^|-)(n[1-5])(?:-|$)/)
  if (jlptMatch) return jlptMatch[1].toUpperCase()
  const cefrMatch = normalized.match(/(?:^|-)([abc][12])(?:-|$)/)
  if (cefrMatch) return cefrMatch[1].toUpperCase()
  const topikMatch = normalized.match(/(?:^|-)topik([1-6])(?:-|$)/)
  if (topikMatch) return `TOPIK${topikMatch[1]}`
  return null
}

export function formatCompactLevelLabel(examShort?: string | null, levelCode?: string | null): string {
  const code = (levelCode ?? '').trim()
  const exam = (examShort ?? '').trim()
  if (!code) return exam
  if (!exam || code.toLowerCase().startsWith(exam.toLowerCase())) {
    return code
  }
  return `${exam} ${code}`
}

export function supportsKanaBoard(code?: string): boolean {
  return normalizeTrackLanguageCode(code) === 'ja'
}

export function supportsGermanAlphabetStudio(code?: string): boolean {
  return normalizeTrackLanguageCode(code) === 'de'
}

export function supportsEnglishAlphabetStudio(code?: string): boolean {
  const normalized = normalizeTrackLanguageCode(code)
  return normalized === 'en-us' || normalized === 'en-gb'
}

export function supportsMandarinPinyinStudio(code?: string): boolean {
  return normalizeTrackLanguageCode(code) === 'zh'
}

export function supportsFrenchAlphabetStudio(code?: string): boolean {
  return normalizeTrackLanguageCode(code) === 'fr'
}

/**
 * Resolves the canonical guest default language matching backend `/curriculum` SSOT:
 * explicit request (UUID or code) -> active Japanese (`ja`) -> first active language.
 */
export function resolveDefaultGuestLanguage<
  T extends { id: string; code: string; is_active?: boolean },
>(languages: readonly T[], requested?: string): T | null {
  if (!languages.length) return null
  const normalized = (requested ?? '').trim().toLowerCase()
  if (normalized) {
    const matched = languages.find(
      (lang) =>
        lang.id.trim().toLowerCase() === normalized ||
        lang.code.trim().toLowerCase() === normalized
    )
    if (matched) return matched
  }
  return (
    languages.find((lang) => lang.is_active !== false && lang.code.trim().toLowerCase() === 'ja') ??
    languages.find((lang) => lang.is_active !== false) ??
    languages[0] ??
    null
  )
}

export function getLanguageLevelsForFilter(code?: string): string[] {
  const normalized = code?.trim().toLowerCase() ?? 'ja'
  if (normalized === 'ja' || normalized.includes('jp')) {
    return ['N5', 'N4', 'N3', 'N2', 'N1']
  }
  if (normalized === 'zh' || normalized.includes('cn')) {
    return ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6']
  }
  if (
    normalized.startsWith('en') ||
    normalized === 'de' ||
    normalized.startsWith('de-') ||
    normalized === 'fr' ||
    normalized.startsWith('fr-')
  ) {
    return ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  }
  return ['A1', 'A2', 'B1', 'B2', 'C1']
}

export function getDefaultBeginnerLevel(code?: string): string {
  return getLanguageLevelsForFilter(code)[0] ?? 'N5'
}

function formatCodeSegment(segment: string): string {
  const upper = segment.toUpperCase()
  if (UPPERCASE_LEVEL_WORDS.has(upper)) return upper
  if (segment === segment.toUpperCase() && segment.length > 2) {
    return segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase()
  }
  return segment
}

export function formatLevelDisplayLabel(
  level?: { code?: string; name?: string; official_exam_name?: string | null } | null
): string {
  const rawCode = level?.code?.trim()
  if (!rawCode) {
    return level?.name?.trim() ?? ''
  }

  const formattedCode = rawCode.includes('_')
    ? rawCode
        .split('_')
        .filter(Boolean)
        .map(formatCodeSegment)
        .join(' ')
    : rawCode

  const exam = level?.official_exam_name?.trim()
  if (exam && !formattedCode.toLowerCase().startsWith(exam.toLowerCase())) {
    return `${exam} ${formattedCode}`
  }
  return formattedCode
}
