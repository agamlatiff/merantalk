import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  CloudCheck,
  Compass,
  Lightbulb,
  MagnifyingGlass,
  PencilLine,
  SlidersHorizontal,
  Sparkle,
  SpeakerHigh,
  Translate,
  Waveform,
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
  recordGuestScriptDraft,
  readGuestScriptDraft,
  scriptProgressService,
} from '@/features/curriculum/services/scriptProgressService'
import { KanaTracingPad } from '@/features/curriculum/components/kana/KanaTracingPad'
import {
  MANDARIN_PINYIN_QUIZ,
  MANDARIN_STUDIO_ITEMS,
  MANDARIN_TONE_COMBOS,
  type MandarinStudioItem,
  type MandarinStudioTab,
} from '@/features/curriculum/constants/mandarinPinyinCatalog'
import {
  extractPrimaryToneNumber,
  filterMandarinStudioItems,
  getToneContourSvgPath,
  getToneVisualMeta,
  groupMandarinStudioItems,
  isItemStrokeTraceable,
  type MandarinStatusFilter,
  type MandarinToneNumber,
} from '@/features/curriculum/utils/mandarinStudioHelpers'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'

const SLOW_SPEECH_RATE = 0.58
const VALID_STUDIO_TABS = new Set<MandarinStudioTab>(['tones', 'basic', 'radicals', 'hsk1'])

type InspectorTabMode = 'info' | 'trace'

interface MandarinModeMeta {
  tab: MandarinStudioTab
  title: string
  subtitle: string
  badgeLabel: string
  watermark: string
  themeActiveCard: string
  themeInactiveCard: string
  themeBadgeActive: string
  themeBadgeInactive: string
  themeWatermark: string
  themeSectionAccent: string
  themeHeroTile: string
  themeSelectedTile: string
}

const MANDARIN_MENU_CARDS: ReadonlyArray<MandarinModeMeta> = [
  {
    tab: 'tones',
    title: '4 Nada & Bunyi Khas',
    subtitle: 'Kontur 4 nada (55, 35, 214, 51), sandhi, dan bunyi q/x/zh.',
    badgeLabel: '20 Konsep',
    watermark: 'ā',
    themeActiveCard:
      'bg-gradient-to-br from-rose-50/90 via-white to-amber-50/70 border-rose-500 shadow-[0_3px_0_0_#BE123C]',
    themeInactiveCard:
      'bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50/25',
    themeBadgeActive: 'bg-rose-600 text-white shadow-xs',
    themeBadgeInactive: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    themeWatermark: 'text-rose-500/12',
    themeSectionAccent: 'bg-rose-500',
    themeHeroTile: 'from-rose-500 to-amber-500 shadow-[0_3px_0_0_#BE123C]',
    themeSelectedTile: 'border-rose-500 bg-rose-50/80 shadow-[0_3px_0_0_#E11D48] ring-2 ring-rose-500/20',
  },
  {
    tab: 'basic',
    title: 'Hanzi Dasar & Angka',
    subtitle: 'Angka 1–10 dan piktograf dasar dengan urutan goresan PRC.',
    badgeLabel: '41 Aksara',
    watermark: '人',
    themeActiveCard:
      'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-500 shadow-[0_3px_0_0_#047857]',
    themeInactiveCard:
      'bg-white border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/25',
    themeBadgeActive: 'bg-emerald-600 text-white shadow-xs',
    themeBadgeInactive: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
    themeWatermark: 'text-emerald-500/12',
    themeSectionAccent: 'bg-emerald-500',
    themeHeroTile: 'from-emerald-500 to-teal-600 shadow-[0_3px_0_0_#047857]',
    themeSelectedTile: 'border-emerald-500 bg-emerald-50/80 shadow-[0_3px_0_0_#059669] ring-2 ring-emerald-500/20',
  },
  {
    tab: 'radicals',
    title: 'Radikal Pembentuk',
    subtitle: '20 komponen akar Bùshǒu pembentuk makna kosakata HSK 1.',
    badgeLabel: '20 Radikal',
    watermark: '氵',
    themeActiveCard:
      'bg-gradient-to-br from-violet-50/90 via-white to-indigo-50/70 border-violet-500 shadow-[0_3px_0_0_#5B21B6]',
    themeInactiveCard:
      'bg-white border-slate-200 hover:border-violet-300 hover:bg-violet-50/25',
    themeBadgeActive: 'bg-violet-600 text-white shadow-xs',
    themeBadgeInactive: 'bg-violet-50 text-violet-700 border border-violet-200/80',
    themeWatermark: 'text-violet-500/12',
    themeSectionAccent: 'bg-violet-500',
    themeHeroTile: 'from-violet-500 to-indigo-600 shadow-[0_3px_0_0_#5B21B6]',
    themeSelectedTile: 'border-violet-500 bg-violet-50/80 shadow-[0_3px_0_0_#6D28D9] ring-2 ring-violet-500/20',
  },
  {
    tab: 'hsk1',
    title: 'Hanzi HSK 1 Harian',
    subtitle: 'Aksara inti percakapan harian HSK 1 siap dibaca dan ditulis.',
    badgeLabel: '48 Aksara',
    watermark: '我',
    themeActiveCard:
      'bg-gradient-to-br from-sky-50/90 via-white to-blue-50/70 border-sky-500 shadow-[0_3px_0_0_#0369A1]',
    themeInactiveCard:
      'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/25',
    themeBadgeActive: 'bg-sky-600 text-white shadow-xs',
    themeBadgeInactive: 'bg-sky-50 text-sky-700 border border-sky-200/80',
    themeWatermark: 'text-sky-500/12',
    themeSectionAccent: 'bg-sky-500',
    themeHeroTile: 'from-sky-500 to-blue-600 shadow-[0_3px_0_0_#0369A1]',
    themeSelectedTile: 'border-sky-500 bg-sky-50/80 shadow-[0_3px_0_0_#0284C7] ring-2 ring-sky-500/20',
  },
]

