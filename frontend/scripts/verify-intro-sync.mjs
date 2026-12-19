import assert from 'node:assert/strict'
import fs from 'node:fs'
import module from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const frontendRoot = path.resolve(__dirname, '..')

// Register a lightweight resolve hook so Node's native TypeScript runner can resolve
// extensionless relative imports (e.g. './lessonIntroN4N3') inside frontend/src.
module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !path.extname(specifier) &&
      context.parentURL
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL))
      const tsCandidate = path.resolve(parentDir, `${specifier}.ts`)
      if (fs.existsSync(tsCandidate)) {
        return {
          shortCircuit: true,
          url: pathToFileURL(tsCandidate).href,
        }
      }
    }
    return nextResolve(specifier, context)
  },
})

const introModuleUrl = pathToFileURL(
  path.resolve(frontendRoot, 'src/features/exercise/constants/lessonIntroCards.ts')
).href
const loaderModuleUrl = pathToFileURL(
  path.resolve(frontendRoot, 'src/features/exercise/constants/lessonIntroLoader.ts')
).href

const {
  buildDynamicLessonIntroDeck,
  buildInterleavedStudyBatches,
  getLessonIntroDeck,
  getStaticLessonIntroSlugs,
  normalizeStudySymbolKey,
  shouldDisplaySpokenPreview,
} = await import(introModuleUrl)

const {
  ensureIntroDecksLoaded,
  getLoadedLessonIntroDeck,
} = await import(loaderModuleUrl)

/**
 * Asserts the anti-skip invariant:
 * 1. Every item in deck.items appears in exactly one batch.
 * 2. For every item with firstExerciseIndex = k (0 <= k < totalExercises),
 *    the batch containing it MUST have triggerExerciseIndex <= k.
 */
function assertAntiSkipInvariant(label, deck, totalExercises) {
  const batches = buildInterleavedStudyBatches(deck, totalExercises)
  const seenItems = []
  let violations = 0

  for (const [triggerKey, segment] of batches.entries()) {
    assert.equal(
      triggerKey,
      segment.triggerExerciseIndex,
      `[${label}] Map key ${triggerKey} !== segment.triggerExerciseIndex ${segment.triggerExerciseIndex}`
    )
    for (const item of segment.items) {
      seenItems.push(item)
      if (
        typeof item.firstExerciseIndex === 'number' &&
        item.firstExerciseIndex >= 0 &&
        item.firstExerciseIndex < totalExercises &&
        segment.triggerExerciseIndex > item.firstExerciseIndex
      ) {
        violations += 1
        assert.fail(
          `[${label}] Anti-skip violation for "${item.symbol}": batch trigger=${segment.triggerExerciseIndex} > firstExerciseIndex=${item.firstExerciseIndex}`
        )
      }
    }
  }

  assert.equal(
    seenItems.length,
    deck.items.length,
    `[${label}] Expected ${deck.items.length} items across batches, got ${seenItems.length}`
  )
  assert.equal(violations, 0, `[${label}] Expected 0 anti-skip violations`)
  return batches
}

function makeBaseLesson(slug, studyItems, totalExercises = 12) {
  const exercises = Array.from({ length: totalExercises }, (_, idx) => ({
    id: `ex-${idx}`,
    lesson_id: `lesson-${slug}`,
    exercise_type: 'multiple_choice',
    order_index: idx + 1,
    prompt: `Exercise ${idx + 1}`,
    content: {},
  }))
  return {
    id: `lesson-${slug}`,
    slug,
    unit_id: 'unit-1',
    title: `Lesson ${slug}`,
    xp_reward: 15,
    order_index: 1,
    is_unlocked: true,
    is_completed: false,
    score: 0,
    is_skipped: false,
    grammar_points: [],
    exercises,
    study_items: studyItems,
    created_at: '2026-01-01T00:00:00Z',
  }
}

