import { useMemo, useState, type ReactNode } from 'react'
import { MotionConfig, motion } from 'motion/react'
import {
  ArrowRight,
  BookOpen,
  CalendarBlank,
  Cards,
  CaretDown,
  CaretUp,
  CheckCircle,
  ClockClockwise,
  ClockCountdown,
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
    pillActiveClass: 'bg-rose-600 text-white border-rose-600 shadow-[0_2px_0_0_#BE123C]',
  },
  hard: {
    label: 'Susah',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    accentBarClass: 'bg-amber-400',
    pillActiveClass: 'bg-amber-500 text-white border-amber-500 shadow-[0_2px_0_0_#B45309]',
  },
  good: {
    label: 'Ingat',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    accentBarClass: 'bg-blue-500',
    pillActiveClass: 'bg-blue-600 text-white border-blue-600 shadow-[0_2px_0_0_#1D4ED8]',
  },
  easy: {
    label: 'Mudah',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentBarClass: 'bg-emerald-500',
    pillActiveClass: 'bg-emerald-600 text-white border-emerald-600 shadow-[0_2px_0_0_#047857]',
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

interface AccuracyRingProps {
  percent: number
  hasReviews: boolean
}

const AccuracyRing = ({ percent, hasReviews }: AccuracyRingProps) => {
  const clamped = hasReviews ? Math.min(100, Math.max(0, percent)) : 0
  const size = 44
  const strokeWidth = 4.5
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (clamped / 100) * circumference

  const strokeColor = !hasReviews
    ? '#CBD5E1'
    : clamped >= 80
      ? '#10B981'
      : clamped >= 60
        ? '#3B82F6'
        : '#F59E0B'

  const trackColor = !hasReviews ? '#E2E8F0' : clamped >= 80 ? '#D1FAE5' : '#E2E8F0'

  return (
    <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-emerald-600">
        <CheckCircle weight="fill" className="w-4 h-4" />
      </span>
    </div>
  )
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

/**
 * Shared flashcard specimen row rendered uniformly across review logs,
 * upcoming schedules, and frequently-missed cards.
 */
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
          {/* Left Front Specimen Tile */}
          <div
            title={frontText}
            className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center px-1 text-center font-brand font-black text-slate-900 shadow-[inset_0_-2px_0_0_rgba(226,232,240,0.75)] select-text"
          >
            <span className={getSpecimenTextClass(frontText)}>{frontText}</span>
          </div>

          {/* Card Reading, Tags, Audio Button & Explanation */}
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

            {metaNote && (
              <p className="text-[11px] font-semibold text-slate-500">{metaNote}</p>
            )}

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

        {/* Right Metadata & Quick Deck CTA */}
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
 * FlashcardHistoryPanel displays interactive 7-day review forecasts, accurate mastery
 * progression, tactile KPI cards, and specimen card logs with audio pronunciation.
 */
export const FlashcardHistoryPanel = ({
  isAuthenticated,
  languageName = 'Bahasa',
  speechLocale = 'ja-JP',
  isLoading,
  isError,
  history,
  onRetry,
  onStartDueReview,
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

  if (!isAuthenticated) {
    return (
      <section className="rounded-3xl border-2 border-blue-200 bg-white p-6 sm:p-8 text-center space-y-4 shadow-[0_4px_0_0_#DBEAFE]">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center">
          <ClockClockwise weight="fill" className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <h2 className="font-brand font-black text-base sm:text-lg text-slate-900">
            Riwayat &amp; Jadwal Ulasan {languageName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Masuk atau daftar gratis untuk melacak kartu {languageName} yang baru diulas, kapan jadwal ulang berikutnya muncul, serta daftar kata yang paling sering lupa.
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
          {/* Left Bento: 7-Day Chart + Mastery Spread Bar */}
          <div className="lg:col-span-7 rounded-3xl border-2 border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_3px_0_0_#E2E8F0]">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-40 rounded-md" />
                <Skeleton tone="soft" className="h-3 w-56 rounded-md" />
              </div>
              <Skeleton tone="soft" variant="pill" className="h-6 w-20" />
            </div>

            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 pt-1">
              {[42, 68, 28, 86, 54, 34, 60].map((pct, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 py-1.5 px-1">
                  <Skeleton tone={i === 0 ? 'amber' : 'blue'} className="h-4 w-6 rounded-md" />
                  <div className="w-full max-w-[34px] h-16 border-b border-dashed border-slate-200/90 flex items-end justify-center pb-0.5">
                    <Skeleton
                      tone={i === 0 ? 'amber' : 'blue'}
                      className="w-full rounded-t-lg rounded-b-sm"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <Skeleton tone="soft" className="h-3 w-8 rounded-md" />
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-28 rounded-md" />
                <Skeleton tone="soft" className="h-3 w-24 rounded-md" />
              </div>
              <Skeleton tone="blue" variant="pill" className="h-2.5 w-full" />
              <div className="flex flex-wrap gap-4">
                <Skeleton tone="soft" className="h-3 w-20 rounded-md" />
                <Skeleton tone="soft" className="h-3 w-24 rounded-md" />
                <Skeleton tone="soft" className="h-3 w-28 rounded-md" />
              </div>
            </div>
          </div>

          {/* Right Bento: 2x2 Tactile KPI Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { tone: 'amber' as const, border: 'border-orange-200/80' },
              { tone: 'emerald' as const, border: 'border-emerald-200/80' },
              { tone: 'soft' as const, border: 'border-slate-200/90' },
              { tone: 'blue' as const, border: 'border-blue-200/80' },
            ].map((kpi, idx) => (
              <div
                key={idx}
                className={`rounded-3xl border-2 ${kpi.border} bg-white p-4 flex flex-col justify-between gap-3 shadow-[0_3px_0_0_#E2E8F0]`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Skeleton tone="soft" className="h-3.5 w-20 rounded-md" />
                  <Skeleton tone={kpi.tone} className="w-7 h-7 rounded-xl shrink-0" />
                </div>
                <div className="space-y-1.5">
                  <Skeleton className="h-7 w-14 rounded-lg" />
                  <Skeleton tone="soft" className="h-3 w-24 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Tabbed Specimen Card List */}
        <div className="rounded-3xl border-2 border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] overflow-hidden">
          <div className="px-4 sm:px-5 py-3 border-b border-slate-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-5">
              <Skeleton tone="blue" className="h-4 w-28 rounded-md" />
              <Skeleton tone="soft" className="h-4 w-32 rounded-md" />
              <Skeleton tone="rose" className="h-4 w-24 rounded-md" />
            </div>
            <Skeleton tone="amber" className="h-7 w-28 rounded-xl hidden sm:block" />
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((p) => (
                <Skeleton key={p} tone={p === 0 ? 'blue' : 'soft'} className="h-7 w-20 rounded-xl" />
              ))}
            </div>
            {[0, 1, 2].map((rowIdx) => (
              <div
                key={rowIdx}
                className="rounded-2xl border border-slate-200/80 p-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <Skeleton tone={rowIdx === 0 ? 'emerald' : 'blue'} className="w-1 h-10 rounded-full shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-4 w-20 rounded-md" />
                      <Skeleton tone="soft" className="h-3.5 w-24 rounded-md" />
                    </div>
                    <Skeleton tone="soft" className="h-3 w-48 max-w-full rounded-md" />
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Skeleton tone="emerald" className="h-5 w-16 rounded-md" />
                  <Skeleton tone="soft" className="h-3 w-16 rounded-md hidden sm:block" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (isError || !history) {
    return (
      <div className="rounded-3xl border-2 border-rose-200 bg-white p-6 text-center space-y-3">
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

  const masterySegments = [
    {
      label: 'Baru',
      count: mastery.baru,
      percent: mastery.baruPercent,
      colorClass: 'bg-sky-400',
      dotClass: 'bg-sky-400',
    },
    {
      label: 'Menguat',
      count: mastery.menguat,
      percent: mastery.menguatPercent,
      colorClass: 'bg-blue-600',
      dotClass: 'bg-blue-600',
    },
    {
      label: 'Sudah Hafal',
      count: mastery.hafal,
      percent: mastery.hafalPercent,
      colorClass: 'bg-emerald-500',
      dotClass: 'bg-emerald-500',
    },
  ]

  const isDueInteractive = summary.total_due > 0 && Boolean(onStartDueReview)

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-4">
        {/* ── ASYMMETRIC BENTO OVERVIEW: INTERACTIVE 7-DAY FORECAST + 2×2 TACTILE KPI BENTO ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left Bento: 7-Day Review Forecast + Mastery Distribution */}
          <section
            aria-label="Jadwal ulasan 7 hari ke depan"
            className="lg:col-span-7 rounded-3xl border-2 border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_3px_0_0_#E2E8F0]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <h2 className="font-brand font-black text-sm text-slate-900">
                  Jadwal Ulasan 7 Hari
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {upcoming_cards.length > 0
                    ? `Ketuk hari dengan jadwal untuk menyaring kartu ${languageName}.`
                    : `Jadwal harian kartu ${languageName} akan muncul setelah kamu mulai berlatih.`}
                </p>
              </div>
              {forecast.laterCount > 0 && (
                <button
                  type="button"
                  onClick={() => handleSelectScheduleBucket('later')}
                  className={`shrink-0 px-2.5 py-1 rounded-full border text-[11px] font-brand font-bold tabular-nums transition-all cursor-pointer ${
                    activeSubTab === 'schedule' && scheduleFilter === 'later'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-[0_2px_0_0_#1D4ED8]'
                      : 'bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border-slate-200/80 hover:border-blue-200'
                  }`}
                >
                  +{forecast.laterCount} lanjutan
                </button>
              )}
            </div>

            {/* 7-Day Interactive Column Bars */}
            <div className="relative pt-1">
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {forecast.buckets.map((bucket) => {
                  const hasCards = bucket.count > 0
                  const isSelected =
                    activeSubTab === 'schedule' && scheduleFilter === bucket.key
                  const heightPercent =
                    forecast.maxCount > 0 && hasCards
                      ? Math.max(24, Math.round((bucket.count / forecast.maxCount) * 100))
                      : 0

                  const barColorClass = !hasCards
                    ? bucket.isToday
                      ? 'bg-blue-200/80'
                      : 'bg-slate-200/80'
                    : bucket.isToday
                      ? 'bg-amber-500'
                      : 'bg-[#2563EB]'

                  const columnSurfaceClass = isSelected
                    ? 'bg-blue-50/90 ring-2 ring-blue-500'
                    : bucket.isToday
                      ? 'bg-blue-50/55 ring-1 ring-blue-200/75'
                      : hasCards
                        ? 'hover:bg-slate-50/90'
                        : ''

                  return (
                    <button
                      key={bucket.key}
                      type="button"
                      disabled={!hasCards}
                      onClick={() => {
                        if (hasCards) handleSelectScheduleBucket(bucket.key)
                      }}
                      title={`${bucket.label} (${bucket.shortDate}): ${bucket.count} kartu`}
                      aria-label={`${bucket.label} ${bucket.shortDate}, ${bucket.count} kartu terjadwal`}
                      className={`group flex flex-col items-center gap-1.5 rounded-2xl py-1.5 px-1 transition-all ${columnSurfaceClass} ${
                        hasCards ? 'cursor-pointer active:translate-y-0.5' : 'cursor-default'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-brand font-black tabular-nums px-1.5 rounded-md transition-colors ${
                          !hasCards
                            ? 'text-slate-300'
                            : isSelected
                              ? 'bg-blue-600 text-white'
                              : bucket.isToday
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-50 text-blue-700 group-hover:bg-blue-100'
                        }`}
                      >
                        {bucket.count}
                      </span>

                      <div className="w-full max-w-[34px] h-16 rounded-xl border-b border-dashed border-slate-200/90 flex items-end justify-center pb-0.5">
                        {hasCards ? (
                          <motion.div
                            initial={{ height: '6px' }}
                            animate={{ height: `${heightPercent}%` }}
                            transition={{ duration: 0.45, ease: 'easeOut' }}
                            className={`w-full rounded-t-lg rounded-b-sm ${barColorClass}`}
                          />
                        ) : (
                          <div className={`w-3/4 h-[3px] rounded-full ${barColorClass}`} />
                        )}
                      </div>

                      <span
                        className={`text-[11px] font-brand font-bold ${
                          isSelected
                            ? 'text-blue-700'
                            : bucket.isToday
                              ? 'text-blue-800'
                              : 'text-slate-500'
                        }`}
                      >
                        {bucket.label}
                      </span>
                    </button>
                  )
                })}
              </div>

              {earliestCallout && (
                <div className="mt-3 rounded-2xl bg-blue-50/75 border border-blue-200/80 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 text-slate-700 font-medium">
                    <CalendarBlank weight="duotone" className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>
                      Semua kartu aman minggu ini · Jadwal terdekat muncul{' '}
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
            </div>

            {/* Card Mastery Spread Bar */}
            <div className="border-t border-slate-100 pt-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-brand font-black text-slate-800">Tingkat Hafalan</span>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  {mastery.total} kartu terjadwal
                </span>
              </div>

              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex gap-0.5">
                {mastery.total === 0 ? (
                  <div className="w-full h-full bg-slate-200/70" />
                ) : (
                  masterySegments.map((seg) =>
                    seg.count > 0 ? (
                      <motion.div
                        key={seg.label}
                        initial={{ width: '0%' }}
                        animate={{ width: `${(seg.count / mastery.total) * 100}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className={`h-full ${seg.colorClass}`}
                      />
                    ) : null
                  )
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600">
                {masterySegments.map((seg) => (
                  <span key={seg.label} className="inline-flex items-center gap-1.5 tabular-nums">
                    <span className={`w-2 h-2 rounded-full ${seg.dotClass}`} aria-hidden="true" />
                    <span>
                      {seg.label} ({seg.count}
                      {mastery.total > 0 ? ` · ${seg.percent}%` : ''})
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Right Bento: 2×2 Tactile Mini KPI Cards */}
          <section
            aria-label="Ringkasan statistik flashcard"
            className="lg:col-span-5 grid grid-cols-2 gap-3"
          >
            {/* Card 1: Diulas Hari Ini */}
            <div className="rounded-3xl border-2 border-orange-200/80 bg-gradient-to-br from-orange-50/75 via-white to-white p-4 flex flex-col justify-between gap-2 shadow-[0_3px_0_0_#FFEDD5]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-brand font-extrabold text-slate-600">
                  Diulas Hari Ini
                </span>
                <span className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-200/80 text-orange-600 flex items-center justify-center shrink-0">
                  <Fire weight="fill" className="w-4 h-4" />
                </span>
              </div>
              <div className="space-y-0.5">
                <p className="font-brand font-black text-2xl sm:text-[26px] leading-none text-slate-900 tabular-nums">
                  <SlidingNumber value={summary.reviewed_today} />
                </p>
                <p className="text-[11px] text-slate-500 font-medium leading-snug">
                  Total {summary.total_reviews} kali diulas
                </p>
              </div>
            </div>

            {/* Card 2: Siap Diulas (Interactive CTA if > 0) */}
            {isDueInteractive ? (
              <button
                type="button"
                onClick={onStartDueReview}
                className="group text-left rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-amber-50/40 to-white p-4 flex flex-col justify-between gap-2 shadow-[0_3px_0_0_#FDE68A] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="text-[11px] font-brand font-extrabold text-amber-900">
                    Siap Diulas
                  </span>
                  <span className="w-7 h-7 rounded-xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0">
                    <ClockCountdown weight="fill" className="w-4 h-4" />
                  </span>
                </div>
                <div className="space-y-1 w-full">
                  <p className="font-brand font-black text-2xl sm:text-[26px] leading-none text-amber-800 tabular-nums">
                    <SlidingNumber value={summary.total_due} />
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] font-brand font-black text-amber-700 leading-snug">
                    <span>Mulai ulas sekarang</span>
                    <ArrowRight
                      weight="bold"
                      className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                    />
                  </p>
                </div>
              </button>
            ) : (
              <div className="rounded-3xl border-2 border-emerald-200/80 bg-gradient-to-br from-emerald-50/75 via-white to-white p-4 flex flex-col justify-between gap-2 shadow-[0_3px_0_0_#D1FAE5]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-brand font-extrabold text-slate-600">
                    Siap Diulas
                  </span>
                  <span className="w-7 h-7 rounded-xl bg-emerald-100/90 border border-emerald-200/80 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle weight="fill" className="w-4 h-4" />
                  </span>
                </div>
                <div className="space-y-0.5">
                  <p className="font-brand font-black text-2xl sm:text-[26px] leading-none text-slate-900 tabular-nums">
                    <SlidingNumber value={summary.total_due} />
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug">
                    Semua aman terkendali
                  </p>
                </div>
              </div>
            )}

            {/* Card 3: Ketepatan Ingat with SVG Ring Gauge */}
            <div className="rounded-3xl border-2 border-slate-200/90 bg-gradient-to-br from-emerald-50/45 via-white to-white p-4 flex flex-col justify-between gap-2 shadow-[0_3px_0_0_#E2E8F0]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-brand font-extrabold text-slate-600">
                  Ketepatan Ingat
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-brand font-black text-2xl sm:text-[26px] leading-none text-slate-900 tabular-nums">
                    {summary.total_reviews > 0 ? (
                      <SlidingNumber value={summary.accuracy_percent} suffix="%" />
                    ) : (
                      '—'
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug">
                    {summary.remembered_reviews} dari {summary.total_reviews} ingat
                  </p>
                </div>
                <AccuracyRing
                  percent={summary.accuracy_percent}
                  hasReviews={summary.total_reviews > 0}
                />
              </div>
            </div>

            {/* Card 4: Kartu Aktif */}
            <div className="rounded-3xl border-2 border-blue-200/80 bg-gradient-to-br from-blue-50/75 via-white to-white p-4 flex flex-col justify-between gap-2 shadow-[0_3px_0_0_#DBEAFE]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-brand font-extrabold text-slate-600">
                  Kartu Aktif
                </span>
                <span className="w-7 h-7 rounded-xl bg-blue-100/90 border border-blue-200/80 text-blue-600 flex items-center justify-center shrink-0">
                  <Sparkle weight="fill" className="w-4 h-4" />
                </span>
              </div>
              <div className="space-y-0.5">
                <p className="font-brand font-black text-2xl sm:text-[26px] leading-none text-slate-900 tabular-nums">
                  <SlidingNumber value={summary.total_learned} />
                </p>
                <p className="text-[11px] text-slate-500 font-medium leading-snug">
                  Masuk jadwal pengingat
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* ── DETAIL PANEL WITH FILTERABLE SPECIMEN CARDS ── */}
        <div className="rounded-3xl border-2 border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] overflow-hidden">
          <div className="px-4 sm:px-5 pt-2 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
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

            {summary.total_due > 0 && onStartDueReview && (
              <div className="pb-2 sm:pb-0 shrink-0">
                <Button3D
                  variant="amber"
                  size="xs"
                  onClick={onStartDueReview}
                  icon={<ArrowRight weight="bold" className="w-3.5 h-3.5" />}
                  className="text-xs px-3 py-1.5"
                >
                  Mulai Ulas {summary.total_due} Kartu
                </Button3D>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5">
            <TransitionPanel activeIndex={activeSubTabIndex} className="space-y-3.5">
            {/* Tab 1: Chronological Review Logs with Quality Filters */}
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
                      Saat kamu membalik kartu dan menilai hasilnya (Ulangi, Susah, Ingat, atau Mudah), catatan waktunya otomatis tersimpan di sini.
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
                  {/* Quick Rating Filters */}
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
                      {filteredLogs.map((log) => {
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
                    </div>
                  )}
                </>
              )
            )}

            {/* Tab 2: Upcoming Schedule with Chart-Linked Filter Chips */}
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
                      Pelajari minimal 1 kartu untuk melihat jadwal pengingatnya secara otomatis di sini.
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
                  {/* Schedule Quick Filter Controls & Chart Sync Chip */}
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
                                ? 'bg-blue-600 text-white border-blue-600 shadow-[0_2px_0_0_#1D4ED8]'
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
                      {filteredUpcomingCards.map((card) => {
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
                            metaNote={`${card.repetitions}× ulas · jeda pengulangan ${formatReviewIntervalDays(card.interval_days)}`}
                            rightSummary={null}
                            isSpeaking={speakingRowKey === rowKey}
                            isExpanded={Boolean(expandedRowKeys[rowKey])}
                            onToggleSpeak={() => handleToggleSpeak(rowKey, card.front_text)}
                            onToggleExpand={() => handleToggleExpand(rowKey)}
                            onOpenDeck={onOpenDeckById ? () => onOpenDeckById(card.deck_id) : undefined}
                          />
                        )
                      })}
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
                  {trouble_cards.map((card) => {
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
