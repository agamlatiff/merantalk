import type {
  MandarinStudioItem,
  MandarinStudioTab,
} from '@/features/curriculum/constants/mandarinPinyinCatalog'
import type { ScriptProgressItem } from '@/features/curriculum/types/curriculum'

export type MandarinToneNumber = 1 | 2 | 3 | 4 | 5

export interface MandarinToneVisualMeta {
  tone: MandarinToneNumber
  shortTag: string
  contourNumber: string
  label: string
  pitchBadgeClass: string
  accentTextClass: string
  activeBorderClass: string
  softBgClass: string
  strokeColor: string
}

export interface MandarinStudioGroup {
  id: string
  title: string
  subtitle: string
  items: MandarinStudioItem[]
}

export type MandarinStatusFilter = 'all' | 'unmastered' | 'mastered'

const TONE_1_CHARS = /[āēīōūǖĀĒĪŌŪǕ]/
const TONE_2_CHARS = /[áéíóúǘÁÉÍÓÚǗ]/
const TONE_3_CHARS = /[ǎěǐǒǔǚǍĚǏǑǓǙ]/
const TONE_4_CHARS = /[àèìòùǜÀÈÌÒÙǛ]/

/**
 * Resolves the primary Mandarin tone (1..4, or 5 for neutral/unmarked) from Pinyin text.
 */
export function extractPrimaryToneNumber(pinyinRaw: string): MandarinToneNumber {
  const value = (pinyinRaw ?? '').trim()
  if (!value) return 5

  // Inspect explicit tone annotation markers first when present (e.g., "mā · Nada 1 (55)")
  const lower = value.toLowerCase()
  if (lower.includes('nada 1')) return 1
  if (lower.includes('nada 2')) return 2
  if (lower.includes('nada 3')) return 3
  if (lower.includes('nada 4')) return 4
  if (lower.includes('nada netral') || lower.includes('nada 5')) return 5

  // Inspect first meaningful syllable before "/" or "·" so variants like "zǐ / zi" resolve cleanly
  const primarySegment = value.split(/[·/→]/)[0]?.trim() || value
  if (TONE_1_CHARS.test(primarySegment)) return 1
  if (TONE_2_CHARS.test(primarySegment)) return 2
  if (TONE_3_CHARS.test(primarySegment)) return 3
  if (TONE_4_CHARS.test(primarySegment)) return 4

  if (TONE_1_CHARS.test(value)) return 1
  if (TONE_2_CHARS.test(value)) return 2
  if (TONE_3_CHARS.test(value)) return 3
  if (TONE_4_CHARS.test(value)) return 4
  return 5
}

const TONE_VISUAL_MAP: Record<MandarinToneNumber, MandarinToneVisualMeta> = {
  1: {
    tone: 1,
    shortTag: 'N1',
    contourNumber: '55',
    label: 'Nada 1 · Datar Tinggi',
    pitchBadgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    accentTextClass: 'text-rose-600',
    activeBorderClass: 'border-rose-400',
    softBgClass: 'bg-rose-50/70',
    strokeColor: '#E11D48',
  },
  2: {
    tone: 2,
    shortTag: 'N2',
    contourNumber: '35',
    label: 'Nada 2 · Naik Tegas',
    pitchBadgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    accentTextClass: 'text-amber-600',
    activeBorderClass: 'border-amber-400',
    softBgClass: 'bg-amber-50/70',
    strokeColor: '#D97706',
  },
  3: {
    tone: 3,
    shortTag: 'N3',
    contourNumber: '214',
    label: 'Nada 3 · Turun-Naik',
    pitchBadgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentTextClass: 'text-emerald-600',
    activeBorderClass: 'border-emerald-400',
    softBgClass: 'bg-emerald-50/70',
    strokeColor: '#059669',
  },
  4: {
    tone: 4,
    shortTag: 'N4',
    contourNumber: '51',
    label: 'Nada 4 · Jatuh Cepat',
    pitchBadgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    accentTextClass: 'text-sky-600',
    activeBorderClass: 'border-sky-400',
    softBgClass: 'bg-sky-50/70',
    strokeColor: '#0284C7',
  },
  5: {
    tone: 5,
    shortTag: 'N5',
    contourNumber: '•',
    label: 'Nada Netral · Ringan',
    pitchBadgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    accentTextClass: 'text-slate-600',
    activeBorderClass: 'border-slate-400',
    softBgClass: 'bg-slate-50',
    strokeColor: '#64748B',
  },
}

export function getToneVisualMeta(tone: MandarinToneNumber): MandarinToneVisualMeta {
  return TONE_VISUAL_MAP[tone]
}

/**
 * Returns an SVG path (`viewBox="0 0 64 32"`) depicting standard Chao pitch height contour.
 */
