import { useEffect, useMemo, useState, type FC } from 'react'
import { ArrowUp, CaretDown, Crosshair, ListNumbers, MagnifyingGlass } from '@phosphor-icons/react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { CurriculumResponse } from "@/features/curriculum/types/curriculum"
import { useCurriculumMapView } from "@/features/curriculum/hooks/useCurriculumMapView"
import { MAP_STAGE_TOKENS } from "@/features/curriculum/tokens/curriculumTokens"
import type { GuestLoginPromptReason } from '@/features/auth/components/GuestLoginPromptModal'
import { Skeleton } from '@/shared/components/ui/Skeleton'
import { StickerIcon } from '@/shared/components/ui/StickerArt'
import { CurriculumNodeDetailModal } from './CurriculumNodeDetailModal'
import { CurriculumMapUnitSection } from './CurriculumMapUnitSection'

export interface CurriculumMapViewProps {
  className?: string
  curriculum?: CurriculumResponse | null
  isLoading?: boolean
  isFetching?: boolean
  hasError?: boolean
  isGuest?: boolean
  isViewingInactiveTrack?: boolean
  isActivatingTrack?: boolean
  onActivateTrack?: () => void
  onStartLesson?: (route: string) => void
  onOpenGuestUnlock?: (reason: GuestLoginPromptReason) => void
  onOpenCommandPalette?: () => void
}

interface UnitSummary {
  doneCount: number
  totalCount: number
  isAllCompleted: boolean
  hasActivePart: boolean
  isUnlocked: boolean
}

const computeInitialVisibleCount = (totalUnits: number, activeUnitIndex: number): number =>
  Math.max(5, Math.min(totalUnits, activeUnitIndex >= 0 ? activeUnitIndex + 2 : 5))

/**
 * CurriculumMapView
 * Interactive Merantalk 3D Serpentine Path view powered directly by backend CurriculumResponse.
 */
