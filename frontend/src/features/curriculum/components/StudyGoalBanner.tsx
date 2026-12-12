import { useState, type ReactNode } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Briefcase,
  Certificate,
  Compass,
  GraduationCap,
  PencilSimple,
  Target,
  X,
} from '@phosphor-icons/react'
import { AccessibleModal } from '@/shared/components/ui/AccessibleModal'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { StickerIcon, type StickerArtKind } from '@/shared/components/ui/StickerArt'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  getLanguageEnrollmentsQueryKey,
  getStudyGoalQueryKey,
} from '@/shared/constants/queryKeys'
import { formatLevelDisplayLabel } from '@/shared/constants/languageCatalog'
import { extractApiErrorMessage } from '@/shared/services/api'
import { triggerHaptic } from '@/shared/utils/haptics'
import { useAuthStore } from '@/features/auth/store/authStore'
import { languageService } from '@/features/curriculum/services/languageService'
import type {
  ProficiencyLevel,
  StudyGoalProgressSummary,
  StudyGoalPurpose,
} from '@/features/curriculum/types/curriculum'
import {
  addMonthsIsoDate,
  formatEstimatedDaysLabel,
  formatGoalTargetDateLabel,
  getGoalPurposeOptions,
  getTodayIsoDate,
} from '@/features/curriculum/utils/studyGoalHelpers'

interface StudyGoalBannerProps {
  languageId: string
  languageCode: string
  languageName: string
  availableLevelCodes: string[]
  availableLevels?: ProficiencyLevel[]
  isGuest: boolean
  isViewingInactiveTrack: boolean
  variant?: 'banner' | 'compact' | 'icon'
}

const PURPOSE_ICON_MAP: Record<StudyGoalPurpose, ReactNode> = {
  career_abroad: <Briefcase weight="fill" className="w-4 h-4 shrink-0" />,
  certification: <Certificate weight="fill" className="w-4 h-4 shrink-0" />,
  study_scholarship: <GraduationCap weight="fill" className="w-4 h-4 shrink-0" />,
  daily_fluency: <Compass weight="fill" className="w-4 h-4 shrink-0" />,
}

const PURPOSE_STICKER_MAP: Record<StudyGoalPurpose, StickerArtKind> = {
  career_abroad: 'briefcase',
  certification: 'certificate',
  study_scholarship: 'campus-cap',
  daily_fluency: 'speech',
}

/**
 * Displays the learner's active language goal, completion progress toward the target
 * certification tier, and readiness time estimate, plus an inline goal editor modal.
 */
