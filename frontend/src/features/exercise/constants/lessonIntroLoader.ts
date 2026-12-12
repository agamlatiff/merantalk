import type { LessonDetailResponse } from '@/features/curriculum/types/curriculum'
import {
  INLINE_LESSON_INTRO_DECKS,
  buildDynamicLessonIntroDeckWithLookup,
  isCheckpointLesson,
  type LessonIntroDeck,
} from './lessonIntroUtils'

const loadedDecks: Record<string, LessonIntroDeck> = {
  ...INLINE_LESSON_INTRO_DECKS,
}

const chunkLoadPromises = new Map<string, Promise<void>>()

const loadChunkOnce = (key: string, loader: () => Promise<Record<string, LessonIntroDeck>>): Promise<void> => {
  const existing = chunkLoadPromises.get(key)
  if (existing) return existing
  const promise = loader().then((entries) => {
    Object.assign(loadedDecks, entries)
  })
  chunkLoadPromises.set(key, promise)
  return promise
}

const loadJaN5 = () => loadChunkOnce('ja-n5', () => import('./lessonIntroJaN5').then((m) => m.LESSON_INTRO_DECKS_JA_N5))
const loadJaN4N3 = () => loadChunkOnce('ja-n4n3', () => import('./lessonIntroN4N3').then((m) => m.LESSON_INTRO_DECKS_N4_N3))
const loadJaN2N1 = () => loadChunkOnce('ja-n2n1', () => import('./lessonIntroN2N1').then((m) => m.LESSON_INTRO_DECKS_N2_N1))
const loadJaExpansion = () =>
  loadChunkOnce('ja-exp', () => import('./lessonIntroN4N1Expansion').then((m) => m.LESSON_INTRO_DECKS_N4_N1_EXPANSION))
const loadEnA1B1 = () => loadChunkOnce('en-a1b1', () => import('./lessonIntroEnA1B1').then((m) => m.LESSON_INTRO_DECKS_EN_A1_B1))
const loadEnB2C2 = () => loadChunkOnce('en-b2c2', () => import('./lessonIntroEnB2C2').then((m) => m.LESSON_INTRO_DECKS_EN_B2_C2))
const loadDeA1B1 = () => loadChunkOnce('de-a1b1', () => import('./lessonIntroDeA1B1').then((m) => m.LESSON_INTRO_DECKS_DE_A1_B1))
const loadDeB2C2 = () => loadChunkOnce('de-b2c2', () => import('./lessonIntroDeB2C2').then((m) => m.LESSON_INTRO_DECKS_DE_B2_C2))
const loadZhHsk1 = () => loadChunkOnce('zh-hsk1', () => import('./lessonIntroZhHsk1').then((m) => m.LESSON_INTRO_DECKS_ZH_HSK1))
const loadZhHsk2 = () => loadChunkOnce('zh-hsk2', () => import('./lessonIntroZhHsk2').then((m) => m.LESSON_INTRO_DECKS_ZH_HSK2))
const loadZhHsk3 = () => loadChunkOnce('zh-hsk3', () => import('./lessonIntroZhHsk3').then((m) => m.LESSON_INTRO_DECKS_ZH_HSK3))
const loadZhHsk4 = () => loadChunkOnce('zh-hsk4', () => import('./lessonIntroZhHsk4').then((m) => m.LESSON_INTRO_DECKS_ZH_HSK4))
const loadZhHsk5 = () => loadChunkOnce('zh-hsk5', () => import('./lessonIntroZhHsk5').then((m) => m.LESSON_INTRO_DECKS_ZH_HSK5))
const loadZhHsk6 = () => loadChunkOnce('zh-hsk6', () => import('./lessonIntroZhHsk6').then((m) => m.LESSON_INTRO_DECKS_ZH_HSK6))
const loadFrA1 = () => loadChunkOnce('fr-a1', () => import('./lessonIntroFrA1').then((m) => m.LESSON_INTRO_DECKS_FR_A1))
const loadFrA2B1 = () => loadChunkOnce('fr-a2b1', () => import('./lessonIntroFrA2B1').then((m) => m.LESSON_INTRO_DECKS_FR_A2_B1))
const loadFrB2C2 = () => loadChunkOnce('fr-b2c2', () => import('./lessonIntroFrB2C2').then((m) => m.LESSON_INTRO_DECKS_FR_B2_C2))

