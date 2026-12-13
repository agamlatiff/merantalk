import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  CloudCheck,
  Compass,
  Keyboard,
  Lightbulb,
  MagnifyingGlass,
  Sparkle,
  SpeakerHigh,
  Translate,
  X,
  XCircle,
} from '@phosphor-icons/react'
import { AppLeftSidebar } from '@/shared/components/layout/left-sidebar/AppLeftSidebar'
import { AppTopBar } from '@/shared/components/layout/top-bar/AppTopBar'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { useUser } from '@/features/user/hooks/useUser'
import { extractApiErrorMessage } from '@/shared/services/api'
import type {
  ScriptPracticeResponse,
  ScriptPracticeResultItem,
  ScriptProgressItem,
  ScriptProgressResponse,
} from '@/features/curriculum/types/curriculum'
import {
  SCRIPT_PROGRESS_QUERY_KEY,
  readGuestScriptDraft,
  recordGuestScriptDraft,
  scriptProgressService,
} from '@/features/curriculum/services/scriptProgressService'
import {
  classifyLatinPhoneticBadge,
  filterLatinPhonicsItems,
  groupLatinPhonicsItems,
  type LatinStatusFilter,
} from '@/features/curriculum/utils/latinStudioHelpers'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'

export type LatinPhonicsCategory = 'alphabet_az' | 'special' | 'combinations'

export interface LatinPhonicsExample {
  word: string
  ipa: string
  friendlyReading: string
  meaning: string
}

export interface LatinPhonicsItem {
  id: string
  category: LatinPhonicsCategory
  symbol: string
  label: string
  letterName?: string
  speakLetter?: string
  ipa: string
  friendlySound: string
  typingFallback?: string
  mouthTip: string
  speakSample: string
  examples: [LatinPhonicsExample, LatinPhonicsExample]
}

export interface LatinPhonicsQuizItem {
  id: string
  prompt: string
  audioText: string
  answerId: string
  optionIds: [string, string, string, string]
  explanation: string
}

export interface LatinSpellingPreset {
  word: string
  hint: string
}

export interface LatinPhonicsTab {
  key: LatinPhonicsCategory
  label: string
  countLabel: string
  subtitle: string
}

export interface LatinLetterSpellingEntry {
  name: string
  ipa: string
  speak: string
}

export interface LatinPhonicsStudioConfig {
  languageCode: 'de' | 'en-us' | 'fr'
  locale: string
  curriculumRoute: string
  unitLinkLabel: string
  breadcrumbLabel: string
  badgeText: string
  heroTitle: string
  heroDescription: ReactNode
  modeWatermarks: Record<LatinPhonicsCategory, string>
  quizAriaLabel: string
  quizPassMessage: string
  quizRetryMessage: string
  firstLessonRoute: string
  firstLessonLabel: string
  tabs: ReadonlyArray<LatinPhonicsTab>
  items: ReadonlyArray<LatinPhonicsItem>
  quiz: ReadonlyArray<LatinPhonicsQuizItem>
  spellingAriaLabel: string
  spellingBadge: string
  spellingTitle: string
  spellingDescription: string
  spellingDefaultWord: string
  spellingPlaceholder: string
  spellingPresets: ReadonlyArray<LatinSpellingPreset>
  letterSpellingMap: Readonly<Record<string, LatinLetterSpellingEntry>>
}

const SLOW_SPEECH_RATE = 0.58
const VALID_LATIN_TABS = new Set<LatinPhonicsCategory>(['alphabet_az', 'special', 'combinations'])

type InspectorTabMode = 'info' | 'spelling'

interface LatinModeVisualTheme {
  activeCard: string
  inactiveCard: string
  badgeActive: string
  badgeInactive: string
  watermark: string
  sectionAccent: string
  heroTile: string
  selectedTile: string
}

const LATIN_MODE_THEMES: Record<LatinPhonicsCategory, LatinModeVisualTheme> = {
  alphabet_az: {
    activeCard:
      'bg-gradient-to-br from-rose-50/90 via-white to-amber-50/70 border-rose-500 shadow-[0_3px_0_0_#BE123C]',
    inactiveCard:
      'bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50/25',
    badgeActive: 'bg-rose-600 text-white shadow-xs',
    badgeInactive: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    watermark: 'text-rose-500/12',
    sectionAccent: 'bg-rose-500',
    heroTile: 'from-rose-500 to-amber-500 shadow-[0_3px_0_0_#BE123C]',
    selectedTile:
      'border-rose-500 bg-rose-50/80 shadow-[0_3px_0_0_#E11D48] ring-2 ring-rose-500/20',
  },
  special: {
    activeCard:
      'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-amber-500 shadow-[0_3px_0_0_#B45309]',
    inactiveCard:
      'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/25',
    badgeActive: 'bg-amber-600 text-white shadow-xs',
    badgeInactive: 'bg-amber-50 text-amber-800 border border-amber-200/80',
    watermark: 'text-amber-500/12',
    sectionAccent: 'bg-amber-500',
    heroTile: 'from-amber-500 to-orange-600 shadow-[0_3px_0_0_#B45309]',
    selectedTile:
      'border-amber-500 bg-amber-50/80 shadow-[0_3px_0_0_#D97706] ring-2 ring-amber-500/20',
  },
  combinations: {
    activeCard:
      'bg-gradient-to-br from-sky-50/90 via-white to-blue-50/70 border-sky-500 shadow-[0_3px_0_0_#0369A1]',
    inactiveCard:
      'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/25',
    badgeActive: 'bg-sky-600 text-white shadow-xs',
    badgeInactive: 'bg-sky-50 text-sky-700 border border-sky-200/80',
    watermark: 'text-sky-500/12',
    sectionAccent: 'bg-sky-500',
    heroTile: 'from-sky-500 to-blue-600 shadow-[0_3px_0_0_#0369A1]',
    selectedTile:
      'border-sky-500 bg-sky-50/80 shadow-[0_3px_0_0_#0284C7] ring-2 ring-sky-500/20',
  },
}