// ── 1. Verify ALL curated static decks (ja & en-us) across multiple distributions ──
const allSlugs = getStaticLessonIntroSlugs()
assert.ok(allSlugs.length > 0, 'Expected curated static intro decks')

let totalCheckedCases = 0
for (const slug of allSlugs) {
  const staticDeck = getLessonIntroDeck(slug)
  assert.ok(staticDeck, `Expected static deck for ${slug}`)
  if (staticDeck.items.length === 0) continue

  const totalExercises = Math.max(staticDeck.items.length * 2, 6)

  // 1a. Normal sequential distribution
  const sequentialStudyItems = staticDeck.items.map((item, idx) => ({
    symbol: item.symbol,
    reading: item.reading,
    meaning: item.meaning,
    mnemonic: item.mnemonic,
    speak_text: item.speakText,
    first_exercise_index: idx * 2,
  }))
  const seqDeck = buildDynamicLessonIntroDeck(
    makeBaseLesson(slug, sequentialStudyItems, totalExercises)
  )
  assert.ok(seqDeck, `Expected dynamic deck for ${slug}`)
  assertAntiSkipInvariant(`${slug}:sequential`, seqDeck, totalExercises)
  totalCheckedCases += 1

  // 1b. Reversed / out-of-order backend study_items vs static deck order
  const reversedStudyItems = [...staticDeck.items].reverse().map((item, idx) => ({
    symbol: item.symbol,
    reading: item.reading,
    meaning: item.meaning,
    mnemonic: item.mnemonic,
    speak_text: item.speakText,
    first_exercise_index: idx,
  }))
  const revDeck = buildDynamicLessonIntroDeck(
    makeBaseLesson(slug, reversedStudyItems, totalExercises)
  )
  assert.ok(revDeck, `Expected reversed dynamic deck for ${slug}`)
  // Confirm stable ascending sort by firstExerciseIndex
  for (let i = 1; i < revDeck.items.length; i++) {
    const prevIdx = revDeck.items[i - 1].firstExerciseIndex ?? Number.POSITIVE_INFINITY
    const currIdx = revDeck.items[i].firstExerciseIndex ?? Number.POSITIVE_INFINITY
    assert.ok(
      prevIdx <= currIdx,
      `[${slug}:reversed] Items not sorted ASC: ${prevIdx} > ${currIdx}`
    )
  }
  assertAntiSkipInvariant(`${slug}:reversed`, revDeck, totalExercises)
  totalCheckedCases += 1

  // 1c. Front-loaded clustered distribution (all items needed at idx=0 or idx=1)
  const clusteredStudyItems = staticDeck.items.map((item, idx) => ({
    symbol: item.symbol,
    reading: item.reading,
    meaning: item.meaning,
    mnemonic: item.mnemonic,
    speak_text: item.speakText,
    first_exercise_index: idx < 3 ? 0 : 1,
  }))
  const clusteredDeck = buildDynamicLessonIntroDeck(
    makeBaseLesson(slug, clusteredStudyItems, totalExercises)
  )
  assert.ok(clusteredDeck, `Expected clustered dynamic deck for ${slug}`)
  assertAntiSkipInvariant(`${slug}:clustered`, clusteredDeck, totalExercises)
  totalCheckedCases += 1
}

// ── 2. Verify unmatched items remain at the end in original order ──
{
  const slug = 'n5-vokal-utama-hiragana'
  const partialStudyItems = [
    { symbol: 'お', reading: 'o', meaning: 'o', mnemonic: 'o', speak_text: 'お', first_exercise_index: 0 },
    { symbol: 'う', reading: 'u', meaning: 'u', mnemonic: 'u', speak_text: 'う', first_exercise_index: 2 },
  ]
  const deck = buildDynamicLessonIntroDeck(makeBaseLesson(slug, partialStudyItems, 10))
  assert.ok(deck)
  const symbols = deck.items.map((it) => normalizeStudySymbolKey(it.symbol))
  assert.deepEqual(
    symbols,
    ['お', 'う', 'あ', 'い', 'え', 'いえ'],
    `Expected matched items first (お, う) followed by unmatched in original order, got ${symbols.join(', ')}`
  )
  assertAntiSkipInvariant('partial-match-stable-sort', deck, 10)
  totalCheckedCases += 1
}

