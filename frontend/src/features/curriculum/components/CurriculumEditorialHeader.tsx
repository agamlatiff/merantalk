import { useMemo } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Certificate,
  CheckCircle,
  Lightning,
  LockSimple,
  MagnifyingGlass,
  Sparkle,
  Target,
} from '@phosphor-icons/react'
import type { CurriculumResponse } from '@/features/curriculum/types/curriculum'
import { formatLevelDisplayLabel } from '@/shared/constants/languageCatalog'
import { Skeleton } from '@/shared/components/ui/Skeleton'

export interface CurriculumEditorialHeaderProps {
  curriculum?: CurriculumResponse | null
  languageName?: string
  languageCode?: string
  selectedLevelCode: string
  targetLevelCode?: string | null
  completedLessonsCount: number
  totalLessonsCount: number
  overallProgress: number
  isLoading?: boolean
  isFetching?: boolean
  isGuest?: boolean
  isLevelLocked?: boolean
  isViewingInactiveTrack?: boolean
  onStartLesson: (route: string) => void
  onActivateTrack?: () => void
  onOpenCommandPalette: () => void
}

interface NextRecommendedFocus {
  kind: 'lesson' | 'exam'
  eyebrowUnit: string
  title: string
  route: string
  xpReward: number
  completedExercises: number
  totalExercises: number
  lessonNumber: number
  isResume: boolean
}

const stripUnitPrefix = (title: string): string =>
  title.replace(/^unit\s*\d+\s*[:.\-–—]\s*/i, '').trim() || title

const stripLessonPrefix = (title: string): string =>
  title.replace(/^(?:pelajaran|lesson|node)\s*\d+\s*[:.\-–—]\s*/i, '').trim() || title

/**
 * Editorial warm-surface header inspired by Titik Rehat (/ruas), pairing a 4-stat KPI strip,
 * Ctrl+K quick command trigger, and a high-contrast "Fokus Berikutnya" featured lesson card.
 */