const renderLatinModeEmblem = (
  category: LatinPhonicsCategory,
  glyph: string,
  isActive: boolean
): ReactNode => {
  const fontSize = glyph.length >= 3 ? '15' : glyph.length === 2 ? '19' : '24'

  if (category === 'alphabet_az') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect
          x="3"
          y="4"
          width="50"
          height="48"
          rx="15"
          fill={isActive ? '#E11D48' : '#FFF1F2'}
          stroke={isActive ? '#9F1239' : '#FECDD3'}
          strokeWidth="2.2"
        />
        <path
          d="M11 40H45"
          stroke={isActive ? '#FECDD3' : '#FDA4AF'}
          strokeWidth="1.8"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <text
          x="28"
          y="34"
          textAnchor="middle"
          fill={isActive ? '#FFFFFF' : '#9F1239'}
          fontSize={fontSize}
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {glyph}
        </text>
      </svg>
    )
  }

  if (category === 'special') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect
          x="3"
          y="4"
          width="50"
          height="48"
          rx="15"
          fill={isActive ? '#D97706' : '#FFFBEB'}
          stroke={isActive ? '#92400E' : '#FDE68A'}
          strokeWidth="2.2"
        />
        <circle cx="43" cy="14" r="3.2" fill={isActive ? '#FEF3C7' : '#F59E0B'} opacity="0.85" />
        <text
          x="28"
          y="35"
          textAnchor="middle"
          fill={isActive ? '#FFFFFF' : '#92400E'}
          fontSize={fontSize}
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {glyph}
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
      <rect
        x="3"
        y="4"
        width="50"
        height="48"
        rx="15"
        fill={isActive ? '#0284C7' : '#F0F9FF'}
        stroke={isActive ? '#075985' : '#BAE6FD'}
        strokeWidth="2.2"
      />
      <path
        d="M11 16V11H16M40 11H45V16M11 40V45H16M45 40V45H40"
        stroke={isActive ? '#BAE6FD' : '#38BDF8'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="28"
        y="34"
        textAnchor="middle"
        fill={isActive ? '#FFFFFF' : '#075985'}
        fontSize={fontSize}
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {glyph}
      </text>
    </svg>
  )
}

const getTileSymbolSizeClass = (symbol: string): string => {
  const len = symbol.trim().length
  if (len > 9) return 'text-base sm:text-lg leading-snug'
  if (len > 5) return 'text-lg sm:text-xl leading-tight'
  return 'text-2xl sm:text-[26px] leading-none'
}

const getShowcaseSymbolSizeClass = (symbol: string): string => {
  const len = symbol.trim().length
  if (len > 9) return 'text-sm leading-tight'
  if (len > 5) return 'text-base sm:text-lg leading-tight'
  return 'text-2xl sm:text-[26px] leading-none'
}

const LatinStudioSkeleton = () => (
  <div className="space-y-6" aria-label="Memuat studio huruf dan bunyi">
    <div className="rounded-3xl bg-white border-2 border-slate-200/80 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-2.5 flex-1">
        <Skeleton tone="amber" className="h-5 w-48 rounded-full" />
        <Skeleton className="h-8 w-80 max-w-full rounded-xl" />
        <Skeleton tone="soft" className="h-4 w-96 max-w-full rounded-lg" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton tone="emerald" className="h-14 w-56 rounded-2xl" />
        <Skeleton tone="emerald" className="h-11 w-40 rounded-2xl" />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="rounded-2xl bg-white border-2 border-slate-200/80 p-4 flex items-center gap-3.5">
          <Skeleton tone="soft" className="w-12 h-12 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4 rounded-md" />
            <Skeleton tone="soft" className="h-3 w-full rounded-md" />
          </div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 bg-white rounded-3xl border-2 border-slate-200/80 p-5 space-y-4">
        <div className="flex gap-2">
          <Skeleton tone="soft" className="h-10 flex-1 rounded-xl" />
          <Skeleton tone="soft" className="h-10 w-24 rounded-xl" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {Array.from({ length: 9 }).map((_, idx) => (
            <Skeleton key={idx} tone="soft" className="h-28 rounded-2xl border border-slate-200/70" />
          ))}
        </div>
      </div>
      <div className="xl:col-span-5 bg-white rounded-3xl border-2 border-slate-200/80 p-5 space-y-4">
        <div className="flex items-center gap-3.5">
          <Skeleton tone="blue" className="w-16 h-16 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton tone="soft" className="h-4 w-28 rounded-md" />
            <Skeleton className="h-6 w-44 rounded-lg" />
          </div>
        </div>
        <Skeleton tone="soft" className="h-56 w-full rounded-2xl" />
      </div>
    </div>
  </div>
)