// ── 3. Edge Case: Combined material at idx=0 (あいうえお) ──
{
  const slug = 'n5-vokal-utama-hiragana'
  const combinedFirstStudyItems = [
    { symbol: 'あいうえお', reading: 'a i u e o', meaning: '5 vokal', mnemonic: '5 vokal', speak_text: 'あいうえお', first_exercise_index: 0 },
    { symbol: 'あ', reading: 'a', meaning: 'a', mnemonic: 'a', speak_text: 'あ', first_exercise_index: 1 },
    { symbol: 'い', reading: 'i', meaning: 'i', mnemonic: 'i', speak_text: 'い', first_exercise_index: 2 },
    { symbol: 'う', reading: 'u', meaning: 'u', mnemonic: 'u', speak_text: 'う', first_exercise_index: 3 },
    { symbol: 'え', reading: 'e', meaning: 'e', mnemonic: 'e', speak_text: 'え', first_exercise_index: 4 },
    { symbol: 'お', reading: 'o', meaning: 'o', mnemonic: 'o', speak_text: 'お', first_exercise_index: 5 },
    { symbol: 'いえ', reading: 'ie', meaning: 'rumah', mnemonic: 'rumah', speak_text: 'いえ', first_exercise_index: 6 },
  ]
  const deck = buildDynamicLessonIntroDeck(makeBaseLesson(slug, combinedFirstStudyItems, 8))
  assert.ok(deck)
  const batches = assertAntiSkipInvariant('edge-combined-idx0', deck, 8)
  const batch1 = batches.get(0)
  assert.ok(batch1, 'Expected Batch 1 at triggerExerciseIndex=0')
  const batch1Symbols = new Set(batch1.items.map((it) => normalizeStudySymbolKey(it.symbol)))
  for (const vowel of ['あ', 'い', 'う', 'え', 'お']) {
    assert.ok(
      batch1Symbols.has(vowel),
      `Expected constituent vowel "${vowel}" in Batch 1 (trigger=0) when あいうえお is at idx=0`
    )
  }
  totalCheckedCases += 1
}

// ── 4. Post-000021 schedule for n5-vokal-utama-hiragana (13 exercises) ──
{
  const slug = 'n5-vokal-utama-hiragana'
  const post000021StudyItems = [
    { symbol: 'あ', reading: 'a', meaning: 'a', mnemonic: 'a', speak_text: 'あ', first_exercise_index: 0 },
    { symbol: 'い', reading: 'i', meaning: 'i', mnemonic: 'i', speak_text: 'い', first_exercise_index: 1 },
    { symbol: 'あい', reading: 'ai', meaning: 'cinta', mnemonic: 'ai', speak_text: 'あい', first_exercise_index: 3 },
    { symbol: 'う', reading: 'u', meaning: 'u', mnemonic: 'u', speak_text: 'う', first_exercise_index: 4 },
    { symbol: 'え', reading: 'e', meaning: 'e', mnemonic: 'e', speak_text: 'え', first_exercise_index: 6 },
    { symbol: 'お', reading: 'o', meaning: 'o', mnemonic: 'o', speak_text: 'お', first_exercise_index: 8 },
    { symbol: 'いえ', reading: 'ie', meaning: 'rumah', mnemonic: 'ie', speak_text: 'いえ', first_exercise_index: 9 },
    { symbol: 'あいうえお', reading: 'aiueo', meaning: '5 vokal', mnemonic: '5 vokal', speak_text: 'あいうえお', first_exercise_index: 10 },
  ]
  const deck = buildDynamicLessonIntroDeck(makeBaseLesson(slug, post000021StudyItems, 13))
  assert.ok(deck)
  const batches = assertAntiSkipInvariant('n5-vokal-utama-hiragana:post-000021', deck, 13)
  assert.deepEqual(
    Array.from(batches.keys()),
    [0, 4, 8],
    `Expected batch triggers [0, 4, 8], got [${Array.from(batches.keys()).join(', ')}]`
  )
  assert.deepEqual(
    batches.get(0)?.items.map((it) => it.symbol),
    ['あ', 'い']
  )
  assert.deepEqual(
    batches.get(4)?.items.map((it) => it.symbol),
    ['う', 'え']
  )
  assert.deepEqual(
    batches.get(8)?.items.map((it) => it.symbol),
    ['お', 'いえ']
  )
  totalCheckedCases += 1
}