export const StudyGoalBanner = ({
  languageId,
  languageCode,
  languageName,
  availableLevelCodes,
  availableLevels,
  isGuest,
  isViewingInactiveTrack,
  variant = 'banner',
}: StudyGoalBannerProps) => {
  const queryClient = useQueryClient()
  const userId = useAuthStore((s) => s.user?.id ?? 'anonymous')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [draftPurpose, setDraftPurpose] = useState<StudyGoalPurpose>('certification')
  const [draftLevelCode, setDraftLevelCode] = useState('')
  const [draftTargetDate, setDraftTargetDate] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const enabled = !isGuest && !isViewingInactiveTrack && Boolean(languageId)

  const { data: goal, isLoading } = useQuery<StudyGoalProgressSummary>({
    queryKey: getStudyGoalQueryKey(userId, languageId),
    queryFn: ({ signal }) => languageService.getStudyGoal(languageId, { signal }),
    enabled,
    staleTime: 1000 * 60,
    retry: false,
  })

  const saveGoalMutation = useMutation({
    mutationFn: () =>
      languageService.updateStudyGoal({
        language_id: languageId,
        goal_purpose: draftPurpose,
        target_level_code: draftLevelCode,
        target_date: draftTargetDate.trim() || null,
      }),
    onSuccess: (updatedSummary) => {
      queryClient.setQueryData(getStudyGoalQueryKey(userId, languageId), updatedSummary)
      void queryClient.invalidateQueries({ queryKey: getLanguageEnrollmentsQueryKey(userId) })
      triggerHaptic('success')
      setFormError(null)
      setIsModalOpen(false)
    },
    onError: (err) => {
      triggerHaptic('error')
      setFormError(extractApiErrorMessage(err, 'Gagal menyimpan target belajar.'))
    },
  })

  if (!enabled) {
    return null
  }

  if (isLoading && !goal) {
    if (variant === 'icon') {
      return <Skeleton tone="blue" className="h-8 w-8 rounded-xl shrink-0" />
    }
    if (variant === 'compact') {
      return <Skeleton tone="blue" className="h-9 w-36 rounded-xl shrink-0" />
    }
    return (
      <div
        role="status"
        aria-label="Memuat target belajar"
        className="rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <Skeleton tone="blue" className="w-4 h-4 rounded-md shrink-0" />
          <Skeleton className="h-4 w-36 rounded-md" />
          <Skeleton tone="soft" className="h-3.5 w-32 rounded-md hidden sm:block" />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Skeleton tone="emerald" variant="pill" className="h-6 w-24" />
          <Skeleton tone="blue" className="h-7 w-22 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!goal) {
    return null
  }

  const purposeOptions = getGoalPurposeOptions(languageCode)
  const minDate = getTodayIsoDate()
  const levelHasContentMap = new Map<string, boolean>()
  for (const lvl of availableLevels ?? []) {
    if (typeof lvl.has_content === 'boolean') {
      levelHasContentMap.set(lvl.code.trim().toUpperCase(), lvl.has_content)
    }
  }
  const hasContentForCode = (code: string): boolean =>
    levelHasContentMap.get(code.trim().toUpperCase()) ?? true
  const readyLevelCodes = availableLevelCodes.filter(hasContentForCode)

  const handleOpenModal = () => {
    triggerHaptic('tap')
    const defaultPurpose: StudyGoalPurpose =
      goal.goal_purpose && goal.goal_purpose.length > 0
        ? (goal.goal_purpose as StudyGoalPurpose)
        : 'certification'
    const fallbackLevel =
      readyLevelCodes[1] ?? readyLevelCodes[0] ?? availableLevelCodes[0] ?? 'N5'
    setDraftPurpose(defaultPurpose)
    setDraftLevelCode(
      goal.target_level_code && hasContentForCode(goal.target_level_code)
        ? goal.target_level_code
        : fallbackLevel
    )
    setDraftTargetDate(goal.target_date ?? '')
    setFormError(null)
    setIsModalOpen(true)
  }

  const activePurposeKey = (goal.goal_purpose as StudyGoalPurpose) || 'certification'
  const activePurposeIcon =
    PURPOSE_ICON_MAP[activePurposeKey] ?? PURPOSE_ICON_MAP.certification
  const activePurposeSticker =
    PURPOSE_STICKER_MAP[activePurposeKey] ?? 'star-target'

  const isTargetReached = goal.has_goal && goal.remaining_lessons === 0
  const formattedTargetDate = formatGoalTargetDateLabel(goal.target_date)
  const targetShortLabel = goal.target_level_code
    ? `Target ${goal.target_level_code}`
    : formatLevelDisplayLabel({
        code: goal.target_level_code,
        name: goal.target_level_name,
        official_exam_name: goal.target_official_exam_name,
      })

  return (
    <>
      {variant === 'icon' ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={handleOpenModal}
              aria-label={
                !goal.has_goal
                  ? `Pasang target belajar ${languageName}`
                  : `Ubah target ${targetShortLabel} ${languageName}`
              }
              className={`group relative inline-flex items-center justify-center gap-1.5 h-8 px-2 sm:px-0 sm:w-8 rounded-xl border border-b-[2px] active:translate-y-0.5 active:border-b text-xs font-brand font-black transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                !goal.has_goal
                  ? 'bg-gradient-to-b from-sky-50 to-blue-50/90 hover:from-blue-50 hover:to-blue-100/80 border-blue-200/90 border-b-blue-300 text-blue-900'
                  : isTargetReached
                    ? 'bg-gradient-to-b from-emerald-50 to-teal-50/85 hover:from-emerald-100/80 border-emerald-200/90 border-b-emerald-300 text-emerald-950'
                    : 'bg-gradient-to-b from-sky-50 to-blue-50/90 hover:from-blue-50 hover:to-blue-100/80 border-blue-200/90 border-b-blue-300 text-blue-950'
              }`}
            >
              <StickerIcon
                kind={goal.has_goal ? activePurposeSticker : 'star-target'}
                size={20}
                shadow={false}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="sm:hidden text-[11px] font-brand font-black whitespace-nowrap">
                {goal.has_goal ? targetShortLabel : 'Target'}
              </span>
              {goal.has_goal && (
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white ${
                    isTargetReached ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}
                />
              )}
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {!goal.has_goal ? (
              <div className="space-y-0.5 text-left">
                <p className="font-brand font-black text-[11px] text-white">Pasang Target Belajar</p>
                <p className="text-[10px] font-medium text-slate-300">
                  Cek estimasi kesiapan ujian {languageName}
                </p>
              </div>
            ) : (
              <div className="space-y-0.5 text-left">
                <p className="font-brand font-black text-[11px] text-white">
                  {targetShortLabel} • {isTargetReached ? 'Tercapai' : `${goal.progress_percent}%`}
                </p>
                <p className="text-[10px] font-medium text-slate-300">
                  {goal.completed_lessons_to_target}/{goal.total_lessons_to_target} pelajaran
                  {!isTargetReached
                    ? ` • ${formatEstimatedDaysLabel(goal.estimated_days_to_ready)}`
                    : ''}
                  {formattedTargetDate ? ` • ${formattedTargetDate}` : ''}
                </p>
              </div>
            )}
          </TooltipContent>
        </Tooltip>
      ) : variant === 'compact' ? (
        !goal.has_goal ? (
          <button
            type="button"
            onClick={handleOpenModal}
            aria-label={`Pasang target belajar ${languageName}`}
            title="Pasang target belajar & cek estimasi tanggal siap ujianmu"
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-b from-sky-50 to-blue-50/90 hover:from-blue-50 hover:to-blue-100/80 border-2 border-blue-200/90 border-b-[3px] border-b-blue-300 active:translate-y-0.5 active:border-b-2 text-xs font-brand font-black text-blue-900 transition-all cursor-pointer shrink-0"
          >
            <StickerIcon
              kind="star-target"
              size={22}
              shadow={false}
              className="group-hover:scale-110 transition-transform"
            />
            <span>Pasang Target</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleOpenModal}
            aria-label={`Ubah target ${targetShortLabel} ${languageName}`}
            title={`${targetShortLabel} • ${goal.completed_lessons_to_target}/${goal.total_lessons_to_target} pelajaran (${goal.progress_percent}%)${formattedTargetDate ? ` • ${formattedTargetDate}` : ''}`}
            className={`group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 border-b-[3px] active:translate-y-0.5 active:border-b-2 text-xs font-brand font-black transition-all cursor-pointer shrink-0 ${
              isTargetReached
                ? 'bg-gradient-to-b from-emerald-50 to-teal-50/80 hover:from-emerald-100/80 border-emerald-200/90 border-b-emerald-300 text-emerald-950'
                : 'bg-gradient-to-b from-sky-50 to-blue-50/85 hover:from-blue-50 hover:to-blue-100/80 border-blue-200/90 border-b-blue-300 text-blue-950'
            }`}
          >
            <StickerIcon
              kind={activePurposeSticker}
              size={22}
              shadow={false}
              className="group-hover:scale-110 transition-transform"
            />
            <span className="whitespace-nowrap">{targetShortLabel}</span>
            <span
              className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-black tabular-nums ${
                isTargetReached
                  ? 'bg-emerald-200/70 text-emerald-900'
                  : 'bg-white/90 text-blue-700 border border-blue-200/80'
              }`}
            >
              {isTargetReached
                ? 'Tercapai'
                : `${goal.progress_percent}% · ${formatEstimatedDaysLabel(goal.estimated_days_to_ready)}`}
            </span>
            <PencilSimple
              weight="bold"
              className="w-3 h-3 opacity-60 group-hover:opacity-100 shrink-0"
              aria-hidden="true"
            />
          </button>
        )
      ) : !goal.has_goal ? (
        <section
          aria-label="Atur target belajar"
          className="rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Target weight="duotone" className="w-4 h-4 text-blue-600 shrink-0" />
            <p className="text-xs font-medium text-slate-600 min-w-0">
              <strong className="font-brand font-bold text-slate-900">
                Pasang target {languageName}
              </strong>{' '}
              <span className="hidden sm:inline">
                — hitung estimasi waktu siap ujianmu.
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-brand font-bold text-blue-700 transition-colors cursor-pointer shrink-0"
          >
            <Target weight="bold" className="w-3.5 h-3.5" />
            <span>Atur Target</span>
          </button>
        </section>
      ) : (
        <section
          aria-label={`Target belajar ${languageName}`}
          className="rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-brand font-bold text-slate-900 shrink-0">
              <span className="text-blue-600">{activePurposeIcon}</span>
              <span>
                Target{' '}
                {formatLevelDisplayLabel({
                  code: goal.target_level_code,
                  name: goal.target_level_name,
                  official_exam_name: goal.target_official_exam_name,
                })}
              </span>
            </span>

            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>

            <span className="font-medium tabular-nums">
              {goal.completed_lessons_to_target}/{goal.total_lessons_to_target} pelajaran (
              {goal.progress_percent}%)
            </span>

            {isTargetReached ? (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-brand font-bold text-emerald-700">
                  Target tercapai
                </span>
              </>
            ) : (
              <>
                {goal.on_track === false && goal.recommended_lessons_per_day > 0 && (
                  <>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-amber-700 tabular-nums">
                      Saran {goal.recommended_lessons_per_day}/hari
                    </span>
                  </>
                )}
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">
                  Est. {formatEstimatedDaysLabel(goal.estimated_days_to_ready)}
                </span>
              </>
            )}

            {formattedTargetDate && (
              <>
                <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline text-slate-500 tabular-nums">
                  {formattedTargetDate}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-slate-100 text-xs font-brand font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
          >
            <PencilSimple weight="bold" className="w-3.5 h-3.5" />
            <span>Ubah</span>
          </button>
        </section>
      )}

      {/* Goal Configuration Modal */}
      <AccessibleModal
        isOpen={isModalOpen}
        onClose={() => {
          if (!saveGoalMutation.isPending) setIsModalOpen(false)
        }}
        disableClose={saveGoalMutation.isPending}
        ariaLabel={`Atur target belajar ${languageName}`}
      >
        <div className="w-full max-w-lg rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="font-brand font-black text-base sm:text-lg text-slate-900">
                Target Belajar {languageName}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Sesuaikan arah belajar dan level akhir yang ingin kamu kuasai.
              </p>
            </div>
            <button
              type="button"
              disabled={saveGoalMutation.isPending}
              onClick={() => setIsModalOpen(false)}
              aria-label="Tutup pengaturan target belajar"
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer disabled:opacity-50"
            >
              <X weight="bold" className="w-4 h-4" />
            </button>
          </div>

          {/* Step 1: Purpose */}
          <div className="space-y-2">
            <span className="block text-xs font-brand font-black text-slate-800">
              1. Tujuan Utama
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {purposeOptions.map((opt) => {
                const isSelected = draftPurpose === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDraftPurpose(opt.value)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/75 shadow-[0_2px_0_0_#DBEAFE]'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-brand font-black text-xs text-slate-900">
                      <span className={isSelected ? 'text-blue-600' : 'text-slate-500'}>
                        {PURPOSE_ICON_MAP[opt.value]}
                      </span>
                      <span>{opt.label}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{opt.description}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: Target Level */}
          <div className="space-y-2">
            <span className="block text-xs font-brand font-black text-slate-800">
              2. Level Target {languageName}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {availableLevelCodes.map((code) => {
                const isSelected = draftLevelCode === code
                const isReady = hasContentForCode(code)
                return (
                  <button
                    key={code}
                    type="button"
                    disabled={!isReady}
                    title={isReady ? `Target ${code}` : `${code} segera hadir`}
                    onClick={() => {
                      if (isReady) setDraftLevelCode(code)
                    }}
                    className={`px-3 py-1.5 rounded-xl border-2 text-xs font-brand font-black transition-all ${
                      !isReady
                        ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                        : isSelected
                          ? 'bg-blue-600 text-white border-blue-700 shadow-[0_2px_0_0_#1D4ED8] cursor-pointer'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 cursor-pointer'
                    }`}
                  >
                    <span>{code}</span>
                    {!isReady && (
                      <span className="ml-1 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                        Segera
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 3: Optional Target Date */}
          <div className="space-y-2">
            <label
              htmlFor="study-goal-target-date"
              className="block text-xs font-brand font-black text-slate-800"
            >
              3. Batas Waktu Target (Opsional)
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { label: '+1 Bulan', months: 1 },
                { label: '+3 Bulan', months: 3 },
                { label: '+6 Bulan', months: 6 },
              ].map((preset) => {
                const presetDate = addMonthsIsoDate(preset.months)
                const isPresetActive = draftTargetDate === presetDate
                return (
                  <button
                    key={preset.months}
                    type="button"
                    onClick={() => setDraftTargetDate(presetDate)}
                    className={`px-2.5 py-1 rounded-xl border text-[11px] font-brand font-bold transition-colors cursor-pointer ${
                      isPresetActive
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
              {draftTargetDate && (
                <button
                  type="button"
                  onClick={() => setDraftTargetDate('')}
                  className="px-2.5 py-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-brand font-bold text-slate-500 cursor-pointer"
                >
                  Hapus Tanggal
                </button>
              )}
            </div>
            <input
              id="study-goal-target-date"
              type="date"
              min={minDate}
              value={draftTargetDate}
              onChange={(e) => setDraftTargetDate(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          {formError && (
            <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button3D
              variant="white"
              size="sm"
              disabled={saveGoalMutation.isPending}
              onClick={() => setIsModalOpen(false)}
              className="text-xs px-4"
            >
              Batal
            </Button3D>
            <Button3D
              variant="blue"
              size="sm"
              loading={saveGoalMutation.isPending}
              loadingText="Menyimpan..."
              onClick={() => saveGoalMutation.mutate()}
              className="text-xs px-5"
            >
              Simpan Target
            </Button3D>
          </div>
        </div>
      </AccessibleModal>
    </>
  )
}