export const CurriculumEditorialHeader = ({
  curriculum = null,
  languageName,
  languageCode,
  selectedLevelCode,
  targetLevelCode = null,
  completedLessonsCount,
  totalLessonsCount,
  overallProgress,
  isLoading = false,
  isFetching = false,
  isGuest = false,
  isLevelLocked = false,
  isViewingInactiveTrack = false,
  onStartLesson,
  onActivateTrack,
  onOpenCommandPalette,
}: CurriculumEditorialHeaderProps) => {
  const { totalUnitsCount, completedUnitsCount, nextFocus } = useMemo(() => {
    if (isLevelLocked || !curriculum?.units?.length) {
      return {
        totalUnitsCount: 0,
        completedUnitsCount: 0,
        nextFocus: null as NextRecommendedFocus | null,
      }
    }

    const units = curriculum.units
    let unitsDone = 0
    let globalCounter = 0
    let matchedCurrent: NextRecommendedFocus | null = null
    let firstUnlockedPending: NextRecommendedFocus | null = null
    let firstUnlockedAny: NextRecommendedFocus | null = null

    const langCode = (curriculum.language?.code || languageCode || '').trim().toLowerCase()
    const levelCode = (curriculum.level?.code || selectedLevelCode).trim()
    const examRoute =
      langCode && levelCode
        ? `/exam/${encodeURIComponent(langCode)}/${encodeURIComponent(levelCode.toLowerCase())}`
        : curriculum.level?.id
          ? `/exam/${encodeURIComponent(curriculum.level.id)}`
          : null

    units.forEach((unit, unitIndex) => {
      const unitNumber = unitIndex + 1
      const cleanUnitTitle = stripUnitPrefix(unit.title)
      const lessons = unit.lessons ?? []

      const isUnitDone =
        lessons.length > 0
          ? lessons.every((l) => l.is_completed)
          : unit.total_lessons > 0 && unit.completed_lessons >= unit.total_lessons
      if (isUnitDone) {
        unitsDone += 1
      }

      lessons.forEach((lesson) => {
        globalCounter += 1
        const cleanLessonTitle = stripLessonPrefix(lesson.title)
        const route =
          unit.unit_type === 'diagnostic_exam' && examRoute
            ? examRoute
            : `/learn/${encodeURIComponent(lesson.slug || lesson.id)}`

        const candidate: NextRecommendedFocus = {
          kind: unit.unit_type === 'diagnostic_exam' ? 'exam' : 'lesson',
          eyebrowUnit: `Unit ${unitNumber} · ${cleanUnitTitle}`,
          title: cleanLessonTitle,
          route,
          xpReward: lesson.xp_reward || 15,
          completedExercises: lesson.completed_exercises ?? 0,
          totalExercises: lesson.total_exercises ?? 0,
          lessonNumber: globalCounter,
          isResume: (lesson.completed_exercises ?? 0) > 0 && !lesson.is_completed,
        }

        if (curriculum.current_lesson_id && lesson.id === curriculum.current_lesson_id && !lesson.is_completed) {
          matchedCurrent = candidate
        }
        if (!firstUnlockedPending && lesson.is_unlocked && !lesson.is_completed) {
          firstUnlockedPending = candidate
        }
        if (!firstUnlockedAny && (lesson.is_unlocked || lesson.is_completed)) {
          firstUnlockedAny = candidate
        }
      })
    })

    const allCompleted =
      totalLessonsCount > 0 && completedLessonsCount >= totalLessonsCount

    let resolvedFocus: NextRecommendedFocus | null = matchedCurrent ?? firstUnlockedPending

    if (!resolvedFocus && allCompleted && examRoute) {
      resolvedFocus = {
        kind: 'exam',
        eyebrowUnit: `Semua Unit Tuntas · Level ${selectedLevelCode}`,
        title: `Ujian Kesiapan ${selectedLevelCode}`,
        route: examRoute,
        xpReward: 50,
        completedExercises: completedLessonsCount,
        totalExercises: totalLessonsCount,
        lessonNumber: globalCounter,
        isResume: false,
      }
    } else if (!resolvedFocus) {
      resolvedFocus = firstUnlockedAny
    }

    return {
      totalUnitsCount: units.length,
      completedUnitsCount: unitsDone,
      nextFocus: resolvedFocus,
    }
  }, [
    completedLessonsCount,
    curriculum,
    isLevelLocked,
    languageCode,
    selectedLevelCode,
    totalLessonsCount,
  ])

  const resolvedLanguageName =
    languageName?.trim() || curriculum?.language?.name?.trim() || 'Bahasa Pilihan'
  const levelDisplayLabel = formatLevelDisplayLabel(curriculum?.level) || selectedLevelCode
  const effectiveTargetLabel = targetLevelCode || levelDisplayLabel || selectedLevelCode
  const hasDistinctGoalTarget = Boolean(
    targetLevelCode && targetLevelCode !== selectedLevelCode.toUpperCase()
  )

  if (isLoading && !curriculum && !isLevelLocked) {
    return (
      <section
        aria-label="Memuat ringkasan kurikulum"
        className="bg-white border-2 border-slate-200/90 rounded-[24px] p-5 sm:p-7 shadow-[0_4px_0_0_#E2E8F0] space-y-5"
      >
        <div className="space-y-2.5">
          <Skeleton variant="pill" className="h-4 w-44" />
          <Skeleton className="h-8 w-64 sm:w-80" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <div className="border-t border-slate-200/80 pt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
        </div>
        <Skeleton className="h-32 rounded-[24px]" />
      </section>
    )
  }

  return (
    <section
      aria-label={`Ringkasan kurikulum ${resolvedLanguageName}`}
      className="bg-white border-2 border-slate-200/90 rounded-[24px] p-5 sm:p-7 shadow-[0_4px_0_0_#E2E8F0] space-y-5"
    >
      {/* ── EYEBROW + EDITORIAL HEADING + QUICK COMMAND TRIGGER ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-brand font-black uppercase tracking-[0.08em] text-blue-600">
              <span className="w-2 h-2 rounded-full bg-blue-600" aria-hidden="true" />
              <span>Kurikulum Terstruktur</span>
            </span>
            <span className="text-slate-300 text-xs" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FAFAF9] border border-slate-200/90 text-[11px] font-brand font-bold text-slate-600">
              {levelDisplayLabel}
            </span>
            {isFetching && Boolean(curriculum) && (
              <span className="inline-flex items-center gap-1 text-[11px] font-brand font-bold text-blue-600">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-blue-200 border-t-blue-600 animate-spin" />
                <span>Menyegarkan...</span>
              </span>
            )}
          </div>

          <h1 className="font-brand font-black text-2xl sm:text-[28px] tracking-tight text-slate-900 leading-tight">
            Peta Belajar Bahasa {resolvedLanguageName}
          </h1>

          <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed max-w-2xl">
            {isLevelLocked
              ? `Level ${selectedLevelCode} membutuhkan akses tambahan. Kamu tetap bisa mencari materi terbuka atau berpindah level di bawah.`
              : isGuest
                ? `Coba materi pembuka level ${selectedLevelCode} secara bertahap dari pemahaman dasar hingga latihan terpadu.`
                : `Ikuti urutan unit ${levelDisplayLabel} secara bertahap untuk membangun penguasaan membaca, menyimak, menulis, dan berbicara.`}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Buka pencarian cepat materi (Ctrl+K)"
          className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#FAFAF9] hover:bg-blue-50/75 border border-slate-200/90 hover:border-blue-300 text-xs font-brand font-bold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <MagnifyingGlass weight="bold" className="w-4 h-4 text-slate-500" />
          <span>Cari Cepat</span>
          <kbd className="px-2 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-500">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* ── HORIZONTAL EDITORIAL DIVIDER ── */}
      <div className="border-t border-slate-200/80" />

      {/* ── 4-STAT KPI STRIP ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-[#FAFAF9] border border-slate-200/85 px-4 py-3 space-y-1">
          <p className="text-[11px] font-brand font-bold uppercase tracking-[0.06em] text-slate-500">
            Unit Selesai
          </p>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="font-brand font-black text-xl sm:text-2xl text-slate-900">
              {isLevelLocked ? '—' : completedUnitsCount}
            </span>
            {!isLevelLocked && totalUnitsCount > 0 && (
              <span className="text-xs font-bold text-slate-500">/ {totalUnitsCount} Unit</span>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAFAF9] border border-slate-200/85 px-4 py-3 space-y-1">
          <p className="text-[11px] font-brand font-bold uppercase tracking-[0.06em] text-slate-500">
            Pelajaran Tuntas
          </p>
          <div className="flex items-baseline justify-between gap-2 tabular-nums">
            <div className="flex items-baseline gap-1">
              <span className="font-brand font-black text-xl sm:text-2xl text-slate-900">
                {isLevelLocked ? '—' : completedLessonsCount}
              </span>
              {!isLevelLocked && totalLessonsCount > 0 && (
                <span className="text-xs font-bold text-slate-500">/ {totalLessonsCount}</span>
              )}
            </div>
            {!isLevelLocked && totalLessonsCount > 0 && (
              <span className="text-[11px] font-brand font-black text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                {overallProgress}%
              </span>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAFAF9] border border-slate-200/85 px-4 py-3 space-y-1">
          <p className="text-[11px] font-brand font-bold uppercase tracking-[0.06em] text-slate-500">
            {hasDistinctGoalTarget ? 'Target Belajar' : 'Level Aktif'}
          </p>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-brand font-black text-xl sm:text-2xl text-slate-900 truncate">
              {effectiveTargetLabel}
            </span>
            {hasDistinctGoalTarget && (
              <span className="text-[11px] font-brand font-bold text-slate-500 truncate">
                Kini {selectedLevelCode}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="group rounded-2xl bg-[#FAFAF9] hover:bg-blue-50/75 border border-slate-200/90 hover:border-blue-300 px-4 py-3 text-left transition-all cursor-pointer flex flex-col justify-between space-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <div className="flex items-center justify-between gap-2 w-full">
            <span className="text-[11px] font-brand font-bold uppercase tracking-[0.06em] text-slate-500 group-hover:text-blue-700">
              Navigasi Cepat
            </span>
            <kbd className="px-2 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-600 group-hover:border-blue-200 group-hover:text-blue-700">
              Ctrl+K
            </kbd>
          </div>
          <div className="inline-flex items-center gap-1.5 font-brand font-black text-sm text-slate-900 group-hover:text-blue-700">
            <MagnifyingGlass weight="bold" className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Cari Materi</span>
          </div>
        </button>
      </div>

      {/* ── FEATURED "FOKUS BERIKUTNYA" CARD ── */}
      {isLevelLocked ? (
        <div className="relative overflow-hidden rounded-[24px] bg-[#0F172A] text-white border border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.5)]">
          <div className="space-y-2 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-brand font-black uppercase tracking-[0.08em] text-amber-300">
              <LockSimple weight="bold" className="w-3.5 h-3.5" />
              <span>Fokus Level {selectedLevelCode}</span>
            </div>
            <h2 className="font-brand font-black text-lg sm:text-xl text-white leading-snug">
              Level {selectedLevelCode} siap dibuka dari paket belajarmu
            </h2>
            <p className="text-xs text-slate-300 font-medium">
              Gunakan pilihan akses di bawah atau buka pencarian cepat untuk menuju fitur latihan lain.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Cari materi yang tersedia lewat Ctrl+K"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-500 text-slate-900 hover:text-white font-brand font-black text-xs transition-colors cursor-pointer shrink-0 self-start sm:self-center"
          >
            <MagnifyingGlass weight="bold" className="w-4 h-4" />
            <span>Cari Materi</span>
          </button>
        </div>
      ) : nextFocus ? (
        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          <button
            type="button"
            onClick={() => {
              if (isViewingInactiveTrack && onActivateTrack) {
                onActivateTrack()
                return
              }
              onStartLesson(nextFocus.route)
            }}
            className="group relative flex-1 min-w-0 overflow-hidden rounded-[24px] bg-[#0F172A] hover:bg-[#162036] text-white border border-slate-800 p-5 sm:p-6 text-left transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.55)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 w-52 h-52 rounded-full bg-blue-500/20 blur-2xl"
            />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/35 text-[11px] font-brand font-black uppercase tracking-[0.08em] text-blue-200">
                    <Sparkle weight="fill" className="w-3 h-3 text-amber-300 shrink-0" />
                    <span>Fokus Berikutnya</span>
                  </span>
                  <span className="text-xs font-brand font-bold text-slate-300 truncate">
                    {nextFocus.eyebrowUnit}
                  </span>
                </div>

                <h2 className="font-brand font-black text-lg sm:text-xl text-white leading-snug line-clamp-2">
                  {nextFocus.title}
                </h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-slate-300">
                  <span className="inline-flex items-center gap-1.5 text-amber-300 tabular-nums">
                    <Lightning weight="fill" className="w-4 h-4 shrink-0" />
                    <span>+{nextFocus.xpReward} XP</span>
                  </span>

                  {nextFocus.kind === 'exam' ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <Certificate weight="fill" className="w-4 h-4 shrink-0" />
                      <span>Evaluasi Kesiapan {selectedLevelCode}</span>
                    </span>
                  ) : nextFocus.totalExercises > 0 ? (
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Target weight="bold" className="w-4 h-4 text-sky-300 shrink-0" />
                      <span>
                        {nextFocus.completedExercises}/{nextFocus.totalExercises} latihan
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <BookOpen weight="bold" className="w-4 h-4 text-sky-300 shrink-0" />
                      <span>Pelajaran #{nextFocus.lessonNumber}</span>
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <CheckCircle weight="fill" className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      {isViewingInactiveTrack
                        ? 'Aktifkan bahasa untuk mulai'
                        : nextFocus.isResume
                          ? 'Lanjutkan sesi'
                          : `${overallProgress}% level ${selectedLevelCode}`}
                    </span>
                  </span>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-white text-slate-900 group-hover:bg-blue-500 group-hover:text-white flex items-center justify-center shrink-0 shadow-md transition-all duration-200 group-hover:scale-105"
              >
                <ArrowUpRight
                  weight="bold"
                  className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </button>
        </div>
      ) : null}
    </section>
  )
}
