import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Cards,
  Certificate,
  CheckCircle,
  Lightning,
  LockSimple,
  MagnifyingGlass,
  Sparkle,
  Target,
  X,
} from '@phosphor-icons/react'
import type { GuestLoginPromptReason } from '@/features/auth/components/GuestLoginPromptModal'
import type { CurriculumResponse } from '@/features/curriculum/types/curriculum'
import { triggerHaptic } from '@/shared/utils/haptics'

export interface CurriculumCommandPaletteProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  curriculum?: CurriculumResponse | null
  activeLanguageCode: string
  selectedLevelCode: string
  isGuest?: boolean
  isLevelLocked?: boolean
  onStartLesson: (route: string) => void
  onOpenGuestUnlock?: (reason: GuestLoginPromptReason) => void
}

type PaletteGroup = 'destinations' | 'units' | 'lessons'

interface CommandPaletteItem {
  id: string
  group: PaletteGroup
  kind: 'destination' | 'unit' | 'lesson'
  title: string
  subtitle: string
  keywords: string
  route: string
  badge?: string
  xpReward?: number
  status?: 'active' | 'completed' | 'locked'
  guestPromptReason?: GuestLoginPromptReason
  isLockedForUser?: boolean
  iconType: 'mistakes' | 'flashcards' | 'grammar' | 'exam' | 'unit' | 'lesson'
}

const LISTBOX_ID = 'curriculum-command-palette-listbox'

const GROUP_LABELS: Record<PaletteGroup, string> = {
  destinations: 'Tujuan Cepat',
  units: 'Unit Kurikulum',
  lessons: 'Pelajaran',
}

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  'input:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

const stripUnitPrefix = (title: string): string =>
  title.replace(/^unit\s*\d+\s*[:.\-–—]\s*/i, '').trim() || title

const stripLessonPrefix = (title: string): string =>
  title.replace(/^(?:pelajaran|lesson|node)\s*\d+\s*[:.\-–—]\s*/i, '').trim() || title

interface CommandPaletteDialogProps {
  onClose: () => void
  curriculum?: CurriculumResponse | null
  activeLanguageCode: string
  selectedLevelCode: string
  isGuest: boolean
  isLevelLocked: boolean
  onStartLesson: (route: string) => void
  onOpenGuestUnlock?: (reason: GuestLoginPromptReason) => void
}

