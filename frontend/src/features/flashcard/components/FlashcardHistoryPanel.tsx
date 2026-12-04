import { useState } from 'react'
import {
  ArrowRight,
  CalendarBlank,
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
import type { FlashcardReviewHistoryResponse } from '@/features/flashcard/types/flashcard'

type HistorySubTab = 'recent' | 'schedule' | 'trouble'

interface FlashcardHistoryPanelProps {
  isAuthenticated: boolean
  isLoading: boolean
  isError: boolean
  history?: FlashcardReviewHistoryResponse
  onRetry: () => void
  onStartDueReview?: () => void
  onOpenDeckById?: (deckId: string) => void
  onNavigateRegister: () => void
}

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
  if (!iso) return { text: 'Belum dijadwalkan', isDue: false }
  const target = new Date(iso)
  if (Number.isNaN(target.getTime())) return { text: 'Terjadwal', isDue: false }
  const diffMs = target.getTime() - Date.now()
  if (diffMs <= 0) {
    return { text: 'Perlu diulas sekarang', isDue: true }
  }
  const diffMin = Math.ceil(diffMs / 60000)
  if (diffMin < 60) {
    return { text: `${diffMin} mnt lagi`, isDue: false }
  }
  const diffHr = Math.ceil(diffMin / 60)
  if (diffHr < 24) {
    return { text: `${diffHr} jam lagi`, isDue: false }
  }
  const diffDay = Math.round(diffHr / 24)
  if (diffDay === 1) return { text: 'Besok (1 hr)', isDue: false }
  if (diffDay < 30) return { text: `${diffDay} hari lagi`, isDue: false }
  const months = Math.max(1, Math.round(diffDay / 30))
  return { text: `${months} bln lagi`, isDue: false }
}

