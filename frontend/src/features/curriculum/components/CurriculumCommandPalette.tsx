import { useEffect, useMemo, useState } from 'react'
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
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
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

const GROUP_LABELS: Record<PaletteGroup, string> = {
  destinations: 'Tujuan Cepat',
  units: 'Unit Kurikulum',
  lessons: 'Pelajaran',
}

const stripUnitPrefix = (title: string): string =>
  title.replace(/^unit\s*\d+\s*[:.\-–—]\s*/i, '').trim() || title

const stripLessonPrefix = (title: string): string =>
  title.replace(/^(?:pelajaran|lesson|node)\s*\d+\s*[:.\-–—]\s*/i, '').trim() || title

interface CommandPaletteDialogBodyProps {
  onClose: () => void
  curriculum?: CurriculumResponse | null
  activeLanguageCode: string
  selectedLevelCode: string
  isGuest: boolean
  isLevelLocked: boolean
  onStartLesson: (route: string) => void
  onOpenGuestUnlock?: (reason: GuestLoginPromptReason) => void
}

const CurriculumCommandPaletteBody = ({
  onClose,
  curriculum,
  activeLanguageCode,
  selectedLevelCode,
  isGuest,
  isLevelLocked,
  onStartLesson,
  onOpenGuestUnlock,
}: CommandPaletteDialogBodyProps) => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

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

  const groupedSections = useMemo(() => {
    const groups: PaletteGroup[] = ['destinations', 'units', 'lessons']
    return groups
      .map((group) => ({
        group,
        label: GROUP_LABELS[group],
        items: filteredItems.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0)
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

  const renderItemIcon = (item: CommandPaletteItem) => {
    if (item.status === 'locked' && item.kind !== 'destination') {
      return <LockSimple weight="bold" className="w-4 h-4 text-slate-400" />
    }
    if (item.status === 'completed' && item.kind === 'lesson') {
      return <CheckCircle weight="fill" className="w-4 h-4 text-emerald-600" />
    }

    switch (item.iconType) {
      case 'mistakes':
        return (
          <Target
            weight="bold"
            className="w-4 h-4 text-rose-500 group-data-[selected=true]:text-rose-600"
          />
        )
      case 'flashcards':
        return (
          <Cards
            weight="bold"
            className="w-4 h-4 text-slate-600 group-data-[selected=true]:text-blue-600"
          />
        )
      case 'grammar':
        return (
          <BookOpen
            weight="bold"
            className="w-4 h-4 text-slate-600 group-data-[selected=true]:text-blue-600"
          />
        )
      case 'exam':
        return <Certificate weight="fill" className="w-4 h-4 text-amber-600" />
      case 'unit':
        return (
          <Sparkle
            weight="fill"
            className="w-4 h-4 text-blue-500 group-data-[selected=true]:text-blue-600"
          />
        )
      case 'lesson':
      default:
        return (
          <Lightning
            weight="fill"
            className="w-4 h-4 text-amber-500 group-data-[selected=true]:text-blue-600"
          />
        )
    }
  }

  return (
    <>
      <CommandInput
        autoFocus
        value={query}
        onValueChange={setQuery}
        placeholder="Cari unit, pelajaran, atau tujuan cepat..."
        aria-label="Cari unit, pelajaran, atau tujuan cepat"
        wrapperClassName="bg-[#FAFAF9] border-b border-slate-200/90"
        rightSlot={
          <div className="flex items-center gap-1.5 shrink-0">
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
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
        }
      />

      <CommandList className="p-2.5 sm:p-3 space-y-2 custom-scrollbar bg-white">
        <CommandEmpty>
          <div className="space-y-2">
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
        </CommandEmpty>

        {groupedSections.map((section) => (
          <CommandGroup key={section.group} heading={section.label}>
            {section.items.map((item) => (
              <CommandItem
                key={item.id}
                value={item.id}
                disabled={item.isLockedForUser}
                onSelect={() => handleSelectItem(item)}
                className="group justify-between data-[disabled=true]:opacity-65"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-xl border border-slate-200/80 bg-[#FAFAF9] group-data-[selected=true]:bg-white group-data-[selected=true]:border-blue-200 flex items-center justify-center shrink-0">
                    {renderItemIcon(item)}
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
                      className="w-4 h-4 shrink-0 text-slate-400 transition-transform group-data-[selected=true]:text-blue-600 group-data-[selected=true]:translate-x-0.5 group-data-[selected=true]:-translate-y-0.5"
                    />
                  )}
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>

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
    </>
  )
}

/**
 * Accessible quick command palette (Ctrl+K / Cmd+K) backed by shadcn Command (`cmdk`).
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

  return (
    <CommandDialog
      open={isOpen}
      onOpenChange={onOpenChange}
      className="max-w-xl"
      commandProps={{ shouldFilter: false }}
    >
      <CurriculumCommandPaletteBody
        onClose={() => onOpenChange(false)}
        curriculum={curriculum}
        activeLanguageCode={activeLanguageCode}
        selectedLevelCode={selectedLevelCode}
        isGuest={isGuest}
        isLevelLocked={isLevelLocked}
        onStartLesson={onStartLesson}
        onOpenGuestUnlock={onOpenGuestUnlock}
      />
    </CommandDialog>
  )
}