const CurriculumCommandPaletteDialog = ({
  onClose,
  curriculum,
  activeLanguageCode,
  selectedLevelCode,
  isGuest,
  isLevelLocked,
  onStartLesson,
  onOpenGuestUnlock,
}: CommandPaletteDialogProps) => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const dialogRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const listboxRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const previousFocused =
      typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.requestAnimationFrame(() => {
      inputRef.current?.focus()
    })

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      previousFocused?.focus?.()
    }
  }, [])

  const allItems = useMemo<CommandPaletteItem[]>(() => {
    const resolvedLangCode = (curriculum?.language?.code || activeLanguageCode).trim().toLowerCase()
    const resolvedLevelCode = (curriculum?.level?.code || selectedLevelCode).trim()
    const examRoute =
      resolvedLangCode && resolvedLevelCode
        ? `/exam/${encodeURIComponent(resolvedLangCode)}/${encodeURIComponent(resolvedLevelCode.toLowerCase())}`
        : curriculum?.level?.id
          ? `/exam/${encodeURIComponent(curriculum.level.id)}`
          : null

    const destinations: CommandPaletteItem[] = [
      {
        id: 'dest-mistakes',
        group: 'destinations',
        kind: 'destination',
        title: 'Klinik Kesalahan',
        subtitle: 'Latih ulang soal yang masih sering keliru',
        keywords: 'klinik kesalahan mistakes review error latihan ulang',
        route: '/mistakes',
        badge: isGuest ? 'Perlu Akun' : 'Fokus Kelemahan',
        guestPromptReason: isGuest ? 'srs_review' : undefined,
        iconType: 'mistakes',
      },
      {
        id: 'dest-flashcards',
        group: 'destinations',
        kind: 'destination',
        title: 'Kartu Kosakata',
        subtitle: 'Ulas dek flashcard dan hafalan harian',
        keywords: 'kartu kosakata flashcard hafalan srs dek',
        route: '/flashcards',
        badge: 'Kosakata',
        iconType: 'flashcards',
      },
      {
        id: 'dest-grammar',
        group: 'destinations',
        kind: 'destination',
        title: 'Panduan Grammar',
        subtitle: 'Pahami pola kalimat, rumus, dan contoh praktis',
        keywords: 'panduan grammar tata bahasa pola rumus kalimat',
        route: '/grammar',
        badge: 'Tata Bahasa',
        iconType: 'grammar',
      },
    ]

    if (examRoute) {
      const displayLevel = resolvedLevelCode.toUpperCase() || 'Level'
      destinations.push({
        id: 'dest-exam',
        group: 'destinations',
        kind: 'destination',
        title: `Ujian Kesiapan ${displayLevel}`,
        subtitle: `Simulasi ujian untuk mengukur kesiapan level ${displayLevel}`,
        keywords: `ujian kesiapan exam simulasi level ${displayLevel} lompat`,
        route: examRoute,
        badge: isGuest ? 'Perlu Akun' : 'Evaluasi',
        guestPromptReason: isGuest ? 'exam' : undefined,
        iconType: 'exam',
      })
    }

    if (isLevelLocked || !curriculum?.units?.length) {
      return destinations
    }

    const unitItems: CommandPaletteItem[] = []
    const lessonItems: CommandPaletteItem[] = []

    curriculum.units.forEach((unit, unitIndex) => {
      const unitNumber =
        typeof unit.order_index === 'number' && unit.order_index >= 0
          ? unit.order_index
          : unitIndex + 1
      const cleanUnitTitle = stripUnitPrefix(unit.title)
      const lessons = unit.lessons ?? []
      const completedCount = lessons.filter((l) => l.is_completed).length
      const totalCount = lessons.length || unit.total_lessons
      const isAllCompleted =
        lessons.length > 0
          ? lessons.every((l) => l.is_completed)
          : unit.total_lessons > 0 && unit.completed_lessons >= unit.total_lessons

      const activeLessonInUnit =
        lessons.find((l) => l.id === curriculum.current_lesson_id && l.is_unlocked) ??
        lessons.find((l) => l.is_unlocked && !l.is_completed) ??
        lessons.find((l) => l.is_unlocked || l.is_completed)

      const unitStatus: 'active' | 'completed' | 'locked' = isAllCompleted
        ? 'completed'
        : activeLessonInUnit
          ? 'active'
          : 'locked'

      const unitTargetRoute = activeLessonInUnit
        ? unit.unit_type === 'diagnostic_exam' && examRoute
          ? examRoute
          : `/learn/${encodeURIComponent(activeLessonInUnit.slug || activeLessonInUnit.id)}`
        : ''

      unitItems.push({
        id: `unit-${unit.id}`,
        group: 'units',
        kind: 'unit',
        title: `Unit ${unitNumber}: ${cleanUnitTitle}`,
        subtitle:
          unitStatus === 'locked'
            ? 'Terkunci · Selesaikan unit sebelumnya'
            : activeLessonInUnit
              ? `Lanjut ke: ${stripLessonPrefix(activeLessonInUnit.title)}`
              : `${completedCount}/${totalCount} pelajaran selesai`,
        keywords: `unit ${unitNumber} ${cleanUnitTitle} ${unit.description ?? ''}`,
        route: unitTargetRoute,
        badge:
          unitStatus === 'completed'
            ? 'Selesai'
            : unitStatus === 'active'
              ? `${completedCount}/${totalCount} Tuntas`
              : 'Terkunci',
        status: unitStatus,
        guestPromptReason: isGuest && unitStatus === 'locked' ? 'locked_unit' : undefined,
        isLockedForUser: !isGuest && unitStatus === 'locked',
        iconType: 'unit',
      })

      lessons.forEach((lesson) => {
        const cleanLessonTitle = stripLessonPrefix(lesson.title)
        const isCurrent = lesson.id === curriculum.current_lesson_id
        const lessonStatus: 'active' | 'completed' | 'locked' = lesson.is_completed
          ? 'completed'
          : lesson.is_unlocked || isCurrent
            ? 'active'
            : 'locked'
        const lessonRoute =
          unit.unit_type === 'diagnostic_exam' && examRoute
            ? examRoute
            : `/learn/${encodeURIComponent(lesson.slug || lesson.id)}`

        lessonItems.push({
          id: `lesson-${lesson.id}`,
          group: 'lessons',
          kind: 'lesson',
          title: cleanLessonTitle,
          subtitle: `Unit ${unitNumber} · ${cleanUnitTitle}`,
          keywords: `unit ${unitNumber} ${cleanUnitTitle} ${lesson.short_title ?? ''} ${lesson.slug ?? ''} ${cleanLessonTitle}`,
          route: lessonRoute,
          xpReward: lesson.xp_reward || 15,
          badge:
            lessonStatus === 'completed'
              ? 'Selesai'
              : lessonStatus === 'active'
                ? isCurrent
                  ? 'Aktif'
                  : 'Terbuka'
                : 'Terkunci',
          status: lessonStatus,
          guestPromptReason: isGuest && lessonStatus === 'locked' ? 'locked_unit' : undefined,
          isLockedForUser: !isGuest && lessonStatus === 'locked',
          iconType: unit.unit_type === 'diagnostic_exam' ? 'exam' : 'lesson',
        })
      })
    })

    return [...destinations, ...unitItems, ...lessonItems]
  }, [activeLanguageCode, curriculum, isGuest, isLevelLocked, selectedLevelCode])

  const filteredItems = useMemo<CommandPaletteItem[]>(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean)

    if (tokens.length === 0) {
      const destinations = allItems.filter((item) => item.group === 'destinations')
      const units = allItems.filter((item) => item.group === 'units')
      const unlockedLessons = allItems
        .filter((item) => item.group === 'lessons' && item.status !== 'locked')
        .sort((a, b) => {
          if (a.badge === 'Aktif' && b.badge !== 'Aktif') return -1
          if (b.badge === 'Aktif' && a.badge !== 'Aktif') return 1
          if (a.status === 'active' && b.status !== 'active') return -1
          if (b.status === 'active' && a.status !== 'active') return 1
          return 0
        })
        .slice(0, 10)

      return [...destinations, ...units, ...unlockedLessons]
    }

    const matched = allItems.filter((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.keywords} ${item.badge ?? ''}`.toLowerCase()
      return tokens.every((token) => haystack.includes(token))
    })

    const rankItem = (item: CommandPaletteItem): number => {
      if (item.kind === 'destination') return 0
      if (item.badge === 'Aktif') return 1
      if (item.status === 'active') return 2
      if (item.status === 'completed') return 3
      return 4
    }

    return [...matched].sort((a, b) => rankItem(a) - rankItem(b))
  }, [allItems, query])

  const clampedActiveIndex =
    filteredItems.length === 0 ? -1 : Math.min(activeIndex, filteredItems.length - 1)
  const activeItem = clampedActiveIndex >= 0 ? filteredItems[clampedActiveIndex] : null

  useEffect(() => {
    if (!activeItem) return
    const listboxEl = listboxRef.current
    if (!listboxEl) return
    const options = listboxEl.querySelectorAll<HTMLElement>('[data-palette-option]')
    for (const option of options) {
      if (option.dataset.paletteOption === activeItem.id) {
        option.scrollIntoView({ block: 'nearest' })
        break
      }
    }
  }, [activeItem])

  const groupedSections = useMemo(() => {
    const groups: PaletteGroup[] = ['destinations', 'units', 'lessons']
    const sections: Array<{
      group: PaletteGroup
      label: string
      items: Array<{ item: CommandPaletteItem; flatIndex: number }>
    }> = []

    const indexById = new Map<string, number>()
    filteredItems.forEach((item, idx) => indexById.set(item.id, idx))

    for (const group of groups) {
      const groupItems = filteredItems
        .filter((item) => item.group === group)
        .map((item) => ({
          item,
          flatIndex: indexById.get(item.id) ?? 0,
        }))

      if (groupItems.length > 0) {
        sections.push({
          group,
          label: GROUP_LABELS[group],
          items: groupItems,
        })
      }
    }

    return sections
  }, [filteredItems])

  const handleSelectItem = (item: CommandPaletteItem) => {
    if (item.isLockedForUser) {
      triggerHaptic('error')
      return
    }

    if (isGuest && item.guestPromptReason) {
      triggerHaptic('tap')
      onClose()
      onOpenGuestUnlock?.(item.guestPromptReason)
      return
    }

    if (!item.route) return

    onClose()
    if (item.route.startsWith('/learn/') || item.route.startsWith('/exam/')) {
      onStartLesson(item.route)
    } else {
      triggerHaptic('tap')
      navigate(item.route)
    }
  }

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key === 'Tab') {
      const container = dialogRef.current
      if (!container) return
      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement)
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey) {
        if (document.activeElement === first || !container.contains(document.activeElement)) {
          event.preventDefault()
          last.focus()
        }
      } else if (document.activeElement === last || !container.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      }
      return
    }

    if (filteredItems.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => {
        const current = Math.min(prev, filteredItems.length - 1)
        return current >= filteredItems.length - 1 ? 0 : current + 1
      })
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => {
        const current = Math.min(prev, filteredItems.length - 1)
        return current <= 0 ? filteredItems.length - 1 : current - 1
      })
      return
    }

    if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
      return
    }

    if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(filteredItems.length - 1)
      return
    }

    if (event.key === 'Enter' && activeItem) {
      event.preventDefault()
      handleSelectItem(activeItem)
    }
  }

  const renderItemIcon = (item: CommandPaletteItem, isSelected: boolean) => {
    if (item.status === 'locked' && item.kind !== 'destination') {
      return <LockSimple weight="bold" className="w-4 h-4 text-slate-400" />
    }
    if (item.status === 'completed' && item.kind === 'lesson') {
      return <CheckCircle weight="fill" className="w-4 h-4 text-emerald-600" />
    }

    const activeTone = isSelected ? 'text-blue-600' : 'text-slate-600'

    switch (item.iconType) {
      case 'mistakes':
        return <Target weight="bold" className={`w-4 h-4 ${isSelected ? 'text-rose-600' : 'text-rose-500'}`} />
      case 'flashcards':
        return <Cards weight="bold" className={`w-4 h-4 ${activeTone}`} />
      case 'grammar':
        return <BookOpen weight="bold" className={`w-4 h-4 ${activeTone}`} />
      case 'exam':
        return <Certificate weight="fill" className="w-4 h-4 text-amber-600" />
      case 'unit':
        return <Sparkle weight="fill" className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-blue-500'}`} />
      case 'lesson':
      default:
        return <Lightning weight="fill" className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-amber-500'}`} />
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 w-screen h-screen flex items-start justify-center pt-[10vh] sm:pt-[12vh] px-3 sm:px-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn"
      onKeyDown={handleDialogKeyDown}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Pencarian cepat materi kurikulum"
        className="relative z-10 w-full max-w-xl rounded-3xl border-2 border-slate-200/95 bg-white text-slate-900 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.24)] overflow-hidden"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 bg-[#FAFAF9] border-b border-slate-200/90">
          <MagnifyingGlass weight="bold" className="w-5 h-5 text-slate-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls={LISTBOX_ID}
            aria-activedescendant={
              activeItem ? `command-palette-option-${activeItem.id}` : undefined
            }
            aria-autocomplete="list"
            aria-label="Cari unit, pelajaran, atau tujuan cepat"
            placeholder="Cari unit, pelajaran, atau tujuan cepat..."
            className="flex-1 min-w-0 bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />

          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveIndex(0)
                inputRef.current?.focus()
              }}
              aria-label="Hapus kata kunci pencarian"
              className="w-7 h-7 rounded-xl bg-slate-200/70 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X weight="bold" className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian cepat"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-[11px] font-brand font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <span>Esc</span>
            <X weight="bold" className="w-3.5 h-3.5 sm:hidden" />
          </button>
        </div>

        {/* Listbox Options */}
        <div
          id={LISTBOX_ID}
          ref={listboxRef}
          role="listbox"
          aria-label="Daftar hasil pencarian kurikulum"
          className="max-h-[58vh] overflow-y-auto p-2.5 sm:p-3 space-y-3 custom-scrollbar bg-white"
        >
          {groupedSections.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-[#FAFAF9] border border-slate-200 text-slate-400 flex items-center justify-center mx-auto">
                <MagnifyingGlass weight="bold" className="w-5 h-5" />
              </div>
              <p className="font-brand font-black text-sm text-slate-800">
                Tidak ada materi yang cocok
              </p>
              <p className="text-xs text-slate-500 font-medium">
                Coba kata kunci lain seperti nama unit, kosakata, grammar, atau ujian.
              </p>
            </div>
          ) : (
            groupedSections.map((section) => (
              <div key={section.group} role="group" aria-label={section.label} className="space-y-1">
                <div className="px-2.5 py-1 flex items-center justify-between">
                  <span className="text-[11px] font-brand font-black uppercase tracking-[0.08em] text-slate-400">
                    {section.label}
                  </span>
                </div>

                <div className="space-y-1">
                  {section.items.map(({ item, flatIndex }) => {
                    const isSelected = flatIndex === clampedActiveIndex
                    const optionId = `command-palette-option-${item.id}`

                    return (
                      <button
                        key={item.id}
                        id={optionId}
                        data-palette-option={item.id}
                        type="button"
                        role="option"
                        tabIndex={-1}
                        aria-selected={isSelected}
                        aria-disabled={item.isLockedForUser || undefined}
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={() => handleSelectItem(item)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl border text-left transition-colors ${
                          item.isLockedForUser
                            ? isSelected
                              ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                              : 'bg-white border-transparent text-slate-400 cursor-not-allowed'
                            : isSelected
                              ? 'bg-blue-50/85 border-blue-200 text-slate-900 cursor-pointer'
                              : 'bg-white border-transparent hover:bg-[#FAFAF9] text-slate-800 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                              item.isLockedForUser
                                ? 'bg-slate-100 border-slate-200'
                                : isSelected
                                  ? 'bg-white border-blue-200 shadow-2xs'
                                  : 'bg-[#FAFAF9] border-slate-200/80'
                            }`}
                          >
                            {renderItemIcon(item, isSelected)}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="font-brand font-black text-xs sm:text-[13px] leading-snug truncate">
                              {item.title}
                            </p>
                            <p className="text-[11px] font-medium text-slate-500 truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {typeof item.xpReward === 'number' && !item.isLockedForUser && (
                            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200/80 text-[10px] font-brand font-black text-amber-700 tabular-nums">
                              +{item.xpReward} XP
                            </span>
                          )}

                          {item.badge && (
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-brand font-bold border ${
                                item.status === 'completed'
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                  : item.badge === 'Aktif'
                                    ? 'bg-blue-600 border-blue-600 text-white'
                                    : item.status === 'locked'
                                      ? 'bg-slate-100 border-slate-200 text-slate-500'
                                      : 'bg-[#FAFAF9] border-slate-200 text-slate-600'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}

                          {!item.isLockedForUser && (
                            <ArrowUpRight
                              weight="bold"
                              className={`w-4 h-4 shrink-0 transition-transform ${
                                isSelected ? 'text-blue-600 translate-x-0.5 -translate-y-0.5' : 'text-slate-400'
                              }`}
                            />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Keyboard Legend */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#FAFAF9] border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-600">
                ↑↓
              </kbd>
              <span>Navigasi</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-600">
                Enter
              </kbd>
              <span>Buka</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <kbd className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-500">
              Ctrl+K
            </kbd>
            <span>Pencarian Cepat</span>
          </span>
        </div>
      </div>
    </div>,
    document.body
  )
}

/**
 * Accessible quick command palette (Ctrl+K / Cmd+K) for jumping directly across
 * active language units, unlocked lessons, and Merantalk core learning destinations.
 */
export const CurriculumCommandPalette = ({
  isOpen,
  onOpenChange,
  curriculum = null,
  activeLanguageCode,
  selectedLevelCode,
  isGuest = false,
  isLevelLocked = false,
  onStartLesson,
  onOpenGuestUnlock,
}: CurriculumCommandPaletteProps) => {
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(!isOpen)
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [isOpen, onOpenChange])

  if (!isOpen || typeof document === 'undefined') {
    return null
  }

  return (
    <CurriculumCommandPaletteDialog
      onClose={() => onOpenChange(false)}
      curriculum={curriculum}
      activeLanguageCode={activeLanguageCode}
      selectedLevelCode={selectedLevelCode}
      isGuest={isGuest}
      isLevelLocked={isLevelLocked}
      onStartLesson={onStartLesson}
      onOpenGuestUnlock={onOpenGuestUnlock}
    />
  )
}
