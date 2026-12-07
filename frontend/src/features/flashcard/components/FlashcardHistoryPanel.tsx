import { useMemo, useState } from 'react'
import {
  ArrowRight,
  CalendarBlank,
  Cards,
  CheckCircle,
  ClockClockwise,
  ClockCountdown,
  Fire,
  Sparkle,
  UserPlus,
  WarningCircle,
} from '@phosphor-icons/react'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { formatReviewIntervalDays } from '@/features/flashcard/utils/reviewScheduler'
import type {
  FlashcardReviewHistoryResponse,
  FlashcardScheduledCardItem,
} from '@/features/flashcard/types/flashcard'

type HistorySubTab = 'recent' | 'schedule' | 'trouble'

interface FlashcardHistoryPanelProps {
  isAuthenticated: boolean
  languageName?: string
  isLoading: boolean
  isError: boolean
  history?: FlashcardReviewHistoryResponse
  onRetry: () => void
  onStartDueReview?: () => void
  onOpenDecks?: () => void
  onOpenDeckById?: (deckId: string) => void
  onNavigateRegister: () => void
}

interface ForecastBucket {
  key: string
  label: string
  count: number
  isToday: boolean
}

interface MasteryBreakdown {
  baru: number
  menguat: number
  hafal: number
  total: number
}

const WEEKDAY_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const

function getQualityBadge(quality: number): { label: string; className: string } {
  if (quality < 3) {
    return {
      label: 'Ulangi',
      className: 'bg-rose-50 text-rose-700 border-rose-200',
    }
  }
  if (quality === 3) {
    return {
      label: 'Susah',
      className: 'bg-amber-50 text-amber-800 border-amber-200',
    }
  }
  if (quality === 4) {
    return {
      label: 'Ingat',
      className: 'bg-blue-50 text-blue-700 border-blue-200',
    }
  }
  return {
    label: 'Mudah',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  }
}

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

/**
 * Groups scheduled flashcards into a 7-day rolling forecast starting at local midnight today.
 */
function buildForecastBuckets(upcomingCards: FlashcardScheduledCardItem[]): {
  buckets: ForecastBucket[]
  maxCount: number
  laterCount: number
} {
  const now = new Date()
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const dayMs = 86_400_000

  const buckets: ForecastBucket[] = Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(todayMidnight + offset * dayMs)
    const label =
      offset === 0
        ? 'H. Ini'
        : offset === 1
          ? 'Besok'
          : WEEKDAY_SHORT_ID[date.getDay()] ?? `+${offset}h`
    return {
      key: `day-${offset}`,
      label,
      count: 0,
      isToday: offset === 0,
    }
  })

  let laterCount = 0
  for (const card of upcomingCards) {
    if (card.is_due) {
      buckets[0].count += 1
      continue
    }
    const target = new Date(card.next_review_at)
    if (Number.isNaN(target.getTime())) continue

    const targetMidnight = new Date(
      target.getFullYear(),
      target.getMonth(),
      target.getDate()
    ).getTime()
    const dayOffset = Math.floor((targetMidnight - todayMidnight) / dayMs)

    if (dayOffset <= 0) {
      buckets[0].count += 1
    } else if (dayOffset < 7) {
      buckets[dayOffset].count += 1
    } else {
      laterCount += 1
    }
  }

  let maxCount = 0
  for (const bucket of buckets) {
    if (bucket.count > maxCount) {
      maxCount = bucket.count
    }
  }

  return { buckets, maxCount, laterCount }
}

function computeMasteryBreakdown(upcomingCards: FlashcardScheduledCardItem[]): MasteryBreakdown {
  let baru = 0
  let menguat = 0
  let hafal = 0

  for (const card of upcomingCards) {
    if (card.interval_days >= 14) {
      hafal += 1
    } else if (card.interval_days >= 3) {
      menguat += 1
    } else {
      baru += 1
    }
  }

  return {
    baru,
    menguat,
    hafal,
    total: upcomingCards.length,
  }
}

