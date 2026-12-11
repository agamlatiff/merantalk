/**
 * Pure Web Speech synthesis utilities shared by audioService and unit tests.
 */

export type SpeechFailureReason = 'unsupported' | 'missing_voice' | 'playback_error'

export interface SpeechVoiceDescriptor {
  lang: string
  name?: string
  localService?: boolean
  default?: boolean
}

const normalizeLocaleTag = (locale: string): string =>
  locale.trim().toLowerCase().replace(/_/g, '-')

/**
 * Selects the best available synthesis voice for a BCP-47 locale, prioritizing:
 * 1. Exact locale match (preferring higher-quality network/natural voices when available)
 * 2. Primary language prefix match (e.g., "ja" for "ja-JP")
 * Returns null if no voice matches the target language.
 */
export function selectBestSpeechVoice<T extends SpeechVoiceDescriptor>(
  voices: readonly T[],
  locale: string
): T | null {
  if (!voices.length) return null

  const normalizedLocale = normalizeLocaleTag(locale)
  if (!normalizedLocale) return null
  const langPrefix = normalizedLocale.split('-')[0]

  if (langPrefix === 'zh' || langPrefix === 'cmn') {
    const preferredMandarinMatches = voices.filter((v) => {
      const vLang = normalizeLocaleTag(v.lang)
      return (
        vLang === 'zh-cn' ||
        vLang === 'zh-hans' ||
        vLang === 'zh-hans-cn' ||
        vLang === 'cmn-cn' ||
        vLang === 'cmn-hans-cn' ||
        vLang === 'zh'
      )
    })
    if (preferredMandarinMatches.length > 0) {
      return (
        preferredMandarinMatches.find((v) => v.localService === false) ??
        preferredMandarinMatches.find((v) =>
          /natural|neural|online|google|xiaoxiao|yunxi|tingting|sinji/i.test(v.name ?? '')
        ) ??
        preferredMandarinMatches[0]
      )
    }
    const nonCantoneseZh = voices.filter((v) => {
      const vLang = normalizeLocaleTag(v.lang)
      return (
        (vLang.startsWith('zh-') || vLang.startsWith('cmn')) &&
        !vLang.includes('hk') &&
        !vLang.includes('mo') &&
        !vLang.includes('yue')
      )
    })
    if (nonCantoneseZh.length > 0) {
      return (
        nonCantoneseZh.find((v) => v.localService === false) ??
        nonCantoneseZh.find((v) => /natural|neural|online|google/i.test(v.name ?? '')) ??
        nonCantoneseZh[0]
      )
    }
  }

  const exactMatches = voices.filter(
    (v) => normalizeLocaleTag(v.lang) === normalizedLocale
  )
  if (exactMatches.length > 0) {
    return (
      exactMatches.find((v) => v.localService === false) ??
      exactMatches.find((v) => /natural|neural|online|google|kyoko|otoya/i.test(v.name ?? '')) ??
      exactMatches[0]
    )
  }

  const prefixMatches = voices.filter((v) => {
    const vLang = normalizeLocaleTag(v.lang)
    return vLang === langPrefix || vLang.startsWith(`${langPrefix}-`)
  })
  if (prefixMatches.length > 0) {
    return (
      prefixMatches.find((v) => v.localService === false) ??
      prefixMatches.find((v) => /natural|neural|online|google|kyoko|otoya/i.test(v.name ?? '')) ??
      prefixMatches[0]
    )
  }

  return null
}

/**
 * Strips parenthetical furigana/pinyin readings and line-leading speaker labels (e.g. "A:", "B:")
 * from CJK TTS strings so speech synthesizers do not read the same word twice.
 */
export function sanitizeTextForSpeech(text: string, lang = 'ja-JP'): string {
  const trimmed = text.trim()
  if (!trimmed) return ''
  const normalizedLang = lang.trim().toLowerCase()
  if (normalizedLang.startsWith('zh') || normalizedLang.startsWith('cmn')) {
    const cleanedZh = trimmed
      .replace(/(^|\n)\s*[A-Za-z]\s*[:：]\s*/g, '$1')
      .replace(/([\u4E00-\u9FFF\u3000-\u303F\uFF00-\uFFEF])\s*（[^）]*）/g, '$1')
      .replace(/([\u4E00-\u9FFF\u3000-\u303F\uFF00-\uFFEF])\s*\([^)]*\)/g, '$1')
      .replace(/([。！？.!?])\s*\n+/g, '$1 ')
      .replace(/\n+/g, '。 ')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
    return cleanedZh || trimmed
  }
  if (!normalizedLang.startsWith('ja')) {
    return trimmed
      .replace(/(^|\n)\s*[A-Za-z][A-Za-z0-9 ]{0,10}\s*[:：]\s*/g, '$1')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
  }
  const cleaned = trimmed
    .replace(/(^|\n)\s*[A-Za-z]\s*[:：]\s*/g, '$1')
    .replace(/([\u3005\u3040-\u30FF\u4E00-\u9FFF])\s*（[^）]*）/g, '$1')
    .replace(/([\u3005\u3040-\u30FF\u4E00-\u9FFF])\s*\([^)]*\)/g, '$1')
    .replace(/([。！？.!?])\s*\n+/g, '$1 ')
    .replace(/\n+/g, '。 ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
  return cleaned || trimmed
}
