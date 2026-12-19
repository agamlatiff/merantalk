import { formatSentenceTemplateWithBlank } from '../src/features/exercise/utils/sentenceTemplate.ts'
import { lines, languages, phrase, greeting, lineIndex, answerMoment, achievement } from '../src/shared/mera/dialogue.ts'
import { lessonOutcome, recoveryMessage } from '../src/features/exercise/utils/lessonOutcome.ts'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { initialFeedback, reactToAnswer } from '../src/features/exercise/utils/meraFeedback.ts'

import {
  resolveSafeRedirectPath,
  buildAuthPathWithRedirect,
  resolveAuthRedirectTarget,
} from '../src/shared/utils/authRedirect.ts'

import {
  isUserPro,
  getRequiredTierForLevel,
  checkLevelAccess,
} from '../src/shared/utils/levelAccess.ts'

import {
  XP_PER_LEVEL,
  computeXpLevelProgress,
} from '../src/shared/utils/progression.ts'

import {
  sanitizeTextForSpeech,
  selectBestSpeechVoice,
} from '../src/shared/utils/speechUtils.ts'

import {
  formatCompactLevelLabel,
  getLanguageCatalogMeta,
  getLanguageLevelsForFilter,
  getLanguageTrackConfig,
  resolveDefaultGuestLanguage,
  resolveLanguageCodeFromSlug,
  resolveLevelFromSlug,
  supportsMandarinPinyinStudio,
} from '../src/shared/constants/languageCatalog.ts'

import {
  computeTraceScore,
  evaluateInkAgainstGlyphMask,
  getTracePraiseLabel,
  validateKanaTrace,
} from '../src/features/curriculum/utils/kanaTraceValidator.ts'

import {
  formatReviewIntervalDays,
  previewReviewIntervals,
} from '../src/features/flashcard/utils/reviewScheduler.ts'

import {
  buildForecastBuckets,
  computeMasteryBreakdown,
  filterLogsByQuality,
  filterScheduledCardsByBucket,
} from '../src/features/flashcard/utils/historyAnalytics.ts'

import {
  addMonthsIsoDate,
  formatEstimatedDaysLabel,
  getGoalPurposeOptions,
} from '../src/features/curriculum/utils/studyGoalHelpers.ts'

import {
  computeRemainingExamSeconds,
  computeServerClockOffsetMs,
  formatExamCountdown,
  formatExamElapsedDuration,
  getExamUrgencyState,
} from '../src/features/exercise/utils/examTimerHelpers.ts'

import {
  extractPrimaryToneNumber,
  filterMandarinStudioItems,
  getToneContourSvgPath,
  groupMandarinStudioItems,
  isItemStrokeTraceable,
  normalizePinyinForSearch,
} from '../src/features/curriculum/utils/mandarinStudioHelpers.ts'

import { MANDARIN_STUDIO_ITEMS } from '../src/features/curriculum/constants/mandarinPinyinCatalog.ts'

import {
  classifyLatinPhoneticBadge,
  filterLatinPhonicsItems,
  groupLatinPhonicsItems,
  normalizeLatinSearch,
} from '../src/features/curriculum/utils/latinStudioHelpers.ts'

import { GERMAN_PHONICS_ITEMS } from '../src/features/curriculum/constants/germanAlphabetCatalog.ts'
import { ENGLISH_PHONICS_ITEMS } from '../src/features/curriculum/constants/englishAlphabetCatalog.ts'
import { FRENCH_PHONICS_ITEMS } from '../src/features/curriculum/constants/frenchAlphabetCatalog.ts'
import { parseExerciseContent } from '../src/features/exercise/utils/exerciseHelpers.ts'

