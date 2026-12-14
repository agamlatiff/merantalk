import { useState, useRef } from 'react'
import { useIsMutating } from '@tanstack/react-query'
import { Check, X, RocketLaunch, Translate, LockSimple } from '@phosphor-icons/react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button3D } from '@/shared/components/ui/Button3D'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { Progress } from '@/components/ui/progress'
import { SWITCH_LANGUAGE_MUTATION_KEY } from '@/shared/constants/queryKeys'
import { triggerHaptic } from '@/shared/utils/haptics'
import type { CareerTrackOption } from '@/features/curriculum/types/curriculum'
import { useCurriculumSwitcherModal } from '@/features/curriculum/hooks/useCurriculumSwitcherModal'
import { LanguageFlagIllustration } from '@/features/onboarding/components/illustrations/FlagIllustrations'
import { getLanguageCatalogMeta } from '@/shared/constants/languageCatalog'
import { MERA_MASCOT_IMAGES } from '@/shared/assets/meraMascots'

const TRACK_CARD_ACCENTS: Record<string, { borderBar: string; pill: string }> = {
  ja: { borderBar: 'bg-rose-500', pill: 'bg-rose-50 text-rose-700 border-rose-200/90' },
  'en-us': { borderBar: 'bg-blue-600', pill: 'bg-blue-50 text-blue-700 border-blue-200/90' },
  'en-gb': { borderBar: 'bg-indigo-600', pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/90' },
  de: { borderBar: 'bg-amber-500', pill: 'bg-amber-50 text-amber-800 border-amber-200/90' },
  zh: { borderBar: 'bg-red-500', pill: 'bg-red-50 text-red-700 border-red-200/90' },
  fr: { borderBar: 'bg-sky-600', pill: 'bg-sky-50 text-sky-700 border-sky-200/90' },
}

export interface TrackSwitcherModalProps {
  isOpen: boolean
  onClose: () => void
  currentTrack: string
  onSelectTrack: (trackIdOrSlug: string) => void | Promise<boolean | void>
  trackProgressMap?: Record<string, { completed: number; total: number }>
}

interface TrackSwitcherDialogProps extends Omit<TrackSwitcherModalProps, 'isOpen'> {
  trackOptions: CareerTrackOption[]
  isLoading: boolean
}

const TrackSwitcherDialog = ({
  onClose,
  currentTrack,
  onSelectTrack,
  trackProgressMap,
  trackOptions,
  isLoading,
}: TrackSwitcherDialogProps) => {
  const [selectedTrack, setSelectedTrack] = useState<string>(currentTrack)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const isMutatingLanguage = useIsMutating({ mutationKey: SWITCH_LANGUAGE_MUTATION_KEY }) > 0
  const isBusy = isSubmitting || isMutatingLanguage

  const handleConfirm = async () => {
    if (isBusy || submittingRef.current) return
    triggerHaptic('success')
    const selectedOption = trackOptions.find(
      (t) => t.slug === selectedTrack || t.id === selectedTrack
    )
    const targetIdentifier = selectedOption ? selectedOption.id : selectedTrack
    const shouldActivatePreview = Boolean(selectedOption && !selectedOption.isActive)
    if (targetIdentifier && (targetIdentifier !== currentTrack || shouldActivatePreview)) {
      submittingRef.current = true
      setIsSubmitting(true)
      try {
        const result = await onSelectTrack(targetIdentifier)
        if (result !== false) {
          onClose()
        }
      } finally {
        submittingRef.current = false
        setIsSubmitting(false)
      }
      return
    }
    onClose()
  }

  const enrolledLanguages = trackOptions.filter((t) => t.isEnrolled !== false)
  const catalogLanguages = trackOptions.filter((t) => t.isEnrolled === false)

  const renderTrackCard = (track: CareerTrackOption) => {
    const isUnenrolled = track.isEnrolled === false
    const isCurrent = track.slug === currentTrack || track.id === currentTrack
    const isSelected = track.slug === selectedTrack || track.id === selectedTrack
    const stats = trackProgressMap?.[track.slug] || trackProgressMap?.[track.id]
    const completed = stats?.completed ?? 0
    const total = stats?.total ?? 0
    const percent = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0
    const langMeta = getLanguageCatalogMeta(track.languageCode, track.title)
    const accent = TRACK_CARD_ACCENTS[(track.languageCode ?? '').toLowerCase()] ?? {
      borderBar: 'bg-blue-500',
      pill: 'bg-slate-100 text-slate-700 border-slate-200/90',
    }

    return (
      <button
        key={track.id}
        type="button"
        disabled={isBusy}
        aria-pressed={isSelected}
        onClick={() => {
          triggerHaptic('tap')
          setSelectedTrack(track.id)
        }}
        className={`group relative overflow-hidden text-left rounded-2xl p-4 border-2 border-b-[3px] transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-65 flex flex-col justify-between gap-3 ${
          isSelected
            ? 'bg-gradient-to-br from-blue-50/90 via-white to-sky-50/70 border-[#2563EB] border-b-[#1D4ED8] shadow-[0_6px_16px_rgba(37,99,235,0.12)] -translate-y-0.5'
            : isUnenrolled
              ? 'bg-slate-50/75 enabled:hover:bg-white border-slate-200/90 border-b-slate-300 enabled:hover:border-blue-300'
              : 'bg-white enabled:hover:bg-slate-50/80 border-slate-200/90 border-b-slate-300 enabled:hover:border-blue-300'
        }`}
      >
        <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${accent.borderBar}`} />

        <div className="flex items-start justify-between gap-2 w-full pt-0.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-13 h-9 rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/10 bg-slate-100 shrink-0 group-hover:scale-105 transition-transform">
              <LanguageFlagIllustration
                code={track.languageCode}
                fullBleed
                className="w-full h-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-slate-900/10"
              />
            </div>

            <span
              className={`px-2 py-0.5 rounded-lg border text-[10px] font-brand font-black tracking-tight whitespace-nowrap ${accent.pill}`}
            >
              {langMeta.examShort}
            </span>
          </div>

          {isSelected ? (
            <span className="bg-emerald-100 border border-emerald-200 text-emerald-700 font-brand font-black text-[11px] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0">
              <Check weight="bold" className="w-3 h-3" />
              <span>{isCurrent ? 'Aktif' : 'Dipilih'}</span>
            </span>
          ) : isUnenrolled ? (
            <span className="bg-white border border-slate-200 text-slate-600 font-brand font-bold text-[10px] px-2 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0">
              <LockSimple weight="bold" className="w-2.5 h-2.5 text-blue-600" />
              <span>Daftar</span>
            </span>
          ) : null}
        </div>

        <div className="min-w-0 w-full">
          <h4 className="font-brand font-black text-base text-slate-900 truncate">
            {track.title}
          </h4>
          <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
            {track.subtitle}
          </p>
        </div>

        {total > 0 && (
          <div className="w-full space-y-1.5 pt-1">
            <Progress
              value={percent}
              className="h-2 w-full border border-slate-200/60 bg-slate-100"
              indicatorClassName={isSelected ? 'bg-[#2563EB] from-[#2563EB] to-[#2563EB]' : 'bg-slate-300 from-slate-300 to-slate-300'}
            />
            <div className="text-[11px] font-semibold text-slate-500">
              {completed}/{total} Lesson ({percent}%)
            </div>
          </div>
        )}
      </button>
    )
  }

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => {
        if (!open && !isBusy) onClose()
      }}
    >
      <DialogPortal>
        <DialogOverlay className="bg-slate-900/60 backdrop-blur-xs" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onEscapeKeyDown={(e) => {
            if (isBusy) e.preventDefault()
          }}
          onPointerDownOutside={(e) => {
            if (isBusy) e.preventDefault()
          }}
          onInteractOutside={(e) => {
            if (isBusy) e.preventDefault()
          }}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl border-2 border-slate-200/90 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col select-none focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          {/* Header */}
          <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-gradient-to-r from-sky-50/70 via-white to-blue-50/50 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-blue-200/80 shadow-xs flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                <img
                  src={MERA_MASCOT_IMAGES.explorer}
                  alt="Mera Penjelajah Bahasa"
                  className="w-full h-full object-contain select-none"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Translate weight="bold" className="w-4 h-4 text-blue-600 shrink-0" />
                  <DialogTitle className="font-brand font-black text-base sm:text-lg text-slate-900">
                    Ganti Bahasa
                  </DialogTitle>
                </div>
                <DialogDescription className="text-xs sm:text-sm text-slate-500 font-medium">
                  Progres tiap bahasa tersimpan terpisah.
                </DialogDescription>
              </div>
            </div>

            <button
              type="button"
              disabled={isBusy}
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] rounded-full bg-slate-100 enabled:hover:bg-slate-200 enabled:active:scale-95 text-slate-500 enabled:hover:text-slate-800 flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Tutup popup ganti bahasa"
            >
              <X weight="bold" className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5 flex-1 overflow-y-auto custom-scrollbar">
            {isLoading && enrolledLanguages.length === 0 ? (
              <div
                role="status"
                aria-label="Memuat daftar bahasa"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl p-4 border-2 border-slate-200/90 bg-white flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <Skeleton tone="soft" className="w-14 h-10 rounded-xl border border-slate-200/80" />
                      <Skeleton tone={idx === 0 ? 'emerald' : 'soft'} variant="pill" className="h-5 w-16" />
                    </div>
                    <div className="space-y-1.5">
                      <Skeleton className="h-5 w-32 rounded-lg" />
                      <Skeleton tone="soft" className="h-3.5 w-40 rounded-md" />
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <Skeleton tone={idx === 0 ? 'blue' : 'soft'} variant="pill" className="h-2 w-full" />
                      <Skeleton tone="soft" className="h-3 w-28 rounded-md" />
                    </div>
                  </div>
                ))}
              </div>
            ) : enrolledLanguages.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-6">
                Belum ada bahasa terdaftar yang ditemukan.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {enrolledLanguages.map(renderTrackCard)}
              </div>
            )}

            {catalogLanguages.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-brand font-black uppercase tracking-wider text-slate-500 block">
                  Bahasa Lainnya
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {catalogLanguages.map(renderTrackCard)}
                </div>
              </div>
            )}

            {!isLoading && catalogLanguages.length === 0 && enrolledLanguages.length <= 1 && (
              <p className="text-xs text-slate-500 text-center pt-2 border-t border-slate-100">
                Bahasa destinasi tambahan sedang disiapkan dan akan segera hadir.
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end shrink-0">
            <Button3D
              variant="blue"
              size="md"
              loading={isBusy}
              loadingText="Mengganti Bahasa..."
              disabled={isBusy || (isLoading && enrolledLanguages.length === 0)}
              icon={<RocketLaunch weight="bold" className="w-4 h-4" />}
              onClick={() => void handleConfirm()}
              className="w-full sm:w-auto text-sm px-6 py-2.5 font-brand font-black"
            >
              Mulai Belajar
            </Button3D>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}

/** Language Switcher Modal for enrolled target languages (shown only when 2+ languages exist). */
export const TrackSwitcherModal = ({
  isOpen,
  onClose,
  currentTrack,
  onSelectTrack,
  trackProgressMap,
}: TrackSwitcherModalProps) => {
  const { trackOptions: languageOptions, isLoading } = useCurriculumSwitcherModal({
    enabled: isOpen,
    onSelectTrack,
    onClose,
  })

  if (!isOpen) {
    return null
  }

  return (
    <TrackSwitcherDialog
      key={`language-${currentTrack}`}
      onClose={onClose}
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      trackProgressMap={trackProgressMap}
      trackOptions={languageOptions}
      isLoading={isLoading}
    />
  )
}