export const LatinPhonicsStudio = ({ config }: { config: LatinPhonicsStudioConfig }) => {
  const { data: userData } = useUser()
  const isAuthenticated = Boolean(userData.isAuthenticated && userData.user)
  const userIdKey = userData.user?.id ?? 'guest'
  const queryClient = useQueryClient()
  const [searchParams, setSearchParams] = useSearchParams()

  const rawTab = searchParams.get('tab')?.trim().toLowerCase() ?? ''
  const rawChar = searchParams.get('char')?.trim() ?? ''

  const itemsById = useMemo(() => {
    const map = new Map<string, LatinPhonicsItem>()
    for (const item of config.items) {
      map.set(item.id, item)
    }
    return map
  }, [config.items])

  const initialMatchByChar = useMemo(() => {
    if (!rawChar) return null
    return (
      config.items.find((item) => item.symbol === rawChar || item.id === rawChar) ?? null
    )
  }, [config.items, rawChar])

  const initialTab: LatinPhonicsCategory =
    VALID_LATIN_TABS.has(rawTab as LatinPhonicsCategory)
      ? (rawTab as LatinPhonicsCategory)
      : initialMatchByChar?.category ?? 'alphabet_az'

  const [activeTab, setActiveTab] = useState<LatinPhonicsCategory>(initialTab)
  const [selectedId, setSelectedId] = useState<string>(
    () =>
      initialMatchByChar?.id ??
      config.items.find((item) => item.category === initialTab)?.id ??
      config.items[0].id
  )
  const [inspectorTab, setInspectorTab] = useState<InspectorTabMode>('info')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<LatinStatusFilter>('all')
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [spellInput, setSpellInput] = useState<string>(config.spellingDefaultWord)
  const [practiceError, setPracticeError] = useState<string | null>(null)
  const [guestDraftMap, setGuestDraftMap] = useState<Record<string, ScriptProgressItem>>(() =>
    readGuestScriptDraft(config.languageCode)
  )
  const [isSyncingDraft, setIsSyncingDraft] = useState(false)
  const syncedUserRef = useRef<string | null>(null)

  const [showQuiz, setShowQuiz] = useState(false)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  const progressQuery = useQuery<ScriptProgressResponse>({
    queryKey: [...SCRIPT_PROGRESS_QUERY_KEY, userIdKey, config.languageCode],
    queryFn: ({ signal }) =>
      scriptProgressService.getScriptProgress(config.languageCode, { signal }),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  })

  // One-shot merge when a guest signs in on this language studio
  useEffect(() => {
    if (!isAuthenticated || !userData.user?.id) {
      syncedUserRef.current = null
      return
    }
    const userId = userData.user.id
    if (syncedUserRef.current === userId) return
    syncedUserRef.current = userId

    const localDraft = readGuestScriptDraft(config.languageCode)
    if (Object.keys(localDraft).length === 0) return

    let cancelled = false
    void Promise.resolve()
      .then(async () => {
        if (!cancelled) setIsSyncingDraft(true)
        const res = await scriptProgressService.syncGuestDraftToAccount(config.languageCode)
        if (cancelled) return
        setGuestDraftMap({})
        if (res) {
          queryClient.setQueryData<ScriptProgressResponse>(
            [...SCRIPT_PROGRESS_QUERY_KEY, userId, config.languageCode],
            {
              language_code: config.languageCode,
              total_mastered: res.mastered_count,
              items: res.items,
            }
          )
        }
      })
      .catch(() => {
        // Keep guest draft if offline
      })
      .finally(() => {
        if (!cancelled) setIsSyncingDraft(false)
      })

    return () => {
      cancelled = true
    }
  }, [config.languageCode, isAuthenticated, queryClient, userData.user?.id])

  const practiceMutation = useMutation<
    ScriptPracticeResponse,
    unknown,
    ScriptPracticeResultItem[]
  >({
    mutationFn: (results) =>
      scriptProgressService.submitScriptPractice(config.languageCode, results),
    onMutate: () => {
      setPracticeError(null)
    },
    onSuccess: (res) => {
      setPracticeError(null)
      if (isAuthenticated) {
        queryClient.setQueryData<ScriptProgressResponse>(
          [...SCRIPT_PROGRESS_QUERY_KEY, userIdKey, config.languageCode],
          {
            language_code: res.language_code,
            total_mastered: res.mastered_count,
            items: res.items,
          }
        )
      }
    },
    onError: (err) => {
      setPracticeError(
        extractApiErrorMessage(err, 'Gagal menyimpan progres latihan huruf ke akun. Coba lagi.')
      )
    },
  })

  const progressBySymbol = useMemo(() => {
    const map = new Map<string, ScriptProgressItem>()
    if (isAuthenticated) {
      for (const item of progressQuery.data?.items ?? []) {
        map.set(item.symbol, item)
      }
    } else {
      for (const item of Object.values(guestDraftMap)) {
        map.set(item.symbol, item)
      }
    }
    return map
  }, [guestDraftMap, isAuthenticated, progressQuery.data?.items])

  const masteredTotal = useMemo(() => {
    let count = 0
    for (const item of config.items) {
      if (progressBySymbol.get(item.symbol)?.is_mastered) count += 1
    }
    return count
  }, [config.items, progressBySymbol])

  const masteredPercent = useMemo(
    () => Math.round((masteredTotal / Math.max(1, config.items.length)) * 100),
    [config.items.length, masteredTotal]
  )

  const tabStats = useMemo(() => {
    const stats = new Map<LatinPhonicsCategory, { total: number; mastered: number }>()
    for (const cat of ['alphabet_az', 'special', 'combinations'] as const) {
      stats.set(cat, { total: 0, mastered: 0 })
    }
    for (const item of config.items) {
      const entry = stats.get(item.category)!
      entry.total += 1
      if (progressBySymbol.get(item.symbol)?.is_mastered) {
        entry.mastered += 1
      }
    }
    return stats
  }, [config.items, progressBySymbol])

  const recordPracticeOutcome = (item: LatinPhonicsItem, isCorrect: boolean) => {
    const batch: ScriptPracticeResultItem[] = [
      {
        symbol: item.symbol,
        category: item.category,
        is_correct: isCorrect,
      },
    ]

    if (!isAuthenticated) {
      recordGuestScriptDraft(config.languageCode, batch)
      setGuestDraftMap(readGuestScriptDraft(config.languageCode))
      return
    }
    practiceMutation.mutate(batch)
  }

  useEffect(() => {
    const currentItem = itemsById.get(selectedId)
    if (!currentItem) return
    const currentTabParam = searchParams.get('tab')
    const currentCharParam = searchParams.get('char')
    if (currentTabParam !== activeTab || currentCharParam !== currentItem.symbol) {
      setSearchParams(
        { tab: activeTab, char: currentItem.symbol },
        { replace: true }
      )
    }
  }, [activeTab, itemsById, searchParams, selectedId, setSearchParams])

  const tabItems = useMemo(
    () => config.items.filter((item) => item.category === activeTab),
    [activeTab, config.items]
  )

  const filteredTabItems = useMemo(
    () => filterLatinPhonicsItems(tabItems, searchQuery, statusFilter, progressBySymbol),
    [progressBySymbol, searchQuery, statusFilter, tabItems]
  )

  const groupedTabItems = useMemo(
    () => groupLatinPhonicsItems(filteredTabItems, activeTab, config.languageCode),
    [activeTab, config.languageCode, filteredTabItems]
  )

  const activeModeTheme = LATIN_MODE_THEMES[activeTab]

  const selectedItem =
    itemsById.get(selectedId) ?? filteredTabItems[0] ?? tabItems[0] ?? config.items[0]

  const selectedProgress = progressBySymbol.get(selectedItem.symbol)
  const isSelectedMastered = Boolean(selectedProgress?.is_mastered)
  const selectedBadge = classifyLatinPhoneticBadge(selectedItem, config.languageCode)

  const playAudio = (key: string, text: string, rate?: number) => {
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingKey(key)
    const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
    audioService.speakLanguage(text, config.locale, clear, clear, rate)
  }

  const handleSelectTab = (tab: LatinPhonicsCategory) => {
    triggerHaptic('tap')
    setActiveTab(tab)
    setSearchQuery('')
    setStatusFilter('all')
    const first = config.items.find((item) => item.category === tab)
    if (first) setSelectedId(first.id)
  }

  const handleSelectItem = (item: LatinPhonicsItem) => {
    setSelectedId(item.id)
    if (item.speakLetter) {
      playAudio(`letter-${item.id}`, item.speakLetter, 0.78)
      return
    }
    playAudio(`tile-${item.id}`, item.speakSample)
  }

  const spelledLetters = useMemo(() => {
    const chars = Array.from(spellInput.trim().toUpperCase())
    return chars
      .map((ch) => {
        const entry = config.letterSpellingMap[ch]
        if (!entry) return null
        return { char: ch, ...entry }
      })
      .filter(
        (x): x is { char: string; name: string; ipa: string; speak: string } => Boolean(x)
      )
  }, [spellInput, config.letterSpellingMap])

  const handleSpellAll = () => {
    if (spelledLetters.length === 0) return
    const sequence = spelledLetters.map((item) => item.speak).join(', ')
    playAudio('spelling-all', sequence, 0.72)
  }

  const activeQuiz = config.quiz[quizIdx]

  const handleOpenQuiz = () => {
    triggerHaptic('tap')
    setShowQuiz(true)
    setQuizIdx(0)
    setQuizSelected(null)
    setQuizScore(0)
    setQuizFinished(false)
    playAudio('quiz-0', config.quiz[0].audioText)
  }

  const handlePickQuizOption = (optionId: string) => {
    if (quizSelected !== null) return
    triggerHaptic('tap')
    setQuizSelected(optionId)
    const isCorrect = optionId === activeQuiz.answerId
    if (isCorrect) {
      setQuizScore((s) => s + 1)
    }
    const targetItem = itemsById.get(activeQuiz.answerId)
    if (targetItem) {
      recordPracticeOutcome(targetItem, isCorrect)
    }
  }

  const handleNextQuiz = () => {
    triggerHaptic('tap')
    if (quizIdx + 1 >= config.quiz.length) {
      setQuizFinished(true)
      return
    }
    const nextIdx = quizIdx + 1
    setQuizIdx(nextIdx)
    setQuizSelected(null)
    playAudio(`quiz-${nextIdx}`, config.quiz[nextIdx].audioText)
  }

  const showInitialLoadingSkeleton = isAuthenticated && progressQuery.isLoading

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-blue-600/20">
      <AppLeftSidebar />

      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-10">
        <main className="flex-1 min-w-0 max-w-6xl w-full mx-auto px-4 sm:px-8 py-4 sm:py-6 space-y-5">
          <AppTopBar
            breadcrumbs={[
              { label: 'Peta Belajar', to: config.curriculumRoute },
              { label: config.breadcrumbLabel },
            ]}
          />

          {showInitialLoadingSkeleton ? (
            <LatinStudioSkeleton />
          ) : (
            <>
              {/* Compact Tactile Hero + Persistent Mastery HUD */}
              <section className="rounded-3xl bg-white border-2 border-slate-200/90 px-5 py-4 sm:px-6 sm:py-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-brand font-black text-amber-800">
                    <Translate weight="bold" className="w-3.5 h-3.5" />
                    {config.badgeText}
                  </div>
                  <h1 className="text-xl sm:text-2xl font-brand font-black text-slate-900 tracking-tight">
                    {config.heroTitle}
                  </h1>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                    {config.heroDescription}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <div className="rounded-2xl bg-slate-50 border-2 border-slate-200/90 px-4 py-2.5 min-w-[220px] space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-brand font-black text-slate-600">
                        Penguasaan Studio
                      </span>
                      <span className="text-xs font-brand font-black text-emerald-700 tabular-nums">
                        {masteredTotal}/{config.items.length} ({masteredPercent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                        style={{
                          width: `${Math.max(masteredTotal > 0 ? 4 : 0, masteredPercent)}%`,
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                      {isAuthenticated ? (
                        <>
                          <CloudCheck
                            weight="fill"
                            className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                          />
                          <span>
                            {isSyncingDraft
                              ? 'Menyinkronkan latihan tamu...'
                              : 'Tersinkron otomatis ke akun'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Compass weight="bold" className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>Tersimpan lokal • Login agar sinkron</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-stretch gap-2 w-full sm:w-auto">
                    <Button3D
                      variant="emerald"
                      size="sm"
                      fullWidth
                      onClick={handleOpenQuiz}
                      icon={<Sparkle weight="fill" className="w-4 h-4" />}
                      className="text-xs whitespace-nowrap"
                    >
                      {showQuiz
                        ? 'Ulangi Cek Telinga'
                        : `Cek Telinga (${config.quiz.length} Soal)`}
                    </Button3D>
                    <Link
                      to={config.curriculumRoute}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-blue-200/80 bg-blue-50/70 hover:bg-blue-100/70 text-[11px] font-brand font-black text-blue-700 transition-colors whitespace-nowrap"
                    >
                      {config.unitLinkLabel}
                      <ArrowRight weight="bold" className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </section>

              {/* 3 Illustrated Tactile Mode Switcher Cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
                {config.tabs.map((tab) => {
                  const isActive = tab.key === activeTab
                  const theme = LATIN_MODE_THEMES[tab.key]
                  const watermark = config.modeWatermarks[tab.key]
                  const stat = tabStats.get(tab.key) ?? { total: 0, mastered: 0 }
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => handleSelectTab(tab.key)}
                      aria-pressed={isActive}
                      className={`group relative overflow-hidden rounded-2xl border-2 p-2.5 sm:p-3.5 text-center sm:text-left transition-all cursor-pointer flex flex-col sm:flex-row items-center gap-2 sm:gap-3.5 ${
                        isActive ? theme.activeCard : theme.inactiveCard
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute -right-1 -bottom-3 text-5xl sm:text-6xl font-black leading-none rotate-12 transition-transform duration-300 group-hover:scale-110 ${theme.watermark}`}
                      >
                        {watermark}
                      </span>

                      <div className="shrink-0 relative z-10">
                        {renderLatinModeEmblem(tab.key, watermark, isActive)}
                      </div>

                      <div className="min-w-0 w-full flex-1 space-y-1 relative z-10">
                        <div className="flex items-center justify-center sm:justify-between gap-2">
                          <span className="font-brand font-black text-[11px] sm:text-sm text-slate-900 leading-tight line-clamp-2">
                            {tab.label}
                          </span>
                        </div>
                        <p className="hidden sm:line-clamp-2 text-[11px] font-medium text-slate-600 leading-snug">
                          {tab.subtitle}
                        </p>
                        <div className="pt-0.5 flex justify-center sm:justify-start">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-brand font-black tabular-nums whitespace-nowrap ${
                              isActive ? theme.badgeActive : theme.badgeInactive
                            }`}
                          >
                            {stat.mastered > 0
                              ? `${stat.mastered}/${stat.total}`
                              : tab.countLabel}
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Listening Quiz Panel */}
              {showQuiz && activeQuiz && (
                <section
                  aria-label={config.quizAriaLabel}
                  className="rounded-3xl bg-white border-2 border-emerald-300 p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-brand font-black tabular-nums">
                        Soal {quizIdx + 1} / {config.quiz.length}
                      </span>
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        Skor benar: {quizScore}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowQuiz(false)}
                      className="text-xs font-brand font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      Tutup Kuis
                    </button>
                  </div>

                  {quizFinished ? (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                      <p className="text-lg font-brand font-black text-emerald-900">
                        Skor Cek Telinga: {quizScore} / {config.quiz.length}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-emerald-800 max-w-lg mx-auto">
                        {quizScore >= 5 ? config.quizPassMessage : config.quizRetryMessage}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                        <Button3D variant="emerald" size="sm" onClick={handleOpenQuiz}>
                          Main Lagi
                        </Button3D>
                        <Link
                          to={config.firstLessonRoute}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-brand font-black transition-colors"
                        >
                          {config.firstLessonLabel}
                          <ArrowRight weight="bold" className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                        <p className="text-sm font-bold text-slate-800">{activeQuiz.prompt}</p>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button3D
                            variant="blue"
                            size="sm"
                            onClick={() => playAudio(`quiz-${quizIdx}`, activeQuiz.audioText)}
                            icon={<SpeakerHigh weight="fill" className="w-4 h-4" />}
                          >
                            Putar
                          </Button3D>
                          <Button3D
                            variant="white"
                            size="sm"
                            onClick={() =>
                              playAudio(
                                `quiz-slow-${quizIdx}`,
                                activeQuiz.audioText,
                                SLOW_SPEECH_RATE
                              )
                            }
                          >
                            0.6×
                          </Button3D>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {activeQuiz.optionIds.map((optId) => {
                          const opt = itemsById.get(optId)
                          if (!opt) return null
                          const isPicked = quizSelected === optId
                          const isCorrect = optId === activeQuiz.answerId
                          const revealed = quizSelected !== null
                          let styleClass =
                            'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-900'
                          if (revealed && isCorrect) {
                            styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          } else if (revealed && isPicked && !isCorrect) {
                            styleClass = 'bg-rose-50 border-rose-400 text-rose-900'
                          }

                          return (
                            <button
                              key={optId}
                              type="button"
                              disabled={revealed}
                              onClick={() => handlePickQuizOption(optId)}
                              className={`rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer disabled:cursor-default ${styleClass}`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-brand font-black text-lg text-slate-900">
                                  {opt.symbol}
                                </span>
                                {revealed && isCorrect && (
                                  <CheckCircle weight="fill" className="w-5 h-5 text-emerald-600" />
                                )}
                                {revealed && isPicked && !isCorrect && (
                                  <XCircle weight="fill" className="w-5 h-5 text-rose-600" />
                                )}
                              </div>
                              <p className="text-[11px] font-mono font-bold text-blue-700 mt-1">
                                {opt.ipa}
                              </p>
                              <p className="text-[11px] font-medium text-slate-500 truncate">
                                {opt.label}
                              </p>
                            </button>
                          )
                        })}
                      </div>

                      {quizSelected !== null && (
                        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="text-xs font-medium text-amber-950 leading-relaxed">
                            <strong className="font-black">{activeQuiz.audioText}</strong> —{' '}
                            {activeQuiz.explanation}
                          </p>
                          <Button3D
                            variant="emerald"
                            size="sm"
                            onClick={handleNextQuiz}
                            className="shrink-0"
                          >
                            {quizIdx + 1 >= config.quiz.length
                              ? 'Lihat Skor'
                              : 'Soal Berikutnya'}
                          </Button3D>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* Split Workspace: Search + Thematic Grouped Grid + Sticky 2-Tab Inspector */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* LEFT COLUMN */}
                <section className="xl:col-span-7 bg-white rounded-3xl border-2 border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
                  {/* Search & Status Filters */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pb-3 border-b border-slate-100">
                    <div className="relative flex-1 min-w-0">
                      <MagnifyingGlass
                        weight="bold"
                        className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari huruf, bunyi, IPA, atau kata contoh..."
                        aria-label="Cari huruf atau bunyi"
                        className="w-full h-10 pl-9 pr-8 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Bersihkan pencarian"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X weight="bold" className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(
                        [
                          { id: 'all', label: 'Semua' },
                          { id: 'unmastered', label: 'Belum' },
                          { id: 'mastered', label: 'Terlatih' },
                        ] as const
                      ).map((pill) => (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => setStatusFilter(pill.id)}
                          aria-pressed={statusFilter === pill.id}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-brand font-black transition-all cursor-pointer ${
                            statusFilter === pill.id
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {pill.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grouped Character Tiles */}
                  {groupedTabItems.length === 0 ? (
                    <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-8 text-center space-y-2.5">
                      <p className="text-sm font-brand font-black text-slate-700">
                        Tidak ada huruf atau pola yang cocok
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        Coba hapus kata kunci atau pilih filter &ldquo;Semua&rdquo;.
                      </p>
                      <Button3D
                        variant="white"
                        size="sm"
                        onClick={() => {
                          setSearchQuery('')
                          setStatusFilter('all')
                        }}
                      >
                        Reset Filter
                      </Button3D>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {groupedTabItems.map((group) => (
                        <div key={group.id} className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                className={`w-1.5 h-8 rounded-full shrink-0 mt-0.5 ${activeModeTheme.sectionAccent}`}
                              />
                              <div className="min-w-0">
                                <h2 className="text-sm font-brand font-black text-slate-900 leading-tight">
                                  {group.title}
                                </h2>
                                <p className="text-[11px] font-medium text-slate-500">
                                  {group.subtitle}
                                </p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-brand font-black tabular-nums shrink-0">
                              {group.items.length}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {group.items.map((item) => {
                              const isSelected = item.id === selectedItem.id
                              const isMastered = Boolean(
                                progressBySymbol.get(item.symbol)?.is_mastered
                              )
                              const badge = classifyLatinPhoneticBadge(item, config.languageCode)
                              const isPlaying =
                                playingKey === `tile-${item.id}` ||
                                playingKey === `letter-${item.id}`

                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => handleSelectItem(item)}
                                  aria-pressed={isSelected}
                                  className={`group rounded-2xl border-2 p-3 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[114px] ${
                                    isSelected
                                      ? activeModeTheme.selectedTile
                                      : isMastered
                                        ? 'bg-emerald-50/45 border-emerald-200 hover:border-emerald-300'
                                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-1.5 w-full">
                                    <span
                                      className={`px-1.5 py-0.5 rounded-md border text-[9px] font-brand font-black ${badge.badgeClass}`}
                                    >
                                      {badge.label}
                                    </span>
                                    {isMastered ? (
                                      <CheckCircle
                                        weight="fill"
                                        className="w-4 h-4 text-emerald-600 shrink-0"
                                        aria-label="Sudah dikuasai"
                                      />
                                    ) : (
                                      <span
                                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                          isPlaying
                                            ? 'bg-slate-900 text-white'
                                            : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-700'
                                        }`}
                                      >
                                        <SpeakerHigh weight="fill" className="w-3 h-3" />
                                      </span>
                                    )}
                                  </div>

                                  <div className="my-2">
                                    <span
                                      className={`font-brand font-black text-slate-900 block break-words ${getTileSymbolSizeClass(
                                        item.symbol
                                      )}`}
                                    >
                                      {item.symbol}
                                    </span>
                                  </div>

                                  <div className="min-w-0 space-y-0.5">
                                    <p className="text-xs font-brand font-extrabold text-slate-800 truncate">
                                      {item.letterName || item.label}
                                    </p>
                                    <p
                                      className={`text-[11px] font-mono font-bold truncate ${badge.accentTextClass}`}
                                    >
                                      {item.ipa}
                                    </p>
                                  </div>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* RIGHT COLUMN: Sticky Compact 2-Tab Inspector */}
                <aside className="xl:col-span-5 xl:sticky xl:top-6 bg-white rounded-3xl border-2 border-slate-200/90 shadow-sm p-5 space-y-4">
                  {/* Top Showcase Hero */}
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white px-1.5 shrink-0 font-brand font-black ${activeModeTheme.heroTile}`}
                    >
                      <span
                        className={`text-center break-words ${getShowcaseSymbolSizeClass(
                          selectedItem.symbol
                        )}`}
                      >
                        {selectedItem.symbol}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full border text-[10px] font-brand font-black ${selectedBadge.badgeClass}`}
                        >
                          {selectedItem.label}
                        </span>
                        {isSelectedMastered && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-brand font-black">
                            <CheckCircle weight="fill" className="w-3 h-3" />
                            Terlatih
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg font-brand font-black text-slate-900 leading-snug truncate">
                        {selectedItem.letterName || selectedItem.symbol}
                      </h2>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-bold">
                        <span className="font-mono text-slate-600">IPA: {selectedItem.ipa}</span>
                        {selectedItem.typingFallback && (
                          <span className="text-slate-500 font-medium">
                            • Ketik: <strong className="text-slate-800">{selectedItem.typingFallback}</strong>
                          </span>
                        )}
                        {selectedProgress && selectedProgress.practice_count > 0 && (
                          <span className="text-slate-500 tabular-nums font-medium">
                            • {selectedProgress.practice_count}× dilatih ({selectedProgress.mastery_score}%)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick Audio Controls */}
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                    {selectedItem.speakLetter && (
                      <button
                        type="button"
                        onClick={() =>
                          playAudio(`letter-${selectedItem.id}`, selectedItem.speakLetter!, 0.75)
                        }
                        className={`col-span-2 sm:col-span-1 sm:flex-1 min-h-[42px] px-3 rounded-2xl border-2 text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                          playingKey === `letter-${selectedItem.id}`
                            ? 'bg-emerald-600 border-emerald-700 text-white'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                        }`}
                      >
                        <SpeakerHigh weight="fill" className="w-4 h-4 shrink-0" />
                        <span>Nama Huruf</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        playAudio(`detail-${selectedItem.id}`, selectedItem.speakSample)
                      }
                      className={`sm:flex-1 min-h-[40px] px-3 rounded-2xl border-2 text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                        playingKey === `detail-${selectedItem.id}`
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                      }`}
                    >
                      <SpeakerHigh weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Contoh Kata</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        playAudio(
                          `detail-slow-${selectedItem.id}`,
                          selectedItem.speakSample,
                          SLOW_SPEECH_RATE
                        )
                      }
                      className={`min-h-[40px] px-3.5 rounded-2xl border-2 text-xs font-brand font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                        playingKey === `detail-slow-${selectedItem.id}`
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'border-slate-200 bg-white hover:border-blue-300 text-slate-700'
                      }`}
                    >
                      <span>0.6× Pelan</span>
                    </button>
                  </div>

                  {/* 2-Segment Mode Switcher */}
                  <div
                    role="tablist"
                    aria-label="Mode panel detail huruf"
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200/80"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={inspectorTab === 'info'}
                      onClick={() => setInspectorTab('info')}
                      className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-brand font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        inspectorTab === 'info'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BookOpen weight="bold" className="w-3.5 h-3.5" />
                      Makna & Contoh
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={inspectorTab === 'spelling'}
                      onClick={() => setInspectorTab('spelling')}
                      className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-brand font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        inspectorTab === 'spelling'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Keyboard weight="bold" className="w-3.5 h-3.5" />
                      Latih Ejaan
                    </button>
                  </div>

                  {practiceError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700"
                    >
                      {practiceError}
                    </div>
                  )}

                  {inspectorTab === 'spelling' ? (
                    <div aria-label={config.spellingAriaLabel} className="space-y-3.5">
                      <div className="rounded-2xl bg-blue-50/75 border border-blue-200/80 p-3.5 space-y-1">
                        <span className="text-[10px] font-brand font-black uppercase tracking-wider text-blue-700 block">
                          {config.spellingBadge}
                        </span>
                        <h3 className="text-sm font-brand font-black text-slate-900">
                          {config.spellingTitle}
                        </h3>
                        <p className="text-[11px] font-medium text-slate-600 leading-relaxed">
                          {config.spellingDescription}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <input
                          type="text"
                          value={spellInput}
                          maxLength={24}
                          onChange={(e) => setSpellInput(e.target.value)}
                          placeholder={config.spellingPlaceholder}
                          aria-label="Kata untuk dieja"
                          className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-brand font-black uppercase tracking-wider text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                        />

                        <div className="flex flex-wrap items-center gap-1.5">
                          {config.spellingPresets.map((preset) => (
                            <button
                              key={preset.word}
                              type="button"
                              onClick={() => {
                                setSpellInput(preset.word)
                                playAudio(`preset-${preset.word}`, preset.word)
                              }}
                              title={preset.hint}
                              className={`px-2.5 py-1 rounded-xl text-[11px] font-brand font-black border transition-colors cursor-pointer ${
                                spellInput.trim().toUpperCase() === preset.word
                                  ? 'bg-slate-900 border-slate-900 text-white'
                                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                              }`}
                            >
                              {preset.word}
                            </button>
                          ))}
                        </div>
                      </div>

                      {spelledLetters.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {spelledLetters.map((item, idx) => {
                            const key = `spell-${idx}-${item.char}`
                            const isPlaying = playingKey === key
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => playAudio(key, item.speak, 0.75)}
                                className={`min-w-[54px] rounded-xl border-2 px-2.5 py-1.5 text-center transition-all cursor-pointer ${
                                  isPlaying
                                    ? 'bg-blue-600 border-blue-700 text-white -translate-y-0.5'
                                    : 'bg-slate-50/90 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-900'
                                }`}
                              >
                                <span className="block font-brand font-black text-base leading-none">
                                  {item.char}
                                </span>
                                <span
                                  className={`block text-[10px] font-brand font-extrabold mt-0.5 ${
                                    isPlaying ? 'text-blue-100' : 'text-blue-700'
                                  }`}
                                >
                                  {item.name}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      )}

                      <Button3D
                        variant="blue"
                        size="sm"
                        fullWidth
                        disabled={spelledLetters.length === 0}
                        onClick={handleSpellAll}
                        icon={<SpeakerHigh weight="fill" className="w-4 h-4" />}
                      >
                        Eja Semua ({spelledLetters.length} Huruf)
                      </Button3D>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-sky-50/85 border border-sky-200/90 p-3.5">
                        <span className="text-[10px] font-brand font-black uppercase tracking-wider text-sky-700 block mb-0.5">
                          Bunyi Ramah Indonesia
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                          {selectedItem.friendlySound}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-amber-50/80 border border-amber-200/90 p-3.5 flex items-start gap-2.5">
                        <Lightbulb weight="fill" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-brand font-black uppercase tracking-wider text-amber-800 block">
                            Tips Mulut & Ejaan
                          </span>
                          <p className="text-xs font-medium text-amber-950 leading-relaxed">
                            {selectedItem.mouthTip}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[10px] font-brand font-black uppercase tracking-wider text-slate-400 block">
                          Contoh Kata Nyata (Klik Dengar)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedItem.examples.map((ex, idx) => {
                            const exKey = `ex-${selectedItem.id}-${idx}`
                            const isPlaying = playingKey === exKey
                            return (
                              <button
                                key={ex.word}
                                type="button"
                                onClick={() => playAudio(exKey, ex.word)}
                                className={`rounded-2xl border p-3 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                  isPlaying
                                    ? 'bg-slate-900 border-slate-900 text-white'
                                    : 'bg-slate-50 border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                                }`}
                              >
                                <div className="min-w-0">
                                  <p
                                    className={`font-brand text-sm font-black leading-tight ${
                                      isPlaying ? 'text-white' : 'text-slate-900'
                                    }`}
                                  >
                                    {ex.word}
                                  </p>
                                  <p
                                    className={`text-[11px] font-bold ${
                                      isPlaying ? 'text-amber-300' : 'text-blue-700'
                                    }`}
                                  >
                                    {ex.friendlyReading}
                                  </p>
                                  <p
                                    className={`text-[11px] font-medium truncate ${
                                      isPlaying ? 'text-slate-200' : 'text-slate-500'
                                    }`}
                                  >
                                    {ex.meaning}
                                  </p>
                                </div>
                                <SpeakerHigh
                                  weight="fill"
                                  className={`w-4 h-4 shrink-0 ${
                                    isPlaying ? 'text-amber-300' : 'text-blue-600'
                                  }`}
                                />
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div className="space-y-2 pt-1">
                        <Button3D
                          variant={isSelectedMastered ? 'white' : 'emerald'}
                          size="sm"
                          fullWidth
                          loading={
                            practiceMutation.isPending &&
                            practiceMutation.variables?.some(
                              (v) => v.symbol === selectedItem.symbol
                            ) === true
                          }
                          loadingText="Menyimpan..."
                          onClick={() => recordPracticeOutcome(selectedItem, true)}
                          icon={<CheckCircle weight="fill" className="w-4 h-4" />}
                        >
                          {isSelectedMastered
                            ? 'Sudah Dikuasai — Catat Latihan Ulang'
                            : 'Tandai Huruf Ini Sudah Dikuasai'}
                        </Button3D>

                        <button
                          type="button"
                          onClick={() => setInspectorTab('spelling')}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-brand font-black text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
                        >
                          <Keyboard weight="bold" className="w-3.5 h-3.5" />
                          Buka Latihan Mengeja (
                          {config.languageCode === 'de'
                            ? 'Buchstabieren'
                            : config.languageCode === 'fr'
                              ? 'Épeler'
                              : 'Spell Your Name'}
                          )
                        </button>
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
