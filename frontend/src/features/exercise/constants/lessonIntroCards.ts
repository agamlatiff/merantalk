import type { LessonDetailResponse } from '@/features/curriculum/types/curriculum'
import { LESSON_INTRO_DECKS_JA_N5 } from './lessonIntroJaN5'
import { LESSON_INTRO_DECKS_N4_N3 } from './lessonIntroN4N3'
import { LESSON_INTRO_DECKS_N2_N1 } from './lessonIntroN2N1'
import { LESSON_INTRO_DECKS_N4_N1_EXPANSION } from './lessonIntroN4N1Expansion'
import { LESSON_INTRO_DECKS_EN_A1_B1 } from './lessonIntroEnA1B1'
import { LESSON_INTRO_DECKS_EN_B2_C2 } from './lessonIntroEnB2C2'
import { LESSON_INTRO_DECKS_DE_A1_B1 } from './lessonIntroDeA1B1'
import { LESSON_INTRO_DECKS_DE_B2_C2 } from './lessonIntroDeB2C2'
import { LESSON_INTRO_DECKS_ZH_HSK1 } from './lessonIntroZhHsk1'
import { LESSON_INTRO_DECKS_ZH_HSK2 } from './lessonIntroZhHsk2'
import { LESSON_INTRO_DECKS_ZH_HSK3 } from './lessonIntroZhHsk3'
import { LESSON_INTRO_DECKS_ZH_HSK4 } from './lessonIntroZhHsk4'
import { LESSON_INTRO_DECKS_ZH_HSK5 } from './lessonIntroZhHsk5'
import { LESSON_INTRO_DECKS_ZH_HSK6 } from './lessonIntroZhHsk6'
import { LESSON_INTRO_DECKS_FR_A1 } from './lessonIntroFrA1'
import { LESSON_INTRO_DECKS_FR_A2_B1 } from './lessonIntroFrA2B1'
import { LESSON_INTRO_DECKS_FR_B2_C2 } from './lessonIntroFrB2C2'
import {
  INLINE_LESSON_INTRO_DECKS,
  buildDynamicLessonIntroDeckWithLookup,
  type LessonIntroDeck,
} from './lessonIntroUtils'

export * from './lessonIntroUtils'

const LESSON_INTRO_DECKS: Record<string, LessonIntroDeck> = {
  ...INLINE_LESSON_INTRO_DECKS,
  ...LESSON_INTRO_DECKS_JA_N5,
  ...LESSON_INTRO_DECKS_N4_N3,
  ...LESSON_INTRO_DECKS_N2_N1,
  ...LESSON_INTRO_DECKS_N4_N1_EXPANSION,
  ...LESSON_INTRO_DECKS_EN_A1_B1,
  ...LESSON_INTRO_DECKS_EN_B2_C2,
  ...LESSON_INTRO_DECKS_DE_A1_B1,
  ...LESSON_INTRO_DECKS_DE_B2_C2,
  ...LESSON_INTRO_DECKS_ZH_HSK1,
  ...LESSON_INTRO_DECKS_ZH_HSK2,
  ...LESSON_INTRO_DECKS_ZH_HSK3,
  ...LESSON_INTRO_DECKS_ZH_HSK4,
  ...LESSON_INTRO_DECKS_ZH_HSK5,
  ...LESSON_INTRO_DECKS_ZH_HSK6,
  ...LESSON_INTRO_DECKS_FR_A1,
  ...LESSON_INTRO_DECKS_FR_A2_B1,
  ...LESSON_INTRO_DECKS_FR_B2_C2,
}

export const getStaticLessonIntroSlugs = (): string[] => Object.keys(LESSON_INTRO_DECKS)

export const getLessonIntroDeck = (slug?: string): LessonIntroDeck | null => {
  if (!slug) return null
  return LESSON_INTRO_DECKS[slug.trim()] ?? null
}

export const buildDynamicLessonIntroDeck = (
  lesson?: LessonDetailResponse | null
): LessonIntroDeck | null => buildDynamicLessonIntroDeckWithLookup(lesson, getLessonIntroDeck)