describe('authRedirect utilities (AUTH-09)', () => {
  it('allows safe same-origin relative paths', () => {
    assert.equal(resolveSafeRedirectPath('/curriculum'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('/pricing?plan=pro_annual'), '/pricing?plan=pro_annual')
    assert.equal(resolveSafeRedirectPath('/lessons/lsn_123'), '/lessons/lsn_123')
  })

  it('rejects open-redirect payloads and external URLs', () => {
    assert.equal(resolveSafeRedirectPath('https://evil.com'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('http://evil.com/login'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('//evil.com'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('/\\evil.com'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('javascript:alert(1)'), '/curriculum')
  })

  it('rejects auth/onboarding loop paths', () => {
    assert.equal(resolveSafeRedirectPath('/login'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('/login?redirect=/pricing'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('/register'), '/curriculum')
    assert.equal(resolveSafeRedirectPath('/onboarding'), '/curriculum')
  })

  it('handles empty/nullish inputs with custom fallback', () => {
    assert.equal(resolveSafeRedirectPath(null, '/fallback'), '/fallback')
    assert.equal(resolveSafeRedirectPath(undefined, '/fallback'), '/fallback')
    assert.equal(resolveSafeRedirectPath('   ', '/fallback'), '/fallback')
  })

  it('builds auth paths with safe redirect and extra query params', () => {
    assert.equal(
      buildAuthPathWithRedirect('/login', '/pricing', { from: 'guest' }),
      '/login?from=guest&redirect=%2Fpricing'
    )
    assert.equal(
      buildAuthPathWithRedirect('/register', 'https://evil.com', { from: 'guest' }),
      '/register?from=guest'
    )
    assert.equal(buildAuthPathWithRedirect('/login', '/'), '/login')
  })

  it('resolves redirect target from query string safely', () => {
    assert.equal(resolveAuthRedirectTarget('?redirect=%2Fflashcards'), '/flashcards')
    assert.equal(resolveAuthRedirectTarget('?redirect=https%3A%2F%2Fevil.com'), '/curriculum')
    assert.equal(resolveAuthRedirectTarget(''), '/curriculum')
  })
})

describe('levelAccess tier-gating SSOT', () => {
  it('classifies proficiency levels into guest, free, and pro tiers', () => {
    assert.equal(getRequiredTierForLevel('N5'), 'guest')
    assert.equal(getRequiredTierForLevel('A1'), 'guest')
    assert.equal(getRequiredTierForLevel('HSK1'), 'guest')
    assert.equal(getRequiredTierForLevel('TOPIK1'), 'guest')

    assert.equal(getRequiredTierForLevel('N4'), 'free')
    assert.equal(getRequiredTierForLevel('N3'), 'free')
    assert.equal(getRequiredTierForLevel('A2'), 'free')
    assert.equal(getRequiredTierForLevel('B1'), 'free')

    assert.equal(getRequiredTierForLevel('N2'), 'pro')
    assert.equal(getRequiredTierForLevel('N1'), 'pro')
    assert.equal(getRequiredTierForLevel('B2'), 'pro')
    assert.equal(getRequiredTierForLevel('C1'), 'pro')
    assert.equal(getRequiredTierForLevel('HSK4'), 'pro')
    assert.equal(getRequiredTierForLevel('TOPIK4'), 'pro')
  })

  it('enforces guest/free/pro access accurately', () => {
    assert.deepEqual(
      checkLevelAccess('N5', { isAuthenticated: false, isPro: false }),
      { allowed: true, reason: 'ok', requiredTier: 'guest', normalizedLevel: 'N5' }
    )
    assert.deepEqual(
      checkLevelAccess('N4', { isAuthenticated: false, isPro: false }),
      { allowed: false, reason: 'login_required', requiredTier: 'free', normalizedLevel: 'N4' }
    )
    assert.deepEqual(
      checkLevelAccess('N4', { isAuthenticated: true, isPro: false }),
      { allowed: true, reason: 'ok', requiredTier: 'free', normalizedLevel: 'N4' }
    )
    assert.deepEqual(
      checkLevelAccess('N2', { isAuthenticated: true, isPro: false }),
      { allowed: false, reason: 'pro_required', requiredTier: 'pro', normalizedLevel: 'N2' }
    )
    assert.deepEqual(
      checkLevelAccess('N2', { isAuthenticated: true, isPro: true }),
      { allowed: true, reason: 'ok', requiredTier: 'pro', normalizedLevel: 'N2' }
    )
  })

  it('validates active vs expired Pro subscriptions', () => {
    assert.equal(isUserPro(null), false)
    assert.equal(isUserPro({ subscription_tier: 'free', subscription_expires_at: null }), false)
    assert.equal(isUserPro({ subscription_tier: 'pro', subscription_expires_at: null }), true)

    const future = new Date(Date.now() + 86_400_000).toISOString()
    const past = new Date(Date.now() - 86_400_000).toISOString()
    assert.equal(isUserPro({ subscription_tier: 'pro', subscription_expires_at: future }), true)
    assert.equal(isUserPro({ subscription_tier: 'pro', subscription_expires_at: past }), false)
  })
})

describe('progression XP calculation', () => {
  it('computes level and progress percentage accurately', () => {
    assert.equal(XP_PER_LEVEL, 100)
    assert.deepEqual(computeXpLevelProgress(0), {
      totalXp: 0,
      level: 1,
      xpInLevel: 0,
      xpForNextLevel: 100,
      xpRemaining: 100,
      progressPercent: 0,
    })
    assert.deepEqual(computeXpLevelProgress(245), {
      totalXp: 245,
      level: 3,
      xpInLevel: 45,
      xpForNextLevel: 100,
      xpRemaining: 55,
      progressPercent: 45,
    })
    assert.equal(computeXpLevelProgress(-50).totalXp, 0)
  })
})

describe('speechUtils Web Speech helpers (AUD-01)', () => {
  it('selects exact locale or neural voice before prefix fallback, returning null if missing', () => {
    const voices = [
      { name: 'English US Local', lang: 'en-US', localService: true },
      { name: 'Microsoft Nanami Online (Natural)', lang: 'ja-JP', localService: false },
      { name: 'Japanese Local', lang: 'ja-JP', localService: true },
    ]
    assert.equal(
      selectBestSpeechVoice(voices, 'ja-JP')?.name,
      'Microsoft Nanami Online (Natural)'
    )
    assert.equal(selectBestSpeechVoice(voices, 'ja_JP')?.lang, 'ja-JP')
    assert.equal(selectBestSpeechVoice(voices, 'en')?.lang, 'en-US')
    assert.equal(selectBestSpeechVoice(voices, 'fr-FR'), null)
    assert.equal(selectBestSpeechVoice([], 'ja-JP'), null)
  })

  it('sanitizes Japanese furigana and speaker labels cleanly', () => {
    assert.equal(sanitizeTextForSpeech('A: おはよう（おはよう）', 'ja-JP'), 'おはよう')
    assert.equal(sanitizeTextForSpeech('B：東京(とうきょう)へ行きます。', 'ja-JP'), '東京へ行きます。')
    assert.equal(sanitizeTextForSpeech('い', 'ja-JP'), 'い')
    assert.equal(sanitizeTextForSpeech('Speaker: Hello there!', 'en-US'), 'Hello there!')
  })

  it('selects Mandarin zh-CN/zh-Hans over Cantonese and strips parenthetical Pinyin after Hanzi', () => {
    const zhVoices = [
      { name: 'Cantonese HK', lang: 'zh-HK', localService: true },
      { name: 'Mandarin Main', lang: 'zh-CN', localService: false },
    ]
    assert.equal(selectBestSpeechVoice(zhVoices, 'zh-CN')?.lang, 'zh-CN')
    assert.equal(sanitizeTextForSpeech('你好 (Nǐ hǎo)', 'zh-CN'), '你好')
    assert.equal(sanitizeTextForSpeech('请问（Qǐngwèn）', 'zh-CN'), '请问')
  })
})

describe('resolveDefaultGuestLanguage SSOT sync', () => {
  it('defaults guests to active Japanese even when en-us precedes ja in API order', () => {
    const langs = [
      { id: 'id-en-us', code: 'en-us', is_active: true },
      { id: 'id-en-gb', code: 'en-gb', is_active: false },
      { id: 'id-ja', code: 'ja', is_active: true },
    ]
    assert.equal(resolveDefaultGuestLanguage(langs)?.code, 'ja')
    assert.equal(resolveDefaultGuestLanguage(langs, 'en-us')?.code, 'en-us')
    assert.equal(resolveDefaultGuestLanguage(langs, 'id-en-us')?.code, 'en-us')
    assert.equal(
      resolveDefaultGuestLanguage([{ id: 'id-en-us', code: 'en-us', is_active: true }])?.code,
      'en-us'
    )
    assert.equal(resolveDefaultGuestLanguage([]), null)
  })

  it('exposes full CEFR A1-C2 German Goethe parity in languageCatalog', () => {
    const meta = getLanguageCatalogMeta('de')
    assert.equal(meta.code, 'de')
    assert.equal(meta.fallbackActive, true)
    assert.match(meta.examTag, /A1.*C2/)
    assert.deepEqual(getLanguageLevelsForFilter('de'), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
  })

  it('exposes Mandarin HSK1-HSK6 SSOT helpers, slug resolvers, and compact labels', () => {
    const meta = getLanguageCatalogMeta('zh')
    assert.equal(meta.code, 'zh')
    assert.equal(meta.fallbackActive, true)
    assert.equal(meta.hasDedicatedScriptBoard, true)
    assert.deepEqual(getLanguageLevelsForFilter('zh'), ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'])

    const track = getLanguageTrackConfig('zh')
    assert.equal(track.beginnerLevel, 'HSK1')
    assert.equal(track.scriptBoardRoute, '/alfabet/zh')
    assert.equal(supportsMandarinPinyinStudio('zh'), true)
    assert.equal(supportsMandarinPinyinStudio('ja'), false)
    assert.equal(formatCompactLevelLabel('HSK', 'HSK1'), 'HSK1')
    assert.equal(formatCompactLevelLabel('JLPT', 'N5'), 'JLPT N5')
    assert.equal(resolveLanguageCodeFromSlug('zh-hsk1-u1-sapaan'), 'zh')
    assert.equal(resolveLevelFromSlug('zh-hsk1-u1-sapaan'), 'HSK1')
  })

  it('exposes French DELF A1 to DALF C2 SSOT helpers and studio metadata', () => {
    const meta = getLanguageCatalogMeta('fr')
    assert.equal(meta.code, 'fr')
    assert.equal(meta.fallbackActive, true)
    assert.equal(meta.hasDedicatedScriptBoard, true)
    assert.match(meta.examTag, /DELF A1.*DALF C2/)
    assert.deepEqual(getLanguageLevelsForFilter('fr'), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])

    const track = getLanguageTrackConfig('fr')
    assert.equal(track.beginnerLevel, 'A1')
    assert.equal(track.scriptBoardRoute, '/alfabet/fr')
    assert.equal(track.speechLocale, 'fr-FR')
    assert.equal(track.unit0EntrySlug, 'fr-a1-u0-alfabet-aksen')
    assert.equal(resolveLanguageCodeFromSlug('fr-a1-u1-kosakata'), 'fr')
    assert.equal(resolveLevelFromSlug('fr-a1-u1-kosakata'), 'A1')
  })

  it('exposes American English CEFR A1-C2 SSOT helpers and Unit 0 entry parity', () => {
    const meta = getLanguageCatalogMeta('en-us')
    assert.equal(meta.code, 'en-us')
    assert.equal(meta.fallbackActive, true)
    assert.equal(meta.hasDedicatedScriptBoard, true)
    assert.deepEqual(getLanguageLevelsForFilter('en-us'), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])

    const track = getLanguageTrackConfig('en-us')
    assert.equal(track.beginnerLevel, 'A1')
    assert.equal(track.scriptBoardRoute, '/alfabet/en')
    assert.equal(track.speechLocale, 'en-US')
    assert.equal(track.unit0EntrySlug, 'en-a1-u0-alfabet-az')
  })
})

describe('kanaTraceValidator stroke order, direction & mask checks', () => {
  const guideA = [
    { x: 28, y: 28, dir: 'right' },
    { x: 48, y: 18, dir: 'down' },
    { x: 58, y: 42, dir: 'loop' },
  ]

  const validStroke1 = [
    { x: 52, y: 60 },
    { x: 105, y: 55 },
    { x: 145, y: 58 },
  ]
  const validStroke2 = [
    { x: 100, y: 38 },
    { x: 96, y: 95 },
    { x: 102, y: 165 },
  ]
  const validStroke3Loop = [
    { x: 122, y: 88 },
    { x: 148, y: 112 },
    { x: 138, y: 155 },
    { x: 86, y: 152 },
    { x: 78, y: 118 },
    { x: 125, y: 102 },
  ]

  it('rejects missing or excess stroke counts immediately', () => {
    const tooFew = validateKanaTrace({
      strokes: [validStroke1, validStroke2],
      expectedStrokeCount: 3,
      guidePoints: guideA,
    })
    assert.equal(tooFew.isValid, false)
    assert.equal(tooFew.reason, 'too_few_strokes')

    const tooMany = validateKanaTrace({
      strokes: [validStroke1, validStroke2, validStroke3Loop, validStroke1],
      expectedStrokeCount: 3,
      guidePoints: guideA,
    })
    assert.equal(tooMany.isValid, false)
    assert.equal(tooMany.reason, 'too_many_strokes')
  })

  it('rejects swapped stroke order, reversed direction, and off-target starting points', () => {
    // Swapped order: vertical stroke drawn first instead of horizontal stroke
    const swapped = validateKanaTrace({
      strokes: [validStroke2, validStroke1, validStroke3Loop],
      expectedStrokeCount: 3,
      guidePoints: guideA,
    })
    assert.equal(swapped.isValid, false)
    assert.equal(swapped.reason, 'wrong_stroke_direction')
    assert.equal(swapped.failedStrokeIndex, 0)

    // Reversed stroke 1 (drawn right-to-left instead of left-to-right)
    const reversed = validateKanaTrace({
      strokes: [
        [
          { x: 145, y: 58 },
          { x: 52, y: 60 },
        ],
        validStroke2,
        validStroke3Loop,
      ],
      expectedStrokeCount: 3,
      guidePoints: guideA,
    })
    assert.equal(reversed.isValid, false)

    // Off-target stroke 2 on far right edge (like the bug screenshot)
    const offSide = validateKanaTrace({
      strokes: [
        validStroke1,
        [
          { x: 175, y: 95 },
          { x: 178, y: 175 },
        ],
        validStroke3Loop,
      ],
      expectedStrokeCount: 3,
      guidePoints: guideA,
    })
    assert.equal(offSide.isValid, false)
    assert.equal(offSide.reason, 'wrong_stroke_start')
    assert.equal(offSide.failedStrokeIndex, 1)
  })

  it('accepts accurate tracing order including angled corner strokes like フ and mask overlap', () => {
    const validA = validateKanaTrace({
      strokes: [validStroke1, validStroke2, validStroke3Loop],
      expectedStrokeCount: 3,
      guidePoints: guideA,
      maskEval: { userInkCells: 180, glyphCells: 210, precision: 0.91, coverage: 0.86 },
    })
    assert.equal(validA.isValid, true)

    // Rejects off-target ink mask or low glyph coverage even if stroke order passed
    const offTarget = validateKanaTrace({
      strokes: [validStroke1, validStroke2, validStroke3Loop],
      expectedStrokeCount: 3,
      guidePoints: guideA,
      maskEval: { userInkCells: 180, glyphCells: 210, precision: 0.35, coverage: 0.72 },
    })
    assert.equal(offTarget.isValid, false)
    assert.equal(offTarget.reason, 'off_target')

    // Corner stroke フ starts horizontal right then slices down-left
    const validFu = validateKanaTrace({
      strokes: [
        [
          { x: 50, y: 55 },
          { x: 145, y: 55 },
          { x: 110, y: 115 },
          { x: 75, y: 165 },
        ],
      ],
      expectedStrokeCount: 1,
      guidePoints: [{ x: 24, y: 26, dir: 'right' }],
    })
    assert.equal(validFu.isValid, true)
  })

  it('evaluates synthetic RGBA glyph masks accurately on 210x210 buffers', () => {
    const size = 210
    const glyphRgba = new Uint8ClampedArray(size * size * 4)
    const userRgba = new Uint8ClampedArray(size * size * 4)
    for (let x = 60; x <= 140; x += 1) {
      const idx = (105 * size + x) * 4 + 3
      glyphRgba[idx] = 255
      userRgba[idx] = 255
    }
    const matched = evaluateInkAgainstGlyphMask(userRgba, glyphRgba, size)
    assert.ok(matched.precision > 0.9)
    assert.ok(matched.coverage > 0.9)

    const disjointUser = new Uint8ClampedArray(size * size * 4)
    for (let x = 60; x <= 140; x += 1) {
      const idx = (20 * size + x) * 4 + 3
      disjointUser[idx] = 255
    }
    const mismatched = evaluateInkAgainstGlyphMask(disjointUser, glyphRgba, size)
    assert.equal(mismatched.precision, 0)
    assert.equal(mismatched.coverage, 0)
  })

  it('computes calligraphy accuracy scores and encouraging praise labels', () => {
    assert.equal(
      computeTraceScore({ userInkCells: 200, glyphCells: 200, precision: 0.96, coverage: 0.94 }),
      95
    )
    assert.equal(
      computeTraceScore({ userInkCells: 180, glyphCells: 200, precision: 0.8, coverage: 0.8 }),
      80
    )
    assert.equal(computeTraceScore(undefined), 88)

    assert.equal(getTracePraiseLabel(95).badge, 'Kaligrafi Sempurna')
    assert.equal(getTracePraiseLabel(82).badge, 'Tulisan Bagus!')
    assert.equal(getTracePraiseLabel(65).badge, 'Tersimpan Rapi!')
  })
})

describe('reviewScheduler precise Indonesian interval formatting', () => {
  it('formats days, compound month+day, and year+month without hr/hours ambiguity', () => {
    assert.equal(formatReviewIntervalDays(1), '1 hari')
    assert.equal(formatReviewIntervalDays(24), '24 hari')
    assert.equal(formatReviewIntervalDays(30), '1 bln')
    assert.equal(formatReviewIntervalDays(50), '1 bln 20 hari')
    assert.equal(formatReviewIntervalDays(65), '2 bln 5 hari')
    assert.equal(formatReviewIntervalDays(365), '1 thn')
    assert.equal(formatReviewIntervalDays(400), '1 thn 1 bln')
  })

  it('keeps Ingat and Mudah visually distinct for experienced cards', () => {
    const experiencedCard = {
      id: 'c-1',
      deck_id: 'd-1',
      front_text: 'さ',
      reading: 'sa',
      back_meaning: 'Dibaca sa',
      part_of_speech: 'Huruf Hiragana',
      sort_order: 1,
      ease_factor: 2.5,
      interval_days: 20,
      repetitions: 3,
    }
    const previews = previewReviewIntervals(experiencedCard)
    assert.equal(previews.again, '1 mnt')
    assert.equal(previews.hard, '24 hari')
    assert.equal(previews.good, '1 bln 20 hari')
    assert.equal(previews.easy, '2 bln 5 hari')
    assert.notEqual(previews.good, previews.easy)
  })
})

describe('historyAnalytics mastery breakdown and forecast filters', () => {
  it('requires both interval >= 14 days and repetitions >= 2 for Sudah Hafal', () => {
    const cards = [
      {
        card_id: 'c1',
        deck_id: 'd1',
        deck_title: 'Hiragana 1',
        jlpt_level: 'N5',
        front_text: 'あ',
        back_meaning: 'Vokal a',
        interval_days: 24,
        repetitions: 1,
        ease_factor: 2.36,
        is_due: false,
        next_review_at: '2027-01-01T00:00:00Z',
      },
      {
        card_id: 'c2',
        deck_id: 'd1',
        deck_title: 'Hiragana 1',
        jlpt_level: 'N5',
        front_text: 'い',
        back_meaning: 'Vokal i',
        interval_days: 21,
        repetitions: 3,
        ease_factor: 2.5,
        is_due: false,
        next_review_at: '2027-01-02T00:00:00Z',
      },
      {
        card_id: 'c3',
        deck_id: 'd1',
        deck_title: 'Hiragana 1',
        jlpt_level: 'N5',
        front_text: 'う',
        back_meaning: 'Vokal u',
        interval_days: 1,
        repetitions: 1,
        ease_factor: 2.5,
        is_due: true,
        next_review_at: '2026-12-08T00:00:00Z',
      },
    ]

    const result = computeMasteryBreakdown(cards)
    assert.equal(result.baru, 1)
    assert.equal(result.menguat, 1)
    assert.equal(result.hafal, 1)
    assert.equal(result.total, 3)
  })

  it('groups forecast buckets and filters scheduled cards consistently', () => {
    const fixedNow = new Date(2026, 11, 8, 10, 0, 0)
    const cards = [
      {
        card_id: 'due-now',
        deck_id: 'd1',
        deck_title: 'Hiragana 1',
        jlpt_level: 'N5',
        front_text: 'あ',
        back_meaning: 'Vokal a',
        interval_days: 1,
        repetitions: 1,
        ease_factor: 2.5,
        is_due: true,
        next_review_at: new Date(2026, 11, 8, 9, 0, 0).toISOString(),
      },
      {
        card_id: 'tomorrow',
        deck_id: 'd1',
        deck_title: 'Hiragana 1',
        jlpt_level: 'N5',
        front_text: 'い',
        back_meaning: 'Vokal i',
        interval_days: 1,
        repetitions: 1,
        ease_factor: 2.5,
        is_due: false,
        next_review_at: new Date(2026, 11, 9, 12, 0, 0).toISOString(),
      },
      {
        card_id: 'later-card',
        deck_id: 'd1',
        deck_title: 'Hiragana 1',
        jlpt_level: 'N5',
        front_text: 'う',
        back_meaning: 'Vokal u',
        interval_days: 24,
        repetitions: 2,
        ease_factor: 2.5,
        is_due: false,
        next_review_at: new Date(2027, 0, 1, 12, 0, 0).toISOString(),
      },
    ]

    const forecast = buildForecastBuckets(cards, fixedNow)
    assert.equal(forecast.buckets[0].count, 1)
    assert.equal(forecast.buckets[1].count, 1)
    assert.equal(forecast.weekCount, 2)
    assert.equal(forecast.laterCount, 1)
    assert.equal(filterScheduledCardsByBucket(cards, 'day-0', fixedNow).length, 1)
    assert.equal(filterScheduledCardsByBucket(cards, 'day-1', fixedNow).length, 1)
    assert.equal(filterScheduledCardsByBucket(cards, 'later', fixedNow)[0].card_id, 'later-card')
  })

  it('filters review logs by self-rating bucket', () => {
    const logs = [
      { id: '1', quality: 1 },
      { id: '2', quality: 3 },
      { id: '3', quality: 4 },
      { id: '4', quality: 5 },
    ]
    assert.equal(filterLogsByQuality(logs, 'again').length, 1)
    assert.equal(filterLogsByQuality(logs, 'hard').length, 1)
    assert.equal(filterLogsByQuality(logs, 'good').length, 1)
    assert.equal(filterLogsByQuality(logs, 'easy').length, 1)
  })
})

describe('studyGoalHelpers localization and date math', () => {
  it('renders language-specific certification descriptions without leaking TOEFL onto German', () => {
    const deOpts = getGoalPurposeOptions('de')
    const certDe = deOpts.find((o) => o.value === 'certification')
    assert.ok(certDe.description.includes('Goethe'))
    assert.ok(!certDe.description.includes('TOEFL'))

    const enOpts = getGoalPurposeOptions('en-us')
    const certEn = enOpts.find((o) => o.value === 'certification')
    assert.ok(certEn.description.includes('TOEFL'))

    const jaOpts = getGoalPurposeOptions('ja')
    const certJa = jaOpts.find((o) => o.value === 'certification')
    assert.ok(certJa.description.includes('JLPT'))

    const zhOpts = getGoalPurposeOptions('zh')
    const certZh = zhOpts.find((o) => o.value === 'certification')
    assert.ok(certZh.description.includes('HSK'))
    assert.ok(!certZh.description.includes('TOEFL'))
  })

  it('formats readiness estimates and computes month offsets cleanly', () => {
    assert.equal(formatEstimatedDaysLabel(0), 'Siap sekarang')
    assert.equal(formatEstimatedDaysLabel(10), '10 hari')
    assert.equal(formatEstimatedDaysLabel(21), '~3 minggu (21 hari)')
    assert.equal(addMonthsIsoDate(3, new Date(2026, 11, 8)), '2027-03-08')
  })
})

describe('examTimerHelpers countdown and skew compensation', () => {
  it('compensates client clock skew against server_now and clamps remaining seconds cleanly', () => {
    const serverNow = '2026-12-08T10:00:00Z'
    const expiresAt = '2026-12-08T10:15:00Z'
    const skewedClientNow = Date.parse('2026-12-08T10:05:00Z') // client clock 5 minutes fast

    const offsetMs = computeServerClockOffsetMs(serverNow, skewedClientNow)
    const remaining = computeRemainingExamSeconds(expiresAt, offsetMs, skewedClientNow)
    assert.equal(remaining, 900)
    assert.equal(computeRemainingExamSeconds(expiresAt, offsetMs, skewedClientNow + 950_000), 0)
  })

  it('formats MM:SS countdown, elapsed duration, and urgency thresholds accurately', () => {
    assert.equal(formatExamCountdown(905), '15:05')
    assert.equal(formatExamCountdown(3665), '01:01:05')
    assert.equal(formatExamElapsedDuration(45), '45 dtk')
    assert.equal(formatExamElapsedDuration(125), '2m 5d')
    assert.equal(getExamUrgencyState(300), 'normal')
    assert.equal(getExamUrgencyState(120), 'warning')
    assert.equal(getExamUrgencyState(60), 'critical')
    assert.equal(getExamUrgencyState(0), 'expired')
  })
})

describe('mandarinStudioHelpers tone parsing, search, grouping & tracing eligibility', () => {
  it('extracts Mandarin tone contours and normalizes Pinyin search queries cleanly', () => {
    assert.equal(extractPrimaryToneNumber('mā · Nada 1 (55)'), 1)
    assert.equal(extractPrimaryToneNumber('rén'), 2)
    assert.equal(extractPrimaryToneNumber('zǐ / zi'), 3)
    assert.equal(extractPrimaryToneNumber('dà'), 4)
    assert.equal(extractPrimaryToneNumber('ma'), 5)
    assert.equal(extractPrimaryToneNumber('ma · Nada Netral'), 5)
    assert.ok(getToneContourSvgPath(1).startsWith('M8 8'))
    assert.ok(getToneContourSvgPath(3).includes('C'))

    assert.equal(normalizePinyinForSearch('nǚ'), 'nu')
    assert.equal(normalizePinyinForSearch('hǎo'), 'hao')
    assert.equal(normalizePinyinForSearch('Xué'), 'xue')
  })

  it('groups all 129 Mandarin items without loss and filters by Pinyin/status', () => {
    for (const tab of ['tones', 'basic', 'radicals', 'hsk1']) {
      const tabItems = MANDARIN_STUDIO_ITEMS.filter((item) => item.category === tab)
      const groups = groupMandarinStudioItems(tabItems, tab)
      const groupedCount = groups.reduce((acc, g) => acc + g.items.length, 0)
      assert.equal(groupedCount, tabItems.length, `expected full coverage for tab=${tab}`)
      assert.ok(groups.length >= 2, `expected thematic subgroups for tab=${tab}`)
    }

    const progressMap = new Map([
      ['人', { language_code: 'zh', symbol: '人', practice_count: 1, correct_count: 1, mastery_score: 70, is_mastered: true }],
    ])
    const masteredOnly = filterMandarinStudioItems(MANDARIN_STUDIO_ITEMS, '', 'mastered', progressMap)
    assert.equal(masteredOnly.length, 1)
    assert.equal(masteredOnly[0].symbol, '人')

    const searchRen = filterMandarinStudioItems(MANDARIN_STUDIO_ITEMS, 'ren', 'all', progressMap)
    assert.ok(searchRen.some((item) => item.symbol === '人'))

    const basicRen = MANDARIN_STUDIO_ITEMS.find((i) => i.id === 'hz-ren')
    const radicalWater = MANDARIN_STUDIO_ITEMS.find((i) => i.id === 'rad-shui')
    const sandhi33 = MANDARIN_STUDIO_ITEMS.find((i) => i.id === 'tone-sandhi-33')
    assert.equal(isItemStrokeTraceable(basicRen), true)
    assert.equal(isItemStrokeTraceable(radicalWater), false)
    assert.equal(isItemStrokeTraceable(sandhi33), false)
  })
})

describe('latinStudioHelpers umlaut search, badges & DE/EN grouping', () => {
  it('normalizes German umlauts/Eszett and English accents cleanly for search', () => {
    assert.equal(normalizeLatinSearch('München'), 'munchen')
    assert.equal(normalizeLatinSearch('Straße'), 'strasse')
    assert.equal(normalizeLatinSearch('Schön'), 'schon')
    assert.equal(normalizeLatinSearch('Café'), 'cafe')
  })

  it('groups all 44 German and 46 English phonics items without loss and filters accurately', () => {
    assert.equal(ENGLISH_PHONICS_ITEMS.length, 46)
    for (const tab of ['alphabet_az', 'special', 'combinations']) {
      const deSub = GERMAN_PHONICS_ITEMS.filter((i) => i.category === tab)
      const deGroups = groupLatinPhonicsItems(deSub, tab, 'de')
      assert.equal(
        deGroups.reduce((sum, g) => sum + g.items.length, 0),
        deSub.length,
        `expected full DE coverage for ${tab}`
      )

      const enSub = ENGLISH_PHONICS_ITEMS.filter((i) => i.category === tab)
      const enGroups = groupLatinPhonicsItems(enSub, tab, 'en-us')
      assert.equal(
        enGroups.reduce((sum, g) => sum + g.items.length, 0),
        enSub.length,
        `expected full EN coverage for ${tab}`
      )
    }

    const progressMap = new Map([
      ['Ü ü', { language_code: 'de', symbol: 'Ü ü', practice_count: 1, correct_count: 1, mastery_score: 70, is_mastered: true }],
    ])
    const matchedKuche = filterLatinPhonicsItems(GERMAN_PHONICS_ITEMS, 'kuche', 'mastered', progressMap)
    assert.equal(matchedKuche.length, 1)
    assert.equal(matchedKuche[0].symbol, 'Ü ü')

    const matchedUeFallback = filterLatinPhonicsItems(GERMAN_PHONICS_ITEMS, 'ue', 'all', progressMap)
    assert.ok(matchedUeFallback.some((i) => i.symbol === 'Ü ü'))

    const silentKn = ENGLISH_PHONICS_ITEMS.find((i) => i.id === 'en-c-kn')
    assert.equal(classifyLatinPhoneticBadge(silentKn, 'en-us').label, 'Huruf Bisu')

    const germanUmlaut = GERMAN_PHONICS_ITEMS.find((i) => i.id === 'ue')
    assert.equal(classifyLatinPhoneticBadge(germanUmlaut, 'de').label, 'Huruf Khusus')

    assert.equal(normalizeLatinSearch('Français'), 'francais')
    assert.equal(normalizeLatinSearch('Cœur'), 'coeur')
    assert.equal(normalizeLatinSearch('Æquo'), 'aequo')
    assert.equal(FRENCH_PHONICS_ITEMS.length, 57)

    for (const tab of ['alphabet_az', 'special', 'combinations']) {
      const frSub = FRENCH_PHONICS_ITEMS.filter((i) => i.category === tab)
      const frGroups = groupLatinPhonicsItems(frSub, tab, 'fr')
      assert.equal(
        frGroups.reduce((sum, g) => sum + g.items.length, 0),
        frSub.length,
        `expected full FR coverage for ${tab}`
      )
    }

    const frProgressMap = new Map([
      ['É é', { language_code: 'fr', symbol: 'É é', practice_count: 1, correct_count: 1, mastery_score: 75, is_mastered: true }],
    ])
    const matchedEacute = filterLatinPhonicsItems(FRENCH_PHONICS_ITEMS, 'etudiant', 'mastered', frProgressMap)
    assert.equal(matchedEacute.length, 1)
    assert.equal(matchedEacute[0].symbol, 'É é')

    const frEacute = FRENCH_PHONICS_ITEMS.find((i) => i.id === 'fr-sp-eacute')
    const frGn = FRENCH_PHONICS_ITEMS.find((i) => i.id === 'fr-c-gn')
    const frLiaison = FRENCH_PHONICS_ITEMS.find((i) => i.id === 'fr-c-liaison')
    assert.equal(classifyLatinPhoneticBadge(frEacute, 'fr').label, 'Aksen & Karakter')
    assert.equal(classifyLatinPhoneticBadge(frGn, 'fr').label, 'Gabungan Konsonan')
    assert.equal(classifyLatinPhoneticBadge(frLiaison, 'fr').label, 'Liaison FR')
  })
})

describe('parseExerciseContent phonetic_breakdown normalization', () => {
  it('supports both IPA string arrays and space-delimited legacy phonetic strings', () => {
    const arrayParsed = parseExerciseContent({
      id: 'ex-arr',
      lesson_id: 'l-1',
      skill_pillar: 'speaking',
      exercise_type: 'speaking_repeat',
      prompt: 'Ucapkan:',
      content: {
        display_text: 'Hi there!',
        romaji: '/haɪ ðɛr/',
        phonetic_breakdown: ['haɪ', 'ðɛr'],
      },
      order_index: 1,
    })
    assert.deepEqual(arrayParsed.phoneticBreakdown, ['haɪ', 'ðɛr'])

    const stringParsed = parseExerciseContent({
      id: 'ex-str',
      lesson_id: 'l-1',
      skill_pillar: 'speaking',
      exercise_type: 'speaking_repeat',
      prompt: 'Ucapkan:',
      content: {
        display_text: 'Hi there!',
        phonetic_breakdown: 'haɪ   ðɛr',
      },
      order_index: 2,
    })
    assert.deepEqual(stringParsed.phoneticBreakdown, ['haɪ', 'ðɛr'])
  })
})

describe('Mera lesson feedback', () => {
  it('varies ten ordinary answers and keeps milestone reactions', () => {
    let state = initialFeedback
    const poses = Array.from({length:10},()=>{
      state = reactToAnswer(state,true,5)
      return state.pose
    })
    assert.deepEqual(poses,['happy','proud','cheer','surprise','laugh','proud','happy','shy','cheer','win'])
  })

  it('recognizes recovery and resets the combo', () => {
    let state=reactToAnswer(initialFeedback,true,4)
    state=reactToAnswer(state,false,1)
    assert.deepEqual(state,{combo:0,misses:1,pose:'confused'})
    state=reactToAnswer(state,false,3)
    assert.equal(state.pose,'curious')
    assert.deepEqual(reactToAnswer(state,true,1),{combo:1,misses:0,pose:'proud'})
  })

  it('varies fast answers without repeating or losing milestones',()=>{
    let state=initialFeedback
    for(let i=1;i<=40;i++){
      const next=reactToAnswer(state,true,2)
      assert.notEqual(next.pose,state.pose)
      if(i===1) assert.equal(next.pose,'surprise')
      if(i%10===0) assert.equal(next.pose,'win')
      else if(i%5===0) assert.equal(next.pose,'laugh')
      state=next
    }
  })
})

describe('Lesson outcome', () => {
  it('names the area with the most corrected questions without counting repeat attempts', () => {
    const exercises = [
      { id: 'a', skill_pillar: 'reading' },
      { id: 'b', skill_pillar: 'reading' },
      { id: 'c', skill_pillar: 'listening' },
      { id: 'd', skill_pillar: 'speaking' },
    ]
    assert.equal(
      recoveryMessage(exercises, ['a', 'b', 'c'], ['a', 'a', 'b', 'c', 'd']),
      'Kamu berhasil memperbaiki 2 soal membaca dan tata bahasa setelah mencoba lagi.',
    )
    assert.equal(recoveryMessage(exercises, ['a'], ['b']), undefined)
  })
  it('keeps first-try credit separate from successful corrections', () => {
    assert.deepEqual(lessonOutcome(['a', 'b', 'c'], ['a', 'a'], 3), {
      firstCorrect: 2, recovered: 1, total: 3,
    })
  })
  it('does not award corrections for unanswered or still incorrect questions', () => {
    assert.deepEqual(lessonOutcome(['b'], ['a', 'a'], 3), {
      firstCorrect: 1, recovered: 0, total: 3,
    })
  })
  it('counts a perfect round without counting duplicate IDs twice', () => {
    assert.deepEqual(lessonOutcome(['a', 'a', 'b'], [], 2), {
      firstCorrect: 2, recovered: 0, total: 2,
    })
  })
})

describe('Mera personality', () => {
  it('has 160 distinct lines and a phrase for every supported language and context', () => {
    const all = Object.values(lines).flat()
    assert.equal(new Set(all).size, 160)
    assert.equal(languages.length, 5)
    for (const event of Object.keys(lines)) {
      for (const code of languages) assert.ok(phrase(event, code))
    }
    assert.equal(phrase('morning', 'ja-JP'), 'おはよう！')
    assert.equal(phrase('night', 'unknown'), '')
  })
  it('uses the entire set before repeating and handles invalid storage', () => {
    let last = NaN
    const indices = Array.from({ length: 10 }, () => (last = lineIndex(last, 10)))
    assert.equal(new Set(indices).size, 10)
    assert.equal(lineIndex(last, 10), 0)
  })
  it('greets by local time and recognizes a returning learner', () => {
    assert.deepEqual([0, 5, 11, 17, 22].map(h => greeting(h, false)),
      ['night', 'morning', 'day', 'evening', 'night'])
    assert.equal(greeting(9, true), 'return')
  })
  it('reacts to struggle, recovery and combos', () => {
    assert.equal(answerMoment(0, 3, false), 'encourage')
    assert.equal(answerMoment(0, 1, false), 'wrong')
    assert.equal(answerMoment(1, 0, true), 'comeback')
    assert.equal(answerMoment(5, 0, false), 'combo')
    assert.equal(answerMoment(10, 0, false), 'ten')
  })
  it('only celebrates milestones after a verified change', () => {
    const before = { current_level: 3, streak: 6 }
    assert.equal(achievement(before, { ...before, streak: 7 }), 'week')
    assert.equal(achievement(before, { ...before, current_level: 4 }), 'level')
    assert.equal(achievement(before, before), undefined)
    assert.equal(achievement(null, before), undefined)
  })
})

describe('sentence previews', () => {
  it('places each German verb part in its own blank', () => {
    for (const pair of ['lade ... herunter', 'schicke ... zurück', 'ziehen ... ein', 'laden ... ein']) {
      const [first, second] = pair.split(' ... ')
      assert.equal(formatSentenceTemplateWithBlank('[blank]X[blank]', pair), ` 「${first}」 X 「${second}」 `)
    }
  })
  it('repeats a single Mandarin answer across blanks', () => {
    assert.equal(formatSentenceTemplateWithBlank('[blank]不[blank]', '好'), ' 「好」 不 「好」 ')
  })
})