/**
 * FlashcardHistoryPanel displays upcoming review forecasts, card mastery distribution,
 * neutral summary stats, chronological logs, scheduled cards, and recurring-mistake lists.
 */
export const FlashcardHistoryPanel = ({
  isAuthenticated,
  languageName = 'Bahasa',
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

  const forecast = useMemo(
    () => buildForecastBuckets(history?.upcoming_cards ?? []),
    [history?.upcoming_cards]
  )
  const mastery = useMemo(
    () => computeMasteryBreakdown(history?.upcoming_cards ?? []),
    [history?.upcoming_cards]
  )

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
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <Skeleton className="lg:col-span-7 h-52 rounded-3xl border border-slate-200/70" />
          <Skeleton className="lg:col-span-5 h-52 rounded-3xl border border-slate-200/70" />
        </div>
        <Skeleton className="h-56 rounded-3xl border border-slate-200/70" />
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

  const statCells = [
    {
      key: 'today',
      label: 'Diulas Hari Ini',
      value: summary.reviewed_today,
      sub: `Total ${summary.total_reviews} kali diulas`,
      icon: <Fire weight="fill" className="w-4 h-4" />,
      badgeClass: 'bg-orange-50 text-orange-500 border-orange-200/70',
      borderClass: 'border-r border-b border-slate-100',
    },
    {
      key: 'due',
      label: 'Siap Diulas',
      value: summary.total_due,
      sub: summary.total_due > 0 ? 'Perlu diulang sekarang' : 'Semua aman terkendali',
      icon:
        summary.total_due > 0 ? (
          <ClockCountdown weight="fill" className="w-4 h-4" />
        ) : (
          <CheckCircle weight="fill" className="w-4 h-4" />
        ),
      badgeClass:
        summary.total_due > 0
          ? 'bg-amber-50 text-amber-600 border-amber-200/70'
          : 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
      borderClass: 'border-b border-slate-100',
    },
    {
      key: 'accuracy',
      label: 'Ketepatan Ingat',
      value: summary.total_reviews > 0 ? `${summary.accuracy_percent}%` : '—',
      sub: `${summary.remembered_reviews} dari ${summary.total_reviews} ingat`,
      icon: <CheckCircle weight="fill" className="w-4 h-4" />,
      badgeClass: 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
      borderClass: 'border-r border-slate-100',
    },
    {
      key: 'learned',
      label: 'Kartu Aktif',
      value: summary.total_learned,
      sub: 'Terjadwal otomatis',
      icon: <Sparkle weight="fill" className="w-4 h-4" />,
      badgeClass: 'bg-blue-50 text-blue-600 border-blue-200/70',
      borderClass: '',
    },
  ]

  const masterySegments = [
    { label: 'Baru', count: mastery.baru, colorClass: 'bg-sky-400', dotClass: 'bg-sky-400' },
    { label: 'Menguat', count: mastery.menguat, colorClass: 'bg-blue-600', dotClass: 'bg-blue-600' },
    { label: 'Sudah Hafal', count: mastery.hafal, colorClass: 'bg-emerald-500', dotClass: 'bg-emerald-500' },
  ]

  return (
    <div className="space-y-4">
      {/* ── ASYMMETRIC BENTO OVERVIEW: 7-DAY FORECAST + 2×2 CLEAN STATS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
                  ? `Sebaran kartu ${languageName} yang akan muncul lagi untuk diulas.`
                  : `Jadwal harian kartu ${languageName} akan muncul setelah kamu mulai berlatih.`}
              </p>
            </div>
            {forecast.laterCount > 0 && (
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-brand font-bold tabular-nums">
                +{forecast.laterCount} lanjutan
              </span>
            )}
          </div>

          {/* 7-Day Column Bars */}
          <div className="grid grid-cols-7 gap-2 pt-1">
            {forecast.buckets.map((bucket) => {
              const heightPercent =
                forecast.maxCount > 0 && bucket.count > 0
                  ? Math.max(20, Math.round((bucket.count / forecast.maxCount) * 100))
                  : 0
              const barColorClass =
                bucket.count === 0
                  ? 'bg-slate-200/75'
                  : bucket.isToday
                    ? 'bg-amber-500'
                    : 'bg-[#2563EB]'

              return (
                <div key={bucket.key} className="flex flex-col items-center gap-1.5">
                  <span
                    className={`text-[11px] font-brand font-black tabular-nums ${
                      bucket.count === 0
                        ? 'text-slate-300'
                        : bucket.isToday
                          ? 'text-amber-700'
                          : 'text-slate-700'
                    }`}
                  >
                    {bucket.count}
                  </span>
                  <div className="w-full max-w-[34px] h-16 rounded-xl bg-slate-100/80 p-1 flex items-end justify-center">
                    <div
                      className={`w-full rounded-lg transition-all duration-300 ${barColorClass}`}
                      style={{ height: bucket.count > 0 ? `${heightPercent}%` : '6px' }}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-brand font-bold ${
                      bucket.isToday ? 'text-slate-900' : 'text-slate-500'
                    }`}
                  >
                    {bucket.label}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Card Mastery Spread Bar */}
          <div className="border-t border-slate-100 pt-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-brand font-black text-slate-800">
                Tingkat Hafalan
              </span>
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
                    <div
                      key={seg.label}
                      className={`h-full transition-all duration-300 ${seg.colorClass}`}
                      style={{ width: `${Math.round((seg.count / mastery.total) * 100)}%` }}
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
                    {seg.label} ({seg.count})
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Right Bento: Unified Clean 2×2 Metrics Card */}
        <section
          aria-label="Ringkasan statistik flashcard"
          className="lg:col-span-5 rounded-3xl border-2 border-slate-200/90 bg-white shadow-[0_3px_0_0_#E2E8F0] grid grid-cols-2 overflow-hidden"
        >
          {statCells.map((cell) => (
            <div
              key={cell.key}
              className={`p-4 sm:p-5 flex flex-col justify-between gap-2 ${cell.borderClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-brand font-extrabold text-slate-500">
                  {cell.label}
                </span>
                <span
                  className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 ${cell.badgeClass}`}
                >
                  {cell.icon}
                </span>
              </div>
              <div className="space-y-0.5">
                <p className="font-brand font-black text-2xl sm:text-[26px] leading-none text-slate-900 tabular-nums">
                  {cell.value}
                </p>
                <p className="text-[11px] text-slate-500 font-medium leading-snug">
                  {cell.sub}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* ── DETAIL PANEL WITH CLEAN UNDERLINE TABS ── */}
      <div className="rounded-3xl border-2 border-slate-200/90 bg-white shadow-[0_4px_0_0_#E2E8F0] overflow-hidden">
        <div className="px-4 sm:px-5 pt-2 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div role="tablist" aria-label="Detail riwayat kartu" className="flex items-center gap-5 overflow-x-auto">
            {[
              { id: 'recent' as const, label: 'Riwayat Ulasan', count: recent_logs.length, tone: 'blue' },
              { id: 'schedule' as const, label: 'Jadwal Berikutnya', count: upcoming_cards.length, tone: 'blue' },
              { id: 'trouble' as const, label: 'Sering Lupa', count: trouble_cards.length, tone: 'rose' },
            ].map((tab) => {
              const isActive = activeSubTab === tab.id
              const activeText =
                tab.tone === 'rose' ? 'border-rose-600 text-rose-700' : 'border-blue-600 text-blue-700'
              const badgeClass = isActive
                ? tab.tone === 'rose'
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-blue-100 text-blue-700'
                : 'bg-slate-100 text-slate-500'

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSubTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 py-3 border-b-2 text-xs sm:text-[13px] font-brand font-black whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? activeText
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums ${badgeClass}`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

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
              <div className="divide-y divide-slate-100">
                {recent_logs.map((log) => {
                  const badge = getQualityBadge(log.quality)
                  const nextInfo = formatNextReviewLabel(log.next_review_at)
                  return (
                    <div
                      key={log.id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-brand font-black text-sm text-slate-900">
                            {log.front_text}
                          </span>
                          {log.reading && log.reading !== log.front_text && (
                            <span className="text-xs text-slate-500 font-medium">{log.reading}</span>
                          )}
                          <span
                            className={`text-[10px] font-brand font-black px-2 py-0.5 rounded-md border ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">
                          {log.back_meaning}{' '}
                          <span className="text-slate-400">
                            • {log.jlpt_level} · {log.deck_title}
                          </span>
                        </p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 text-[11px] shrink-0">
                        <span className="text-slate-400 font-semibold">{formatPastTime(log.reviewed_at)}</span>
                        <span
                          className={`font-brand font-extrabold ${
                            nextInfo.isDue ? 'text-amber-700' : 'text-slate-600'
                          }`}
                        >
                          Ulas lagi: {nextInfo.text}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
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
              <div className="divide-y divide-slate-100">
                {upcoming_cards.map((card) => {
                  const nextInfo = formatNextReviewLabel(card.next_review_at)
                  return (
                    <div
                      key={card.card_id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-brand font-black text-sm text-slate-900">
                            {card.front_text}
                          </span>
                          {card.reading && card.reading !== card.front_text && (
                            <span className="text-xs text-slate-500 font-medium">{card.reading}</span>
                          )}
                          <span className="text-[10px] font-brand font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            {card.jlpt_level}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">
                            {card.repetitions}× ulas • muncul tiap {formatReviewIntervalDays(card.interval_days)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">
                          {card.back_meaning}{' '}
                          <span className="text-slate-400">• {card.deck_title}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[11px] font-brand font-black px-2.5 py-1 rounded-xl border ${
                            card.is_due || nextInfo.isDue
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          {nextInfo.text}
                        </span>
                        {onOpenDeckById && (
                          <button
                            type="button"
                            onClick={() => onOpenDeckById(card.deck_id)}
                            className="px-2.5 py-1 rounded-xl bg-blue-50 hover:bg-blue-100 text-xs font-brand font-black text-blue-700 transition-colors cursor-pointer"
                          >
                            Buka Dek
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          )}

          {/* Tab 3: Trouble Cards */}
          {activeSubTab === 'trouble' && (
            trouble_cards.length === 0 ? (
              <div className="py-7 text-center space-y-2">
                <div className="w-11 h-11 mx-auto rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
                  <CheckCircle weight="duotone" className="w-6 h-6" />
                </div>
                <p className="font-brand font-black text-sm text-slate-800">
                  Belum ada kartu yang sering lupa!
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Kartu yang kamu tandai &ldquo;Ulangi&rdquo; akan terkumpul di sini agar mudah dilatih kembali.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {trouble_cards.map((card) => {
                  const nextInfo = formatNextReviewLabel(card.next_review_at)
                  return (
                    <div
                      key={card.card_id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-brand font-black text-sm text-slate-900">
                            {card.front_text}
                          </span>
                          {card.reading && card.reading !== card.front_text && (
                            <span className="text-xs text-slate-500 font-medium">{card.reading}</span>
                          )}
                          <span className="text-[10px] font-brand font-black px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                            {card.lapse_count}× Ulangi
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">
                            dari {card.total_reviews} ulasan
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">
                          {card.back_meaning}{' '}
                          <span className="text-slate-400">
                            • {card.jlpt_level} · {card.deck_title}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-semibold text-slate-500">
                          {nextInfo.text}
                        </span>
                        {onOpenDeckById && (
                          <button
                            type="button"
                            onClick={() => onOpenDeckById(card.deck_id)}
                            className="px-2.5 py-1 rounded-xl bg-blue-50 hover:bg-blue-100 text-xs font-brand font-black text-blue-700 transition-colors cursor-pointer"
                          >
                            Latih Dek
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}