export function getToneContourSvgPath(tone: MandarinToneNumber): string {
  switch (tone) {
    case 1:
      return 'M8 8 L56 8'
    case 2:
      return 'M8 23 C24 19, 40 13, 56 7'
    case 3:
      return 'M8 17 C20 28, 36 28, 56 12'
    case 4:
      return 'M8 7 L56 26'
    case 5:
    default:
      return ''
  }
}

/**
 * Strips Pinyin tone diacritics (preserving plain ASCII search match so "hao" matches "hǎo" and "nu" matches "nǚ").
 */
export function normalizePinyinForSearch(raw: string): string {
  return (raw ?? '')
    .toLowerCase()
    .replace(/[ǖǘǚǜü]/g, 'u')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function filterMandarinStudioItems(
  items: ReadonlyArray<MandarinStudioItem>,
  searchQuery: string,
  statusFilter: MandarinStatusFilter,
  progressBySymbol: ReadonlyMap<string, ScriptProgressItem>
): MandarinStudioItem[] {
  const normalizedQuery = normalizePinyinForSearch(searchQuery)
  const rawLowerQuery = searchQuery.trim().toLowerCase()

  return items.filter((item) => {
    const progress = progressBySymbol.get(item.symbol)
    const isMastered = Boolean(progress?.is_mastered)
    if (statusFilter === 'mastered' && !isMastered) return false
    if (statusFilter === 'unmastered' && isMastered) return false

    if (!normalizedQuery) return true

    if (item.symbol.toLowerCase().includes(rawLowerQuery)) return true
    if (normalizePinyinForSearch(item.pinyin).includes(normalizedQuery)) return true
    if (normalizePinyinForSearch(item.label).includes(normalizedQuery)) return true
    return item.examples.some(
      (ex) =>
        ex.hanzi.includes(rawLowerQuery) ||
        normalizePinyinForSearch(ex.pinyin).includes(normalizedQuery) ||
        normalizePinyinForSearch(ex.meaning).includes(normalizedQuery)
    )
  })
}

const BASIC_NUMBER_IDS = new Set([
  'hz-yi',
  'hz-er',
  'hz-san',
  'hz-si',
  'hz-wu',
  'hz-liu',
  'hz-qi',
  'hz-ba',
  'hz-jiu',
  'hz-shi',
  'hz-wan',
])

const BASIC_PEOPLE_LIFE_IDS = new Set([
  'hz-ren',
  'hz-nu',
  'hz-zi',
  'hz-hao',
  'hz-kou',
  'hz-xin',
  'hz-jia',
  'hz-bu',
  'hz-le',
  'hz-ge',
])

const RADICAL_HUMAN_COMM_IDS = new Set([
  'rad-ren',
  'rad-xin',
  'rad-yan',
  'rad-shou',
  'rad-nu',
  'rad-kou',
  'rad-mu-eye',
  'rad-shi',
])

const RADICAL_NATURE_MATTER_IDS = new Set([
  'rad-shui',
  'rad-cao',
  'rad-tu',
  'rad-mu',
  'rad-huo',
  'rad-jin',
  'rad-ri',
  'rad-yue',
  'rad-yu',
])

const HSK1_GRAMMAR_PRONOUN_IDS = new Set([
  'h1-wo',
  'h1-ni',
  'h1-ta-m',
  'h1-ta-f',
  'h1-men',
  'h1-de',
  'h1-shi',
  'h1-zai',
  'h1-you',
  'h1-mei',
  'h1-zhe',
  'h1-na',
  'h1-naq',
  'h1-shui',
  'h1-ma',
  'h1-ne',
  'h1-hen',
  'h1-ye',
  'h1-dou',
  'h1-he',
])

const HSK1_PEOPLE_VERB_IDS = new Set([
  'h1-ai',
  'h1-ba',
  'h1-ma-mom',
  'h1-peng',
  'h1-you-friend',
  'h1-chi',
  'h1-he-drink',
  'h1-mai',
  'h1-qian',
  'h1-kan',
  'h1-ting',
  'h1-shuo',
  'h1-du',
  'h1-xie',
  'h1-zuo-do',
  'h1-zuo-sit',
  'h1-zhu',
  'h1-jiao',
  'h1-ming',
])

const TONES_CORE_IDS = new Set([
  'tone-1',
  'tone-2',
  'tone-3',
  'tone-4',
  'tone-neutral',
])

const TONES_SANDHI_IDS = new Set([
  'tone-sandhi-33',
  'tone-sandhi-bu',
  'tone-sandhi-yi',
])

function buildGroupBuckets(
  items: ReadonlyArray<MandarinStudioItem>,
  defs: ReadonlyArray<{
    id: string
    title: string
    subtitle: string
    match: (item: MandarinStudioItem) => boolean
  }>
): MandarinStudioGroup[] {
  const buckets = defs.map((def) => ({
    id: def.id,
    title: def.title,
    subtitle: def.subtitle,
    items: [] as MandarinStudioItem[],
  }))

  const unmatched: MandarinStudioItem[] = []
  for (const item of items) {
    const idx = defs.findIndex((def) => def.match(item))
    if (idx >= 0) {
      buckets[idx].items.push(item)
    } else {
      unmatched.push(item)
    }
  }

  const nonEmpty = buckets.filter((b) => b.items.length > 0)
  if (unmatched.length > 0) {
    nonEmpty.push({
      id: 'other',
      title: 'Aksara Lainnya',
      subtitle: 'Tambahan kosakata pengenalan studio',
      items: unmatched,
    })
  }
  return nonEmpty
}

/**
 * Organizes the 129 Mandarin items into scannable thematic rows per Studio tab.
 */
export function groupMandarinStudioItems(
  items: ReadonlyArray<MandarinStudioItem>,
  tab: MandarinStudioTab
): MandarinStudioGroup[] {
  if (tab === 'tones') {
    return buildGroupBuckets(items, [
      {
        id: 'core-tones',
        title: '4 Nada Utama & Nada Netral',
        subtitle: 'Kontur tinggi suara yang membedakan arti suku kata',
        match: (item) => TONES_CORE_IDS.has(item.id),
      },
      {
        id: 'tone-sandhi',
        title: 'Aturan Perubahan Nada (Sandhi)',
        subtitle: 'Penyesuaian otomatis saat membaca 不, 一, dan 3 + 3',
        match: (item) => TONES_SANDHI_IDS.has(item.id),
      },
      {
        id: 'special-initials',
        title: 'Konsonan & Vokal Khusus Pinyin',
        subtitle: 'Bunyi j/q/x, zh/ch/sh/r, z/c, dan vokal bulat ü',
        match: () => true,
      },
    ])
  }

  if (tab === 'basic') {
    return buildGroupBuckets(items, [
      {
        id: 'numbers',
        title: 'Angka Dasar (1–10 & 10.000)',
        subtitle: 'Pondasi berhitung, tanggal, dan jam HSK 1',
        match: (item) => BASIC_NUMBER_IDS.has(item.id),
      },
      {
        id: 'people-core',
        title: 'Manusia, Keluarga & Kata Kunci',
        subtitle: 'Aksara piktograf paling populer dan partikel dasar',
        match: (item) => BASIC_PEOPLE_LIFE_IDS.has(item.id),
      },
      {
        id: 'nature-direction',
        title: 'Alam, Arah & Benda Sehari-hari',
        subtitle: 'Piktograf unsur alam, arah, dan objek dasar',
        match: () => true,
      },
    ])
  }

  if (tab === 'radicals') {
    return buildGroupBuckets(items, [
      {
        id: 'rad-human',
        title: 'Radikal Manusia, Hati & Ucapan',
        subtitle: 'Petunjuk arti terkait orang, emosi, tangan, dan ucapan',
        match: (item) => RADICAL_HUMAN_COMM_IDS.has(item.id),
      },
      {
        id: 'rad-nature',
        title: 'Radikal Alam, Waktu & Unsur',
        subtitle: 'Petunjuk arti terkait air, kayu, api, cahaya, dan tanah',
        match: (item) => RADICAL_NATURE_MATTER_IDS.has(item.id),
      },
      {
        id: 'rad-space',
        title: 'Radikal Ruang, Atap & Langkah',
        subtitle: 'Penanda bangunan, wilayah, serta perpindahan',
        match: () => true,
      },
    ])
  }

  return buildGroupBuckets(items, [
    {
      id: 'hsk1-grammar',
      title: 'Kata Ganti, Tanya & Partikel Inti',
      subtitle: 'Kerangka utama menyusun kalimat tanya dan pernyataan HSK 1',
      match: (item) => HSK1_GRAMMAR_PRONOUN_IDS.has(item.id),
    },
    {
      id: 'hsk1-actions',
      title: 'Keluarga & Kata Kerja Harian',
      subtitle: 'Aktivitas belajar, makan, belanja, dan komunikasi',
      match: (item) => HSK1_PEOPLE_VERB_IDS.has(item.id),
    },
    {
      id: 'hsk1-time-food',
      title: 'Waktu, Usia & Kuliner HSK 1',
      subtitle: 'Kosakata kalender, jam, teh, dan hidangan',
      match: () => true,
    },
  ])
}

export function isItemStrokeTraceable(item: MandarinStudioItem | null | undefined): boolean {
  if (!item) return false
  if (item.category !== 'basic' && item.category !== 'hsk1') return false
  return Boolean(item.strokeCount && item.strokeCount > 0 && Array.from(item.symbol.trim()).length === 1)
}