export const CurriculumMapView: FC<CurriculumMapViewProps> = ({
  className = '',
  curriculum = null,
  isLoading = false,
  isFetching = false,
  hasError = false,
  isGuest = false,
  isViewingInactiveTrack = false,
  isActivatingTrack = false,
  onActivateTrack,
  onStartLesson,
  onOpenGuestUnlock,
  onOpenCommandPalette,
}) => {
  const {
    units,
    activeModalNode,
    handleNodeClick,
    handleCloseModal,
  } = useCurriculumMapView({ curriculum, isGuest })

  const {
    unitSummaryById,
    unitIndexByNumber,
    activeUnit,
    activeUnitIndex,
    totalCompletedParts,
    totalAllParts,
  } = useMemo(() => {
    const summaryMap = new Map<string, UnitSummary>()
    const indexByNumberMap = new Map<number, number>()
    let firstActiveIndex = -1
    let lastUnlockedIndex = -1
    let totalDone = 0
    let totalParts = 0

    for (let i = 0; i < units.length; i++) {
      const unit = units[i]
      if (!indexByNumberMap.has(unit.unitNumber)) {
        indexByNumberMap.set(unit.unitNumber, i)
      }

      let doneCount = 0
      let hasActivePart = false
      let isUnlocked = false

      for (const part of unit.parts) {
        if (part.status === 'completed') {
          doneCount += 1
        } else if (part.status === 'active') {
          hasActivePart = true
        }
        if (part.status !== 'locked') {
          isUnlocked = true
        }
      }

      const totalCount = unit.parts.length
      totalDone += doneCount
      totalParts += totalCount
      const isAllCompleted = totalCount > 0 && doneCount === totalCount

      summaryMap.set(unit.id, {
        doneCount,
        totalCount,
        isAllCompleted,
        hasActivePart,
        isUnlocked,
      })

      if (firstActiveIndex === -1 && hasActivePart) {
        firstActiveIndex = i
      }
      if (isUnlocked) {
        lastUnlockedIndex = i
      }
    }

    const resolvedActiveIndex =
      firstActiveIndex >= 0
        ? firstActiveIndex
        : lastUnlockedIndex >= 0
          ? lastUnlockedIndex
          : units.length > 0
            ? 0
            : -1

    return {
      unitSummaryById: summaryMap,
      unitIndexByNumber: indexByNumberMap,
      activeUnit: resolvedActiveIndex >= 0 ? units[resolvedActiveIndex] : null,
      activeUnitIndex: resolvedActiveIndex,
      totalCompletedParts: totalDone,
      totalAllParts: totalParts,
    }
  }, [units])

  // Render-time reset whenever curriculum language/level/unit count changes (React 19 safe, no setState in useEffect)
  const batchResetKey = `${curriculum?.language?.code ?? ''}:${curriculum?.level?.code ?? ''}:${units.length}`
  const [prevBatchKey, setPrevBatchKey] = useState(batchResetKey)
  const [visibleCount, setVisibleCount] = useState(() =>
    computeInitialVisibleCount(units.length, activeUnitIndex)
  )

  if (prevBatchKey !== batchResetKey) {
    setPrevBatchKey(batchResetKey)
    setVisibleCount(computeInitialVisibleCount(units.length, activeUnitIndex))
  }

  const effectiveVisibleCount = Math.min(visibleCount, units.length)
  const visibleUnits = useMemo(
    () => units.slice(0, effectiveVisibleCount),
    [units, effectiveVisibleCount]
  )

  const [showFloatingNav, setShowFloatingNav] = useState(false)
  const [isQuickJumpOpen, setIsQuickJumpOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleScroll = () => {
      const shouldShow = window.scrollY > 300
      setShowFloatingNav(shouldShow)
      if (!shouldShow) {
        setIsQuickJumpOpen(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToUnit = (unitNumber: number) => {
    if (typeof document === 'undefined') return
    const targetIndex = unitIndexByNumber.get(unitNumber) ?? -1
    if (targetIndex >= effectiveVisibleCount) {
      setVisibleCount(targetIndex + 1)
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const target = document.getElementById(`unit-section-${unitNumber}`)
          target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
      })
      return
    }
    const target = document.getElementById(`unit-section-${unitNumber}`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollToActiveLesson = () => {
    if (typeof document === 'undefined') return
    const activeEl = document.querySelector('[data-tour="active-lesson-node"]')
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (activeUnit) {
      scrollToUnit(activeUnit.unitNumber)
    }
  }

  const scrollToTop = () => {
    if (typeof window === 'undefined') return
    setIsQuickJumpOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (isLoading && !curriculum) {
    return (
      <div
        role="status"
        aria-label="Memuat peta kurikulum"
        className="space-y-4"
      >
        <div className={MAP_STAGE_TOKENS.canvasContainer}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
            <div className="flex items-center gap-3">
              <Skeleton tone="blue" className="w-9 h-9 rounded-xl shrink-0" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton tone="soft" className="h-3 w-36 rounded-md" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Skeleton tone="soft" className="h-9 w-44 rounded-xl border border-slate-200/80" />
              <Skeleton tone="blue" className="h-9 w-28 rounded-xl" />
              <Skeleton tone="soft" className="h-9 w-16 rounded-xl hidden sm:block" />
            </div>
          </div>

          <div className={MAP_STAGE_TOKENS.unitsStack}>
            {[1, 2].map((skeletonIdx) => (
              <div key={skeletonIdx} className="space-y-6 py-2">
                {/* Unit Banner Header Skeleton mirroring Game-Chapter Archway Card */}
                <div
                  className={`rounded-[24px] border-2 px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 ${
                    skeletonIdx === 1
                      ? 'bg-blue-50/85 border-blue-200/75 shadow-[0_6px_0_0_rgba(147,197,253,0.45)]'
                      : 'bg-slate-100/85 border-slate-200/80 shadow-[0_6px_0_0_rgba(203,213,225,0.55)]'
                  }`}
                >
                  <div className="flex items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                    <Skeleton
                      tone={skeletonIdx === 1 ? 'blue' : 'soft'}
                      className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl shrink-0"
                    />
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Skeleton tone={skeletonIdx === 1 ? 'blue' : 'soft'} variant="pill" className="h-5 w-16" />
                        <Skeleton tone={skeletonIdx === 1 ? 'amber' : 'soft'} variant="pill" className="h-5 w-18" />
                      </div>
                      <Skeleton tone={skeletonIdx === 1 ? 'blue' : 'soft'} className="h-5 w-3/4 sm:w-1/2 rounded-lg" />
                      <Skeleton tone="soft" className="h-3.5 w-11/12 sm:w-2/3 rounded-md" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2.5 sm:pt-0 border-t border-slate-200/60 sm:border-t-0">
                    <div className="flex items-center gap-2.5">
                      <Skeleton tone={skeletonIdx === 1 ? 'amber' : 'soft'} className="w-11 h-11 rounded-full shrink-0" />
                      <div className="space-y-1.5">
                        <Skeleton tone={skeletonIdx === 1 ? 'blue' : 'soft'} className="h-3.5 w-10 rounded-md" />
                        <Skeleton tone="soft" className="h-2.5 w-14 rounded-md" />
                      </div>
                    </div>
                    {skeletonIdx === 1 && (
                      <Skeleton tone="blue" className="h-9 w-22 rounded-xl shrink-0" />
                    )}
                  </div>
                </div>

                {/* Serpentine Path Nodes Skeleton */}
                <div className="relative flex flex-col items-center gap-7 py-3">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-8 w-0.5 border-l-2 border-dashed border-slate-200/80 pointer-events-none"
                  />
                  {skeletonIdx === 1 && (
                    <div className="relative flex flex-col items-center gap-1.5">
                      <Skeleton tone="blue" variant="pill" className="h-5 w-16" />
                      <Skeleton tone="blue" variant="circle" className="w-18 h-18 border-4 border-white shadow-sm" />
                      <Skeleton tone="soft" variant="pill" className="h-3.5 w-24" />
                    </div>
                  )}
                  <div className="relative flex flex-col items-center gap-1.5 translate-x-10">
                    <Skeleton variant="circle" className="w-18 h-18 border-4 border-white shadow-sm" />
                    <Skeleton tone="soft" variant="pill" className="h-3.5 w-20" />
                  </div>
                  <div className="relative flex flex-col items-center gap-1.5 -translate-x-9">
                    <Skeleton variant="circle" className="w-18 h-18 border-4 border-white shadow-sm" />
                    <Skeleton tone="soft" variant="pill" className="h-3.5 w-24" />
                  </div>
                  <div className="relative flex flex-col items-center gap-1.5 translate-x-4">
                    <Skeleton tone="amber" variant="circle" className="w-16 h-16 border-4 border-white shadow-sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const remainingUnitsCount = Math.max(0, units.length - effectiveVisibleCount)
  const batchProgressPercent =
    units.length > 0 ? Math.round((effectiveVisibleCount / units.length) * 100) : 0

  return (
    <div className={`space-y-4 select-none ${className}`}>
      {/* ── INTERACTIVE LESSON MODAL ── */}
      <CurriculumNodeDetailModal
        node={activeModalNode}
        onClose={handleCloseModal}
        onStartLesson={onStartLesson}
        isGuest={isGuest}
        onOpenGuestUnlock={onOpenGuestUnlock}
        isViewingInactiveTrack={isViewingInactiveTrack}
        isActivatingTrack={isActivatingTrack}
        onActivateTrack={onActivateTrack}
      />

      {/* ── UNIFIED ADVENTURE GAME STAGE ── */}
      {units.length === 0 && hasError ? null : (
        <div
          className={`relative transition-opacity duration-150 ${
            (isFetching && Boolean(curriculum)) || isActivatingTrack
              ? 'opacity-65 pointer-events-none'
              : ''
          } ${MAP_STAGE_TOKENS.canvasContainer}`}
        >
          {isFetching && Boolean(curriculum) && (
            <div className="sticky top-20 z-20 flex justify-end pointer-events-none mb-2">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-blue-200 bg-white/95 px-3 py-1 text-[11px] font-brand font-extrabold text-[#2563EB] shadow-xs">
                <span className="w-3 h-3 rounded-full border-2 border-blue-200 border-t-[#2563EB] animate-spin" />
                Memuat level...
              </span>
            </div>
          )}
          {units.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <h3 className="font-brand font-black text-base text-slate-800">
                Kurikulum Bahasa Belum Tersedia
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Pilih atau aktifkan bahasa targetmu lewat pilihan bahasa di atas.
              </p>
            </div>
          ) : (
            <>
              {/* ── INTEGRATED MAP CANVAS HEADER & QUICK NAVIGATION ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0 flex items-center justify-center">
                    <StickerIcon kind="book" size={32} shadow={false} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-brand font-black text-sm sm:text-base text-slate-900 leading-tight">
                        Peta Belajar
                      </p>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200/80 text-[10px] font-brand font-black text-blue-700 tabular-nums">
                        {units.length} Unit
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      {totalCompletedParts > 0
                        ? `${totalCompletedParts}/${totalAllParts} pelajaran selesai`
                        : `${totalAllParts} pelajaran terstruktur`}
                    </p>
                  </div>
                </div>

                {(units.length > 1 || onOpenCommandPalette) && (
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    {units.length > 1 && (
                      <div className="flex-1 sm:flex-initial min-w-[160px] sm:w-48">
                        <Select
                          value=""
                          onValueChange={(val) => {
                            const unitNo = Number.parseInt(val, 10)
                            if (Number.isFinite(unitNo)) {
                              scrollToUnit(unitNo)
                            }
                          }}
                        >
                          <SelectTrigger
                            id="map-unit-jump-select"
                            aria-label="Pilih Unit Kurikulum"
                            className="w-full bg-white hover:bg-slate-50 border-2 border-slate-200/90 shadow-2xs"
                          >
                            <SelectValue placeholder="Lompat ke Unit..." />
                          </SelectTrigger>
                          <SelectContent>
                            {units.map((u) => {
                              const summary = unitSummaryById.get(u.id)
                              const doneCount = summary?.doneCount ?? 0
                              const totalCount = summary?.totalCount ?? u.parts.length
                              return (
                                <SelectItem key={u.id} value={String(u.unitNumber)}>
                                  Unit {u.unitNumber}: {u.title} ({doneCount}/{totalCount})
                                </SelectItem>
                              )
                            })}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {activeUnit && (
                      <button
                        type="button"
                        onClick={scrollToActiveLesson}
                        aria-label={`Lompat ke pelajaran aktif di Unit ${activeUnit.unitNumber}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-b from-blue-50 to-sky-50 hover:from-blue-100/80 border-2 border-blue-200/90 border-b-[3px] border-b-blue-300 text-xs font-brand font-black text-blue-800 transition-all cursor-pointer shrink-0 active:translate-y-0.5 active:border-b-2"
                      >
                        <StickerIcon kind="star-target" size={18} shadow={false} />
                        <span>Aktif · Unit {activeUnit.unitNumber}</span>
                      </button>
                    )}

                    {onOpenCommandPalette && (
                      <button
                        type="button"
                        onClick={onOpenCommandPalette}
                        aria-label="Cari materi atau unit (Ctrl+K)"
                        title="Cari pelajaran atau unit (Ctrl+K)"
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-200/90 border-b-[3px] border-b-slate-300 text-xs font-brand font-bold text-slate-600 hover:text-slate-900 transition-all cursor-pointer shrink-0 active:translate-y-0.5 active:border-b-2"
                      >
                        <MagnifyingGlass weight="bold" className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <kbd className="hidden sm:inline font-mono text-[10px] font-black text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/80">
                          ⌘K
                        </kbd>
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className={MAP_STAGE_TOKENS.unitsStack}>
                {visibleUnits.map((unit) => (
                  <CurriculumMapUnitSection
                    key={unit.id}
                    unit={unit}
                    onNodeClick={handleNodeClick}
                    onStartLesson={onStartLesson}
                  />
                ))}

                {/* ── PROGRESSIVE UNIT BATCHING FOOTER ── */}
                {effectiveVisibleCount < units.length && (
                  <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_0_#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2 min-w-0">
                      <p className="font-brand font-black text-sm text-slate-800">
                        Menampilkan {effectiveVisibleCount} dari {units.length} unit
                      </p>
                      <Progress
                        value={batchProgressPercent}
                        className="w-full sm:w-56 h-2 border-slate-200/80"
                        indicatorClassName="bg-blue-600 from-blue-600 to-blue-600"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((c) => Math.min(units.length, c + 5))
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white border-2 border-blue-700 shadow-[0_3px_0_0_#1D4ED8] text-xs font-brand font-black transition-all active:translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <CaretDown weight="bold" className="w-3.5 h-3.5 shrink-0" />
                        <span>Tampilkan 5 Unit Berikutnya</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(units.length)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border-2 border-slate-200 shadow-[0_3px_0_0_#E2E8F0] text-xs font-brand font-black transition-all active:translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <span>Tampilkan Semua ({remainingUnitsCount} lagi)</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ── FLOATING QUICK-NAV BAR (Sticky Centered in Curriculum Column) ── */}
      {showFloatingNav && units.length > 1 && !hasError && (
        <div className="sticky bottom-20 md:bottom-5 z-30 flex flex-col items-center pointer-events-none pt-2">
          <div className="pointer-events-auto bg-white/95 backdrop-blur-md border-2 border-blue-200 rounded-2xl p-1.5 shadow-[0_4px_0_0_#DBEAFE,0_12px_24px_-6px_rgba(37,99,235,0.18)] flex items-center gap-1">
            <Popover open={isQuickJumpOpen} onOpenChange={setIsQuickJumpOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-brand font-black transition-all active:translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isQuickJumpOpen
                      ? 'bg-blue-700 text-white shadow-[0_2px_0_0_#1E40AF]'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_2px_0_0_#1D4ED8]'
                  }`}
                >
                  <ListNumbers weight="bold" className="w-4 h-4 shrink-0" />
                  <span>Lompat Unit</span>
                </button>
              </PopoverTrigger>
              <PopoverContent
                side="top"
                align="center"
                sideOffset={12}
                className="w-72 sm:w-80 max-h-72 overflow-y-auto border-2 border-blue-200 rounded-2xl shadow-[0_6px_0_0_#DBEAFE,0_16px_32px_-8px_rgba(15,23,42,0.18)] p-2 space-y-1"
              >
                <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-slate-100">
                  <span className="font-brand font-black text-xs text-slate-800">
                    Lompat ke Unit
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    {units[0]?.unitNumber ?? 1}–{units[units.length - 1]?.unitNumber ?? units.length}
                  </span>
                </div>
                <div className="space-y-0.5">
                  {units.map((u) => {
                    const summary = unitSummaryById.get(u.id)
                    const doneCount = summary?.doneCount ?? 0
                    const totalCount = summary?.totalCount ?? u.parts.length
                    const isAllCompleted = summary?.isAllCompleted ?? false
                    const hasActivePart = summary?.hasActivePart ?? false
                    const isUnlocked = summary?.isUnlocked ?? false

                    const statusDotClass = isAllCompleted
                      ? 'bg-emerald-500'
                      : hasActivePart
                        ? 'bg-blue-600'
                        : isUnlocked
                          ? 'bg-amber-400'
                          : 'bg-slate-300'

                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => {
                          scrollToUnit(u.unitNumber)
                          setIsQuickJumpOpen(false)
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          hasActivePart
                            ? 'bg-blue-50/80 hover:bg-blue-100/80 text-blue-900'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${statusDotClass}`}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-brand font-black shrink-0">
                            Unit {u.unitNumber}
                          </span>
                          <span className="text-xs font-medium text-slate-500 truncate">
                            {u.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-slate-400 shrink-0 tabular-nums">
                          {doneCount}/{totalCount}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </PopoverContent>
            </Popover>

            <button
              type="button"
              onClick={() => {
                setIsQuickJumpOpen(false)
                scrollToActiveLesson()
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-brand font-black transition-all active:translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Crosshair weight="bold" className="w-4 h-4 shrink-0" />
              <span>Aktif</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-brand font-black transition-all active:translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <ArrowUp weight="bold" className="w-4 h-4 shrink-0" />
              <span>Atas</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
