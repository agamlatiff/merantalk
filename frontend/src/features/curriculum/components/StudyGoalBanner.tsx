import { useState, type ReactNode } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Briefcase,
  CalendarBlank,
  Certificate,
  CheckCircle,
  Clock,
  Compass,
  GraduationCap,
  PencilSimple,
  Target,
  X,
} from '@phosphor-icons/react'
import { AccessibleModal } from '@/shared/components/ui/AccessibleModal'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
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
  StudyGoalProgressSummary,
  StudyGoalPurpose,
} from '@/features/curriculum/types/curriculum'
import {
  addMonthsIsoDate,
  formatEstimatedDaysLabel,
  formatGoalTargetDateLabel,
  getGoalPurposeOptions,
  getGoalPurposeShortLabel,
  getTodayIsoDate,
} from '@/features/curriculum/utils/studyGoalHelpers'

interface StudyGoalBannerProps {
  languageId: string
  languageCode: string
  languageName: string
  availableLevelCodes: string[]
  isGuest: boolean
  isViewingInactiveTrack: boolean
}

const PURPOSE_ICON_MAP: Record<StudyGoalPurpose, ReactNode> = {
  career_abroad: <Briefcase weight="fill" className="w-4 h-4 shrink-0" />,
  certification: <Certificate weight="fill" className="w-4 h-4 shrink-0" />,
  study_scholarship: <GraduationCap weight="fill" className="w-4 h-4 shrink-0" />,
  daily_fluency: <Compass weight="fill" className="w-4 h-4 shrink-0" />,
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
  isGuest,
  isViewingInactiveTrack,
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
    return <Skeleton className="h-[74px] w-full rounded-2xl border border-slate-200/80" />
  }

  if (!goal) {
    return null
  }

  const purposeOptions = getGoalPurposeOptions(languageCode)
  const minDate = getTodayIsoDate()

  const handleOpenModal = () => {
    triggerHaptic('tap')
    const defaultPurpose: StudyGoalPurpose =
      goal.goal_purpose && goal.goal_purpose.length > 0
        ? (goal.goal_purpose as StudyGoalPurpose)
        : 'certification'
    const fallbackLevel = availableLevelCodes[1] ?? availableLevelCodes[0] ?? 'N5'
    setDraftPurpose(defaultPurpose)
    setDraftLevelCode(goal.target_level_code || fallbackLevel)
    setDraftTargetDate(goal.target_date ?? '')
    setFormError(null)
    setIsModalOpen(true)
  }

  const activePurposeIcon =
    PURPOSE_ICON_MAP[(goal.goal_purpose as StudyGoalPurpose) || 'certification'] ??
    PURPOSE_ICON_MAP.certification

  const isTargetReached = goal.has_goal && goal.remaining_lessons === 0
  const formattedTargetDate = formatGoalTargetDateLabel(goal.target_date)

  return (
    <>
      {!goal.has_goal ? (
        <section
          aria-label="Atur target belajar"
          className="rounded-2xl border-2 border-blue-200/85 bg-gradient-to-r from-blue-50/75 via-white to-sky-50/60 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_3px_0_0_#DBEAFE]"
        >
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-100 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
              <Target weight="fill" className="w-5 h-5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="font-brand font-black text-xs sm:text-sm text-slate-900">
                Pasang Target Belajar {languageName}
              </p>
              <p className="text-xs text-slate-600 font-medium leading-snug">
                Tentukan level tujuan agar Merantalk menghitung sisa materi dan estimasi waktu siap ujianmu.
              </p>
            </div>
          </div>

          <Button3D
            variant="blue"
            size="xs"
            onClick={handleOpenModal}
            icon={<Target weight="bold" className="w-3.5 h-3.5" />}
            className="shrink-0 text-xs px-3.5 py-2"
          >
            Atur Target
          </Button3D>
        </section>
      ) : (
        <section
          aria-label={`Target belajar ${languageName}`}
          className="rounded-2xl border-2 border-slate-200/90 bg-white p-3.5 sm:p-4 space-y-2.5 shadow-[0_3px_0_0_#E2E8F0]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center flex-wrap gap-2 min-w-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-700 text-[11px] font-brand font-black">
                {activePurposeIcon}
                <span>{getGoalPurposeShortLabel(goal.goal_purpose)}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 text-slate-800 text-[11px] font-brand font-black">
                <Target weight="bold" className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  Target{' '}
                  {formatLevelDisplayLabel({
                    code: goal.target_level_code,
                    name: goal.target_level_name,
                    official_exam_name: goal.target_official_exam_name,
                  })}
                </span>
              </span>

              {isTargetReached ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-brand font-black">
                  <CheckCircle weight="fill" className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Target Materi Tercapai</span>
                </span>
              ) : goal.on_track === true ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-brand font-bold">
                  <CheckCircle weight="fill" className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Sesuai Jadwal</span>
                </span>
              ) : goal.on_track === false ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-brand font-bold">
                  <Clock weight="fill" className="w-3.5 h-3.5 text-amber-600" />
                  <span>Saran {goal.recommended_lessons_per_day} pelajaran/hari</span>
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleOpenModal}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] font-brand font-bold text-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <PencilSimple weight="bold" className="w-3.5 h-3.5" />
              <span>Ubah Target</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isTargetReached ? 'bg-emerald-500' : 'bg-blue-600'
                }`}
                style={{ width: `${goal.progress_percent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
              <span className="tabular-nums">
                <strong className="font-brand font-black text-slate-900">
                  {goal.completed_lessons_to_target} dari {goal.total_lessons_to_target} pelajaran
                </strong>{' '}
                menuju {goal.target_level_code} ({goal.progress_percent}%)
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 tabular-nums">
                {isTargetReached ? (
                  <span className="font-brand font-bold text-emerald-700">
                    Seluruh pelajaran target tuntas — lanjutkan ujian kesiapan!
                  </span>
                ) : (
                  <span>
                    Estimasi siap:{' '}
                    <strong className="font-brand font-black text-slate-900">
                      {formatEstimatedDaysLabel(goal.estimated_days_to_ready)}
                    </strong>
                  </span>
                )}

                {formattedTargetDate && (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <CalendarBlank weight="bold" className="w-3.5 h-3.5 text-slate-400" />
                    <span>Batas: {formattedTargetDate}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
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
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setDraftLevelCode(code)}
                    className={`px-3 py-1.5 rounded-xl border-2 text-xs font-brand font-black transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-700 shadow-[0_2px_0_0_#1D4ED8]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    {code}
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