// ── 5. Zero-beginner guides & jargon cleanup checks ──
{
  for (const slug of ['n5-vokal-utama-hiragana', 'en-a1-u0-alfabet-az']) {
    const deck = getLessonIntroDeck(slug)
    assert.ok(deck?.zeroBeginnerGuide, `Expected zeroBeginnerGuide on ${slug}`)
    assert.equal(deck.zeroBeginnerGuide.cards.length, 3, `Expected 3 guide cards on ${slug}`)
    for (const card of deck.zeroBeginnerGuide.cards) {
      assert.ok(card.badge.trim().length > 0)
      assert.ok(card.heading.trim().length > 0)
      assert.ok(card.description.trim().length > 0)
      assert.ok(card.example.trim().length > 0)
    }
  }

  // Fallback jargon check on a dynamic non-static English lesson
  const fallbackEnDeck = buildDynamicLessonIntroDeck(
    makeBaseLesson('en-a2-custom-fallback-test', [
      {
        symbol: 'take a break',
        reading: 'teik e breik',
        meaning: 'beristirahat sebentar',
        mnemonic: 'Ungkapan umum',
        speak_text: 'take a break',
        first_exercise_index: 0,
      },
    ])
  )
  assert.ok(fallbackEnDeck)
  assert.ok(!fallbackEnDeck.subtitle.includes('pelafalan IPA Amerika'))
  assert.ok(!(fallbackEnDeck.contrastiveTip ?? '').includes('kolokasi preposisi'))
  totalCheckedCases += 1
}

// ── 6. Lazy chunk loader parity across Mandarin HSK 1–6 ──
{
  const hskSampleSlugs = [
    'zh-hsk1-u0-empat-nada',
    'zh-hsk2-u1-kosakata',
    'zh-hsk3-u1-kosakata',
    'zh-hsk4-u1-kosakata',
    'zh-hsk5-u1-kosakata',
    'zh-hsk6-u1-kosakata',
  ]
  for (const slug of hskSampleSlugs) {
    await ensureIntroDecksLoaded(slug)
    const deck = getLoadedLessonIntroDeck(slug)
    assert.ok(deck, `Expected lazy loader to load deck for ${slug}`)
    assert.ok(deck.items.length >= 5, `Expected >= 5 intro cards on ${slug}`)
    assert.ok(deck.zeroBeginnerGuide, `Expected zeroBeginnerGuide on ${slug}`)
    assert.equal(deck.zeroBeginnerGuide.cards.length, 3, `Expected 3 guide cards on ${slug}`)
    totalCheckedCases += 1
  }
}

