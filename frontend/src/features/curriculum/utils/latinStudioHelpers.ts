import type {
  LatinPhonicsCategory,
  LatinPhonicsItem,
} from '@/features/curriculum/components/LatinPhonicsStudio'
import type { ScriptProgressItem } from '@/features/curriculum/types/curriculum'

export type LatinLanguageCode = 'de' | 'en-us' | 'en-gb'
export type LatinStatusFilter = 'all' | 'unmastered' | 'mastered'

export interface LatinPhonicsGroup {
  id: string
  title: string
  subtitle: string
  items: LatinPhonicsItem[]
}

export interface LatinPhoneticBadgeMeta {
  label: string
  badgeClass: string
  accentTextClass: string
}

/**
 * Strips German umlauts/Eszett and English/Latin diacritics for forgiving Indonesian learner searches
 * (e.g., "munchen" matches "München", "strasse" matches "Straße", "ae" matches "Ä").
 */
export function normalizeLatinSearch(raw: string): string {
  return (raw ?? '')
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

const DE_VOWEL_IDS = new Set(['az-a', 'az-e', 'az-i', 'az-o', 'az-u'])
const DE_UNIQUE_CONSONANT_IDS = new Set([
  'az-c',
  'az-j',
  'az-q',
  'az-s',
  'az-v',
  'az-w',
  'az-y',
  'az-z',
])
const DE_VOWEL_COMBO_IDS = new Set([
  'combo-ei',
  'combo-ie',
  'combo-eu',
  'combo-au',
  'combo-ig',
  'combo-tion',
])

const EN_VOWEL_IDS = new Set(['en-a', 'en-e', 'en-i', 'en-o', 'en-u'])
const EN_TRICKY_CONSONANT_IDS = new Set([
  'en-c',
  'en-g',
  'en-h',
  'en-j',
  'en-q',
  'en-r',
  'en-v',
  'en-w',
  'en-x',
  'en-y',
  'en-z',
])
const EN_DIGRAPH_COMBO_IDS = new Set([
  'en-c-th-voiceless',
  'en-c-th-voiced',
  'en-c-sh',
  'en-c-ch',
  'en-c-ng',
  'en-c-ph',
])

export function classifyLatinPhoneticBadge(
  item: LatinPhonicsItem,
  languageCode: string
): LatinPhoneticBadgeMeta {
  const isGerman = languageCode.toLowerCase().startsWith('de')

  if (item.category === 'special') {
    return {
      label: isGerman ? 'Huruf Khusus' : 'Kontras Vokal',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      accentTextClass: 'text-amber-700',
    }
  }

  if (item.category === 'combinations') {
    const isSilent = !isGerman && item.label.toLowerCase().includes('bisu')
    if (isSilent) {
      return {
        label: 'Huruf Bisu',
        badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
        accentTextClass: 'text-violet-700',
      }
    }
    return {
      label: isGerman ? 'Gabungan DE' : 'Pola Bunyi',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
      accentTextClass: 'text-sky-700',
    }
  }

  const isVowel = isGerman ? DE_VOWEL_IDS.has(item.id) : EN_VOWEL_IDS.has(item.id)
  if (isVowel) {
    return {
      label: 'Vokal',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
      accentTextClass: 'text-rose-700',
    }
  }

  const isUniqueConsonant = isGerman
    ? DE_UNIQUE_CONSONANT_IDS.has(item.id)
    : EN_TRICKY_CONSONANT_IDS.has(item.id)
  if (isUniqueConsonant) {
    return {
      label: isGerman ? 'Bunyi Khas DE' : 'Khas Inggris',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      accentTextClass: 'text-indigo-700',
    }
  }

  return {
    label: 'Konsonan',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    accentTextClass: 'text-blue-700',
  }
}

export function filterLatinPhonicsItems(
  items: ReadonlyArray<LatinPhonicsItem>,
  searchQuery: string,
  statusFilter: LatinStatusFilter,
  progressBySymbol: ReadonlyMap<string, ScriptProgressItem>
): LatinPhonicsItem[] {
  const normalizedQuery = normalizeLatinSearch(searchQuery)
  const rawLower = searchQuery.trim().toLowerCase()

  return items.filter((item) => {
    const isMastered = Boolean(progressBySymbol.get(item.symbol)?.is_mastered)
    if (statusFilter === 'mastered' && !isMastered) return false
    if (statusFilter === 'unmastered' && isMastered) return false

    if (!normalizedQuery) return true

    if (item.symbol.toLowerCase().includes(rawLower)) return true
    if (normalizeLatinSearch(item.symbol).includes(normalizedQuery)) return true
    if (normalizeLatinSearch(item.label).includes(normalizedQuery)) return true
    if (item.letterName && normalizeLatinSearch(item.letterName).includes(normalizedQuery)) {
      return true
    }
    if (
      item.typingFallback &&
      normalizeLatinSearch(item.typingFallback).includes(normalizedQuery)
    ) {
      return true
    }
    if (item.ipa.toLowerCase().includes(rawLower)) return true
    if (normalizeLatinSearch(item.friendlySound).includes(normalizedQuery)) return true

    return item.examples.some(
      (ex) =>
        ex.word.toLowerCase().includes(rawLower) ||
        normalizeLatinSearch(ex.word).includes(normalizedQuery) ||
        normalizeLatinSearch(ex.friendlyReading).includes(normalizedQuery) ||
        normalizeLatinSearch(ex.meaning).includes(normalizedQuery)
    )
  })
}

function bucketLatinItems(
  items: ReadonlyArray<LatinPhonicsItem>,
  defs: ReadonlyArray<{
    id: string
    title: string
    subtitle: string
    match: (item: LatinPhonicsItem) => boolean
  }>
): LatinPhonicsGroup[] {
  const buckets = defs.map((def) => ({
    id: def.id,
    title: def.title,
    subtitle: def.subtitle,
    items: [] as LatinPhonicsItem[],
  }))
  const overflow: LatinPhonicsItem[] = []

  for (const item of items) {
    const idx = defs.findIndex((def) => def.match(item))
    if (idx >= 0) {
      buckets[idx].items.push(item)
    } else {
      overflow.push(item)
    }
  }

  const nonEmpty = buckets.filter((b) => b.items.length > 0)
  if (overflow.length > 0) {
    nonEmpty.push({
      id: 'other',
      title: 'Huruf & Pola Lainnya',
      subtitle: 'Tambahan referensi pengucapan studio',
      items: overflow,
    })
  }
  return nonEmpty
}

/**
 * Organizes alphabet, special letters, and phonetic combinations into thematic study groups.
 */
export function groupLatinPhonicsItems(
  items: ReadonlyArray<LatinPhonicsItem>,
  activeTab: LatinPhonicsCategory,
  languageCode: string
): LatinPhonicsGroup[] {
  const isGerman = languageCode.toLowerCase().startsWith('de')

  if (isGerman) {
    if (activeTab === 'alphabet_az') {
      return bucketLatinItems(items, [
        {
          id: 'de-vowels',
          title: '5 Vokal Dasar (A, E, I, O, U)',
          subtitle: 'Fondasi artikulasi bersih bahasa Jerman baku (Hochdeutsch)',
          match: (item) => DE_VOWEL_IDS.has(item.id),
        },
        {
          id: 'de-unique',
          title: 'Konsonan Berbunyi Khas di Jerman',
          subtitle: 'Waspadai J ("y"), V ("f"), W ("v"), Z ("ts"), serta C/Q/S/Y',
          match: (item) => DE_UNIQUE_CONSONANT_IDS.has(item.id),
        },
        {
          id: 'de-regular',
          title: 'Konsonan Standar Lainnya',
          subtitle: 'Pelafalan mirip abjad Indonesia lengkap dengan nama ejaan Goethe',
          match: () => true,
        },
      ])
    }

    if (activeTab === 'special') {
      return bucketLatinItems(items, [
        {
          id: 'de-umlaut',
          title: '4 Huruf Khusus Jerman (Ä, Ö, Ü & ß)',
          subtitle: 'Karakter khas yang membedakan arti kata dan tata bahasa Jerman',
          match: () => true,
        },
      ])
    }

    return bucketLatinItems(items, [
      {
        id: 'de-vowel-combos',
        title: 'Diftong Vokal & Akhiran Penting',
        subtitle: 'Jangan tertukar ei ("ai") vs ie ("i panjang") maupun eu/äu ("oi")',
        match: (item) => DE_VOWEL_COMBO_IDS.has(item.id),
      },
      {
        id: 'de-consonant-combos',
        title: 'Gugus Konsonan Khas Jerman',
        subtitle: 'Pola sch, ch (Ich vs Ach-Laut), sp-/st-, pf, dan tz',
        match: () => true,
      },
    ])
  }

  // English US / generic Latin
  if (activeTab === 'alphabet_az') {
    return bucketLatinItems(items, [
      {
        id: 'en-vowels',
        title: '5 Vokal A–E–I–O–U & Bunyi Nama Huruf',
        subtitle: 'Perhatikan cara mengeja A ("ei"), E ("i"), I ("ai") ala American English',
        match: (item) => EN_VOWEL_IDS.has(item.id),
      },
      {
        id: 'en-tricky',
        title: 'Konsonan Berbunyi Khas Inggris US',
        subtitle: 'Fokus pada C, G, H, J, Q, R (lidah melengkung), V, W, dan Z ("zi")',
        match: (item) => EN_TRICKY_CONSONANT_IDS.has(item.id),
      },
      {
        id: 'en-regular',
        title: 'Konsonan Umum Lainnya',
        subtitle: 'Huruf konsonan pelengkap abjad A–Z standar',
        match: () => true,
      },
    ])
  }

  if (activeTab === 'special') {
    return bucketLatinItems(items, [
      {
        id: 'en-vowel-contrasts',
        title: '6 Kontras Vokal Penting American English',
        subtitle: 'Pembeda arti vital seperti ship vs sheep dan bad vs bed',
        match: () => true,
      },
    ])
  }

  return bucketLatinItems(items, [
    {
      id: 'en-digraphs',
      title: 'Digraf Konsonan Unik (th, sh, ch, ng, ph)',
      subtitle: 'Pasangan dua huruf yang menghasilkan bunyi baru khas Inggris',
      match: (item) => EN_DIGRAPH_COMBO_IDS.has(item.id),
    },
    {
      id: 'en-silent-patterns',
      title: 'Huruf Bisu & Pola Ejaan Wajib (-tion, -ed, -igh)',
      subtitle: 'Huruf yang tidak dilafalkan serta akhiran kata paling sering muncul',
      match: () => true,
    },
  ])
}
