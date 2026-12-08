import { useState } from 'react'
import { Button3D } from '@/shared/components/ui/Button3D'
import type {
  ExamHistoryResponse,
  ExamQuestionReview,
} from '@/features/exercise/types/exercise'
import {
  formatExamElapsedDuration,
  getExamSkillPillarLabel,
} from '@/features/exercise/utils/examTimerHelpers'
import {
  ChartLineUp,
  CheckCircle,
  Clock,
  Crown,
  Lock,
  XCircle,
} from '@phosphor-icons/react'

interface ExamHistoryAndReviewPanelProps {
  history?: ExamHistoryResponse | null
  questionReviews?: ExamQuestionReview[]
  reviewLockedCount?: number
  isPro?: boolean
  onUpgradePro?: () => void
}

const formatAttemptDate = (isoString: string): string => {
  const timestamp = Date.parse(isoString)
  if (!Number.isFinite(timestamp)) return '-'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestamp))
}

/**
 * Chronological readiness exam score history & post-submission question breakdown panel.
 */
export const ExamHistoryAndReviewPanel = ({
  history,
  questionReviews,
  reviewLockedCount = 0,
  isPro = false,
  onUpgradePro,
}: ExamHistoryAndReviewPanelProps) => {
  const [showAllHistory, setShowAllHistory] = useState(false)

  const attempts = history?.attempts ?? []
  const reviews = questionReviews ?? []
  const hasHistory = attempts.length > 0
  const hasReviews = reviews.length > 0 || reviewLockedCount > 0

  if (!hasHistory && !hasReviews) {
    return null
  }

  const visibleAttempts = showAllHistory ? attempts : attempts.slice(0, 4)
  const correctReviewCount = reviews.filter((r) => r.is_correct).length

  return (
    <div className="space-y-4">
      {hasHistory && (
        <section className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ChartLineUp weight="fill" className="w-4 h-4 text-blue-600 shrink-0" />
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Riwayat Skor Simulasi
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                {history?.total_attempts ?? attempts.length}× percobaan
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800">
                Skor terbaik {history?.best_score_percent ?? 0}%
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {visibleAttempts.map((item, idx) => {
              const prevAttempt = visibleAttempts[idx + 1]
              const scoreDelta = prevAttempt ? item.score_percent - prevAttempt.score_percent : null
              const isRetake = item.mode === 'mock_retake'

              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide border ${
                          isRetake
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {isRetake ? 'Simulasi Pro' : 'Sertifikasi'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                          item.is_passed
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.is_passed ? 'Lulus' : 'Belum Lulus'}
                      </span>
                      {scoreDelta !== null && scoreDelta !== 0 && (
                        <span
                          className={`text-[11px] font-extrabold ${
                            scoreDelta > 0 ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {scoreDelta > 0 ? `+${scoreDelta}%` : `${scoreDelta}%`}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold flex flex-wrap items-center gap-2">
                      <span>{formatAttemptDate(item.attempted_at)}</span>
                      {item.duration_seconds > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Clock weight="bold" className="w-3 h-3" />
                          {formatExamElapsedDuration(item.duration_seconds)}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-base font-brand font-black text-slate-900">
                      {item.score_percent}%
                    </p>
                    {item.max_score ? (
                      <p className="text-[11px] text-slate-500 font-bold">
                        {item.total_score ?? 0}/{item.max_score} benar
                      </p>
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>

          {attempts.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAllHistory((prev) => !prev)}
              className="text-xs font-extrabold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              {showAllHistory
                ? 'Tampilkan lebih ringkas'
                : `Lihat semua ${attempts.length} riwayat skor`}
            </button>
          )}
        </section>
      )}

      {hasReviews && (
        <section className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Pembahasan Soal
            </p>
            <span className="text-[11px] font-bold text-slate-500">
              {isPro
                ? `${correctReviewCount}/${reviews.length} ditampilkan benar`
                : `Pratinjau ${reviews.length} soal`}
            </span>
          </div>

          <div className="space-y-2.5">
            {reviews.map((item) => (
              <div
                key={item.exercise_id}
                className={`p-3.5 rounded-xl bg-white border space-y-2 ${
                  item.is_correct ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase tracking-wide">
                    {getExamSkillPillarLabel(item.skill_pillar)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                      item.is_correct ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {item.is_correct ? (
                      <CheckCircle weight="fill" className="w-4 h-4 shrink-0" />
                    ) : (
                      <XCircle weight="fill" className="w-4 h-4 shrink-0" />
                    )}
                    {item.is_correct ? 'Benar' : 'Perlu Ulasan'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {item.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="block text-[10px] font-extrabold uppercase text-slate-400">
                      Jawabanmu
                    </span>
                    <span
                      className={`font-bold ${
                        item.is_correct ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {item.user_answer || '(Tidak terjawab)'}
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-50/70 border border-emerald-200">
                    <span className="block text-[10px] font-extrabold uppercase text-emerald-700">
                      Kunci Jawaban
                    </span>
                    <span className="font-bold text-emerald-900">{item.correct_answer}</span>
                  </div>
                </div>

                {item.explanation && (
                  <p className="text-xs text-slate-600 leading-relaxed bg-blue-50/60 border border-blue-100 rounded-lg px-2.5 py-2">
                    {item.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {reviewLockedCount > 0 && !isPro && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Lock weight="fill" className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-extrabold text-amber-950">
                    +{reviewLockedCount} pembahasan soal lainnya terkunci
                  </p>
                  <p className="text-[11px] text-amber-800 leading-snug">
                    Buka kunci seluruh jawaban dan catatan kesalahan dengan Merantalk Pro.
                  </p>
                </div>
              </div>
              {onUpgradePro && (
                <Button3D
                  type="button"
                  variant="amber"
                  size="sm"
                  onClick={onUpgradePro}
                  icon={<Crown weight="fill" className="w-4 h-4" />}
                  className="shrink-0"
                >
                  Lihat Pro
                </Button3D>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