export const FlashcardHistoryPanel = ({
  isAuthenticated,
  isLoading,
  isError,
  history,
  onRetry,
  onStartDueReview,
  onOpenDeckById,
  onNavigateRegister,
}: FlashcardHistoryPanelProps) => {
  const [subTab, setSubTab] = useState<HistorySubTab>('recent')

  if (!isAuthenticated) {
    return (
      <section className="rounded-3xl border-2 border-blue-200 bg-white p-6 sm:p-8 text-center space-y-4 shadow-[0_4px_0_0_#DBEAFE]">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center">
          <ClockClockwise weight="fill" className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <h2 className="font-brand font-black text-base sm:text-lg text-slate-900">
            Riwayat &amp; Jadwal Ulasan Otomatis
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Masuk atau daftar gratis untuk melacak kartu apa saja yang baru diulas, kapan jadwal ulang berikutnya muncul (1 hr → 3 hr → dst.), dan daftar kosakata yang paling sering lupa.
          </p>
        </div>
        <Button3D
          variant="blue"
          size="md"
          onClick={onNavigateRegister}
          icon={<UserPlus weight="bold" className="w-4 h-4" />}
          className="text-xs px-5 mx-auto"
        >
          Daftar Gratis untuk Aktifkan Riwayat
        </Button3D>
      </section>
    )
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-24 rounded-2xl border border-slate-200/70" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-3xl border border-slate-200/70" />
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

  return (
    <div className="space-y-5">
      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-4 space-y-1 shadow-[0_3px_0_0_#E2E8F0]">
          <div className="flex items-center gap-1.5 text-[11px] font-brand font-extrabold text-slate-500 uppercase tracking-wider">
            <Fire weight="fill" className="w-4 h-4 text-orange-500" />
            <span>Diulas Hari Ini</span>
          </div>
          <p className="font-brand font-black text-2xl text-slate-900">{summary.reviewed_today}</p>
          <p className="text-[11px] text-slate-500 font-medium">Total {summary.total_reviews} kali ulas</p>
        </div>

        <div className="rounded-2xl border-2 border-amber-200/90 bg-amber-50/40 p-4 space-y-1 shadow-[0_3px_0_0_#FDE68A]">
          <div className="flex items-center gap-1.5 text-[11px] font-brand font-extrabold text-amber-800 uppercase tracking-wider">
            <ClockCountdown weight="fill" className="w-4 h-4 text-amber-600" />
            <span>Perlu Diulang</span>
          </div>
          <p className="font-brand font-black text-2xl text-amber-900">{summary.total_due}</p>
          <p className="text-[11px] text-amber-700 font-medium">Siap diulas sekarang</p>
        </div>

        <div className="rounded-2xl border-2 border-emerald-200/90 bg-emerald-50/40 p-4 space-y-1 shadow-[0_3px_0_0_#A7F3D0]">
          <div className="flex items-center gap-1.5 text-[11px] font-brand font-extrabold text-emerald-800 uppercase tracking-wider">
            <CheckCircle weight="fill" className="w-4 h-4 text-emerald-600" />
            <span>Akurasi Ingatan</span>
          </div>
          <p className="font-brand font-black text-2xl text-emerald-900">
            {summary.total_reviews > 0 ? `${summary.accuracy_percent}%` : '—'}
          </p>
          <p className="text-[11px] text-emerald-700 font-medium">
            {summary.remembered_reviews} dari {summary.total_reviews} ingat
          </p>
        </div>

        <div className="rounded-2xl border-2 border-blue-200/90 bg-blue-50/40 p-4 space-y-1 shadow-[0_3px_0_0_#BFDBFE]">
          <div className="flex items-center gap-1.5 text-[11px] font-brand font-extrabold text-blue-800 uppercase tracking-wider">
            <Sparkle weight="fill" className="w-4 h-4 text-blue-600" />
            <span>Kartu Dipelajari</span>
          </div>
          <p className="font-brand font-black text-2xl text-blue-900">{summary.total_learned}</p>
          <p className="text-[11px] text-blue-700 font-medium">Masuk jadwal adaptif SM-2</p>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="rounded-3xl border-2 border-slate-200/90 bg-white p-4 sm:p-5 space-y-4 shadow-[0_4px_0_0_#E2E8F0]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="inline-flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubTab('recent')}
              className={`px-3 py-1.5 rounded-xl text-xs font-brand font-black transition-all cursor-pointer ${
                subTab === 'recent'
                  ? 'bg-blue-600 text-white shadow-[0_2px_0_0_#1D4ED8]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              Riwayat Ulasan ({recent_logs.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('schedule')}
              className={`px-3 py-1.5 rounded-xl text-xs font-brand font-black transition-all cursor-pointer ${
                subTab === 'schedule'
                  ? 'bg-blue-600 text-white shadow-[0_2px_0_0_#1D4ED8]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              Jadwal Berikutnya ({upcoming_cards.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('trouble')}
              className={`px-3 py-1.5 rounded-xl text-xs font-brand font-black transition-all cursor-pointer ${
                subTab === 'trouble'
                  ? 'bg-rose-600 text-white shadow-[0_2px_0_0_#BE123C]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              Sering Lupa ({trouble_cards.length})
            </button>
          </div>

          {summary.total_due > 0 && onStartDueReview && (
            <Button3D
              variant="amber"
              size="sm"
              onClick={onStartDueReview}
              icon={<ArrowRight weight="bold" className="w-3.5 h-3.5" />}
              className="text-xs shrink-0"
            >
              Ulas {summary.total_due} Kartu Jatuh Tempo
            </Button3D>
          )}
        </div>

        {/* Tab 1: Chronological Review Logs */}
        {subTab === 'recent' && (
          recent_logs.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <ClockClockwise weight="duotone" className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-brand font-black text-sm text-slate-700">
                Belum ada riwayat ulasan tercatat
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Mulai balik dan nilai kartu di tab Dek &amp; Ulasan — setiap klik Ulangi, Susah, Ingat, atau Mudah akan otomatis terekam di sini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recent_logs.map((log) => {
                const badge = getQualityBadge(log.quality)
                const nextInfo = formatNextReviewLabel(log.next_review_at)
                return (
                  <div
                    key={log.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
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
                          • {log.jlpt_level} {log.deck_title}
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
        {subTab === 'schedule' && (
          upcoming_cards.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <CalendarBlank weight="duotone" className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-brand font-black text-sm text-slate-700">
                Belum ada kartu terjadwal
              </p>
              <p className="text-xs text-slate-500">
                Pelajari minimal 1 kartu flashcard untuk melihat jadwal ulang adaptifnya di sini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {upcoming_cards.map((card) => {
                const nextInfo = formatNextReviewLabel(card.next_review_at)
                return (
                  <div
                    key={card.card_id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-brand font-black text-sm text-slate-900">
                          {card.front_text}
                        </span>
                        <span className="text-[10px] font-brand font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                          {card.jlpt_level}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400">
                          Ulasan ke-{card.repetitions} • Jeda {card.interval_days} hr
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
                          className="text-xs font-brand font-extrabold text-blue-600 hover:text-blue-700 cursor-pointer"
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
        {subTab === 'trouble' && (
          trouble_cards.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <CheckCircle weight="duotone" className="w-10 h-10 text-emerald-400 mx-auto" />
              <p className="font-brand font-black text-sm text-slate-700">
                Belum ada kartu yang sering lupa!
              </p>
              <p className="text-xs text-slate-500">
                Kartu yang kamu tekan &ldquo;Ulangi&rdquo; akan otomatis dikumpulkan di sini supaya mudah dilatih lagi.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {trouble_cards.map((card) => {
                const nextInfo = formatNextReviewLabel(card.next_review_at)
                return (
                  <div
                    key={card.card_id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-brand font-black text-sm text-slate-900">
                          {card.front_text}
                        </span>
                        <span className="text-[10px] font-brand font-black px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                          {card.lapse_count}× Ulangi
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400">
                          dari {card.total_reviews} ulasan
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">
                        {card.back_meaning}{' '}
                        <span className="text-slate-400">
                          • {card.jlpt_level} {card.deck_title}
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
                          className="text-xs font-brand font-extrabold text-blue-600 hover:text-blue-700 cursor-pointer"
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
  )
}