/**
 * Dynamically imports only the per-track/level intro chunk matching a lesson slug
 * so learners do not download ~2 MB of unrelated languages/levels upfront.
 */
export const ensureIntroDecksLoaded = async (slug?: string | null): Promise<void> => {
  const rawSlug = slug?.trim() ?? ''
  if (!rawSlug || isCheckpointLesson(rawSlug) || loadedDecks[rawSlug]) {
    return
  }
  const s = rawSlug.toLowerCase()

  if (s.startsWith('n5-')) {
    await loadJaN5()
    return
  }
  if (s.startsWith('n4-') || s.startsWith('n3-')) {
    const isExp = s.includes('baca-konteks') || s.includes('praktik-terpadu')
    await (isExp ? loadJaExpansion() : loadJaN4N3())
    if (!loadedDecks[rawSlug]) {
      await (isExp ? loadJaN4N3() : loadJaExpansion())
    }
    return
  }
  if (s.startsWith('n2-') || s.startsWith('n1-')) {
    const isExp = s.includes('baca-konteks') || s.includes('praktik-terpadu')
    await (isExp ? loadJaExpansion() : loadJaN2N1())
    if (!loadedDecks[rawSlug]) {
      await (isExp ? loadJaN2N1() : loadJaExpansion())
    }
    return
  }
  if (
    s.startsWith('en-b2-') ||
    s.startsWith('en-c1-') ||
    s.startsWith('en-c2-') ||
    s.startsWith('en-us-b2-') ||
    s.startsWith('en-us-c1-') ||
    s.startsWith('en-us-c2-')
  ) {
    await loadEnB2C2()
    if (!loadedDecks[rawSlug]) await loadEnA1B1()
    return
  }
  if (s.startsWith('en-')) {
    await loadEnA1B1()
    if (!loadedDecks[rawSlug]) await loadEnB2C2()
    return
  }
  if (s.startsWith('de-b2-') || s.startsWith('de-c1-') || s.startsWith('de-c2-')) {
    await loadDeB2C2()
    if (!loadedDecks[rawSlug]) await loadDeA1B1()
    return
  }
  if (s.startsWith('de-')) {
    await loadDeA1B1()
    if (!loadedDecks[rawSlug]) await loadDeB2C2()
    return
  }
  if (s.startsWith('zh-hsk2-') || s.startsWith('hsk2')) {
    await loadZhHsk2()
    return
  }
  if (s.startsWith('zh-hsk3-') || s.startsWith('hsk3')) {
    await loadZhHsk3()
    return
  }
  if (s.startsWith('zh-hsk4-') || s.startsWith('hsk4')) {
    await loadZhHsk4()
    return
  }
  if (s.startsWith('zh-hsk5-') || s.startsWith('hsk5')) {
    await loadZhHsk5()
    return
  }
  if (s.startsWith('zh-hsk6-') || s.startsWith('hsk6')) {
    await loadZhHsk6()
    return
  }
  if (s.startsWith('zh-') || s.startsWith('hsk')) {
    await loadZhHsk1()
    return
  }
  if (s.startsWith('fr-b2-') || s.startsWith('fr-c1-') || s.startsWith('fr-c2-')) {
    await loadFrB2C2()
    if (!loadedDecks[rawSlug]) await loadFrA2B1()
    return
  }
  if (s.startsWith('fr-a2-') || s.startsWith('fr-b1-')) {
    await loadFrA2B1()
    if (!loadedDecks[rawSlug]) await loadFrA1()
    return
  }
  if (s.startsWith('fr-')) {
    await loadFrA1()
    if (!loadedDecks[rawSlug]) await loadFrA2B1()
  }
}

export const getLoadedLessonIntroDeck = (slug?: string): LessonIntroDeck | null => {
  if (!slug) return null
  return loadedDecks[slug.trim()] ?? null
}

export const buildLazyDynamicLessonIntroDeck = (
  lesson?: LessonDetailResponse | null
): LessonIntroDeck | null => buildDynamicLessonIntroDeckWithLookup(lesson, getLoadedLessonIntroDeck)