const renderMandarinModeEmblem = (tab: MandarinStudioTab, isActive: boolean): ReactNode => {
  if (tab === 'tones') {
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
          d="M11 40 C20 38, 30 33, 45 20"
          stroke={isActive ? '#FDE68A' : '#FB7185'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x="28"
          y="33"
          textAnchor="middle"
          fill={isActive ? '#FFFFFF' : '#9F1239'}
          fontSize="24"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          ā
        </text>
      </svg>
    )
  }

  if (tab === 'basic') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect
          x="3"
          y="4"
          width="50"
          height="48"
          rx="15"
          fill={isActive ? '#059669' : '#ECFDF5'}
          stroke={isActive ? '#065F46' : '#A7F3D0'}
          strokeWidth="2.2"
        />
        <path
          d="M28 9V47M9 28H47"
          stroke={isActive ? '#A7F3D0' : '#34D399'}
          strokeOpacity={isActive ? '0.45' : '0.4'}
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        <text
          x="28"
          y="35"
          textAnchor="middle"
          fill={isActive ? '#FFFFFF' : '#065F46'}
          fontSize="23"
          fontWeight="900"
          fontFamily="'Noto Sans SC', system-ui, sans-serif"
        >
          人
        </text>
      </svg>
    )
  }

  if (tab === 'radicals') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect
          x="3"
          y="4"
          width="50"
          height="48"
          rx="15"
          fill={isActive ? '#7C3AED' : '#F5F3FF'}
          stroke={isActive ? '#5B21B6' : '#DDD6FE'}
          strokeWidth="2.2"
        />
        <rect
          x="10"
          y="10"
          width="36"
          height="36"
          rx="9"
          stroke={isActive ? '#DDD6FE' : '#C4B5FD'}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <text
          x="28"
          y="35"
          textAnchor="middle"
          fill={isActive ? '#FFFFFF' : '#5B21B6'}
          fontSize="23"
          fontWeight="900"
          fontFamily="'Noto Sans SC', system-ui, sans-serif"
        >
          氵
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
      <rect
        x="37"
        y="36"
        width="9"
        height="9"
        rx="2"
        fill={isActive ? '#FFF1F2' : '#FFE4E6'}
        stroke="#E11D48"
        strokeWidth="1.3"
      />
      <text
        x="27"
        y="35"
        textAnchor="middle"
        fill={isActive ? '#FFFFFF' : '#075985'}
        fontSize="23"
        fontWeight="900"
        fontFamily="'Noto Sans SC', system-ui, sans-serif"
      >
        我
      </text>
    </svg>
  )
}

const ToneContourMiniCurve = ({
  tone,
  className = 'w-11 h-6',
}: {
  tone: MandarinToneNumber
  className?: string
}) => {
  const visual = getToneVisualMeta(tone)
  const path = getToneContourSvgPath(tone)

  return (
    <svg viewBox="0 0 64 32" className={className} aria-hidden="true">
      <line x1="6" y1="8" x2="58" y2="8" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="6" y1="26" x2="58" y2="26" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
      {path ? (
        <path
          d={path}
          fill="none"
          stroke={visual.strokeColor}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <circle cx="32" cy="18" r="4.5" fill={visual.strokeColor} />
      )}
    </svg>
  )
}

const getTileSymbolSizeClass = (symbol: string): string => {
  const len = Array.from(symbol.trim()).length
  if (len >= 3) return 'text-xl sm:text-2xl leading-tight'
  if (len === 2) return 'text-2xl sm:text-[26px] leading-tight'
  return 'text-3xl sm:text-[34px] leading-none'
}

