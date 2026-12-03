import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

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
  getLanguageCatalogMeta,
  getLanguageLevelsForFilter,
  resolveDefaultGuestLanguage,
} from '../src/shared/constants/languageCatalog.ts'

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
})