// ── 7. Lazy chunk loader parity across French DELF A1–B1 ──
{
  const frA1Slugs = [
    'fr-a1-u0-alfabet-aksen',
    'fr-a1-u1-kosakata-dasar',
    'fr-a1-u29-bicara-rakit',
    'fr-a2-u1-kosakata-dasar',
    'fr-a2-u10-bicara-rakit',
    'fr-b1-u1-kosakata-dasar',
    'fr-b1-u10-bicara-rakit',
    'fr-b2-u1-kosakata-dasar',
    'fr-b2-u10-bicara-rakit',
    'fr-c1-u1-kosakata-dasar',
    'fr-c1-u10-bicara-rakit',
    'fr-c2-u1-kosakata-dasar',
    'fr-c2-u10-bicara-rakit',
  ]
  for (const slug of frA1Slugs) {
    await ensureIntroDecksLoaded(slug)
    const deck = getLoadedLessonIntroDeck(slug)
    assert.ok(deck, `Expected lazy loader to load deck for ${slug}`)
    assert.ok(deck.items.length >= 4, `Expected >= 4 intro cards on ${slug}`)
    totalCheckedCases += 1
  }
  const u0 = getLoadedLessonIntroDeck('fr-a1-u0-alfabet-aksen')
  assert.ok(u0?.zeroBeginnerGuide, 'Expected zeroBeginnerGuide on fr-a1-u0-alfabet-aksen')
  assert.equal(u0.zeroBeginnerGuide.cards.length, 3)
  totalCheckedCases += 1
}

// ── 8. Strict intro card audio-text sync invariant (en-us, de, ja, & fr) ──
{
  const strictDecks = []
  for (const slug of allSlugs) {
    if (!slug.startsWith('fr-') && !slug.startsWith('zh-')) {
      strictDecks.push([slug, getLessonIntroDeck(slug)])
    }
  }
  // Load lazy-chunked French (fr- A1–C2) intro decks for strict audio-text sync
  const frChunkPaths = [
    'src/features/exercise/constants/lessonIntroFrA1.ts',
    'src/features/exercise/constants/lessonIntroFrA2B1.ts',
    'src/features/exercise/constants/lessonIntroFrB2C2.ts',
  ]
  for (const rel of frChunkPaths) {
    const mod = await import(pathToFileURL(path.resolve(frontendRoot, rel)).href)
    const obj = Object.values(mod)[0]
    for (const [slug, deck] of Object.entries(obj)) {
      strictDecks.push([slug, deck])
    }
  }
  for (const [slug, deck] of strictDecks) {
    assert.ok(deck, `Expected intro deck for ${slug}`)
    for (const item of deck.items) {
      assert.ok(
        item.speakText && item.speakText.trim().length > 0,
        `[${slug}] Empty speakText for symbol "${item.symbol}"`
      )
      if (item.speakMode !== 'example') {
        assert.equal(
          shouldDisplaySpokenPreview(item),
          false,
          `[${slug}] symbol "${item.symbol}" differs from speakText "${item.speakText}" without speakMode: 'example'`
        )
      }
      const isLatinTrack = slug.startsWith('en-') || slug.startsWith('de-') || slug.startsWith('fr-')
      if (isLatinTrack && item.reading && item.reading.includes('•') && !item.reading.includes('/')) {
        const parts = item.reading
          .split(/•|\bvs\b/i)
          .map((p) => p.trim())
          .filter((p) => /^[A-Za-zÀ-ÿœæŒÆ0-9' -]+$/.test(p))
        if (parts.length >= 2) {
          const spkLow = item.speakText.toLowerCase()
          for (const part of parts) {
            assert.ok(
              spkLow.includes(part.toLowerCase()),
              `[${slug}] reading bullet "${part}" missing from speakText "${item.speakText}" (symbol="${item.symbol}")`
            )
          }
        }
      }
      if (!isLatinTrack) {
        assert.equal(
          /\([A-Za-z][A-Za-z0-9 -]*\)/.test(item.speakText),
          false,
          `[${slug}] CJK speakText "${item.speakText}" contains parenthetical romaji/pinyin`
        )
      }
      totalCheckedCases += 1
    }
  }
}

console.log(
  `PASS: Verified ${allSlugs.length} curated static intro decks and ${totalCheckedCases} total sync/invariant test cases — 0 exercises appear before their intro card batch.`
)
