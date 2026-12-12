import { useMemo, useState, type ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  ArcElement,
  LinearScale,
  Tooltip as ChartTooltip,
  type ChartData,
  type ChartOptions,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  ArrowRight,
  BookOpen,
  CalendarBlank,
  Cards,
  CaretDown,
  CaretUp,
  CheckCircle,
  ClockClockwise,
  Fire,
  Sparkle,
  SpeakerHigh,
  Stop,
  UserPlus,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { SlidingNumber, TransitionPanel } from '@/shared/components/ui/MotionPrimitives'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { audioService } from '@/shared/services/audioService'
import { triggerHaptic } from '@/shared/utils/haptics'
import { useInfiniteSlice } from '@/shared/hooks/useInfiniteSlice'
import { formatReviewIntervalDays } from '@/features/flashcard/utils/reviewScheduler'
import {
  buildForecastBuckets,
  computeMasteryBreakdown,
  computeQualityFilterCounts,
  filterLogsByQuality,
  filterScheduledCardsByBucket,
  getQualityBucketKey,
  type ForecastBucket,
  type QualityFilterKey,
  type ScheduleFilterKey,
} from '@/features/flashcard/utils/historyAnalytics'
import type { FlashcardReviewHistoryResponse } from '@/features/flashcard/types/flashcard'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, ChartTooltip)

type HistorySubTab = 'recent' | 'schedule' | 'trouble'

interface FlashcardHistoryPanelProps {
  isAuthenticated: boolean
  languageName?: string
  speechLocale?: string
  isLoading: boolean
  isError: boolean
  history?: FlashcardReviewHistoryResponse
  onRetry: () => void
  onStartDueReview?: () => void
  onOpenDecks?: () => void
  onOpenDeckById?: (deckId: string) => void
  onNavigateRegister: () => void
}

const QUALITY_STYLES: Record<
  Exclude<QualityFilterKey, 'all'>,
  { label: string; badgeClass: string; accentBarClass: string; pillActiveClass: string }
> = {
  again: {
    label: 'Ulangi',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    accentBarClass: 'bg-rose-500',
    pillActiveClass: 'bg-rose-600 text-white border-rose-600',
  },
  hard: {
    label: 'Susah',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    accentBarClass: 'bg-amber-400',
    pillActiveClass: 'bg-amber-500 text-white border-amber-500',
  },
  good: {
    label: 'Ingat',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    accentBarClass: 'bg-blue-500',
    pillActiveClass: 'bg-blue-600 text-white border-blue-600',
  },
  easy: {
    label: 'Mudah',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentBarClass: 'bg-emerald-500',
    pillActiveClass: 'bg-emerald-600 text-white border-emerald-600',
  },
}

const QUALITY_FILTER_OPTIONS: Array<{ key: QualityFilterKey; label: string }> = [
  { key: 'all', label: 'Semua' },
  { key: 'again', label: 'Ulangi' },
  { key: 'hard', label: 'Susah' },
  { key: 'good', label: 'Ingat' },
  { key: 'easy', label: 'Mudah' },
]

function formatPastTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Baru saja'
  const diffMin = Math.floor((Date.now() - date.getTime()) / 60000)
  if (diffMin < 1) return 'Baru saja'
  if (diffMin < 60) return `${diffMin} mnt lalu`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr} jam lalu`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay === 1) return 'Kemarin'
  if (diffDay < 7) return `${diffDay} hari lalu`
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

function formatNextReviewLabel(iso?: string | null): { text: string; isDue: boolean } {
  if (!iso) return { text: 'Belum terjadwal', isDue: false }
  const target = new Date(iso)
  if (Number.isNaN(target.getTime())) return { text: 'Terjadwal', isDue: false }
  const diffMs = target.getTime() - Date.now()
  if (diffMs <= 0) {
    return { text: 'Siap diulas', isDue: true }
  }
  const diffMin = Math.ceil(diffMs / 60000)
  if (diffMin < 60) {
    return { text: `${diffMin} mnt lagi`, isDue: false }
  }
  const diffHr = Math.ceil(diffMin / 60)
  if (diffHr < 24) {
    return { text: `${diffHr} jam lagi`, isDue: false }
  }
  const diffDay = Math.max(1, Math.round(diffMs / 86_400_000))
  if (diffDay === 1) return { text: 'Besok', isDue: false }
  return { text: `${formatReviewIntervalDays(diffDay)} lagi`, isDue: false }
}

function getSpecimenTextClass(frontText: string): string {
  const length = frontText.trim().length
  if (length <= 2) return 'text-xl sm:text-2xl leading-none'
  if (length <= 5) return 'text-sm sm:text-base leading-tight'
  if (length <= 9) return 'text-xs leading-tight'
  return 'text-[10px] leading-tight line-clamp-2'
}

function getScheduleFilterLabel(filterKey: ScheduleFilterKey, buckets: ForecastBucket[]): string {
  if (filterKey === 'week') return '7 Hari ke Depan'
  if (filterKey === 'later') return 'Jadwal Lanjutan (> 7 hari)'
  const match = buckets.find((bucket) => bucket.key === filterKey)
  return match ? `${match.label} (${match.shortDate})` : 'Semua Jadwal'
}

interface HistoryCardRowProps {
  frontText: string
  reading?: string
  backMeaning: string
  jlptLevel: string
  deckTitle: string
  accentBarClass: string
  statusBadge: ReactNode
  metaNote?: string
  rightSummary: ReactNode
  isSpeaking: boolean
  isExpanded: boolean
  onToggleSpeak: () => void
  onToggleExpand: () => void
  onOpenDeck?: () => void
  deckButtonLabel?: string
}

const HistoryCardRow = ({
  frontText,
  reading,
  backMeaning,
  jlptLevel,
  deckTitle,
  accentBarClass,
  statusBadge,
  metaNote,
  rightSummary,
  isSpeaking,
  isExpanded,
  onToggleSpeak,
  onToggleExpand,
  onOpenDeck,
  deckButtonLabel = 'Buka Dek',
}: HistoryCardRowProps) => {
  const showExpandToggle = backMeaning.trim().length > 92

  return (
    <article className="group relative rounded-2xl border border-slate-200/85 bg-white hover:border-slate-300 hover:bg-slate-50/40 p-3 sm:p-3.5 pl-4 transition-colors overflow-hidden">
      <span
        className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full ${accentBarClass}`}
        aria-hidden="true"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div
            title={frontText}
            className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center px-1 text-center font-brand font-black text-slate-900 select-text"
          >
            <span className={getSpecimenTextClass(frontText)}>{frontText}</span>
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              {reading && reading !== frontText && (
                <span className="text-xs font-brand font-bold text-slate-800">{reading}</span>
              )}

              {statusBadge}

              <button
                type="button"
                onClick={onToggleSpeak}
                aria-label={isSpeaking ? `Hentikan audio ${frontText}` : `Putar pengucapan ${frontText}`}
                title={isSpeaking ? 'Hentikan suara' : 'Dengarkan pengucapan'}
                className={`inline-flex items-center justify-center w-6 h-6 rounded-lg border transition-colors cursor-pointer ${
                  isSpeaking
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-slate-50 hover:bg-blue-50 text-slate-500 hover:text-blue-600 border-slate-200/90 hover:border-blue-200'
                }`}
              >
                {isSpeaking ? (
                  <Stop weight="fill" className="w-3 h-3" />
                ) : (
                  <SpeakerHigh weight="bold" className="w-3.5 h-3.5" />
                )}
              </button>

              {jlptLevel && (
                <span className="text-[10px] font-brand font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/70">
                  {jlptLevel}
                </span>
              )}

              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 truncate max-w-[200px] sm:max-w-[240px]">
                <BookOpen weight="duotone" className="w-3 h-3 shrink-0 text-slate-400" />
                <span className="truncate">{deckTitle}</span>
              </span>
            </div>

            {metaNote && <p className="text-[11px] font-semibold text-slate-500">{metaNote}</p>}

            <div>
              <p
                className={`text-xs sm:text-[13px] text-slate-600 leading-relaxed ${
                  isExpanded ? '' : 'line-clamp-2'
                }`}
              >
                {backMeaning}
              </p>
              {showExpandToggle && (
                <button
                  type="button"
                  onClick={onToggleExpand}
                  className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-brand font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  <span>{isExpanded ? 'Ringkas' : 'Selengkapnya'}</span>
                  {isExpanded ? (
                    <CaretUp weight="bold" className="w-3 h-3" />
                  ) : (
                    <CaretDown weight="bold" className="w-3 h-3" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          {rightSummary}
          {onOpenDeck && (
            <button
              type="button"
              onClick={onOpenDeck}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200/80 text-[11px] font-brand font-black text-blue-700 transition-colors cursor-pointer"
            >
              <span>{deckButtonLabel}</span>
              <ArrowRight weight="bold" className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

/**
 * Quiet, Chart.js-powered Flashcard History & Schedule workspace with
 * interactive 7-day forecast bar chart, mastery doughnut, and infinite-scroll specimen lists.
 */
export const FlashcardHistoryPanel = ({
  isAuthenticated,
  languageName = 'Bahasa',
  speechLocale = 'ja-JP',
  isLoading,
  isError,
  history,
  onRetry,
  onOpenDecks,
  onOpenDeckById,
  onNavigateRegister,
}: FlashcardHistoryPanelProps) => {
  const [selectedSubTab, setSelectedSubTab] = useState<HistorySubTab | null>(null)
  const [scheduleFilter, setScheduleFilter] = useState<ScheduleFilterKey>('all')
  const [qualityFilter, setQualityFilter] = useState<QualityFilterKey>('all')
  const [speakingRowKey, setSpeakingRowKey] = useState<string | null>(null)
  const [expandedRowKeys, setExpandedRowKeys] = useState<Record<string, boolean>>({})

  const forecast = useMemo(
    () => buildForecastBuckets(history?.upcoming_cards ?? []),
    [history?.upcoming_cards]
  )
  const mastery = useMemo(
    () => computeMasteryBreakdown(history?.upcoming_cards ?? []),
    [history?.upcoming_cards]
  )
  const qualityCounts = useMemo(
    () => computeQualityFilterCounts(history?.recent_logs ?? []),
    [history?.recent_logs]
  )
  const filteredLogs = useMemo(
    () => filterLogsByQuality(history?.recent_logs ?? [], qualityFilter),
    [history?.recent_logs, qualityFilter]
  )
  const filteredUpcomingCards = useMemo(
    () => filterScheduledCardsByBucket(history?.upcoming_cards ?? [], scheduleFilter),
    [history?.upcoming_cards, scheduleFilter]
  )

  const handleToggleSpeak = (rowKey: string, frontText: string) => {
    triggerHaptic('tap')
    if (speakingRowKey === rowKey) {
      audioService.stopSpeech()
      setSpeakingRowKey(null)
      return
    }
    setSpeakingRowKey(rowKey)
    audioService.speakLanguage(
      frontText,
      speechLocale,
      () => setSpeakingRowKey((prev) => (prev === rowKey ? null : prev)),
      () => setSpeakingRowKey((prev) => (prev === rowKey ? null : prev))
    )
  }

  const handleToggleExpand = (rowKey: string) => {
    setExpandedRowKeys((prev) => ({ ...prev, [rowKey]: !prev[rowKey] }))
  }

  const handleSelectScheduleBucket = (filterKey: ScheduleFilterKey) => {
    triggerHaptic('tap')
    setSelectedSubTab('schedule')
    setScheduleFilter((prev) => (prev === filterKey ? 'all' : filterKey))
  }

  const {
    visibleCount: logsVisibleCount,
    hasMore: hasMoreLogs,
    attachSentinel: attachLogsSentinel,
  } = useInfiniteSlice(
    filteredLogs.length,
    10,
    10,
    `recent:${qualityFilter}:${filteredLogs.length}`
  )
  const {
    visibleCount: upcomingVisibleCount,
    hasMore: hasMoreUpcoming,
    attachSentinel: attachUpcomingSentinel,
  } = useInfiniteSlice(
    filteredUpcomingCards.length,
    10,
    10,
    `schedule:${scheduleFilter}:${filteredUpcomingCards.length}`
  )
  const {
    visibleCount: troubleVisibleCount,
    hasMore: hasMoreTrouble,
    attachSentinel: attachTroubleSentinel,
  } = useInfiniteSlice(
    history?.trouble_cards.length ?? 0,
    10,
    10,
    `trouble:${history?.trouble_cards.length ?? 0}`
  )

  const forecastChartData: ChartData<'bar'> = useMemo(() => {
    const activeSub =
      selectedSubTab ??
      ((history?.recent_logs.length ?? 0) === 0 && (history?.upcoming_cards.length ?? 0) > 0
        ? 'schedule'
        : 'recent')
    const values = forecast.buckets.map((b) => b.count)
    const colors = forecast.buckets.map((b) => {
      if (b.count === 0) return '#E2E8F0'
      const isSelected = activeSub === 'schedule' && scheduleFilter === b.key
      if (isSelected) return '#1D4ED8'
      return b.isToday ? '#F59E0B' : '#2563EB'
    })

    return {
      labels: forecast.buckets.map((b) => b.label),
      datasets: [
        {
          label: 'Kartu Terjadwal',
          data: values,
          backgroundColor: colors,
          hoverBackgroundColor: forecast.buckets.map((b) =>
            b.count === 0 ? '#CBD5E1' : b.isToday ? '#D97706' : '#1D4ED8'
          ),
          borderRadius: 8,
          borderSkipped: false,
          maxBarThickness: 34,
        },
      ],
    }
  }, [
    forecast.buckets,
    history?.recent_logs.length,
    history?.upcoming_cards.length,
    scheduleFilter,
    selectedSubTab,
  ])

  const forecastChartOptions: ChartOptions<'bar'> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      onClick: (_event, elements) => {
        if (!elements || elements.length === 0) return
        const idx = elements[0].index
        const target = forecast.buckets[idx]
        if (target && target.count > 0) {
          handleSelectScheduleBucket(target.key)
        }
      },
      onHover: (event, elements) => {
        const targetEl = event.native?.target as HTMLElement | null
        if (!targetEl) return
        const hasAction =
          elements.length > 0 && (forecast.buckets[elements[0].index]?.count ?? 0) > 0
        targetEl.style.cursor = hasAction ? 'pointer' : 'default'
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0F172A',
          padding: 10,
          cornerRadius: 10,
          displayColors: false,
          callbacks: {
            title: (items) => {
              const idx = items[0]?.dataIndex ?? 0
              const b = forecast.buckets[idx]
              return b ? `${b.label} (${b.shortDate})` : ''
            },
            label: (item) => `${item.parsed.y ?? 0} kartu siap diulas`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: '#64748B',
            font: { size: 11, weight: 'bold' },
          },
        },
        y: {
          beginAtZero: true,
          border: { display: false },
          grid: { color: '#F1F5F9' },
          ticks: {
            precision: 0,
            maxTicksLimit: 4,
            color: '#94A3B8',
            font: { size: 10, weight: 600 },
          },
        },
      },
    }),
    [forecast.buckets]
  )

  const masteryDoughnutData: ChartData<'doughnut'> = useMemo(() => {
    if (mastery.total === 0) {
      return {
        labels: ['Belum terjadwal'],
        datasets: [
          {
            data: [1],
            backgroundColor: ['#E2E8F0'],
            borderWidth: 0,
          },
        ],
      }
    }
    return {
      labels: ['Baru', 'Menguat', 'Sudah Hafal'],
      datasets: [
        {
          data: [mastery.baru, mastery.menguat, mastery.hafal],
          backgroundColor: ['#38BDF8', '#2563EB', '#10B981'],
          hoverBackgroundColor: ['#0EA5E9', '#1D4ED8', '#059669'],
          borderColor: '#FFFFFF',
          borderWidth: 2.5,
        },
      ],
    }
  }, [mastery.baru, mastery.hafal, mastery.menguat, mastery.total])

  const masteryDoughnutOptions: ChartOptions<'doughnut'> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: mastery.total > 0,
          backgroundColor: '#0F172A',
          padding: 9,
          cornerRadius: 10,
          callbacks: {
            label: (ctx) => `${ctx.label}: ${ctx.parsed} kartu`,
          },
        },
      },
    }),
    [mastery.total]
  )

  if (!isAuthenticated) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center">
          <ClockClockwise weight="fill" className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <h2 className="font-brand font-black text-base sm:text-lg text-slate-900">
            Riwayat &amp; Jadwal Ulasan {languageName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Masuk atau daftar gratis untuk melacak grafik jadwal ulasan 7 hari, ketepatan ingat, serta kata yang paling sering lupa.
          </p>
        </div>
        <Button3D
          variant="blue"
          size="md"
          onClick={onNavigateRegister}
          icon={<UserPlus weight="bold" className="w-4 h-4" />}
          className="text-xs px-5 mx-auto"
        >
          Daftar Gratis untuk Simpan Riwayat
        </Button3D>
      </section>
    )
  }

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Memuat riwayat dan jadwal ulasan flashcard"
        className="space-y-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-40 rounded-md" />
                <Skeleton tone="soft" className="h-3 w-52 rounded-md" />
              </div>
              <Skeleton tone="soft" variant="pill" className="h-6 w-20" />
            </div>
            <Skeleton tone="blue" className="h-44 w-full rounded-xl" />
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2.5 pb-3 border-b border-slate-100">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="space-y-1.5">
                  <Skeleton tone="soft" className="h-3 w-16 rounded-md" />
                  <Skeleton className="h-6 w-12 rounded-md" />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Skeleton tone="blue" variant="circle" className="w-24 h-24 shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton tone="soft" className="h-3.5 w-24 rounded-md" />
                <Skeleton tone="soft" className="h-3.5 w-28 rounded-md" />
                <Skeleton tone="emerald" className="h-3.5 w-24 rounded-md" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-5 border-b border-slate-100 pb-3">
            <Skeleton tone="blue" className="h-4 w-28 rounded-md" />
            <Skeleton tone="soft" className="h-4 w-28 rounded-md" />
            <Skeleton tone="soft" className="h-4 w-24 rounded-md" />
          </div>
          {[0, 1, 2].map((rowIdx) => (
            <Skeleton key={rowIdx} tone="soft" className="h-18 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  if (isError || !history) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-white p-6 text-center space-y-3">
        <WarningCircle weight="fill" className="w-8 h-8 text-rose-500 mx-auto" />
        <p className="font-brand font-black text-sm text-slate-900">
          Gagal memuat riwayat ulasan flashcard
        </p>
        <Button3D variant="blue" size="sm" onClick={onRetry} className="text-xs mx-auto">
          Coba Muat Ulang
        </Button3D>
      </div>
    )
  }

  const { summary, recent_logs, upcoming_cards, trouble_cards } = history

  const activeSubTab: HistorySubTab =
    selectedSubTab ??
    (recent_logs.length === 0 && upcoming_cards.length > 0 ? 'schedule' : 'recent')
  const activeSubTabIndex =
    activeSubTab === 'recent' ? 0 : activeSubTab === 'schedule' ? 1 : 2

  const earliestCallout =
    forecast.maxCount === 0 && forecast.laterCount > 0 && forecast.earliestUpcomingAt
      ? formatNextReviewLabel(forecast.earliestUpcomingAt)
      : null

  const masteryLegend = [
    { label: 'Baru', count: mastery.baru, percent: mastery.baruPercent, dotClass: 'bg-sky-400' },
    { label: 'Menguat', count: mastery.menguat, percent: mastery.menguatPercent, dotClass: 'bg-blue-600' },
    { label: 'Sudah Hafal', count: mastery.hafal, percent: mastery.hafalPercent, dotClass: 'bg-emerald-500' },
  ]

  const visibleLogs = filteredLogs.slice(0, logsVisibleCount)
  const visibleUpcoming = filteredUpcomingCards.slice(0, upcomingVisibleCount)
  const visibleTrouble = trouble_cards.slice(0, troubleVisibleCount)

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-4">
        {/* ── QUIET CHART.JS ANALYTICS OVERVIEW ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Chart.js 7-Day Review Forecast */}
          <section
            aria-label="Jadwal ulasan 7 hari ke depan"
            className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <h2 className="font-brand font-black text-sm text-slate-900">
                  Jadwal Ulasan 7 Hari
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {upcoming_cards.length > 0
                    ? `Klik batang hari pada grafik untuk menyaring daftar kartu ${languageName}.`
                    : `Grafik beban ulasan ${languageName} akan muncul setelah mulai belajar.`}
                </p>
              </div>
              {forecast.laterCount > 0 && (
                <button
                  type="button"
                  onClick={() => handleSelectScheduleBucket('later')}
                  className={`shrink-0 px-2.5 py-1 rounded-full border text-[11px] font-brand font-bold tabular-nums transition-all cursor-pointer ${
                    activeSubTab === 'schedule' && scheduleFilter === 'later'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 border-slate-200'
                  }`}
                >
                  +{forecast.laterCount} &gt; 7 hari
                </button>
              )}
            </div>

            <div className="h-44 w-full pt-1">
              <Bar data={forecastChartData} options={forecastChartOptions} />
            </div>

            {earliestCallout && (
              <div className="rounded-xl bg-blue-50/75 border border-blue-200/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 text-slate-700 font-medium">
                  <CalendarBlank weight="duotone" className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>
                    Semua kartu aman minggu ini · Terdekat{' '}
                    <strong className="font-brand font-black text-slate-900">
                      {earliestCallout.text}
                    </strong>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectScheduleBucket('later')}
                  className="inline-flex items-center gap-1 text-[11px] font-brand font-black text-blue-700 hover:text-blue-800 cursor-pointer shrink-0"
                >
                  <span>Lihat daftar</span>
                  <ArrowRight weight="bold" className="w-3 h-3" />
                </button>
              </div>
            )}
          </section>

          {/* Right: Calm Summary Strip + Chart.js Mastery Doughnut */}
          <section
            aria-label="Ringkasan statistik flashcard"
            className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4"
          >
            {/* 3-Metric Typography Strip (no duplicate "Siap Diulas 17" CTA) */}
            <div className="grid grid-cols-3 gap-2 pb-3.5 border-b border-slate-100">
              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <Fire weight="fill" className="w-3.5 h-3.5 text-orange-500" />
                  Hari Ini
                </span>
                <p className="font-brand font-black text-xl text-slate-900 tabular-nums leading-tight">
                  <SlidingNumber value={summary.reviewed_today} />
                </p>
                <p className="text-[10px] text-slate-400 font-medium tabular-nums">
                  {summary.total_reviews} total ulas
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <Sparkle weight="fill" className="w-3.5 h-3.5 text-blue-500" />
                  Kartu Aktif
                </span>
                <p className="font-brand font-black text-xl text-slate-900 tabular-nums leading-tight">
                  <SlidingNumber value={summary.total_learned} />
                </p>
                <p className="text-[10px] text-slate-400 font-medium">Terjadwal SRS</p>
              </div>

              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <CheckCircle weight="fill" className="w-3.5 h-3.5 text-emerald-500" />
                  Ketepatan
                </span>
                <p className="font-brand font-black text-xl text-slate-900 tabular-nums leading-tight">
                  {summary.total_reviews > 0 ? (
                    <SlidingNumber value={summary.accuracy_percent} suffix="%" />
                  ) : (
                    '—'
                  )}
                </p>
                <p className="text-[10px] text-slate-400 font-medium tabular-nums">
                  {summary.remembered_reviews}/{summary.total_reviews} ingat
                </p>
              </div>
            </div>

            {/* Chart.js Mastery Doughnut + Legend */}
            <div className="flex items-center gap-4">
              <div className="relative w-26 h-26 shrink-0">
                <Doughnut data={masteryDoughnutData} options={masteryDoughnutOptions} />
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-brand font-black text-base text-slate-900 tabular-nums leading-none">
                    {mastery.total}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                    Kartu
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <p className="font-brand font-black text-xs text-slate-800">
                  Distribusi Tingkat Hafalan
                </p>
                <div className="space-y-1.5">
                  {masteryLegend.map((seg) => (
                    <div
                      key={seg.label}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
                        <span className={`w-2 h-2 rounded-full ${seg.dotClass}`} />
                        {seg.label}
                      </span>
                      <span className="font-brand font-bold text-slate-800 tabular-nums">
                        {seg.count}
                        {mastery.total > 0 ? (
                          <span className="text-slate-400 font-medium"> ({seg.percent}%)</span>
                        ) : null}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ── SPECIMEN LISTS WITH INFINITE SCROLL ── */}
        <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
          <div className="px-4 sm:px-5 pt-2 border-b border-slate-200/80">
            <Tabs
              value={activeSubTab}
              onValueChange={(value) => setSelectedSubTab(value as 'recent' | 'schedule' | 'trouble')}
              className="gap-0"
            >
              <TabsList
                aria-label="Detail riwayat kartu"
                className="flex h-auto items-center gap-5 overflow-x-auto bg-transparent p-0 border-0 rounded-none"
              >
                {[
                  { id: 'recent' as const, label: 'Riwayat Ulasan', count: recent_logs.length, tone: 'blue' },
                  { id: 'schedule' as const, label: 'Jadwal Berikutnya', count: upcoming_cards.length, tone: 'blue' },
                  { id: 'trouble' as const, label: 'Sering Lupa', count: trouble_cards.length, tone: 'rose' },
                ].map((tab) => {
                  const isActive = activeSubTab === tab.id
                  const activeBorderAndText =
                    tab.tone === 'rose'
                      ? 'data-[state=active]:border-rose-600 data-[state=active]:text-rose-700'
                      : 'data-[state=active]:border-blue-600 data-[state=active]:text-blue-700'
                  const badgeClass = isActive
                    ? tab.tone === 'rose'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-blue-100 text-blue-700'
                    : 'bg-slate-100 text-slate-500'

                  return (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className={`inline-flex items-center gap-1.5 px-0 py-3 rounded-none border-b-2 border-transparent text-xs sm:text-[13px] font-brand font-black whitespace-nowrap transition-colors text-slate-500 hover:text-slate-800 data-[state=active]:bg-transparent data-[state=active]:shadow-none ${activeBorderAndText}`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums ${badgeClass}`}
                      >
                        {tab.count}
                      </span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </Tabs>
          </div>

          <div className="p-4 sm:p-5">
            <TransitionPanel activeIndex={activeSubTabIndex} className="space-y-3.5">
              {/* Tab 1: Chronological Review Logs */}
              {activeSubTab === 'recent' && (
                recent_logs.length === 0 ? (
                  <div className="py-7 text-center space-y-3">
                    <div className="w-11 h-11 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                      <ClockClockwise weight="duotone" className="w-6 h-6" />
                    </div>
                    <div className="space-y-1 max-w-md mx-auto">
                      <p className="font-brand font-black text-sm text-slate-800">
                        Belum ada riwayat ulasan {languageName}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Saat kamu membalik kartu dan menilai hasilnya, catatan waktunya otomatis tersimpan di sini.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {upcoming_cards.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedSubTab('schedule')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-brand font-black text-blue-700 transition-colors cursor-pointer"
                        >
                          <CalendarBlank weight="bold" className="w-3.5 h-3.5" />
                          <span>Lihat Jadwal Berikutnya ({upcoming_cards.length})</span>
                        </button>
                      )}
                      {onOpenDecks && (
                        <button
                          type="button"
                          onClick={onOpenDecks}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-brand font-black text-slate-700 transition-colors cursor-pointer"
                        >
                          <Cards weight="bold" className="w-3.5 h-3.5" />
                          <span>Pilih Dek &amp; Mulai Belajar</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      {QUALITY_FILTER_OPTIONS.map((option) => {
                        const count = qualityCounts[option.key]
                        const isActive = qualityFilter === option.key
                        const activeStyle =
                          option.key === 'all'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : QUALITY_STYLES[option.key].pillActiveClass

                        return (
                          <button
                            key={option.key}
                            type="button"
                            onClick={() => setQualityFilter(option.key)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-brand font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                              isActive
                                ? activeStyle
                                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/80'
                            }`}
                          >
                            <span>{option.label}</span>
                            <span
                              className={`text-[10px] font-black tabular-nums ${
                                isActive ? 'opacity-90' : 'text-slate-400'
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    {filteredLogs.length === 0 ? (
                      <div className="py-6 text-center space-y-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50">
                        <p className="text-xs font-semibold text-slate-600">
                          Belum ada kartu dengan penilaian &ldquo;
                          {QUALITY_FILTER_OPTIONS.find((item) => item.key === qualityFilter)?.label}
                          &rdquo;.
                        </p>
                        <button
                          type="button"
                          onClick={() => setQualityFilter('all')}
                          className="text-xs font-brand font-black text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Tampilkan semua ulasan
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {visibleLogs.map((log) => {
                          const bucketKey = getQualityBucketKey(log.quality)
                          const style = QUALITY_STYLES[bucketKey]
                          const nextInfo = formatNextReviewLabel(log.next_review_at)
                          const rowKey = `recent-${log.id}`

                          return (
                            <HistoryCardRow
                              key={log.id}
                              frontText={log.front_text}
                              reading={log.reading}
                              backMeaning={log.back_meaning}
                              jlptLevel={log.jlpt_level}
                              deckTitle={log.deck_title}
                              accentBarClass={style.accentBarClass}
                              statusBadge={
                                <span
                                  className={`text-[10px] font-brand font-black px-2 py-0.5 rounded-md border ${style.badgeClass}`}
                                >
                                  {style.label}
                                </span>
                              }
                              rightSummary={
                                <div className="flex sm:flex-col items-center sm:items-end gap-1.5 sm:gap-0.5 text-[11px]">
                                  <span className="text-slate-400 font-semibold">
                                    {formatPastTime(log.reviewed_at)}
                                  </span>
                                  <span
                                    className={`font-brand font-extrabold ${
                                      nextInfo.isDue ? 'text-amber-700' : 'text-slate-700'
                                    }`}
                                  >
                                    Ulas lagi: {nextInfo.text}
                                  </span>
                                </div>
                              }
                              isSpeaking={speakingRowKey === rowKey}
                              isExpanded={Boolean(expandedRowKeys[rowKey])}
                              onToggleSpeak={() => handleToggleSpeak(rowKey, log.front_text)}
                              onToggleExpand={() => handleToggleExpand(rowKey)}
                              onOpenDeck={onOpenDeckById ? () => onOpenDeckById(log.deck_id) : undefined}
                            />
                          )
                        })}

                        {hasMoreLogs && (
                          <div
                            ref={attachLogsSentinel}
                            className="py-2 text-center text-[11px] font-semibold text-slate-400"
                          >
                            Memuat riwayat berikutnya ({visibleLogs.length}/{filteredLogs.length})...
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )
              )}

              {/* Tab 2: Upcoming Schedule */}
              {activeSubTab === 'schedule' && (
                upcoming_cards.length === 0 ? (
                  <div className="py-7 text-center space-y-3">
                    <div className="w-11 h-11 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                      <CalendarBlank weight="duotone" className="w-6 h-6" />
                    </div>
                    <div className="space-y-1 max-w-md mx-auto">
                      <p className="font-brand font-black text-sm text-slate-800">
                        Belum ada kartu {languageName} terjadwal
                      </p>
                      <p className="text-xs text-slate-500">
                        Pelajari minimal 1 kartu untuk melihat jadwal pengingatnya di sini.
                      </p>
                    </div>
                    {onOpenDecks && (
                      <button
                        type="button"
                        onClick={onOpenDecks}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-brand font-black text-blue-700 transition-colors cursor-pointer"
                      >
                        <Cards weight="bold" className="w-3.5 h-3.5" />
                        <span>Buka Dek &amp; Ulasan</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                        {[
                          { key: 'all' as const, label: 'Semua', count: upcoming_cards.length },
                          { key: 'week' as const, label: '7 Hari Ini', count: forecast.weekCount },
                          { key: 'later' as const, label: '> 7 Hari', count: forecast.laterCount },
                        ].map((opt) => {
                          const isActive = scheduleFilter === opt.key
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() => setScheduleFilter(opt.key)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-brand font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/80'
                              }`}
                            >
                              <span>{opt.label}</span>
                              <span
                                className={`text-[10px] font-black tabular-nums ${
                                  isActive ? 'opacity-90' : 'text-slate-400'
                                }`}
                              >
                                {opt.count}
                              </span>
                            </button>
                          )
                        })}
                      </div>

                      {scheduleFilter !== 'all' && scheduleFilter !== 'week' && scheduleFilter !== 'later' && (
                        <button
                          type="button"
                          onClick={() => setScheduleFilter('all')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-blue-50 border border-blue-200 text-[11px] font-brand font-black text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <span>Filter: {getScheduleFilterLabel(scheduleFilter, forecast.buckets)}</span>
                          <X weight="bold" className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {filteredUpcomingCards.length === 0 ? (
                      <div className="py-6 text-center space-y-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50">
                        <p className="text-xs font-semibold text-slate-600">
                          Tidak ada kartu pada filter &ldquo;
                          {getScheduleFilterLabel(scheduleFilter, forecast.buckets)}&rdquo;.
                        </p>
                        <button
                          type="button"
                          onClick={() => setScheduleFilter('all')}
                          className="text-xs font-brand font-black text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Lihat semua jadwal ({upcoming_cards.length})
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {visibleUpcoming.map((card) => {
                          const nextInfo = formatNextReviewLabel(card.next_review_at)
                          const isDueNow = card.is_due || nextInfo.isDue
                          const rowKey = `schedule-${card.card_id}`

                          return (
                            <HistoryCardRow
                              key={card.card_id}
                              frontText={card.front_text}
                              reading={card.reading}
                              backMeaning={card.back_meaning}
                              jlptLevel={card.jlpt_level}
                              deckTitle={card.deck_title}
                              accentBarClass={isDueNow ? 'bg-amber-400' : 'bg-emerald-500'}
                              statusBadge={
                                <span
                                  className={`text-[10px] font-brand font-black px-2 py-0.5 rounded-md border ${
                                    isDueNow
                                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  }`}
                                >
                                  {nextInfo.text}
                                </span>
                              }
                              metaNote={`${card.repetitions}× ulas · jeda ${formatReviewIntervalDays(card.interval_days)}`}
                              rightSummary={null}
                              isSpeaking={speakingRowKey === rowKey}
                              isExpanded={Boolean(expandedRowKeys[rowKey])}
                              onToggleSpeak={() => handleToggleSpeak(rowKey, card.front_text)}
                              onToggleExpand={() => handleToggleExpand(rowKey)}
                              onOpenDeck={onOpenDeckById ? () => onOpenDeckById(card.deck_id) : undefined}
                            />
                          )
                        })}

                        {hasMoreUpcoming && (
                          <div
                            ref={attachUpcomingSentinel}
                            className="py-2 text-center text-[11px] font-semibold text-slate-400"
                          >
                            Memuat jadwal berikutnya ({visibleUpcoming.length}/{filteredUpcomingCards.length})...
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )
              )}

              {/* Tab 3: Trouble Cards */}
              {activeSubTab === 'trouble' && (
                trouble_cards.length === 0 ? (
                  <div className="py-7 text-center space-y-2.5">
                    <div className="w-11 h-11 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-500 flex items-center justify-center">
                      <CheckCircle weight="duotone" className="w-6 h-6" />
                    </div>
                    <p className="font-brand font-black text-sm text-slate-800">
                      Belum ada kartu yang sering lupa!
                    </p>
                    <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                      Kartu yang kamu tandai &ldquo;Ulangi&rdquo; akan terkumpul otomatis di sini agar mudah difokuskan lagi.
                    </p>
                    {onOpenDecks && (
                      <button
                        type="button"
                        onClick={onOpenDecks}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-brand font-black text-slate-700 transition-colors cursor-pointer"
                      >
                        <Cards weight="bold" className="w-3.5 h-3.5" />
                        <span>Latih Dek Lainnya</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {visibleTrouble.map((card) => {
                      const nextInfo = formatNextReviewLabel(card.next_review_at)
                      const rowKey = `trouble-${card.card_id}`

                      return (
                        <HistoryCardRow
                          key={card.card_id}
                          frontText={card.front_text}
                          reading={card.reading}
                          backMeaning={card.back_meaning}
                          jlptLevel={card.jlpt_level}
                          deckTitle={card.deck_title}
                          accentBarClass="bg-rose-500"
                          statusBadge={
                            <span className="text-[10px] font-brand font-black px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                              {card.lapse_count}× Ulangi
                            </span>
                          }
                          metaNote={`Perlu diulang dari total ${card.total_reviews} ulasan`}
                          rightSummary={
                            <span
                              className={`text-[11px] font-brand font-extrabold ${
                                nextInfo.isDue ? 'text-amber-700' : 'text-slate-600'
                              }`}
                            >
                              {nextInfo.text}
                            </span>
                          }
                          isSpeaking={speakingRowKey === rowKey}
                          isExpanded={Boolean(expandedRowKeys[rowKey])}
                          onToggleSpeak={() => handleToggleSpeak(rowKey, card.front_text)}
                          onToggleExpand={() => handleToggleExpand(rowKey)}
                          onOpenDeck={onOpenDeckById ? () => onOpenDeckById(card.deck_id) : undefined}
                          deckButtonLabel="Latih Dek"
                        />
                      )
                    })}

                    {hasMoreTrouble && (
                      <div
                        ref={attachTroubleSentinel}
                        className="py-2 text-center text-[11px] font-semibold text-slate-400"
                      >
                        Memuat kartu lainnya ({visibleTrouble.length}/{trouble_cards.length})...
                      </div>
                    )}
                  </div>
                )
              )}
            </TransitionPanel>
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}
