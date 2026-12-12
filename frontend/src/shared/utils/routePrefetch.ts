const prefetchedPaths = new Set<string>()

/**
 * Warms lazy route JS chunks on hover/focus so internal navigation
 * renders instantly without flashing Suspense route skeletons.
 */
export function prefetchRouteChunk(rawHref: string): void {
  const path = rawHref.split('?')[0]?.trim().toLowerCase() ?? ''
  if (!path || prefetchedPaths.has(path)) return

  let loader: (() => Promise<unknown>) | null = null

  if (path === '/curriculum' || path.startsWith('/curriculum/')) {
    loader = () => import('@/features/curriculum/pages/CurriculumPage')
  } else if (path === '/flashcards' || path === '/flashcard') {
    loader = () => import('@/features/flashcard/pages/FlashcardPage')
  } else if (path === '/grammar') {
    loader = () => import('@/features/curriculum/pages/GrammarPage')
  } else if (path.startsWith('/grammar/')) {
    loader = () => import('@/features/curriculum/pages/GrammarDetailPage')
  } else if (path === '/kana' || path.startsWith('/kana/')) {
    loader = () => import('@/features/curriculum/pages/KanaPage')
  } else if (path === '/alfabet/de') {
    loader = () => import('@/features/curriculum/pages/GermanAlphabetPage')
  } else if (path === '/alfabet/en') {
    loader = () => import('@/features/curriculum/pages/EnglishAlphabetPage')
  } else if (path === '/alfabet/zh' || path === '/pinyin') {
    loader = () => import('@/features/curriculum/pages/MandarinPinyinStudioPage')
  } else if (path === '/alfabet/fr') {
    loader = () => import('@/features/curriculum/pages/FrenchAlphabetPage')
  } else if (path === '/quests') {
    loader = () => import('@/features/gamification/pages/QuestLogPage')
  } else if (path === '/leaderboard') {
    loader = () => import('@/features/leaderboard/pages/LeaderboardPage')
  } else if (path === '/pricing') {
    loader = () => import('@/features/pricing/pages/PricingPage')
  }

  if (!loader) return
  prefetchedPaths.add(path)
  void loader().catch(() => {
    prefetchedPaths.delete(path)
  })
}