const MandarinStudioSkeleton = () => (
  <div className="space-y-6" aria-label="Memuat studio Pinyin dan Hanzi">
    <div className="rounded-3xl bg-white border-2 border-slate-200/80 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-2.5 flex-1">
        <Skeleton tone="amber" className="h-5 w-52 rounded-full" />
        <Skeleton className="h-8 w-80 max-w-full rounded-xl" />
        <Skeleton tone="soft" className="h-4 w-96 max-w-full rounded-lg" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton tone="emerald" className="h-14 w-56 rounded-2xl" />
        <Skeleton tone="emerald" className="h-11 w-40 rounded-2xl" />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {Array.from({ length: 4 }).map((_, idx) => (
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
          {Array.from({ length: 12 }).map((_, idx) => (
            <Skeleton key={idx} tone="soft" className="h-28 rounded-2xl border border-slate-200/70" />
          ))}
        </div>
      </div>
      <div className="xl:col-span-5 bg-white rounded-3xl border-2 border-slate-200/80 p-5 space-y-4">
        <div className="flex items-center gap-3.5">
          <Skeleton tone="amber" className="w-16 h-16 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton tone="soft" className="h-4 w-28 rounded-md" />
            <Skeleton className="h-6 w-44 rounded-lg" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <Skeleton tone="blue" className="h-11 rounded-2xl" />
          <Skeleton tone="soft" className="h-11 rounded-2xl" />
        </div>
        <Skeleton tone="soft" className="h-56 w-full rounded-2xl" />
      </div>
    </div>
  </div>
)

export const MandarinPinyinStudioPage = () => {
  const { data: userData } = useUser()
  const isAuthenticated = Boolean(userData.isAuthenticated && userData.user)
  const userIdKey = userData.user?.id ?? 'guest'
  const queryClient = useQueryClient()
  const [searchParams, setSearchParams] = useSearchParams()

  const rawTab = searchParams.get('tab')?.trim().toLowerCase() ?? ''
  const rawChar = searchParams.get('char')?.trim() ?? ''

  const itemsById = useMemo(() => {
    const map = new Map<string, MandarinStudioItem>()
    for (const item of MANDARIN_STUDIO_ITEMS) {
      map.set(item.id, item)
    }
    return map
  }, [])

  const initialMatchByChar = useMemo(() => {
    if (!rawChar) return null
    return (
      MANDARIN_STUDIO_ITEMS.find((item) => item.symbol === rawChar || item.id === rawChar) ?? null
    )
  }, [rawChar])

  const initialTab: MandarinStudioTab =
    VALID_STUDIO_TABS.has(rawTab as MandarinStudioTab)
      ? (rawTab as MandarinStudioTab)
      : initialMatchByChar?.category ?? 'tones'

  const [activeTab, setActiveTab] = useState<MandarinStudioTab>(initialTab)
  const [selectedId, setSelectedId] = useState<string>(
    () =>
      initialMatchByChar?.id ??
      MANDARIN_STUDIO_ITEMS.find((i) => i.category === initialTab)?.id ??
      MANDARIN_STUDIO_ITEMS[0].id
  )
  const [inspectorTab, setInspectorTab] = useState<InspectorTabMode>('info')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<MandarinStatusFilter>('all')
  const [showToneLabDrawer, setShowToneLabDrawer] = useState(false)
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [toneComboIdx, setToneComboIdx] = useState<number>(0)
  const [practiceError, setPracticeError] = useState<string | null>(null)
  const [guestDraftMap, setGuestDraftMap] = useState<Record<string, ScriptProgressItem>>(() =>
    readGuestScriptDraft('zh')
  )
  const [isSyncingDraft, setIsSyncingDraft] = useState(false)
  const syncedUserRef = useRef<string | null>(null)

  // Quiz state
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  // Fetch PostgreSQL progress when logged in
  const progressQuery = useQuery<ScriptProgressResponse>({
    queryKey: [...SCRIPT_PROGRESS_QUERY_KEY, userIdKey, 'zh'],
    queryFn: ({ signal }) => scriptProgressService.getScriptProgress('zh', { signal }),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  })

  // One-shot merge when a learner signs in after testing in guest mode
  useEffect(() => {
    if (!isAuthenticated || !userData.user?.id) {
      syncedUserRef.current = null
      return
    }
    const userId = userData.user.id
    if (syncedUserRef.current === userId) return
    syncedUserRef.current = userId

    const localDraft = readGuestScriptDraft('zh')
    if (Object.keys(localDraft).length === 0) return

    let cancelled = false
    void Promise.resolve()
      .then(async () => {
        if (!cancelled) setIsSyncingDraft(true)
        const res = await scriptProgressService.syncGuestDraftToAccount('zh')
        if (cancelled) return
        setGuestDraftMap({})
        if (res) {
          queryClient.setQueryData<ScriptProgressResponse>(
            [...SCRIPT_PROGRESS_QUERY_KEY, userId, 'zh'],
            {
              language_code: 'zh',
              total_mastered: res.mastered_count,
              items: res.items,
            }
          )
        }
      })
      .catch(() => {
        // Keep draft intact if transient offline failure occurs
      })
      .finally(() => {
        if (!cancelled) setIsSyncingDraft(false)
      })

    return () => {
      cancelled = true
    }
  }, [isAuthenticated, queryClient, userData.user?.id])

  const practiceMutation = useMutation<ScriptPracticeResponse, unknown, ScriptPracticeResultItem[]>({
    mutationFn: (results) => scriptProgressService.submitScriptPractice('zh', results),
    onMutate: () => {
      setPracticeError(null)
    },
    onSuccess: (res) => {
      setPracticeError(null)
      if (isAuthenticated) {
        queryClient.setQueryData<ScriptProgressResponse>(
          [...SCRIPT_PROGRESS_QUERY_KEY, userIdKey, 'zh'],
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
        extractApiErrorMessage(err, 'Gagal menyimpan progres latihan ke akun. Coba beberapa saat lagi.')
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
    for (const item of MANDARIN_STUDIO_ITEMS) {
      if (progressBySymbol.get(item.symbol)?.is_mastered) count += 1
    }
    return count
  }, [progressBySymbol])

  const masteredPercent = useMemo(
    () => Math.round((masteredTotal / MANDARIN_STUDIO_ITEMS.length) * 100),
    [masteredTotal]
  )

  const recordPracticeOutcome = (item: MandarinStudioItem, isCorrect: boolean) => {
    const batch: ScriptPracticeResultItem[] = [
      {
        symbol: item.symbol,
        category: item.category,
        is_correct: isCorrect,
      },
    ]

    if (!isAuthenticated) {
      recordGuestScriptDraft('zh', batch)
      setGuestDraftMap(readGuestScriptDraft('zh'))
      return
    }
    practiceMutation.mutate(batch)
  }

  // Keep query params synchronized for deep-linking & back button preservation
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
    () => MANDARIN_STUDIO_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  )

  const tabStats = useMemo(() => {
    const stats = new Map<MandarinStudioTab, { total: number; mastered: number }>()
    for (const tab of ['tones', 'basic', 'radicals', 'hsk1'] as const) {
      stats.set(tab, { total: 0, mastered: 0 })
    }
    for (const item of MANDARIN_STUDIO_ITEMS) {
      const entry = stats.get(item.category)!
      entry.total += 1
      if (progressBySymbol.get(item.symbol)?.is_mastered) {
        entry.mastered += 1
      }
    }
    return stats
  }, [progressBySymbol])

  const filteredTabItems = useMemo(
    () => filterMandarinStudioItems(tabItems, searchQuery, statusFilter, progressBySymbol),
    [progressBySymbol, searchQuery, statusFilter, tabItems]
  )

  const groupedTabItems = useMemo(
    () => groupMandarinStudioItems(filteredTabItems, activeTab),
    [activeTab, filteredTabItems]
  )

  const activeModeMeta =
    MANDARIN_MENU_CARDS.find((card) => card.tab === activeTab) ?? MANDARIN_MENU_CARDS[0]

  const selectedItem =
    itemsById.get(selectedId) ?? filteredTabItems[0] ?? tabItems[0] ?? MANDARIN_STUDIO_ITEMS[0]

  const selectedProgress = progressBySymbol.get(selectedItem.symbol)
  const isSelectedMastered = Boolean(selectedProgress?.is_mastered)
  const selectedTone = extractPrimaryToneNumber(selectedItem.pinyin)
  const selectedToneVisual = getToneVisualMeta(selectedTone)
  const canTraceSelected = isItemStrokeTraceable(selectedItem)

  const nextTraceableItem = useMemo(() => {
    if (!canTraceSelected) return null
    const visibleTraceable = filteredTabItems.filter(isItemStrokeTraceable)
    const pool =
      visibleTraceable.length > 0
        ? visibleTraceable
        : MANDARIN_STUDIO_ITEMS.filter(isItemStrokeTraceable)
    if (pool.length <= 1) return null
    const idx = pool.findIndex((item) => item.id === selectedItem.id)
    if (idx < 0) return pool[0]
    return pool[(idx + 1) % pool.length]
  }, [canTraceSelected, filteredTabItems, selectedItem.id])

  const activeToneCombo = MANDARIN_TONE_COMBOS[toneComboIdx] ?? MANDARIN_TONE_COMBOS[0]
  const activeQuiz = MANDARIN_PINYIN_QUIZ[quizIdx]

  const playZhAudio = (key: string, text: string, rate?: number) => {
    triggerHaptic('tap')
    audioService.stopSpeech()
    setPlayingKey(key)
    const clear = () => setPlayingKey((prev) => (prev === key ? null : prev))
    audioService.speakLanguage(text, 'zh-CN', clear, clear, rate)
  }

  const handleSelectTab = (tab: MandarinStudioTab) => {
    triggerHaptic('tap')
    setActiveTab(tab)
    setSearchQuery('')
    setStatusFilter('all')
    const first = MANDARIN_STUDIO_ITEMS.find((item) => item.category === tab)
    if (first) {
      setSelectedId(first.id)
      if (inspectorTab === 'trace' && !isItemStrokeTraceable(first)) {
        setInspectorTab('info')
      }
    }
  }

  const handleSelectItem = (item: MandarinStudioItem) => {
    setSelectedId(item.id)
    if (inspectorTab === 'trace' && !isItemStrokeTraceable(item)) {
      setInspectorTab('info')
    }
    playZhAudio(`tile-${item.id}`, item.speakSample)
  }

  const handleOpenQuiz = () => {
    triggerHaptic('tap')
    setShowQuiz(true)
    setQuizIdx(0)
    setQuizSelected(null)
    setQuizScore(0)
    setQuizFinished(false)
    playZhAudio('quiz-0', MANDARIN_PINYIN_QUIZ[0].audioText)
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
    if (quizIdx + 1 >= MANDARIN_PINYIN_QUIZ.length) {
      setQuizFinished(true)
      return
    }
    const nextIdx = quizIdx + 1
    setQuizIdx(nextIdx)
    setQuizSelected(null)
    playZhAudio(`quiz-${nextIdx}`, MANDARIN_PINYIN_QUIZ[nextIdx].audioText)
  }

  const showInitialLoadingSkeleton = isAuthenticated && progressQuery.isLoading

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAF9] text-slate-900 font-sans flex selection:bg-rose-600/20">
      <AppLeftSidebar />

      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-10">
        <main className="flex-1 min-w-0 max-w-6xl w-full mx-auto px-4 sm:px-8 py-4 sm:py-6 space-y-5">
          <AppTopBar
            breadcrumbs={[
              { label: 'Peta Belajar', to: '/curriculum/zh' },
              { label: 'Studio Pinyin & Hanzi' },
            ]}
          />

          {showInitialLoadingSkeleton ? (
            <MandarinStudioSkeleton />
          ) : (
            <>
              {/* Compact Tactile Studio Hero + Persistent Progress HUD */}
              <section className="rounded-3xl bg-white border-2 border-slate-200/90 px-5 py-4 sm:px-6 sm:py-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-brand font-black text-amber-800">
                    <Translate weight="bold" className="w-3.5 h-3.5" />
                    Fondasi HSK 1 • Pinyin & Hanzi PRC
                  </div>
                  <h1 className="text-xl sm:text-2xl font-brand font-black text-slate-900 tracking-tight">
                    Studio Pinyin, 4 Nada & Aksara Hanzi
                  </h1>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                    Dengar kontur 4 nada, pahami radikal pembentuk makna, dan latih urutan goresan Hanzi PRC.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  {/* Mastery Progress Capsule */}
                  <div className="rounded-2xl bg-slate-50 border-2 border-slate-200/90 px-4 py-2.5 min-w-[220px] space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-brand font-black text-slate-600">
                        Penguasaan Studio
                      </span>
                      <span className="text-xs font-brand font-black text-emerald-700 tabular-nums">
                        {masteredTotal}/{MANDARIN_STUDIO_ITEMS.length} ({masteredPercent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                        style={{ width: `${Math.max(masteredTotal > 0 ? 4 : 0, masteredPercent)}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                      {isAuthenticated ? (
                        <>
                          <CloudCheck weight="fill" className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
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

                  {/* Single Primary CTA + Subtle Unit 0 Link */}
                  <div className="flex flex-col items-stretch gap-2 w-full sm:w-auto">
                    <Button3D
                      variant="emerald"
                      size="sm"
                      fullWidth
                      onClick={handleOpenQuiz}
                      icon={<Sparkle weight="fill" className="w-4 h-4" />}
                      className="text-xs whitespace-nowrap"
                    >
                      {showQuiz ? 'Ulangi Cek Telinga' : `Cek Telinga (${MANDARIN_PINYIN_QUIZ.length} Soal)`}
                    </Button3D>
                    <Link
                      to="/curriculum/zh"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-blue-200/80 bg-blue-50/70 hover:bg-blue-100/70 text-[11px] font-brand font-black text-blue-700 transition-colors whitespace-nowrap"
                    >
                      Mulai Unit 0 Pinyin
                      <ArrowRight weight="bold" className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </section>

              {/* 4 Illustrated Tactile Mode Switcher Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                {MANDARIN_MENU_CARDS.map((card) => {
                  const isActive = activeTab === card.tab
                  const stat = tabStats.get(card.tab) ?? { total: 0, mastered: 0 }
                  return (
                    <button
                      key={card.tab}
                      type="button"
                      onClick={() => handleSelectTab(card.tab)}
                      aria-pressed={isActive}
                      className={`group relative overflow-hidden rounded-2xl border-2 p-3 sm:p-3.5 text-left transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 ${
                        isActive ? card.themeActiveCard : card.themeInactiveCard
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute -right-1 -bottom-3 text-5xl sm:text-6xl font-black leading-none rotate-12 transition-transform duration-300 group-hover:scale-110 ${card.themeWatermark}`}
                      >
                        {card.watermark}
                      </span>

                      {renderMandarinModeEmblem(card.tab, isActive)}

                      <div className="min-w-0 w-full flex-1 space-y-1 relative z-10">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-brand font-black text-xs sm:text-sm text-slate-900 leading-tight">
                            {card.title}
                          </span>
                        </div>
                        <p className="hidden sm:line-clamp-2 text-[11px] font-medium text-slate-600 leading-snug">
                          {card.subtitle}
                        </p>
                        <div className="pt-0.5 flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-brand font-black tabular-nums whitespace-nowrap ${
                              isActive ? card.themeBadgeActive : card.themeBadgeInactive
                            }`}
                          >
                            {stat.mastered > 0
                              ? `${stat.mastered}/${stat.total}`
                              : card.badgeLabel}
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Listening & Tone Contrast Quiz (when open) */}
              {showQuiz && activeQuiz && (
                <section
                  aria-label="Kuis Cek Telinga Mandarin"
                  className="rounded-3xl bg-white border-2 border-emerald-300 shadow-sm p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-brand font-black tabular-nums">
                        Soal {quizIdx + 1} / {MANDARIN_PINYIN_QUIZ.length}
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
                        Skor Cek Telinga: {quizScore} / {MANDARIN_PINYIN_QUIZ.length}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-emerald-800 max-w-lg mx-auto">
                        {quizScore >= 8
                          ? 'Luar biasa! Telingamu sudah peka membedakan 4 nada dan konsonan khas Mandarin.'
                          : 'Bagus! Ulangi kartu nada atau bunyi bertanda merah lalu coba kuis sekali lagi.'}
                      </p>
                      <div className="flex items-center justify-center gap-2.5 pt-1">
                        <Button3D variant="emerald" size="sm" onClick={handleOpenQuiz}>
                          Main Lagi
                        </Button3D>
                        <Button3D variant="white" size="sm" onClick={() => setShowQuiz(false)}>
                          Kembali ke Papan
                        </Button3D>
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
                            onClick={() => playZhAudio(`quiz-${quizIdx}`, activeQuiz.audioText)}
                            icon={<SpeakerHigh weight="fill" className="w-4 h-4" />}
                          >
                            Putar
                          </Button3D>
                          <Button3D
                            variant="white"
                            size="sm"
                            onClick={() =>
                              playZhAudio(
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
                          const optItem = itemsById.get(optId)
                          if (!optItem) return null
                          const isChosen = quizSelected === optId
                          const isCorrectOption = optId === activeQuiz.answerId
                          const revealed = quizSelected !== null
                          let cardStyle =
                            'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                          if (revealed && isCorrectOption) {
                            cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          } else if (revealed && isChosen && !isCorrectOption) {
                            cardStyle = 'bg-rose-50 border-rose-400 text-rose-900'
                          }
                          return (
                            <button
                              key={optId}
                              type="button"
                              disabled={revealed}
                              onClick={() => handlePickQuizOption(optId)}
                              className={`rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-hanzi text-2xl font-black text-slate-900">
                                  {optItem.symbol}
                                </span>
                                {revealed && isCorrectOption && (
                                  <CheckCircle weight="fill" className="w-5 h-5 text-emerald-600" />
                                )}
                                {revealed && isChosen && !isCorrectOption && (
                                  <XCircle weight="fill" className="w-5 h-5 text-rose-600" />
                                )}
                              </div>
                              <p className="mt-1 text-xs font-bold text-amber-800">{optItem.pinyin}</p>
                              <p className="text-[11px] font-medium text-slate-500">{optItem.label}</p>
                            </button>
                          )
                        })}
                      </div>

                      {quizSelected !== null && (
                        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="text-xs font-medium text-amber-950 leading-relaxed">
                            <strong className="font-black">Penjelasan:</strong>{' '}
                            {activeQuiz.explanation}
                          </p>
                          <Button3D
                            variant="emerald"
                            size="sm"
                            onClick={handleNextQuiz}
                            className="shrink-0"
                          >
                            {quizIdx + 1 >= MANDARIN_PINYIN_QUIZ.length
                              ? 'Lihat Skor'
                              : 'Soal Berikutnya'}
                          </Button3D>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* Split Learning Workspace: Left Interactive Playground/Matrix + Right Sticky 2-Tab Inspector */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* LEFT COLUMN */}
                <div className="xl:col-span-7 space-y-5">
                  {/* Interactive 4-Tone Pitch Playground: prominent inside 'tones' mode or toggleable */}
                  {(activeTab === 'tones' || showToneLabDrawer) && (
                    <section
                      aria-label="Lab Kontras 4 Nada Pinyin"
                      className="rounded-3xl bg-white border-2 border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div>
                          <span className="text-[11px] font-brand font-black uppercase tracking-wider text-rose-700 inline-flex items-center gap-1">
                            <Waveform weight="bold" className="w-3.5 h-3.5" />
                            Lab 4 Nada • Suku Kata Sama, Arti Berbeda
                          </span>
                          <p className="text-xs font-medium text-slate-500">
                            Pilih suku kata dasar lalu klik Nada 1–4 untuk membandingkan kontur tinggi suara.
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {MANDARIN_TONE_COMBOS.map((combo, idx) => (
                            <button
                              key={combo.base}
                              type="button"
                              onClick={() => setToneComboIdx(idx)}
                              className={`px-3 py-1 rounded-xl border text-xs font-brand font-black transition-all cursor-pointer ${
                                idx === toneComboIdx
                                  ? 'bg-slate-900 border-slate-900 text-white'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                              }`}
                            >
                              {combo.syllableLabel}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {activeToneCombo.tones.map((t) => {
                          const key = `combo-${activeToneCombo.base}-${t.tone}`
                          const isPlaying = playingKey === key
                          const meta = getToneVisualMeta(t.tone)
                          return (
                            <button
                              key={t.tone}
                              type="button"
                              onClick={() => playZhAudio(key, t.hanzi)}
                              className={`rounded-2xl border-2 p-3 text-left transition-all cursor-pointer ${
                                isPlaying
                                  ? `${meta.softBgClass} ${meta.activeBorderClass}`
                                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span
                                  className={`px-1.5 py-0.5 rounded-md border text-[10px] font-brand font-black ${meta.pitchBadgeClass}`}
                                >
                                  Nada {t.tone} · {meta.contourNumber}
                                </span>
                                <SpeakerHigh
                                  weight="fill"
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isPlaying ? meta.accentTextClass : 'text-slate-400'
                                  }`}
                                />
                              </div>

                              <div className="my-2 flex items-center justify-between gap-2">
                                <span className="font-hanzi text-3xl font-black text-slate-900 leading-none">
                                  {t.hanzi}
                                </span>
                                <ToneContourMiniCurve tone={t.tone} className="w-10 h-5 shrink-0" />
                              </div>

                              <p className={`text-sm font-black ${meta.accentTextClass}`}>{t.pinyin}</p>
                              <p className="text-[11px] font-medium text-slate-600 truncate">
                                {t.gloss}
                              </p>
                            </button>
                          )
                        })}
                      </div>
                    </section>
                  )}

                  {/* Grouped Character Grid Card */}
                  <section className="bg-white rounded-3xl border-2 border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
                    {/* Search + Filter Toolbar */}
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
                          placeholder="Cari Hanzi, pinyin (misal: hao / nu), atau arti..."
                          aria-label="Cari karakter atau pinyin"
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

                        {activeTab !== 'tones' && (
                          <button
                            type="button"
                            onClick={() => setShowToneLabDrawer((v) => !v)}
                            aria-pressed={showToneLabDrawer}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-brand font-black transition-all cursor-pointer ${
                              showToneLabDrawer
                                ? 'bg-rose-50 border-rose-300 text-rose-700'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-rose-200 hover:text-rose-700'
                            }`}
                          >
                            <SlidersHorizontal weight="bold" className="w-3.5 h-3.5" />
                            Lab Nada
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Thematic Sections */}
                    {groupedTabItems.length === 0 ? (
                      <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-8 text-center space-y-2.5">
                        <p className="text-sm font-brand font-black text-slate-700">
                          Tidak ada aksara yang cocok dengan filter ini
                        </p>
                        <p className="text-xs font-medium text-slate-500">
                          Coba hapus kata kunci atau pindah ke filter &ldquo;Semua&rdquo;.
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
                                  className={`w-1.5 h-8 rounded-full shrink-0 mt-0.5 ${activeModeMeta.themeSectionAccent}`}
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
                                const isSelected = selectedItem.id === item.id
                                const isMastered = Boolean(progressBySymbol.get(item.symbol)?.is_mastered)
                                const itemTone = extractPrimaryToneNumber(item.pinyin)
                                const toneMeta = getToneVisualMeta(itemTone)
                                const isPlaying = playingKey === `tile-${item.id}`

                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleSelectItem(item)}
                                    aria-pressed={isSelected}
                                    className={`group rounded-2xl border-2 p-3 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[116px] ${
                                      isSelected
                                        ? activeModeMeta.themeSelectedTile
                                        : isMastered
                                          ? 'bg-emerald-50/45 border-emerald-200 hover:border-emerald-300'
                                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1.5 w-full">
                                      <span
                                        className={`px-1.5 py-0.5 rounded-md border text-[9px] font-brand font-black tabular-nums ${toneMeta.pitchBadgeClass}`}
                                      >
                                        {toneMeta.shortTag} · {toneMeta.contourNumber}
                                      </span>
                                      {isMastered ? (
                                        <CheckCircle
                                          weight="fill"
                                          className="w-4 h-4 text-emerald-600 shrink-0"
                                          aria-label="Sudah dilatih"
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
                                        className={`font-hanzi font-black text-slate-900 block ${getTileSymbolSizeClass(
                                          item.symbol
                                        )}`}
                                      >
                                        {item.symbol}
                                      </span>
                                    </div>

                                    <div className="min-w-0 space-y-0.5">
                                      <p className={`text-xs font-black truncate ${toneMeta.accentTextClass}`}>
                                        {item.pinyin}
                                      </p>
                                      <p className="text-[11px] font-semibold text-slate-600 truncate">
                                        {item.label}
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
                </div>

                {/* RIGHT COLUMN: Sticky Compact 2-Mode Inspector */}
                <aside className="xl:col-span-5 xl:sticky xl:top-6 bg-white rounded-3xl border-2 border-slate-200/90 shadow-sm p-5 space-y-4">
                  {/* Compact Always-Visible Top Hero */}
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shrink-0 font-hanzi font-black ${
                        Array.from(selectedItem.symbol).length > 1 ? 'text-xl px-1' : 'text-3xl'
                      } ${activeModeMeta.themeHeroTile}`}
                    >
                      {selectedItem.symbol}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-brand font-black ${selectedToneVisual.pitchBadgeClass}`}
                        >
                          <ToneContourMiniCurve
                            tone={selectedTone}
                            className="w-5 h-3 shrink-0"
                          />
                          {selectedToneVisual.label}
                        </span>
                        {isSelectedMastered && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-brand font-black">
                            <CheckCircle weight="fill" className="w-3 h-3" />
                            Terlatih
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg font-brand font-black text-slate-900 leading-snug">
                        {selectedItem.label}
                      </h2>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-bold">
                        <span className={selectedToneVisual.accentTextClass}>
                          {selectedItem.pinyin}
                        </span>
                        {selectedItem.strokeCount && (
                          <span className="text-slate-400">
                            • {selectedItem.strokeCount} goresan
                          </span>
                        )}
                        {selectedProgress && selectedProgress.practice_count > 0 && (
                          <span className="text-slate-500 tabular-nums">
                            • {selectedProgress.practice_count}× dilatih ({selectedProgress.mastery_score}%)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick 2-Speed Audio Controls */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => playZhAudio(`insp-${selectedItem.id}`, selectedItem.speakSample)}
                      className={`min-h-[42px] px-3 py-2 rounded-2xl border-2 font-brand font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        playingKey === `insp-${selectedItem.id}`
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                      }`}
                    >
                      <SpeakerHigh weight="fill" className="w-4 h-4" />
                      Dengar (1×)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        playZhAudio(
                          `insp-slow-${selectedItem.id}`,
                          selectedItem.speakSample,
                          SLOW_SPEECH_RATE
                        )
                      }
                      className={`min-h-[42px] px-3 py-2 rounded-2xl border-2 font-brand font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        playingKey === `insp-slow-${selectedItem.id}`
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50/40'
                      }`}
                    >
                      <SpeakerHigh weight="bold" className="w-4 h-4" />
                      0.6× Pelan
                    </button>
                  </div>

                  {/* Segmented 2-Mode Inspector Switcher */}
                  {canTraceSelected && (
                    <div
                      role="tablist"
                      aria-label="Mode panel detail Hanzi"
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
                        aria-selected={inspectorTab === 'trace'}
                        onClick={() => setInspectorTab('trace')}
                        className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-brand font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          inspectorTab === 'trace'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <PencilLine weight="bold" className="w-3.5 h-3.5" />
                        Latih Goresan
                      </button>
                    </div>
                  )}

                  {practiceError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700"
                    >
                      {practiceError}
                    </div>
                  )}

                  {inspectorTab === 'trace' && canTraceSelected ? (
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-amber-50/75 border border-amber-200/90 px-3.5 py-2.5 flex items-start gap-2">
                        <Lightbulb weight="fill" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-[11px] font-medium text-amber-950 leading-snug">
                          {selectedItem.mouthTip}
                        </p>
                      </div>

                      <KanaTracingPad
                        key={`${selectedItem.id}-${selectedItem.symbol}`}
                        character={selectedItem.symbol}
                        script="hanzi"
                        expectedStrokesOverride={selectedItem.strokeCount}
                        isMastered={isSelectedMastered}
                        isSaving={
                          practiceMutation.isPending &&
                          practiceMutation.variables?.some(
                            (v) => v.symbol === selectedItem.symbol
                          ) === true
                        }
                        nextCharacterLabel={
                          nextTraceableItem
                            ? `${nextTraceableItem.symbol} (${nextTraceableItem.pinyin})`
                            : undefined
                        }
                        onNextCharacter={
                          nextTraceableItem ? () => handleSelectItem(nextTraceableItem) : undefined
                        }
                        onMarkPracticed={() => recordPracticeOutcome(selectedItem, true)}
                      />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* Friendly Indonesian Pronunciation / Memory Note */}
                      <div className="rounded-2xl bg-sky-50/85 border border-sky-200/90 p-3.5">
                        <span className="text-[10px] font-brand font-black uppercase tracking-wider text-sky-700 block mb-0.5">
                          Penjelasan Ramah Indonesia
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                          {selectedItem.friendlySound}
                        </p>
                      </div>

                      {/* Mouth / Stroke Tip */}
                      <div className="rounded-2xl bg-amber-50/80 border border-amber-200/90 p-3.5 flex items-start gap-2.5">
                        <Lightbulb weight="fill" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-brand font-black uppercase tracking-wider text-amber-800 block">
                            Tips Posisi & Goresan
                          </span>
                          <p className="text-xs font-medium text-amber-950 leading-relaxed">
                            {selectedItem.mouthTip}
                          </p>
                        </div>
                      </div>

                      {/* Radical Info */}
                      {selectedItem.radicalInfo && (
                        <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-3.5">
                          <span className="text-[10px] font-brand font-black uppercase tracking-wider text-emerald-700 block mb-0.5">
                            Asal Radikal & Keluarga Kata
                          </span>
                          <p className="text-xs font-medium text-emerald-950 leading-relaxed">
                            {selectedItem.radicalInfo}
                          </p>
                        </div>
                      )}

                      {/* Example HSK 1 Words */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-brand font-black uppercase tracking-wider text-slate-400 block">
                          Contoh Kata HSK 1 (Klik Dengar)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedItem.examples.map((ex, idx) => {
                            const exKey = `ex-${selectedItem.id}-${idx}`
                            const isPlaying = playingKey === exKey
                            return (
                              <button
                                key={ex.hanzi}
                                type="button"
                                onClick={() => playZhAudio(exKey, ex.hanzi)}
                                className={`rounded-2xl border p-3 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                  isPlaying
                                    ? 'bg-slate-900 border-slate-900 text-white'
                                    : 'bg-slate-50 border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                                }`}
                              >
                                <div className="min-w-0">
                                  <p
                                    className={`font-hanzi text-base font-black leading-tight ${
                                      isPlaying ? 'text-white' : 'text-slate-900'
                                    }`}
                                  >
                                    {ex.hanzi}
                                  </p>
                                  <p
                                    className={`text-xs font-bold ${
                                      isPlaying ? 'text-amber-300' : 'text-amber-800'
                                    }`}
                                  >
                                    {ex.pinyin}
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
                                    isPlaying ? 'text-amber-300' : 'text-amber-600'
                                  }`}
                                />
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Primary Bottom CTA */}
                      {canTraceSelected ? (
                        <Button3D
                          variant="emerald"
                          size="sm"
                          fullWidth
                          onClick={() => setInspectorTab('trace')}
                          icon={<PencilLine weight="bold" className="w-4 h-4" />}
                        >
                          Latih Goresan &ldquo;{selectedItem.symbol}&rdquo;
                        </Button3D>
                      ) : (
                        <Button3D
                          variant={isSelectedMastered ? 'white' : 'emerald'}
                          size="sm"
                          fullWidth
                          loading={practiceMutation.isPending}
                          loadingText="Menyimpan..."
                          onClick={() => recordPracticeOutcome(selectedItem, true)}
                          icon={<CheckCircle weight="fill" className="w-4 h-4" />}
                        >
                          {isSelectedMastered
                            ? 'Sudah Dikuasai — Catat Latihan Ulang'
                            : 'Tandai Konsep Ini Sudah Dikuasai'}
                        </Button3D>
                      )}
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
